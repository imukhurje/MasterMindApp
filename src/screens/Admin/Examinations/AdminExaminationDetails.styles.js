// src/screens/Admin/Examinations/AdminExaminationDetails.styles.js

import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';
export { COLORS };

const BG = COLORS.BG;
const CARD = COLORS.CARD_LIGHT;
const CARD_DARK = COLORS.CARD_DARK;
const TEXT = COLORS.TEXT;
const MUTED = COLORS.TEXT_LIGHT;
const BORDER = COLORS.BORDER_ACCENT;
const CHECKED = COLORS.MGMT_ACCENT;

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
    padding: 14,
  },

  centeredScreen: {
    flex: 1,
    backgroundColor: BG,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: MUTED,
    marginTop: 12,
  },

  headerCard: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: CARD,
    padding: 12,
    marginBottom: 10,
  },

  headerMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    paddingRight: 10,
  },

  examinationName: {
    color: TEXT,
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 23,
  },

  statusBadge: {
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderWidth: 1,
  },

  statusDraft: {
    backgroundColor: COLORS.EXAM_DRAFT_BG,
    borderColor: COLORS.EXAM_DETAIL_DRAFT_BORDER,
  },

  statusPublished: {
    backgroundColor: COLORS.EXAM_DETAIL_PUBLISHED_BG,
    borderColor: COLORS.EXAM_DETAIL_PUBLISHED_BORDER,
  },

  statusResultPublished: {
    backgroundColor: COLORS.EXAM_RESULT_BG,
    borderColor: COLORS.EXAM_DETAIL_RESULT_BORDER,
  },

  statusText: {
    color: TEXT,
    fontSize: 10,
    fontWeight: '800',
  },

  actionsButton: {
    minWidth: 100,
    minHeight: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD_DARK,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },

  actionsButtonText: {
    color: TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  infoCard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: COLORS.EXAM_DETAIL_INFO_BG,
    padding: 10,
    marginBottom: 10,
    gap: 8,
  },

  infoItem: {
    flexGrow: 1,
    minWidth: 94,
    borderRadius: 9,
    backgroundColor: CARD_DARK,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },

  infoLabel: {
    color: MUTED,
    fontSize: 9,
    marginBottom: 4,
  },

  infoValue: {
    color: TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  papersSection: {
    flex: 1,
    minHeight: 180,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: COLORS.EXAM_LIST_BG,
    overflow: 'hidden',
  },

  sectionHeader: {
    minHeight: 65,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },

  sectionTitleContent: {
    flex: 1,
    paddingRight: 8,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: MUTED,
    fontSize: 10,
    marginTop: 4,
  },

  sectionActions: {
    flexDirection: 'row',
    gap: 7,
  },

  collapseButton: {
    width: 42,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD_DARK,
    alignItems: 'center',
    justifyContent: 'center',
  },

  collapseButtonText: {
    color: TEXT,
    fontSize: 15,
    fontWeight: '900',
  },

  tableHeader: {
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    paddingHorizontal: 12,
  },

  tableNumber: {
    width: 38,
    color: TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  tablePaper: {
    flex: 1,
    color: TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  tableStatus: {
    width: 70,
    color: TEXT,
    fontSize: 11,
    fontWeight: '900',
    textAlign: 'right',
  },

  paperList: {
    flex: 1,
  },

  paperListContent: {
    padding: 10,
    paddingBottom: 18,
  },

  paperCard: {
    borderWidth: 1,
    borderColor: COLORS.EXAM_DETAIL_PAPER_BORDER,
    borderRadius: 14,
    backgroundColor: COLORS.EXAM_DETAIL_PAPER_BG,
    padding: 12,
    marginBottom: 10,
  },

  paperNumber: {
    width: 34,
    height: 34,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  paperNumberText: {
    color: TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  paperContent: {
    flex: 1,
  },

  paperName: {
    color: TEXT,
    fontSize: 13,
    fontWeight: '900',
    lineHeight: 18,
  },

  paperMetadata: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 9,
  },

  metadataItem: {
    flex: 1,
  },

  metadataLabel: {
    color: MUTED,
    fontSize: 9,
  },

  metadataValue: {
    color: TEXT,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 3,
  },

  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 50,
  },

  emptyStateTitle: {
    color: TEXT,
    fontSize: 15,
    fontWeight: '900',
  },

  emptyStateText: {
    color: MUTED,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 7,
  },

  collapsedContent: {
    paddingVertical: 30,
    alignItems: 'center',
  },

  collapsedText: {
    color: MUTED,
    fontSize: 12,
  },

  controlPressed: {
    opacity: 0.72,
  },

  controlDisabled: {
    opacity: 0.38,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.NOTIFY_OVERLAY,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },

  actionsModal: {
    width: '100%',
    maxWidth: 430,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    backgroundColor: CARD_DARK,
    padding: 14,
  },

  actionsModalTitle: {
    color: TEXT,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 12,
  },

  actionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 62,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 11,
    backgroundColor: CARD,
    padding: 10,
  },

  actionOptionIcon: {
    color: CHECKED,
    fontSize: 24,
    marginRight: 11,
  },

  actionOptionContent: {
    flex: 1,
  },

  actionOptionTitle: {
    color: TEXT,
    fontSize: 13,
    fontWeight: '800',
  },

  actionOptionDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 3,
  },

  modalCloseButton: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    backgroundColor: CARD,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  modalCloseText: {
    color: TEXT,
    fontWeight: '800',
  },

  statusBadgePressable: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  statusEditIcon: {
    color: TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  statusModal: {
    width: '100%',
    maxWidth: 430,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    backgroundColor: CARD_DARK,
    padding: 14,
  },

  statusModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  statusModalTitle: {
    color: TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  statusModalCloseButton: {
    width: 42,
    height: 42,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.PROFILE_ACTION,
  },

  statusModalCloseIcon: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 27,
    lineHeight: 29,
    fontWeight: '400',
  },

  statusFieldLabel: {
    color: MUTED,
    fontSize: 12,
    marginBottom: 9,
  },

  statusOptions: {
    gap: 7,
  },

  statusOption: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: COLORS.EXAM_DETAIL_OPTION_BG,
  },

  statusOptionSelected: {
    backgroundColor: COLORS.EXAM_OPTION_SELECTED_BG,
    borderColor: CHECKED,
  },

  statusRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: MUTED,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  statusRadioSelected: {
    borderColor: CHECKED,
  },

  statusRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: CHECKED,
  },

  statusOptionText: {
    color: MUTED,
    fontSize: 14,
  },

  statusOptionTextSelected: {
    color: TEXT,
    fontWeight: '800',
  },

  statusModalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 9,
    marginTop: 18,
  },

  statusCancelButton: {
    minWidth: 82,
    minHeight: 44,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 13,
    backgroundColor: CARD,
  },

  statusCancelButtonText: {
    color: TEXT,
    fontWeight: '800',
  },

  statusSaveButton: {
    minWidth: 82,
    minHeight: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 13,
    backgroundColor: COLORS.PROFILE_ACTION,
  },

  statusSaveButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontWeight: '900',
  },
  actionsButtonActive: {
    borderColor: CHECKED,
    backgroundColor: COLORS.EXAM_DETAILS_ACTION_ACTIVE,
  },

  actionsMenuOverlay: {
    flex: 1,
    backgroundColor: COLORS.EXAM_ACTIONS_OVERLAY,
  },

  actionsDropdown: {
    position: 'absolute',
    right: 14,
    width: 218,
    borderWidth: 1,
    borderColor: CHECKED,
    borderRadius: 15,
    backgroundColor: CARD_DARK,
    padding: 6,

    elevation: 12,

    shadowColor: COLORS.SHADOW,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },

  actionsDropdownItem: {
    minHeight: 42,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 5,
    backgroundColor: CARD,
  },

  actionsDropdownItemPressed: {
    backgroundColor: COLORS.EXAM_DETAILS_ACTION_PRESSED,
  },

  actionsDropdownItemText: {
    color: TEXT,
    fontSize: 14,
    fontWeight: '800',
  },

  actionsDropdownDeactivateItem: {
    marginBottom: 0,
    borderColor: COLORS.DANGER,
    backgroundColor: COLORS.DANGER,
  },

  actionsDropdownDeactivatePressed: {
    backgroundColor: COLORS.DANGER_PRESSED,
  },

  actionsDropdownDeactivateText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  evaluationIconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    borderWidth: 1,
  },

  evaluationIconBoxSuccess: {
    backgroundColor: COLORS.EXAM_PUBLISHED_BG,
    borderColor: COLORS.EXAM_EVALUATION_SUCCESS_BORDER,
  },

  evaluationIconBoxPending: {
    backgroundColor: COLORS.DANGER_BG,
    borderColor: COLORS.EXAM_EVALUATION_ERROR_BORDER,
  },

  evaluationIcon: {
    fontSize: 17,
    lineHeight: 19,
    fontWeight: '900',
  },

  evaluationIconSuccess: {
    color: COLORS.CTA,
  },

  evaluationIconPending: {
    color: COLORS.DANGER,
  },
  paperTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  paperInfoRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 13,
  },

  paperInfoItem: {
    flex: 1,
    borderRadius: 9,
    backgroundColor: COLORS.EXAM_STUDENT_BG,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },

  scheduleBlock: {
    marginTop: 12,
    borderRadius: 10,
    backgroundColor: COLORS.NOTIFY_FILTER_BG,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },

  scheduleContent: {
    marginTop: 7,
    paddingLeft: 2,
  },

  scheduleDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  scheduleDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.EDITOR_BLUE,
    marginRight: 8,
  },

  scheduleDotEnd: {
    backgroundColor: COLORS.EXAM_SCHEDULE_END,
  },

  scheduleConnector: {
    width: 1,
    height: 10,
    backgroundColor: COLORS.EXAM_SCHEDULE_CONNECTOR,
    marginLeft: 3.5,
  },

  scheduleDateText: {
    flex: 1,
    color: TEXT,
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 15,
  },

  scheduleEmpty: {
    color: MUTED,
    fontSize: 10,
    fontStyle: 'italic',
    marginTop: 5,
  },

  paperBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  evaluationBadge: {
    minHeight: 28,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 9,
    gap: 5,
  },

  evaluationBadgeSuccess: {
    borderColor: COLORS.EXAM_EVALUATION_BADGE_BORDER,
    backgroundColor: COLORS.EXAM_EVALUATION_BADGE_BG,
  },

  evaluationBadgePending: {
    borderColor: COLORS.EXAM_EVALUATION_PENDING_BORDER,
    backgroundColor: COLORS.ACCOUNTS_UNBALANCED_BG,
  },

  evaluationBadgeIcon: {
    fontSize: 13,
    fontWeight: '900',
  },

  evaluationBadgeIconSuccess: {
    color: COLORS.CTA,
  },

  evaluationBadgeIconPending: {
    color: COLORS.WARNING,
  },

  evaluationBadgeText: {
    fontSize: 9,
    fontWeight: '900',
  },

  evaluationBadgeTextSuccess: {
    color: COLORS.EXAM_EVALUATED_TEXT,
  },

  evaluationBadgeTextPending: {
    color: COLORS.WARNING_TEXT,
  },
});
