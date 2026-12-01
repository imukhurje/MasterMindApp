// src/screens/Admin/Accounts/tabs/ReportsTab.js

import React, { useCallback, useMemo, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import ReactNativeBlobUtil from 'react-native-blob-util';

import { api, absoluteUrl, getToken } from '../../../../api/client';

import DatePickerModal from '../modals/DatePickerModal';

import RunReportModal from '../modals/RunReportModal';

import {
  formatDisplayDate,
  getSevenDaysAgoIso,
  getTodayIso,
} from '../utils/accountsHelpers';

import styles, { COLORS } from './ReportsTab.styles';

const BASE = '/api/plugins/financial-accounting';

const REPORT_CONFIG = {
  'trial-balance': 'Trial balance',
  'balance-sheet': 'Balance sheet',
  'general-ledger': 'General ledger',
  'general-journal': 'General journal',
  'profit-and-loss': 'Profit and Loss',
  'receivables-aging': 'Receivables aging',
  'payables-aging': 'Payables aging',
  'cash-book': 'Cash book',
  'bank-book': 'Bank book',
};

const REPORT_LABELS = {
  assets: 'Assets',
  liabilities: 'Liabilities',
  equity: 'Equity',
  income: 'Income',
  expenses: 'Expenses',
};

const AGING_BUCKETS = ['0-30', '31-60', '61-90', '91+'];

const numberValue = value => Number(value) || 0;

const moneyMetric = (label, value) => ({
  label,
  value: `₹${numberValue(value).toFixed(2)}`,
});

const textMetric = (label, value) => ({
  label,
  value: String(value ?? '-'),
});

const amountOf = (...values) =>
  Math.max(0, ...values.map(value => Math.abs(numberValue(value))));

function formatMoney(value) {
  return `₹${Number(value || 0).toFixed(2)}`;
}

function flattenTrialBalance(response) {
  const data = response?.data || {};

  const filters = data?.filters || {};

  const accounts = Array.isArray(data?.accounts) ? data.accounts : [];

  const totals = data?.totals || {};

  const rows = [];

  if (filters?.date_from) {
    rows.push({
      id: 'filter-date-from',
      label: 'Filters / Date From',
      date: filters.date_from,
      debit: 0,
      credit: 0,
    });
  }

  if (filters?.date_to) {
    rows.push({
      id: 'filter-date-to',
      label: 'Filters / Date To',
      date: filters.date_to,
      debit: 0,
      credit: 0,
    });
  }

  accounts.forEach((item, index) => {
    const code = item?.code || item?.account_code || '';

    const name = item?.name || item?.account_name || '';

    rows.push({
      id: item?.id ?? `account-${index}`,

      label: [code, name].filter(Boolean).join(' - ') || `Account ${index + 1}`,

      date: '-',

      debit: Number(item?.debit ?? item?.debit_balance ?? 0) || 0,

      credit: Number(item?.credit ?? item?.credit_balance ?? 0) || 0,
    });
  });

  rows.push({
    id: 'totals',
    label: 'Totals',
    date: '-',
    debit: Number(totals?.debit) || 0,
    credit: Number(totals?.credit) || 0,
  });

  return rows;
}

function normalizeReportRows(report, response) {
  const data = response?.data || {};
  const rows = [];

  function addRow({
    id,
    label,
    date = '-',
    subtitle = '',
    metrics = [],
    amount = 0,
    debit = 0,
    credit = 0,
  }) {
    rows.push({
      id: String(id),
      label: String(label || '-'),
      date: String(date || '-'),
      subtitle: String(subtitle || ''),
      metrics,
      amount,
      debit,
      credit,
    });
  }

  if (report === 'trial-balance') {
    return flattenTrialBalance(response).map(item => ({
      ...item,
      metrics: [
        moneyMetric('Debit', item.debit),
        moneyMetric('Credit', item.credit),
      ],
      amount: amountOf(item.debit, item.credit),
    }));
  }

  // BALANCE SHEET
  if (report === 'balance-sheet') {
    ['assets', 'liabilities', 'equity'].forEach(section => {
      const items = Array.isArray(data[section]) ? data[section] : [];

      items.forEach((item, index) => {
        addRow({
          id: `${section}-${index}`,
          label: [item.account_code, item.account_name]
            .filter(Boolean)
            .join(' - '),
          subtitle: REPORT_LABELS[section],
          metrics: [moneyMetric('Amount', item.amount)],
          amount: amountOf(item.amount),
        });
      });
    });
  }

  // GENERAL LEDGER
  if (report === 'general-ledger') {
    (data.accounts || []).forEach((account, accountIndex) => {
      const accountName = [account.account_code, account.account_name]
        .filter(Boolean)
        .join(' - ');

      addRow({
        id: `ledger-account-${accountIndex}`,
        label: accountName,
        subtitle: 'Account summary',
        metrics: [
          moneyMetric('Opening', account.opening_balance),
          moneyMetric('Closing', account.closing_balance),
          moneyMetric('Movement Debit', account.movement_debit),
          moneyMetric('Movement Credit', account.movement_credit),
        ],
        amount: amountOf(
          account.opening_balance,
          account.closing_balance,
          account.movement_debit,
          account.movement_credit,
        ),
      });

      (account.entries || []).forEach((entry, entryIndex) => {
        addRow({
          id: `ledger-entry-${accountIndex}` + `-${entryIndex}`,
          label: entry.description || entry.entry_number,
          date: entry.posting_date,
          subtitle:
            `${accountName} · ` +
            `${entry.source_reference || '-'}` +
            ` · ${entry.entry_number || '-'}`,
          metrics: [
            moneyMetric('Debit', entry.debit),
            moneyMetric('Credit', entry.credit),
            moneyMetric('Running Balance', entry.running_balance),
          ],
          debit: numberValue(entry.debit),
          credit: numberValue(entry.credit),
          amount: amountOf(entry.debit, entry.credit),
        });
      });
    });
  }

  // GENERAL JOURNAL
  if (report === 'general-journal') {
    (data.entries || []).forEach((entry, entryIndex) => {
      addRow({
        id: `journal-${entryIndex}`,
        label: entry.description || entry.entry_number,
        date: entry.posting_date,
        subtitle:
          `${entry.entry_number || '-'} · ` +
          `${entry.source_reference || '-'}`,
        metrics: [
          moneyMetric('Total Debit', entry.total_debit),
          moneyMetric('Total Credit', entry.total_credit),
        ],
        amount: amountOf(entry.total_debit, entry.total_credit),
      });

      (entry.lines || []).forEach((line, lineIndex) => {
        addRow({
          id: `journal-line-${entryIndex}` + `-${lineIndex}`,
          label: [line.account_code, line.account_name]
            .filter(Boolean)
            .join(' - '),
          subtitle: `Line ${line.line_number} · ` + (line.description || ''),
          date: entry.posting_date,
          metrics: [
            moneyMetric('Debit', line.debit),
            moneyMetric('Credit', line.credit),
          ],
          debit: numberValue(line.debit),
          credit: numberValue(line.credit),
          amount: amountOf(line.debit, line.credit),
        });
      });
    });
  }

  // PROFIT AND LOSS
  if (report === 'profit-and-loss') {
    ['income', 'expenses'].forEach(section => {
      const items = Array.isArray(data[section]) ? data[section] : [];

      items.forEach((item, index) => {
        const value = item.amount ?? item.balance ?? item.total ?? 0;

        addRow({
          id: `pl-${section}-${index}`,
          label: [
            item.account_code || item.code,
            item.account_name || item.name || item.description,
          ]
            .filter(Boolean)
            .join(' - '),
          subtitle: REPORT_LABELS[section],
          metrics: [moneyMetric('Amount', value)],
          amount: amountOf(value),
        });
      });
    });
  }

  // RECEIVABLES / PAYABLES AGING
  if (report === 'receivables-aging' || report === 'payables-aging') {
    (data.items || []).forEach((item, index) => {
      addRow({
        id: `aging-${index}`,
        label:
          item.counterparty || item.source_reference || `Item ${index + 1}`,
        subtitle: [item.source_reference, item.description]
          .filter(Boolean)
          .join(' · '),
        metrics: [
          textMetric('Age (days)', item.age_days),
          textMetric('Bucket', item.bucket),
          moneyMetric('Recognized', item.recognized_amount),
          moneyMetric('Outstanding', item.outstanding_amount),
        ],
        amount: amountOf(item.outstanding_amount),
      });
    });
  }

  // CASH BOOK / BANK BOOK
  if (report === 'cash-book' || report === 'bank-book') {
    (data.entries || []).forEach((entry, index) => {
      addRow({
        id: `book-entry-${index}`,
        label: entry.description || entry.entry_number,
        date: entry.posting_date,
        subtitle: [entry.source_reference, entry.entry_number]
          .filter(Boolean)
          .join(' · '),
        metrics: [
          moneyMetric('Debit', entry.debit),
          moneyMetric('Credit', entry.credit),
        ],
        debit: numberValue(entry.debit),
        credit: numberValue(entry.credit),
        amount: amountOf(entry.debit, entry.credit),
      });
    });

    // Unreconciled records are supplied
    // separately by the Bank Book API.
    if (report === 'bank-book') {
      (data.unreconciled || []).forEach((item, index) => {
        addRow({
          id: `unreconciled-${index}`,
          label: item.reference_number || `Unreconciled ${index + 1}`,
          date: item.transaction_date,
          subtitle: `Unreconciled · ` + (item.reference || '-'),
          metrics: [
            moneyMetric('Amount', item.amount),
            textMetric('Type', item.kind),
          ],
          amount: amountOf(item.amount),
        });
      });
    }
  }

  return rows;
}

export default function ReportsTab() {
  const [dateFrom, setDateFrom] = useState(getSevenDaysAgoIso());

  const [dateTo, setDateTo] = useState(getTodayIso());

  const [search, setSearch] = useState('');

  const [minAmount, setMinAmount] = useState('');

  const [maxAmount, setMaxAmount] = useState('');

  const [appliedFilters, setAppliedFilters] = useState({
    dateFrom: getSevenDaysAgoIso(),
    dateTo: getTodayIso(),
    search: '',
    minAmount: '',
    maxAmount: '',
  });

  const [calendarVisible, setCalendarVisible] = useState(false);

  const [calendarTarget, setCalendarTarget] = useState(null);

  const [reportModalVisible, setReportModalVisible] = useState(false);

  const [runningReport, setRunningReport] = useState(false);

  const [reportResult, setReportResult] = useState(null);

  const [activeReport, setActiveReport] = useState('trial-balance');

  const [reportRows, setReportRows] = useState([]);

  const [downloadingType, setDownloadingType] = useState(null);

  const filteredRows = useMemo(() => {
    const {
      dateFrom: appliedFrom,
      dateTo: appliedTo,
      search: appliedSearch,
      minAmount: appliedMin,
      maxAmount: appliedMax,
    } = appliedFilters;

    const searchText = String(appliedSearch || '')
      .trim()
      .toLowerCase();

    const min = appliedMin === '' ? null : Number(appliedMin);

    const max = appliedMax === '' ? null : Number(appliedMax);

    return reportRows.filter(item => {
      const itemDate = item?.date && item.date !== '-' ? item.date : '';

      if (appliedFrom && itemDate && itemDate < appliedFrom) {
        return false;
      }

      if (appliedTo && itemDate && itemDate > appliedTo) {
        return false;
      }

      if (searchText) {
        const haystack = [
          item?.label,
          item?.date,
          item?.subtitle,
          ...(item?.metrics || []).map(
            metric => `${metric.label} ${metric.value}`,
          ),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(searchText)) {
          return false;
        }
      }

      const amount = Number(item?.amount) || 0;

      if (min !== null && Number.isFinite(min) && amount < min) {
        return false;
      }

      if (max !== null && Number.isFinite(max) && amount > max) {
        return false;
      }

      return true;
    });
  }, [reportRows, appliedFilters]);

  const pageTotals = useMemo(() => {
    return filteredRows.reduce(
      (totals, item) => {
        totals.debit += Number(item?.debit) || 0;
        totals.credit += Number(item?.credit) || 0;

        return totals;
      },
      {
        debit: 0,
        credit: 0,
      },
    );
  }, [filteredRows]);

  function openCalendar(target) {
    setCalendarTarget(target);
    setCalendarVisible(true);
  }

  function closeCalendar() {
    setCalendarVisible(false);
    setCalendarTarget(null);
  }

  function handleCalendarDayPress(day) {
    const value = day?.dateString;

    if (!value) {
      return;
    }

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

  function applyFilters() {
    setAppliedFilters({
      dateFrom,
      dateTo,
      search: search.trim(),
      minAmount: minAmount.trim(),
      maxAmount: maxAmount.trim(),
    });
  }

  function clearDateFilters() {
    setDateFrom('');
    setDateTo('');

    setAppliedFilters(current => ({
      ...current,
      dateFrom: '',
      dateTo: '',
    }));
  }

  const handleRunReport = useCallback(
    async ({ report, dateFrom: requestedFrom, dateTo: requestedTo }) => {
      if (runningReport) return;

      if (!REPORT_CONFIG[report]) {
        Alert.alert('Run Report', 'Please select a valid report.');
        return;
      }

      try {
        setRunningReport(true);

        const path =
          `${BASE}/reports/${report}` +
          `?date_from=${encodeURIComponent(requestedFrom)}` +
          `&date_to=${encodeURIComponent(requestedTo)}`;

        console.log('[RUN REPORT]', {
          report,
          dateFrom: requestedFrom,
          dateTo: requestedTo,
        });

        const response = await api(path, {
          method: 'GET',
        });

        if (response?.ok === false) {
          throw new Error(response?.message || 'Could not run the report.');
        }

        const rows = normalizeReportRows(report, response);

        setActiveReport(report);
        setReportResult(response);
        setReportRows(rows);

        setDateFrom(requestedFrom);
        setDateTo(requestedTo);

        setAppliedFilters(current => ({
          ...current,
          dateFrom: requestedFrom,
          dateTo: requestedTo,
          search: '',
          minAmount: '',
          maxAmount: '',
        }));

        setSearch('');
        setMinAmount('');
        setMaxAmount('');

        setReportModalVisible(false);
      } catch (error) {
        console.log('[RUN REPORT ERROR]', {
          report,
          message: error?.message,
          status: error?.status,
        });

        Alert.alert(
          'Run Report',
          error?.message || 'Could not run the selected report.',
        );
      } finally {
        setRunningReport(false);
      }
    },
    [runningReport],
  );

  const saveReportFile = useCallback(
    async type => {
      if (downloadingType || !reportResult) {
        return;
      }

      const isPdf = type === 'pdf';

      const extension = isPdf ? 'pdf' : 'docx';

      const mimeType = isPdf
        ? 'application/pdf'
        : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

      const endpoint = `${BASE}/reports/trial-balance/${extension}`;

      const from = reportResult?.data?.filters?.date_from || dateFrom || 'from';

      const to = reportResult?.data?.filters?.date_to || dateTo || 'to';

      const fileName = `trial_balance_${from}_to_${to}.${extension}`;

      let tempPath = null;

      try {
        setDownloadingType(type);

        const token = await getToken();

        if (!token) {
          throw new Error(
            'Your login session could not be found. Please log in again.',
          );
        }

        const response = await ReactNativeBlobUtil.config({
          fileCache: true,

          appendExt: extension,
        }).fetch('POST', absoluteUrl(endpoint), {
          Authorization: `Bearer ${token}`,

          Accept: mimeType,

          'Content-Type': 'application/json',
        });

        const info = response.info();

        const statusCode = Number(info?.status);

        if (
          !Number.isFinite(statusCode) ||
          statusCode < 200 ||
          statusCode >= 300
        ) {
          throw new Error(
            `${isPdf ? 'PDF' : 'DOCX'} download failed with HTTP ${
              statusCode || 'unknown'
            }.`,
          );
        }

        tempPath = response.path();

        if (!tempPath) {
          throw new Error('Downloaded report file path was not returned.');
        }

        if (Platform.OS === 'android') {
          const savedUri =
            await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
              {
                name: fileName,

                parentFolder: 'Accounts',

                mimeType,
              },

              'Download',

              tempPath,
            );

          if (!savedUri) {
            throw new Error('Could not save the report to Downloads.');
          }

          Alert.alert(
            'Download Complete',
            `Report saved in:\n\nDownloads/Accounts\n\n${fileName}`,
          );
        } else {
          const destination = `${ReactNativeBlobUtil.fs.dirs.DocumentDir}/${fileName}`;

          await ReactNativeBlobUtil.fs.cp(tempPath, destination);

          Alert.alert(
            'Download Complete',
            `Report saved in Documents:\n\n${fileName}`,
          );
        }
      } catch (error) {
        console.log(`${type} report download error:`, error);

        Alert.alert(
          isPdf ? 'Download PDF' : 'Download DOCX',

          error?.message || 'Could not download the report.',
        );
      } finally {
        if (tempPath) {
          try {
            const exists = await ReactNativeBlobUtil.fs.exists(tempPath);

            if (exists) {
              await ReactNativeBlobUtil.fs.unlink(tempPath);
            }
          } catch (cleanupError) {
            console.log('Report temp cleanup error:', cleanupError);
          }
        }

        setDownloadingType(null);
      }
    },
    [downloadingType, reportResult, dateFrom, dateTo],
  );

  return (
    <>
      <View style={styles.areaContent}>
        <View style={styles.secondaryTabs}>
          <View style={styles.secondaryTabActive}>
            <MaterialCommunityIcons
              name="chart-box-outline"
              size={16}
              color={COLORS.BUTTON_TEXT}
            />

            <Text style={styles.secondaryTabTextActive}>Reports</Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Run a report</Text>

          <Text style={styles.sectionDescription}>
            Choose a report and date window, then inspect the latest result
            below.
          </Text>

          <Pressable
            onPress={() => setReportModalVisible(true)}
            style={({ pressed }) => [
              styles.primaryButton,

              pressed && styles.pressed,
            ]}
          >
            <MaterialCommunityIcons
              name="play-circle-outline"
              size={18}
              color={COLORS.BUTTON_TEXT}
            />

            <Text style={styles.primaryButtonText}>Run a report</Text>
          </Pressable>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Latest report result</Text>

          <Text style={styles.sectionDescription}>
            The latest report is flattened into table rows so it is easier to
            scan.
          </Text>

          {reportResult && (
            <View style={styles.downloadRow}>
              <Pressable
                disabled={downloadingType !== null}
                onPress={() => saveReportFile('pdf')}
                style={[
                  styles.downloadPrimaryButton,

                  downloadingType !== null && styles.buttonDisabled,
                ]}
              >
                {downloadingType === 'pdf' ? (
                  <ActivityIndicator size="small" color={COLORS.BUTTON_TEXT} />
                ) : (
                  <MaterialCommunityIcons
                    name="file-pdf-box"
                    size={18}
                    color={COLORS.BUTTON_TEXT}
                  />
                )}

                <Text style={styles.downloadPrimaryText}>
                  {downloadingType === 'pdf'
                    ? 'Downloading...'
                    : 'Download PDF'}
                </Text>
              </Pressable>

              <Pressable
                disabled={downloadingType !== null}
                onPress={() => saveReportFile('docx')}
                style={[
                  styles.downloadOutlineButton,

                  downloadingType !== null && styles.buttonDisabled,
                ]}
              >
                {downloadingType === 'docx' ? (
                  <ActivityIndicator size="small" color={COLORS.MGMT_TEXT} />
                ) : (
                  <MaterialCommunityIcons
                    name="file-word-outline"
                    size={18}
                    color={COLORS.MGMT_TEXT}
                  />
                )}

                <Text style={styles.downloadOutlineText}>
                  {downloadingType === 'docx'
                    ? 'Downloading...'
                    : 'Download Docx'}
                </Text>
              </Pressable>
            </View>
          )}

          <View style={styles.filterRow}>
            <View style={styles.filterField}>
              <Text style={styles.filterLabel}>Date from</Text>

              <Pressable
                onPress={() => openCalendar('from')}
                style={styles.dateButton}
              >
                <Text
                  style={[
                    styles.dateButtonText,

                    !dateFrom && styles.placeholder,
                  ]}
                >
                  {dateFrom ? formatDisplayDate(dateFrom) : 'dd-mm-yyyy'}
                </Text>

                <MaterialCommunityIcons
                  name="calendar-month-outline"
                  size={18}
                  color={COLORS.MGMT_MUTED}
                />
              </Pressable>
            </View>

            <View style={styles.filterField}>
              <Text style={styles.filterLabel}>Date to</Text>

              <Pressable
                onPress={() => openCalendar('to')}
                style={styles.dateButton}
              >
                <Text
                  style={[styles.dateButtonText, !dateTo && styles.placeholder]}
                >
                  {dateTo ? formatDisplayDate(dateTo) : 'dd-mm-yyyy'}
                </Text>

                <MaterialCommunityIcons
                  name="calendar-month-outline"
                  size={18}
                  color={COLORS.MGMT_MUTED}
                />
              </Pressable>
            </View>
          </View>

          <Text style={styles.filterLabel}>Search text</Text>

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search report rows..."
            placeholderTextColor={COLORS.MGMT_EMPTY_ICON}
            style={styles.filterInput}
            returnKeyType="search"
            onSubmitEditing={applyFilters}
          />

          <View style={styles.filterRow}>
            <View style={styles.filterField}>
              <Text style={styles.filterLabel}>Min amount</Text>

              <TextInput
                value={minAmount}
                onChangeText={setMinAmount}
                keyboardType="decimal-pad"
                placeholder="0.00"
                placeholderTextColor={COLORS.MGMT_EMPTY_ICON}
                style={styles.filterInputNoMargin}
              />
            </View>

            <View style={styles.filterField}>
              <Text style={styles.filterLabel}>Max amount</Text>

              <TextInput
                value={maxAmount}
                onChangeText={setMaxAmount}
                keyboardType="decimal-pad"
                placeholder="0.00"
                placeholderTextColor={COLORS.MGMT_EMPTY_ICON}
                style={styles.filterInputNoMargin}
              />
            </View>
          </View>

          {/* Filter action buttons */}
          <View style={styles.filterActionsRow}>
            {/* Clear Date Filters */}
            <Pressable
              onPress={clearDateFilters}
              style={({ pressed }) => [
                styles.clearDateButton,
                pressed && styles.pressed,
              ]}
            >
              <MaterialCommunityIcons
                name="calendar-remove-outline"
                size={16}
                color={COLORS.MGMT_TEXT}
              />

              <Text numberOfLines={1} style={styles.clearDateButtonText}>
                Clear date filters
              </Text>
            </Pressable>

            {/* Apply Filters */}
            <Pressable
              onPress={applyFilters}
              style={({ pressed }) => [
                styles.applyFilterButton,
                pressed && styles.pressed,
              ]}
            >
              <MaterialCommunityIcons
                name="filter-outline"
                size={17}
                color={COLORS.MGMT_TEXT}
              />

              <Text numberOfLines={1} style={styles.applyFilterButtonText}>
                Apply filters
              </Text>
            </Pressable>
          </View>

          <View style={styles.divider} />

          {filteredRows.length === 0 ? (
            <View style={styles.emptyCard}>
              <MaterialCommunityIcons
                name="file-chart-outline"
                size={32}
                color={COLORS.MGMT_EMPTY_ICON}
              />

              <Text style={styles.emptyTitle}>No report result</Text>

              <Text style={styles.emptyText}>
                Run a report to see rows here.
              </Text>
            </View>
          ) : (
            <View style={styles.cardList}>
              {filteredRows.map(item => (
                <View key={String(item.id)} style={styles.reportCard}>
                  {/* Card Header */}
                  <View style={styles.reportCardHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.reportCardTitle}>{item.label}</Text>

                      {item.date && item.date !== '-' ? (
                        <Text style={styles.reportCardDate}>{item.date}</Text>
                      ) : null}
                    </View>

                    <MaterialCommunityIcons
                      name="chart-line"
                      size={21}
                      color={COLORS.MGMT_ACCENT}
                    />
                  </View>

                  {/* Description / Reference */}
                  {!!item.subtitle && (
                    <Text style={styles.reportSubtitle}>{item.subtitle}</Text>
                  )}

                  <View style={styles.dataDivider} />

                  {/* Report-specific fields */}
                  <View style={styles.reportMetricsRow}>
                    {(item.metrics || []).map((metric, index) => (
                      <View
                        key={`${metric.label}-${index}`}
                        style={styles.reportMetricItem}
                      >
                        <Text style={styles.amountLabel}>{metric.label}</Text>

                        <Text style={styles.reportMetricValue}>
                          {metric.value}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Page totals */}
          {reportResult && filteredRows.length > 0 && (
            <View style={styles.pageTotalsContainer}>
              <Text style={styles.pageTotalsTitle}>Page totals</Text>

              <View style={styles.pageTotalsRow}>
                {/* Debit Total */}
                <View style={styles.pageTotalsItem}>
                  <Text style={styles.pageTotalsLabel}>Debit</Text>

                  <Text style={styles.pageTotalsValue}>
                    {formatMoney(pageTotals.debit)}
                  </Text>
                </View>

                {/* Credit Total */}
                <View style={styles.pageTotalsItem}>
                  <Text style={styles.pageTotalsLabel}>Credit</Text>

                  <Text style={styles.pageTotalsValue}>
                    {formatMoney(pageTotals.credit)}
                  </Text>
                </View>
              </View>
            </View>
          )}

          <Text style={styles.resultCount}>
            Showing {filteredRows.length} of {reportRows.length}
          </Text>
        </View>
      </View>

      <RunReportModal
        visible={reportModalVisible}
        submitting={runningReport}
        initialDateFrom={dateFrom || getSevenDaysAgoIso()}
        initialDateTo={dateTo || getTodayIso()}
        onClose={() => {
          if (!runningReport) {
            setReportModalVisible(false);
          }
        }}
        onSubmit={handleRunReport}
      />

      <DatePickerModal
        visible={calendarVisible}
        title="Select Date"
        subtitle={
          calendarTarget === 'from'
            ? 'Select starting date'
            : 'Select ending date'
        }
        selectedDate={
          calendarTarget === 'from'
            ? dateFrom || undefined
            : dateTo || undefined
        }
        minDate={calendarTarget === 'to' ? dateFrom || undefined : undefined}
        maxDate={calendarTarget === 'from' ? dateTo || undefined : undefined}
        onClose={closeCalendar}
        onDayPress={handleCalendarDayPress}
      />
    </>
  );
}
