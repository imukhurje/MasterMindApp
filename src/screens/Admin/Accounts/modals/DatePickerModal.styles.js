import { StyleSheet } from 'react-native';

import { COLORS } from '../../../../theme/colors';

export { COLORS };

export default StyleSheet.create({
  calendarBackdrop: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.REORDER_OVERLAY,

    paddingHorizontal: 16,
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

    paddingLeft: 15,
    paddingRight: 10,
    paddingVertical: 11,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.MGMT_BORDER,
  },

  headerText: {
    flex: 1,
    paddingRight: 10,
  },

  calendarTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 16,
    fontWeight: '900',
  },

  calendarSubtitle: {
    color: COLORS.MGMT_MUTED,

    fontSize: 10,

    marginTop: 3,
  },

  calendarClose: {
    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.DANGER,

    borderRadius: 10,
  },
});
