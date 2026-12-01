import { StyleSheet } from 'react-native';
import { COLORS as THEME_COLORS } from '../../theme/colors';

export const COLORS = {
  ...THEME_COLORS,
  BG: THEME_COLORS.MGMT_BG,
  CARD: THEME_COLORS.MGMT_CARD,
  INNER: THEME_COLORS.MGMT_CARD_DARK,
  TEXT: THEME_COLORS.MGMT_TEXT,
  MUTED: THEME_COLORS.MGMT_MUTED,
  BORDER: THEME_COLORS.MGMT_BORDER,
  PRIMARY: THEME_COLORS.ACTION,
  PRIMARY_PRESSED: THEME_COLORS.PROFILE_ACTION,
  SUCCESS: THEME_COLORS.SUCCESS,
  DANGER: THEME_COLORS.EXAM_HALL_DANGER,
  DANGER_PRESSED: THEME_COLORS.DANGER_PRESSED,
  WARNING: THEME_COLORS.WARNING,
};

export default StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },

  header: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomColor: COLORS.BORDER_SOFT,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  title: {
    color: COLORS.TEXT,
    fontSize: 18,
    fontWeight: '800',
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  err: {
    color: COLORS.DANGER_TEXT,
  },

  toast: {
    marginHorizontal: 16,
    marginTop: 10,
    padding: 11,
    borderRadius: 10,
  },

  toastOk: {
    backgroundColor: COLORS.EXAM_HALL_TOAST_OK,
    borderColor: COLORS.PRIMARY,
    borderWidth: 1,
  },

  toastErr: {
    backgroundColor: COLORS.EXAM_HALL_TOAST_ERR,
    borderColor: COLORS.DANGER,
    borderWidth: 1,
  },

  toastText: {
    color: COLORS.TEXT,
  },

  pill: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 999,
    borderColor: COLORS.BORDER,
    borderWidth: 1,
    backgroundColor: COLORS.INNER,
  },

  pillDanger: {
    borderColor: COLORS.EXAM_HALL_PILL_DANGER_BORDER,
    backgroundColor: COLORS.EXAM_HALL_PILL_DANGER_BG,
  },

  pillText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
  },

  card: {
    margin: 16,
    padding: 13,
    borderRadius: 16,
    backgroundColor: COLORS.CARD,
    borderColor: COLORS.BORDER,
    borderWidth: 1,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  h1: {
    color: COLORS.TEXT,
    fontWeight: '800',
    fontSize: 16,
  },

  muted: {
    color: COLORS.MUTED,
    marginTop: 4,
  },

  qtitle: {
    color: COLORS.TEXT,
    fontWeight: '900',
    fontSize: 14,
    marginBottom: 4,
  },

  qhost: {
    marginTop: 12,
    backgroundColor: COLORS.INNER,
    borderColor: COLORS.BORDER,
    borderWidth: 1,
    borderRadius: 13,
    padding: 12,
    maxHeight: 520,
  },

  questionScrollContent: {
    paddingBottom: 16,
  },

  questionText: {
    marginTop: 4,
  },

  answerArea: {
    marginTop: 10,
  },

  opt: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 11,
    borderRadius: 10,
    borderColor: COLORS.EXAM_HALL_OPTION_BORDER,
    borderWidth: 1,
    backgroundColor: COLORS.EXAM_HALL_OPTION_BG,
    marginTop: 7,
  },

  optOn: {
    borderColor: COLORS.SUCCESS,
    backgroundColor: COLORS.EXAM_HALL_OPTION_SELECTED,
  },

  check: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderColor: COLORS.CHECKBOX_BORDER,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkOn: {
    borderColor: COLORS.SUCCESS,
    backgroundColor: COLORS.EXAM_HALL_CHECK_SELECTED,
  },

  checkText: {
    color: COLORS.SUCCESS,
    fontWeight: '800',
  },

  optionTextContainer: {
    flex: 1,
  },

  textarea: {
    backgroundColor: COLORS.EXAM_HALL_INPUT,
    borderColor: COLORS.BORDER,
    borderWidth: 1,
    borderRadius: 11,
    padding: 12,
    color: COLORS.TEXT,
    minHeight: 150,
    maxHeight: 280,
    fontSize: 14,
    lineHeight: 21,
  },

  attachmentWrapper: {
    marginTop: 14,
  },

  answerFilesLoading: {
    paddingVertical: 10,
    alignItems: 'center',
  },

  answerFilesBox: {
    marginTop: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 11,
    backgroundColor: COLORS.EXAM_HALL_FILES_BG,
  },

  answerFilesTitle: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 7,
  },

  answerFileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    borderTopWidth: 1,
    borderTopColor: COLORS.EXAM_HALL_FILES_DIVIDER,

    paddingVertical: 8,
  },

  navigationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },

  btn: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },

  btnPrimary: {
    backgroundColor: COLORS.PRIMARY,
  },

  btnSecondary: {
    backgroundColor: COLORS.INNER,
    borderColor: COLORS.BORDER,
    borderWidth: 1,
  },

  btnSecondaryText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '700',
  },

  submitButton: {
    backgroundColor: COLORS.DANGER,
    borderColor: COLORS.DANGER_TEXT,
    borderWidth: 1,
  },

  submitButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontWeight: '800',
    fontSize: 12,
  },

  btnDisabled: {
    opacity: 0.45,
  },

  btnText: {
    color: COLORS.BUTTON_TEXT,
    fontWeight: '800',
    fontSize: 12,
  },

  lockCard: {
    margin: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: COLORS.CARD,
    borderColor: COLORS.BORDER,
    borderWidth: 1,
    minHeight: 280,
  },

  lockTitle: {
    color: COLORS.TEXT,
    fontSize: 16,
    fontWeight: '800',
  },

  lockSubtitle: {
    color: COLORS.MUTED,
    fontSize: 13,
    marginTop: 6,
  },

  lockBody: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },

  lockIcon: {
    fontSize: 38,
    marginBottom: 12,
  },

  lockWarning: {
    color: COLORS.DANGER_TEXT,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },

  lockMessage: {
    color: COLORS.TEXT,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 520,
    marginBottom: 16,
  },
  answerFileInfo: {
    flex: 1,
    minWidth: 0,
    paddingRight: 10,
  },

  answerFileName: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '600',
  },

  answerFileMeta: {
    color: COLORS.MUTED,
    fontSize: 10,
    marginTop: 3,
  },

  answerFileDeleteButton: {
    width: 36,
    height: 36,
    borderRadius: 9,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.EXAM_HALL_DELETE_BORDER,
    backgroundColor: COLORS.EXAM_HALL_DELETE_BG,

    marginLeft: 8,
  },

  answerFileDeleteButtonPressed: {
    backgroundColor: COLORS.EXAM_HALL_DELETE_PRESSED,
  },

  answerFileDeleteButtonDisabled: {
    opacity: 0.5,
  },

  completedCard: {
    margin: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
  },

  completedHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  completedTitle: {
    color: COLORS.TEXT,
    fontSize: 16,
    fontWeight: '900',
  },

  completedSubtitle: {
    color: COLORS.MUTED,
    fontSize: 13,
    marginTop: 6,
  },

  completedBody: {
    marginTop: 10,
    minHeight: 190,
    backgroundColor: COLORS.INNER,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    padding: 16,
  },

  completedMessageTitle: {
    color: COLORS.TEXT,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 22,
  },

  completedMessage: {
    color: COLORS.MUTED,
    fontSize: 13,
    lineHeight: 20,
  },

  completedActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
    marginTop: 28,
  },

  examWarningContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,

    marginHorizontal: 12,
    marginTop: 12,
    marginBottom: 2,

    paddingHorizontal: 12,
    paddingVertical: 13,

    backgroundColor: COLORS.EXAM_HALL_WARNING_BG,

    borderWidth: 1.5,
    borderColor: COLORS.DANGER,
    borderRadius: 12,
  },

  examWarningText: {
    flex: 1,
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 12,
    lineHeight: 19,
    fontWeight: '500',
  },

  examWarningBold: {
    color: COLORS.TEXT,
    fontWeight: '900',
  },

  reviewModalOverlay: {
    flex: 1,
    backgroundColor: COLORS.EXAM_HALL_REVIEW_OVERLAY,
    justifyContent: 'center',
    padding: 12,
  },

  reviewModalCard: {
    width: '100%',
    height: '70%',
    maxHeight: '75%',
    backgroundColor: COLORS.EXAM_HALL_REVIEW_CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 15,
    overflow: 'hidden',
  },

  reviewModalHeader: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.EXAM_HALL_REVIEW_BORDER,
  },

  reviewModalTitle: {
    color: COLORS.TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  reviewModalSubtitle: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },

  reviewModalScroll: {
    flex: 1,
    minHeight: 0,
  },

  reviewModalContent: {
    padding: 12,
    paddingBottom: 18,
    gap: 12,
  },

  reviewQuestionCard: {
    backgroundColor: COLORS.EXAM_HALL_REVIEW_QUESTION,
    borderWidth: 1,
    borderColor: COLORS.EXAM_HALL_REVIEW_BORDER,
    borderRadius: 12,
    overflow: 'hidden',
  },

  reviewQuestionHeader: {
    backgroundColor: COLORS.EXAM_HALL_REVIEW_HEADER,
    padding: 12,
  },

  reviewQuestionTitle: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '900',
    lineHeight: 20,
  },

  reviewQuestionBody: {
    padding: 10,
    gap: 10,
  },

  reviewAnswerBox: {
    backgroundColor: COLORS.EXAM_HALL_REVIEW_ANSWER,
    borderWidth: 1,
    borderColor: COLORS.EXAM_HALL_REVIEW_ANSWER_BORDER,
    borderRadius: 10,
    padding: 11,
  },

  reviewCorrectBox: {
    backgroundColor: COLORS.EXAM_HALL_REVIEW_CORRECT,
    borderWidth: 1,
    borderColor: COLORS.EXAM_HALL_REVIEW_CORRECT_BORDER,
    borderRadius: 10,
    padding: 11,
  },

  reviewAnswerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },

  reviewAnswerLabel: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  reviewAnswerText: {
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },

  reviewScoreBadge: {
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },

  reviewScoreText: {
    color: COLORS.TEXT,
    fontSize: 10,
    fontWeight: '800',
  },

  reviewEmptyText: {
    color: COLORS.TEXT_LIGHT,
    textAlign: 'center',
    fontSize: 12,
    paddingVertical: 25,
  },

  reviewModalFooter: {
    flexShrink: 0,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',

    borderTopWidth: 1,
    borderTopColor: COLORS.EXAM_HALL_REVIEW_BORDER,

    backgroundColor: COLORS.EXAM_HALL_REVIEW_CARD,

    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  submittedBody: {
    minHeight: 230,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 28,
    paddingHorizontal: 14,
    gap: 14,
  },

  submittedTitle: {
    color: COLORS.MGMT_FORM_TEXT,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },

  submittedDescription: {
    color: COLORS.MGMT_MUTED,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
  },
});
