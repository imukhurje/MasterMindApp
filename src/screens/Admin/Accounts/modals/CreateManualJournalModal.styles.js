import { StyleSheet } from 'react-native';
import { COLORS } from '../../../../theme/colors';
export { COLORS };

export default StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.ACCOUNTS_GROUP_OVERLAY,
    paddingHorizontal: 12,
    paddingVertical: 24,
  },

  modal: {
    width: '100%',
    maxHeight: '90%',
    backgroundColor: COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 16,
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  headerText: {
    flex: 1,
  },

  title: {
    color: COLORS.MGMT_TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  subtitle: {
    color: COLORS.MGMT_MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.DANGER,
    borderRadius: 10,
  },

  scroll: {
    flexGrow: 0,
  },

  content: {
    padding: 14,
    paddingBottom: 24,
  },

  label: {
    color: COLORS.ACCOUNTS_EYEBROW,
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 5,
    marginTop: 11,
  },

  input: {
    minHeight: 44,
    color: COLORS.MGMT_TEXT,
    backgroundColor: COLORS.MGMT_CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,
    borderRadius: 9,
    paddingHorizontal: 11,
    fontSize: 11,
  },

  dateButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.MGMT_CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,
    borderRadius: 9,
    paddingHorizontal: 11,
  },

  dateText: {
    color: COLORS.MGMT_TEXT,
    fontSize: 11,
    fontWeight: '700',
  },

  helperText: {
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 15,
  },

  linesHeader: {
    marginTop: 17,
  },

  sectionTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 14,
    fontWeight: '900',
  },

  sectionHelp: {
    color: COLORS.MGMT_MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  debitCreditHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingHorizontal: 6,
  },

  debitCreditTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  lineCard: {
    backgroundColor: COLORS.MGMT_CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,
    borderRadius: 13,
    padding: 11,
    marginTop: 9,
  },

  lineTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },

  lineTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  lineActions: {
    flexDirection: 'row',
    gap: 7,
  },

  lineIconButton: {
    width: 40,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 9,
  },

  lineSavedButton: {
    backgroundColor: COLORS.ACCOUNTS_LINE_SAVED_BG,
    borderColor: COLORS.MGMT_INCOME,
  },

  removeButton: {
    backgroundColor: COLORS.MGMT_PRIMARY,
  },

  pairRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },

  pairSide: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,
    borderRadius: 10,
    overflow: 'hidden',
  },

  accountButton: {
    flex: 1,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 9,
  },

  accountText: {
    color: COLORS.MGMT_TEXT,
    fontSize: 10,
    fontWeight: '700',
  },

  placeholderText: {
    color: COLORS.MGMT_EMPTY_ICON,
    fontSize: 10,
  },

  amountInput: {
    width: 78,
    color: COLORS.MGMT_TEXT,
    backgroundColor: COLORS.MGMT_CARD_DARK,
    paddingHorizontal: 8,
    fontSize: 11,
  },

  balanceBox: {
    padding: 12,
    marginTop: 15,
    borderWidth: 1,
    borderRadius: 11,
  },

  balanceBoxValid: {
    backgroundColor: COLORS.ACCOUNTS_BALANCED_BG,
    borderColor: COLORS.MGMT_INCOME,
  },

  balanceBoxInvalid: {
    backgroundColor: COLORS.ACCOUNTS_UNBALANCED_BG,
    borderColor: COLORS.WARNING,
  },

  balanceText: {
    color: COLORS.MGMT_TEXT,
    fontSize: 10,
    lineHeight: 16,
    fontWeight: '700',
  },

  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 13,
  },

  secondaryButton: {
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 9,
  },

  secondaryButtonText: {
    color: COLORS.TEXT,
    fontSize: 10,
    fontWeight: '900',
  },

  primaryButton: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 14,
    backgroundColor: COLORS.MGMT_PRIMARY,
    borderRadius: 9,
  },

  primaryButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 10,
    fontWeight: '900',
  },

  buttonDisabled: {
    opacity: 0.45,
  },

  accountPicker: {
    width: '100%',
    maxHeight: '72%',
    backgroundColor: COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 16,
    overflow: 'hidden',
  },

  accountPickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  accountPickerTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 15,
    fontWeight: '900',
  },

  smallCloseButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.DANGER,
    borderRadius: 9,
  },

  accountSearch: {
    margin: 12,
  },

  accountOption: {
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: COLORS.ACCOUNTS_DIVIDER_25,
  },

  accountOptionTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  accountOptionMeta: {
    color: COLORS.MGMT_MUTED,
    fontSize: 9,
    marginTop: 3,
  },

  noAccountText: {
    color: COLORS.MGMT_MUTED,
    fontSize: 11,
    textAlign: 'center',
    padding: 24,
  },
});
