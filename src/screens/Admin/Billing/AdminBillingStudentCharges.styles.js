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
  content: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 30,
  },

  loadingContainer: {
    flex: 1,
    minHeight: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: COLORS.MUTED,
    fontSize: 12,
    marginTop: 9,
  },

  searchBox: {
    minHeight: 48,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 11,

    marginBottom: 10,
  },

  searchInput: {
    flex: 1,

    color: COLORS.TEXT,

    fontSize: 13,

    paddingVertical: 0,
  },

  listSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    marginBottom: 8,
  },

  listSummaryText: {
    color: COLORS.MUTED,
    fontSize: 10,
  },

  listSummaryHint: {
    color: COLORS.REFRESH_INDICATOR,
    fontSize: 9,
  },

  studentRow: {
    minHeight: 63,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.BILLING_STUDENT_ROW,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    paddingHorizontal: 12,
    paddingVertical: 10,

    marginBottom: 1,
  },

  studentInfo: {
    flex: 1,
    paddingRight: 10,
  },

  studentName: {
    color: COLORS.TEXT,

    fontSize: 13,
    fontWeight: '900',
  },

  studentMeta: {
    color: COLORS.BILLING_DESCRIPTION,

    fontSize: 10,

    marginTop: 4,
  },

  modifiedIcon: {
    width: 20,
    height: 20,

    borderRadius: 10,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.REFRESH_INDICATOR,
  },

  emptyCard: {
    alignItems: 'center',

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 14,

    padding: 25,
  },

  emptyTitle: {
    color: COLORS.TEXT,

    fontSize: 14,
    fontWeight: '900',

    marginTop: 8,
  },

  emptyText: {
    color: COLORS.MUTED,

    fontSize: 11,

    marginTop: 5,
  },

  loadMoreButton: {
    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 9,

    marginTop: 12,
  },

  loadMoreText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 12,
    fontWeight: '900',
  },

  footerSpace: {
    height: 18,
  },

  controlPressed: {
    opacity: 0.72,
  },

  controlDisabled: {
    opacity: 0.45,
  },
  detailsScreen: {
    flex: 1,
    backgroundColor: COLORS.MGMT_BG,
  },

  detailsContent: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 30,
  },

  backToStudentsButton: {
    alignSelf: 'flex-start',
    minHeight: 38,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 6,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,

    marginBottom: 14,
  },

  backToStudentsText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  detailsLoader: {
    minHeight: 260,

    alignItems: 'center',
    justifyContent: 'center',
  },

  studentDetailsHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    gap: 10,
  },

  studentDetailsInfo: {
    flex: 1,
  },

  detailsStudentName: {
    color: COLORS.MGMT_TEXT,

    fontSize: 16,
    fontWeight: '900',
  },

  detailsStudentMeta: {
    color: COLORS.BILLING_DESCRIPTION,

    fontSize: 11,

    marginTop: 5,
  },

  addStudentChargeButton: {
    minHeight: 42,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: 5,

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 10,

    paddingHorizontal: 11,
  },

  addStudentChargeText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 10,
    fontWeight: '900',
  },

  detailsDivider: {
    height: 1,

    backgroundColor: COLORS.QUESTION_FILTER_DIVIDER,

    marginVertical: 16,
  },

  detailsSectionTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 14,
    fontWeight: '900',
  },

  additionalSectionTitle: {
    marginTop: 20,
  },

  detailsSectionDescription: {
    color: COLORS.MGMT_MUTED,

    fontSize: 10,
    lineHeight: 15,

    marginTop: 5,
    marginBottom: 10,
  },

  studentChargeCard: {
    minHeight: 60,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    gap: 10,

    backgroundColor: COLORS.BILLING_STUDENT_ROW,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 10,

    padding: 11,

    marginBottom: 8,
  },

  studentChargeLeft: {
    flex: 1,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 9,
  },

  studentChargeInfo: {
    flex: 1,
  },

  chargeCheckbox: {
    width: 18,
    height: 18,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.REFRESH_INDICATOR,

    borderRadius: 2,
  },

  chargeCheckboxChecked: {
    backgroundColor: COLORS.REFRESH_INDICATOR,
  },

  studentChargeName: {
    color: COLORS.TEXT,

    fontSize: 12,
    fontWeight: '900',
  },

  studentChargeCycle: {
    color: COLORS.MGMT_MUTED,

    fontSize: 9,

    marginTop: 3,
  },

  studentChargeAmountBadge: {
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 999,

    paddingHorizontal: 8,
    paddingVertical: 5,
  },

  studentChargeAmountText: {
    color: COLORS.TEXT,

    fontSize: 10,
    fontWeight: '700',
  },

  studentChargesEmpty: {
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 10,

    padding: 16,

    alignItems: 'center',
  },

  additionalChargesEmpty: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 10,

    padding: 18,

    alignItems: 'center',

    marginTop: 8,
  },

  studentChargesEmptyText: {
    color: COLORS.BILLING_DESCRIPTION,

    fontSize: 11,
    textAlign: 'center',
  },
  additionalChargeCard: {
    backgroundColor: COLORS.BILLING_STUDENT_ROW,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 10,

    padding: 11,

    marginTop: 8,
  },

  additionalChargeTopRow: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 10,
  },

  additionalChargeActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    gap: 8,

    marginTop: 10,
  },

  additionalChargeEditButton: {
    minHeight: 38,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: 5,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 12,
  },

  additionalChargeEditText: {
    color: COLORS.TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  additionalChargeDeleteButton: {
    minHeight: 38,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: 5,

    backgroundColor: COLORS.DANGER,

    borderRadius: 9,

    paddingHorizontal: 12,
  },

  additionalChargeDeleteText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },
  chargeCheckboxUpdating: {
    opacity: 0.65,
  },
  studentChargeModalBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.BILLING_MODAL_OVERLAY,

    paddingHorizontal: 10,
    paddingVertical: 22,
  },

  studentChargeModal: {
    width: '100%',
    maxHeight: '94%',

    backgroundColor: COLORS.MGMT_CARD,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 15,

    overflow: 'hidden',
  },

  studentChargeModalHeader: {
    minHeight: 60,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 15,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  studentChargeModalTitle: {
    color: COLORS.TEXT,

    fontSize: 16,
    fontWeight: '900',
  },

  studentChargeModalClose: {
    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.DANGER,

    borderRadius: 10,
  },

  studentChargeModalContent: {
    padding: 15,
    paddingBottom: 18,
  },

  studentChargeFieldLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 12,
    fontWeight: '700',

    marginTop: 10,
    marginBottom: 7,
  },

  studentChargePickerField: {
    minHeight: 48,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 11,
  },

  studentChargePickerValue: {
    flex: 1,

    color: COLORS.TEXT,

    fontSize: 12,
  },

  studentChargePickerPlaceholder: {
    flex: 1,

    color: COLORS.MUTED,

    fontSize: 12,
  },

  studentChargeCatalogPanel: {
    marginTop: 4,

    backgroundColor: COLORS.BILLING_PICKER_BG,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    overflow: 'hidden',
  },

  studentChargeCatalogOption: {
    minHeight: 44,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    gap: 8,

    paddingHorizontal: 11,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_DIVIDER,
  },

  studentChargeCatalogOptionDisabled: {
    opacity: 0.45,
  },

  studentChargeCatalogText: {
    flex: 1,

    color: COLORS.PROFILE_TEXT,

    fontSize: 12,
  },

  studentChargeCatalogTextDisabled: {
    color: COLORS.MUTED,
  },

  newChargeOptionText: {
    color: COLORS.TEXT,

    fontSize: 12,
    fontWeight: '900',
  },

  alreadyAttachedText: {
    color: COLORS.MUTED,

    fontSize: 9,
  },

  newChargeModeField: {
    minHeight: 46,

    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 11,
  },

  newChargeModeText: {
    color: COLORS.TEXT,

    fontSize: 12,
    fontWeight: '700',
  },

  studentChargeInput: {
    minHeight: 48,

    color: COLORS.TEXT,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 11,

    fontSize: 13,
  },

  studentChargeDropdown: {
    minHeight: 48,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 11,
  },

  studentChargeDropdownContainer: {
    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,
  },

  studentChargeDropdownSelected: {
    color: COLORS.TEXT,

    fontSize: 12,
  },

  studentChargeDropdownItem: {
    color: COLORS.TEXT,

    fontSize: 12,
  },

  studentChargeFieldDisabled: {
    opacity: 0.42,
  },

  studentChargeModalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 18,
  },

  studentChargeCancelButton: {
    minHeight: 43,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 17,

    marginRight: 8,
  },

  studentChargeCancelText: {
    color: COLORS.TEXT,

    fontSize: 12,
    fontWeight: '900',
  },

  studentChargeSaveButton: {
    minWidth: 76,
    minHeight: 43,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 9,

    paddingHorizontal: 17,
  },

  studentChargeSaveText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 12,
    fontWeight: '900',
  },

  studentChargeDropdownPlaceholder: {
    color: COLORS.MUTED,
    fontSize: 12,
  },
});
