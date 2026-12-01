// src/screens/Admin/Management/AdminManagementDashboard.js

import React, { useCallback, useMemo, useRef, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Modal,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import Svg, {
  Circle,
  Path,
  Rect,
  Line,
  Text as SvgText,
} from 'react-native-svg';

import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';

import { api } from '../../../api/client';

import styles, { COLORS } from './AdminManagementDashboard.styles';

function formatCurrency(value) {
  const amount = Number(value) || 0;

  return `₹${amount.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  })}`;
}

function formatCompactCurrency(value) {
  const amount = Number(value) || 0;

  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }

  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}k`;
  }

  return `₹${amount}`;
}

const FEE_PERIOD_OPTIONS = [
  { label: 'All time', value: 'all' },
  { label: 'Last month', value: 'last_month' },
  { label: 'Last quarter', value: 'last_quarter' },
  { label: 'Custom date range', value: 'custom' },
];

function toLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseLocalDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) {
    return new Date();
  }
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function displayDate(value) {
  if (!value) return '-';
  const [year, month, day] = value.split('-');
  return `${day}-${month}-${year}`;
}

function feeQuery(filter) {
  const period = filter?.period || 'all';
  if (period === 'custom') {
    return `/api/management-dashboard/analytics?fees_period=custom&fees_start=${encodeURIComponent(
      filter.start,
    )}&fees_end=${encodeURIComponent(filter.end)}`;
  }
  return `/api/management-dashboard/analytics?fees_period=${encodeURIComponent(
    period,
  )}`;
}

function FeeDonut({ fees }) {
  const total = Math.max(Number(fees?.total) || 0, 0);
  const collected = Math.max(0, Math.min(Number(fees?.collected) || 0, total));
  const remaining = Math.max(0, total - collected);
  const percent = total > 0 ? Math.round((collected / total) * 100) : 0;
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const collectedLength = total > 0 ? (collected / total) * circumference : 0;

  return (
    <View style={styles.feeDonutArea}>
      <View style={styles.feeDonutGraphic}>
        <Svg width={190} height={190} viewBox="0 0 190 190">
          <Circle
            cx="95"
            cy="95"
            r={radius}
            stroke={COLORS.MGMT_REMAINING}
            strokeWidth={27}
            fill="none"
          />
          {total > 0 && collected > 0 && (
            <Circle
              cx="95"
              cy="95"
              r={radius}
              stroke={COLORS.MGMT_COLLECTED}
              strokeWidth={27}
              fill="none"
              rotation={-90}
              origin="95, 95"
              strokeDasharray={`${collectedLength} ${circumference}`}
            />
          )}
        </Svg>
        <View style={styles.feeDonutCenter} pointerEvents="none">
          <Text style={styles.feeDonutPercent}>{percent}%</Text>
          <Text style={styles.feeDonutCenterText}>collected</Text>
        </View>
      </View>
      <Text style={styles.feeDonutCaption}>Collected and remaining fees</Text>
      <View style={styles.feeDonutLegend}>
        <View style={styles.feeDonutLegendItem}>
          <View
            style={[
              styles.feeDonutLegendDot,
              { backgroundColor: COLORS.MGMT_COLLECTED },
            ]}
          />
          <Text style={styles.feeDonutLegendText}>Collected</Text>
        </View>
        <View style={styles.feeDonutLegendItem}>
          <View
            style={[
              styles.feeDonutLegendDot,
              { backgroundColor: COLORS.MGMT_REMAINING },
            ]}
          />
          <Text style={styles.feeDonutLegendText}>Remaining</Text>
        </View>
      </View>
      {total === 0 && (
        <Text style={styles.feeDonutEmpty}>No fees in this period</Text>
      )}
    </View>
  );
}

function normalizeAnalytics(response) {
  return {
    classes: Array.isArray(response?.classes) ? response.classes : [],

    subjects: Array.isArray(response?.subjects) ? response.subjects : [],

    fees: {
      total: Number(response?.fees?.total) || 0,
      collected: Number(response?.fees?.collected) || 0,
      remaining: Number(response?.fees?.remaining) || 0,
    },

    feeFilter: {
      period: response?.fee_filter?.period || 'all',
      start: response?.fee_filter?.start || null,
      end: response?.fee_filter?.end || null,
      basis: response?.fee_filter?.basis || 'bill_month',
    },
    financialSummary: Array.isArray(response?.financial_summary)
      ? response.financial_summary
      : [],
  };
}

const PIE_COLORS = COLORS.MGMT_PIE_COLORS;

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;

  return {
    x: centerX + radius * Math.cos(angleInRadians),

    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function createPieSlicePath(centerX, centerY, radius, startAngle, endAngle) {
  const start = polarToCartesian(centerX, centerY, radius, endAngle);

  const end = polarToCartesian(centerX, centerY, radius, startAngle);

  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

  return [
    `M ${centerX} ${centerY}`,
    `L ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    'Z',
  ].join(' ');
}

function PieChartCard({ title, items, emptyText }) {
  const chartItems = useMemo(
    () =>
      (Array.isArray(items) ? items : []).filter(
        item => Number(item?.value) > 0,
      ),
    [items],
  );

  const total = useMemo(
    () => chartItems.reduce((sum, item) => sum + (Number(item?.value) || 0), 0),
    [chartItems],
  );

  const slices = useMemo(() => {
    if (total <= 0 || chartItems.length === 0) {
      return [];
    }

    let currentAngle = 0;

    return chartItems.map((item, index) => {
      const value = Number(item?.value) || 0;

      const sliceAngle = (value / total) * 360;

      const result = {
        ...item,

        value,

        color: PIE_COLORS[index % PIE_COLORS.length],

        startAngle: currentAngle,

        endAngle: currentAngle + sliceAngle,
      };

      currentAngle += sliceAngle;

      return result;
    });
  }, [chartItems, total]);

  return (
    <View style={styles.analyticsCard}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{title}</Text>

        <View style={styles.cardCountBadge}>
          <Text style={styles.cardCountText}>{chartItems.length}</Text>
        </View>
      </View>

      {slices.length === 0 ? (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons
            name="chart-pie"
            size={34}
            color={COLORS.MGMT_EMPTY_ICON}
          />

          <Text style={styles.emptyText}>{emptyText}</Text>
        </View>
      ) : (
        <>
          <View style={styles.pieChartWrapper}>
            <Svg width={170} height={170} viewBox="0 0 170 170">
              {slices.length === 1 ? (
                <Circle cx="85" cy="85" r="70" fill={slices[0].color} />
              ) : (
                slices.map((slice, index) => (
                  <Path
                    key={`${slice?.label}-${index}`}
                    d={createPieSlicePath(
                      85,
                      85,
                      70,
                      slice.startAngle,
                      slice.endAngle,
                    )}
                    fill={slice.color}
                  />
                ))
              )}
            </Svg>

            <View style={styles.pieCenterLabel}>
              <Text style={styles.pieTotalValue}>{total}</Text>

              <Text style={styles.pieTotalLabel}>Total</Text>
            </View>
          </View>

          <View style={styles.pieLegend}>
            {slices.map((item, index) => {
              const percentage =
                total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0';

              return (
                <View
                  key={`${item?.label}-legend-${index}`}
                  style={styles.pieLegendRow}
                >
                  <View
                    style={[
                      styles.pieLegendDot,
                      {
                        backgroundColor: item.color,
                      },
                    ]}
                  />

                  <Text numberOfLines={1} style={styles.pieLegendLabel}>
                    {item?.label || 'Unknown'}
                  </Text>

                  <Text style={styles.pieLegendValue}>{item.value}</Text>

                  <Text style={styles.pieLegendPercentage}>{percentage}%</Text>
                </View>
              );
            })}
          </View>
        </>
      )}
    </View>
  );
}

function FinancialSummary({ items }) {
  const chartItems = useMemo(
    () => (Array.isArray(items) ? items : []),
    [items],
  );

  const maxAmount = useMemo(() => {
    if (chartItems.length === 0) {
      return 0;
    }

    return Math.max(
      ...chartItems.flatMap(item => [
        Number(item?.income) || 0,
        Number(item?.expenses) || 0,
      ]),
      0,
    );
  }, [chartItems]);

  const chartMax = useMemo(() => {
    if (maxAmount <= 0) {
      return 100;
    }

    /*
     * Give the highest bar a little headroom.
     */
    return maxAmount * 1.15;
  }, [maxAmount]);

  if (chartItems.length === 0) {
    return (
      <View style={styles.analyticsCard}>
        <Text style={styles.cardTitle}>Monthly Income & Expenses</Text>

        <View style={styles.emptyState}>
          <MaterialCommunityIcons
            name="chart-bar"
            size={30}
            color={COLORS.MGMT_EMPTY_ICON}
          />

          <Text style={styles.emptyText}>No financial data available.</Text>
        </View>
      </View>
    );
  }

  /*
   * SVG coordinate system.
   */
  const svgWidth = 360;
  const svgHeight = 250;

  const marginLeft = 50;
  const marginRight = 12;
  const marginTop = 18;
  const marginBottom = 42;

  const chartWidth = svgWidth - marginLeft - marginRight;

  const chartHeight = svgHeight - marginTop - marginBottom;

  const groupWidth = chartWidth / Math.max(chartItems.length, 1);

  const barWidth = Math.min(15, groupWidth * 0.27);

  const yTicks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <View style={styles.analyticsCard}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>Monthly Income & Expenses</Text>
      </View>

      <View style={styles.chartLegend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.incomeDot]} />

          <Text style={styles.legendText}>Income</Text>
        </View>

        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.expenseDot]} />

          <Text style={styles.legendText}>Expenses</Text>
        </View>
      </View>

      <View style={styles.barChartWrapper}>
        <Svg
          width="100%"
          height={svgHeight}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        >
          {/* Horizontal grid and Y axis values */}
          {yTicks.map(tick => {
            const y = marginTop + chartHeight - chartHeight * tick;

            const tickValue = chartMax * tick;

            return (
              <React.Fragment key={`grid-${tick}`}>
                <Line
                  x1={marginLeft}
                  y1={y}
                  x2={svgWidth - marginRight}
                  y2={y}
                  stroke={COLORS.MGMT_BORDER_SOFT}
                  strokeWidth="1"
                  strokeDasharray={tick === 0 ? undefined : '4 4'}
                />

                <SvgText
                  x={marginLeft - 7}
                  y={y + 4}
                  fill={COLORS.MGMT_MUTED}
                  fontSize="9"
                  textAnchor="end"
                >
                  {formatCompactCurrency(tickValue)}
                </SvgText>
              </React.Fragment>
            );
          })}

          {/* Bars */}
          {chartItems.map((item, index) => {
            const income = Number(item?.income) || 0;

            const expenses = Number(item?.expenses) || 0;

            const incomeHeight =
              chartMax > 0 ? (income / chartMax) * chartHeight : 0;

            const expenseHeight =
              chartMax > 0 ? (expenses / chartMax) * chartHeight : 0;

            const groupCenter =
              marginLeft + groupWidth * index + groupWidth / 2;

            const incomeX = groupCenter - barWidth - 2;

            const expenseX = groupCenter + 2;

            const baseY = marginTop + chartHeight;

            return (
              <React.Fragment key={item?.key || String(index)}>
                {/* Income */}
                <Rect
                  x={incomeX}
                  y={baseY - incomeHeight}
                  width={barWidth}
                  height={incomeHeight}
                  rx="3"
                  fill={COLORS.MGMT_INCOME}
                />

                {/* Expense */}
                <Rect
                  x={expenseX}
                  y={baseY - expenseHeight}
                  width={barWidth}
                  height={expenseHeight}
                  rx="3"
                  fill={COLORS.MGMT_EXPENSE}
                />

                {/* Month */}
                <SvgText
                  x={groupCenter}
                  y={baseY + 20}
                  fill={COLORS.MGMT_TEXT_SECONDARY}
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {String(item?.label || '-')}
                </SvgText>
              </React.Fragment>
            );
          })}
        </Svg>
      </View>

      <View style={styles.financialSummaryFooter}>
        {chartItems.map(item => {
          const income = Number(item?.income) || 0;

          const expenses = Number(item?.expenses) || 0;

          if (income === 0 && expenses === 0) {
            return null;
          }

          return (
            <View
              key={`summary-${item?.key}`}
              style={styles.financialSummaryRow}
            >
              <Text style={styles.financialSummaryMonth}>{item?.label}</Text>

              <Text style={styles.financialIncomeText}>
                Income: {formatCurrency(income)}
              </Text>

              <Text style={styles.financialExpenseText}>
                Expenses: {formatCurrency(expenses)}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default function AdminManagementDashboard({ navigation }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const isWideScreen = width >= 700;

  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const [me, setMe] = useState(null);

  const [onboarding, setOnboarding] = useState(null);

  const [analytics, setAnalytics] = useState(() => normalizeAnalytics({}));
  const initialToday = useMemo(() => new Date(), []);
  const [draftPeriod, setDraftPeriod] = useState('all');
  const [draftStart, setDraftStart] = useState(() =>
    toLocalDateString(
      new Date(initialToday.getFullYear(), initialToday.getMonth(), 1),
    ),
  );
  const [draftEnd, setDraftEnd] = useState(() =>
    toLocalDateString(initialToday),
  );
  const [appliedFilter, setAppliedFilter] = useState({ period: 'all' });
  const [periodMenuVisible, setPeriodMenuVisible] = useState(false);
  const [dateField, setDateField] = useState(null);
  const [feeUpdating, setFeeUpdating] = useState(false);
  const latestRequest = useRef(0);
  const appliedFilterRef = useRef({ period: 'all' });

  const selectDate = (event, selectedDate) => {
    if (Platform.OS === 'android') setDateField(null);
    if (event?.type === 'dismissed' || !selectedDate) return;
    const value = toLocalDateString(selectedDate);
    if (dateField === 'start') setDraftStart(value);
    else setDraftEnd(value);
  };

  const applyFeeFilter = async () => {
    if (feeUpdating) return;
    if (draftPeriod === 'custom' && draftStart > draftEnd) {
      Alert.alert(
        'Invalid date range',
        'Fee start date must be on or before fee end date.',
      );
      return;
    }
    const nextFilter =
      draftPeriod === 'custom'
        ? { period: 'custom', start: draftStart, end: draftEnd }
        : { period: draftPeriod };
    const request = ++latestRequest.current;
    setFeeUpdating(true);
    try {
      const response = await api(feeQuery(nextFilter));
      if (request !== latestRequest.current) return;
      appliedFilterRef.current = nextFilter;
      setAppliedFilter(nextFilter);
      setAnalytics(normalizeAnalytics(response));
    } catch (error) {
      Alert.alert(
        'Fee Overview',
        error?.message || 'Unable to apply fee filter.',
      );
    } finally {
      if (request === latestRequest.current) setFeeUpdating(false);
    }
  };

  const loadDashboard = useCallback(
    async ({ refresh = false } = {}) => {
      const request = ++latestRequest.current;
      try {
        if (refresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const [meResponse, onboardingResponse, analyticsResponse] =
          await Promise.all([
            api('/api/me'),

            api('/api/settings/v1/onboarding'),

            api(feeQuery(appliedFilterRef.current)),
          ]);

        const role = String(
          meResponse?.primary_role ||
            meResponse?.role ||
            meResponse?.actual_primary_role ||
            meResponse?.actual_role ||
            '',
        )
          .trim()
          .toLowerCase();

        const hasAccess =
          meResponse?.is_admin === true ||
          meResponse?.is_super_admin === true ||
          role === 'admin' ||
          role === 'super_admin';

        if (!hasAccess) {
          Alert.alert(
            'Access denied',
            'Only administrators can view the management dashboard.',
            [
              {
                text: 'OK',
                onPress: () => navigation.goBack(),
              },
            ],
          );

          return;
        }

        setMe(meResponse || null);

        setOnboarding(onboardingResponse || null);

        if (request === latestRequest.current)
          setAnalytics(normalizeAnalytics(analyticsResponse));
      } catch (error) {
        console.log('Management dashboard load error:', error);

        Alert.alert(
          'Management Dashboard',
          error?.message || 'Could not load management dashboard.',
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [navigation],
  );

  useFocusEffect(
    useCallback(() => {
      loadDashboard();

      return undefined;
    }, [loadDashboard]),
  );

  const schoolName = onboarding?.organization?.school_name || 'School';

  const feeItems = [
    {
      key: 'total',
      title: 'Total fees',
      value: analytics.fees.total,
      icon: 'cash-multiple',
    },
    {
      key: 'collected',
      title: 'Collected',
      value: analytics.fees.collected,
      icon: 'cash-check',
    },
    {
      key: 'remaining',
      title: 'Remaining',
      value: analytics.fees.remaining,
      icon: 'cash-clock',
    },
  ];

  if (loading) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color={COLORS.MGMT_HIGHLIGHT} />

        <Text style={styles.loadingText}>Loading management dashboard...</Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.screen,
        {
          paddingBottom: Math.max(insets.bottom, 4),
        },
      ]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() =>
              loadDashboard({
                refresh: true,
              })
            }
            tintColor={COLORS.MGMT_HIGHLIGHT}
            colors={[COLORS.MGMT_HIGHLIGHT]}
          />
        }
      >
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.heroTextArea}>
              <Text style={styles.heroTitle}>Management Dashboard</Text>

              <Text style={styles.heroSubtitle}>
                At-a-glance academic and fee insights
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <MaterialCommunityIcons
                name="view-dashboard-outline"
                size={24}
                color={COLORS.MGMT_ACCENT}
              />
            </View>
          </View>

          <View style={styles.schoolRow}>
            <MaterialCommunityIcons
              name="school-outline"
              size={15}
              color={COLORS.MGMT_MUTED}
            />

            <Text numberOfLines={1} style={styles.schoolName}>
              {schoolName}
            </Text>
          </View>
        </View>

        <View style={styles.feeOverviewPanel}>
          <Text style={styles.sectionTitle}>Fee Overview</Text>
          <Text style={styles.feeFilterLabel}>Fee period</Text>
          <View style={styles.feeFilterControls}>
            <Pressable
              onPress={() => setPeriodMenuVisible(true)}
              style={styles.feePeriodButton}
              accessibilityRole="button"
              accessibilityLabel="Choose fee period"
            >
              <Text style={styles.feePeriodButtonText}>
                {
                  FEE_PERIOD_OPTIONS.find(
                    option => option.value === draftPeriod,
                  )?.label
                }
              </Text>
              <MaterialCommunityIcons
                name="chevron-down"
                color={COLORS.MGMT_FORM_TEXT}
                size={20}
              />
            </Pressable>
            {draftPeriod === 'custom' && (
              <View style={styles.feeDateRow}>
                {[
                  { key: 'start', title: 'Fee start date', value: draftStart },
                  { key: 'end', title: 'Fee end date', value: draftEnd },
                ].map(field => (
                  <View style={styles.feeDateField} key={field.key}>
                    <Text style={styles.feeFilterLabel}>{field.title}</Text>
                    <Pressable
                      style={styles.feeDateButton}
                      onPress={() => setDateField(field.key)}
                      accessibilityRole="button"
                    >
                      <Text style={styles.feeDateButtonText}>
                        {displayDate(field.value)}
                      </Text>
                      <MaterialCommunityIcons
                        name="calendar-month-outline"
                        color={COLORS.MGMT_FORM_TEXT}
                        size={18}
                      />
                    </Pressable>
                  </View>
                ))}
              </View>
            )}
            <Pressable
              style={[
                styles.feeApplyButton,
                feeUpdating && styles.feeApplyDisabled,
              ]}
              onPress={applyFeeFilter}
              disabled={feeUpdating}
              accessibilityRole="button"
            >
              {feeUpdating ? (
                <ActivityIndicator size="small" color={COLORS.MGMT_FORM_TEXT} />
              ) : (
                <Text style={styles.feeApplyText}>Apply fee filter</Text>
              )}
            </Pressable>
          </View>

          <Text style={styles.feeDescription}>
            Based on billing month. Collected reflects the current paid status
            of those bills, regardless of payment date. Last month and last
            quarter use completed calendar periods.
          </Text>
          <Text style={styles.feeRangeText}>
            {analytics.feeFilter.start && analytics.feeFilter.end
              ? `${analytics.feeFilter.start} – ${analytics.feeFilter.end} (billing month)`
              : appliedFilter.period === 'all'
              ? 'All time'
              : FEE_PERIOD_OPTIONS.find(
                  option => option.value === appliedFilter.period,
                )?.label || 'Fee overview'}
          </Text>

          <View style={styles.feeOverviewContent}>
            <View style={styles.feeSummaryList}>
              {feeItems.map(item => (
                <View
                  key={item.key}
                  style={[
                    styles.feeSummaryCard,
                    item.key === 'total'
                      ? styles.feeSummaryTotal
                      : item.key === 'collected'
                      ? styles.feeSummaryCollected
                      : styles.feeSummaryRemaining,
                  ]}
                >
                  <Text style={styles.feeSummaryLabel}>{item.title}</Text>
                  <Text style={styles.feeSummaryValue}>
                    {formatCurrency(item.value)}
                  </Text>
                </View>
              ))}
            </View>
            <FeeDonut fees={analytics.fees} />
          </View>
        </View>

        <Modal
          transparent
          visible={periodMenuVisible}
          animationType="fade"
          onRequestClose={() => setPeriodMenuVisible(false)}
        >
          <Pressable
            style={styles.feeModalBackdrop}
            onPress={() => setPeriodMenuVisible(false)}
          >
            <View style={styles.feePeriodModal}>
              <Text style={styles.feeModalTitle}>Select fee period</Text>
              {FEE_PERIOD_OPTIONS.map(option => (
                <Pressable
                  key={option.value}
                  style={[
                    styles.feePeriodOption,
                    draftPeriod === option.value && styles.feePeriodSelected,
                  ]}
                  onPress={() => {
                    setDraftPeriod(option.value);
                    setPeriodMenuVisible(false);
                  }}
                >
                  <Text style={styles.feePeriodOptionText}>{option.label}</Text>
                  {draftPeriod === option.value && (
                    <MaterialCommunityIcons
                      name="check"
                      size={20}
                      color={COLORS.MGMT_ACCENT}
                    />
                  )}
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Modal>

        {dateField &&
          (Platform.OS === 'android' ? (
            <DateTimePicker
              mode="date"
              display="default"
              value={parseLocalDate(
                dateField === 'start' ? draftStart : draftEnd,
              )}
              onChange={selectDate}
            />
          ) : (
            <Modal
              transparent
              visible
              onRequestClose={() => setDateField(null)}
              animationType="slide"
            >
              <View style={styles.feeModalBackdrop}>
                <View style={styles.feeDateModal}>
                  <Text style={styles.feeModalTitle}>
                    Select {dateField === 'start' ? 'start' : 'end'} date
                  </Text>
                  <DateTimePicker
                    mode="date"
                    display="spinner"
                    value={parseLocalDate(
                      dateField === 'start' ? draftStart : draftEnd,
                    )}
                    onChange={selectDate}
                  />
                  <Pressable
                    style={styles.feeApplyButton}
                    onPress={() => setDateField(null)}
                  >
                    <Text style={styles.feeApplyText}>Done</Text>
                  </Pressable>
                </View>
              </View>
            </Modal>
          ))}

        <View
          style={[
            styles.analyticsGrid,
            isWideScreen && styles.analyticsGridWide,
          ]}
        >
          <View
            style={[
              styles.analyticsColumn,
              isWideScreen && styles.analyticsColumnWide,
            ]}
          >
            <PieChartCard
              title="Students by Class"
              items={analytics.classes}
              emptyText="No class data available."
            />
          </View>

          <View
            style={[
              styles.analyticsColumn,
              isWideScreen && styles.analyticsColumnWide,
            ]}
          >
            <PieChartCard
              title="Students by Subject"
              items={analytics.subjects}
              emptyText="No subject data available."
            />
          </View>
        </View>

        <FinancialSummary items={analytics.financialSummary} />
      </ScrollView>
    </View>
  );
}
