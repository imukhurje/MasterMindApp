// src/screens/Admin/Notifications/AdminNotifications.styles.js

import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../theme/colors';

export const COLORS = {
  ...THEME_COLORS,
  SEARCH_MUTED: THEME_COLORS.MUTED,
  BG: THEME_COLORS.BG,
  CARD: THEME_COLORS.CARD_LIGHT,
  CARD_DARK: THEME_COLORS.CARD_DARK,
  TEXT: THEME_COLORS.TEXT,
  MUTED: THEME_COLORS.TEXT_LIGHT,
  BORDER: THEME_COLORS.BORDER_ACCENT,
  PRIMARY: THEME_COLORS.PROFILE_ACTION,
  CHECKED: THEME_COLORS.NOTIFY_CHECKED,
};

const { BG, CARD, CARD_DARK, TEXT, MUTED, BORDER, PRIMARY, CHECKED } = COLORS;

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },

  content: {
    paddingHorizontal: 14,
    paddingTop: 14,
  },

  centeredScreen: {
    flex: 1,
    backgroundColor: BG,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: MUTED,
    marginTop: 12,
  },

  headerSection: {
    flexShrink: 0,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 14,
  },

  titleContent: {
    flex: 1,
  },

  title: {
    color: TEXT,
    fontSize: 20,
    fontWeight: '900',
  },

  subtitle: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  adminBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
  },

  adminBadgeText: {
    color: CHECKED,
    fontSize: 9,
    fontWeight: '900',
  },

  fieldLabel: {
    color: MUTED,
    fontSize: 12,
    marginBottom: 7,
  },

  messageInput: {
    minHeight: 105,
    maxHeight: 135,
    color: TEXT,
    backgroundColor: CARD_DARK,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    lineHeight: 20,
  },

  characterCount: {
    color: MUTED,
    fontSize: 11,
    marginTop: 6,
    marginBottom: 12,
  },

  filterCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    padding: 10,
    backgroundColor: THEME_COLORS.NOTIFY_FILTER_BG,
    gap: 9,
  },

  roleClassRow: {
    flexDirection: 'row',
    gap: 9,
  },

  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  selectField: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 11,
    paddingHorizontal: 12,
    backgroundColor: CARD_DARK,
  },

  selectText: {
    flex: 1,
    color: TEXT,
    fontSize: 13,
    fontWeight: '700',
  },

  selectArrow: {
    color: TEXT,
    fontSize: 18,
    marginLeft: 8,
  },

  searchInput: {
    flex: 1,
    minHeight: 46,
    color: TEXT,
    backgroundColor: CARD_DARK,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 11,
    paddingHorizontal: 12,
    fontSize: 13,
  },

  searchButton: {
    minWidth: 72,
    height: 46,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: PRIMARY,
    paddingHorizontal: 12,
  },

  searchButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontWeight: '800',
    fontSize: 13,
  },

  clearButton: {
    minWidth: 64,
    height: 46,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD_DARK,
    paddingHorizontal: 10,
  },

  clearButtonText: {
    color: TEXT,
    fontWeight: '800',
    fontSize: 13,
  },

  showingText: {
    color: MUTED,
    fontSize: 12,
    marginTop: 12,
    marginBottom: 8,
  },

  tableCard: {
    minHeight: 150,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: THEME_COLORS.NOTIFY_TABLE_BG,
    marginBottom: 10,
  },

  tableHeader: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    backgroundColor: CARD,
  },

  tableHeaderUser: {
    flex: 1,
    color: TEXT,
    fontSize: 13,
    fontWeight: '900',
    marginLeft: 12,
  },

  tableHeaderRole: {
    width: 96,
    color: TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  userList: {
    flex: 1,
  },

  userListContent: {
    paddingBottom: 6,
  },

  userRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: THEME_COLORS.NOTIFY_ROW_DIVIDER,
  },

  userRowSelected: {
    backgroundColor: THEME_COLORS.NOTIFY_ROW_SELECTED,
  },

  userName: {
    flex: 1,
    color: TEXT,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 17,
    marginLeft: 12,
    paddingRight: 8,
  },

  userRole: {
    width: 96,
    color: MUTED,
    fontSize: 11,
    lineHeight: 16,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CARD_DARK,
  },

  checkboxChecked: {
    borderColor: CHECKED,
    backgroundColor: CHECKED,
  },

  checkboxTick: {
    color: THEME_COLORS.NOTIFY_CHECKED_TEXT,
    fontSize: 15,
    lineHeight: 17,
    fontWeight: '900',
  },

  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  emptyState: {
    paddingHorizontal: 24,
    paddingVertical: 40,
    alignItems: 'center',
  },

  emptyStateTitle: {
    color: TEXT,
    fontSize: 15,
    fontWeight: '800',
  },

  emptyStateText: {
    color: MUTED,
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 18,
  },

  footer: {
    flexShrink: 0,
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
    paddingHorizontal: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    backgroundColor: THEME_COLORS.NOTIFY_FOOTER_BG,
  },

  selectedCount: {
    flex: 1,
    color: MUTED,
    fontSize: 12,
    textAlign: 'right',
  },

  sendButton: {
    minWidth: 154,
    minHeight: 44,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    backgroundColor: PRIMARY,
  },

  sendButtonDisabled: {
    opacity: 0.42,
  },

  sendButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  controlPressed: {
    opacity: 0.74,
  },

  controlDisabled: {
    opacity: 0.45,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: THEME_COLORS.NOTIFY_OVERLAY,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },

  modalCard: {
    width: '100%',
    maxWidth: 460,
    maxHeight: '72%',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD_DARK,
    padding: 14,
  },

  modalTitle: {
    color: TEXT,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 10,
  },

  modalList: {
    flexGrow: 0,
  },

  modalOption: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 6,
  },

  modalOptionSelected: {
    backgroundColor: THEME_COLORS.NOTIFY_MODAL_SELECTED,
    borderWidth: 1,
    borderColor: BORDER,
  },

  modalOptionText: {
    flex: 1,
    color: MUTED,
    fontSize: 14,
  },

  modalOptionTextSelected: {
    color: TEXT,
    fontWeight: '800',
  },

  modalOptionCheck: {
    color: CHECKED,
    fontSize: 16,
    fontWeight: '900',
    marginLeft: 10,
  },

  modalCloseButton: {
    minHeight: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    marginTop: 8,
  },

  modalCloseText: {
    color: TEXT,
    fontWeight: '800',
  },

  notificationTabsContainer: {
    // borderBottomWidth: 1,
    // borderBottomColor: THEME_COLORS.DOCUMENT_DIVIDER,
    paddingBottom: 12,
    marginBottom: 14,
  },

  notificationTabsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },

  notificationTab: {
    minHeight: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    backgroundColor: THEME_COLORS.CARD_LIGHT,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationTabActive: {
    backgroundColor: THEME_COLORS.NOTIFY_CHECKED,
    borderColor: THEME_COLORS.EDITOR_BLUE,
  },

  notificationTabText: {
    color: THEME_COLORS.REORDER_TEXT,
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
  },

  notificationTabTextActive: {
    color: THEME_COLORS.NOTIFY_CHECKED_TEXT,
  },

  useTemplateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 9,
    marginBottom: 14,
    minHeight: 32,
  },

  useTemplateText: {
    color: THEME_COLORS.REORDER_TEXT,
    fontSize: 13,
    fontWeight: '800',
  },

  tabPlaceholder: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 14,
    backgroundColor: THEME_COLORS.CARD_LIGHT,
    padding: 20,
    minHeight: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabPlaceholderTitle: {
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center',
  },

  tabPlaceholderText: {
    color: THEME_COLORS.TEXT_LIGHT,
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },

  deliveryChannelsContainer: {
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 13,
    backgroundColor: THEME_COLORS.CARD_LIGHT,
    paddingHorizontal: 13,
    paddingTop: 15,
    paddingBottom: 12,
    marginBottom: 14,
    marginTop: 4,
  },

  deliveryChannelsTitle: {
    color: THEME_COLORS.TEXT_LIGHT,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },

  sendEmailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 28,
  },

  sendEmailText: {
    color: THEME_COLORS.REORDER_TEXT,
    fontSize: 13,
    fontWeight: '600',
  },

  pageScroll: {
    flex: 1,
  },

  pageScrollContent: {
    flexGrow: 1,
    paddingBottom: 18,
  },

  fixedHeader: {
    flexShrink: 0,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 2,
    backgroundColor: THEME_COLORS.BG,
    borderBottomWidth: 1,
    borderBottomColor: THEME_COLORS.DOCUMENT_DIVIDER,
  },

  campusFilterContainer: {
    marginTop: 10,
    marginBottom: 10,
  },

  campusFilterBox: {
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 11,
    backgroundColor: THEME_COLORS.CARD_DARK,
    paddingHorizontal: 11,
    paddingVertical: 10,
    minHeight: 46,
  },

  campusFilterInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  campusFilterPlaceholder: {
    flex: 1,
    color: THEME_COLORS.MUTED,
    fontSize: 12,
  },

  campusChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
  },

  campusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: THEME_COLORS.NOTIFY_CHIP_BG,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  campusChipText: {
    color: THEME_COLORS.REORDER_TEXT,
    fontSize: 11,
    fontWeight: '600',
    maxWidth: 210,
  },

  campusDropdown: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 11,
    backgroundColor: THEME_COLORS.CARD_DARK,
    padding: 9,
  },

  campusSearchInput: {
    height: 42,
    borderWidth: 1,
    borderColor: THEME_COLORS.NOTIFY_INPUT_BORDER,
    borderRadius: 9,
    color: THEME_COLORS.TEXT,
    backgroundColor: THEME_COLORS.ADMISSION_BG,
    paddingHorizontal: 11,
    fontSize: 12,
    marginBottom: 7,
  },

  campusOption: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: THEME_COLORS.NOTIFY_CAMPUS_DIVIDER,
  },

  campusOptionText: {
    flex: 1,
    color: THEME_COLORS.REORDER_TEXT,
    fontSize: 12,
  },

  campusEmptyText: {
    color: THEME_COLORS.TEXT_LIGHT,
    padding: 12,
    fontSize: 12,
  },

  campusDropdownActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 9,
    marginTop: 10,
  },

  campusClearButton: {
    paddingHorizontal: 12,
    paddingVertical: 9,
  },

  campusActionText: {
    color: THEME_COLORS.TEXT_ACCENT,
    fontSize: 12,
    fontWeight: '700',
  },

  campusDoneButton: {
    backgroundColor: THEME_COLORS.PROFILE_ACTION,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },

  campusDoneText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  userPaginationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 9,
    marginTop: 10,
    marginBottom: 12,
  },

  userPaginationInfo: {
    color: THEME_COLORS.TEXT_LIGHT,
    fontSize: 11,
  },

  userPaginationButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  userPageButton: {
    minHeight: 36,
    paddingHorizontal: 12,
    backgroundColor: THEME_COLORS.PROFILE_ACTION,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  userPageButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontWeight: '800',
    fontSize: 11,
  },

  currentPageBadge: {
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: THEME_COLORS.CARD_LIGHT,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
  },

  currentPageText: {
    color: THEME_COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  classSearchContainer: {
    position: 'relative',
    width: '100%',
  },

  classSearchInputRow: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 11,
    backgroundColor: THEME_COLORS.CARD_DARK,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 11,
  },

  classSearchInput: {
    flex: 1,
    minWidth: 0,
    height: 45,
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 12,
    paddingVertical: 0,
  },

  classDropdownButton: {
    width: 40,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },

  classDropdown: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 10,
    backgroundColor: THEME_COLORS.NOTIFY_DROPDOWN_BG,
    overflow: 'hidden',
  },

  classDropdownScroll: {
    maxHeight: 225,
  },

  classDropdownItem: {
    minHeight: 43,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: THEME_COLORS.NOTIFY_DIVIDER,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },

  classDropdownItemSelected: {
    backgroundColor: THEME_COLORS.NOTIFY_SELECTED_BG,
  },

  classDropdownText: {
    flex: 1,
    color: THEME_COLORS.REORDER_TEXT,
    fontSize: 12,
  },

  classEmptyText: {
    color: THEME_COLORS.TEXT_LIGHT,
    fontSize: 12,
    padding: 13,
  },
  classMultiSelectBox: {
    minHeight: 46,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 7,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 11,
    backgroundColor: THEME_COLORS.CARD_DARK,
  },
  classSelectedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    maxWidth: '90%',
    paddingHorizontal: 9,
    paddingVertical: 7,
    backgroundColor: THEME_COLORS.NOTIFY_CHIP_BG,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 18,
  },

  classSelectedChipText: {
    flexShrink: 1,
    color: THEME_COLORS.REORDER_TEXT,
    fontSize: 11,
    fontWeight: '600',
  },

  classMultiSelectInput: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 110,
    height: 34,
    paddingVertical: 0,
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 12,
  },

  classDropdownFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: THEME_COLORS.NOTIFY_DIVIDER,
    gap: 10,
  },

  classDropdownFooterButton: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },

  classClearText: {
    color: THEME_COLORS.TEXT_ACCENT,
    fontSize: 12,
    fontWeight: '700',
  },

  classDoneButton: {
    backgroundColor: THEME_COLORS.PROFILE_ACTION,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },

  classDoneText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  mobileRoleClassRow: {
    flexDirection: 'column',
    gap: 10,
  },

  flexField: {
    width: '100%',
  },

  templateSection: {
    marginBottom: 16,
    gap: 8,
  },

  templateSelector: {
    minHeight: 46,
    backgroundColor: THEME_COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 11,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },

  templateSelectorText: {
    flex: 1,
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 13,
    fontWeight: '600',
  },

  templateDropdown: {
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER_ACCENT,
    borderRadius: 10,
    backgroundColor: THEME_COLORS.CARD_DARK,
    overflow: 'hidden',
  },

  templateDropdownOption: {
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: THEME_COLORS.NOTIFY_DIVIDER,
  },

  templateDropdownOptionSelected: {
    backgroundColor: THEME_COLORS.NOTIFY_SELECTED_BG,
  },

  templateDropdownText: {
    color: THEME_COLORS.REORDER_TEXT,
    fontSize: 12,
    flex: 1,
  },

  templateEmptyText: {
    color: THEME_COLORS.TEXT_LIGHT,
    fontSize: 12,
    padding: 12,
  },

  templatePreview: {
    borderWidth: 1,
    borderColor: THEME_COLORS.BORDER,
    borderRadius: 9,
    padding: 12,
    backgroundColor: THEME_COLORS.CARD_LIGHT,
    gap: 7,
  },

  templatePreviewLabel: {
    color: THEME_COLORS.TEXT_LIGHT,
    fontSize: 11,
    fontWeight: '700',
  },

  templatePreviewText: {
    color: THEME_COLORS.PROFILE_TEXT,
    fontSize: 13,
    lineHeight: 20,
  },
});
