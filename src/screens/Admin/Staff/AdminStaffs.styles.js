// src/screens/Admin/Staff/AdminStaffs.styles.js

import { StyleSheet } from 'react-native';
import { COLORS as THEME_COLORS } from '../../../theme/colors';

export const COLORS = THEME_COLORS;
const {
  ADMISSION_BG: BG,
  CARD_DARK: CARD,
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
    color: MUTED,
    fontSize: 13,
    marginTop: 10,
  },

  content: {
    padding: 14,
    paddingBottom: 24,
  },

  topButtons: {
    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: BORDER,

    borderRadius: 14,

    padding: 9,

    marginBottom: 12,
  },

  topButtonRow: {
    flexDirection: 'row',
    gap: 8,
  },

  secondTopButtonRow: {
    marginTop: 8,
  },

  secondaryTopButton: {
    flex: 1,

    minHeight: 43,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 7,
  },

  secondaryTopButtonText: {
    color: COLORS.TEXT,

    fontSize: 10,
    fontWeight: '900',

    marginLeft: 5,

    textAlign: 'center',
  },

  primaryTopButton: {
    flex: 1,

    minHeight: 43,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 9,

    paddingHorizontal: 8,
  },

  primaryTopButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 11,
    fontWeight: '900',

    marginLeft: 5,
  },

  searchPanel: {
    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: BORDER,

    borderRadius: 14,

    padding: 9,

    marginBottom: 14,
  },

  searchBox: {
    minHeight: 48,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: CARD,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    paddingHorizontal: 10,
  },

  searchInput: {
    flex: 1,

    color: TEXT,
    fontSize: 13,

    paddingHorizontal: 8,
    paddingVertical: 9,
  },

  searchActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 8,
  },

  searchButton: {
    minWidth: 82,
    minHeight: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 14,
  },

  searchButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  clearButton: {
    minWidth: 70,
    minHeight: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    marginLeft: 8,

    paddingHorizontal: 14,
  },

  clearButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  listHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 10,
  },

  listHeadingTitle: {
    color: TEXT,

    fontSize: 17,
    fontWeight: '900',
  },

  listHeadingMeta: {
    color: MUTED,
    fontSize: 10,
  },

  staffCard: {
    backgroundColor: CARD,

    borderWidth: 1,
    borderColor: BORDER,

    borderRadius: 14,

    padding: 12,
  },

  staffTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 78,
    height: 78,

    alignItems: 'center',
    justifyContent: 'center',

    overflow: 'hidden',

    backgroundColor: COLORS.STAFF_AVATAR_BG,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 12,
  },

  photo: {
    width: '100%',
    height: '100%',
  },

  initials: {
    color: COLORS.AVATAR_TEXT,

    fontSize: 21,
    fontWeight: '900',
  },

  staffInfo: {
    flex: 1,
    minWidth: 0,

    marginLeft: 11,
  },

  staffName: {
    color: TEXT,

    fontSize: 15,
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

  detailsSection: {
    marginTop: 12,

    borderTopWidth: 1,
    borderTopColor: COLORS.STAFF_DETAIL_DIVIDER,

    paddingTop: 9,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    marginTop: 5,
  },

  detailLabel: {
    width: 92,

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

    marginTop: 11,
  },

  statusBadge: {
    minHeight: 25,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,

    borderRadius: 13,

    paddingHorizontal: 9,

    marginRight: 6,
  },

  statusBadgeText: {
    fontSize: 9,
    fontWeight: '900',
  },

  activeBadge: {
    backgroundColor: COLORS.STAFF_ACTIVE_BG,
    borderColor: COLORS.STAFF_ACTIVE_BORDER,
  },

  activeBadgeText: {
    color: COLORS.STAFF_ACTIVE_TEXT,
  },

  inactiveBadge: {
    backgroundColor: COLORS.STAFF_INACTIVE_BG,
    borderColor: COLORS.DANGER,
  },

  inactiveBadgeText: {
    color: COLORS.STAFF_INACTIVE_TEXT,
  },

  draftBadge: {
    backgroundColor: COLORS.STAFF_DRAFT_BG,
    borderColor: COLORS.STAFF_DRAFT_BORDER,
  },

  draftBadgeText: {
    color: COLORS.STAFF_DRAFT_TEXT,
  },

  staffActions: {
    marginTop: 12,
  },

  topActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  editButton: {
    minWidth: 64,
    minHeight: 39,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 13,
  },

  editButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  deleteButton: {
    minWidth: 70,
    minHeight: 39,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.DANGER,

    borderRadius: 9,

    paddingHorizontal: 13,

    marginLeft: 7,
  },

  deleteButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  bottomActionRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 8,
  },

  credentialsButton: {
    flex: 1,
    minHeight: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 8,
  },

  credentialsButtonText: {
    color: COLORS.TEXT,

    fontSize: 10,
    fontWeight: '900',

    textAlign: 'center',
  },

  credentialsSpacer: {
    flex: 1,
  },

  iconOnlyButton: {
    width: 42,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    marginLeft: 7,
  },

  separator: {
    height: 10,
  },

  emptyCard: {
    minHeight: 180,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: CARD,

    borderWidth: 1,
    borderColor: BORDER,

    borderRadius: 14,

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

    fontSize: 11,

    marginTop: 5,
  },

  loadMoreButton: {
    minHeight: 46,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 10,

    marginTop: 14,
  },

  loadMoreText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  controlPressed: {
    opacity: 0.72,
  },

  controlDisabled: {
    opacity: 0.45,
  },

  footerSpace: {
    height: 20,
  },
  createStaffBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.TEACHER_FORM_OVERLAY,

    paddingHorizontal: 10,
    paddingVertical: 16,
  },

  createStaffModal: {
    width: '100%',
    maxHeight: '94%',

    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 15,

    overflow: 'hidden',
  },

  createStaffContent: {
    padding: 14,
  },

  createStaffHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 5,
  },

  createStaffTitle: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 17,
    fontWeight: '900',
  },

  createStaffCloseButton: {
    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.DANGER,

    borderRadius: 10,
  },

  createStaffLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 12,
    fontWeight: '700',

    marginTop: 12,
    marginBottom: 6,
  },

  createStaffInput: {
    minHeight: 47,

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    color: COLORS.TEXT,
    fontSize: 13,

    paddingHorizontal: 11,
    paddingVertical: 9,
  },

  createStaffReadOnlyInput: {
    minHeight: 47,

    justifyContent: 'center',

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,
  },

  createStaffReadOnlyText: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 13,
  },

  createStaffTwoColumnRow: {
    flexDirection: 'row',

    gap: 9,
  },

  createStaffHalfField: {
    flex: 1,
    minWidth: 0,
  },

  documentsTitle: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 14,
    fontWeight: '900',

    marginTop: 18,
  },

  documentsHelp: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 10,
    lineHeight: 15,

    marginTop: 5,
    marginBottom: 5,
  },

  documentsLoader: {
    flexDirection: 'row',
    alignItems: 'center',

    minHeight: 50,
  },

  documentsLoaderText: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 11,

    marginLeft: 8,
  },

  documentField: {
    marginTop: 10,
  },

  documentLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 11,
    fontWeight: '700',

    marginBottom: 5,
  },

  documentPickerButton: {
    minHeight: 43,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_BORDER,

    borderRadius: 8,

    paddingHorizontal: 10,
  },

  documentPickerText: {
    flex: 1,

    color: COLORS.TEXT,

    fontSize: 11,

    marginLeft: 7,
  },

  createStaffActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 18,
  },

  createStaffCancelButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 13,
  },

  createStaffCancelText: {
    color: COLORS.TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  saveDraftButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 13,

    marginLeft: 7,
  },

  saveDraftText: {
    color: COLORS.TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  createStaffButton: {
    minWidth: 72,
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 9,

    paddingHorizontal: 14,

    marginLeft: 7,
  },

  createStaffButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },
  editDocumentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  editDocumentPicker: {
    flex: 1,
  },

  currentDocumentText: {
    flex: 1,

    color: COLORS.DOCUMENT_LINK,

    fontSize: 10,
    lineHeight: 14,

    marginLeft: 8,
  },
  staffCredentialsBackdrop: {
    flex: 1,

    justifyContent: 'center',

    backgroundColor: COLORS.OVERLAY,

    paddingHorizontal: 12,
    paddingVertical: 18,
  },

  staffCredentialsModal: {
    width: '100%',
    maxHeight: '90%',

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,

    borderRadius: 14,

    padding: 14,
  },

  staffCredentialsHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    marginBottom: 12,
  },

  staffCredentialsTitle: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 16,
    fontWeight: '900',
  },

  staffCredentialsSubtitle: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 11,
    lineHeight: 16,

    marginTop: 4,
    marginRight: 8,
  },

  staffCredentialsClose: {
    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.DANGER,

    borderRadius: 10,
  },

  staffCredentialsLoader: {
    minHeight: 180,

    alignItems: 'center',
    justifyContent: 'center',
  },

  staffCredentialsLoadingText: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 12,

    marginTop: 9,
  },

  staffCredentialsRows: {
    maxHeight: 480,
  },

  staffCredentialCard: {
    backgroundColor: COLORS.ADMISSION_SURFACE,

    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,

    borderRadius: 11,

    padding: 12,

    marginBottom: 9,
  },

  staffCredentialIdentity: {
    marginBottom: 10,
  },

  staffCredentialName: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 14,
    fontWeight: '900',
  },

  staffCredentialEmail: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 11,

    marginTop: 4,
  },

  staffCredentialExisting: {
    color: COLORS.DOCUMENT_LINK,

    fontSize: 10,

    marginTop: 5,
  },

  staffCredentialLabel: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 11,
    fontWeight: '700',

    marginTop: 7,
    marginBottom: 5,
  },

  staffCredentialInput: {
    minHeight: 43,

    backgroundColor: COLORS.STAFF_CREDENTIAL_INPUT,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 8,

    color: COLORS.TEXT,
    fontSize: 13,

    paddingHorizontal: 10,
    paddingVertical: 8,
  },

  staffCredentialsFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',

    marginTop: 10,
  },

  staffCredentialsCancelButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 16,
  },

  staffCredentialsCancelText: {
    color: COLORS.TEXT,

    fontSize: 12,
    fontWeight: '900',
  },

  staffCredentialsSaveButton: {
    minHeight: 42,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.PROFILE_ACTION,

    borderRadius: 9,

    paddingHorizontal: 16,

    marginLeft: 8,
  },

  staffCredentialsSaveText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 12,
    fontWeight: '900',
  },
  credentialsMessageModal: {
    width: '100%',
    maxHeight: '85%',
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_BORDER,
    borderRadius: 14,
    padding: 14,
  },

  credentialsMessageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  credentialsMessageTitle: {
    flex: 1,
    color: COLORS.PROFILE_TEXT,
    fontSize: 15,
    fontWeight: '900',
    marginRight: 10,
  },

  credentialsMessageClose: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.DANGER,
    borderRadius: 10,
  },

  credentialsMessageLoader: {
    minHeight: 160,
    alignItems: 'center',
    justifyContent: 'center',
  },

  credentialsMessageBody: {
    maxHeight: 330,
    backgroundColor: COLORS.ADMISSION_SURFACE,
    padding: 12,
  },

  credentialsMessageText: {
    color: COLORS.MGMT_TEXT,
    fontSize: 13,
    lineHeight: 21,
  },

  credentialsMessageActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 14,
  },

  credentialsMessageButton: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 9,
    paddingHorizontal: 14,
    marginLeft: 8,
  },

  credentialsMessageButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 6,
  },

  identityModal: {
    width: '100%',
    maxHeight: '90%',
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_BORDER,
    borderRadius: 14,
    padding: 14,
  },

  identityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  identityTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  identitySearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  identitySearchBox: {
    flex: 1,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.ADMISSION_SURFACE,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_BORDER,
    borderRadius: 9,
    paddingHorizontal: 10,
  },

  identitySearchInput: {
    flex: 1,
    color: COLORS.TEXT,
    fontSize: 12,
    marginLeft: 7,
  },

  identityClearButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 9,
    paddingHorizontal: 13,
    marginLeft: 8,
  },

  identityClearText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  identitySelectAll: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 7,
  },

  identitySelectAllText: {
    color: COLORS.MGMT_TEXT,
    fontSize: 12,
    marginLeft: 7,
  },

  identitySelectedCount: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
    marginBottom: 10,
  },

  identityList: {
    maxHeight: 370,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_BORDER,
    borderRadius: 10,
  },

  identityRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.ADMISSION_BORDER,
    paddingHorizontal: 10,
  },

  identityRole: {
    width: 105,
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 12,
    marginLeft: 10,
  },

  identityName: {
    flex: 1,
    color: COLORS.PROFILE_TEXT,
    fontSize: 13,
    fontWeight: '700',
  },

  identityPagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  identityPageText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
  },

  identityPageButtons: {
    flexDirection: 'row',
  },

  identityPageButton: {
    minHeight: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginLeft: 7,
  },

  identityPageButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  identityDownloadButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    backgroundColor: COLORS.ADMISSION_SECONDARY_BUTTON,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 9,
    paddingHorizontal: 14,
    marginTop: 12,
  },

  identityDownloadText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 6,
  },
});
