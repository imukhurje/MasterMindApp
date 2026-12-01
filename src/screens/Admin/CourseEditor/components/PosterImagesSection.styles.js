import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../../theme/colors';

// Map common theme colors to existing component colors
const COLORS = {
  ...THEME_COLORS,

  CARD: THEME_COLORS.CARD_LIGHT,
  CARD_DARK: THEME_COLORS.CARD_DARK,
  FIELD: THEME_COLORS.COURSE_MODAL_FIELD,

  TEXT: THEME_COLORS.TEXT,
  MUTED: THEME_COLORS.MUTED,

  BORDER: THEME_COLORS.BORDER_ACCENT,

  BLUE: THEME_COLORS.ACTION,
  RED: THEME_COLORS.DANGER,
  GREEN: THEME_COLORS.CTA,
  ORANGE: THEME_COLORS.WARNING,

  OVERLAY: THEME_COLORS.COURSE_IMAGE_OVERLAY,
};

export const styles = StyleSheet.create({
  section: {
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 18,
    padding: 14,
    marginBottom: 16,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  sectionHeaderText: {
    flex: 1,
    minWidth: 0,
    paddingRight: 10,
  },

  sectionTitle: {
    color: COLORS.TEXT,
    fontSize: 18,
    fontWeight: '800',
  },

  sectionSubtitle: {
    color: COLORS.MUTED,
    fontSize: 12,
    marginTop: 3,
  },

  uploadButton: {
    minHeight: 40,
    minWidth: 115,
    backgroundColor: COLORS.BLUE,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  uploadButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  pendingSection: {
    backgroundColor: COLORS.CREATE_METHOD_SELECTED_BG,
    borderWidth: 1,
    borderColor: COLORS.BLUE,
    borderRadius: 14,
    padding: 11,
    marginBottom: 14,
  },

  pendingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  pendingHeaderText: {
    flex: 1,
    paddingRight: 8,
  },

  pendingTitle: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '800',
  },

  pendingCount: {
    color: COLORS.MUTED,
    fontSize: 10,
    marginTop: 2,
  },

  pendingHeaderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  clearPendingButton: {
    minHeight: 36,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 11,
  },

  clearPendingButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  uploadSelectedButton: {
    minHeight: 36,
    minWidth: 115,
    backgroundColor: COLORS.GREEN,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },

  uploadSelectedButtonText: {
    color: COLORS.SUBJECT_ATTACHED_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  pendingImageList: {
    gap: 10,
    paddingRight: 4,
  },

  pendingImageCard: {
    width: 210,
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 13,
    overflow: 'hidden',
  },

  pendingPreview: {
    width: '100%',
    height: 120,
    backgroundColor: COLORS.FIELD,
  },

  pendingImageInfo: {
    padding: 10,
  },

  pendingImageName: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  pendingImageSize: {
    color: COLORS.MUTED,
    fontSize: 10,
    marginTop: 3,
    marginBottom: 8,
  },

  removePendingButton: {
    minHeight: 34,
    borderWidth: 1,
    borderColor: COLORS.RED,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },

  removePendingButtonText: {
    color: COLORS.DANGER_LIGHT,
    fontSize: 10,
    fontWeight: '800',
  },

  imageList: {
    gap: 12,
    paddingRight: 4,
  },

  imageCard: {
    width: 215,
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    overflow: 'hidden',
  },

  posterImage: {
    width: '100%',
    height: 125,
    backgroundColor: COLORS.FIELD,
  },

  placeholder: {
    height: 125,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.FIELD,
  },

  placeholderIcon: {
    fontSize: 36,
  },

  imageInfo: {
    padding: 10,
  },

  imageName: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '700',
  },

  imageType: {
    color: COLORS.MUTED,
    fontSize: 10,
    marginTop: 4,
    marginBottom: 8,
  },

  typeButton: {
    minHeight: 47,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.FIELD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  typeButtonText: {
    flex: 1,
    minWidth: 0,
    paddingRight: 7,
  },

  typeButtonLabel: {
    color: COLORS.MUTED,
    fontSize: 9,
    fontWeight: '700',
  },

  typeButtonValue: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 2,
  },

  typeButtonChevron: {
    color: COLORS.TEXT,
    fontSize: 17,
  },

  emptyContainer: {
    minHeight: 130,
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  emptyIcon: {
    fontSize: 34,
  },

  emptyTitle: {
    color: COLORS.TEXT,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 8,
  },

  emptyDescription: {
    color: COLORS.MUTED,
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 4,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },

  typeModalCard: {
    width: '100%',
    maxWidth: 560,
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 17,
    padding: 14,

    shadowColor: COLORS.SHADOW,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.36,
    shadowRadius: 18,
    elevation: 12,
  },

  typeModalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },

  typeModalHeaderText: {
    flex: 1,
    minWidth: 0,
    paddingRight: 10,
  },

  typeModalTitle: {
    color: COLORS.TEXT,
    fontSize: 17,
    fontWeight: '800',
  },

  typeModalSubtitle: {
    color: COLORS.MUTED,
    fontSize: 11,
    marginTop: 3,
  },

  modalCloseButton: {
    width: 35,
    height: 35,
    backgroundColor: COLORS.RED,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalCloseText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 23,
    lineHeight: 25,
  },

  typeOptionList: {
    gap: 9,
  },

  typeModalOption: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 10,
  },

  typeModalOptionSelected: {
    backgroundColor: COLORS.SELECT_SUGGESTION_PRESSED,
    borderColor: COLORS.CREATE_RADIO_SELECTED,
  },

  typeRadio: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: COLORS.MUTED,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  typeRadioSelected: {
    borderColor: COLORS.CREATE_RADIO_SELECTED,
  },

  typeRadioInner: {
    width: 11,
    height: 11,
    backgroundColor: COLORS.CREATE_RADIO_SELECTED,
    borderRadius: 6,
  },

  typeModalOptionText: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  typeModalOptionTitle: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '800',
  },

  typeModalOptionDescription: {
    color: COLORS.MUTED,
    fontSize: 10,
    marginTop: 3,
  },

  typeNumberBadge: {
    backgroundColor: COLORS.CREATE_COMING_SOON_BG,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },

  typeNumberBadgeText: {
    color: COLORS.SUBJECT_DESCRIPTION,
    fontSize: 9,
    fontWeight: '800',
  },

  buttonPressed: {
    opacity: 0.74,
  },

  buttonDisabled: {
    opacity: 0.42,
  },
});
