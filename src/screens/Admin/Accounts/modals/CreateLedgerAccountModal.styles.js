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
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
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

  row: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 10,
  },

  field: {
    flex: 1,
  },

  selectButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 7,
    paddingHorizontal: 11,
    backgroundColor: COLORS.MGMT_CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER,
    borderRadius: 9,
  },

  selectText: {
    flex: 1,
    color: COLORS.MGMT_TEXT,
    fontSize: 11,
    fontWeight: '700',
  },

  placeholderText: {
    flex: 1,
    color: COLORS.MGMT_EMPTY_ICON,
    fontSize: 11,
  },

  helpText: {
    color: COLORS.MGMT_MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 20,
  },

  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },

  secondaryButton: {
    minHeight: 43,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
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
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 14,
    backgroundColor: COLORS.MGMT_PRIMARY,
    borderRadius: 9,
  },

  submitDisabled: {
    opacity: 0.55,
  },

  submitText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 10,
    fontWeight: '900',
  },

  selectionBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.ACCOUNTS_GROUP_OVERLAY,
    paddingHorizontal: 20,
  },

  selectionModal: {
    width: '100%',
    maxHeight: '70%',
    backgroundColor: COLORS.MGMT_CARD,
    borderWidth: 1,
    borderColor: COLORS.ADMISSION_CONTROL_BORDER,
    borderRadius: 14,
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
    fontSize: 15,
    fontWeight: '900',
  },

  selectionClose: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.DANGER,
    borderRadius: 8,
  },

  selectionOption: {
    minHeight: 53,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.MGMT_DIVIDER_SOFT,
  },

  selectionOptionActive: {
    backgroundColor: COLORS.NOTIFY_ROW_SELECTED,
  },

  selectionOptionText: {
    color: COLORS.MGMT_TEXT_SECONDARY,
    fontSize: 11,
    fontWeight: '800',
  },

  selectionOptionTextActive: {
    color: COLORS.MGMT_ACCENT,
  },

  selectionOptionCaption: {
    color: COLORS.MGMT_MUTED,
    fontSize: 9,
    marginTop: 3,
  },
});
