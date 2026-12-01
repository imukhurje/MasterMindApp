import { StyleSheet } from 'react-native';

import { COLORS } from '../../../../theme/colors';

export { COLORS };

export default StyleSheet.create({
  backdrop: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ACCOUNTS_GROUP_OVERLAY,

    paddingHorizontal: 14,
    paddingVertical: 26,
  },

  modal: {
    width: '100%',
    maxHeight: '88%',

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
    paddingBottom: 22,
  },

  label: {
    color: COLORS.ACCOUNTS_EYEBROW,

    fontSize: 10,
    fontWeight: '700',

    marginTop: 10,
    marginBottom: 5,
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

  sectionHeader: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',

    marginTop: 18,
    marginBottom: 8,
  },

  sectionTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 14,
    fontWeight: '900',
  },

  lineCount: {
    color: COLORS.MGMT_MUTED,

    fontSize: 9,
  },

  lineCard: {
    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 11,

    padding: 11,

    marginBottom: 9,
  },

  lineTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  accountText: {
    color: COLORS.MGMT_MUTED,

    fontSize: 10,
    lineHeight: 15,

    marginTop: 5,
  },

  amountRow: {
    flexDirection: 'row',

    gap: 8,
  },

  amountField: {
    flex: 1,
  },

  actions: {
    flexDirection: 'row',

    gap: 8,

    marginTop: 18,
  },

  cancelButton: {
    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,

    paddingHorizontal: 14,
  },

  cancelText: {
    color: COLORS.TEXT,

    fontSize: 11,
    fontWeight: '900',
  },

  submitButton: {
    flex: 1,

    minHeight: 44,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    gap: 6,

    backgroundColor: COLORS.MGMT_PRIMARY,

    borderRadius: 9,

    paddingHorizontal: 10,
  },

  submitText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 10,
    fontWeight: '900',

    textAlign: 'center',
  },

  submitButtonDisabled: {
    opacity: 0.55,
  },
});
