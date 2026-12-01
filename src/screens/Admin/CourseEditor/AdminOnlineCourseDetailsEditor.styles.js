import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../theme/colors';

// Map common theme colors to existing screen colors
export const COLORS = {
  ...THEME_COLORS,

  BG: THEME_COLORS.BG,
  CARD: THEME_COLORS.CARD_LIGHT,
  CARD_DARK: THEME_COLORS.CARD_DARK,

  TEXT: THEME_COLORS.TEXT,
  MUTED: THEME_COLORS.MUTED,

  BORDER: THEME_COLORS.BORDER_ACCENT,

  BLUE: THEME_COLORS.ACTION,
  RED: THEME_COLORS.DANGER,
};

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },

  headerContent: {
    paddingHorizontal: 14,
    paddingTop: 12,
  },

  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.BG,
    padding: 24,
  },

  loadingText: {
    color: COLORS.MUTED,
    fontSize: 14,
    marginTop: 14,
  },

  header: {
    marginBottom: 14,
  },

  screenTitle: {
    color: COLORS.TEXT,
    fontSize: 23,
    fontWeight: '800',
  },

  courseMeta: {
    color: COLORS.MUTED,
    fontSize: 13,
    marginTop: 4,
  },

  inlineError: {
    backgroundColor: COLORS.EDITOR_ERROR_BG,
    borderWidth: 1,
    borderColor: COLORS.RED,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },

  inlineErrorText: {
    color: COLORS.EDITOR_ERROR_TEXT,
    fontSize: 13,
  },

  errorIcon: {
    fontSize: 44,
  },

  errorTitle: {
    color: COLORS.TEXT,
    fontSize: 19,
    fontWeight: '800',
    marginTop: 12,
  },

  errorDescription: {
    color: COLORS.MUTED,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },

  retryText: {
    color: COLORS.BLUE,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 18,
  },
});
