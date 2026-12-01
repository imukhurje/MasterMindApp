import { StyleSheet } from 'react-native';
import { COLORS as THEME_COLORS } from '../../../theme/colors';

export const COLORS = {
  ...THEME_COLORS,
  BACKGROUND: THEME_COLORS.SETTINGS_BG,
  CARD: THEME_COLORS.SETTINGS_CARD,
  CARD_SECONDARY: THEME_COLORS.SETTINGS_PANEL,
  TEXT: THEME_COLORS.TEXT,
  MUTED: THEME_COLORS.SETTINGS_MUTED,
};

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.BACKGROUND },
  container: { flex: 1, backgroundColor: COLORS.BACKGROUND, padding: 14 },
  settingsContainer: {
    flex: 1,
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    backgroundColor: COLORS.CARD,
    borderRadius: 16,
    borderWidth: 0,
  },
  contentContainer: { flex: 1, paddingTop: 16 },
});
