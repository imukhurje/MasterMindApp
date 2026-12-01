import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';
export { COLORS };

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.FORUM_CHAT_BG,
  },

  centeredScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.FORUM_CHAT_BG,
  },

  loadingText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    marginTop: 10,
  },

  chatHeader: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.FORUM_PRIVATE_HEADER,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.FORUM_CHAT_BORDER,

    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  backButton: {
    width: 40,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 20,

    borderWidth: 1,
    borderColor: COLORS.FORUM_CHAT_BORDER,

    backgroundColor: COLORS.FORUM_PRIVATE_BACK,

    marginRight: 10,
  },

  privateAvatar: {
    width: 48,
    height: 48,

    borderRadius: 24,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.FORUM_PRIVATE_AVATAR,

    marginRight: 12,
  },

  privateAvatarText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  headerTextSection: {
    flex: 1,
    minWidth: 0,
  },

  headerTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '900',
  },

  headerSubtitle: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
    marginTop: 3,
  },

  messageContent: {
    flexGrow: 1,
    paddingHorizontal: 12,
    paddingVertical: 16,
  },

  emptyMessageContent: {
    flexGrow: 1,
  },

  messageRow: {
    width: '100%',
    alignItems: 'flex-start',
    marginBottom: 10,
  },

  messageRowMine: {
    alignItems: 'flex-end',
  },

  messageBubble: {
    width: '82%',
    maxWidth: 500,

    borderWidth: 1,
    borderColor: COLORS.FORUM_CHAT_BORDER,

    borderRadius: 13,
    borderTopLeftRadius: 5,

    backgroundColor: COLORS.FORUM_CHAT_CARD,

    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  messageBubbleMine: {
    backgroundColor: COLORS.FORUM_PRIVATE_SENT_BG,

    borderTopLeftRadius: 13,
    borderTopRightRadius: 5,
  },

  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 7,
  },

  messageSender: {
    flexShrink: 0,

    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 10,
    fontWeight: '900',

    marginRight: 10,
  },

  messageDate: {
    flex: 1,

    color: COLORS.TEXT_LIGHT,

    fontSize: 9,
    textAlign: 'right',
  },

  messageBody: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 14,
    lineHeight: 20,
  },

  messageAttachment: {
    marginTop: 10,

    borderRadius: 11,

    overflow: 'hidden',
  },

  messageAttachmentImage: {
    width: '100%',
    height: 220,

    borderRadius: 10,

    backgroundColor: COLORS.QUIZ_QUESTION_CARD,
  },

  fileAttachmentPreview: {
    width: '100%',
    height: 100,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 10,

    backgroundColor: COLORS.QUIZ_QUESTION_CARD,

    borderWidth: 1,
    borderColor: COLORS.FORUM_RECIPIENT_BORDER,
  },

  attachmentInfo: {
    marginTop: 7,
  },

  messageAttachmentName: {
    color: COLORS.TEXT,

    fontSize: 10,
    lineHeight: 14,

    fontWeight: '700',
  },

  messageAttachmentSize: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 9,

    marginTop: 2,
  },

  messageAttachmentText: {
    flex: 1,

    color: COLORS.MGMT_ACCENT,

    fontSize: 10,
    fontWeight: '700',

    marginLeft: 6,
  },

  emptyState: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',

    padding: 24,
  },

  emptyTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  emptyText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 5,
  },

  composer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.FORUM_CHAT_BORDER,

    backgroundColor: COLORS.FORUM_CHAT_BG,

    paddingHorizontal: 10,
    paddingTop: 10,
  },

  recipientPanel: {
    borderWidth: 1,
    borderColor: COLORS.NOTIFY_INPUT_BORDER,

    borderRadius: 13,

    backgroundColor: COLORS.FORUM_RECIPIENT_BG,

    padding: 10,

    marginBottom: 8,
  },

  recipientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 8,
  },

  recipientTitle: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 14,
    fontWeight: '900',
  },

  recipientCount: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 10,
    fontWeight: '700',
  },

  selectedRecipients: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    marginBottom: 7,
  },

  selectedRecipientChip: {
    flexDirection: 'row',
    alignItems: 'center',

    maxWidth: '48%',

    borderRadius: 999,

    backgroundColor: COLORS.NOTIFY_AUTO_EVENT_SELECTED,

    borderWidth: 1,
    borderColor: COLORS.ACTION,

    paddingLeft: 9,
    paddingRight: 5,
    paddingVertical: 5,

    marginRight: 6,
    marginBottom: 6,
  },

  selectedRecipientText: {
    flexShrink: 1,

    color: COLORS.ADMISSION_LIST_SCHEDULED_TEXT,

    fontSize: 9,
    fontWeight: '800',
  },

  selectedRecipientClose: {
    color: COLORS.TEXT,

    fontSize: 15,
    lineHeight: 16,

    marginLeft: 5,
  },

  searchBox: {
    minHeight: 44,

    flexDirection: 'row',
    alignItems: 'center',

    borderRadius: 10,

    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,

    backgroundColor: COLORS.CARD_DARK,

    paddingHorizontal: 11,
  },

  searchInput: {
    flex: 1,

    minHeight: 44,

    color: COLORS.PROFILE_TEXT,

    fontSize: 12,

    paddingHorizontal: 8,
    paddingVertical: 0,
  },

  recipientListContainer: {
    maxHeight: 190,

    borderWidth: 1,
    borderColor: COLORS.FORUM_RECIPIENT_BORDER,

    borderRadius: 10,

    backgroundColor: COLORS.QUIZ_QUESTION_CARD,

    marginTop: 6,

    overflow: 'hidden',
  },

  recipientList: {
    maxHeight: 190,
  },

  recipientRow: {
    minHeight: 58,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 10,
    paddingVertical: 8,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.FORUM_RECIPIENT_DIVIDER,
  },

  recipientRowSelected: {
    backgroundColor: COLORS.EXAM_OVERVIEW_METRIC_BG,
  },

  recipientSelection: {
    width: 24,
    alignItems: 'flex-start',
  },

  radioOuter: {
    width: 14,
    height: 14,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.MUTED,

    borderRadius: 7,
  },

  radioOuterSelected: {
    borderColor: COLORS.MGMT_ACCENT,
  },

  radioInner: {
    width: 7,
    height: 7,

    borderRadius: 4,

    backgroundColor: COLORS.MGMT_ACCENT,
  },

  recipientInfo: {
    flex: 1,
    minWidth: 0,
  },

  recipientName: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 12,
    fontWeight: '900',
  },

  recipientEmail: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 9,

    marginTop: 3,
  },

  recipientRole: {
    maxWidth: 90,

    color: COLORS.TEXT_SECONDARY,

    fontSize: 9,

    marginLeft: 8,
  },

  recipientHelp: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 9,

    marginTop: 6,
  },

  emptyRecipient: {
    padding: 15,
    alignItems: 'center',
  },

  emptyRecipientText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 10,
  },

  selectedMediaCard: {
    minHeight: 48,

    flexDirection: 'row',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,

    borderRadius: 10,

    backgroundColor: COLORS.FORUM_MEDIA_BG,

    paddingHorizontal: 10,
    paddingVertical: 7,

    marginBottom: 8,
  },

  selectedMediaInfo: {
    flex: 1,
    minWidth: 0,

    marginLeft: 8,
  },

  selectedMediaName: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 10,
    fontWeight: '800',
  },

  removeMediaButton: {
    width: 30,
    height: 30,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 8,

    backgroundColor: COLORS.DANGER,

    marginLeft: 8,
  },

  addButton: {
    width: 46,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.FORUM_CHAT_BORDER,

    borderRadius: 10,

    backgroundColor: COLORS.FORUM_PRIVATE_ADD,

    marginBottom: 8,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },

  messageInput: {
    flex: 1,

    minHeight: 44,
    maxHeight: 110,

    borderRadius: 22,

    backgroundColor: COLORS.FORUM_INPUT_BG,

    color: COLORS.PROFILE_TEXT,

    fontSize: 12,

    paddingHorizontal: 14,
    paddingTop: 11,
    paddingBottom: 11,
  },

  sendButton: {
    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 10,

    backgroundColor: COLORS.PROFILE_ACTION,

    paddingHorizontal: 14,

    marginLeft: 8,
  },

  sendButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  controlPressed: {
    opacity: 0.72,
  },

  controlDisabled: {
    opacity: 0.4,
  },
  replyPreview: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.BORDER_SELECTED,

    backgroundColor: COLORS.FORUM_PRIVATE_INFO,

    borderRadius: 7,

    paddingHorizontal: 9,
    paddingVertical: 7,

    marginBottom: 10,
  },

  replyPreviewSender: {
    color: COLORS.ADMISSION_LIST_SCHEDULED_TEXT,

    fontSize: 10,
    fontWeight: '900',

    marginBottom: 3,
  },

  replyPreviewBody: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 11,
    lineHeight: 16,
  },

  replyActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 12,
  },

  replyPrivateButton: {
    minHeight: 36,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ACTION,

    borderWidth: 1,
    borderColor: COLORS.BORDER_SELECTED,

    borderRadius: 10,

    paddingHorizontal: 13,
  },

  replyPrivateButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 10,
    fontWeight: '900',

    marginLeft: 5,
  },
});
