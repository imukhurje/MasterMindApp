import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../theme/colors';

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
};

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },

  loading: {
    flex: 1,
    backgroundColor: COLORS.BG,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: COLORS.MUTED,
    fontSize: 12,
    marginTop: 9,
  },

  // Header
  headerCard: {
    backgroundColor: THEME_COLORS.CARD_LIGHT,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 16,
    padding: 15,
    marginBottom: 18,
  },

  headerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  headerTextArea: {
    flex: 1,
    paddingRight: 12,
  },

  title: {
    color: COLORS.TEXT,
    fontSize: 18,
    fontWeight: '900',
  },

  subtitle: {
    color: COLORS.MUTED,
    fontSize: 11,
    marginTop: 4,
  },

  modeBadge: {
    borderWidth: 1,
    borderColor: THEME_COLORS.ACTION,
    backgroundColor: THEME_COLORS.ROUTINE_MODE_BG,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  modeBadgeText: {
    color: THEME_COLORS.TEXT_ACCENT,
    fontSize: 10,
    fontWeight: '800',
  },

  studentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: THEME_COLORS.ROUTINE_DIVIDER,
  },

  studentInfoLabel: {
    color: COLORS.MUTED,
    fontSize: 10,
    marginRight: 8,
  },

  studentInfoValue: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  // Section
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 2,
  },

  sectionTitle: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  slotCount: {
    color: COLORS.MUTED,
    fontSize: 10,
  },

  // Day card
  dayCard: {
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },

  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
  },

  dayIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: THEME_COLORS.MGMT_ICON_BG,
    borderWidth: 1,
    borderColor: THEME_COLORS.MGMT_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  dayIconText: {
    color: COLORS.CYAN,
    fontSize: 14,
    fontWeight: '900',
  },

  dayName: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  daySubtitle: {
    color: COLORS.MUTED,
    fontSize: 9,
    marginTop: 2,
  },

  daySlots: {
    gap: 9,
  },

  // Individual routine slot
  slotCard: {
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: THEME_COLORS.MGMT_BORDER_SOFT,
    borderRadius: 13,
    padding: 11,
  },

  slotTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME_COLORS.FINANCE_ROLE_CARD_BG,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  timeText: {
    color: THEME_COLORS.ROUTINE_TIME_TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  timeSeparator: {
    color: COLORS.MUTED,
    marginHorizontal: 3,
    fontSize: 10,
  },

  subjectBadge: {
    flexShrink: 1,
    marginLeft: 8,
    borderRadius: 999,
    backgroundColor: THEME_COLORS.ROUTINE_SUBJECT_BG,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  subjectBadgeText: {
    color: THEME_COLORS.TEXT_ACCENT,
    fontSize: 10,
    fontWeight: '800',
  },

  slotDetails: {
    gap: 6,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  detailLabel: {
    width: 52,
    color: COLORS.MUTED,
    fontSize: 9,
  },

  detailValue: {
    flex: 1,
    color: THEME_COLORS.ROUTINE_DETAIL_TEXT,
    fontSize: 10,
    fontWeight: '600',
  },

  // Empty
  emptyCard: {
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },

  emptyTitle: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  emptyText: {
    color: COLORS.MUTED,
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 6,
  },

  adminRoutineActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },

  addSlotButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: THEME_COLORS.PROFILE_ACTION,

    borderRadius: 9,

    paddingHorizontal: 16,
  },

  addSlotButtonText: {
    color: THEME_COLORS.BUTTON_TEXT,

    fontSize: 13,
    fontWeight: '900',
  },

  controlPressed: {
    opacity: 0.72,
  },

  addSlotBackdrop: {
    flex: 1,
    justifyContent: 'center',

    backgroundColor: THEME_COLORS.REORDER_OVERLAY,

    paddingHorizontal: 14,
    paddingVertical: 30,
  },

  addSlotModal: {
    width: '100%',
    maxHeight: '92%',

    backgroundColor: THEME_COLORS.ADMISSION_LIST_FILTER_BG,

    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,

    borderRadius: 16,

    padding: 14,
  },

  addSlotHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 12,
  },

  addSlotModalTitle: {
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 18,
    fontWeight: '900',
  },

  addSlotCloseButton: {
    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: THEME_COLORS.PROFILE_ACTION,

    borderRadius: 10,
  },

  addSlotCloseText: {
    color: THEME_COLORS.BUTTON_TEXT,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 24,
  },

  addSlotForm: {
    paddingBottom: 4,
  },

  addSlotTwoColumnRow: {
    flexDirection: 'row',
    gap: 10,
  },

  addSlotHalfField: {
    flex: 1,
    minWidth: 0,
  },

  addSlotLabel: {
    color: THEME_COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 13,
    fontWeight: '700',

    marginTop: 10,
    marginBottom: 6,
  },

  addSlotInputButton: {
    minHeight: 48,

    justifyContent: 'center',

    backgroundColor: THEME_COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: THEME_COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 12,
  },

  addSlotInputText: {
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 14,
  },

  addSlotDropdown: {
    minHeight: 48,

    backgroundColor: THEME_COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: THEME_COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 12,
  },

  addSlotDropdownContainer: {
    backgroundColor: THEME_COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: THEME_COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    overflow: 'hidden',
  },

  addSlotSelectedText: {
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 13,
    fontWeight: '700',
  },

  addSlotItemText: {
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 13,
  },

  addSlotPlaceholder: {
    color: THEME_COLORS.ROUTINE_PLACEHOLDER,
    fontSize: 13,
  },

  addSlotSelectionHint: {
    color: THEME_COLORS.TEXT_ACCENT,

    fontSize: 10,
    fontWeight: '700',

    marginTop: 5,
  },

  addSlotActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 18,
  },

  addSlotCancelButton: {
    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: THEME_COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 18,

    marginRight: 8,
  },

  addSlotCancelText: {
    color: THEME_COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  addSlotSaveButton: {
    minWidth: 78,
    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: THEME_COLORS.PROFILE_ACTION,

    borderRadius: 10,

    paddingHorizontal: 18,
  },

  addSlotSaveText: {
    color: THEME_COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  controlDisabled: {
    opacity: 0.45,
  },
  schoolSummaryCard: {
    backgroundColor: THEME_COLORS.CARD_LIGHT,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 16,

    padding: 14,

    marginBottom: 16,
  },

  schoolSummaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  schoolSummaryText: {
    flex: 1,
    paddingRight: 10,
  },

  schoolRoutineName: {
    color: COLORS.TEXT,

    fontSize: 16,
    fontWeight: '900',
  },

  schoolRoutineClass: {
    color: COLORS.MUTED,

    fontSize: 11,

    marginTop: 4,
  },

  schoolModeBadge: {
    backgroundColor: THEME_COLORS.ROUTINE_MODE_BG,

    borderWidth: 1,
    borderColor: THEME_COLORS.ACTION,

    borderRadius: 999,

    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  schoolModeBadgeText: {
    color: THEME_COLORS.TEXT_ACCENT,

    fontSize: 10,
    fontWeight: '800',
  },

  schoolDayCard: {
    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 16,

    padding: 12,

    marginBottom: 12,
  },

  schoolDayHeader: {
    flexDirection: 'row',
    alignItems: 'center',

    marginBottom: 11,
  },

  schoolDayHeaderText: {
    flex: 1,
  },

  schoolPeriodCount: {
    color: COLORS.MUTED,

    fontSize: 10,
  },

  schoolPeriods: {
    gap: 8,
  },

  schoolPeriodCard: {
    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: THEME_COLORS.MGMT_BORDER_SOFT,

    borderRadius: 12,

    padding: 11,
  },

  schoolBreakCard: {
    backgroundColor: THEME_COLORS.ROUTINE_BREAK_BG,
  },

  schoolPeriodTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  schoolPeriodNumber: {
    width: 35,
    height: 35,

    borderRadius: 10,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: THEME_COLORS.MGMT_ICON_BG,

    borderWidth: 1,
    borderColor: THEME_COLORS.MGMT_BORDER,

    marginRight: 9,
  },

  schoolPeriodNumberText: {
    color: COLORS.CYAN,

    fontSize: 11,
    fontWeight: '900',
  },

  schoolPeriodHeading: {
    flex: 1,
  },

  schoolPeriodLabel: {
    color: COLORS.TEXT,

    fontSize: 12,
    fontWeight: '800',
  },

  schoolPeriodTime: {
    color: COLORS.MUTED,

    fontSize: 10,

    marginTop: 3,
  },

  schoolAssignment: {
    marginTop: 10,

    paddingTop: 9,

    borderTopWidth: 1,
    borderTopColor: THEME_COLORS.NOTIFY_ROW_DIVIDER,
  },

  schoolSubject: {
    color: THEME_COLORS.DOCUMENT_LINK,

    fontSize: 13,
    fontWeight: '900',
  },

  schoolAssignmentMeta: {
    marginTop: 5,

    gap: 3,
  },

  schoolTeacher: {
    color: THEME_COLORS.ROUTINE_DETAIL_TEXT,

    fontSize: 10,
  },

  schoolRoom: {
    color: COLORS.MUTED,

    fontSize: 10,
  },

  schoolEmptyAssignment: {
    marginTop: 9,

    paddingTop: 8,

    borderTopWidth: 1,
    borderTopColor: THEME_COLORS.ROUTINE_DIVIDER_SOFT,
  },

  schoolEmptyAssignmentText: {
    color: THEME_COLORS.MGMT_EMPTY_ICON,

    fontSize: 10,
    fontStyle: 'italic',
  },

  schoolBreakText: {
    color: THEME_COLORS.WARNING_TEXT,

    fontSize: 11,
    fontWeight: '800',
  },

  schoolNoClassBox: {
    minHeight: 48,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.CARD_DARK,

    borderRadius: 10,
  },

  schoolNoClassText: {
    color: COLORS.MUTED,

    fontSize: 10,
    fontStyle: 'italic',
  },

  tutorialAdminDayCard: {
    backgroundColor: THEME_COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: THEME_COLORS.MGMT_BORDER,
    borderRadius: 14,
    padding: 10,
  },

  tutorialAdminDaySlots: {
    gap: 8,
  },

  tutorialAdminSlotCard: {
    backgroundColor: THEME_COLORS.CARD_LIGHT,
    borderWidth: 1,
    borderColor: THEME_COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 13,
    paddingHorizontal: 11,
    paddingVertical: 11,
  },

  tutorialAdminSlotTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },

  tutorialAdminSlotInfo: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },

  tutorialAdminSlotTitle: {
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 12,
    fontWeight: '900',
    lineHeight: 18,
  },

  tutorialAdminSlotMeta: {
    color: THEME_COLORS.TEXT_LIGHT,
    fontSize: 11,
    lineHeight: 16,
  },

  tutorialAdminSlotClasses: {
    color: THEME_COLORS.TEXT_ACCENT,
    fontSize: 10,
    lineHeight: 15,
  },

  tutorialAdminSlotActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  tutorialAdminIconButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: THEME_COLORS.PROFILE_ACTION,
  },

  tutorialAdminIconText: {
    color: THEME_COLORS.BUTTON_TEXT,
    fontSize: 16,
  },

  slotSelectedChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 8,
    marginBottom: 5,
  },

  slotSelectedChip: {
    minHeight: 30,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    backgroundColor: THEME_COLORS.ROUTINE_CHIP_BG,
  },

  slotSelectedChipText: {
    color: THEME_COLORS.REORDER_TEXT,
    fontSize: 11,
    fontWeight: '600',
  },

  slotSelectedChipRemove: {
    color: THEME_COLORS.TEXT,
    fontSize: 15,
    lineHeight: 16,
    fontWeight: '700',
  },
});
