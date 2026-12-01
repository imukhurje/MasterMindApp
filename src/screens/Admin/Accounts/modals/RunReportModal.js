import React, { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import DatePickerModal from './DatePickerModal';

import {
  formatDisplayDate,
  getSevenDaysAgoIso,
  getTodayIso,
} from '../utils/accountsHelpers';

import styles, { COLORS } from './RunReportModal.styles';

const REPORT_OPTIONS = [
  {
    label: 'Trial balance',
    value: 'trial-balance',
  },
  {
    label: 'Balance sheet',
    value: 'balance-sheet',
  },
  {
    label: 'General ledger',
    value: 'general-ledger',
  },
  {
    label: 'General journal',
    value: 'general-journal',
  },
  {
    label: 'Profit and Loss',
    value: 'profit-and-loss',
  },
  {
    label: 'Receivables aging',
    value: 'receivables-aging',
  },
  {
    label: 'Payables aging',
    value: 'payables-aging',
  },
  {
    label: 'Cash book',
    value: 'cash-book',
  },
  {
    label: 'Bank book',
    value: 'bank-book',
  },
];

export default function RunReportModal({
  visible,
  submitting = false,
  initialDateFrom,
  initialDateTo,
  onClose,
  onSubmit,
}) {
  const [selectedReport, setSelectedReport] = useState('trial-balance');

  const [reportDropdownOpen, setReportDropdownOpen] = useState(false);

  const [dateFrom, setDateFrom] = useState(getSevenDaysAgoIso());

  const [dateTo, setDateTo] = useState(getTodayIso());

  const [calendarVisible, setCalendarVisible] = useState(false);

  const [calendarTarget, setCalendarTarget] = useState(null);

  const selectedReportLabel =
    REPORT_OPTIONS.find(item => item.value === selectedReport)?.label ||
    'Select report';

  useEffect(() => {
    if (!visible) {
      setReportDropdownOpen(false);
      return;
    }

    setDateFrom(initialDateFrom || getSevenDaysAgoIso());

    setDateTo(initialDateTo || getTodayIso());

    setSelectedReport('trial-balance');
    setReportDropdownOpen(false);
  }, [visible, initialDateFrom, initialDateTo]);

  function handleSelectReport(item) {
    if (submitting) return;

    setSelectedReport(item.value);
    setReportDropdownOpen(false);
  }

  function openCalendar(target) {
    setReportDropdownOpen(false);
    setCalendarTarget(target);
    setCalendarVisible(true);
  }

  function closeCalendar() {
    setCalendarVisible(false);
    setCalendarTarget(null);
  }

  function handleDayPress(day) {
    const value = day?.dateString;

    if (!value) return;

    if (calendarTarget === 'from') {
      setDateFrom(value);

      if (dateTo && value > dateTo) {
        setDateTo(value);
      }
    }

    if (calendarTarget === 'to') {
      setDateTo(value);

      if (dateFrom && value < dateFrom) {
        setDateFrom(value);
      }
    }

    closeCalendar();
  }

  function handleSubmit() {
    if (!selectedReport) {
      Alert.alert('Run Report', 'Please select a report.');
      return;
    }

    if (!dateFrom || !dateTo) {
      Alert.alert('Run Report', 'Please select both dates.');
      return;
    }

    if (dateFrom > dateTo) {
      Alert.alert('Run Report', 'Date from cannot be after Date to.');
      return;
    }

    setReportDropdownOpen(false);

    onSubmit?.({
      report: selectedReport,
      dateFrom,
      dateTo,
    });
  }

  function handleClose() {
    if (submitting) return;

    setReportDropdownOpen(false);
    onClose?.();
  }

  return (
    <>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={handleClose}
      >
        <View style={styles.backdrop}>
          <View style={styles.modal}>
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.title}>Run a report</Text>

                <Text style={styles.subtitle}>
                  Choose a report and date window, then inspect the latest
                  result below as a table.
                </Text>
              </View>

              <Pressable
                disabled={submitting}
                onPress={handleClose}
                style={styles.closeButton}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={22}
                  color={COLORS.BUTTON_TEXT}
                />
              </Pressable>
            </View>

            <ScrollView
              style={styles.contentScroll}
              contentContainerStyle={styles.content}
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {/* REPORT DROPDOWN */}
              <Text style={styles.label}>Report</Text>

              <Pressable
                disabled={submitting}
                accessibilityRole="button"
                accessibilityLabel="Select report"
                accessibilityState={{
                  expanded: reportDropdownOpen,
                }}
                onPress={() => setReportDropdownOpen(prev => !prev)}
                style={[
                  styles.dropdownButton,
                  reportDropdownOpen && styles.dropdownButtonActive,
                ]}
              >
                <Text numberOfLines={1} style={styles.dropdownSelectedText}>
                  {selectedReportLabel}
                </Text>

                <MaterialCommunityIcons
                  name={reportDropdownOpen ? 'chevron-up' : 'chevron-down'}
                  size={21}
                  color={COLORS.MGMT_MUTED}
                />
              </Pressable>

              {reportDropdownOpen && (
                <View style={styles.dropdownContainer}>
                  <ScrollView
                    nestedScrollEnabled
                    keyboardShouldPersistTaps="always"
                    showsVerticalScrollIndicator
                    style={styles.dropdownScroll}
                  >
                    {REPORT_OPTIONS.map((item, index) => {
                      const isSelected = selectedReport === item.value;

                      return (
                        <Pressable
                          key={item.value}
                          onPress={() => handleSelectReport(item)}
                          style={[
                            styles.dropdownOption,
                            isSelected && styles.dropdownOptionSelected,
                            index === REPORT_OPTIONS.length - 1 &&
                              styles.dropdownOptionLast,
                          ]}
                        >
                          <Text
                            style={[
                              styles.dropdownOptionText,
                              isSelected && styles.dropdownOptionTextSelected,
                            ]}
                          >
                            {item.label}
                          </Text>

                          {isSelected && (
                            <MaterialCommunityIcons
                              name="check"
                              size={17}
                              color={COLORS.BORDER_SELECTED}
                            />
                          )}
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>
              )}

              {/* DATE FIELDS */}
              <View style={styles.row}>
                <View style={styles.field}>
                  <Text style={styles.label}>Date from</Text>

                  <Pressable
                    disabled={submitting}
                    onPress={() => openCalendar('from')}
                    style={styles.dateButton}
                  >
                    <Text style={styles.dateText}>
                      {formatDisplayDate(dateFrom)}
                    </Text>

                    <MaterialCommunityIcons
                      name="calendar-month-outline"
                      size={18}
                      color={COLORS.MGMT_MUTED}
                    />
                  </Pressable>
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Date to</Text>

                  <Pressable
                    disabled={submitting}
                    onPress={() => openCalendar('to')}
                    style={styles.dateButton}
                  >
                    <Text style={styles.dateText}>
                      {formatDisplayDate(dateTo)}
                    </Text>

                    <MaterialCommunityIcons
                      name="calendar-month-outline"
                      size={18}
                      color={COLORS.MGMT_MUTED}
                    />
                  </Pressable>
                </View>
              </View>

              {/* ACTION BUTTONS */}
              <View style={styles.actions}>
                <Pressable
                  disabled={submitting}
                  onPress={handleClose}
                  style={styles.cancelButton}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>

                <Pressable
                  disabled={submitting}
                  onPress={handleSubmit}
                  style={[
                    styles.submitButton,
                    submitting && styles.disabledButton,
                  ]}
                >
                  {submitting ? (
                    <ActivityIndicator
                      size="small"
                      color={COLORS.BUTTON_TEXT}
                    />
                  ) : (
                    <MaterialCommunityIcons
                      name="file-chart-outline"
                      size={18}
                      color={COLORS.BUTTON_TEXT}
                    />
                  )}

                  <Text style={styles.submitText}>
                    {submitting ? 'Running...' : 'Post report request'}
                  </Text>
                </Pressable>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <DatePickerModal
        visible={calendarVisible}
        title="Select Date"
        subtitle={
          calendarTarget === 'from'
            ? 'Select starting date'
            : 'Select ending date'
        }
        selectedDate={calendarTarget === 'from' ? dateFrom : dateTo}
        minDate={calendarTarget === 'to' ? dateFrom || undefined : undefined}
        maxDate={calendarTarget === 'from' ? dateTo || undefined : undefined}
        onClose={closeCalendar}
        onDayPress={handleDayPress}
      />
    </>
  );
}
