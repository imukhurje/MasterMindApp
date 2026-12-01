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
    paddingVertical: 30,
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
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  headerText: {
    flex: 1,
    paddingRight: 12,
  },

  title: {
    color: COLORS.MGMT_TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  subtitle: {
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 11,
    lineHeight: 17,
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
    paddingBottom: 18,
  },

  label: {
    color: COLORS.ACCOUNTS_EYEBROW,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 11,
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
    fontSize: 12,
  },

  descriptionInput: {
    minHeight: 74,
    paddingTop: 11,
    textAlignVertical: 'top',
  },

  selectButton: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.MGMT_CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,
    borderRadius: 9,
    paddingHorizontal: 11,
  },

  selectText: {
    flex: 1,
    color: COLORS.MGMT_TEXT,
    fontSize: 12,
    fontWeight: '700',
  },

  placeholderText: {
    flex: 1,
    color: COLORS.MGMT_EMPTY_ICON,
    fontSize: 12,
  },

  disabledField: {
    opacity: 0.5,
  },

  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 9,
    backgroundColor: COLORS.MGMT_CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,
    borderRadius: 9,
    padding: 10,
  },

  infoText: {
    flex: 1,
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 10,
    lineHeight: 16,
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
    fontSize: 12,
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
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 9,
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

  submitDisabled: {
    opacity: 0.4,
  },

  submitText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  selectionModal: {
    width: '100%',
    maxHeight: '70%',
    backgroundColor: COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 16,
    overflow: 'hidden',
  },

  selectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  selectionTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 16,
    fontWeight: '900',
  },

  smallClose: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.DANGER,
    borderRadius: 9,
  },

  selectionItem: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.ACCOUNTS_DIVIDER_30,
  },

  selectionItemText: {
    flex: 1,
    color: COLORS.MGMT_TEXT,
    fontSize: 12,
    fontWeight: '700',
  },

  calendarModal: {
    width: '100%',
    maxWidth: 430,
    backgroundColor: COLORS.ADMISSION_LIST_FILTER_BG,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 16,
    overflow: 'hidden',
  },

  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  calendarTitle: {
    color: COLORS.MGMT_TEXT,
    fontSize: 15,
    fontWeight: '900',
  },
});
