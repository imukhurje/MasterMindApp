// src/screens/Admin/Management/AdminManagementDashboard.styles.js

import { StyleSheet } from 'react-native';

import { COLORS } from '../../../theme/colors';

export { COLORS };

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.MGMT_BG,
  },

  content: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 30,
  },

  loadingScreen: {
    flex: 1,
    backgroundColor: COLORS.MGMT_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: COLORS.MGMT_MUTED,
    fontSize: 12,
    marginTop: 10,
  },

  heroCard: {
    backgroundColor: COLORS.MGMT_CARD,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 16,

    padding: 14,

    marginBottom: 18,
  },

  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  heroTextArea: {
    flex: 1,
    paddingRight: 10,
  },

  heroTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 18,
    fontWeight: '900',
  },

  heroSubtitle: {
    color: COLORS.MGMT_MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  heroIcon: {
    width: 44,
    height: 44,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.MGMT_ICON_BG,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 13,
  },

  schoolRow: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 6,

    marginTop: 13,
    paddingTop: 11,

    borderTopWidth: 1,
    borderTopColor: COLORS.MGMT_DIVIDER,
  },

  schoolName: {
    flex: 1,

    color: COLORS.MGMT_MUTED,

    fontSize: 11,
    fontWeight: '700',
  },

  sectionTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 15,
    fontWeight: '900',

    marginBottom: 10,
  },

  feeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,

    marginBottom: 18,
  },

  feeGridMobile: {
    flexDirection: 'column',
  },

  feeCard: {
    backgroundColor: COLORS.MGMT_CARD,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 14,

    padding: 13,
  },

  feeCardWide: {
    flex: 1,
    minWidth: 180,
  },

  feeCardMobile: {
    width: '100%',
  },

  feeCardIcon: {
    width: 36,
    height: 36,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.MGMT_ICON_BG,

    borderRadius: 10,

    marginBottom: 11,
  },

  feeLabel: {
    color: COLORS.MGMT_MUTED,

    fontSize: 11,
    fontWeight: '700',
  },

  feeValue: {
    color: COLORS.MGMT_TEXT,

    fontSize: 22,
    fontWeight: '900',

    marginTop: 4,
  },

  analyticsGrid: {
    gap: 12,
  },

  analyticsGridWide: {
    flexDirection: 'row',
  },

  analyticsColumn: {
    width: '100%',
  },

  analyticsColumnWide: {
    flex: 1,
    minWidth: 0,
  },

  analyticsCard: {
    backgroundColor: COLORS.MGMT_CARD,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 16,

    padding: 13,

    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 13,
  },

  cardTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 14,
    fontWeight: '900',
  },

  cardCountBadge: {
    minWidth: 26,
    height: 26,

    paddingHorizontal: 7,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.MGMT_ICON_BG,

    borderRadius: 999,
  },

  cardCountText: {
    color: COLORS.MGMT_ACCENT,

    fontSize: 10,
    fontWeight: '900',
  },

  distributionList: {
    gap: 12,
  },

  distributionItem: {
    width: '100%',
  },

  distributionTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    marginBottom: 5,
  },

  distributionLabel: {
    flex: 1,

    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 11,
    fontWeight: '700',

    paddingRight: 10,
  },

  distributionValue: {
    color: COLORS.MGMT_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  progressTrack: {
    width: '100%',
    height: 8,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderRadius: 999,

    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',

    backgroundColor: COLORS.MGMT_PROGRESS,

    borderRadius: 999,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',

    paddingVertical: 24,
  },

  emptyText: {
    color: COLORS.MGMT_MUTED,

    fontSize: 11,
    textAlign: 'center',

    marginTop: 7,
  },

  chartLegend: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 14,

    marginTop: 11,
    marginBottom: 14,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 5,
  },

  legendDot: {
    width: 8,
    height: 8,

    borderRadius: 4,
  },

  incomeDot: {
    backgroundColor: COLORS.MGMT_INCOME,
  },

  expenseDot: {
    backgroundColor: COLORS.MGMT_EXPENSE,
  },

  legendText: {
    color: COLORS.MGMT_MUTED,

    fontSize: 10,
    fontWeight: '700',
  },

  financialList: {
    gap: 14,
  },

  financialMonth: {
    borderTopWidth: 1,
    borderTopColor: COLORS.MGMT_DIVIDER_SOFT,

    paddingTop: 11,
  },

  monthLabel: {
    color: COLORS.MGMT_TEXT,

    fontSize: 12,
    fontWeight: '900',

    marginBottom: 8,
  },

  monthBars: {
    gap: 7,
  },

  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 7,
  },

  amountTypeLabel: {
    width: 52,

    color: COLORS.MGMT_MUTED,

    fontSize: 9,
    fontWeight: '700',
  },

  amountBarTrack: {
    flex: 1,
    height: 9,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderRadius: 999,

    overflow: 'hidden',
  },

  incomeBar: {
    height: '100%',

    backgroundColor: COLORS.MGMT_INCOME,

    borderRadius: 999,
  },

  expenseBar: {
    height: '100%',

    backgroundColor: COLORS.MGMT_EXPENSE,

    borderRadius: 999,
  },

  amountValue: {
    width: 76,

    color: COLORS.MGMT_TEXT_SECONDARY,

    textAlign: 'right',

    fontSize: 9,
    fontWeight: '800',
  },

  pieChartWrapper: {
    width: 170,
    height: 170,

    alignSelf: 'center',

    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 4,
    marginBottom: 18,
  },

  pieCenterLabel: {
    position: 'absolute',

    width: 68,
    height: 68,

    borderRadius: 34,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.MGMT_CARD,
  },

  pieTotalValue: {
    color: COLORS.MGMT_TEXT,

    fontSize: 18,
    fontWeight: '900',
  },

  pieTotalLabel: {
    color: COLORS.MGMT_MUTED,

    fontSize: 9,
    fontWeight: '700',

    marginTop: 1,
  },

  pieLegend: {
    width: '100%',

    gap: 9,
  },

  pieLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',

    minHeight: 24,
  },

  pieLegendDot: {
    width: 9,
    height: 9,

    borderRadius: 5,

    marginRight: 8,
  },

  pieLegendLabel: {
    flex: 1,

    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 11,
    fontWeight: '700',

    paddingRight: 5,
  },

  pieLegendValue: {
    minWidth: 25,

    color: COLORS.MGMT_TEXT,

    fontSize: 11,
    fontWeight: '900',

    textAlign: 'right',
  },

  pieLegendPercentage: {
    width: 48,

    color: COLORS.MGMT_MUTED,

    fontSize: 9,
    fontWeight: '700',

    textAlign: 'right',

    marginLeft: 5,
  },

  barChartWrapper: {
    width: '100%',

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 12,

    paddingHorizontal: 4,
    paddingTop: 8,

    overflow: 'hidden',
  },

  financialSummaryFooter: {
    marginTop: 12,

    gap: 7,
  },

  financialSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 9,

    paddingHorizontal: 10,
    paddingVertical: 8,

    gap: 8,
  },

  financialSummaryMonth: {
    width: 35,

    color: COLORS.MGMT_TEXT,

    fontSize: 10,
    fontWeight: '900',
  },

  financialIncomeText: {
    flex: 1,

    color: COLORS.MGMT_INCOME,

    fontSize: 9,
    fontWeight: '800',
  },

  financialExpenseText: {
    flex: 1,

    color: COLORS.MGMT_EXPENSE,

    fontSize: 9,
    fontWeight: '800',

    textAlign: 'right',
  },
  feeOverviewPanel: {
    backgroundColor: COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,
    borderRadius: 16,
    padding: 14,
    marginBottom: 18,
  },
  feeFilterLabel: {
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 7,
  },
  feeFilterControls: { gap: 10, marginBottom: 14 },
  feePeriodButton: {
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.MGMT_CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  feePeriodButtonText: {
    color: COLORS.MGMT_TEXT,
    fontSize: 13,
    fontWeight: '600',
  },
  feeDateRow: { flexDirection: 'row', gap: 10 },
  feeDateField: { flex: 1, minWidth: 0 },
  feeDateButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.MGMT_CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,
    borderRadius: 10,
    paddingHorizontal: 9,
    gap: 5,
  },
  feeDateButtonText: {
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 12,
    flexShrink: 1,
  },
  feeApplyButton: {
    minHeight: 43,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,
    backgroundColor: COLORS.MGMT_FILTER_BG,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  feeApplyDisabled: { opacity: 0.6 },
  feeApplyText: { color: COLORS.MGMT_TEXT, fontSize: 13, fontWeight: '800' },
  feeDescription: {
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 11,
    lineHeight: 18,
    marginBottom: 10,
  },
  feeRangeText: {
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 14,
  },
  feeOverviewContent: { gap: 18 },
  feeSummaryList: { gap: 10 },
  feeSummaryCard: {
    minHeight: 78,
    justifyContent: 'center',
    backgroundColor: COLORS.MGMT_SUMMARY_BG,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,
    borderLeftWidth: 4,
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  feeSummaryTotal: { borderLeftColor: COLORS.MGMT_HIGHLIGHT },
  feeSummaryCollected: { borderLeftColor: COLORS.MGMT_COLLECTED },
  feeSummaryRemaining: { borderLeftColor: COLORS.MGMT_REMAINING },
  feeSummaryLabel: {
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 12,
    marginBottom: 5,
  },
  feeSummaryValue: { color: COLORS.MGMT_TEXT, fontSize: 21, fontWeight: '900' },
  feeDonutArea: { alignItems: 'center', paddingBottom: 4 },
  feeDonutGraphic: {
    width: 190,
    height: 190,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feeDonutCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: 115,
    height: 115,
    borderRadius: 58,
    backgroundColor: COLORS.MGMT_CARD,
  },
  feeDonutPercent: { color: COLORS.MGMT_TEXT, fontSize: 27, fontWeight: '900' },
  feeDonutCenterText: {
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 12,
    marginTop: 3,
  },
  feeDonutCaption: {
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  feeDonutLegend: { flexDirection: 'row', gap: 17, marginTop: 12 },
  feeDonutLegendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  feeDonutLegendDot: { width: 9, height: 9, borderRadius: 5 },
  feeDonutLegendText: { color: COLORS.MGMT_MUTED, fontSize: 11 },
  feeDonutEmpty: { color: COLORS.MGMT_MUTED, fontSize: 11, marginTop: 8 },
  feeModalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.MGMT_BACKDROP,
    justifyContent: 'center',
    padding: 22,
  },
  feePeriodModal: {
    backgroundColor: COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,
    borderRadius: 14,
    padding: 14,
  },
  feeModalTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  feePeriodOption: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  feePeriodSelected: { backgroundColor: COLORS.MGMT_ICON_BG },
  feePeriodOptionText: { color: COLORS.MGMT_FORM_TEXT, fontSize: 14 },
  feeDateModal: {
    backgroundColor: COLORS.MGMT_CARD,
    borderRadius: 14,
    padding: 16,
  },
});
