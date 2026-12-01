import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';
export { COLORS };

const BG = COLORS.BG;
const CARD = COLORS.CARD_LIGHT;
const INPUT = COLORS.CARD_DARK;
const BORDER = COLORS.BORDER_ACCENT;
const TEXT = COLORS.PROFILE_TEXT;
const MUTED = COLORS.TEXT_LIGHT;

export default StyleSheet.create({
  controlPressed: { opacity: 0.72 },
  screen: { flex: 1, backgroundColor: BG },
  center: {
    flex: 1,
    backgroundColor: BG,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  content: { padding: 14, paddingBottom: 32, gap: 13 },
  pageTitle: { color: TEXT, fontSize: 19, fontWeight: '900' },
  sectionTitle: { color: TEXT, fontSize: 15, fontWeight: '900', marginTop: 12 },
  hint: { color: MUTED, fontSize: 11, lineHeight: 17 },
  card: {
    backgroundColor: CARD,
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 14,
    padding: 13,
    gap: 8,
  },
  label: {
    color: COLORS.REORDER_TEXT,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 10,
  },
  input: {
    minHeight: 44,
    color: TEXT,
    backgroundColor: INPUT,
    borderRadius: 9,
    borderColor: BORDER,
    borderWidth: 1,
    paddingHorizontal: 11,
    fontSize: 12,
  },
  select: {
    minHeight: 44,
    backgroundColor: INPUT,
    borderRadius: 9,
    borderColor: BORDER,
    borderWidth: 1,
    paddingHorizontal: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  arrow: { color: COLORS.MGMT_ACCENT, fontSize: 18 },
  bodyText: { color: TEXT, fontSize: 12, flexShrink: 1 },
  subjectCard: {
    marginTop: 7,
    padding: 10,
    backgroundColor: INPUT,
    borderColor: COLORS.BORDER,
    borderWidth: 1,
    borderRadius: 10,
    gap: 4,
  },
  primaryButton: {
    minHeight: 44,
    backgroundColor: COLORS.PROFILE_ACTION,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    marginTop: 9,
  },
  secondaryButton: {
    minHeight: 38,
    backgroundColor: INPUT,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 13,
    alignSelf: 'flex-start',
  },
  removeButton: {
    minHeight: 36,
    backgroundColor: COLORS.REORDER_CLOSE_BG,
    borderRadius: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
  secondaryButtonText: { color: COLORS.TEXT, fontSize: 12, fontWeight: '800' },
  buttonText: { color: COLORS.BUTTON_TEXT, fontSize: 12, fontWeight: '800' },
  checkboxRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingVertical: 4,
  },
  checkbox: { color: COLORS.MGMT_ACCENT, fontSize: 20 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  savedCard: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    padding: 10,
    backgroundColor: INPUT,
    borderRadius: 9,
    borderColor: COLORS.BORDER,
    borderWidth: 1,
  },
  studentCard: {
    backgroundColor: INPUT,
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    gap: 8,
  },
  studentName: { color: TEXT, fontSize: 12, fontWeight: '800' },
  markRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  markLabel: { color: MUTED, fontSize: 11, flex: 1 },
  markInput: {
    width: 74,
    minHeight: 38,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 8,
    backgroundColor: CARD,
    color: TEXT,
    textAlign: 'center',
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.EXAM_TUTORIAL_OVERLAY,
    padding: 16,
  },
  backdrop: { ...StyleSheet.absoluteFillObject },
  modalCard: {
    width: '100%',
    maxHeight: '77%',
    backgroundColor: INPUT,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 13,
    padding: 14,
    gap: 10,
  },
  modalTitle: { color: TEXT, fontSize: 15, fontWeight: '900' },
  modalList: { flexGrow: 0 },
  modalOption: {
    minHeight: 45,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: CARD,
    borderRadius: 8,
    marginBottom: 6,
  },

  marksGridSection: {
    marginTop: 14,
    gap: 10,
  },

  marksStudentCard: {
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 12,
    padding: 12,
    gap: 11,
  },

  marksAbsentCard: {
    backgroundColor: COLORS.EXAM_TUTORIAL_ABSENT_BG,
    borderColor: COLORS.CHECKBOX_BORDER,
  },

  marksStudentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 9,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },

  marksStudentInfo: {
    flex: 1,
  },

  marksStudentName: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  marksRoll: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 10,
    marginTop: 4,
  },

  absentControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    minHeight: 38,
    paddingHorizontal: 5,
  },

  absentCheckbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: COLORS.CHECKBOX_BORDER,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },

  absentCheckboxChecked: {
    backgroundColor: COLORS.BORDER_SELECTED,
    borderColor: COLORS.BORDER_SELECTED,
  },

  absentTick: {
    color: COLORS.EXAM_TUTORIAL_ABSENT_TICK,
    fontSize: 13,
    fontWeight: '900',
  },

  absentLabel: {
    color: COLORS.FIELD_LABEL,
    fontSize: 11,
    fontWeight: '700',
  },

  subjectMarksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  subjectMarksInfo: {
    flex: 1,
    minWidth: 0,
  },

  subjectMarksName: {
    color: COLORS.REORDER_TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  subjectFullMarks: {
    color: COLORS.MUTED,
    fontSize: 9,
    marginTop: 3,
  },

  studentMarkInput: {
    width: 115,
    minHeight: 42,
    backgroundColor: COLORS.CARD_LIGHT,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
    color: COLORS.TEXT,
    fontSize: 12,
    paddingHorizontal: 10,
  },

  studentMarkInputDisabled: {
    backgroundColor: COLORS.EXAM_TUTORIAL_DISABLED_BG,
    opacity: 0.45,
  },

  marksGridFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },

  reviewMarksButton: {
    minHeight: 42,
    backgroundColor: COLORS.PROFILE_ACTION,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  reviewMarksButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  newEvaluationButton: {
    minHeight: 42,
    backgroundColor: COLORS.CARD_LIGHT,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  newEvaluationButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  marksReviewCard: {
    backgroundColor: COLORS.CARD_LIGHT,
    borderWidth: 1,
    borderColor: COLORS.BORDER_SELECTED,
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
    gap: 7,
  },

  reviewSubjectText: {
    color: COLORS.REORDER_TEXT,
    fontSize: 11,
  },

  reviewNotice: {
    color: COLORS.WARNING_TEXT,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 10,
  },

  confirmSection: {
    gap: 12,
    paddingBottom: 25,
  },

  confirmTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  confirmDescription: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
    lineHeight: 18,
  },

  confirmDetailsCard: {
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 12,
    backgroundColor: COLORS.CARD_LIGHT,
    padding: 12,
    gap: 12,
  },

  confirmDetailRow: {
    gap: 5,
  },

  confirmDetailLabel: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 10,
  },

  confirmDetailValue: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '800',
  },

  confirmSectionLabel: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 5,
  },

  confirmStudentCard: {
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 12,
    backgroundColor: COLORS.CARD_DARK,
    padding: 12,
    gap: 10,
  },

  confirmAbsentCard: {
    backgroundColor: COLORS.EXAM_TUTORIAL_ABSENT_BG,
    borderColor: COLORS.CHECKBOX_BORDER,
  },

  confirmStudentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
    gap: 10,
  },

  confirmStudentName: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  confirmStudentRoll: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 10,
    marginTop: 4,
  },

  confirmAbsentBadge: {
    borderRadius: 8,
    backgroundColor: COLORS.EXAM_TUTORIAL_ABSENT_BADGE,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  confirmAbsentBadgeText: {
    color: COLORS.REORDER_TEXT,
    fontSize: 9,
    fontWeight: '800',
  },

  confirmMarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },

  confirmSubjectName: {
    color: COLORS.REORDER_TEXT,
    fontSize: 11,
    fontWeight: '700',
  },

  confirmFullMarks: {
    color: COLORS.MUTED,
    fontSize: 9,
    marginTop: 3,
  },

  confirmMarkValue: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '900',
    textAlign: 'right',
    minWidth: 65,
  },

  confirmAbsentText: {
    color: COLORS.MUTED,
    fontSize: 12,
  },

  confirmActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 9,
    marginTop: 10,
  },

  confirmBackButton: {
    minHeight: 42,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
    backgroundColor: COLORS.CARD_LIGHT,
    paddingHorizontal: 14,
  },

  confirmSaveButton: {
    minHeight: 42,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 9,
    backgroundColor: COLORS.PROFILE_ACTION,
    paddingHorizontal: 14,
  },

  confirmButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  openMarksheetButton: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    backgroundColor: COLORS.CARD_LIGHT,
  },

  openMarksheetButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '800',
  },
  readOnlyInput: {
    backgroundColor: COLORS.EXAM_TUTORIAL_PANEL,
    borderColor: COLORS.BORDER,
    color: COLORS.FIELD_LABEL,
    opacity: 0.75,
  },

  readOnlyField: {
    backgroundColor: COLORS.EXAM_TUTORIAL_PANEL,
    borderColor: COLORS.BORDER,
    opacity: 0.65,
  },

  disabledButton: {
    opacity: 0.4,
  },
});
