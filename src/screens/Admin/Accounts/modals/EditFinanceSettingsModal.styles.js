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
    paddingVertical: 24,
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
    color: COLORS.MGMT_TEXT_SECONDARY,

    fontSize: 10,
    lineHeight: 16,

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

  content: {
    padding: 14,
    paddingBottom: 22,
  },

  row: {
    flexDirection: 'row',

    gap: 9,

    marginTop: 10,
  },

  field: {
    flex: 1,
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

    paddingHorizontal: 11,

    color: COLORS.MGMT_TEXT,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 9,

    fontSize: 11,
  },

  dateRow: {
    flexDirection: 'row',

    gap: 6,
  },

  dateButton: {
    flex: 1,

    minHeight: 44,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 11,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 9,
  },

  dateText: {
    color: COLORS.MGMT_TEXT,

    fontSize: 11,
    fontWeight: '700',
  },

  placeholder: {
    color: COLORS.MGMT_EMPTY_ICON,
  },

  clearDateButton: {
    width: 42,
    height: 44,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,

    borderRadius: 9,
  },

  readOnlyField: {
    minHeight: 44,

    justifyContent: 'center',

    paddingHorizontal: 11,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 9,
  },

  readOnlyText: {
    color: COLORS.MGMT_TEXT,

    fontSize: 10,
    fontWeight: '700',
  },

  helpText: {
    color: COLORS.ACCOUNTS_EYEBROW,

    fontSize: 9,
    lineHeight: 15,

    marginTop: 7,
  },

  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    gap: 8,

    marginTop: 15,
  },

  secondaryButton: {
    minHeight: 42,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    gap: 5,

    paddingHorizontal: 12,

    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,

    borderRadius: 9,
  },

  secondaryButtonText: {
    color: COLORS.TEXT,

    fontSize: 10,
    fontWeight: '900',
  },

  submitButton: {
    minHeight: 42,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    gap: 6,

    paddingHorizontal: 13,

    backgroundColor: COLORS.MGMT_PRIMARY,

    borderRadius: 9,
  },

  submitButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 10,
    fontWeight: '900',
  },

  buttonDisabled: {
    opacity: 0.55,
  },
});
