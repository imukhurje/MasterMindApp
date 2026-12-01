// src/screens/Admin/CourseEditor/AdminReorderOnlineCourses.styles.js

import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../theme/colors';

// Map common theme colors to existing screen colors
export const COLORS = {
  ...THEME_COLORS,

  BG: THEME_COLORS.BG,
  CARD: THEME_COLORS.CARD_LIGHT,
  CARD_DARK: THEME_COLORS.CARD_DARK,

  BORDER: THEME_COLORS.BORDER_ACCENT,

  TEXT: THEME_COLORS.REORDER_TEXT,
  MUTED: THEME_COLORS.TEXT_LIGHT,

  PRIMARY: THEME_COLORS.REORDER_ACTION,
  BLUE: THEME_COLORS.REORDER_ACTION,
};

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: 14,
    paddingBottom: 35,
  },

  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: COLORS.MUTED,
    fontSize: 12,
    marginTop: 12,
  },

  filterCard: {
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 15,
    padding: 14,
  },

  filterTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  label: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '700',
  },

  selectField: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 10,
    backgroundColor: COLORS.CARD_DARK,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  selectText: {
    flex: 1,
    color: COLORS.TEXT,
    fontSize: 12,
  },

  placeholderText: {
    color: COLORS.MUTED,
  },

  chevron: {
    color: COLORS.TEXT,
    fontSize: 20,
    marginLeft: 8,
  },

  saveButton: {
    minHeight: 40,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 9,
    paddingHorizontal: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  disabledButton: {
    opacity: 0.45,
  },

  helpText: {
    color: COLORS.MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 12,
  },

  coursesContainer: {
    marginTop: 14,
    padding: 15,
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 15,
    minHeight: 110,
    justifyContent: 'center',
  },

  emptyState: {
    gap: 8,
  },

  emptyTitle: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },

  emptyText: {
    color: COLORS.MUTED,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },

  courseCard: {
    minHeight: 72,
    backgroundColor: COLORS.REORDER_CARD_BG,
    borderWidth: 1,
    borderColor: COLORS.REORDER_CARD_BORDER,
    borderRadius: 12,
    padding: 12,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  courseTitle: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
    flex: 1,
  },

  errorBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.DANGER,
    backgroundColor: COLORS.REORDER_ERROR_BG,
  },

  errorText: {
    color: COLORS.DANGER_LIGHT,
    fontSize: 11,
  },

  retryText: {
    color: COLORS.TEXT_ACCENT,
    marginTop: 8,
    fontWeight: '800',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.REORDER_OVERLAY,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },

  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },

  modalCard: {
    width: '100%',
    maxWidth: 430,
    maxHeight: '75%',
    backgroundColor: COLORS.CARD_DARK,
    borderColor: COLORS.BORDER,
    borderWidth: 1,
    borderRadius: 15,
    padding: 14,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  modalTitle: {
    color: COLORS.TEXT,
    fontSize: 15,
    fontWeight: '900',
  },

  modalClose: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.REORDER_CLOSE_BG,
    borderRadius: 8,
  },

  modalCloseText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 15,
    fontWeight: '800',
  },

  categoryList: {
    flexGrow: 0,
    maxHeight: 370,
  },

  categoryOption: {
    minHeight: 46,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: COLORS.REORDER_OPTION_BORDER,
    backgroundColor: COLORS.CARD,
    borderRadius: 9,
    marginBottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  categoryOptionSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: COLORS.REORDER_OPTION_SELECTED_BG,
  },

  categoryOptionText: {
    color: COLORS.TEXT,
    fontSize: 12,
    flex: 1,
  },

  categoryCheck: {
    color: COLORS.TEXT_ACCENT,
    fontSize: 17,
    fontWeight: '900',
  },

  courseCardDragging: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: COLORS.REORDER_DRAGGING_BG,
    elevation: 8,
  },

  dragHandle: {
    width: 30,
    height: 34,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dragIcon: {
    color: COLORS.REORDER_DRAG_ICON,
    fontSize: 19,
  },

  courseInfo: {
    flex: 1,
    minWidth: 0,
    gap: 5,
  },

  courseMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },

  courseSlug: {
    flexShrink: 1,
    color: COLORS.MUTED,
    fontSize: 10,
  },

  statusBadge: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  publishedBadge: {
    borderColor: COLORS.CTA,
  },

  draftBadge: {
    borderColor: COLORS.DANGER,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },

  publishedText: {
    color: COLORS.SUCCESS_TEXT,
  },

  draftText: {
    color: COLORS.DANGER_LIGHT,
  },

  unsavedText: {
    color: COLORS.REORDER_UNSAVED_TEXT,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 10,
  },
});
