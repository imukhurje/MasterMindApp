import { StyleSheet } from 'react-native';
import { COLORS as THEME_COLORS } from '../../../../theme/colors';

export const COLORS = {
  ...THEME_COLORS,
  CARD: THEME_COLORS.SETTINGS_CARD,
  FIELD: THEME_COLORS.SETTINGS_PANEL,
  FIELD_OPEN: THEME_COLORS.SETTINGS_FIELD_SELECTED,
  DROPDOWN: THEME_COLORS.SETTINGS_PANEL,
  MUTED: THEME_COLORS.SETTINGS_MUTED,
  SELECTED: THEME_COLORS.SETTINGS_PART3_MAPPING_SELECTED,
  DIVIDER: THEME_COLORS.SETTINGS_DIVIDER,
  GREEN: THEME_COLORS.SETTINGS_LOGO_GREEN,
};

export const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    maxWidth: 320,
    position: 'relative',
    zIndex: 100,
    elevation: 20,
  },
  label: {
    color: COLORS.MUTED,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 7,
  },
  selectButton: {
    minHeight: 46,
    backgroundColor: COLORS.FIELD,
    borderRadius: 11,
    borderWidth: 0,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectButtonOpen: { backgroundColor: COLORS.FIELD_OPEN },
  selectedText: {
    flex: 1,
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '800',
  },
  chevron: { color: COLORS.MUTED, fontSize: 18, marginLeft: 10 },
  chevronOpen: { transform: [{ rotate: '180deg' }] },
  dropdown: {
    position: 'absolute',
    top: 70,
    left: 0,
    right: 0,
    backgroundColor: COLORS.DROPDOWN,
    borderRadius: 11,
    overflow: 'hidden',
    zIndex: 200,
    elevation: 30,
    borderWidth: 0,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  option: {
    minHeight: 46,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionSelected: { backgroundColor: COLORS.SELECTED },
  optionDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.DIVIDER,
  },
  optionText: { flex: 1, color: COLORS.MUTED, fontSize: 13, fontWeight: '600' },
  optionTextSelected: { color: COLORS.TEXT, fontWeight: '800' },
  checkMark: {
    color: COLORS.GREEN,
    fontSize: 15,
    fontWeight: '900',
    marginLeft: 10,
  },
  buttonPressed: { opacity: 0.72 },
});
