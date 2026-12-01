import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../../theme/colors';

export const COLORS = {
  ...THEME_COLORS,

  BACKDROP: THEME_COLORS.REORDER_OVERLAY,

  MODAL: THEME_COLORS.MGMT_CARD,
  CARD: THEME_COLORS.MGMT_CARD_DARK,

  TEXT: THEME_COLORS.MGMT_TEXT,
  BODY: THEME_COLORS.ACCOUNTS_HELP_BODY,
  MUTED: THEME_COLORS.ACCOUNTS_EYEBROW,

  BORDER: THEME_COLORS.ADMISSION_CONTROL_BORDER,
  BORDER_SOFT: THEME_COLORS.ACCOUNTS_HELP_BORDER_SOFT,

  DANGER: THEME_COLORS.DANGER,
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
    backgroundColor: COLORS.MODAL,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 16,

    overflow: 'hidden',

    elevation: 12,
  },

  header: {
    flexShrink: 0,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    minHeight: 68,

    paddingLeft: 15,
    paddingRight: 10,
    paddingVertical: 10,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  headerTextArea: {
    flex: 1,

    paddingRight: 12,
  },

  title: {
    color: COLORS.TEXT,

    fontSize: 16,
    lineHeight: 21,

    fontWeight: '900',
  },

  subtitle: {
    color: COLORS.MUTED,

    fontSize: 11,
    lineHeight: 16,

    marginTop: 2,
  },

  closeButton: {
    width: 40,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.DANGER,

    borderRadius: 10,

    elevation: 4,
  },

  scrollView: {
    flex: 1,

    minHeight: 0,
  },

  scrollContent: {
    flexGrow: 0,

    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 30,
  },

  card: {
    width: '100%',

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER_SOFT,

    borderRadius: 14,

    paddingHorizontal: 13,
    paddingVertical: 14,

    marginBottom: 12,
  },

  cardTitle: {
    color: COLORS.TEXT,

    fontSize: 13,
    lineHeight: 18,

    fontWeight: '900',

    marginBottom: 9,
  },

  paragraph: {
    color: COLORS.BODY,

    fontSize: 11,
    lineHeight: 18,
  },

  paragraphSpacing: {
    marginTop: 8,
  },

  bold: {
    color: THEME_COLORS.TEXT,

    fontWeight: '900',
  },

  bulletRow: {
    width: '100%',

    flexDirection: 'row',
    alignItems: 'flex-start',

    paddingRight: 4,

    marginBottom: 7,
  },

  bullet: {
    width: 17,

    color: COLORS.TEXT,

    fontSize: 12,
    lineHeight: 18,

    textAlign: 'center',
  },

  bulletText: {
    flex: 1,

    color: COLORS.BODY,

    fontSize: 11,
    lineHeight: 18,
  },

  bottomSpacer: {
    height: 8,
  },

  pressed: {
    opacity: 0.7,
  },
});
