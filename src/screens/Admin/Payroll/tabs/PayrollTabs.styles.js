// src/screens/Admin/Payroll/tabs/PayrollTabs.styles.js

import { StyleSheet } from 'react-native';
import { COLORS } from '../../../../theme/colors';
export { COLORS };

export default StyleSheet.create({
  areaContent: {
    gap: 11,
  },

  secondaryTabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    padding: 11,
    backgroundColor: COLORS.PAYROLL_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 14,
  },

  secondaryTab: {
    flexGrow: 1,
    minWidth: '30%',
    minHeight: 38,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 9,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.PAYROLL_TAB_BG,
  },

  secondaryTabActive: {
    backgroundColor: COLORS.PROFILE_ACTION,
    borderColor: COLORS.PAYROLL_TAB_ACTIVE_BORDER,
  },

  secondaryTabText: {
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 9,
    fontWeight: '800',
    textAlign: 'center',
  },

  secondaryTabTextActive: {
    color: COLORS.BUTTON_TEXT,
  },

  sectionCard: {
    padding: 13,
    backgroundColor: COLORS.PAYROLL_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 14,
  },

  sectionTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '900',
  },

  sectionDescription: {
    color: COLORS.PAYROLL_EYEBROW,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },

  subSectionTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '900',
    marginBottom: 10,
  },

  fieldLabel: {
    color: COLORS.PAYROLL_LABEL,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '700',
    marginTop: 14,
    marginBottom: 6,
  },

  input: {
    minHeight: 46,
    color: COLORS.PROFILE_TEXT,
    fontSize: 13,
    paddingHorizontal: 12,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 9,
  },

  primaryButton: {
    alignSelf: 'flex-start',
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 14,
    marginTop: 10,
    backgroundColor: COLORS.PROFILE_ACTION,
    borderRadius: 9,
  },

  primaryButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.PAYROLL_DIVIDER,
    marginVertical: 13,
  },

  dataCard: {
    padding: 11,
    marginBottom: 9,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,
    borderRadius: 11,
  },

  dataCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },

  dataCardTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '900',
  },

  dataCardSubtitle: {
    color: COLORS.PAYROLL_SECONDARY_MUTED,
    fontSize: 10,
    lineHeight: 14,
    marginTop: 3,
  },

  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
  },

  activeBadge: {
    backgroundColor: COLORS.PAYROLL_ACTIVE_BADGE,
  },

  inactiveBadge: {
    backgroundColor: COLORS.PAYROLL_INACTIVE_BADGE,
  },

  draftBadge: {
    backgroundColor: COLORS.PAYROLL_DRAFT_BADGE,
  },

  statusText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 9,
    fontWeight: '900',
  },

  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 11,
  },

  infoItem: {
    width: '48%',
    minHeight: 50,
    padding: 8,
    backgroundColor: COLORS.MGMT_CARD,
    borderRadius: 8,
  },

  infoLabel: {
    color: COLORS.PAYROLL_SECONDARY_MUTED,
    fontSize: 10,
    lineHeight: 14,
    fontWeight: '700',
  },

  infoValue: {
    color: COLORS.MGMT_TEXT,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '800',
    marginTop: 4,
  },

  positiveValue: {
    color: COLORS.MGMT_INCOME,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 4,
  },

  warningValue: {
    color: COLORS.WARNING_TEXT,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 4,
  },

  netValue: {
    color: COLORS.MGMT_ACCENT,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 4,
  },

  bigValue: {
    color: COLORS.TEXT,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 4,
  },

  smallText: {
    color: COLORS.PAYROLL_SECONDARY_MUTED,
    fontSize: 10,
    marginTop: 3,
  },

  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 10,
  },

  outlineButton: {
    minHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CONTROL_BORDER,
    borderRadius: 8,
  },

  outlineButtonText: {
    color: COLORS.REORDER_TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  resultCount: {
    color: COLORS.PAYROLL_RESULT_MUTED,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 7,
  },

  emptyText: {
    color: COLORS.PAYROLL_RESULT_MUTED,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    paddingVertical: 20,
  },

  noticeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    padding: 10,
    marginTop: 12,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,
    borderRadius: 9,
  },

  noticeTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  noticeText: {
    color: COLORS.PAYROLL_EYEBROW,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 3,
  },

  staffWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },

  staffChip: {
    maxWidth: '48%',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,
    borderRadius: 20,
  },

  staffChipActive: {
    backgroundColor: COLORS.PROFILE_ACTION,
    borderColor: COLORS.BORDER_SELECTED,
  },

  staffChipText: {
    color: COLORS.PAYROLL_LABEL,
    fontSize: 11,
    fontWeight: '800',
  },

  staffChipTextActive: {
    color: COLORS.BUTTON_TEXT,
  },

  loadingSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
  },

  loadingText: {
    color: COLORS.PAYROLL_EYEBROW,
    fontSize: 11,
    marginTop: 8,
  },

  summaryMiniGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 13,
  },

  summaryMiniCard: {
    width: '48%',
    minHeight: 69,
    justifyContent: 'center',
    padding: 10,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,
    borderRadius: 9,
  },

  noteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    padding: 9,
    marginTop: 9,
    backgroundColor: COLORS.MGMT_CARD,
    borderRadius: 8,
  },

  noteText: {
    flex: 1,
    color: COLORS.PAYROLL_LABEL,
    fontSize: 11,
    lineHeight: 16,
  },
  buttonDisabled: {
    opacity: 0.55,
  },

  deactivateText: {
    color: COLORS.DANGER_LIGHT,
  },

  activateText: {
    color: COLORS.ACCOUNTS_STATUS_TEXT,
  },
  advanceSearchSection: {
    marginTop: 8,
  },

  advanceSearchInputWrap: {
    minHeight: 46,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,

    paddingHorizontal: 11,

    backgroundColor: COLORS.PAYROLL_STAT_CARD,

    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,

    borderRadius: 9,
  },

  advanceSearchInput: {
    flex: 1,

    minHeight: 44,

    paddingVertical: 0,

    color: COLORS.PROFILE_TEXT,

    fontSize: 13,
  },

  advanceEmployeeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    gap: 8,

    marginTop: 12,
  },

  advanceEmployeeCard: {
    width: '48%',

    minHeight: 67,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,

    padding: 10,

    backgroundColor: COLORS.PAYROLL_STAT_CARD,

    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,

    borderRadius: 11,
  },

  advanceEmployeeCardActive: {
    backgroundColor: COLORS.PAYROLL_SELECTED_BG,

    borderColor: COLORS.BORDER_SELECTED,
  },

  advanceEmployeeCardPressed: {
    opacity: 0.8,
  },

  advanceEmployeeAvatar: {
    width: 34,
    height: 34,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PAYROLL_CONTROL_BG,

    borderRadius: 17,
  },

  advanceEmployeeInfo: {
    flex: 1,
  },

  advanceEmployeeName: {
    color: COLORS.MGMT_TEXT,

    fontSize: 12,
    lineHeight: 17,

    fontWeight: '900',
  },

  advanceEmployeeNameActive: {
    color: COLORS.TEXT,
  },

  advanceEmployeeRole: {
    color: COLORS.PAYROLL_RESULT_MUTED,

    fontSize: 10,
    lineHeight: 15,

    marginTop: 2,

    fontWeight: '700',
  },

  advanceEmployeeRoleActive: {
    color: COLORS.PAYROLL_SELECTED_ROLE,
  },

  advanceLedgerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    gap: 10,

    marginBottom: 13,
  },

  advanceLedgerTitleWrap: {
    flex: 1,
  },

  advanceSelectedEmployee: {
    color: COLORS.PAYROLL_EYEBROW,

    fontSize: 12,
    lineHeight: 17,

    marginTop: -5,
  },

  newAdvanceButton: {
    minHeight: 40,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: 6,

    paddingHorizontal: 13,

    backgroundColor: COLORS.PROFILE_ACTION,

    borderWidth: 1,
    borderColor: COLORS.PAYROLL_TAB_ACTIVE_BORDER,

    borderRadius: 9,
  },

  newAdvanceButtonDisabled: {
    opacity: 0.45,
  },

  newAdvanceButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  advanceSummaryCard: {
    minHeight: 62,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    gap: 10,

    padding: 12,

    marginBottom: 9,

    backgroundColor: COLORS.PAYROLL_STAT_CARD,

    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,

    borderRadius: 10,
  },

  advanceSummaryTextWrap: {
    flex: 1,
  },

  advanceSummaryLabel: {
    color: COLORS.MGMT_TEXT,

    fontSize: 12,
    lineHeight: 17,

    fontWeight: '900',
  },

  advanceSummarySubLabel: {
    color: COLORS.PAYROLL_EYEBROW,

    fontSize: 11,
    lineHeight: 16,

    marginTop: 3,
  },

  advanceSummaryValue: {
    color: COLORS.MGMT_INCOME,

    fontSize: 14,

    fontWeight: '900',
  },

  advanceOutstandingValue: {
    color: COLORS.WARNING_TEXT,

    fontSize: 14,

    fontWeight: '900',
  },

  advanceRecordCard: {
    padding: 11,

    marginBottom: 10,

    backgroundColor: COLORS.PAYROLL_STAT_CARD,

    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,

    borderRadius: 11,
  },

  advanceRecordHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    gap: 8,
  },

  advanceRecordHeaderText: {
    flex: 1,
  },

  advanceReference: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 12,
    lineHeight: 17,

    fontWeight: '900',
  },

  advanceRecordNote: {
    color: COLORS.PAYROLL_EYEBROW,

    fontSize: 11,
    lineHeight: 16,

    marginTop: 4,
  },

  advanceRecordDivider: {
    height: 1,

    backgroundColor: COLORS.PAYROLL_ACTION_BG,

    marginVertical: 10,
  },

  advanceRecordGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    gap: 7,
  },

  advanceRecordItem: {
    width: '48%',

    minHeight: 53,

    padding: 8,

    backgroundColor: COLORS.MGMT_CARD,

    borderRadius: 8,
  },

  repaymentScheduleBox: {
    marginTop: 10,

    padding: 10,

    backgroundColor: COLORS.MGMT_CARD,

    borderRadius: 8,
  },

  repaymentScheduleTitle: {
    color: COLORS.REORDER_TEXT,

    fontSize: 11,
    fontWeight: '900',

    marginBottom: 7,
  },

  repaymentScheduleRow: {
    minHeight: 31,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    borderBottomWidth: 1,
    borderBottomColor: COLORS.PAYROLL_ACTION_BG,
  },

  repaymentPeriod: {
    color: COLORS.PAYROLL_EYEBROW,

    fontSize: 11,
  },

  repaymentAmount: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 11,

    fontWeight: '900',
  },

  advanceJournalRow: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 6,

    marginTop: 9,
  },

  advanceJournalText: {
    flex: 1,

    color: COLORS.MGMT_ACCENT,

    fontSize: 10,
    lineHeight: 15,
  },

  advanceEmptyCard: {
    alignItems: 'center',

    paddingVertical: 25,
    paddingHorizontal: 12,

    backgroundColor: COLORS.PAYROLL_STAT_CARD,

    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,

    borderRadius: 10,
  },

  advanceEmptyTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 13,

    fontWeight: '900',

    marginTop: 8,
  },

  advanceEmptyText: {
    color: COLORS.PAYROLL_RESULT_MUTED,

    fontSize: 11,
    lineHeight: 16,

    textAlign: 'center',

    marginTop: 4,
  },
  advanceHeaderActions: {
    alignItems: 'flex-end',
    gap: 8,
  },

  advanceRecordHeaderActions: {
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    gap: 8,
  },

  editAdvanceButton: {
    width: 40,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PAYROLL_SECTION_BG,

    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CONTROL_BORDER,

    borderRadius: 9,
  },

  editAdvanceButtonPressed: {
    opacity: 0.72,
  },

  salaryCalculationHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    padding: 13,
    backgroundColor: COLORS.PAYROLL_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 14,
  },

  salaryCalculationHeading: {
    flex: 1,
    minWidth: 220,
  },

  salaryEligiblePeriod: {
    color: COLORS.PAYROLL_DETAIL_TEXT,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 9,
    fontWeight: '700',
  },

  salaryCalculationDescription: {
    color: COLORS.PAYROLL_EYEBROW,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },

  completePayrollButton: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CONTROL_BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.MGMT_CARD,
  },

  completePayrollButtonText: {
    color: COLORS.MGMT_TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  salaryCompletedNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 11,
    backgroundColor: COLORS.PAYROLL_COMPLETED_BG,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_COMPLETED_BORDER,
    borderRadius: 10,
  },

  salaryCompletedNoticeText: {
    flex: 1,
    color: COLORS.ADMISSION_LIST_PASSED_TEXT,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '700',
  },

  salaryEmployeeSection: {
    padding: 13,
    backgroundColor: COLORS.PAYROLL_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 14,
  },

  salarySearchWrap: {
    minHeight: 47,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 11,
    marginBottom: 12,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 9,
  },

  salarySearchInput: {
    flex: 1,
    minHeight: 45,
    paddingVertical: 0,
    color: COLORS.PROFILE_TEXT,
    fontSize: 14,
  },

  salaryEmployeeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  salaryEmployeeCard: {
    width: '48%',
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    padding: 10,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,
    borderRadius: 11,
  },

  salaryEmployeeCardActive: {
    backgroundColor: COLORS.PAYROLL_EMPLOYEE_SELECTED,
    borderColor: COLORS.BORDER_SELECTED,
  },

  salaryEmployeeAvatar: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.PAYROLL_CONTROL_BG,
    borderRadius: 18,
  },

  salaryEmployeeInfo: {
    flex: 1,
  },

  salaryEmployeeNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  salaryEmployeeName: {
    flex: 1,
    color: COLORS.PROFILE_TEXT,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '900',
  },

  salaryEmployeeRole: {
    color: COLORS.PAYROLL_EYEBROW,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 3,
    fontWeight: '700',
  },

  salaryHistorySection: {
    padding: 13,
    backgroundColor: COLORS.PAYROLL_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 14,
  },

  salaryHistoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },

  salarySelectedStaff: {
    color: COLORS.PAYROLL_EYEBROW,
    fontSize: 13,
    lineHeight: 18,
    marginTop: -4,
  },

  salaryRefreshButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CONTROL_BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
  },

  salaryHistoryCard: {
    padding: 11,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,
    borderRadius: 11,
  },

  salaryHistoryTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '900',
    marginBottom: 11,
  },

  salaryHistoryItem: {
    padding: 11,
    marginBottom: 10,
    backgroundColor: COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_STAT_BORDER,
    borderRadius: 10,
  },

  salaryHistoryItemHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },

  salaryHistoryPeriod: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '900',
  },

  salaryHistoryStatus: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 6,
    borderRadius: 14,
  },

  salaryDraftStatus: {
    backgroundColor: COLORS.PAYROLL_DRAFT_BADGE,
  },

  salaryPaidStatus: {
    backgroundColor: COLORS.PAYROLL_ACTIVE_BADGE,
  },

  salaryHistoryStatusText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 9,
    fontWeight: '900',
  },

  salaryEditButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CONTROL_BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.PAYROLL_SELECTED_BG,
  },

  salaryTotalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 11,
  },

  salaryTotalItem: {
    width: '48%',
    minHeight: 57,
    justifyContent: 'center',
    padding: 8,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderRadius: 8,
  },

  salaryHistoryMetaRow: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 7,
  },

  salaryMetaItem: {
    flex: 1,
    minHeight: 55,
    justifyContent: 'center',
    padding: 8,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderRadius: 8,
  },

  salaryReasonCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    padding: 9,
    marginTop: 9,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderRadius: 8,
  },

  salaryReasonText: {
    flex: 1,
    color: COLORS.PAYROLL_EYEBROW,
    fontSize: 11,
    lineHeight: 17,
  },
  payslipButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 13,
    backgroundColor: COLORS.PAYROLL_SELECTED_BG,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CONTROL_BORDER,
    borderRadius: 9,
  },

  payslipButtonText: {
    color: COLORS.TEXT,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '900',
  },
  unsavedCalculationText: {
    color: COLORS.PAYROLL_LABEL,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 7,
  },
});
