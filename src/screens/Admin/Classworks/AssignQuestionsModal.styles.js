import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';

export { COLORS };

const { CARD, INPUT, TEXT, MUTED, BORDER, PRIMARY } = COLORS;

export default StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.CLASSWORK_MODAL_OVERLAY || 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 30,
  },

  modalCard: {
    width: '100%',
    maxHeight: '92%',
    minHeight: '65%',
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    padding: 15,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },

  headerInfo: {
    flex: 1,
  },

  title: {
    color: TEXT,
    fontSize: 17,
    fontWeight: '900',
  },

  subtitle: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  closeButton: {
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
    backgroundColor: INPUT,
  },

  closeButtonText: {
    color: TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  scroll: {
    flexShrink: 1,
  },

  content: {
    padding: 14,
    paddingBottom: 24,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 9,
  },

  searchInput: {
    minHeight: 46,
    backgroundColor: INPUT,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 12,
    color: TEXT,
  },

  divider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 17,
    opacity: 0.65,
  },

  loader: {
    paddingVertical: 22,
  },

  emptyText: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 19,
    marginVertical: 12,
  },

  questionRow: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
    padding: 10,
    backgroundColor: INPUT,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
  },

  questionText: {
    flex: 1,
    minWidth: 0,
    color: TEXT,
    fontSize: 11,
    lineHeight: 17,
    fontWeight: '600',
  },

  addButton: {
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
    backgroundColor: CARD,
  },

  addButtonText: {
    color: TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  countText: {
    color: MUTED,
    fontSize: 11,
    marginBottom: 13,
  },

  marksInput: {
    width: 49,
    minHeight: 38,
    paddingVertical: 5,
    paddingHorizontal: 5,
    textAlign: 'center',
    color: TEXT,
    fontSize: 12,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 8,
  },

  removeButton: {
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderRadius: 9,
    backgroundColor: COLORS.CLASSWORK_REMOVE_BG || COLORS.DANGER || '#EF4444',
  },

  removeButtonText: {
    color: COLORS.BUTTON_TEXT || '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },

  errorContainer: {
    paddingVertical: 12,
  },

  errorText: {
    color: COLORS.DANGER_TEXT || '#EF4444',
    fontSize: 11,
    lineHeight: 17,
  },

  retryText: {
    color: PRIMARY,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 9,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 9,
    padding: 12,
    backgroundColor: CARD,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },

  cancelButton: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: INPUT,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 9,
  },

  cancelButtonText: {
    color: TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  saveButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 12,
    borderRadius: 9,
    backgroundColor: PRIMARY,
  },

  saveButtonText: {
    color: COLORS.BUTTON_TEXT || '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },

  disabledButton: {
    opacity: 0.5,
  },
});
