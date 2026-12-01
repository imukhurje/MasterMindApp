import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';
export { COLORS };

const BG = COLORS.BG;
const CARD = COLORS.CARD_LIGHT;
const CARD_DARK = COLORS.CARD_DARK;
const TEXT = COLORS.PROFILE_TEXT;
const MUTED = COLORS.TEXT_LIGHT;
const BORDER = COLORS.BORDER_ACCENT;
const PRIMARY = COLORS.PROFILE_ACTION;
const DANGER = COLORS.DANGER;

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
    paddingHorizontal: 10,
    paddingTop: 10,
  },

  centeredScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BG,
  },

  loadingText: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 10,
  },

  // =========================
  // Header
  // =========================

  headerCard: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: COLORS.HOMEWORK_PREVIEW_BG,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },

  headerTextSection: {
    flex: 1,
    minWidth: 0,
    paddingRight: 10,
  },

  pageTitle: {
    color: TEXT,
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '900',
  },

  pageSubtitle: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  countBadge: {
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    backgroundColor: CARD_DARK,
    paddingHorizontal: 10,
  },

  countBadgeText: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '800',
  },

  addTeacherButton: {
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: PRIMARY,
    paddingHorizontal: 13,
  },

  addTeacherButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
  },

  // =========================
  // Search
  // =========================

  searchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: COLORS.EXAM_ACTION_CELL_BG,
    padding: 10,
    marginBottom: 10,
  },

  searchInput: {
    flex: 1,
    minHeight: 46,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
    backgroundColor: CARD_DARK,
    color: TEXT,
    fontSize: 13,
    lineHeight: 18,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },

  searchButton: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_SELECTED,
    borderRadius: 9,
    backgroundColor: CARD,
    paddingHorizontal: 13,
  },

  searchButtonText: {
    color: TEXT,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
  },

  clearButton: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
    backgroundColor: CARD_DARK,
    paddingHorizontal: 12,
  },

  clearButtonText: {
    color: TEXT,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '800',
  },

  // =========================
  // List
  // =========================

  listContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: COLORS.TEACHER_LIST_BG,
    overflow: 'hidden',
  },

  listContent: {
    padding: 10,
  },

  columnWrapper: {
    gap: 10,
  },

  // =========================
  // Teacher Card
  // =========================

  teacherCard: {
    flex: 1,
    minWidth: 0,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: CARD_DARK,
    overflow: 'hidden',
    marginBottom: 11,
  },

  teacherDetails: {
    flex: 1,
    padding: 13,
  },

  teacherProfileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  teacherAvatarSection: {
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: COLORS.TEACHER_AVATAR_BG,
    overflow: 'hidden',
  },

  teacherPhoto: {
    width: '100%',
    height: '100%',
    borderRadius: 11,
  },

  teacherInitials: {
    color: COLORS.TEACHER_AVATAR_TEXT,
    fontSize: 26,
    lineHeight: 31,
    fontWeight: '900',
  },

  teacherIdentity: {
    flex: 1,
    minWidth: 0,
  },

  teacherName: {
    color: TEXT,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '900',
  },

  teacherEmail: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },

  designationBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.TEACHER_DESIGNATION_BORDER,
    borderRadius: 8,
    backgroundColor: COLORS.TEACHER_DESIGNATION_BG,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 7,
  },

  designationBadgeText: {
    color: COLORS.TEXT_ACCENT,
    fontSize: 10,
    lineHeight: 14,
    fontWeight: '800',
  },

  // =========================
  // Teacher Information
  // =========================

  infoSection: {
    marginTop: 12,
    gap: 7,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  infoLabel: {
    width: 82,
    flexShrink: 0,
    color: COLORS.FORUM_MESSAGE_META,
    fontSize: 11,
    lineHeight: 17,
    fontWeight: '800',
  },

  infoValue: {
    flex: 1,
    color: COLORS.CLASSROOM_FIELD_LABEL,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },

  moreText: {
    color: COLORS.BORDER_SELECTED,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '900',
  },

  bioText: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
  },

  // =========================
  // Actions
  // =========================

  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 7,
    marginTop: 14,
  },

  credentialsButton: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_SELECTED,
    borderRadius: 9,
    backgroundColor: COLORS.TEACHER_ACTION_BG,
    paddingHorizontal: 12,
  },

  credentialsButtonText: {
    color: COLORS.CLASSROOM_FIELD_LABEL,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '800',
  },

  securityButton: {
    width: 44,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_SELECTED,
    borderRadius: 9,
    backgroundColor: COLORS.TEACHER_ACTION_BG,
  },

  editButton: {
    minWidth: 72,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_SELECTED,
    borderRadius: 9,
    backgroundColor: COLORS.TEACHER_ACTION_BG,
    paddingHorizontal: 13,
  },

  editButtonText: {
    color: TEXT,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
  },

  deleteButton: {
    minWidth: 78,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: DANGER,
    paddingHorizontal: 13,
  },

  deleteButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
  },

  // =========================
  // Empty State
  // =========================

  emptyListContent: {
    flexGrow: 1,
  },

  emptyState: {
    flex: 1,
    minHeight: 220,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  emptyStateTitle: {
    color: TEXT,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '900',
  },

  emptyStateText: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 6,
  },

  // =========================
  // Pagination
  // =========================

  loadMoreButton: {
    alignSelf: 'center',
    minWidth: 120,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: PRIMARY,
    paddingHorizontal: 16,
    marginTop: 4,
    marginBottom: 10,
  },

  loadMoreButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    lineHeight: 16,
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

  topActionsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    padding: 10,
    backgroundColor: COLORS.PAYROLL_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 14,
  },

  topRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  identityCardsButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
    backgroundColor: COLORS.PROFILE_ACTION,
    borderRadius: 9,
  },

  identityCardsButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  teacherCountBadge: {
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    backgroundColor: COLORS.PAYROLL_STAT_CARD,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 20,
  },

  teacherCountText: {
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 10,
    fontWeight: '700',
  },

  addTeacherButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 10,
    backgroundColor: COLORS.PROFILE_ACTION,
    borderRadius: 9,
  },

  addTeacherButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  pressed: {
    opacity: 0.78,
  },

  credentialsModalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.TEACHER_CREDENTIALS_OVERLAY,
    padding: 12,
  },

  credentialsModalCard: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 15,
    backgroundColor: COLORS.CLASSROOM_MODAL_BG,
    padding: 15,
  },

  credentialsModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingBottom: 12,
  },

  credentialsModalTitle: {
    flex: 1,
    color: COLORS.CLASSROOM_FIELD_LABEL,
    fontSize: 15,
    fontWeight: '900',
  },

  credentialsCloseButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: COLORS.TEACHER_CLOSE_BG,
  },

  credentialsMessageContainer: {
    minHeight: 200,
    maxHeight: 300,
    backgroundColor: COLORS.TEACHER_MESSAGE_BG,
    padding: 10,
  },

  credentialsMessageText: {
    color: COLORS.CLASSROOM_FIELD_LABEL,
    fontSize: 13,
    lineHeight: 23,
  },

  credentialsModalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
    marginTop: 18,
  },

  credentialsCopyButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.PAYROLL_CARD,
    paddingHorizontal: 13,
  },

  credentialsSendButton: {
    minHeight: 40,
    minWidth: 105,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.PAYROLL_CARD_BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.PAYROLL_CARD,
    paddingHorizontal: 13,
  },

  credentialsFooterButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  securityModalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.TEACHER_SECURITY_OVERLAY,
    paddingHorizontal: 12,
    paddingVertical: 20,
  },

  securityModalCard: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    backgroundColor: COLORS.CLASSROOM_MODAL_BG,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 15,
    padding: 14,
  },

  securityModalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 15,
  },

  securityModalHeaderText: {
    flex: 1,
  },

  securityModalTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 23,
  },

  securityModalSubtitle: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 3,
  },

  securityModalClose: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.TEACHER_CLOSE_BG,
    borderRadius: 10,
  },

  securityLoadingContainer: {
    minHeight: 160,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  securityLoadingText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
  },

  securityTableHeader: {
    flexDirection: 'row',
    backgroundColor: COLORS.TEACHER_TABLE_HEADER,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    paddingHorizontal: 10,
    paddingVertical: 12,
  },

  securityTableHeading: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 11,
    fontWeight: '900',
    textAlign: 'center',
  },

  securityTableBody: {
    backgroundColor: COLORS.TEACHER_MESSAGE_BG,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: COLORS.BORDER_ACCENT,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    padding: 10,
    gap: 12,
  },

  securityTeacherInfo: {
    gap: 3,
  },

  securityTeacherName: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 13,
    fontWeight: '800',
  },

  securityTeacherEmail: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
  },

  securityExistingText: {
    color: COLORS.WARNING_TEXT,
    fontSize: 11,
    marginTop: 3,
  },

  securityNewText: {
    color: COLORS.SUCCESS_TEXT,
    fontSize: 11,
    marginTop: 3,
  },

  securityInputSection: {
    gap: 5,
  },

  securityInputLabel: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
    fontWeight: '700',
  },

  securityInput: {
    minHeight: 42,
    backgroundColor: COLORS.CARD_DARK,
    color: COLORS.TEXT,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 8,
    paddingHorizontal: 11,
    fontSize: 13,
  },

  securityPasswordBox: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 8,
  },

  securityPasswordInput: {
    flex: 1,
    color: COLORS.TEXT,
    fontSize: 13,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },

  securityEyeButton: {
    width: 40,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  securityModalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
    marginTop: 17,
  },

  securityCancelButton: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
    backgroundColor: COLORS.PAYROLL_CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
  },

  securityCancelText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  securitySaveButton: {
    minHeight: 40,
    minWidth: 130,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 13,
    backgroundColor: COLORS.PROFILE_ACTION,
    borderRadius: 9,
  },

  securitySaveText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  teacherBulkActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  teacherBulkButton: {
    flexGrow: 1,
    minHeight: 44,
    paddingHorizontal: 10,
    backgroundColor: COLORS.CARD_LIGHT,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  teacherBulkButtonText: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 12,
    fontWeight: '700',
  },

  bulkModalOverlay: {
    flex: 1,
    backgroundColor: COLORS.TEACHER_BULK_OVERLAY,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 20,
  },

  bulkModalCard: {
    width: '100%',
    maxHeight: '92%',
    backgroundColor: COLORS.TEACHER_BULK_CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 15,
    overflow: 'hidden',
  },

  bulkModalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 14,
    backgroundColor: COLORS.ACCOUNTS_SIMPLE_PANEL,
  },

  bulkModalTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 15,
    fontWeight: '800',
  },

  bulkModalSubtitle: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 5,
  },

  bulkCloseButton: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    backgroundColor: COLORS.CARD_LIGHT,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bulkLoading: {
    minHeight: 160,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  bulkModalScroll: {
    flexShrink: 1,
  },

  bulkModalContent: {
    padding: 12,
    paddingBottom: 20,
    gap: 12,
  },

  bulkTeacherCard: {
    backgroundColor: COLORS.CARD_LIGHT,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },

  bulkTeacherName: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 14,
    fontWeight: '800',
  },

  bulkTeacherEmail: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
  },

  bulkExistingText: {
    color: COLORS.WARNING_TEXT,
    fontSize: 11,
  },

  bulkNewText: {
    color: COLORS.SUCCESS_TEXT,
    fontSize: 11,
  },

  bulkInputLabel: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },

  bulkInput: {
    minHeight: 44,
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
    paddingHorizontal: 11,
    color: COLORS.TEXT,
    fontSize: 13,
  },

  bulkPasswordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
    backgroundColor: COLORS.CARD_DARK,
  },

  bulkPasswordInput: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: 11,
    color: COLORS.TEXT,
    fontSize: 13,
  },

  bulkEyeButton: {
    width: 42,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bulkModalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 9,
    padding: 12,
    backgroundColor: COLORS.ACCOUNTS_SIMPLE_PANEL,
    borderTopWidth: 1,
    borderTopColor: COLORS.BORDER,
  },

  bulkCancelButton: {
    minHeight: 42,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
    backgroundColor: COLORS.CARD_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bulkSaveButton: {
    minHeight: 42,
    paddingHorizontal: 15,
    borderRadius: 9,
    backgroundColor: COLORS.PROFILE_ACTION,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bulkButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  teacherNameRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },

  draftBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: COLORS.TEACHER_DRAFT_BORDER,
    borderRadius: 20,
    backgroundColor: COLORS.TEACHER_DRAFT_BG,
  },

  draftBadgeText: {
    color: COLORS.TEACHER_DRAFT_TEXT,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
});
