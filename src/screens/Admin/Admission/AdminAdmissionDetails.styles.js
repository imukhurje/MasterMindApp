import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../theme/colors';

// Map common theme colors to Admission Details colors
export const COLORS = {
  ...THEME_COLORS,

  BG: THEME_COLORS.ADMISSION_BG,
  CARD: THEME_COLORS.CARD_DARK,
  SURFACE: THEME_COLORS.ADMISSION_SURFACE,

  TEXT: THEME_COLORS.ADMISSION_TITLE,
  MUTED: THEME_COLORS.TEXT_LIGHT,
  VALUE: THEME_COLORS.ADMISSION_VALUE,

  BORDER: THEME_COLORS.ADMISSION_BORDER,
  BLUE: THEME_COLORS.PROFILE_ACTION,

  PLACEHOLDER: THEME_COLORS.ASSIGN_PLACEHOLDER,
  RED: THEME_COLORS.REORDER_CLOSE_BG,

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
  },

  headerCard: {
    backgroundColor: COLORS.SURFACE,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 14,
    padding: 13,
    marginBottom: 10,
  },

  headerTitleArea: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  headerTitle: {
    color: COLORS.TEXT,
    fontSize: 18,
    fontWeight: '900',

    marginRight: 9,
    marginBottom: 5,
  },

  /*
   * Admission status badges
   */

  statusBadge: {
    minHeight: 26,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderRadius: 14,

    paddingHorizontal: 9,
    marginBottom: 5,
  },

  statusBadgeText: {
    color: COLORS.TEXT,
    fontSize: 10,
    fontWeight: '900',
  },

  submittedBadge: {
    backgroundColor: COLORS.ADMISSION_SUBMITTED_BG,
    borderColor: COLORS.ADMISSION_SUBMITTED_BORDER,
  },

  submittedBadgeText: {
    color: COLORS.ADMISSION_SUBMITTED_TEXT,
  },

  passedBadge: {
    backgroundColor: COLORS.ADMISSION_PASSED_BG,
    borderColor: COLORS.ADMISSION_PASSED_BORDER,
  },

  passedBadgeText: {
    color: COLORS.ADMISSION_PASSED_TEXT,
  },

  scheduledBadge: {
    backgroundColor: COLORS.ADMISSION_SCHEDULED_BG,
    borderColor: COLORS.ADMISSION_SCHEDULED_BORDER,
  },

  scheduledBadgeText: {
    color: COLORS.ADMISSION_SCHEDULED_TEXT,
  },

  admittedBadge: {
    backgroundColor: COLORS.ADMISSION_PASSED_BG,
    borderColor: COLORS.ADMISSION_PASSED_BORDER,
  },

  admittedBadgeText: {
    color: COLORS.ADMISSION_PASSED_TEXT,
  },

  rejectedBadge: {
    backgroundColor: COLORS.ADMISSION_REJECTED_BG,
    borderColor: COLORS.DANGER,
  },

  rejectedBadgeText: {
    color: COLORS.ADMISSION_REJECTED_TEXT,
  },

  /*
   * Print / PDF
   */

  printButton: {
    minHeight: 42,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    alignSelf: 'flex-start',

    backgroundColor: COLORS.BLUE,

    borderRadius: 10,
    paddingHorizontal: 14,
    marginTop: 8,
  },

  printButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 6,
  },

  /*
   * Admission information
   */

  sectionCard: {
    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 14,
    padding: 13,
    marginBottom: 10,
  },

  sectionTitle: {
    color: COLORS.TEXT,

    fontSize: 15,
    fontWeight: '900',

    marginBottom: 11,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    marginBottom: 7,
  },

  infoLabel: {
    width: 110,

    color: COLORS.MUTED,

    fontSize: 11,
    lineHeight: 17,
    fontWeight: '800',
  },

  infoValue: {
    flex: 1,

    color: COLORS.VALUE,

    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
  },

  addressText: {
    color: COLORS.VALUE,

    fontSize: 12,
    lineHeight: 19,
  },

  /*
   * Documents
   */

  documentRow: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_DOCUMENT_BORDER,

    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },

  documentInfo: {
    flex: 1,
    minWidth: 0,

    paddingRight: 8,
  },

  documentName: {
    color: COLORS.TEXT,

    fontSize: 12,
    lineHeight: 17,
    fontWeight: '800',
  },

  documentAvailable: {
    color: COLORS.SUCCESS_TEXT,

    fontSize: 10,
    fontWeight: '700',

    marginTop: 3,
  },

  documentMissing: {
    color: COLORS.DANGER_LIGHT,

    fontSize: 10,
    fontWeight: '700',

    marginTop: 3,
  },

  documentButton: {
    minHeight: 36,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 8,
    paddingHorizontal: 10,
  },

  documentButtonText: {
    color: COLORS.TEXT,

    fontSize: 10,
    fontWeight: '900',

    marginLeft: 5,
  },

  /*
   * Decline reason
   */

  declineReasonBox: {
    backgroundColor: COLORS.ADMISSION_DECLINE_BG,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_DECLINE_BORDER,

    borderRadius: 9,
    padding: 10,
    marginTop: 5,
  },

  declineReasonLabel: {
    color: COLORS.DANGER_LIGHT,
    fontSize: 11,
    fontWeight: '900',
  },

  declineReasonText: {
    color: COLORS.ADMISSION_DECLINE_TEXT,

    fontSize: 11,
    lineHeight: 16,

    marginTop: 4,
  },

  declineButton: {
    minHeight: 46,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    alignSelf: 'flex-start',

    backgroundColor: COLORS.RED,

    borderRadius: 10,
    paddingHorizontal: 18,
    marginTop: 3,
  },

  declineButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 12,
    fontWeight: '900',

    marginLeft: 6,
  },

  controlPressed: {
    opacity: 0.72,
  },

  controlDisabled: {
    opacity: 0.45,
  },

  /*
   * Decline Modal
   */

  declineModalBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.REORDER_OVERLAY,

    paddingHorizontal: 18,
  },

  declineModal: {
    width: '100%',

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,

    borderRadius: 16,
    padding: 15,
  },

  declineModalTitle: {
    color: COLORS.TEXT,

    fontSize: 17,
    fontWeight: '900',

    marginBottom: 15,
  },

  declineModalLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 13,
    fontWeight: '800',

    marginBottom: 7,
  },

  requiredText: {
    color: COLORS.DANGER,
  },

  declineReasonInput: {
    minHeight: 90,

    backgroundColor: COLORS.SURFACE,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,

    color: COLORS.TEXT,
    fontSize: 14,

    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  declineModalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 14,
  },

  declineCancelButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,
    paddingHorizontal: 18,
    marginRight: 8,
  },

  declineCancelText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  declineConfirmButton: {
    minWidth: 80,
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.RED,

    borderRadius: 10,
    paddingHorizontal: 18,
  },

  declineConfirmText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  /*
   * Reschedule Admission
   */

  rescheduleButton: {
    minHeight: 44,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    alignSelf: 'flex-start',

    backgroundColor: COLORS.SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,
    paddingHorizontal: 16,
    marginTop: 3,
  },

  rescheduleButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 6,
  },

  /*
   * Reschedule Modal
   */

  rescheduleModalBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.REORDER_OVERLAY,

    paddingHorizontal: 18,
  },

  rescheduleModal: {
    width: '100%',

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,

    borderRadius: 16,
    padding: 15,
  },

  rescheduleModalTitle: {
    color: COLORS.TEXT,
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 14,
  },

  rescheduleModalLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 7,
  },

  rescheduleOption: {
    minHeight: 60,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.SURFACE,

    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,

    borderRadius: 10,

    padding: 10,
    marginBottom: 8,
  },

  rescheduleOptionSelected: {
    backgroundColor: COLORS.SECONDARY_BUTTON,
    borderColor: COLORS.BORDER_SELECTED,
  },

  rescheduleRadio: {
    width: 20,
    height: 20,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 2,
    borderColor: COLORS.TEXT_ACCENT,

    borderRadius: 10,

    marginRight: 10,
  },

  rescheduleRadioInner: {
    width: 10,
    height: 10,

    backgroundColor: COLORS.BORDER_SELECTED,

    borderRadius: 5,
  },

  rescheduleOptionInfo: {
    flex: 1,
  },

  rescheduleOptionId: {
    color: COLORS.TEXT_ACCENT,
    fontSize: 10,
    fontWeight: '800',
  },

  rescheduleOptionLabel: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 3,
  },

  rescheduleRollField: {
    marginTop: 8,
  },

  rescheduleRollInput: {
    minHeight: 48,

    backgroundColor: COLORS.SURFACE,

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,

    color: COLORS.TEXT,
    fontSize: 14,

    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  rescheduleActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 14,
  },

  rescheduleCancelButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.CONTROL_BORDER,

    borderRadius: 10,
    paddingHorizontal: 18,
    marginRight: 8,
  },

  rescheduleCancelText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  rescheduleConfirmButton: {
    minWidth: 80,
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.BLUE,

    borderRadius: 10,
    paddingHorizontal: 18,
  },

  rescheduleConfirmText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },
});
