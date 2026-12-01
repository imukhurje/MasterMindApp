import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';

export { COLORS };

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.BG,
    padding: 10,
    gap: 12,
  },

  searchCard: {
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    backgroundColor: COLORS.ONLINE_STUDENT_SURFACE,
    borderRadius: 16,
    padding: 11,
  },

  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  searchInput: {
    flex: 1,
    minWidth: 0,
    minHeight: 46,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 9,
    paddingHorizontal: 11,
    color: COLORS.PROFILE_TEXT,
    backgroundColor: COLORS.ONLINE_STUDENT_INPUT,
    fontSize: 12,
  },

  searchButton: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    backgroundColor: COLORS.ONLINE_STUDENT_CONTROL,
    borderRadius: 9,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  clearButton: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    backgroundColor: COLORS.ONLINE_STUDENT_CONTROL,
    borderRadius: 9,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.PROFILE_TEXT,
  },

  listCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    backgroundColor: COLORS.ONLINE_STUDENT_SURFACE,
    borderRadius: 16,
    padding: 10,
  },

  listContent: {
    paddingBottom: 16,
  },

  emptyListContent: {
    flexGrow: 1,
  },

  emptyState: {
    backgroundColor: COLORS.MATERIAL_CARD_DARK,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 12,
    minHeight: 72,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },

  centerState: {
    flex: 1,
    minHeight: 160,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 15,
  },

  stateTitle: {
    color: COLORS.PROFILE_TEXT,
    fontWeight: '800',
    fontSize: 14,
    textAlign: 'center',
  },

  stateText: {
    color: COLORS.TEXT_LIGHT,
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 20,
  },

  retryButton: {
    backgroundColor: COLORS.PROFILE_ACTION,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 8,
    marginTop: 5,
  },

  retryButtonText: {
    color: COLORS.BUTTON_TEXT,
  },

  countText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 11,
    marginBottom: 10,
  },

  studentCard: {
    flexDirection: 'row',
    gap: 11,
    padding: 12,
    marginBottom: 9,
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 11,
    alignItems: 'center',
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 10,
    backgroundColor: COLORS.ONLINE_STUDENT_AVATAR,
    alignItems: 'center',
    justifyContent: 'center',
  },

  studentInfo: {
    flex: 1,
    gap: 4,
  },

  studentName: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '800',
  },

  studentMeta: {
    color: COLORS.FINANCE_ROLE_DESCRIPTION,
    fontSize: 12,
  },

  footerLoader: {
    marginVertical: 15,
  },

  pressed: {
    opacity: 0.7,
  },
});
