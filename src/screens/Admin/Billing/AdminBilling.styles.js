// src/screens/Admin/Billing/AdminBilling.styles.js

import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../theme/colors';

export const COLORS = {
  ...THEME_COLORS,
  BG: THEME_COLORS.MGMT_BG,
  CARD: THEME_COLORS.MGMT_CARD,
  CARD_DARK: THEME_COLORS.MGMT_CARD_DARK,
  TEXT: THEME_COLORS.MGMT_TEXT,
  MUTED: THEME_COLORS.MGMT_MUTED,
  BORDER: THEME_COLORS.MGMT_BORDER,
  PRIMARY: THEME_COLORS.ACTION,
  CYAN: THEME_COLORS.MGMT_ACCENT,
  RED: THEME_COLORS.DANGER,
  GREEN: THEME_COLORS.CTA,
};

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },

  centeredScreen: {
    flex: 1,
    backgroundColor: COLORS.BG,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: COLORS.MUTED,
    fontSize: 12,
    marginTop: 10,
  },

  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 10,
    gap: 7,
  },

  tabButton: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 10,
    backgroundColor: COLORS.ADMISSION_SURFACE,
    paddingHorizontal: 6,
  },

  tabButtonActive: {
    backgroundColor: COLORS.BILLING_TAB_BG,
  },

  tabText: {
    color: COLORS.REORDER_TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  tabTextActive: {
    color: COLORS.BILLING_TAB_TEXT,
  },

  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 30,
  },

  selectorGrid: {
    backgroundColor: COLORS.BILLING_FILTER_BG,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },

  filterBlock: {
    marginBottom: 12,
  },

  filterLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 6,
  },

  multiSelectField: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.ADMISSION_SURFACE,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
  },

  multiSelectPlaceholder: {
    flex: 1,
    color: COLORS.MUTED,
    fontSize: 13,
  },

  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 7,
  },

  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
    backgroundColor: COLORS.BILLING_CHIP_BG,
  },

  filterChipText: {
    color: COLORS.REORDER_TEXT,
    fontSize: 10,
    fontWeight: '700',
  },

  searchPanel: {
    backgroundColor: COLORS.BILLING_FILTER_BG,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    padding: 12,
    marginBottom: 15,
  },

  statusField: {
    marginBottom: 11,
  },

  dropdown: {
    minHeight: 48,
    backgroundColor: COLORS.ADMISSION_SURFACE,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
  },

  dropdownContainer: {
    backgroundColor: COLORS.CARD_DARK,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 10,
  },

  dropdownSelectedText: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 13,
  },

  dropdownItemText: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 13,
  },

  dropdownPlaceholder: {
    color: COLORS.MGMT_EMPTY_ICON,
    fontSize: 13,
  },

  studentSearchField: {
    marginBottom: 11,
  },

  studentSearchBox: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.ADMISSION_SURFACE,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
  },

  studentSearchInput: {
    flex: 1,
    color: COLORS.PROFILE_TEXT,
    fontSize: 13,
    paddingVertical: 0,
  },

  searchActionRow: {
    flexDirection: 'row',
    gap: 8,
  },

  generateButton: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 9,
    paddingHorizontal: 10,
  },

  generateButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'center',
  },

  clearButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 9,
    paddingHorizontal: 16,
  },

  clearButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  listHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
    paddingHorizontal: 2,
  },

  listHeadingTitle: {
    color: COLORS.TEXT,
    fontSize: 16,
    fontWeight: '900',
  },

  listHeadingSubtitle: {
    color: COLORS.MUTED,
    fontSize: 10,
    marginTop: 3,
  },

  generatedBadge: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 5,
    backgroundColor: COLORS.BILLING_PAID_BG,
    borderWidth: 1,
    borderColor: COLORS.CTA,
  },

  generatedBadgeText: {
    color: COLORS.SUCCESS_TEXT,
    fontSize: 9,
    fontWeight: '800',
  },

  paymentCard: {
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    padding: 12,
  },

  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  paymentHeaderText: {
    flex: 1,
    paddingRight: 8,
  },

  studentName: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  studentMeta: {
    color: COLORS.MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  statusBadge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },

  missingBadge: {
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    backgroundColor: COLORS.BILLING_CHIP_BG,
  },

  paidBadge: {
    borderColor: COLORS.CTA,
    backgroundColor: COLORS.BILLING_PAID_BG,
  },

  unpaidBadge: {
    borderColor: COLORS.WARNING,
    backgroundColor: COLORS.BILLING_UNPAID_BG,
  },

  statusBadgeText: {
    fontSize: 9,
    fontWeight: '800',
  },

  missingBadgeText: {
    color: COLORS.DOCUMENT_LINK,
  },

  paidBadgeText: {
    color: COLORS.SUCCESS_TEXT,
  },

  unpaidBadgeText: {
    color: COLORS.WARNING_TEXT,
  },

  paymentDivider: {
    height: 1,
    backgroundColor: COLORS.BILLING_ROW_BORDER,
    marginVertical: 10,
  },

  paymentBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  monthLabel: {
    color: COLORS.MUTED,
    fontSize: 9,
  },

  monthValue: {
    color: COLORS.REORDER_TEXT,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 3,
  },

  amountArea: {
    alignItems: 'flex-end',
  },

  amountLabel: {
    color: COLORS.MUTED,
    fontSize: 9,
  },

  amountValue: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 3,
  },

  separator: {
    height: 9,
  },

  emptyCard: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    backgroundColor: COLORS.CARD,
    alignItems: 'center',
    padding: 24,
  },

  emptyTitle: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 9,
  },

  emptyText: {
    color: COLORS.MUTED,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 5,
  },

  loadMoreButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 10,
    marginTop: 14,
  },

  loadMoreText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  footerSpace: {
    height: 18,
  },

  placeholderCard: {
    margin: 14,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 15,
  },

  placeholderTitle: {
    color: COLORS.TEXT,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 10,
  },

  placeholderText: {
    color: COLORS.MUTED,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 5,
  },

  selectorBackdrop: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.OVERLAY,
    padding: 16,
  },

  selectorModal: {
    width: '100%',
    maxHeight: '80%',
    backgroundColor: COLORS.ADMISSION_LIST_FILTER_BG,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 16,
    padding: 13,
  },

  selectorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },

  selectorTitle: {
    color: COLORS.TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  selectorClose: {
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: COLORS.DANGER,
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectorSearch: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 9,
    paddingHorizontal: 10,
    backgroundColor: COLORS.ADMISSION_SURFACE,
    marginBottom: 8,
  },

  selectorSearchInput: {
    flex: 1,
    color: COLORS.TEXT,
    fontSize: 13,
    paddingVertical: 0,
  },

  selectorList: {
    maxHeight: 340,
  },

  selectorOption: {
    minHeight: 47,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER_SOFT,
    paddingHorizontal: 10,
  },

  selectorOptionSelected: {
    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,
  },

  selectorOptionText: {
    flex: 1,
    color: COLORS.PROFILE_TEXT,
    fontSize: 12,
    paddingRight: 8,
  },

  selectorOptionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  selectorOptionAction: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 10,
  },

  selectorEmpty: {
    color: COLORS.MUTED,
    fontSize: 11,
    textAlign: 'center',
    padding: 20,
  },

  selectorDoneButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 9,
    marginTop: 10,
  },

  selectorDoneText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  controlPressed: {
    opacity: 0.72,
  },

  controlDisabled: {
    opacity: 0.45,
  },

  paymentReportAction: {
    flexDirection: 'row',

    justifyContent: 'flex-start',

    marginBottom: 12,
  },

  downloadReportButton: {
    minHeight: 44,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: 7,

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 10,

    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  downloadReportButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 12,
    fontWeight: '900',
  },
});
