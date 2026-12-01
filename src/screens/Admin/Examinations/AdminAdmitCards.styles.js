import { StyleSheet } from 'react-native';

import { COLORS } from '../../../theme/colors';

export { COLORS };

const BG = COLORS.BG;
const CARD = COLORS.CARD_LIGHT;
const CARD_DARK = COLORS.CARD_DARK;
const TEXT = COLORS.TEXT;
const MUTED = COLORS.TEXT_LIGHT;
const BORDER = COLORS.BORDER_ACCENT;
const PRIMARY = COLORS.PROFILE_ACTION;

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
    paddingHorizontal: 14,
    paddingTop: 14,
  },

  centeredScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BG,
  },

  loadingText: { color: MUTED, marginTop: 12 },

  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 15,
    backgroundColor: CARD,
    padding: 11,
    marginBottom: 10,
  },

  headerTextSection: { flex: 1, paddingRight: 8 },
  pageTitle: { color: TEXT, fontSize: 17, fontWeight: '900' },
  examinationName: { color: MUTED, fontSize: 10, lineHeight: 15, marginTop: 3 },

  downloadButton: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_SELECTED,
    borderRadius: 10,
    backgroundColor: COLORS.NOTIFY_AUTO_EVENT_SELECTED,
    paddingHorizontal: 10,
  },
  downloadButtonText: { color: TEXT, fontSize: 9, fontWeight: '900' },

  selectionCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    backgroundColor: COLORS.NOTIFY_FILTER_BG,
    padding: 10,
    marginBottom: 10,
  },
  selectAllRow: { flexDirection: 'row', alignItems: 'center' },

  checkbox: {
    width: 22,
    height: 22,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 5,
    backgroundColor: CARD_DARK,
    marginRight: 9,
  },
  checkboxSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: PRIMARY,
  },
  checkboxCheck: { color: COLORS.BUTTON_TEXT, fontSize: 13, fontWeight: '900' },
  selectAllText: { color: TEXT, fontSize: 11, fontWeight: '800' },
  selectedCount: { color: MUTED, fontSize: 9, marginTop: 8, marginLeft: 31 },
  listContent: { paddingBottom: 24 },
  emptyListContent: { flexGrow: 1 },

  candidateCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.EXAM_CANDIDATE_BORDER,
    borderRadius: 13,
    backgroundColor: COLORS.EXAM_CANDIDATE_BG,
    padding: 11,
    marginBottom: 8,
  },
  candidateCardSelected: {
    borderColor: COLORS.BORDER_SELECTED,
    backgroundColor: COLORS.ACCOUNTS_GROUP_SELECTED_BG,
  },
  candidateContent: { flex: 1 },
  candidateName: {
    color: TEXT,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '900',
  },
  metadataRow: { flexDirection: 'row', gap: 7, marginTop: 9 },
  metadataItem: {
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: COLORS.EXAM_METADATA_BG,
    paddingHorizontal: 8,
  },
  metadataLabel: { color: MUTED, fontSize: 8 },
  metadataValue: { color: TEXT, fontSize: 10, fontWeight: '800', marginTop: 3 },
  emptyState: {
    minHeight: 220,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: COLORS.EXAM_EMPTY_BG,
    padding: 24,
  },
  emptyStateTitle: { color: TEXT, fontSize: 15, fontWeight: '900' },
  emptyStateText: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    textAlign: 'center',
    marginTop: 6,
  },
  controlPressed: { opacity: 0.72 },
  controlDisabled: { opacity: 0.42 },
});
