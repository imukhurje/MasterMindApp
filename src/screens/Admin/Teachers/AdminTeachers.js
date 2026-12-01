import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Modal,
  Pressable,
  RefreshControl,
  Text,
  TextInput,
  useWindowDimensions,
  View,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '../../../api/client';
import styles, { COLORS } from './AdminTeachers.styles';
import TeacherIdentityCardsModal from './TeacherIdentityCardsModal';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Clipboard from '@react-native-clipboard/clipboard';
import ReactNativeBlobUtil from 'react-native-blob-util';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { getOrg } from '../../../api/client';
const PER_PAGE = 20;
function normalizeClassGroup(item) {
  const name = String(item?.name || '').trim();
  const section = String(item?.section || '').trim();
  return {
    id: Number(item?.id),
    name,
    section,
    label: section ? `${name} (${section})` : name,
  };
}
function normalizeCourse(item) {
  return {
    id: Number(item?.id),
    title: String(item?.title || '').trim(),
  };
}
function normalizeTeacher(item) {
  return {
    id: Number(item?.id),
    userId: Number(item?.user_id),
    name: String(item?.name || 'Unnamed teacher'),
    email: String(item?.email || ''),
    phone: String(item?.phone ?? ''),
    address_line1: String(item?.address_line1 ?? ''),
    address_line2: String(item?.address_line2 ?? ''),
    city: String(item?.city ?? ''),
    state: String(item?.state ?? ''),
    postal_code: String(item?.postal_code ?? ''),
    department: String(item?.department ?? ''),
    designation: String(item?.designation ?? ''),
    bio: String(item?.bio ?? ''),
    isDraft: item?.is_draft === true,
    photoUrl: String(item?.photo_url || ''),
    classGroups: (Array.isArray(item?.class_groups) ? item.class_groups : [])
      .map(normalizeClassGroup)
      .filter(item => Number.isFinite(item.id)),
    courses: (Array.isArray(item?.courses) ? item.courses : [])
      .map(normalizeCourse)
      .filter(item => Number.isFinite(item.id)),
    credentialsMessage: String(item?.credentials_message || ''),
    personnelId: Number(item?.personnel_id ?? item?.id),
  };
}
function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) {
    return '?';
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0] || ''}${
    parts[parts.length - 1][0] || ''
  }`.toUpperCase();
}
export default function AdminTeachers({ navigation }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [me, setMe] = useState(null);
  const [meta, setMeta] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [deletingTeacherId, setDeletingTeacherId] = useState(null);
  const [expandedFields, setExpandedFields] = useState({});
  const [identityCardsVisible, setIdentityCardsVisible] = useState(false);
  const [credentialsTeacher, setCredentialsTeacher] = useState(null);
  const [sendingCredentialsEmail, setSendingCredentialsEmail] = useState(false);
  const [credentialsMessageLoading, setCredentialsMessageLoading] =
    useState(false);
  const [securityTeacher, setSecurityTeacher] = useState(null);
  const [securityLoading, setSecurityLoading] = useState(false);
  const [securitySaving, setSecuritySaving] = useState(false);
  const [securityForm, setSecurityForm] = useState({
    userId: null,
    name: '',
    email: '',
    username: '',
    password: '',
    hasExistingCredentials: false,
  });
  const [bulkCredentialsVisible, setBulkCredentialsVisible] = useState(false);
  const [bulkCredentialsLoading, setBulkCredentialsLoading] = useState(false);
  const [bulkCredentialsSaving, setBulkCredentialsSaving] = useState(false);
  const [bulkCredentialsRows, setBulkCredentialsRows] = useState([]);
  const [bulkPasswordVisible, setBulkPasswordVisible] = useState({});
  const [downloadingTeachers, setDownloadingTeachers] = useState(false);
  const [showSecurityPassword, setShowSecurityPassword] = useState(false);
  const numColumns = width >= 1000 ? 3 : width >= 650 ? 2 : 1;
  const totalPages = Math.max(1, Math.ceil(totalCount / PER_PAGE));
  const canManage = Boolean(meta?.can_manage);
  const loadTeachers = useCallback(
    async ({
      requestedPage = 1,
      query = '',
      refresh = false,
      append = false,
    } = {}) => {
      try {
        if (append) {
          setLoadingMore(true);
        } else if (refresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }
        const normalizedQuery = String(query || '').trim();
        const teachersUrl =
          `/api/teachers?q=${encodeURIComponent(normalizedQuery)}` +
          `&page=${encodeURIComponent(requestedPage)}` +
          `&per_page=${PER_PAGE}`;
        if (requestedPage === 1 && !append) {
          const [meResponse, metaResponse, teachersResponse] =
            await Promise.all([
              api('/api/me'),
              api('/api/teachers/meta'),
              api(teachersUrl),
            ]);
          setMe(meResponse || null);
          setMeta(metaResponse || null);
          const rows = Array.isArray(teachersResponse?.rows)
            ? teachersResponse.rows
            : [];
          setTeachers(
            rows.map(normalizeTeacher).filter(item => Number.isFinite(item.id)),
          );
          setTotalCount(Number(teachersResponse?.count) || 0);
          setPage(Number(teachersResponse?.page) || 1);
        } else {
          const response = await api(teachersUrl);
          const rows = (Array.isArray(response?.rows) ? response.rows : [])
            .map(normalizeTeacher)
            .filter(item => Number.isFinite(item.id));
          if (append) {
            setTeachers(current => {
              const map = new Map();
              current.forEach(teacher => {
                map.set(teacher.id, teacher);
              });
              rows.forEach(teacher => {
                map.set(teacher.id, teacher);
              });
              return Array.from(map.values());
            });
          } else {
            setTeachers(rows);
          }
          setTotalCount(Number(response?.count) || 0);
          setPage(Number(response?.page) || requestedPage);
        }
        navigation.setOptions({
          title: 'Teachers',
        });
      } catch (error) {
        console.log('Admin teachers load error:', error);
        Alert.alert('Teachers', error?.message || 'Could not load teachers.');
      } finally {
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
      }
    },
    [navigation],
  );
  useFocusEffect(
    useCallback(() => {
      loadTeachers({
        requestedPage: 1,
        query: appliedSearch,
      });
    }, [appliedSearch, loadTeachers]),
  );
  const resultLabel = useMemo(
    () => `${totalCount} ${totalCount === 1 ? 'teacher' : 'teachers'}`,
    [totalCount],
  );
  function submitSearch() {
    const query = searchText.trim();
    setAppliedSearch(query);
    if (query === appliedSearch) {
      loadTeachers({
        requestedPage: 1,
        query,
      });
    }
  }
  function clearSearch() {
    setSearchText('');
    setAppliedSearch('');
    if (!appliedSearch) {
      loadTeachers({
        requestedPage: 1,
        query: '',
      });
    }
  }
  function loadNextPage() {
    if (loading || loadingMore || page >= totalPages) {
      return;
    }
    loadTeachers({
      requestedPage: page + 1,
      query: appliedSearch,
      append: true,
    });
  }
  function openAddTeacher() {
    navigation.navigate('AdminTeacherForm', {
      mode: 'add',
    });
  }
  function openEditTeacher(teacher) {
    navigation.navigate('AdminTeacherForm', {
      mode: 'edit',
      teacher,
    });
  }
  function deleteTeacher(teacher) {
    const teacherId = Number(teacher?.id);
    if (!Number.isFinite(teacherId)) {
      Alert.alert('Delete Teacher', 'Teacher profile ID is missing.');
      return;
    }
    Alert.alert('Delete Teacher', 'Delete this teacher profile?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => confirmDeleteTeacher(teacher),
      },
    ]);
  }
  function toggleExpanded(teacherId, field) {
    const key = `${teacherId}_${field}`;
    setExpandedFields(current => ({
      ...current,
      [key]: !current[key],
    }));
  }
  function renderExpandableList({
    teacherId,
    field,
    items = [],
    emptyText = '-',
    limit = 4,
  }) {
    const values = Array.isArray(items) ? items.filter(Boolean) : [];
    if (values.length === 0) {
      return <Text style={styles.infoValue}>{emptyText}</Text>;
    }
    const key = `${teacherId}_${field}`;
    const expanded = Boolean(expandedFields[key]);
    const visibleItems = expanded ? values : values.slice(0, limit);
    return (
      <Text style={styles.infoValue}>
        {visibleItems.join(', ')}
        {values.length > limit && (
          <Text
            onPress={() => toggleExpanded(teacherId, field)}
            style={styles.moreText}
          >
            {expanded ? '  show less' : '  ...more'}
          </Text>
        )}
      </Text>
    );
  }
  async function confirmDeleteTeacher(teacher) {
    const teacherId = Number(teacher?.id);
    if (!Number.isFinite(teacherId)) {
      return;
    }
    try {
      setDeletingTeacherId(teacherId);
      const response = await api(`/api/teachers/${teacherId}`, {
        method: 'DELETE',
      });
      if (response?.ok !== true) {
        throw new Error('Could not delete the teacher profile.');
      }
      setTeachers(current => current.filter(item => item.id !== teacherId));
      setTotalCount(current => Math.max(Number(current || 0) - 1, 0));
    } catch (error) {
      console.log('Delete teacher error:', error);
      Alert.alert(
        'Delete failed',
        error?.message || 'Could not delete the teacher profile.',
      );
    } finally {
      setDeletingTeacherId(null);
    }
  }
  async function handleShowCredentialsMessage(teacher) {
    const userId = Number(teacher?.userId);
    if (!Number.isInteger(userId) || userId <= 0) {
      Alert.alert(
        'Credentials Message',
        'A valid teacher user ID is required.',
      );
      return;
    }
    // Open the modal with an empty message initially.
    setCredentialsTeacher({
      ...teacher,
      credentialsMessage: '',
    });
    setCredentialsMessageLoading(true);
    try {
      const response = await api(
        `/api/personnel/${encodeURIComponent(
          userId,
        )}/credentials/message?role=teacher`,
        {
          method: 'GET',
        },
      );
      const message = String(response?.message || '').trim();
      // Update the modal with the message returned by the backend.
      setCredentialsTeacher(current => {
        if (!current || Number(current.userId) !== userId) {
          return current;
        }
        return {
          ...current,
          credentialsMessage: message,
        };
      });
    } catch (error) {
      console.log('Teacher credentials message fetch error:', error?.message);
      Alert.alert(
        'Credentials Message',
        error?.data?.message ||
          error?.message ||
          'Could not load credentials message.',
      );
    } finally {
      setCredentialsMessageLoading(false);
    }
  }
  function closeCredentialsModal() {
    if (sendingCredentialsEmail || credentialsMessageLoading) {
      return;
    }
    setCredentialsTeacher(null);
  }
  function handleCopyCredentials() {
    const message = credentialsTeacher?.credentialsMessage;
    if (!message) {
      Alert.alert(
        'Credentials Message',
        'Credentials message is not available.',
      );
      return;
    }
    Clipboard.setString(message);
    Alert.alert('Copied', 'Credentials message copied successfully.');
  }
  async function handleSendCredentialsEmail() {
    if (
      !credentialsTeacher ||
      sendingCredentialsEmail ||
      !credentialsTeacher?.credentialsMessage?.trim()
    ) {
      return;
    }
    const personnelId = Number(credentialsTeacher.userId);
    if (!Number.isInteger(personnelId) || personnelId <= 0) {
      Alert.alert('Credentials Email', 'Valid personnel ID is required.');
      return;
    }
    try {
      setSendingCredentialsEmail(true);
      const response = await api(
        `/api/personnel/${encodeURIComponent(personnelId)}/credentials/email`,
        {
          method: 'POST',
          body: JSON.stringify({
            role: 'teacher',
          }),
        },
      );
      if (response?.ok !== true) {
        throw new Error(
          response?.message || 'Could not send credentials email.',
        );
      }
      Alert.alert(
        'Email Sent',
        `Credentials email sent successfully for ${credentialsTeacher.name}.`,
      );
      setCredentialsTeacher(null);
    } catch (error) {
      console.log('Credentials email error:', error);
      Alert.alert(
        'Email Failed',
        error?.data?.message ||
          error?.message ||
          'Could not send credentials email.',
      );
    } finally {
      setSendingCredentialsEmail(false);
    }
  }
  const handleGenerateCredentials = async () => {
    if (bulkCredentialsLoading || bulkCredentialsSaving) return;
    // Teacher user IDs, not teacher profile IDs.
    const userIds = [
      ...new Set(
        teachers
          .map(teacher => Number(teacher.userId))
          .filter(id => Number.isInteger(id) && id > 0),
      ),
    ];
    if (userIds.length === 0) {
      Alert.alert(
        'Generate Credentials',
        'No valid teacher user IDs are available.',
      );
      return;
    }
    setBulkCredentialsRows([]);
    setBulkPasswordVisible({});
    setBulkCredentialsVisible(true);
    try {
      setBulkCredentialsLoading(true);
      const response = await api('/api/personnel/credentials/preview', {
        method: 'POST',
        body: JSON.stringify({
          role: 'teacher',
          user_ids: userIds,
        }),
      });
      if (!Array.isArray(response?.rows)) {
        throw new Error('Invalid credential preview response.');
      }
      const validUserIds = new Set(userIds);
      const rows = response.rows
        .filter(item => validUserIds.has(Number(item.user_id)))
        .map(item => ({
          user_id: Number(item.user_id),
          name: String(item.name || ''),
          email: String(item.email || ''),
          username: String(item.username || ''),
          password: String(item.password || ''),
          has_existing_credentials: item.has_existing_credentials === true,
        }));
      if (rows.length === 0) {
        throw new Error('No credential previews were returned.');
      }
      setBulkCredentialsRows(rows);
    } catch (error) {
      console.log('[BULK CREDENTIAL PREVIEW ERROR]', {
        status: error?.status,
        message: error?.message,
      });
      setBulkCredentialsVisible(false);
      Alert.alert(
        'Generate Credentials',
        error?.message || 'Could not generate credentials.',
      );
    } finally {
      setBulkCredentialsLoading(false);
    }
  };
  const updateBulkCredential = (userId, field, value) => {
    setBulkCredentialsRows(previous =>
      previous.map(item =>
        item.user_id === userId ? { ...item, [field]: value } : item,
      ),
    );
  };
  const closeBulkCredentialsModal = () => {
    if (bulkCredentialsSaving || bulkCredentialsLoading) return;
    setBulkCredentialsVisible(false);
    setBulkCredentialsRows([]);
    setBulkPasswordVisible({});
  };
  const handleSaveBulkCredentials = () => {
    if (bulkCredentialsSaving || bulkCredentialsLoading) return;
    if (bulkCredentialsRows.length === 0) return;
    const credentials = bulkCredentialsRows.map(row => ({
      user_id: row.user_id,
      username: row.username.trim(),
      password: row.password,
    }));
    if (credentials.some(row => !row.username || !row.password.trim())) {
      Alert.alert(
        'Validation',
        'Every teacher must have a username and password.',
      );
      return;
    }
    const usernames = credentials.map(row => row.username.toLowerCase());
    if (new Set(usernames).size !== usernames.length) {
      Alert.alert(
        'Duplicate Username',
        'Each teacher must have a unique username.',
      );
      return;
    }
    const existingCount = bulkCredentialsRows.filter(
      row => row.has_existing_credentials,
    ).length;
    if (existingCount > 0) {
      Alert.alert(
        'Replace Existing Credentials',
        `${existingCount} teacher(s) already have credentials. Saving will replace their existing credentials. Continue?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Save Credentials',
            onPress: saveBulkCredentials,
          },
        ],
      );
    } else {
      saveBulkCredentials();
    }
  };
  const saveBulkCredentials = async () => {
    if (bulkCredentialsSaving || bulkCredentialsLoading) return;
    const credentials = bulkCredentialsRows.map(row => ({
      user_id: Number(row.user_id),
      username: String(row.username || '').trim(),
      password: String(row.password || ''),
    }));
    if (
      credentials.length === 0 ||
      credentials.some(
        item =>
          !Number.isInteger(item.user_id) ||
          item.user_id <= 0 ||
          !item.username ||
          !item.password.trim(),
      )
    ) {
      Alert.alert(
        'Validation',
        'Every teacher must have a valid username and password.',
      );
      return;
    }
    try {
      setBulkCredentialsSaving(true);
      const response = await api('/api/personnel/credentials', {
        method: 'POST',
        body: JSON.stringify({
          role: 'teacher',
          credentials,
        }),
      });
      if (!Array.isArray(response?.rows)) {
        throw new Error('Invalid save credentials response.');
      }
      // Verify that all requested users were saved.
      const savedMap = new Map(
        response.rows.map(item => [
          Number(item.user_id),
          String(item.username || ''),
        ]),
      );
      const allSaved = credentials.every(
        item => savedMap.get(item.user_id) === item.username,
      );
      if (!allSaved) {
        throw new Error(
          'The server did not confirm all credentials. Review before retrying.',
        );
      }
      // Clear sensitive credentials after successful save.
      setBulkCredentialsRows([]);
      setBulkPasswordVisible({});
      setBulkCredentialsVisible(false);
      Alert.alert(
        'Credentials Saved',
        `${credentials.length} teacher credential(s) saved successfully.`,
      );
    } catch (error) {
      console.log('[BULK CREDENTIAL SAVE ERROR]', {
        status: error?.status,
        message: error?.message,
      });
      Alert.alert(
        'Save Failed',
        error?.message || 'Unable to save teacher credentials.',
      );
    } finally {
      setBulkCredentialsSaving(false);
    }
  };
  const handleDownloadTeachers = async () => {
    if (downloadingTeachers) return;
    let tempPath = null;
    try {
      setDownloadingTeachers(true);
      const org = await getOrg();
      const baseUrl = String(org?.base_url || '').replace(/\/+$/, '');
      const orgCode = String(org?.code || '');
      if (!baseUrl || !orgCode) {
        throw new Error('Organization configuration is missing.');
      }
      // Use the same authenticated token as api/client.js.
      const token = await AsyncStorage.getItem(`auth_token:${orgCode}`);
      if (!token) {
        throw new Error('Please log in before downloading.');
      }
      const url = `${baseUrl}/api/teachers/download.zip`;
      const response = await ReactNativeBlobUtil.config({
        fileCache: true,
        appendExt: 'zip',
      }).fetch('GET', url, {
        Authorization: `Bearer ${token}`,
        Accept: 'application/zip',
      });
      tempPath = response.path();
      const status = Number(response.info()?.status);
      if (status < 200 || status >= 300) {
        throw new Error(`Download failed (HTTP ${status}).`);
      }
      const fileName = `teachers_${Date.now()}.zip`;
      if (Platform.OS === 'android') {
        if (Number(Platform.Version) >= 29) {
          await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
            {
              name: fileName,
              parentFolder: '',
              mimeType: 'application/zip',
            },
            'Download',
            tempPath,
          );
          Alert.alert('Download Complete', `${fileName} saved in Downloads.`);
        } else {
          // Android 9 and below require legacy storage permission.
          const destination = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${fileName}`;
          await ReactNativeBlobUtil.fs.cp(tempPath, destination);
          Alert.alert('Download Complete', `Saved to ${destination}`);
        }
      } else {
        throw new Error('iOS export requires a document-sharing flow.');
      }
    } catch (error) {
      console.log('[TEACHERS ZIP DOWNLOAD ERROR]', {
        message: error?.message,
      });
      Alert.alert(
        'Download Failed',
        error?.message || 'Unable to download teacher data.',
      );
    } finally {
      if (tempPath) {
        try {
          await ReactNativeBlobUtil.fs.unlink(tempPath);
        } catch (_) {}
      }
      setDownloadingTeachers(false);
    }
  };
  async function handleTeacherSecurity(teacher) {
    const userId = Number(teacher?.userId);
    if (!Number.isInteger(userId) || userId <= 0) {
      Alert.alert(
        'Teacher Credentials',
        'A valid teacher user ID is required.',
      );
      return;
    }
    // Open the modal immediately and show a loading indicator.
    setSecurityTeacher(teacher);
    setSecurityLoading(true);
    setShowSecurityPassword(false);
    setSecurityForm({
      userId,
      name: teacher.name || '',
      email: teacher.email || '',
      username: '',
      password: '',
      hasExistingCredentials: false,
    });
    try {
      const response = await api('/api/personnel/credentials/preview', {
        method: 'POST',
        body: JSON.stringify({
          role: 'teacher',
          user_ids: [userId],
        }),
      });
      const rows = Array.isArray(response?.rows) ? response.rows : [];
      const credential = rows.find(row => Number(row?.user_id) === userId);
      if (!credential) {
        throw new Error('No credential preview was returned for this teacher.');
      }
      setSecurityForm({
        userId,
        name: String(credential.name || teacher.name || ''),
        email: String(credential.email || teacher.email || ''),
        username: String(credential.username || ''),
        password: String(credential.password || ''),
        hasExistingCredentials: credential.has_existing_credentials === true,
      });
    } catch (error) {
      console.log('Teacher credential preview error:', error?.message);
      Alert.alert(
        'Credentials Preview Failed',
        error?.data?.message ||
          error?.message ||
          'Could not generate teacher credentials.',
      );
      setSecurityTeacher(null);
    } finally {
      setSecurityLoading(false);
    }
  }
  function closeSecurityModal() {
    if (securitySaving || securityLoading) {
      return;
    }
    setSecurityTeacher(null);
    setShowSecurityPassword(false);
    // Clear generated credentials from component state.
    setSecurityForm({
      userId: null,
      name: '',
      email: '',
      username: '',
      password: '',
      hasExistingCredentials: false,
    });
  }
  function handleSaveTeacherCredentials() {
    if (securitySaving || securityLoading) {
      return;
    }
    const userId = Number(securityForm.userId);
    const username = securityForm.username.trim();
    const password = securityForm.password;
    if (!Number.isInteger(userId) || userId <= 0) {
      Alert.alert('Invalid Teacher', 'A valid teacher user ID is required.');
      return;
    }
    if (!username) {
      Alert.alert('Validation', 'Please enter a username.');
      return;
    }
    if (!password.trim()) {
      Alert.alert('Validation', 'Please enter a password.');
      return;
    }
    if (securityForm.hasExistingCredentials) {
      Alert.alert(
        'Replace Existing Credentials',
        'This teacher already has credentials. Saving will replace the existing credentials. Continue?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Replace Credentials',
            onPress: saveTeacherCredentials,
          },
        ],
      );
      return;
    }
    saveTeacherCredentials();
  }
  async function saveTeacherCredentials() {
    if (securitySaving) {
      return;
    }
    const userId = Number(securityForm.userId);
    const username = securityForm.username.trim();
    const password = securityForm.password;
    if (
      !Number.isInteger(userId) ||
      userId <= 0 ||
      !username ||
      !password.trim()
    ) {
      return;
    }
    try {
      setSecuritySaving(true);
      const response = await api('/api/personnel/credentials', {
        method: 'POST',
        body: JSON.stringify({
          role: 'teacher',
          credentials: [
            {
              user_id: userId,
              username,
              password,
            },
          ],
        }),
      });
      const rows = Array.isArray(response?.rows) ? response.rows : [];
      const savedCredential = rows.find(row => Number(row?.user_id) === userId);
      if (
        !savedCredential ||
        String(savedCredential.username || '') !== username
      ) {
        throw new Error(
          'The server did not confirm the saved teacher credentials.',
        );
      }
      // Clear the password from the modal state.
      setSecurityForm({
        userId: null,
        name: '',
        email: '',
        username: '',
        password: '',
        hasExistingCredentials: false,
      });
      setSecurityTeacher(null);
      setShowSecurityPassword(false);
      Alert.alert(
        'Credentials Saved',
        `Login credentials saved successfully for ${securityForm.name}.`,
      );
    } catch (error) {
      console.log('Save teacher credentials error:', error?.message);
      Alert.alert(
        'Save Failed',
        error?.data?.message ||
          error?.message ||
          'Could not save teacher credentials.',
      );
    } finally {
      setSecuritySaving(false);
    }
  }
  function renderTeacher({ item }) {
    const deleting = deletingTeacherId === item.id;
    return (
      <View
        style={[
          styles.teacherCard,
          {
            flex: numColumns > 1 ? 1 : undefined,
          },
        ]}
      >
        <View style={styles.teacherDetails}>
          <View style={styles.teacherProfileRow}>
            <View style={styles.teacherAvatarSection}>
              {item.photoUrl ? (
                <Image
                  source={{
                    uri: item.photoUrl,
                  }}
                  style={styles.teacherPhoto}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.teacherInitials}>
                  {getInitials(item.name)}
                </Text>
              )}
            </View>
            <View style={styles.teacherIdentity}>
              <View style={styles.teacherNameRow}>
                <Text numberOfLines={2} style={styles.teacherName}>
                  {item.name}
                </Text>
                {item.isDraft && (
                  <View style={styles.draftBadge}>
                    <Text style={styles.draftBadgeText}>DRAFT</Text>
                  </View>
                )}
              </View>
              <Text numberOfLines={2} style={styles.teacherEmail}>
                {item.email || '—'}
              </Text>
              {item.designation ? (
                <View style={styles.designationBadge}>
                  <Text style={styles.designationBadgeText}>
                    {item.designation}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
          <View style={styles.infoSection}>
            {item.department ? (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Department</Text>
                <Text style={styles.infoValue}>{item.department}</Text>
              </View>
            ) : null}
            {/* {item.designation ? (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Role</Text>
                <Text style={styles.infoValue}>{item.designation}</Text>
              </View>
            ) : null} */}
            {item.phone ? (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Phone</Text>
                <Text style={styles.infoValue}>{item.phone}</Text>
              </View>
            ) : null}
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Classes</Text>
              {renderExpandableList({
                teacherId: item.id,
                field: 'classes',
                items: item.classGroups.map(classGroup => classGroup.label),
                emptyText: 'No classes assigned',
                limit: 4,
              })}
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Courses</Text>
              {renderExpandableList({
                teacherId: item.id,
                field: 'courses',
                items: item.courses.map(course => course.title),
                emptyText: 'No courses assigned',
                limit: 4,
              })}
            </View>
          </View>
          {item.bio ? (
            <Text numberOfLines={3} style={styles.bioText}>
              {item.bio}
            </Text>
          ) : null}
          {canManage ? (
            <View style={styles.actionsRow}>
              {/* Edit Teacher */}
              <Pressable
                onPress={() => openEditTeacher(item)}
                style={({ pressed }) => [
                  styles.editButton,
                  pressed && styles.controlPressed,
                ]}
              >
                <Text style={styles.editButtonText}>Edit</Text>
              </Pressable>
              {/* Show Credentials Message */}
              <Pressable
                onPress={() => handleShowCredentialsMessage(item)}
                style={({ pressed }) => [
                  styles.credentialsButton,
                  pressed && styles.controlPressed,
                ]}
              >
                <Text style={styles.credentialsButtonText}>
                  Show Credentials Message
                </Text>
              </Pressable>
              {/* Security Action */}
              <Pressable
                onPress={() => handleTeacherSecurity(item)}
                style={({ pressed }) => [
                  styles.securityButton,
                  pressed && styles.controlPressed,
                ]}
              >
                <MaterialCommunityIcons
                  name="shield-outline"
                  size={19}
                  color={COLORS.CLASSROOM_FIELD_LABEL}
                />
              </Pressable>
              {/* Delete Teacher */}
              <Pressable
                onPress={() => deleteTeacher(item)}
                disabled={deleting}
                style={({ pressed }) => [
                  styles.deleteButton,
                  deleting && styles.controlDisabled,
                  pressed && !deleting && styles.controlPressed,
                ]}
              >
                {deleting ? (
                  <ActivityIndicator size="small" color={COLORS.BUTTON_TEXT} />
                ) : (
                  <Text style={styles.deleteButtonText}>Delete</Text>
                )}
              </Pressable>
            </View>
          ) : null}
        </View>
      </View>
    );
  }
  if (loading && teachers.length === 0) {
    return (
      <View style={styles.centeredScreen}>
        <ActivityIndicator size="large" color={COLORS.REFRESH_INDICATOR} />
        <Text style={styles.loadingText}>Loading teachers...</Text>
      </View>
    );
  }
  return (
    <View
      style={[
        styles.screen,
        {
          paddingBottom: Math.max(insets.bottom, 8),
        },
      ]}
    >
      <View style={styles.topActionsCard}>
        <Pressable
          onPress={() => setIdentityCardsVisible(true)}
          style={({ pressed }) => [
            styles.identityCardsButton,
            pressed && styles.pressed,
          ]}
        >
          <MaterialCommunityIcons
            name="card-account-details-outline"
            size={18}
            color={COLORS.BUTTON_TEXT}
          />
          <Text style={styles.identityCardsButtonText}>Identity Cards</Text>
        </Pressable>
        <View style={styles.topRightActions}>
          <View style={styles.teacherCountBadge}>
            <Text style={styles.teacherCountText}>
              {teachers.length} teachers
            </Text>
          </View>
          <Pressable
            onPress={openAddTeacher}
            style={({ pressed }) => [
              styles.addTeacherButton,
              pressed && styles.pressed,
            ]}
          >
            <MaterialCommunityIcons
              name="plus"
              size={17}
              color={COLORS.BUTTON_TEXT}
            />
            <Text style={styles.addTeacherButtonText}>Add Teacher</Text>
          </Pressable>
        </View>
      </View>
      {canManage && (
        <View style={styles.teacherBulkActions}>
          <Pressable
            onPress={handleDownloadTeachers}
            disabled={downloadingTeachers}
            style={[
              styles.teacherBulkButton,
              downloadingTeachers && styles.controlDisabled,
            ]}
          >
            {downloadingTeachers ? (
              <ActivityIndicator size="small" color={COLORS.TEXT} />
            ) : (
              <MaterialCommunityIcons
                name="download"
                size={18}
                color={COLORS.TEXT}
              />
            )}
            <Text style={styles.teacherBulkButtonText}>
              {downloadingTeachers ? 'Downloading...' : 'Download Data'}
            </Text>
          </Pressable>
          <Pressable
            onPress={handleGenerateCredentials}
            disabled={
              bulkCredentialsLoading || loading || teachers.length === 0
            }
            style={[
              styles.teacherBulkButton,
              (bulkCredentialsLoading || loading || teachers.length === 0) &&
                styles.controlDisabled,
            ]}
          >
            <MaterialCommunityIcons
              name="account-key-outline"
              size={18}
              color={COLORS.TEXT}
            />
            <Text style={styles.teacherBulkButtonText}>
              Generate Credentials
            </Text>
          </Pressable>
        </View>
      )}
      <View style={styles.searchCard}>
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={submitSearch}
          placeholder="Search by name, email, department or designation..."
          placeholderTextColor={COLORS.EXAM_WIZARD_PLACEHOLDER}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          style={styles.searchInput}
        />
        <Pressable
          onPress={submitSearch}
          style={({ pressed }) => [
            styles.searchButton,
            pressed && styles.controlPressed,
          ]}
        >
          <Text style={styles.searchButtonText}>Search</Text>
        </Pressable>
        <Pressable
          onPress={clearSearch}
          style={({ pressed }) => [
            styles.clearButton,
            pressed && styles.controlPressed,
          ]}
        >
          <Text style={styles.clearButtonText}>Clear</Text>
        </Pressable>
      </View>
      <View style={styles.listContainer}>
        <FlatList
          key={`teachers-${numColumns}`}
          data={teachers}
          numColumns={numColumns}
          keyExtractor={item => String(item.id)}
          renderItem={renderTeacher}
          columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
          showsVerticalScrollIndicator
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() =>
                loadTeachers({
                  requestedPage: 1,
                  query: appliedSearch,
                  refresh: true,
                })
              }
              tintColor={COLORS.REFRESH_INDICATOR}
              colors={[COLORS.REFRESH_INDICATOR]}
            />
          }
          contentContainerStyle={
            teachers.length === 0 ? styles.emptyListContent : styles.listContent
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateTitle}>No teachers found</Text>
              <Text style={styles.emptyStateText}>Try another search.</Text>
            </View>
          }
          ListFooterComponent={
            page < totalPages ? (
              <Pressable
                onPress={loadNextPage}
                disabled={loadingMore}
                style={({ pressed }) => [
                  styles.loadMoreButton,
                  loadingMore && styles.controlDisabled,
                  pressed && !loadingMore && styles.controlPressed,
                ]}
              >
                {loadingMore ? (
                  <ActivityIndicator size="small" color={COLORS.BUTTON_TEXT} />
                ) : (
                  <Text style={styles.loadMoreButtonText}>Load More</Text>
                )}
              </Pressable>
            ) : null
          }
        />
      </View>
      <View style={styles.hiddenMetadata}>
        <Text>{me?.id || ''}</Text>
        <Text>{meta?.role || ''}</Text>
      </View>
      <TeacherIdentityCardsModal
        visible={identityCardsVisible}
        onClose={() => setIdentityCardsVisible(false)}
      />
      <Modal
        visible={Boolean(credentialsTeacher)}
        transparent
        animationType="fade"
        onRequestClose={closeCredentialsModal}
      >
        <View style={styles.credentialsModalOverlay}>
          <View style={styles.credentialsModalCard}>
            <View style={styles.credentialsModalHeader}>
              <Text style={styles.credentialsModalTitle}>
                Credentials Message — {credentialsTeacher?.name || ''}
              </Text>
              <Pressable
                onPress={closeCredentialsModal}
                disabled={sendingCredentialsEmail || credentialsMessageLoading}
                style={styles.credentialsCloseButton}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={22}
                  color={COLORS.BUTTON_TEXT}
                />
              </Pressable>
            </View>
            <ScrollView
              style={styles.credentialsMessageContainer}
              contentContainerStyle={{ flexGrow: 1 }}
            >
              {credentialsMessageLoading ? (
                <View
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ActivityIndicator
                    size="large"
                    color={COLORS.BORDER_SELECTED}
                  />
                  <Text
                    style={[styles.credentialsMessageText, { marginTop: 12 }]}
                  >
                    Loading credentials message...
                  </Text>
                </View>
              ) : (
                <Text selectable style={styles.credentialsMessageText}>
                  {credentialsTeacher?.credentialsMessage ||
                    'Generate and save credentials first, then use Show Credentials Message to copy or email them.'}
                </Text>
              )}
            </ScrollView>
            <View style={styles.credentialsModalFooter}>
              <Pressable
                onPress={handleCopyCredentials}
                disabled={
                  credentialsMessageLoading ||
                  !credentialsTeacher?.credentialsMessage?.trim()
                }
                style={[
                  styles.credentialsCopyButton,
                  (credentialsMessageLoading ||
                    !credentialsTeacher?.credentialsMessage?.trim()) &&
                    styles.controlDisabled,
                ]}
              >
                <MaterialCommunityIcons
                  name="content-copy"
                  size={16}
                  color={COLORS.TEXT}
                />
                <Text style={styles.credentialsFooterButtonText}>Copy</Text>
              </Pressable>
              <Pressable
                onPress={handleSendCredentialsEmail}
                disabled={
                  credentialsMessageLoading ||
                  sendingCredentialsEmail ||
                  !credentialsTeacher?.credentialsMessage?.trim()
                }
                style={({ pressed }) => [
                  styles.credentialsSendButton,
                  (sendingCredentialsEmail ||
                    !credentialsTeacher?.credentialsMessage?.trim()) &&
                    styles.controlDisabled,
                  pressed && styles.controlPressed,
                ]}
              >
                {sendingCredentialsEmail ? (
                  <ActivityIndicator size="small" color={COLORS.TEXT} />
                ) : (
                  <Text style={styles.credentialsFooterButtonText}>
                    Send Email
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
      {/* Bulk Teacher Credentials Modal */}
      <Modal
        visible={bulkCredentialsVisible}
        transparent
        animationType="fade"
        onRequestClose={closeBulkCredentialsModal}
      >
        <View style={styles.bulkModalOverlay}>
          <View style={styles.bulkModalCard}>
            {/* Header */}
            <View style={styles.bulkModalHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bulkModalTitle}>
                  Generate Teacher Credentials
                </Text>
                <Text style={styles.bulkModalSubtitle}>
                  Review usernames and passwords before saving. Usernames are
                  unique across every account type.
                </Text>
              </View>
              <Pressable
                onPress={closeBulkCredentialsModal}
                disabled={bulkCredentialsLoading || bulkCredentialsSaving}
                style={styles.bulkCloseButton}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={22}
                  color={COLORS.TEXT}
                />
              </Pressable>
            </View>
            {bulkCredentialsLoading ? (
              <View style={styles.bulkLoading}>
                <ActivityIndicator size="large" color={COLORS.MGMT_ACCENT} />
                <Text style={styles.bulkModalSubtitle}>
                  Generating credentials...
                </Text>
              </View>
            ) : (
              <ScrollView
                style={styles.bulkModalScroll}
                contentContainerStyle={styles.bulkModalContent}
                keyboardShouldPersistTaps="handled"
                nestedScrollEnabled
              >
                {bulkCredentialsRows.map(row => (
                  <View
                    key={String(row.user_id)}
                    style={styles.bulkTeacherCard}
                  >
                    <Text style={styles.bulkTeacherName}>{row.name}</Text>
                    <Text style={styles.bulkTeacherEmail}>
                      {row.email || 'No email'}
                    </Text>
                    <Text
                      style={
                        row.has_existing_credentials
                          ? styles.bulkExistingText
                          : styles.bulkNewText
                      }
                    >
                      {row.has_existing_credentials
                        ? 'Replaces existing credentials'
                        : 'New credentials'}
                    </Text>
                    <Text style={styles.bulkInputLabel}>Username</Text>
                    <TextInput
                      value={row.username}
                      onChangeText={value =>
                        updateBulkCredential(row.user_id, 'username', value)
                      }
                      editable={!bulkCredentialsSaving}
                      autoCapitalize="none"
                      autoCorrect={false}
                      style={styles.bulkInput}
                    />
                    <Text style={styles.bulkInputLabel}>Password</Text>
                    <View style={styles.bulkPasswordRow}>
                      <TextInput
                        value={row.password}
                        onChangeText={value =>
                          updateBulkCredential(row.user_id, 'password', value)
                        }
                        editable={!bulkCredentialsSaving}
                        secureTextEntry={!bulkPasswordVisible[row.user_id]}
                        autoCapitalize="none"
                        autoCorrect={false}
                        style={styles.bulkPasswordInput}
                      />
                      <Pressable
                        onPress={() =>
                          setBulkPasswordVisible(previous => ({
                            ...previous,
                            [row.user_id]: !previous[row.user_id],
                          }))
                        }
                        style={styles.bulkEyeButton}
                      >
                        <MaterialCommunityIcons
                          name={
                            bulkPasswordVisible[row.user_id]
                              ? 'eye-off-outline'
                              : 'eye-outline'
                          }
                          size={19}
                          color={COLORS.TEXT_LIGHT}
                        />
                      </Pressable>
                    </View>
                  </View>
                ))}
              </ScrollView>
            )}
            {/* Fixed Footer */}
            <View style={styles.bulkModalFooter}>
              <Pressable
                onPress={closeBulkCredentialsModal}
                disabled={bulkCredentialsLoading || bulkCredentialsSaving}
                style={styles.bulkCancelButton}
              >
                <Text style={styles.bulkButtonText}>Close</Text>
              </Pressable>
              <Pressable
                onPress={handleSaveBulkCredentials}
                disabled={
                  bulkCredentialsLoading ||
                  bulkCredentialsSaving ||
                  bulkCredentialsRows.length === 0
                }
                style={[
                  styles.bulkSaveButton,
                  (bulkCredentialsLoading ||
                    bulkCredentialsSaving ||
                    bulkCredentialsRows.length === 0) &&
                    styles.controlDisabled,
                ]}
              >
                {bulkCredentialsSaving ? (
                  <ActivityIndicator size="small" color={COLORS.BUTTON_TEXT} />
                ) : (
                  <Text
                    style={[
                      styles.bulkButtonText,
                      { color: COLORS.BUTTON_TEXT },
                    ]}
                  >
                    Save Credentials
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        visible={Boolean(securityTeacher)}
        transparent
        animationType="fade"
        onRequestClose={closeSecurityModal}
      >
        <View style={styles.securityModalOverlay}>
          <View style={styles.securityModalCard}>
            {/* Modal Header */}
            <View style={styles.securityModalHeader}>
              <View style={styles.securityModalHeaderText}>
                <Text style={styles.securityModalTitle}>
                  Generate Teacher Credentials
                </Text>
                <Text style={styles.securityModalSubtitle}>
                  Review usernames and passwords before saving. Usernames are
                  unique across every account type.
                </Text>
              </View>
              <Pressable
                onPress={closeSecurityModal}
                disabled={securityLoading || securitySaving}
                style={({ pressed }) => [
                  styles.securityModalClose,
                  (securityLoading || securitySaving) && styles.controlDisabled,
                  pressed && styles.controlPressed,
                ]}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={23}
                  color={COLORS.BUTTON_TEXT}
                />
              </Pressable>
            </View>
            {securityLoading ? (
              <View style={styles.securityLoadingContainer}>
                <ActivityIndicator
                  size="large"
                  color={COLORS.BORDER_SELECTED}
                />
                <Text style={styles.securityLoadingText}>
                  Generating credential preview...
                </Text>
              </View>
            ) : (
              <>
                {/* Table Header */}
                <View style={styles.securityTableHeader}>
                  <Text style={[styles.securityTableHeading, { flex: 1.2 }]}>
                    Teacher
                  </Text>
                  <Text style={[styles.securityTableHeading, { flex: 1 }]}>
                    Username
                  </Text>
                  <Text style={[styles.securityTableHeading, { flex: 1 }]}>
                    Password
                  </Text>
                </View>
                {/* Teacher Details */}
                <View style={styles.securityTableBody}>
                  <View style={styles.securityTeacherInfo}>
                    <Text style={styles.securityTeacherName} numberOfLines={2}>
                      {securityForm.name}
                    </Text>
                    <Text style={styles.securityTeacherEmail} numberOfLines={2}>
                      {securityForm.email}
                    </Text>
                    {securityForm.hasExistingCredentials ? (
                      <Text style={styles.securityExistingText}>
                        Replaces existing credentials
                      </Text>
                    ) : (
                      <Text style={styles.securityNewText}>
                        New credentials
                      </Text>
                    )}
                  </View>
                  {/* Username Input */}
                  <View style={styles.securityInputSection}>
                    <Text style={styles.securityInputLabel}>Username</Text>
                    <TextInput
                      value={securityForm.username}
                      onChangeText={value =>
                        setSecurityForm(current => ({
                          ...current,
                          username: value,
                        }))
                      }
                      editable={!securitySaving}
                      autoCapitalize="none"
                      autoCorrect={false}
                      placeholder="Username"
                      placeholderTextColor={COLORS.MGMT_EMPTY_ICON}
                      style={styles.securityInput}
                    />
                  </View>
                  {/* Password Input */}
                  <View style={styles.securityInputSection}>
                    <Text style={styles.securityInputLabel}>Password</Text>
                    <View style={styles.securityPasswordBox}>
                      <TextInput
                        value={securityForm.password}
                        onChangeText={value =>
                          setSecurityForm(current => ({
                            ...current,
                            password: value,
                          }))
                        }
                        editable={!securitySaving}
                        secureTextEntry={!showSecurityPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                        placeholder="Password"
                        placeholderTextColor={COLORS.MGMT_EMPTY_ICON}
                        style={styles.securityPasswordInput}
                      />
                      <Pressable
                        onPress={() =>
                          setShowSecurityPassword(current => !current)
                        }
                        style={styles.securityEyeButton}
                      >
                        <MaterialCommunityIcons
                          name={
                            showSecurityPassword
                              ? 'eye-off-outline'
                              : 'eye-outline'
                          }
                          size={18}
                          color={COLORS.TEXT_LIGHT}
                        />
                      </Pressable>
                    </View>
                  </View>
                </View>
                {/* Footer */}
                <View style={styles.securityModalFooter}>
                  <Pressable
                    onPress={closeSecurityModal}
                    disabled={securitySaving}
                    style={[
                      styles.securityCancelButton,
                      securitySaving && styles.controlDisabled,
                    ]}
                  >
                    <Text style={styles.securityCancelText}>Close</Text>
                  </Pressable>
                  <Pressable
                    onPress={handleSaveTeacherCredentials}
                    disabled={
                      securitySaving ||
                      !securityForm.username.trim() ||
                      !securityForm.password.trim()
                    }
                    style={[
                      styles.securitySaveButton,
                      (securitySaving ||
                        !securityForm.username.trim() ||
                        !securityForm.password.trim()) &&
                        styles.controlDisabled,
                    ]}
                  >
                    {securitySaving ? (
                      <ActivityIndicator
                        size="small"
                        color={COLORS.BUTTON_TEXT}
                      />
                    ) : (
                      <Text style={styles.securitySaveText}>
                        Save Credentials
                      </Text>
                    )}
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}
