import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../../theme/colors';

// Map common theme colors to existing modal colors
export const COLORS = {
  ...THEME_COLORS,

  OVERLAY: THEME_COLORS.COURSE_MODAL_OVERLAY,

  CARD: THEME_COLORS.COURSE_MODAL_CARD,
  HEADER: THEME_COLORS.COURSE_MODAL_HEADER,
  FIELD: THEME_COLORS.COURSE_MODAL_FIELD,

  TEXT: THEME_COLORS.TEXT,
  MUTED: THEME_COLORS.COURSE_MODAL_MUTED,
  PLACEHOLDER: THEME_COLORS.COURSE_MODAL_PLACEHOLDER,

  BORDER: THEME_COLORS.BORDER_ACCENT,

  BLUE: THEME_COLORS.COURSE_MODAL_ACTION,
  RED: THEME_COLORS.COURSE_MODAL_CLOSE,

  ERROR_BG: THEME_COLORS.COURSE_MODAL_ERROR_BG,
  ERROR_BORDER: THEME_COLORS.DANGER,
};

export const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
  },

  modalCard: {
    width: '100%',
    maxWidth: 760,
    maxHeight: '94%',
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 18,
    overflow: 'hidden',

    shadowColor: COLORS.SHADOW,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.36,
    shadowRadius: 18,

    elevation: 12,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.HEADER,
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.COURSE_MODAL_DIVIDER,
  },

  headerTextContainer: {
    flex: 1,
    paddingRight: 12,
  },

  modalTitle: {
    color: COLORS.TEXT,
    fontSize: 18,
    fontWeight: '800',
  },

  modalSubtitle: {
    color: COLORS.MUTED,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 5,
  },

  closeButton: {
    width: 41,
    height: 41,
    backgroundColor: COLORS.RED,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  closeButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 26,
    lineHeight: 28,
  },

  methodContent: {
    padding: 14,
    gap: 12,
  },

  methodCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.HEADER,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    padding: 16,
  },

  methodCardSelected: {
    borderColor: COLORS.CREATE_METHOD_SELECTED_BORDER,
    backgroundColor: COLORS.CREATE_METHOD_SELECTED_BG,
  },

  methodCardDisabled: {
    opacity: 0.52,
  },

  methodCardPressed: {
    opacity: 0.8,
  },

  radioOuter: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: COLORS.MUTED,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    marginRight: 13,
  },

  radioOuterSelected: {
    borderColor: COLORS.CREATE_RADIO_SELECTED,
  },

  radioInner: {
    width: 10,
    height: 10,
    backgroundColor: COLORS.CREATE_RADIO_SELECTED,
    borderRadius: 5,
  },

  methodTextContainer: {
    flex: 1,
  },

  methodTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },

  methodTitle: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '800',
  },

  methodDescription: {
    color: COLORS.MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  comingSoonBadge: {
    backgroundColor: COLORS.CREATE_COMING_SOON_BG,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  comingSoonBadgeText: {
    color: COLORS.MUTED,
    fontSize: 9,
    fontWeight: '800',
  },

  formScrollView: {
    flexGrow: 0,
  },

  formContent: {
    padding: 14,
  },

  topFieldsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },

  topFieldsRowCompact: {
    flexDirection: 'column',
  },

  titleFieldContainer: {
    flex: 1,
    minWidth: 0,
  },

  priceFieldContainer: {
    width: 220,
  },

  priceFieldContainerCompact: {
    width: '100%',
  },

  fieldGroup: {
    marginTop: 15,
  },

  fieldLabel: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },

  input: {
    minHeight: 48,
    backgroundColor: COLORS.FIELD,
    color: COLORS.TEXT,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 10,
    fontSize: 14,
  },

  currencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  currencyButton: {
    minWidth: 145,
    flexGrow: 1,
    flexBasis: '30%',
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.FIELD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },

  currencyButtonSelected: {
    backgroundColor: COLORS.SELECT_SUGGESTION_PRESSED,
    borderColor: COLORS.CREATE_RADIO_SELECTED,
  },

  currencySymbol: {
    width: 28,
    color: COLORS.MUTED,
    fontSize: 17,
    fontWeight: '800',
  },

  currencyTextContainer: {
    flex: 1,
  },

  currencyCode: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  currencyName: {
    color: COLORS.MUTED,
    fontSize: 9,
    marginTop: 2,
  },

  currencyTextSelected: {
    color: COLORS.TEXT,
  },

  currencyNameSelected: {
    color: COLORS.CREATE_CURRENCY_SELECTED_TEXT,
  },

  descriptionInput: {
    minHeight: 105,
    maxHeight: 220,
    backgroundColor: COLORS.FIELD,
    color: COLORS.TEXT,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingTop: 12,
    paddingBottom: 12,
    fontSize: 14,
    lineHeight: 20,
  },

  errorWrapper: {
    paddingHorizontal: 14,
    paddingBottom: 12,
  },

  errorContainer: {
    backgroundColor: COLORS.ERROR_BG,
    borderWidth: 1,
    borderColor: COLORS.ERROR_BORDER,
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },

  errorText: {
    color: COLORS.DANGER_LIGHT,
    fontSize: 12,
    lineHeight: 17,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 9,
    backgroundColor: COLORS.HEADER,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.COURSE_MODAL_DIVIDER,
  },

  cancelButton: {
    minWidth: 82,
    minHeight: 41,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 13,
  },

  cancelButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  backButton: {
    minWidth: 70,
    minHeight: 41,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 13,
  },

  backButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  primaryButton: {
    minWidth: 70,
    minHeight: 41,
    backgroundColor: COLORS.BLUE,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  primaryButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  buttonPressed: {
    opacity: 0.75,
  },

  buttonDisabled: {
    opacity: 0.4,
  },
});
