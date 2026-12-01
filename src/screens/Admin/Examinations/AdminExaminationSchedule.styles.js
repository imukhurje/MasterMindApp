import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';
export { COLORS };

const BG = COLORS.BG;
const CARD = COLORS.CARD_LIGHT;
const CARD_DARK = COLORS.CARD_DARK;
const TEXT = COLORS.TEXT;
const MUTED = COLORS.TEXT_LIGHT;
const BORDER = COLORS.BORDER_ACCENT;
const PRIMARY = COLORS.PROFILE_ACTION;

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },

  screenContent: {
    padding: 14,
  },

  centeredScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BG,
  },

  loadingText: {
    color: MUTED,
    marginTop: 12,
  },

  headerCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 15,
    backgroundColor: CARD,
    padding: 13,
    marginBottom: 10,
  },

  pageTitle: {
    color: TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  examinationName: {
    color: MUTED,
    fontSize: 10,
    marginTop: 4,
  },

  legendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 10,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  legendBox: {
    width: 12,
    height: 9,
    borderRadius: 3,
    borderWidth: 1,
    marginRight: 6,
  },

  legendBusy: {
    backgroundColor: COLORS.EXAM_CALENDAR_BUSY_BG,
    borderColor: COLORS.EXAM_CALENDAR_BUSY_BORDER,
  },

  legendHoliday: {
    backgroundColor: COLORS.EXAM_CALENDAR_HOLIDAY_BG,
    borderColor: COLORS.EXAM_CALENDAR_HOLIDAY_BORDER,
  },

  legendText: {
    color: MUTED,
    fontSize: 9,
  },

  calendarCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: COLORS.EXAM_CALENDAR_BG,
    padding: 9,
  },

  calendarHeader: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 3,
    marginBottom: 4,
  },

  monthTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  monthTitle: {
    color: TEXT,
    fontSize: 16,
    fontWeight: '900',
  },

  monthButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.EXAM_CALENDAR_BUSY_BORDER,
    borderRadius: 12,
    backgroundColor: COLORS.EXAM_CALENDAR_BUSY_BG,
  },

  monthButtonText: {
    color: COLORS.TEXT_ACCENT,
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 10,
  },

  weekHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.NOTIFY_AUTO_DIVIDER,
    paddingBottom: 6,
    marginBottom: 7,
  },

  weekDay: {
    width: '14.2857%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  weekDayText: {
    color: MUTED,
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
  },

  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 6,
  },

  dayCell: {
    width: '14.2857%',
    minHeight: 74,
    borderWidth: 1,
    borderColor: COLORS.DOCUMENT_BORDER,
    backgroundColor: COLORS.EXAM_CALENDAR_DAY_BG,
    paddingHorizontal: 5,
    paddingVertical: 7,
  },
  dayCellEmpty: {
    borderColor: 'transparent',
    backgroundColor: 'transparent',
  },

  dayCellOutside: {
    backgroundColor: COLORS.EXAM_CALENDAR_OUTSIDE_BG,
  },

  dayCellHoliday: {
    borderColor: COLORS.EXAM_CALENDAR_HOLIDAY_DAY_BORDER,
    backgroundColor: COLORS.EXAM_CALENDAR_HOLIDAY_DAY_BG,
  },

  dayCellToday: {
    borderColor: COLORS.EDITOR_BLUE,
    borderWidth: 2,
  },

  dayCellSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    borderWidth: 2,
    backgroundColor: COLORS.NOTIFY_MODAL_SELECTED,
  },

  dayCellPressed: {
    opacity: 0.72,
  },

  dayTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dayNumberCircle: {
    width: 25,
    height: 25,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dayNumberCircleToday: {
    backgroundColor: COLORS.EXAM_CALENDAR_TODAY_BG,
  },

  dayNumberCircleSelected: {
    backgroundColor: COLORS.PROFILE_ACTION,
  },

  dayNumber: {
    color: COLORS.REORDER_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  dayNumberOutside: {
    color: COLORS.CHECKBOX_BORDER,
  },

  dayNumberHoliday: {
    color: COLORS.DANGER_LIGHT,
  },
  holidayBadge: {
    marginTop: 8,
  },

  holidayName: {
    color: COLORS.DANGER_LIGHT,
    fontSize: 7,
    lineHeight: 10,
    fontWeight: '700',
  },

  weekendText: {
    color: COLORS.DANGER_LIGHT,
    fontSize: 7,
    marginTop: 10,
  },

  availableText: {
    color: COLORS.CHECKBOX_BORDER,
    fontSize: 7,
    marginTop: 10,
  },

  dayNumberActive: {
    color: COLORS.BUTTON_TEXT,
  },

  selectedIndicator: {
    color: COLORS.TEXT_ACCENT,
    fontSize: 10,
    fontWeight: '900',
  },

  controlPressed: {
    opacity: 0.72,
  },

  controlDisabled: {
    opacity: 0.42,
  },

  hiddenMetadata: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },

  clearSelectedButton: {
    minHeight: 34,
    justifyContent: 'center',
    paddingHorizontal: 9,
  },

  clearSelectedText: {
    color: COLORS.MGMT_ACCENT,
    fontSize: 9,
    fontWeight: '800',
  },
  dayCellBusy: {
    borderColor: COLORS.ACTION,
    borderWidth: 2,
    backgroundColor: COLORS.EXAM_CALENDAR_BUSY_BG,
  },

  busyText: {
    color: COLORS.BORDER_SELECTED,
    fontSize: 7,
    fontWeight: '900',
    marginTop: 8,
  },
  slotsSection: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.DOCUMENT_DIVIDER,
    paddingTop: 14,
  },

  slotsTitle: {
    color: TEXT,
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 12,
  },

  assignmentsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 10,
  },

  assignmentsTitle: {
    flex: 1,
    color: TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  addSlotButton: {
    minHeight: 38,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 9,
    backgroundColor: PRIMARY,
    paddingHorizontal: 12,
  },

  addSlotButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  noSlotsCard: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: BORDER,
    borderRadius: 10,
    backgroundColor: COLORS.EXAM_EMPTY_BG,
    padding: 14,
  },

  noSlotsText: {
    color: MUTED,
    fontSize: 10,
    textAlign: 'center',
  },

  slotCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    backgroundColor: COLORS.EXAM_CALENDAR_SLOT_BG,
    padding: 10,
    marginBottom: 9,
  },

  slotHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },

  slotTime: {
    color: TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  addPapersButton: {
    minHeight: 34,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.EXAM_CALENDAR_ADD_BG,
    paddingHorizontal: 10,
  },

  addPapersButtonText: {
    color: TEXT,
    fontSize: 10,
    fontWeight: '800',
  },

  slotPapersList: {
    marginTop: 9,
    gap: 6,
  },

  slotPaperRow: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.EXAM_CALENDAR_ROW_BORDER,
    borderRadius: 8,
    backgroundColor: COLORS.EXAM_REQUIREMENT_BG,
    paddingHorizontal: 9,
    paddingVertical: 8,
  },

  slotPaperText: {
    flex: 1,
    color: TEXT,
    fontSize: 10,
    fontWeight: '800',
    marginRight: 8,
  },

  slotPaperTime: {
    color: MUTED,
    fontSize: 9,
    marginTop: 4,
  },

  modalOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: COLORS.EXAM_CALENDAR_OVERLAY,
  },

  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },

  slotModal: {
    width: '100%',
    maxWidth: 430,
    maxHeight: '82%',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 15,
    backgroundColor: COLORS.CARD_DARK,
    padding: 14,
  },

  paperPickerModal: {
    width: '100%',
    maxWidth: 430,
    maxHeight: '82%',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 15,
    backgroundColor: COLORS.CARD_DARK,
    padding: 14,
  },

  modalTitle: {
    color: TEXT,
    fontSize: 16,
    fontWeight: '900',
  },

  modalDate: {
    color: MUTED,
    fontSize: 10,
    marginTop: 4,
    marginBottom: 14,
  },

  modalLoading: {
    minHeight: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalLoadingText: {
    color: MUTED,
    fontSize: 10,
    marginTop: 8,
  },

  fieldLabel: {
    color: MUTED,
    fontSize: 10,
    marginTop: 10,
    marginBottom: 5,
  },

  templateList: {
    maxHeight: 250,
  },

  templateRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.EXAM_COUNT_DIVIDER,
    borderRadius: 9,
    backgroundColor: COLORS.EXAM_CALENDAR_BG,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginBottom: 6,
  },

  templateRowSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: COLORS.EXAM_OPTION_SELECTED_BG,
  },

  templateTime: {
    color: TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  templateLabel: {
    color: MUTED,
    fontSize: 9,
    marginTop: 3,
  },

  templateCheck: {
    color: COLORS.BORDER_SELECTED,
    fontSize: 16,
    fontWeight: '900',
  },

  customSlotFields: {
    marginTop: 8,
  },

  timeFieldsRow: {
    flexDirection: 'row',
    gap: 8,
  },

  timeField: {
    flex: 1,
  },

  timeInput: {
    minHeight: 42,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
    backgroundColor: CARD,
    color: TEXT,
    paddingHorizontal: 10,
    fontSize: 11,
  },

  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 14,
  },

  modalCancelButton: {
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
    paddingHorizontal: 14,
  },

  modalCancelText: {
    color: TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  modalSaveButton: {
    minWidth: 85,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 9,
    backgroundColor: PRIMARY,
    paddingHorizontal: 14,
  },

  modalSaveText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  paperPickerHelper: {
    color: MUTED,
    fontSize: 10,
    marginBottom: 10,
  },

  paperPickerList: {
    maxHeight: 390,
  },

  paperPickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.EXAM_COUNT_DIVIDER,
    borderRadius: 10,
    backgroundColor: COLORS.EXAM_CALENDAR_BG,
    padding: 10,
    marginBottom: 7,
  },

  paperPickerRowSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: COLORS.NOTIFY_AUTO_EVENT_SELECTED,
  },

  paperPickerRowDisabled: {
    opacity: 0.35,
  },

  paperCheckbox: {
    width: 22,
    height: 22,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },

  paperCheckboxSelected: {
    borderColor: COLORS.CTA,
    backgroundColor: COLORS.CTA,
  },

  paperCheckboxCheck: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  paperPickerContent: {
    flex: 1,
  },

  paperPickerName: {
    color: TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  paperPickerSubtext: {
    color: MUTED,
    fontSize: 9,
    lineHeight: 13,
    marginTop: 3,
  },

  noAvailablePapers: {
    minHeight: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },

  noAvailablePapersText: {
    color: MUTED,
    fontSize: 10,
    textAlign: 'center',
  },

  slotsTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },

  slotsTitleSection: {
    flex: 1,
  },

  selectedDayText: {
    color: MUTED,
    fontSize: 9,
    lineHeight: 14,
    marginTop: 3,
  },

  clearSelectedButton: {
    minHeight: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.EXAM_METADATA_BG,
    paddingHorizontal: 11,
  },

  clearSelectedText: {
    color: COLORS.MGMT_ACCENT,
    fontSize: 10,
    fontWeight: '800',
  },
  slotPaperRowSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: COLORS.NOTIFY_ROW_SELECTED,
  },

  scheduledCheckbox: {
    width: 21,
    height: 21,
    borderWidth: 1,
    borderColor: COLORS.CHECKBOX_BORDER,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  scheduledCheckboxSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: COLORS.PROFILE_ACTION,
  },

  scheduledCheckboxCheck: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  slotPaperContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
  },

  selectedPaperActions: {
    borderTopWidth: 1,
    borderTopColor: COLORS.EXAM_CALENDAR_ACTION_DIVIDER,
    marginTop: 10,
    paddingTop: 10,
  },

  unscheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  unscheduleButton: {
    minHeight: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: COLORS.DANGER,
    paddingHorizontal: 13,
  },

  unscheduleButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  orMoveText: {
    color: MUTED,
    fontSize: 10,
  },

  moveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 9,
  },

  moveSelectField: {
    flex: 1,
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.EXAM_QUESTION_PANEL_BG,
    paddingHorizontal: 9,
  },

  moveSelectText: {
    flex: 1,
    color: TEXT,
    fontSize: 10,
    fontWeight: '700',
  },

  moveSelectArrow: {
    color: MUTED,
    fontSize: 13,
    marginLeft: 7,
  },

  moveButton: {
    minWidth: 72,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: PRIMARY,
    paddingHorizontal: 12,
  },

  moveButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  movePickerModal: {
    width: '100%',
    maxWidth: 430,
    maxHeight: '75%',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 15,
    backgroundColor: COLORS.CARD_DARK,
    padding: 14,
  },

  moveTemplateList: {
    maxHeight: 420,
  },

  embeddedScreen: {
    flex: 1,
    minHeight: 0,
    backgroundColor: COLORS.BG,
  },

  embeddedContent: {
    paddingHorizontal: 4,
    paddingTop: 8,
  },
});
