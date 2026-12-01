import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../../theme/colors';

// Map common theme colors to existing component colors
export const COLORS = {
  ...THEME_COLORS,

  CARD: THEME_COLORS.CARD_LIGHT,
  CARD_DARK: THEME_COLORS.CARD_DARK,
  FIELD: THEME_COLORS.COURSE_MODAL_FIELD,

  TEXT: THEME_COLORS.TEXT,
  MUTED: THEME_COLORS.MUTED,

  BORDER: THEME_COLORS.BORDER_ACCENT,

  BLUE: THEME_COLORS.ACTION,

  GREEN: THEME_COLORS.CTA,
  GREEN_DARK: THEME_COLORS.SUBJECT_ATTACHED_BG,

  ORANGE: THEME_COLORS.WARNING,
  ORANGE_DARK: THEME_COLORS.SUBJECT_PENDING_BG,

  ERROR: THEME_COLORS.DANGER_TEXT,
  ERROR_BG: THEME_COLORS.COURSE_MODAL_ERROR_BG,
};

export const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    padding: 13,
    marginTop: 14,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },

  headerTextContainer: {
    flex: 1,
    paddingRight: 10,
  },

  title: {
    color: COLORS.TEXT,
    fontSize: 16,
    fontWeight: '800',
  },

  subtitle: {
    color: COLORS.MUTED,
    fontSize: 11,
    marginTop: 3,
  },

  searchContainer: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.FIELD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 10,
    paddingHorizontal: 11,
    marginBottom: 11,
  },

  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    color: COLORS.TEXT,
    fontSize: 13,
    paddingVertical: 8,
  },

  clearButtonText: {
    color: COLORS.MUTED,
    fontSize: 14,
    fontWeight: '800',
  },

  subjectList: {
    gap: 8,
  },

  subjectCard: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.SUBJECT_CARD_BORDER,
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 10,
  },

  subjectCardSelected: {
    borderColor: COLORS.BLUE,
    backgroundColor: COLORS.SUBJECT_CARD_SELECTED_BG,
  },

  subjectCardAttached: {
    borderColor: COLORS.GREEN,
    backgroundColor: COLORS.GREEN_DARK,
  },

  subjectCardPressed: {
    opacity: 0.75,
  },

  checkbox: {
    width: 21,
    height: 21,
    borderWidth: 1,
    borderColor: COLORS.MUTED,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  checkboxSelected: {
    backgroundColor: COLORS.BLUE,
    borderColor: COLORS.BLUE,
  },

  checkboxText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  subjectTextContainer: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },

  subjectTitle: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '800',
  },

  subjectDescription: {
    color: COLORS.SUBJECT_DESCRIPTION,
    fontSize: 10,
    lineHeight: 14,
    marginTop: 3,
  },

  classGroupText: {
    color: COLORS.MUTED,
    fontSize: 10,
    lineHeight: 14,
    marginTop: 4,
  },

  attachedBadge: {
    backgroundColor: COLORS.GREEN,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  attachedBadgeText: {
    color: COLORS.SUBJECT_ATTACHED_TEXT,
    fontSize: 9,
    fontWeight: '900',
  },

  pendingBadge: {
    backgroundColor: COLORS.ORANGE_DARK,
    borderWidth: 1,
    borderColor: COLORS.ORANGE,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  pendingBadgeText: {
    color: COLORS.REORDER_UNSAVED_TEXT,
    fontSize: 9,
    fontWeight: '900',
  },

  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.ERROR_BG,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 9,
    marginBottom: 10,
  },

  errorText: {
    flex: 1,
    color: COLORS.ERROR,
    fontSize: 11,
    paddingRight: 10,
  },

  retryText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 18,
  },

  emptyText: {
    color: COLORS.MUTED,
    fontSize: 12,
  },
});
