// src/screens/Admin/Billing/AdminBillingSettings.styles.js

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

  content: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 35,
  },

  loadingScreen: {
    flex: 1,
    minHeight: 350,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.BG,
  },

  loadingText: {
    color: COLORS.MUTED,

    fontSize: 12,

    marginTop: 9,
  },

  card: {
    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 14,

    padding: 14,

    marginBottom: 13,
  },

  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    gap: 10,
  },

  cardHeaderText: {
    flex: 1,
  },

  cardTitle: {
    color: COLORS.TEXT,

    fontSize: 15,
    fontWeight: '800',
  },

  cardDescription: {
    color: COLORS.BILLING_DESCRIPTION,

    fontSize: 11,
    lineHeight: 17,

    marginTop: 6,
  },

  primaryButton: {
    minHeight: 40,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: 5,

    backgroundColor: COLORS.PRIMARY,

    borderRadius: 9,

    paddingHorizontal: 12,
  },

  primaryButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  emptyText: {
    color: COLORS.MUTED,

    fontSize: 11,

    marginTop: 12,
  },

  listArea: {
    marginTop: 11,
  },

  listCard: {
    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 9,

    padding: 11,

    marginTop: 7,
  },

  listTitle: {
    color: COLORS.TEXT,

    fontSize: 12,
    fontWeight: '800',
  },

  listSubtitle: {
    color: COLORS.MUTED,

    fontSize: 10,

    marginTop: 4,
  },

  dueDaysRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 14,
    marginBottom: 9,
  },

  bodyText: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 11,
  },

  dueDaysInput: {
    width: 72,
    minHeight: 40,

    color: COLORS.TEXT,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,

    marginHorizontal: 8,

    fontSize: 12,
  },

  radioOption: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    marginTop: 10,
  },

  radioOuter: {
    width: 14,
    height: 14,

    borderRadius: 7,

    borderWidth: 1,
    borderColor: COLORS.TEXT_ACCENT,

    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 2,
    marginRight: 9,
  },

  radioInner: {
    width: 7,
    height: 7,

    borderRadius: 4,

    backgroundColor: COLORS.REFRESH_INDICATOR,
  },

  radioContent: {
    flex: 1,
  },

  radioTitle: {
    color: COLORS.REORDER_TEXT,

    fontSize: 11,
    fontWeight: '800',
  },

  radioDescription: {
    color: COLORS.MUTED,

    fontSize: 10,
    lineHeight: 15,

    marginTop: 4,
  },

  saveButton: {
    alignSelf: 'flex-start',

    minHeight: 41,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PRIMARY,

    borderRadius: 9,

    paddingHorizontal: 13,

    marginTop: 13,
  },

  saveButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  gatewayText: {
    color: COLORS.BILLING_DESCRIPTION,

    fontSize: 11,

    marginTop: 9,
    marginBottom: 6,
  },

  fieldLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 11,
    fontWeight: '700',

    marginTop: 9,
    marginBottom: 6,
  },

  input: {
    minHeight: 46,

    color: COLORS.TEXT,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,

    fontSize: 12,
  },

  helperText: {
    color: COLORS.MUTED,

    fontSize: 10,
    lineHeight: 15,

    marginTop: 8,
  },

  paymentActions: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,
  },

  clearButton: {
    minHeight: 41,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 15,

    marginTop: 13,
  },

  clearButtonText: {
    color: COLORS.TEXT,

    fontSize: 11,
    fontWeight: '800',
  },

  controlPressed: {
    opacity: 0.72,
  },
  couponList: {
    marginTop: 10,
  },

  couponRow: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,

    paddingTop: 8,
  },

  couponInfo: {
    flex: 1,
  },

  couponSummary: {
    color: COLORS.MGMT_TEXT,

    fontSize: 11,
    fontWeight: '800',

    lineHeight: 17,
  },

  couponActions: {
    flexDirection: 'row',

    gap: 6,
  },

  couponEditButton: {
    width: 40,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 8,
  },

  couponDeleteButton: {
    width: 40,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 8,
  },

  couponModalBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.BILLING_MODAL_OVERLAY,

    paddingHorizontal: 8,
    paddingVertical: 25,
  },

  couponModal: {
    width: '100%',
    maxHeight: '90%',

    backgroundColor: COLORS.MGMT_CARD,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 14,

    overflow: 'hidden',
  },

  couponModalHeader: {
    minHeight: 58,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 14,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  couponModalTitle: {
    color: COLORS.TEXT,

    fontSize: 16,
    fontWeight: '900',
  },

  couponCloseButton: {
    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.DANGER,

    borderRadius: 9,
  },

  couponModalContent: {
    padding: 14,
    paddingBottom: 18,
  },

  couponHelpText: {
    color: COLORS.BILLING_DESCRIPTION,

    fontSize: 11,
    lineHeight: 16,

    marginBottom: 10,
  },

  couponTypeOptions: {
    gap: 9,
  },

  couponTypeCard: {
    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 10,

    padding: 14,
  },

  couponTypeTitle: {
    color: COLORS.TEXT,

    fontSize: 14,
    fontWeight: '900',
  },

  couponTypeDescription: {
    color: COLORS.ADMISSION_LIST_SCHEDULED_TEXT,

    fontSize: 10,
    lineHeight: 15,

    marginTop: 5,
  },

  couponFieldLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 11,
    fontWeight: '700',

    marginTop: 10,
    marginBottom: 6,
  },

  couponInput: {
    minHeight: 46,

    color: COLORS.TEXT,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,

    fontSize: 12,
  },

  couponDropdown: {
    minHeight: 46,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,
  },

  couponDropdownContainer: {
    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,
  },

  couponDropdownSelected: {
    color: COLORS.TEXT,
    fontSize: 12,
  },

  couponDropdownItem: {
    color: COLORS.TEXT,
    fontSize: 12,
  },

  couponDateField: {
    minHeight: 46,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,
  },

  couponDateValue: {
    color: COLORS.TEXT,

    fontSize: 12,
  },

  couponDatePlaceholder: {
    color: COLORS.MUTED,

    fontSize: 12,
  },

  couponModalActions: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 18,
  },

  couponSecondaryButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 13,

    marginRight: 7,
  },

  couponSecondaryText: {
    color: COLORS.TEXT,

    fontSize: 11,
    fontWeight: '800',
  },

  couponSaveButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 9,

    paddingHorizontal: 14,
  },

  couponSaveText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  couponCancelButton: {
    alignSelf: 'flex-start',

    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 15,

    marginTop: 12,
  },

  couponCancelText: {
    color: COLORS.TEXT,

    fontSize: 11,
    fontWeight: '800',
  },

  calendarBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.BILLING_MODAL_OVERLAY,

    padding: 16,
  },

  calendarModal: {
    backgroundColor: COLORS.MGMT_CARD,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 14,

    overflow: 'hidden',
  },

  calendarHeader: {
    minHeight: 52,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 14,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  calendarTitle: {
    color: COLORS.TEXT,

    fontSize: 14,
    fontWeight: '900',
  },

  controlDisabled: {
    opacity: 0.45,
  },

  ladderHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',

    gap: 10,

    marginTop: 20,
    marginBottom: 9,
  },

  ladderTitle: {
    color: COLORS.TEXT,

    fontSize: 14,
    fontWeight: '900',
  },

  ladderDescription: {
    color: COLORS.BILLING_DESCRIPTION,

    fontSize: 10,
    lineHeight: 15,

    marginTop: 3,
  },

  addTierButton: {
    minHeight: 39,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: 5,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 12,
  },

  addTierButtonText: {
    color: COLORS.TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  ladderList: {
    gap: 8,
  },

  ladderTierCard: {
    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 10,

    padding: 10,
  },

  ladderTierFields: {
    flexDirection: 'row',
    alignItems: 'flex-end',

    gap: 7,
  },

  ladderThresholdField: {
    flex: 1.15,
  },

  ladderDiscountField: {
    flex: 1,
  },

  ladderValueField: {
    flex: 1,
  },

  ladderDeleteField: {
    width: 40,
  },

  ladderFieldLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 9,
    fontWeight: '600',

    marginBottom: 5,
  },

  ladderDeleteSpacer: {
    fontSize: 9,

    marginBottom: 5,
  },

  ladderInput: {
    height: 42,

    color: COLORS.TEXT,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 8,

    paddingHorizontal: 9,

    fontSize: 11,
  },

  ladderDropdown: {
    height: 42,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 8,

    paddingHorizontal: 8,
  },

  ladderDeleteButton: {
    width: 40,
    height: 42,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.BORDER_SELECTED,

    borderRadius: 8,
  },

  couponDropdownPlaceholder: {
    color: COLORS.MUTED,
    fontSize: 11,
  },

  lateFeeModal: {
    width: '100%',

    backgroundColor: COLORS.MGMT_CARD,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 14,

    overflow: 'hidden',
  },

  lateFeeSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 12,

    gap: 8,
  },

  lateFeeSummaryText: {
    flex: 1,

    color: COLORS.MGMT_TEXT,

    fontSize: 11,
    fontWeight: '800',

    lineHeight: 17,
  },

  lateFeeActions: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 6,
  },
});
