import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';

import { api } from '../../../api/client';
import styles, { COLORS } from './AddParentModal.styles';

const getStudents = response => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.students)) return response.students;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.items)) return response.items;
  if (Array.isArray(response?.rows)) return response.rows;
  if (Array.isArray(response?.data?.data)) return response.data.data;
  return [];
};

const getStudentName = student =>
  String(
    student?.name ||
      student?.full_name ||
      student?.user?.name ||
      student?.student_name ||
      'Unnamed Student',
  );

const getClassLabel = student => {
  const direct =
    student?.class_label ||
    student?.class_group?.label ||
    student?.class_group_name ||
    student?.class_name ||
    student?.student_profile?.class_name;

  if (direct) return String(direct);

  const enrollment =
    student?.current_enrollment ||
    student?.enrollment ||
    (Array.isArray(student?.enrollments) ? student.enrollments[0] : null);

  const group = enrollment?.class_group;

  if (group?.label) return String(group.label);

  if (group?.name) {
    return group.section
      ? `${group.name} (${group.section})`
      : String(group.name);
  }

  return '';
};

export default function AddParentModal({
  visible,
  parent = null,
  onClose,
  onCreated,
}) {
  const isEditMode = Number(parent?.id) > 0;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);

  const [studentSearch, setStudentSearch] = useState('');
  const [showStudentOptions, setShowStudentOptions] = useState(false);

  const [studentsLoading, setStudentsLoading] = useState(false);
  const [studentsError, setStudentsError] = useState('');
  const [saving, setSaving] = useState(false);

  const mountedRef = useRef(true);
  const studentRequestRef = useRef(0);
  const savingRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      studentRequestRef.current += 1;
    };
  }, []);

  const resetForm = useCallback(() => {
    setName('');
    setEmail('');
    setPhone('');
    setStudentSearch('');
    setSelectedStudents([]);
    setShowStudentOptions(false);
    setStudentsError('');
  }, []);

  const loadStudents = useCallback(async () => {
    const requestId = ++studentRequestRef.current;

    setStudentsLoading(true);
    setStudentsError('');

    try {
      const allStudents = [];
      const pageSize = 100;
      let page = 1;
      let lastPage = 1;

      do {
        const response = await api(
          `/api/students?q=&page=${page}&per_page=${pageSize}`,
        );

        if (!mountedRef.current || requestId !== studentRequestRef.current) {
          return;
        }

        const rows = getStudents(response);
        allStudents.push(...rows);

        const pagination = response?.pagination || response?.meta || response;

        lastPage = Math.max(
          1,
          Number(pagination?.last_page ?? pagination?.lastPage ?? 1) || 1,
        );

        page += 1;

        // Safety limit against a malformed pagination response.
        if (page > 100) {
          throw new Error(
            'Student list is too large. Please use server-side student search.',
          );
        }
      } while (page <= lastPage);

      const uniqueStudents = Array.from(
        new Map(
          allStudents
            .filter(row => Number(row?.id) > 0)
            .map(row => [Number(row.id), row]),
        ).values(),
      );

      if (mountedRef.current && requestId === studentRequestRef.current) {
        setStudents(uniqueStudents);
      }
    } catch (error) {
      if (mountedRef.current && requestId === studentRequestRef.current) {
        setStudentsError(error?.message || 'Unable to load students.');
      }
    } finally {
      if (mountedRef.current && requestId === studentRequestRef.current) {
        setStudentsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!visible) {
      studentRequestRef.current += 1;
      return;
    }

    resetForm();

    if (parent && Number(parent.id) > 0) {
      // Edit Mode: populate existing parent details
      setName(String(parent.name || ''));
      setEmail(String(parent.email || ''));
      setPhone(String(parent.phone || ''));

      const existingWards = Array.isArray(parent.wards) ? parent.wards : [];

      // Existing wards from GET /api/parents/registered
      const mappedWards = existingWards
        .filter(ward => Number(ward?.id) > 0)
        .map(ward => ({
          id: Number(ward.id),
          name: ward.label || ward.name || '',
          class_label: ward.class_label || '',
          email: ward.email || null,
        }));

      setSelectedStudents(mappedWards);
    }

    setStudents([]);
    loadStudents();
  }, [visible, parent, loadStudents, resetForm]);

  const selectedIds = useMemo(
    () => new Set(selectedStudents.map(s => Number(s.id))),
    [selectedStudents],
  );

  const availableStudents = useMemo(() => {
    const query = studentSearch.trim().toLowerCase();

    return students.filter(student => {
      if (selectedIds.has(Number(student.id))) {
        return false;
      }

      if (!query) return true;

      const searchable = [
        getStudentName(student),
        getClassLabel(student),
        student?.email,
        student?.roll_no,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [students, studentSearch, selectedIds]);

  const selectStudent = student => {
    setSelectedStudents(previous => {
      if (previous.some(row => Number(row.id) === Number(student.id))) {
        return previous;
      }

      return [...previous, student];
    });

    setStudentSearch('');
    setShowStudentOptions(false);
  };

  const removeStudent = studentId => {
    setSelectedStudents(previous =>
      previous.filter(row => Number(row.id) !== Number(studentId)),
    );
  };

  const closeModal = () => {
    if (savingRef.current) return;

    setShowStudentOptions(false);
    onClose?.();
  };

  const handleCreate = async () => {
    if (savingRef.current) return;

    const parentName = name.trim();
    const parentEmail = email.trim();
    const parentPhone = phone.trim();

    // 1. Validate name
    if (!parentName) {
      Alert.alert('Parent Name', 'Please enter the parent name.');
      return;
    }

    // 2. Email or phone is required
    if (!parentEmail && !parentPhone) {
      Alert.alert(
        'Contact Required',
        'Please provide an email address or phone number.',
      );
      return;
    }

    // 3. Validate email if provided
    if (parentEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    // 4. Collect selected student IDs
    const studentIds = [
      ...new Set(
        selectedStudents
          .map(student => Number(student.id))
          .filter(id => Number.isSafeInteger(id) && id > 0),
      ),
    ];

    if (studentIds.length === 0) {
      Alert.alert('Wards', 'Please select at least one student.');
      return;
    }

    // 5. Same payload for POST and PUT
    const payload = {
      name: parentName,
      email: parentEmail || null,
      phone: parentPhone || null,
      student_ids: studentIds,
    };

    // 6. Determine mode and endpoint
    const editParentId = Number(parent?.id);

    const editing = Number.isSafeInteger(editParentId) && editParentId > 0;

    const endpoint = editing ? `/api/parents/${editParentId}` : '/api/parents';

    const method = editing ? 'PUT' : 'POST';

    savingRef.current = true;
    setSaving(true);

    try {
      const response = await api(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response?.ok !== true) {
        throw new Error(
          response?.message ||
            (editing ? 'Unable to update parent.' : 'Unable to create parent.'),
        );
      }

      console.log('[PARENT SAVE SUCCESS]', {
        mode: editing ? 'edit' : 'create',
        parentId: editing ? editParentId : null,
        studentCount: studentIds.length,
      });

      resetForm();

      // Close modal and refresh list from parent screen
      onCreated?.();
    } catch (error) {
      console.log('[PARENT SAVE ERROR]', {
        mode: editing ? 'edit' : 'create',
        status: error?.status,
        message: error?.message,
      });

      Alert.alert(
        editing ? 'Update Failed' : 'Create Failed',
        error?.message ||
          (editing ? 'Could not update parent.' : 'Could not create parent.'),
      );
    } finally {
      savingRef.current = false;

      if (mountedRef.current) {
        setSaving(false);
      }
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={closeModal}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.modalCard}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {isEditMode ? 'Edit Parent' : 'Add Parent'}
            </Text>

            <Pressable
              onPress={closeModal}
              disabled={saving}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>×</Text>
            </Pressable>
          </View>

          <ScrollView
            style={styles.formScroll}
            contentContainerStyle={styles.formContent}
            keyboardShouldPersistTaps="always"
            nestedScrollEnabled
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.label}>Parent Name</Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Parent full name"
              placeholderTextColor={COLORS.MUTED}
              style={styles.input}
              editable={!saving}
            />

            <Text style={styles.label}>Email (required if phone is blank)</Text>

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="parent@example.com"
              placeholderTextColor={COLORS.MUTED}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
              editable={!saving}
            />

            <Text style={styles.label}>Phone (required if email is blank)</Text>

            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="+91 ..."
              placeholderTextColor={COLORS.MUTED}
              keyboardType="phone-pad"
              style={styles.input}
              editable={!saving}
            />

            <Text style={styles.label}>Wards (choose one or more)</Text>

            <View style={styles.wardSelector}>
              {selectedStudents.length > 0 && (
                <View style={styles.selectedChips}>
                  {selectedStudents.map(student => (
                    <View key={String(student.id)} style={styles.chip}>
                      <Text style={styles.chipText} numberOfLines={1}>
                        {getStudentName(student)}
                      </Text>

                      <Pressable
                        onPress={() => removeStudent(student.id)}
                        disabled={saving}
                        style={styles.chipRemove}
                      >
                        <Text style={styles.chipRemoveText}>×</Text>
                      </Pressable>
                    </View>
                  ))}
                </View>
              )}

              <TextInput
                value={studentSearch}
                onChangeText={text => {
                  setStudentSearch(text);
                  setShowStudentOptions(true);
                }}
                onFocus={() => setShowStudentOptions(true)}
                placeholder="Search students..."
                placeholderTextColor={COLORS.MUTED}
                style={styles.wardSearchInput}
                editable={!saving}
              />
            </View>

            {studentsLoading && (
              <View style={styles.loadingRow}>
                <ActivityIndicator
                  size="small"
                  color={COLORS.REFRESH_INDICATOR}
                />
                <Text style={styles.hintText}>Loading students...</Text>
              </View>
            )}

            {!!studentsError && (
              <View style={styles.loadingRow}>
                <Text style={styles.errorText}>{studentsError}</Text>

                <Pressable onPress={loadStudents}>
                  <Text style={styles.retryText}>Retry</Text>
                </Pressable>
              </View>
            )}

            {showStudentOptions && !studentsLoading && !studentsError && (
              <View style={styles.dropdown}>
                <ScrollView
                  nestedScrollEnabled
                  keyboardShouldPersistTaps="always"
                  style={styles.dropdownScroll}
                >
                  {availableStudents.length === 0 ? (
                    <Text style={styles.noStudents}>No students found.</Text>
                  ) : (
                    availableStudents.map(student => (
                      <Pressable
                        key={String(student.id)}
                        onPress={() => selectStudent(student)}
                        style={styles.studentOption}
                      >
                        <Text style={styles.studentOptionText}>
                          {getStudentName(student)}
                          {getClassLabel(student)
                            ? ` — ${getClassLabel(student)}`
                            : ''}
                        </Text>
                      </Pressable>
                    ))
                  )}
                </ScrollView>

                <Pressable
                  style={styles.dropdownClose}
                  onPress={() => setShowStudentOptions(false)}
                >
                  <Text style={styles.dropdownCloseText}>Done selecting</Text>
                </Pressable>
              </View>
            )}
          </ScrollView>

          <View style={styles.footer}>
            <Pressable
              onPress={closeModal}
              disabled={saving}
              style={styles.cancelButton}
            >
              <Text
                style={[styles.footerButtonText, styles.secondaryButtonText]}
              >
                Cancel
              </Text>
            </Pressable>

            <Pressable
              onPress={handleCreate}
              disabled={saving || studentsLoading}
              style={[
                styles.createButton,
                (saving || studentsLoading) && styles.disabledButton,
              ]}
            >
              {saving ? (
                <ActivityIndicator size="small" color={COLORS.BUTTON_TEXT} />
              ) : (
                <Text style={styles.footerButtonText}>
                  {isEditMode ? 'Save' : 'Create'}
                </Text>
              )}
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
