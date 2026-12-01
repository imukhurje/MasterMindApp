import React, { useCallback, useRef, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';

import { api } from '../../../api/client';
import styles, { COLORS } from './AdminParents.styles';
import AddParentModal from './AddParentModal';

const TABS = {
  ALL: 'all',
  REGISTRATIONS: 'registrations',
};

export default function AdminParents() {
  const [activeTab, setActiveTab] = useState(TABS.ALL);
  const [showAddParentModal, setShowAddParentModal] = useState(false);
  const [editingParent, setEditingParent] = useState(null);

  const [parents, setParents] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [onboarding, setOnboarding] = useState(null);
  const [capabilities, setCapabilities] = useState(null);

  const [searchText, setSearchText] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const [academicYear, setAcademicYear] = useState(null);
  const [removingParentId, setRemovingParentId] = useState(null);
  const removingParentRef = useRef(false);

  const loadParents = useCallback(async (isRefresh = false, query = '') => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');

    try {
      const searchQuery = String(query || '').trim();

      const endpoint = searchQuery
        ? `/api/parents/registered?q=${encodeURIComponent(searchQuery)}`
        : '/api/parents/registered';

      const requests = [
        api('/api/me'),
        api('/api/settings/v1/onboarding'),
        api('/api/parents/meta'),
        api(endpoint),
      ];

      const [meResponse, onboardingResponse, metaResponse, parentsResponse] =
        await Promise.all(requests);

      const allowed =
        meResponse?.is_admin === true ||
        meResponse?.is_super_admin === true ||
        ['admin', 'super_admin'].includes(
          String(meResponse?.role || '').toLowerCase(),
        ) ||
        metaResponse?.can_manage === true;

      if (!allowed) {
        setParents([]);
        setError('You do not have permission to view parents.');
        return;
      }

      setCurrentUser(meResponse);
      setOnboarding(onboardingResponse);
      setCapabilities(metaResponse);

      const parentRows = Array.isArray(parentsResponse?.parents)
        ? parentsResponse.parents
        : [];

      setParents(parentRows);
      setAcademicYear(parentsResponse?.academic_year || null);

      console.log('[ADMIN PARENTS LOADED]', {
        search: searchQuery,
        count: parentRows.length,
      });
    } catch (err) {
      console.log('[ADMIN PARENTS API ERROR]', {
        status: err?.status,
        message: err?.message,
      });

      setError(err?.message || 'Unable to load parents.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadParents();

      return undefined;
    }, [loadParents]),
  );

  const onRefresh = useCallback(() => {
    if (refreshing) return;

    loadParents(true, appliedSearch);
  }, [loadParents, refreshing, appliedSearch]);

  const applySearch = () => {
    const query = searchText.trim();

    setAppliedSearch(query);

    // Use refresh mode so the search field stays mounted.
    loadParents(true, query);
  };

  const clearSearch = () => {
    setSearchText('');
    setAppliedSearch('');

    // Fetch complete parent list again.
    loadParents(true, '');
  };

  const filteredParents = parents;

  const handleRemoveParent = parent => {
    const parentId = Number(parent?.id);

    if (
      !Number.isSafeInteger(parentId) ||
      parentId <= 0 ||
      removingParentRef.current
    ) {
      return;
    }

    Alert.alert(
      'Remove Parent',
      'Remove this parent? This removes the ward links shown here. The account is deleted only when no ward links remain.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => confirmRemoveParent(parentId),
        },
      ],
    );
  };

  const confirmRemoveParent = async parentId => {
    if (removingParentRef.current) return;

    removingParentRef.current = true;
    setRemovingParentId(parentId);

    try {
      const response = await api(`/api/parents/${parentId}`, {
        method: 'DELETE',
      });

      if (response?.ok !== true) {
        throw new Error(response?.message || 'Unable to remove parent.');
      }

      console.log('[PARENT REMOVED]', {
        parentId,
      });

      // Clear search to show the updated complete list.
      setSearchText('');
      setAppliedSearch('');

      // Refresh the registered parents after successful DELETE.
      await loadParents(true, '');

      Alert.alert('Success', 'Parent removal completed successfully.');
    } catch (error) {
      console.log('[REMOVE PARENT ERROR]', {
        parentId,
        status: error?.status,
        message: error?.message,
      });

      Alert.alert(
        'Remove Failed',
        error?.message || 'Could not remove parent. Please try again.',
      );
    } finally {
      removingParentRef.current = false;
      setRemovingParentId(null);
    }
  };

  const renderParent = ({ item }) => {
    const wards = Array.isArray(item?.wards) ? item.wards : [];

    return (
      <View style={styles.parentCard}>
        <View style={styles.parentHeader}>
          <View style={styles.parentInfo}>
            <Text style={styles.parentName}>
              {item.name || 'Unnamed Parent'}
            </Text>

            {!!item.email && (
              <Text style={styles.parentContact}>{item.email}</Text>
            )}

            {!!item.phone && (
              <Text style={styles.parentContact}>{item.phone}</Text>
            )}
          </View>

          {capabilities?.can_manage === true && (
            <View style={styles.cardActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setEditingParent(item);
                  setShowAddParentModal(true);
                }}
                style={({ pressed }) => [
                  styles.editButton,
                  pressed && { opacity: 0.75 },
                ]}
              >
                <Text style={styles.editButtonText}>Edit</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={() => handleRemoveParent(item)}
                disabled={removingParentId !== null}
                style={({ pressed }) => [
                  styles.removeButton,
                  removingParentId !== null && styles.disabledButton,
                  pressed && { opacity: 0.75 },
                ]}
              >
                {removingParentId === Number(item.id) ? (
                  <ActivityIndicator size="small" color={COLORS.BUTTON_TEXT} />
                ) : (
                  <Text style={styles.removeButtonText}>Remove</Text>
                )}
              </Pressable>
            </View>
          )}
        </View>

        <View style={styles.cardDivider} />

        {wards.length > 0 ? (
          <View style={styles.wardsContainer}>
            {wards.map((ward, index) => (
              <View key={`ward-${ward.id ?? index}`} style={styles.wardRow}>
                <Text style={styles.wardText}>
                  {ward.label || 'Unnamed Student'}
                  {ward.class_label ? ` — ${ward.class_label}` : ''}
                </Text>

                {!!ward.email && (
                  <Text style={styles.wardEmail}>{ward.email}</Text>
                )}
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.noWards}>No students linked.</Text>
        )}
      </View>
    );
  };

  const renderHeader = () => (
    <View>
      <View style={styles.addParentRow}>
        <Pressable
          style={({ pressed }) => [
            styles.addParentButton,
            pressed && styles.addParentButtonPressed,
          ]}
          onPress={() => {
            setEditingParent(null);
            setShowAddParentModal(true);
          }}
        >
          <Text style={styles.addParentButtonText}>+ Add Parent</Text>
        </Pressable>
      </View>
      <View style={styles.tabsRow}>
        <Pressable
          onPress={() => setActiveTab(TABS.ALL)}
          style={[styles.tabButton, activeTab === TABS.ALL && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === TABS.ALL && styles.activeTabText,
            ]}
          >
            All Parents
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab(TABS.REGISTRATIONS)}
          style={[
            styles.tabButton,
            activeTab === TABS.REGISTRATIONS && styles.activeTab,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === TABS.REGISTRATIONS && styles.activeTabText,
            ]}
          >
            New Registrations
          </Text>
        </Pressable>
      </View>

      {activeTab === TABS.ALL && (
        <View style={styles.searchCard}>
          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Search by name, email, phone..."
            placeholderTextColor={COLORS.MUTED}
            style={styles.searchInput}
            returnKeyType="search"
            onSubmitEditing={applySearch}
            autoCorrect={false}
          />

          <View style={styles.searchActions}>
            <Pressable onPress={applySearch} style={styles.searchButton}>
              <Text style={styles.buttonText}>Search</Text>
            </Pressable>

            <Pressable onPress={clearSearch} style={styles.clearButton}>
              <Text style={[styles.buttonText, styles.secondaryButtonText]}>
                Clear
              </Text>
            </Pressable>
          </View>
        </View>
      )}

      {activeTab === TABS.ALL && (
        <View style={styles.listHeading}>
          <Text style={styles.listHeadingText}>Parents List</Text>

          <Text style={styles.totalText}>
            {filteredParents.length} of {parents.length}
          </Text>
        </View>
      )}

      {!!error && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{error}</Text>

          <Pressable onPress={() => loadParents()} style={styles.retryButton}>
            <Text style={styles.buttonText}>Retry</Text>
          </Pressable>
        </View>
      )}
    </View>
  );

  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.REFRESH_INDICATOR} />

        <Text style={styles.loadingText}>Loading parents...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {activeTab === TABS.ALL ? (
        <FlatList
          data={error ? [] : filteredParents}
          keyExtractor={item => String(item.id)}
          renderItem={renderParent}
          ListHeaderComponent={renderHeader()}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[COLORS.REFRESH_INDICATOR]}
              tintColor={COLORS.REFRESH_INDICATOR}
            />
          }
          ListEmptyComponent={
            !error ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No parents found</Text>

                <Text style={styles.emptyDescription}>
                  Try another search or refresh the page.
                </Text>
              </View>
            ) : null
          }
        />
      ) : (
        <View style={styles.listContent}>
          {renderHeader()}

          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>New Registrations</Text>

            <Text style={styles.emptyDescription}>
              Registration data will be shown here when the API is connected.
            </Text>
          </View>

          <Pressable
            onPress={() => setActiveTab(TABS.ALL)}
            style={styles.backToParentsButton}
          >
            <Text style={styles.buttonText}>Back to All Parents</Text>
          </Pressable>
        </View>
      )}

      <AddParentModal
        visible={showAddParentModal}
        parent={editingParent}
        onClose={() => {
          setShowAddParentModal(false);
          setEditingParent(null);
        }}
        onCreated={() => {
          setShowAddParentModal(false);
          setEditingParent(null);

          // Reset search and reload the complete list
          setSearchText('');
          setAppliedSearch('');

          loadParents(true, '');
        }}
      />
    </View>
  );
}
