import React, { useCallback, useEffect, useRef, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { api } from '../../../api/client';
import styles, { COLORS } from './AssignQuestionsModal.styles';

export default function AssignQuestionsModal({
  visible,
  classworkId,
  onClose,
  onSaved,
}) {
  const [search, setSearch] = useState('');
  const [availableQuestions, setAvailableQuestions] = useState([]);
  const [assignedQuestions, setAssignedQuestions] = useState([]);

  const [loadingAssigned, setLoadingAssigned] = useState(false);
  const [loadingOptions, setLoadingOptions] = useState(false);
  const [saving, setSaving] = useState(false);

  const [loadError, setLoadError] = useState('');
  const [optionsError, setOptionsError] = useState('');

  const assignedRequestRef = useRef(0);
  const optionsRequestRef = useRef(0);
  const openRef = useRef(false);

  const validId =
    Number.isInteger(Number(classworkId)) && Number(classworkId) > 0;

  // Load already-assigned questions.
  const loadAssignedQuestions = useCallback(async () => {
    if (!validId) return;

    const requestId = ++assignedRequestRef.current;

    setLoadingAssigned(true);
    setLoadError('');

    try {
      const response = await api(
        `/api/classworks/${encodeURIComponent(classworkId)}/questions`,
      );

      if (!openRef.current || requestId !== assignedRequestRef.current) {
        return;
      }

      const rows = Array.isArray(response?.questions) ? response.questions : [];

      const seen = new Set();

      const normalized = rows
        .filter(item => {
          const id = Number(item?.id);
          if (!Number.isInteger(id) || id <= 0 || seen.has(id)) {
            return false;
          }
          seen.add(id);
          return true;
        })
        .sort((a, b) => Number(a.position ?? 0) - Number(b.position ?? 0))
        .map(item => ({
          id: Number(item.id),
          text: String(item.text || ''),
          marks: String(item.marks ?? 10),
        }));

      setAssignedQuestions(normalized);
    } catch (error) {
      if (!openRef.current || requestId !== assignedRequestRef.current) {
        return;
      }

      setLoadError(error?.message || 'Could not load assigned questions.');
    } finally {
      if (openRef.current && requestId === assignedRequestRef.current) {
        setLoadingAssigned(false);
      }
    }
  }, [classworkId, validId]);

  // Reset and load whenever the modal opens.
  useEffect(() => {
    openRef.current = visible;

    if (visible && validId) {
      setSearch('');
      setAvailableQuestions([]);
      setAssignedQuestions([]);
      setLoadError('');
      setOptionsError('');
      loadAssignedQuestions();
    }

    return () => {
      openRef.current = false;
      assignedRequestRef.current += 1;
      optionsRequestRef.current += 1;
    };
  }, [visible, validId, loadAssignedQuestions]);

  // Search available questions with debounce.
  useEffect(() => {
    if (!visible || !validId) return;

    const requestId = ++optionsRequestRef.current;
    let cancelled = false;

    setLoadingOptions(true);
    setOptionsError('');

    const timer = setTimeout(
      async () => {
        try {
          const response = await api(
            `/api/classworks/${encodeURIComponent(classworkId)}` +
              `/questions/options?q=${encodeURIComponent(search.trim())}`,
          );

          if (
            cancelled ||
            !openRef.current ||
            requestId !== optionsRequestRef.current
          ) {
            return;
          }

          setAvailableQuestions(
            Array.isArray(response?.questions) ? response.questions : [],
          );
        } catch (error) {
          if (
            cancelled ||
            !openRef.current ||
            requestId !== optionsRequestRef.current
          ) {
            return;
          }

          setAvailableQuestions([]);
          setOptionsError(error?.message || 'Could not load questions.');
        } finally {
          if (
            !cancelled &&
            openRef.current &&
            requestId === optionsRequestRef.current
          ) {
            setLoadingOptions(false);
          }
        }
      },
      search.trim() ? 350 : 0,
    );

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [visible, validId, classworkId, search]);

  function handleAdd(question) {
    const questionId = Number(question?.id);

    if (!Number.isInteger(questionId) || questionId <= 0) return;

    setAssignedQuestions(previous => {
      if (previous.some(item => item.id === questionId)) {
        return previous;
      }

      return [
        ...previous,
        {
          id: questionId,
          text: String(question?.text || ''),
          marks: '10',
        },
      ];
    });
  }

  function handleRemove(questionId) {
    setAssignedQuestions(previous =>
      previous.filter(item => item.id !== questionId),
    );
  }

  function handleMarksChange(questionId, value) {
    // Allow whole numbers or decimals.
    const cleaned = value.replace(/[^0-9.]/g, '');

    if (!/^\d*\.?\d*$/.test(cleaned)) return;

    setAssignedQuestions(previous =>
      previous.map(item =>
        item.id === questionId ? { ...item, marks: cleaned } : item,
      ),
    );
  }

  function handleClose() {
    if (saving) return;

    Keyboard.dismiss();
    onClose?.();
  }

  async function handleSave() {
    if (saving || loadingAssigned || loadError || !validId) return;

    const assignments = [];

    for (const question of assignedQuestions) {
      const rawMarks = question.marks.trim();
      const marks = Number(rawMarks);

      if (!rawMarks || !Number.isFinite(marks) || marks < 0) {
        Alert.alert(
          'Invalid Marks',
          'Please enter valid non-negative marks for every assigned question.',
        );
        return;
      }

      assignments.push({
        id: question.id,
        marks,
      });
    }

    try {
      setSaving(true);
      Keyboard.dismiss();

      const response = await api(
        `/api/classworks/${encodeURIComponent(classworkId)}/questions`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ assignments }),
        },
      );

      if (!Array.isArray(response?.questions)) {
        throw new Error('Could not confirm saved questions.');
      }

      onSaved?.(response.questions);
      onClose?.();
    } catch (error) {
      Alert.alert(
        'Save Questions Failed',
        error?.message || 'Could not save assigned questions.',
      );
    } finally {
      setSaving(false);
    }
  }

  const assignedIds = new Set(assignedQuestions.map(item => item.id));

  const filteredAvailable = availableQuestions.filter(
    item => !assignedIds.has(Number(item.id)),
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          {/* Fixed Header */}
          <View style={styles.header}>
            <View style={styles.headerInfo}>
              <Text style={styles.title}>Assign Questions</Text>

              <Text style={styles.subtitle}>
                Choose questions from this Classwork's courses.
              </Text>
            </View>

            <Pressable
              disabled={saving}
              onPress={handleClose}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>

          {/* Scrollable Content */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator
            nestedScrollEnabled
          >
            <Text style={styles.sectionTitle}>Find questions</Text>

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search selected courses..."
              placeholderTextColor={COLORS.MUTED}
              style={styles.searchInput}
              editable={!saving}
              autoCorrect={false}
            />

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Available questions</Text>

            {loadingOptions ? (
              <ActivityIndicator style={styles.loader} color={COLORS.PRIMARY} />
            ) : optionsError ? (
              <Text style={styles.errorText}>{optionsError}</Text>
            ) : filteredAvailable.length === 0 ? (
              <Text style={styles.emptyText}>
                No matching questions available.
              </Text>
            ) : (
              filteredAvailable.map(question => (
                <View key={String(question.id)} style={styles.questionRow}>
                  <Text style={styles.questionText}>{question.text}</Text>

                  <Pressable
                    disabled={saving}
                    onPress={() => handleAdd(question)}
                    style={styles.addButton}
                  >
                    <Text style={styles.addButtonText}>Add</Text>
                  </Pressable>
                </View>
              ))
            )}

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Assigned questions</Text>

            <Text style={styles.countText}>
              {assignedQuestions.length} assigned
            </Text>

            {loadingAssigned ? (
              <ActivityIndicator style={styles.loader} color={COLORS.PRIMARY} />
            ) : loadError ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{loadError}</Text>

                <Pressable onPress={loadAssignedQuestions}>
                  <Text style={styles.retryText}>Retry</Text>
                </Pressable>
              </View>
            ) : assignedQuestions.length === 0 ? (
              <Text style={styles.emptyText}>No questions assigned yet.</Text>
            ) : (
              assignedQuestions.map((question, index) => (
                <View key={String(question.id)} style={styles.questionRow}>
                  <Text style={styles.questionText}>
                    {index + 1}. {question.text}
                  </Text>

                  <TextInput
                    value={question.marks}
                    onChangeText={value =>
                      handleMarksChange(question.id, value)
                    }
                    keyboardType="decimal-pad"
                    selectTextOnFocus
                    editable={!saving}
                    style={styles.marksInput}
                    placeholder="Marks"
                    placeholderTextColor={COLORS.MUTED}
                  />

                  <Pressable
                    disabled={saving}
                    onPress={() => handleRemove(question.id)}
                    style={styles.removeButton}
                  >
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </Pressable>
                </View>
              ))
            )}
          </ScrollView>

          {/* Fixed Footer */}
          <View style={styles.footer}>
            <Pressable
              disabled={saving}
              onPress={handleClose}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>

            <Pressable
              disabled={
                saving || loadingAssigned || Boolean(loadError) || !validId
              }
              onPress={handleSave}
              style={[
                styles.saveButton,
                (saving || loadingAssigned || Boolean(loadError) || !validId) &&
                  styles.disabledButton,
              ]}
            >
              {saving ? (
                <ActivityIndicator size="small" color={COLORS.BUTTON_TEXT} />
              ) : (
                <MaterialCommunityIcons
                  name="content-save-outline"
                  size={17}
                  color={COLORS.BUTTON_TEXT}
                />
              )}

              <Text style={styles.saveButtonText}>
                {saving ? 'Saving...' : 'Save questions'}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
