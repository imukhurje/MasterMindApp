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
    paddingVertical: 40,
  },

  modal: {
    width: '100%',
    maxHeight: '74%',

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

    padding: 15,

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

    fontSize: 12,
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
    paddingBottom: 24,
  },

  grid: {
    gap: 10,
  },

  detailBox: {
    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 12,

    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  label: {
    color: COLORS.MGMT_MUTED,

    fontSize: 10,
  },

  value: {
    color: COLORS.MGMT_TEXT,

    fontSize: 13,
    lineHeight: 19,

    fontWeight: '700',

    marginTop: 7,
  },
});
