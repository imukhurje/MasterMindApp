// src/screens/Profile/MyProfile.styles.js

import { StyleSheet } from 'react-native';

import { COLORS } from '../../theme/colors';

export { COLORS };

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },

  screenContent: {
    padding: 12,
  },

  centeredScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.BG,
  },

  loadingText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    marginTop: 10,
  },

  profileHero: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 16,
    backgroundColor: COLORS.PROFILE_CARD,
    padding: 14,
    marginBottom: 12,
  },

  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.AVATAR_BG,
    borderWidth: 2,
    borderColor: COLORS.AVATAR_BORDER,
    overflow: 'hidden',
  },

  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 39,
  },

  avatarText: {
    color: COLORS.AVATAR_TEXT,
    fontSize: 25,
    fontWeight: '900',
  },

  heroInfo: {
    flex: 1,
    minWidth: 0,
    marginLeft: 13,
  },

  heroName: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 18,
    fontWeight: '900',
  },

  heroEmail: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
    marginTop: 4,
  },

  heroBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 9,
  },

  infoBadge: {
    borderWidth: 1,
    borderColor: COLORS.INFO_BADGE_BORDER,
    borderRadius: 12,
    backgroundColor: COLORS.INFO_BADGE_BG,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  infoBadgeText: {
    color: COLORS.INFO_BADGE_TEXT,
    fontSize: 9,
    fontWeight: '800',
  },

  statusBadge: {
    borderRadius: 12,
    backgroundColor: COLORS.SUCCESS_BG,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  statusBadgeText: {
    color: COLORS.SUCCESS_TEXT,
    fontSize: 9,
    fontWeight: '900',
    textTransform: 'capitalize',
  },

  sectionCard: {
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 16,
    backgroundColor: COLORS.CARD_DARK,
    padding: 14,
    marginBottom: 12,
  },

  sectionTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 16,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
    lineHeight: 15,
    marginTop: 4,
    marginBottom: 6,
  },

  field: {
    marginTop: 12,
  },

  fieldLabel: {
    color: COLORS.FIELD_LABEL,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
  },

  required: {
    color: COLORS.DANGER_TEXT,
  },

  input: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 10,
    backgroundColor: COLORS.PROFILE_CARD,
    color: COLORS.PROFILE_TEXT,
    fontSize: 12,
    paddingHorizontal: 12,
  },

  readOnlyInput: {
    opacity: 0.7,
  },

  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 12,
  },

  checkbox: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.CHECKBOX_BORDER,
    borderRadius: 5,
    marginRight: 8,
  },

  checkboxSelected: {
    borderColor: COLORS.CTA,
    backgroundColor: COLORS.CTA,
  },

  checkboxCheck: {
    color: COLORS.CHECKBOX_CHECK,
    fontSize: 12,
    fontWeight: '900',
  },

  checkboxLabel: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 11,
    fontWeight: '700',
  },

  photoPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 68,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 12,
    backgroundColor: COLORS.PROFILE_CARD,
    padding: 12,
    marginTop: 10,
  },

  photoPickerIcon: {
    fontSize: 25,
    color: COLORS.EMOJI,
  },

  photoPickerText: {
    flex: 1,
    marginLeft: 12,
  },

  photoPickerTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  photoPickerSubtitle: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 9,
    marginTop: 4,
  },

  documentPickerCard: {
    borderWidth: 1,
    borderColor: COLORS.DOCUMENT_BORDER,
    borderRadius: 11,
    backgroundColor: COLORS.PROFILE_CARD,
    padding: 11,
    marginTop: 10,
  },

  documentPickerTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  documentPickerText: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  documentPickerTitle: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 10,
    fontWeight: '800',
  },

  documentRequirement: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 8,
    marginTop: 3,
  },

  chooseFileButton: {
    minWidth: 72,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_SELECTED,
    borderRadius: 9,
    paddingHorizontal: 10,
  },

  chooseFileButtonText: {
    color: COLORS.DOCUMENT_LINK,
    fontSize: 9,
    fontWeight: '900',
  },

  selectedFileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.DOCUMENT_DIVIDER,
    marginTop: 9,
    paddingTop: 9,
  },

  selectedFileName: {
    flex: 1,
    color: COLORS.TEXT_LIGHT,
    fontSize: 9,
    paddingRight: 8,
  },

  removeFileText: {
    color: COLORS.DANGER_TEXT,
    fontSize: 9,
    fontWeight: '900',
  },

  fileNote: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 8,
    lineHeight: 13,
    marginTop: 10,
  },

  saveButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: COLORS.PROFILE_ACTION,
    marginTop: 2,
  },

  saveButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  controlPressed: {
    opacity: 0.72,
  },

  controlDisabled: {
    opacity: 0.45,
  },

  optionalLabel: {
    color: COLORS.TEXT_LIGHT,
    fontWeight: '500',
  },

  datePickerField: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 10,
    backgroundColor: COLORS.PROFILE_CARD,
    paddingHorizontal: 12,
  },

  datePickerText: {
    flex: 1,
    color: COLORS.PROFILE_TEXT,
    fontSize: 12,
  },

  datePickerPlaceholder: {
    color: COLORS.PLACEHOLDER,
  },

  calendarIcon: {
    fontSize: 17,
    marginLeft: 10,
    color: COLORS.EMOJI,
  },

  datePickerDoneButton: {
    alignSelf: 'flex-end',
    minWidth: 70,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: COLORS.PROFILE_ACTION,
    paddingHorizontal: 12,
    marginTop: 8,
  },

  datePickerDoneText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 10,
    fontWeight: '900',
  },

  documentTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },

  uploadedBadge: {
    borderRadius: 10,
    backgroundColor: COLORS.SUCCESS_BG,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },

  uploadedBadgeText: {
    color: COLORS.SUCCESS_TEXT,
    fontSize: 8,
    fontWeight: '900',
  },

  existingDocumentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.DOCUMENT_DIVIDER,
    marginTop: 10,
    paddingTop: 10,
  },

  existingDocumentImage: {
    width: 54,
    height: 54,
    borderRadius: 9,
    backgroundColor: COLORS.CARD_LIGHT,
  },

  documentTypeBox: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: COLORS.DANGER_BG,
    borderWidth: 1,
    borderColor: COLORS.DANGER_BORDER,
  },

  documentTypeText: {
    color: COLORS.DANGER_LIGHT,
    fontSize: 10,
    fontWeight: '900',
  },

  existingDocumentInfo: {
    flex: 1,
    minWidth: 0,
    marginLeft: 10,
  },

  existingDocumentName: {
    color: COLORS.PROFILE_TEXT,
    fontSize: 10,
    fontWeight: '800',
  },

  existingDocumentHint: {
    color: COLORS.DOCUMENT_HINT,
    fontSize: 8,
    marginTop: 4,
  },

  documentOpenArrow: {
    color: COLORS.TEXT_ACCENT,
    fontSize: 24,
    marginLeft: 8,
  },

  pendingReplaceText: {
    color: COLORS.WARNING_TEXT,
    fontSize: 8,
    marginTop: 3,
  },

  noDocumentText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 8,
    marginTop: 8,
  },

  bioInput: {
    minHeight: 110,
    paddingTop: 12,
    paddingBottom: 12,
  },

  avatarWrapper: {
    position: 'relative',
    marginRight: 12,
  },

  avatarCameraButton: {
    position: 'absolute',
    right: -3,
    bottom: -3,

    width: 28,
    height: 28,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 14,

    backgroundColor: COLORS.PROFILE_ACTION,

    borderWidth: 2,
    borderColor: COLORS.BG,

    elevation: 4,

    shadowColor: COLORS.SHADOW,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },

  avatarCameraIcon: {
    fontSize: 13,
    color: COLORS.BUTTON_TEXT,
  },
});
