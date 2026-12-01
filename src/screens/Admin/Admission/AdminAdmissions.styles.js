// src/screens/Admin/Admission/AdminAdmissions.styles.js

import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../theme/colors';

export const COLORS = {
  ...THEME_COLORS,
  BG: THEME_COLORS.ADMISSION_BG,
  CARD: THEME_COLORS.ADMISSION_SURFACE,
  CARD_DARK: THEME_COLORS.CARD_DARK,
  TEXT: THEME_COLORS.ADMISSION_TITLE,
  MUTED: THEME_COLORS.TEXT_LIGHT,
  BORDER: THEME_COLORS.BORDER_ACCENT,
  BLUE: THEME_COLORS.PROFILE_ACTION,
  SEARCH_ICON: THEME_COLORS.MUTED,
  SECONDARY_TEXT: THEME_COLORS.TEXT,
  PLACEHOLDER: THEME_COLORS.ASSIGN_PLACEHOLDER,
  SECONDARY_BUTTON: THEME_COLORS.ADMISSION_SECONDARY_BUTTON,
  CONTROL_BORDER: THEME_COLORS.ADMISSION_CONTROL_BORDER,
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
    fontSize: 13,
    marginTop: 10,
  },

  content: {
    padding: 14,
    paddingBottom: 20,
  },

  headerCard: {
    minHeight: 82,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 14,

    padding: 13,
  },

  headerTitle: {
    color: COLORS.TEXT,
    fontSize: 19,
    fontWeight: '900',
  },

  headerSubtitle: {
    color: COLORS.MUTED,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },

  totalBadge: {
    minWidth: 60,
    minHeight: 52,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 11,

    marginLeft: 10,
  },

  totalValue: {
    color: THEME_COLORS.TEXT,
    fontSize: 18,
    fontWeight: '900',
  },

  totalLabel: {
    color: COLORS.MUTED,
    fontSize: 9,
    fontWeight: '800',
    marginTop: 2,
  },

  filtersCard: {
    backgroundColor: COLORS.ADMISSION_LIST_FILTER_BG,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 14,

    padding: 12,

    marginTop: 11,
  },

  filterLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 6,
  },

  filterSpacing: {
    marginTop: 12,
  },

  dropdown: {
    minHeight: 48,

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 12,
  },

  dropdownContainer: {
    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,

    overflow: 'hidden',
  },

  dropdownItemText: {
    color: COLORS.TEXT,
    fontSize: 13,
  },

  dropdownSelectedText: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '700',
  },

  dropdownPlaceholder: {
    color: COLORS.PLACEHOLDER,
    fontSize: 13,
  },

  searchBox: {
    minHeight: 48,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 11,
  },

  searchInput: {
    flex: 1,

    color: COLORS.TEXT,
    fontSize: 13,

    paddingHorizontal: 8,
    paddingVertical: 10,
  },

  clearButton: {
    minHeight: 42,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    alignSelf: 'flex-end',

    backgroundColor: COLORS.SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 14,

    marginTop: 12,
  },

  clearButtonText: {
    color: COLORS.SECONDARY_TEXT,
    fontSize: 11,
    fontWeight: '900',
    marginLeft: 6,
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginTop: 17,
    marginBottom: 9,
  },

  listTitle: {
    color: COLORS.TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  listMeta: {
    color: COLORS.MUTED,
    fontSize: 11,
  },

  admissionCard: {
    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 14,

    padding: 13,
  },

  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  cardTitleArea: {
    flex: 1,
    minWidth: 0,
    paddingRight: 10,
  },

  studentName: {
    color: COLORS.TEXT,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '900',
  },

  applicationNo: {
    color: COLORS.TEXT_ACCENT,
    fontSize: 10,
    marginTop: 4,
  },

  statusBadge: {
    minHeight: 32,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,

    borderRadius: 16,

    paddingHorizontal: 12,
  },

  statusBadgeText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  admittedBadge: {
    backgroundColor: COLORS.ADMISSION_SCHEDULED_BG,
    borderColor: COLORS.ADMISSION_SCHEDULED_BORDER,
  },

  admittedBadgeText: {
    color: COLORS.ADMISSION_LIST_ADMITTED_TEXT,
  },

  rejectedBadge: {
    backgroundColor: COLORS.ADMISSION_LIST_REJECTED_BG,
    borderColor: COLORS.CONTROL_BORDER,
  },

  rejectedBadgeText: {
    color: COLORS.ADMISSION_LIST_REJECTED_TEXT,
  },

  infoBlock: {
    marginTop: 11,
  },

  infoText: {
    color: COLORS.ADMISSION_LIST_INFO_TEXT,
    fontSize: 12,
    lineHeight: 19,
    marginBottom: 2,
  },

  infoLabel: {
    color: COLORS.MUTED,
    fontWeight: '800',
  },

  declineBox: {
    backgroundColor: COLORS.ADMISSION_DECLINE_BG,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_DECLINE_BORDER,

    borderRadius: 9,

    padding: 9,

    marginTop: 9,
  },

  declineLabel: {
    color: COLORS.DANGER_LIGHT,
    fontSize: 10,
    fontWeight: '900',
  },

  declineText: {
    color: COLORS.ADMISSION_DECLINE_TEXT,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 3,
  },

  separator: {
    height: 10,
  },

  emptyCard: {
    minHeight: 170,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 14,

    padding: 20,
  },

  emptyTitle: {
    color: COLORS.TEXT,
    fontSize: 15,
    fontWeight: '900',
    marginTop: 9,
  },

  emptyText: {
    color: COLORS.MUTED,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 5,
  },

  paginationCard: {
    backgroundColor: COLORS.ADMISSION_LIST_FILTER_BG,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 12,

    padding: 10,

    marginTop: 12,
  },

  paginationInfo: {
    color: COLORS.MUTED,
    fontSize: 11,
    textAlign: 'center',
  },

  paginationButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginTop: 10,
  },

  pageButton: {
    minWidth: 82,
    minHeight: 40,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,
  },

  pageButtonText: {
    color: COLORS.SECONDARY_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  pageNumber: {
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

  footerSpace: {
    height: 18,
  },
  completeScheduledButton: {
    flex: 1,
    minHeight: 46,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.BLUE,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 12,

    marginRight: 10,
  },

  completeScheduledButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 7,
  },
  submittedBadge: {
    backgroundColor: COLORS.ADMISSION_SUBMITTED_BG,
    borderColor: COLORS.ADMISSION_SUBMITTED_BORDER,
  },

  submittedBadgeText: {
    color: COLORS.ADMISSION_LIST_SUBMITTED_TEXT,
  },

  passedBadge: {
    backgroundColor: COLORS.ADMISSION_PASSED_BG,
    borderColor: COLORS.ADMISSION_PASSED_BORDER,
  },

  passedBadgeText: {
    color: COLORS.ADMISSION_LIST_PASSED_TEXT,
  },

  statusActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',

    marginTop: 6,
  },

  statusActionLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 11,
    fontWeight: '700',

    marginRight: 6,
  },
  allocationModalBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.REORDER_OVERLAY,

    paddingHorizontal: 18,
  },

  allocationModal: {
    width: '100%',

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 16,

    padding: 15,
  },

  allocationModalTitle: {
    color: THEME_COLORS.TEXT,

    fontSize: 17,
    fontWeight: '900',
  },

  allocationModalSubtitle: {
    color: COLORS.MUTED,

    fontSize: 12,
    lineHeight: 17,

    marginTop: 5,
  },

  allocationOptions: {
    marginTop: 14,
  },

  allocationOption: {
    minHeight: 62,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 11,

    paddingHorizontal: 11,
    paddingVertical: 9,

    marginBottom: 9,
  },

  allocationOptionSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: COLORS.SECONDARY_BUTTON,
  },

  allocationRadio: {
    width: 20,
    height: 20,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 2,
    borderColor: COLORS.TEXT_ACCENT,

    borderRadius: 10,

    marginRight: 10,
  },

  allocationRadioInner: {
    width: 10,
    height: 10,

    backgroundColor: COLORS.BORDER_SELECTED,

    borderRadius: 5,
  },

  allocationOptionInfo: {
    flex: 1,
    minWidth: 0,
  },

  allocationOptionId: {
    color: COLORS.TEXT_ACCENT,

    fontSize: 10,
    fontWeight: '800',
  },

  allocationOptionLabel: {
    color: THEME_COLORS.TEXT,

    fontSize: 13,
    fontWeight: '800',

    marginTop: 3,
  },

  allocationModalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 8,
  },

  allocationCancelButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 18,

    marginRight: 8,
  },

  allocationCancelText: {
    color: THEME_COLORS.TEXT,

    fontSize: 12,
    fontWeight: '900',
  },

  allocationConfirmButton: {
    minWidth: 80,
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.BLUE,

    borderRadius: 10,

    paddingHorizontal: 18,
  },

  allocationConfirmText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 12,
    fontWeight: '900',
  },
  scheduleLoaderBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  scheduleLoadingText: {
    color: COLORS.MUTED,
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 6,
  },
  scheduleRollField: {
    marginTop: 8,
    marginBottom: 6,
  },

  scheduleRollLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 13,
    fontWeight: '800',

    marginBottom: 7,
  },

  scheduleRollInput: {
    minHeight: 48,

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,

    color: THEME_COLORS.TEXT,
    fontSize: 14,

    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  scheduledBadge: {
    backgroundColor: COLORS.ADMISSION_LIST_SCHEDULED_BG,
    borderColor: COLORS.BORDER_SELECTED,
  },

  scheduledBadgeText: {
    color: COLORS.ADMISSION_LIST_SCHEDULED_TEXT,
  },
});
