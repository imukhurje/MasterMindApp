import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../theme/colors';

// Map common theme colors to Notification History colors
export const COLORS = {
  ...THEME_COLORS,

  CARD: THEME_COLORS.CARD_LIGHT,
  CARD_DARK: THEME_COLORS.CARD_DARK,

  TEXT: THEME_COLORS.PROFILE_TEXT,
  MUTED: THEME_COLORS.TEXT_LIGHT,
  TEXT_SECONDARY: THEME_COLORS.REORDER_TEXT,

  BORDER: THEME_COLORS.BORDER_ACCENT,

  BLUE: THEME_COLORS.PROFILE_ACTION,
  ACCENT: THEME_COLORS.NOTIFY_CHECKED,

  PLACEHOLDER: THEME_COLORS.MUTED,
};

export default StyleSheet.create({
  container: {
    paddingBottom: 25,
  },

  filterCard: {
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    padding: 10,
    gap: 9,
  },

  statusSelect: {
    minHeight: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.CARD_DARK,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  statusSelectText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '700',
  },

  statusOptions: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.CARD_DARK,
    overflow: 'hidden',
  },

  statusOption: {
    paddingVertical: 12,
    paddingHorizontal: 13,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.NOTIFY_HISTORY_DIVIDER,
  },

  statusOptionText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
  },

  dateRow: {
    flexDirection: 'row',
    gap: 8,
  },

  dateInput: {
    flex: 1,
    minWidth: 0,
    minHeight: 44,
    backgroundColor: COLORS.CARD_DARK,
    color: COLORS.TEXT,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 10,
    paddingHorizontal: 10,
    fontSize: 11,
  },

  searchInput: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 10,
    backgroundColor: COLORS.CARD_DARK,
    color: COLORS.TEXT,
    paddingHorizontal: 12,
    fontSize: 12,
  },

  filterButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },

  searchButton: {
    minHeight: 38,
    paddingHorizontal: 17,
    justifyContent: 'center',
    backgroundColor: COLORS.BLUE,
    borderRadius: 9,
  },

  clearButton: {
    minHeight: 38,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 9,
    backgroundColor: COLORS.CARD_DARK,
  },

  refreshButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.CARD,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
  },

  buttonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  clearButtonText: {
    color: COLORS.TEXT,
  },

  filterNote: {
    color: COLORS.PLACEHOLDER,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 8,
  },

  paginationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 9,
    marginTop: 16,
    marginBottom: 12,
  },

  paginationInfo: {
    color: COLORS.MUTED,
    fontSize: 11,
  },

  paginationButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  pageButton: {
    minHeight: 35,
    backgroundColor: COLORS.BLUE,
    borderRadius: 9,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pageButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  pageIndicator: {
    minHeight: 35,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 9,
    paddingHorizontal: 10,
    backgroundColor: COLORS.CARD,
  },

  pageIndicatorText: {
    color: COLORS.ACCENT,
    fontSize: 11,
    fontWeight: '800',
  },

  disabled: {
    opacity: 0.4,
  },

  loadingBox: {
    paddingVertical: 45,
    alignItems: 'center',
    gap: 12,
  },

  emptyBox: {
    backgroundColor: COLORS.CARD,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    alignItems: 'center',
    padding: 26,
    gap: 8,
  },

  emptyTitle: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '800',
  },

  mutedText: {
    color: COLORS.MUTED,
    fontSize: 12,
    textAlign: 'center',
  },

  historyCard: {
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    padding: 13,
    marginBottom: 10,
    gap: 10,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },

  dateText: {
    color: COLORS.MUTED,
    fontSize: 11,
  },

  statusBadge: {
    borderWidth: 1,
    borderColor: COLORS.EDITOR_BLUE,
    backgroundColor: COLORS.CARD_DARK,
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },

  statusBadgeText: {
    color: COLORS.ACCENT,
    fontWeight: '800',
    fontSize: 10,
  },

  messageText: {
    color: COLORS.TEXT,
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '600',
  },

  personSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.DOCUMENT_DIVIDER,
    paddingTop: 8,
    gap: 3,
  },

  personLabel: {
    color: COLORS.PLACEHOLDER,
    fontSize: 10,
    fontWeight: '700',
  },

  personName: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  personEmail: {
    color: COLORS.MUTED,
    fontSize: 11,
  },

  bottomPagination: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 12,
    paddingVertical: 12,
  },

  /*
   * Calendar date fields
   */

  calendarDateField: {
    flex: 1,
    minWidth: 0,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 10,
    backgroundColor: COLORS.CARD_DARK,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 6,
  },

  calendarDateContent: {
    flex: 1,
  },

  calendarDateLabel: {
    color: COLORS.MUTED,
    fontSize: 10,
    marginBottom: 4,
  },

  calendarDateValue: {
    color: THEME_COLORS.TEXT,
    fontSize: 12,
    fontWeight: '700',
  },

  calendarDatePlaceholder: {
    color: COLORS.PLACEHOLDER,
    fontWeight: '400',
  },

  /*
   * Calendar Modal
   */

  calendarModalOverlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 18,
    backgroundColor: COLORS.NOTIFY_HISTORY_CALENDAR_OVERLAY,
  },

  calendarModalCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.CARD,
    padding: 12,
    overflow: 'hidden',
  },

  calendarModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  calendarModalTitle: {
    color: THEME_COLORS.TEXT,
    fontSize: 15,
    fontWeight: '800',
  },

  calendarCloseButton: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.DANGER,
  },

  calendarModalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 10,
  },

  calendarClearButton: {
    minHeight: 38,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 9,
  },

  calendarClearText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    fontWeight: '700',
  },

  calendarDoneButton: {
    minHeight: 38,
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: 9,
    backgroundColor: COLORS.BLUE,
  },

  calendarDoneText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '800',
  },
});
