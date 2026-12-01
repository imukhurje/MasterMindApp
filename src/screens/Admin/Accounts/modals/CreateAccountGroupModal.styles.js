import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../../theme/colors';

export const COLORS = {
  ...THEME_COLORS,

  BACKDROP: THEME_COLORS.ACCOUNTS_GROUP_OVERLAY,

  MODAL: THEME_COLORS.MGMT_CARD,
  CARD: THEME_COLORS.MGMT_CARD_DARK,

  TEXT: THEME_COLORS.MGMT_TEXT,
  TEXT_SECONDARY: THEME_COLORS.MGMT_TEXT_SECONDARY,
  MUTED: THEME_COLORS.MGMT_MUTED,

  LABEL: THEME_COLORS.ACCOUNTS_EYEBROW,

  BORDER: THEME_COLORS.MGMT_BORDER,
  BORDER_BRIGHT: THEME_COLORS.ADMISSION_CONTROL_BORDER,

  PRIMARY: THEME_COLORS.MGMT_PRIMARY,
  CYAN: THEME_COLORS.MGMT_ACCENT,

  PLACEHOLDER: THEME_COLORS.MGMT_EMPTY_ICON,

  DANGER: THEME_COLORS.DANGER,

  SELECTED_BG: THEME_COLORS.ACCOUNTS_GROUP_SELECTED_BG,
};

export default StyleSheet.create({
  backdrop: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.BACKDROP,

    paddingHorizontal: 14,
    paddingVertical: 28,
  },

  modal: {
    width: '100%',

    backgroundColor: COLORS.MODAL,

    borderWidth: 1,
    borderColor: COLORS.BORDER_BRIGHT,

    borderRadius: 16,

    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',

    alignItems: 'flex-start',
    justifyContent: 'space-between',

    gap: 10,

    padding: 14,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },

  headerText: {
    flex: 1,
  },

  title: {
    color: COLORS.TEXT,

    fontSize: 17,
    fontWeight: '900',
  },

  subtitle: {
    color: COLORS.TEXT_SECONDARY,

    fontSize: 10,
    lineHeight: 16,

    marginTop: 5,
  },

  closeButton: {
    width: 40,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.DANGER,

    borderRadius: 10,
  },

  content: {
    padding: 14,
  },

  row: {
    flexDirection: 'row',

    gap: 9,

    marginBottom: 11,
  },

  field: {
    flex: 1,
  },

  label: {
    color: COLORS.LABEL,

    fontSize: 10,
    fontWeight: '700',

    marginBottom: 5,
  },

  input: {
    minHeight: 44,

    color: COLORS.TEXT,

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,

    fontSize: 11,
  },

  selectButton: {
    minHeight: 44,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',

    gap: 6,

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,
  },

  selectText: {
    color: COLORS.TEXT,

    fontSize: 11,
    fontWeight: '700',
  },

  actions: {
    flexDirection: 'row',

    gap: 8,

    marginTop: 4,
  },

  cancelButton: {
    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 14,

    borderWidth: 1,
    borderColor: COLORS.BORDER_BRIGHT,

    borderRadius: 9,
  },

  cancelText: {
    color: THEME_COLORS.TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  submitButton: {
    minHeight: 44,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    gap: 6,

    paddingHorizontal: 14,

    backgroundColor: COLORS.PRIMARY,

    borderRadius: 9,
  },

  submitDisabled: {
    opacity: 0.55,
  },

  submitText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  selectionBackdrop: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.BACKDROP,

    paddingHorizontal: 24,
  },

  selectionModal: {
    width: '100%',

    backgroundColor: COLORS.MODAL,

    borderWidth: 1,
    borderColor: COLORS.BORDER_BRIGHT,

    borderRadius: 14,

    padding: 12,
  },

  selectionHeader: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 8,
  },

  selectionTitle: {
    color: COLORS.TEXT,

    fontSize: 15,
    fontWeight: '900',
  },

  selectionClose: {
    width: 34,
    height: 34,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.DANGER,

    borderRadius: 8,
  },

  selectionOption: {
    minHeight: 48,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 10,

    borderTopWidth: 1,
    borderTopColor: COLORS.MGMT_DIVIDER_SOFT,
  },

  selectionOptionActive: {
    backgroundColor: COLORS.SELECTED_BG,
  },

  selectionOptionText: {
    color: COLORS.TEXT_SECONDARY,

    fontSize: 11,
    fontWeight: '700',
  },

  selectionOptionTextActive: {
    color: COLORS.CYAN,
  },
});
