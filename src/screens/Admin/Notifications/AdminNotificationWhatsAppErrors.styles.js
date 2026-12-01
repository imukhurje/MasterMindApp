import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../theme/colors';

// Map common theme colors to WhatsApp Send Errors colors
export const COLORS = {
  ...THEME_COLORS,

  BG: THEME_COLORS.BG,
  CARD: THEME_COLORS.CARD_LIGHT,
  CARD_DARK: THEME_COLORS.NOTIFY_DROPDOWN_BG,

  TEXT: THEME_COLORS.PROFILE_TEXT,
  MUTED: THEME_COLORS.TEXT_LIGHT,

  BORDER: THEME_COLORS.BORDER_ACCENT,
  BORDER_SOFT: THEME_COLORS.BORDER,

  PRIMARY: THEME_COLORS.PROFILE_ACTION,
  ACCENT: THEME_COLORS.NOTIFY_CHECKED,

  ERROR_BG: THEME_COLORS.NOTIFY_WHATSAPP_ERROR_BG,
  ERROR_BORDER: THEME_COLORS.DANGER,
  ERROR_TEXT: THEME_COLORS.DANGER_LIGHT,
};

export default StyleSheet.create({
  container: {
    backgroundColor: COLORS.BG,
    gap: 14,
    paddingVertical: 12,
  },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },

  topBarText: {
    flex: 1,
    gap: 4,
  },

  title: {
    color: COLORS.TEXT,
    fontSize: 15,
    fontWeight: '700',
  },

  subtitle: {
    color: COLORS.MUTED,
    fontSize: 12,
  },

  refreshButton: {
    width: 38,
    height: 38,
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingArea: {
    minHeight: 140,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },

  /*
   * Existing table styles
   */

  tableContainer: {
    width: '100%',
    minWidth: 0,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 13,
    overflow: 'hidden',
    backgroundColor: COLORS.CARD_DARK,
  },

  tableHeader: {
    minHeight: 47,
    backgroundColor: COLORS.NOTIFY_WHATSAPP_TABLE_HEADER,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },

  headerText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: 10,
  },

  tableRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER_SOFT,
  },

  cellText: {
    color: COLORS.TEXT,
    fontSize: 12,
    paddingHorizontal: 10,
  },

  dateColumn: {
    width: 165,
  },

  eventColumn: {
    width: 165,
  },

  recipientColumn: {
    width: 185,
  },

  ruleColumn: {
    width: 145,
  },

  reasonColumn: {
    flex: 1,
    minWidth: 180,
  },

  emptyRow: {
    padding: 14,
    minHeight: 48,
    justifyContent: 'center',
  },

  emptyText: {
    color: COLORS.MUTED,
    fontSize: 12,
    lineHeight: 19,
  },

  /*
   * Mobile error cards
   */

  mobileList: {
    gap: 12,
  },

  mobileCard: {
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    padding: 14,
    gap: 12,
    width: '100%',
  },

  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },

  mobileDate: {
    flex: 1,
    color: COLORS.TEXT,
    fontWeight: '700',
    fontSize: 12,
  },

  errorBadge: {
    backgroundColor: COLORS.ERROR_BG,
    borderColor: COLORS.ERROR_BORDER,
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  errorBadgeText: {
    color: COLORS.ERROR_TEXT,
    fontWeight: '700',
    fontSize: 10,
  },

  mobileDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },

  mobileDetailLabel: {
    color: COLORS.MUTED,
    fontSize: 11,
    flex: 1,
  },

  mobileDetailValue: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '600',
    flex: 1.6,
    textAlign: 'right',
  },

  /*
   * Pagination
   */

  paginationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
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
    minHeight: 36,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.CARD,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.4,
  },

  pageButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '700',
  },

  pageBadge: {
    minHeight: 36,
    minWidth: 43,
    paddingHorizontal: 7,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },

  pageBadgeText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '800',
  },
});
