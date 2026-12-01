import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';

export { COLORS };

const {
  ADMISSION_BG: BG,
  ADMISSION_SURFACE: CARD,
  CARD_DARK,
  PROFILE_TEXT: TEXT,
  TEXT_LIGHT: MUTED,
  BORDER_ACCENT: BORDER,
} = COLORS;

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },

  centeredScreen: {
    flex: 1,
    backgroundColor: BG,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    marginTop: 10,
    color: MUTED,
    fontSize: 13,
  },

  listContent: {
    padding: 14,
    paddingBottom: 24,
  },

  summaryCard: {
    minHeight: 76,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: CARD,

    borderWidth: 1,
    borderColor: BORDER,

    borderRadius: 15,

    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  totalBadge: {
    minWidth: 62,
    minHeight: 54,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: CARD_DARK,

    borderWidth: 1,
    borderColor: BORDER,

    borderRadius: 12,

    paddingHorizontal: 10,
  },

  totalValue: {
    color: COLORS.TEXT,
    fontSize: 18,
    fontWeight: '900',
  },

  totalLabel: {
    color: MUTED,
    fontSize: 9,
    fontWeight: '800',
    marginTop: 2,
  },

  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 12,
  },

  searchBox: {
    flex: 1,
    minHeight: 50,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: CARD,

    borderWidth: 1,
    borderColor: BORDER,

    borderRadius: 12,

    paddingHorizontal: 12,
  },

  searchInput: {
    flex: 1,

    color: TEXT,
    fontSize: 14,

    paddingHorizontal: 10,
    paddingVertical: 10,
  },

  searchButton: {
    width: 50,
    height: 50,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 12,

    marginLeft: 8,
  },

  listHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginTop: 18,
    marginBottom: 10,
  },

  listHeadingTitle: {
    color: TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  listHeadingMeta: {
    color: MUTED,
    fontSize: 11,
  },

  studentCard: {
    backgroundColor: CARD_DARK,

    borderWidth: 1,
    borderColor: BORDER,

    borderRadius: 15,

    padding: 13,
  },

  studentTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 78,
    height: 78,

    alignItems: 'center',
    justifyContent: 'center',

    overflow: 'hidden',

    backgroundColor: COLORS.STUDENT_AVATAR_BG,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 13,
  },

  photo: {
    width: '100%',
    height: '100%',
  },

  initials: {
    color: COLORS.AVATAR_TEXT,
    fontSize: 22,
    fontWeight: '900',
  },

  studentInfo: {
    flex: 1,
    minWidth: 0,

    marginLeft: 12,
  },

  studentName: {
    color: TEXT,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '900',
  },

  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 6,
  },

  contactText: {
    flex: 1,

    color: MUTED,
    fontSize: 11,

    marginLeft: 6,
  },

  rollBox: {
    minWidth: 48,

    alignItems: 'center',

    marginLeft: 8,
  },

  rollLabel: {
    color: MUTED,
    fontSize: 9,
    fontWeight: '700',
  },

  rollValue: {
    color: COLORS.TEXT,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 3,
  },

  detailsSection: {
    marginTop: 13,

    borderTopWidth: 1,
    borderTopColor: COLORS.STUDENT_DETAIL_DIVIDER,

    paddingTop: 10,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    marginTop: 5,
  },

  detailLabel: {
    width: 105,

    color: MUTED,
    fontSize: 11,
    fontWeight: '700',
  },

  detailValue: {
    flex: 1,

    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '700',
  },

  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    marginTop: 12,
  },

  statusBadge: {
    minHeight: 26,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,

    borderRadius: 13,

    paddingHorizontal: 9,

    marginRight: 7,
    marginBottom: 4,
  },

  statusBadgeText: {
    fontSize: 10,
    fontWeight: '900',
  },

  activeBadge: {
    backgroundColor: COLORS.STUDENT_ACTIVE_BG,
    borderColor: COLORS.ADMISSION_PASSED_BORDER,
  },

  activeBadgeText: {
    color: COLORS.ADMISSION_LIST_PASSED_TEXT,
  },

  inactiveBadge: {
    backgroundColor: COLORS.ADMISSION_REJECTED_BG,
    borderColor: COLORS.DANGER,
  },

  inactiveBadgeText: {
    color: COLORS.DANGER_LIGHT,
  },

  draftBadge: {
    backgroundColor: COLORS.STUDENT_DRAFT_BG,
    borderColor: COLORS.STUDENT_DRAFT_BORDER,
  },

  draftBadgeText: {
    color: COLORS.STUDENT_DRAFT_TEXT,
  },

  loginBadge: {
    backgroundColor: COLORS.STUDENT_LOGIN_BG,
    borderColor: COLORS.BORDER_SELECTED,
  },

  loginBadgeText: {
    color: COLORS.DOCUMENT_LINK,
  },

  separator: {
    height: 10,
  },

  emptyCard: {
    alignItems: 'center',
    justifyContent: 'center',

    minHeight: 180,

    backgroundColor: CARD_DARK,

    borderWidth: 1,
    borderColor: BORDER,

    borderRadius: 15,

    padding: 20,
  },

  emptyTitle: {
    color: TEXT,
    fontSize: 15,
    fontWeight: '900',

    marginTop: 10,
  },

  emptyText: {
    color: MUTED,
    fontSize: 12,
    marginTop: 6,
  },

  loadMoreButton: {
    minHeight: 48,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 11,

    marginTop: 14,
  },

  loadMoreText: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  footerSpace: {
    height: 18,
  },

  controlPressed: {
    opacity: 0.72,
  },

  controlDisabled: {
    opacity: 0.5,
  },

  filtersRow: {
    marginTop: 12,
  },

  filterField: {
    marginBottom: 10,
  },

  filterLabel: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    fontWeight: '800',

    marginBottom: 6,
  },

  dropdown: {
    minHeight: 50,

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 12,

    paddingHorizontal: 12,
  },

  dropdownContainer: {
    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    overflow: 'hidden',
  },

  dropdownSelectedText: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 14,
    fontWeight: '700',
  },

  dropdownPlaceholder: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 14,
  },

  dropdownItemText: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 14,
  },

  summaryActionRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',

    marginRight: 10,
  },

  primaryHeaderButton: {
    flex: 1,
    minHeight: 42,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 10,

    paddingHorizontal: 8,

    marginRight: 7,
  },

  primaryHeaderButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',

    marginLeft: 5,
  },

  secondaryHeaderButton: {
    flex: 1.15,
    minHeight: 42,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 7,
  },

  secondaryHeaderButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '900',

    marginLeft: 5,
  },

  studentActions: {
    marginTop: 14,
  },

  topActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  bottomActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 10,
  },

  editButton: {
    minHeight: 38,
    minWidth: 72,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 12,

    paddingHorizontal: 16,
    marginLeft: 8,
  },

  editButtonText: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  deleteButton: {
    minHeight: 38,
    minWidth: 78,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.STUDENT_DELETE_BG,

    borderWidth: 1,
    borderColor: COLORS.STUDENT_DELETE_BORDER,

    borderRadius: 12,

    paddingHorizontal: 16,
    marginLeft: 8,
  },

  deleteButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  credentialsButton: {
    flex: 1,
    minHeight: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.STUDENT_SECONDARY_BG,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 12,

    paddingHorizontal: 14,
  },

  credentialsButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
    textAlign: 'center',
  },

  iconOnlyButton: {
    width: 46,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.STUDENT_SECONDARY_BG,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 12,

    marginLeft: 10,
  },

  correctionBox: {
    marginTop: 10,

    backgroundColor: COLORS.STUDENT_CORRECTION_BG,

    borderWidth: 1,
    borderColor: COLORS.STUDENT_CORRECTION_BORDER,

    borderRadius: 9,

    paddingHorizontal: 10,
    paddingVertical: 8,
  },

  correctionText: {
    color: COLORS.STUDENT_CORRECTION_TEXT,
    fontSize: 11,
    lineHeight: 16,
  },

  correctionTitle: {
    color: COLORS.TEXT,
    fontWeight: '900',
  },

  credentialsModalBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.REORDER_OVERLAY,

    paddingHorizontal: 14,
  },

  credentialsModal: {
    width: '100%',
    maxHeight: '86%',

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_BORDER,

    borderRadius: 16,

    padding: 14,

    position: 'relative',
  },

  credentialsRowsScroll: {
    maxHeight: 470,
    marginTop: 10,
  },

  credentialsRowsContent: {
    paddingBottom: 4,
  },

  credentialsModalTitle: {
    color: COLORS.TEXT,

    fontSize: 17,
    fontWeight: '900',

    paddingRight: 48,
  },

  credentialsModalSubtitle: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 11,
    lineHeight: 16,

    marginTop: 6,

    paddingRight: 48,
  },

  credentialsCloseIcon: {
    position: 'absolute',

    top: 12,
    right: 12,

    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.STUDENT_DELETE_BG,

    borderRadius: 10,

    zIndex: 10,
    elevation: 10,
  },

  credentialsLoader: {
    minHeight: 180,

    alignItems: 'center',
    justifyContent: 'center',
  },

  credentialsLoadingText: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 12,

    marginTop: 10,
  },

  credentialStudentCard: {
    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 13,

    padding: 12,

    marginTop: 14,
  },

  credentialStudentInfo: {
    marginBottom: 13,
  },

  credentialStudentName: {
    color: COLORS.TEXT,

    fontSize: 15,
    fontWeight: '900',
  },

  credentialStudentMeta: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 12,

    marginTop: 4,
  },

  credentialExistingText: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 11,

    marginTop: 5,
  },

  credentialNewText: {
    color: COLORS.SUCCESS_TEXT,

    fontSize: 11,

    marginTop: 5,
  },

  credentialField: {
    marginBottom: 12,
  },

  credentialLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 11,
    fontWeight: '800',

    marginBottom: 6,
  },

  credentialInput: {
    minHeight: 46,

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    color: COLORS.TEXT,

    fontSize: 13,

    paddingHorizontal: 12,
  },

  credentialPostSaveActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 2,
  },

  credentialActionButton: {
    width: 46,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    marginLeft: 8,
  },

  credentialsSuccessBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    backgroundColor: COLORS.STUDENT_CREDENTIAL_SUCCESS_BG,

    borderWidth: 1,
    borderColor: COLORS.STUDENT_CREDENTIAL_SUCCESS_BORDER,

    borderRadius: 10,

    padding: 10,

    marginTop: 12,
  },

  credentialsSuccessText: {
    flex: 1,

    color: COLORS.ADMISSION_LIST_PASSED_TEXT,

    fontSize: 11,
    lineHeight: 16,

    marginLeft: 7,
  },

  credentialsFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 14,
  },

  credentialsCancelButton: {
    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 18,

    marginRight: 8,
  },

  credentialsCancelText: {
    color: COLORS.TEXT,

    fontSize: 13,
    fontWeight: '900',
  },

  credentialsSaveButton: {
    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ACTION,

    borderRadius: 10,

    paddingHorizontal: 18,
  },

  credentialsSaveText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 13,
    fontWeight: '900',
  },

  credentialsMessageBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.REORDER_OVERLAY,

    paddingHorizontal: 14,
  },

  credentialsMessageModal: {
    width: '100%',
    maxHeight: '78%',

    position: 'relative',

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_BORDER,

    borderRadius: 16,

    padding: 14,
  },

  credentialsMessageTitle: {
    color: COLORS.TEXT,

    fontSize: 16,
    fontWeight: '900',

    paddingRight: 50,
    marginBottom: 12,
  },

  credentialsMessageClose: {
    position: 'absolute',

    top: 10,
    right: 10,

    width: 40,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.STUDENT_DELETE_BG,

    borderRadius: 10,

    zIndex: 10,
    elevation: 10,
  },

  credentialsMessageLoader: {
    minHeight: 200,

    alignItems: 'center',
    justifyContent: 'center',
  },

  credentialsMessageBody: {
    maxHeight: 360,

    backgroundColor: COLORS.STUDENT_MESSAGE_BG,

    borderRadius: 8,
  },

  credentialsMessageBodyContent: {
    padding: 12,
  },

  credentialsMessageText: {
    color: COLORS.MGMT_TEXT,

    fontSize: 13,
    lineHeight: 22,
  },

  credentialsMessageFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 14,
  },

  credentialsMessageButton: {
    minHeight: 42,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 14,

    marginLeft: 8,
  },

  credentialsMessageButtonText: {
    color: COLORS.TEXT,

    fontSize: 13,
    fontWeight: '900',

    marginLeft: 6,
  },
  studentNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  studentCheckButton: {
    width: 28,
    height: 28,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 7,

    marginRight: 5,
  },

  studentCheckButtonSelected: {
    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,
  },
  bulkActionBar: {
    minHeight: 54,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.ADMISSION_LIST_FILTER_BG,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_BORDER,

    borderRadius: 12,

    paddingHorizontal: 10,
    paddingVertical: 7,

    marginTop: 10,
  },

  bulkActionLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
    marginRight: 10,
  },

  bulkSelectButton: {
    minHeight: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 12,
  },

  bulkSelectButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  selectedCountText: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 11,
    fontWeight: '700',

    marginLeft: 10,

    textAlign: 'left',
  },

  generateCredentialsButton: {
    minHeight: 38,
    minWidth: 132,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 12,
  },

  generateCredentialsButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  studentNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  studentCheckButton: {
    width: 28,
    height: 28,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 7,

    marginRight: 5,
  },

  studentCheckButtonSelected: {
    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,
  },
  detailsAndSelectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },

  detailsLeft: {
    flex: 1,
    minWidth: 0,
  },

  studentCheckSideButton: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
    backgroundColor: COLORS.CARD_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },

  studentCheckSideButtonSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: COLORS.EXAM_OPTION_SELECTED_BG,
  },
  selectionOnlyRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 4,
  },

  subjectCombinationSection: {
    marginTop: 10,
    gap: 7,
  },

  subjectCombinationLabel: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 10,
    fontWeight: '700',
  },

  subjectCombinationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  subjectCombinationValue: {
    flexShrink: 1,
    maxWidth: '100%',
    minHeight: 38,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 20,
    backgroundColor: COLORS.CARD_LIGHT,
    paddingLeft: 12,
    paddingRight: 8,
  },

  subjectCombinationText: {
    color: COLORS.REORDER_TEXT,
    fontSize: 11,
  },

  subjectCombinationEditButton: {
    width: 40,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: COLORS.PROFILE_ACTION,
  },

  subjectCombinationEditText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 20,
    fontWeight: '800',
  },

  combinationModalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.OVERLAY,
    padding: 16,
  },

  combinationModalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },

  combinationModalCard: {
    width: '100%',
    maxHeight: '80%',
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 14,
    backgroundColor: COLORS.CARD_DARK,
    padding: 15,
  },

  combinationModalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },

  combinationModalTitle: {
    flex: 1,
    color: COLORS.PROFILE_TEXT,
    fontSize: 15,
    fontWeight: '900',
  },

  combinationCloseButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: COLORS.REORDER_CLOSE_BG,
  },

  combinationCloseText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 19,
    fontWeight: '800',
  },

  combinationClassText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    marginTop: 10,
  },

  combinationFieldLabel: {
    color: COLORS.REORDER_TEXT,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 8,
  },

  combinationOptionsList: {
    flexGrow: 0,
    maxHeight: 250,
  },

  combinationOption: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.CARD_LIGHT,
    paddingHorizontal: 11,
    paddingVertical: 10,
    marginBottom: 7,
    gap: 10,
  },

  combinationOptionSelected: {
    borderColor: COLORS.MGMT_ACCENT,
    backgroundColor: COLORS.STUDENT_COMBINATION_SELECTED,
  },

  combinationOptionText: {
    flex: 1,
    color: COLORS.PROFILE_TEXT,
    fontSize: 12,
  },

  combinationRadio: {
    color: COLORS.MGMT_ACCENT,
    fontSize: 20,
  },

  combinationEmptyText: {
    color: COLORS.MUTED,
    fontSize: 11,
    paddingVertical: 15,
  },

  combinationModalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 9,
    marginTop: 16,
  },

  combinationCancelButton: {
    minHeight: 42,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
    backgroundColor: COLORS.CARD_LIGHT,
  },

  combinationSaveButton: {
    minWidth: 75,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: COLORS.PROFILE_ACTION,
  },

  combinationSaveText: { color: COLORS.BUTTON_TEXT },
  combinationButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },
});
