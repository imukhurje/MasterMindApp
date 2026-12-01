import { StyleSheet } from 'react-native';

import { COLORS } from '../../../../theme/colors';

export { COLORS };

export default StyleSheet.create({
  sectionCard: {
    backgroundColor: COLORS.FINANCE_ROLE_CARD_BG,

    borderWidth: 1,
    borderColor: COLORS.FINANCE_ROLE_CARD_BORDER,

    borderRadius: 14,

    padding: 13,
    marginBottom: 12,
  },

  sectionTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 15,
    fontWeight: '900',
  },

  sectionDescription: {
    color: COLORS.FINANCE_ROLE_DESCRIPTION,

    fontSize: 10,
    lineHeight: 16,

    marginTop: 4,
  },

  informationCard: {
    flexDirection: 'row',

    alignItems: 'flex-start',

    gap: 9,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.FINANCE_ROLE_INNER_BORDER,

    borderRadius: 12,

    padding: 12,

    marginTop: 13,
  },

  informationText: {
    flex: 1,

    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 10,
    lineHeight: 17,
  },

  reloadButton: {
    alignSelf: 'flex-start',

    minHeight: 40,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 6,

    paddingHorizontal: 12,

    marginTop: 11,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,
  },

  reloadButtonText: {
    color: COLORS.MGMT_TEXT,

    fontSize: 10,
    fontWeight: '900',
  },

  filterLabel: {
    color: COLORS.FINANCE_ROLE_DESCRIPTION,

    fontSize: 10,
    fontWeight: '700',

    marginTop: 13,
    marginBottom: 5,
  },

  searchInput: {
    minHeight: 44,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    color: COLORS.MGMT_TEXT,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 9,

    paddingHorizontal: 11,

    fontSize: 11,
  },

  coreRoleWrap: {
    flexDirection: 'row',

    flexWrap: 'wrap',

    gap: 7,
  },

  coreRoleChip: {
    minHeight: 35,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 4,

    paddingHorizontal: 10,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 18,

    backgroundColor: COLORS.MGMT_CARD_DARK,
  },

  coreRoleChipActive: {
    backgroundColor: COLORS.MGMT_PRIMARY,

    borderColor: COLORS.FINANCE_ROLE_CHIP_BORDER,
  },

  coreRoleText: {
    color: COLORS.FINANCE_ROLE_CHIP_TEXT,

    fontSize: 10,
    fontWeight: '800',
  },

  coreRoleTextActive: {
    color: COLORS.BUTTON_TEXT,
  },

  applyButton: {
    minHeight: 42,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    gap: 6,

    marginTop: 13,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,
  },

  applyButtonText: {
    color: COLORS.TEXT,

    fontSize: 10,
    fontWeight: '900',
  },

  divider: {
    height: 1,

    backgroundColor: COLORS.FINANCE_ROLE_DIVIDER,

    marginVertical: 13,
  },

  cardList: {
    gap: 9,
  },

  userCard: {
    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.FINANCE_ROLE_INNER_BORDER,

    borderRadius: 12,

    padding: 11,
  },

  userHeader: {
    flexDirection: 'row',

    alignItems: 'center',

    gap: 10,
  },

  employeeBadge: {
    minWidth: 82,

    minHeight: 34,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.MGMT_PRIMARY,

    borderRadius: 9,

    paddingHorizontal: 8,
  },

  employeeBadgeText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 10,
    fontWeight: '900',
  },

  userIdentity: {
    flex: 1,
  },

  userName: {
    color: COLORS.MGMT_TEXT,

    fontSize: 13,
    fontWeight: '900',
  },

  userEmail: {
    color: COLORS.FINANCE_ROLE_USER_MUTED,

    fontSize: 9,
    lineHeight: 14,

    marginTop: 2,
  },

  dataDivider: {
    height: 1,

    backgroundColor: COLORS.FINANCE_ROLE_DATA_DIVIDER,

    marginVertical: 10,
  },

  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    gap: 8,
  },

  infoItem: {
    width: '48%',
  },

  infoLabel: {
    color: COLORS.FINANCE_ROLE_INFO_LABEL,

    fontSize: 8,
    fontWeight: '700',
  },

  infoValue: {
    color: COLORS.MGMT_TEXT,

    fontSize: 10,
    fontWeight: '800',

    marginTop: 3,
  },

  effectiveRoleText: {
    color: COLORS.MGMT_ACCENT,
  },

  sourceBadge: {
    alignSelf: 'flex-start',

    flexDirection: 'row',
    alignItems: 'center',

    gap: 5,

    marginTop: 11,

    paddingHorizontal: 9,
    paddingVertical: 6,

    borderRadius: 16,

    borderWidth: 1,
  },

  inheritedBadge: {
    backgroundColor: COLORS.FINANCE_ROLE_INHERITED_BG,

    borderColor: COLORS.FINANCE_ROLE_INHERITED_BORDER,
  },

  noAccessBadge: {
    backgroundColor: COLORS.FINANCE_ROLE_NO_ACCESS_BG,

    borderColor: COLORS.FINANCE_ROLE_NO_ACCESS_BORDER,
  },

  sourceBadgeText: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 9,
    fontWeight: '800',
  },

  roleSelectorLabel: {
    color: COLORS.FINANCE_ROLE_DESCRIPTION,

    fontSize: 9,
    fontWeight: '800',

    marginTop: 12,
    marginBottom: 5,
  },

  dropdown: {
    minHeight: 44,

    backgroundColor: COLORS.MGMT_CARD,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 9,

    paddingHorizontal: 10,
  },

  dropdownContainer: {
    backgroundColor: COLORS.MGMT_CARD,

    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 9,
  },

  dropdownItemText: {
    color: COLORS.MGMT_TEXT,

    fontSize: 11,
  },

  dropdownSelectedText: {
    color: COLORS.MGMT_TEXT,

    fontSize: 10,
    fontWeight: '700',
  },

  dropdownPlaceholder: {
    color: COLORS.FINANCE_ROLE_PLACEHOLDER,

    fontSize: 10,
  },

  actionRow: {
    flexDirection: 'row',

    gap: 8,

    marginTop: 11,
  },

  saveButton: {
    flex: 1,

    minHeight: 40,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    gap: 5,

    backgroundColor: COLORS.MGMT_PRIMARY,

    borderRadius: 8,
  },

  saveButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 10,
    fontWeight: '900',
  },

  clearButton: {
    minWidth: 90,

    minHeight: 40,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    gap: 5,

    borderWidth: 1,
    borderColor: COLORS.FINANCE_ROLE_CLEAR_BORDER,

    borderRadius: 8,
  },

  clearButtonText: {
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 10,
    fontWeight: '900',
  },

  buttonDisabled: {
    opacity: 0.4,
  },

  pressed: {
    opacity: 0.78,
  },

  resultCount: {
    color: COLORS.FINANCE_ROLE_USER_MUTED,

    fontSize: 9,

    marginTop: 12,
  },

  emptyCard: {
    alignItems: 'center',

    paddingVertical: 22,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.FINANCE_ROLE_INNER_BORDER,

    borderRadius: 11,
  },

  emptyTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 12,
    fontWeight: '900',

    marginTop: 7,
  },

  emptyText: {
    color: COLORS.FINANCE_ROLE_PLACEHOLDER,

    fontSize: 9,

    marginTop: 4,
  },
});
