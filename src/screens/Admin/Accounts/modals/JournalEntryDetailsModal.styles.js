import { StyleSheet } from 'react-native';

import { COLORS } from '../../../../theme/colors';

export { COLORS };

export default StyleSheet.create({
  backdrop: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ACCOUNTS_GROUP_OVERLAY,

    paddingHorizontal: 16,
    paddingVertical: 28,
  },

  modal: {
    width: '100%',
    maxHeight: '84%',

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

    fontSize: 11,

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
    flexDirection: 'row',
    flexWrap: 'wrap',

    gap: 9,
  },

  detailBox: {
    width: '48%',

    minHeight: 78,

    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 12,

    padding: 11,
  },

  detailLabel: {
    color: COLORS.MGMT_MUTED,

    fontSize: 9,
  },

  detailValue: {
    color: COLORS.MGMT_TEXT,

    fontSize: 11,
    lineHeight: 17,

    fontWeight: '700',

    marginTop: 7,
  },

  linesCard: {
    backgroundColor: COLORS.MGMT_CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MGMT_BORDER_SOFT,

    borderRadius: 12,

    padding: 12,

    marginTop: 10,
  },

  linesTitle: {
    color: COLORS.MGMT_TEXT,

    fontSize: 12,
    fontWeight: '800',

    marginBottom: 9,
  },

  lineItem: {
    flexDirection: 'row',

    gap: 6,

    marginBottom: 7,
  },

  lineNumber: {
    color: COLORS.MGMT_TEXT,

    fontSize: 10,
    fontWeight: '900',
  },

  lineBody: {
    flex: 1,
  },

  lineText: {
    color: COLORS.MGMT_TEXT,

    fontSize: 10,
    lineHeight: 16,
  },

  lineDescription: {
    color: COLORS.MGMT_MUTED,

    fontSize: 9,
    lineHeight: 14,

    marginTop: 2,
  },

  emptyText: {
    color: COLORS.MGMT_MUTED,

    fontSize: 10,
  },
});
