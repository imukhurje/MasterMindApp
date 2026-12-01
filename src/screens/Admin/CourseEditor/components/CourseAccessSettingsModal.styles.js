import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../../theme/colors';

// Map common theme colors to existing modal colors
export const COLORS = {
  ...THEME_COLORS,

  OVERLAY: THEME_COLORS.ACCESS_OVERLAY,

  CARD: THEME_COLORS.COURSE_MODAL_CARD,

  HEADER: THEME_COLORS.COURSE_MODAL_HEADER,

  INNER: THEME_COLORS.ACCESS_INNER,

  TEXT: THEME_COLORS.TEXT,

  MUTED: THEME_COLORS.COURSE_MODAL_MUTED,

  BORDER: THEME_COLORS.BORDER_ACCENT,

  BORDER_SOFT: THEME_COLORS.EDITOR_DIVIDER,

  BLUE: THEME_COLORS.COURSE_MODAL_ACTION,

  BLUE_LIGHT: THEME_COLORS.ACCESS_BLUE_LIGHT,

  GREEN: THEME_COLORS.CTA,

  ERROR: THEME_COLORS.DANGER_LIGHT,

  ERROR_BG: THEME_COLORS.COURSE_MODAL_ERROR_BG,

  ERROR_BORDER: THEME_COLORS.DANGER,
};

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
  },

  modalCard: {
    width: '100%',
    maxWidth: 900,
    maxHeight: '92%',

    backgroundColor: COLORS.CARD,

    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 18,
    overflow: 'hidden',

    elevation: 12,

    shadowColor: COLORS.SHADOW,

    shadowOffset: {
      width: 0,
      height: 8,
    },

    shadowOpacity: 0.36,
    shadowRadius: 18,
  },

  modalCardMobile: {
    maxHeight: '96%',
  },

  /*
   * Header
   */

  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    backgroundColor: COLORS.HEADER,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER_SOFT,

    paddingHorizontal: 16,
    paddingVertical: 15,
  },

  headerText: {
    flex: 1,
    minWidth: 0,
    paddingRight: 12,
  },

  title: {
    color: COLORS.TEXT,
    fontSize: 18,
    fontWeight: '900',
  },

  subtitle: {
    color: COLORS.MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  closeButton: {
    width: 42,
    height: 42,
    borderRadius: 11,

    backgroundColor: COLORS.ACCESS_CLOSE_BG,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    alignItems: 'center',
    justifyContent: 'center',
  },

  closeButtonText: {
    color: COLORS.TEXT,
    fontSize: 25,
    lineHeight: 27,
    fontWeight: '500',
  },

  /*
   * Scroll content
   */

  scrollView: {
    flexGrow: 0,
  },

  scrollContent: {
    padding: 14,
    gap: 14,
  },

  section: {
    backgroundColor: COLORS.ACCESS_SECTION_BG,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 15,
    padding: 14,
  },

  sectionTitle: {
    color: COLORS.TEXT,
    fontSize: 15,
    fontWeight: '900',
  },

  sectionDescription: {
    color: COLORS.MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  optionsContainer: {
    marginTop: 13,
    gap: 10,
  },

  /*
   * Radio cards
   */

  optionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    minHeight: 78,

    backgroundColor: COLORS.INNER,

    borderWidth: 1,
    borderColor: COLORS.BORDER_SOFT,

    borderRadius: 12,
    padding: 13,
  },

  optionCardSelected: {
    borderColor: COLORS.BLUE_LIGHT,
    backgroundColor: COLORS.ACCESS_OPTION_SELECTED_BG,
  },

  optionCardPressed: {
    opacity: 0.8,
  },

  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,

    borderWidth: 1,
    borderColor: COLORS.ACCESS_RADIO_BORDER,

    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 2,
    marginRight: 11,
    flexShrink: 0,
  },

  radioOuterSelected: {
    borderColor: COLORS.BLUE_LIGHT,
  },

  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,

    backgroundColor: COLORS.BLUE_LIGHT,
  },

  optionContent: {
    flex: 1,
    minWidth: 0,
  },

  optionTitle: {
    color: COLORS.TEXT,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '900',
  },

  optionDescription: {
    color: COLORS.MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },

  /*
   * Assignment info
   */

  assignmentInfo: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 11,

    backgroundColor: COLORS.CARD_DARK,

    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },

  assignmentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,

    backgroundColor: COLORS.CHECKBOX_BORDER,

    marginRight: 7,
  },

  assignmentDotEnabled: {
    backgroundColor: COLORS.GREEN,
  },

  assignmentInfoText: {
    flex: 1,
    color: COLORS.MUTED,
    fontSize: 9,
    lineHeight: 14,
  },

  /*
   * Footer
   */

  footer: {
    minHeight: 68,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    gap: 10,

    backgroundColor: COLORS.HEADER,

    borderTopWidth: 1,
    borderTopColor: COLORS.BORDER_SOFT,

    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  footerMobile: {
    flexDirection: 'column-reverse',
    alignItems: 'stretch',
  },

  footerButtonMobile: {
    width: '100%',
  },

  saveButton: {
    minHeight: 44,
    minWidth: 140,

    backgroundColor: COLORS.BLUE,

    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },

  saveButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '900',
  },

  resetButton: {
    minHeight: 44,

    borderWidth: 1,
    borderColor: COLORS.BORDER,

    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },

  resetButtonText: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: '800',
  },

  /*
   * Loading / Error
   */

  loadingContainer: {
    minHeight: 280,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  loadingText: {
    color: COLORS.MUTED,
    fontSize: 11,
    marginTop: 10,
  },

  errorContainer: {
    margin: 14,

    backgroundColor: COLORS.ERROR_BG,

    borderWidth: 1,
    borderColor: COLORS.ERROR_BORDER,

    borderRadius: 12,
    padding: 15,
    alignItems: 'flex-start',
  },

  errorTitle: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  errorText: {
    color: COLORS.ERROR,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
    marginBottom: 12,
  },

  retryButton: {
    minHeight: 41,

    backgroundColor: COLORS.BLUE,

    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  retryButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 11,
    fontWeight: '900',
  },

  buttonPressed: {
    opacity: 0.75,
  },

  disabled: {
    opacity: 0.4,
  },

  /*
   * Offline Viewing
   */

  offlineViewingCard: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: COLORS.INNER,

    borderWidth: 1,
    borderColor: COLORS.BORDER_SOFT,

    borderRadius: 12,
    padding: 13,
    marginTop: 13,
    gap: 12,
  },

  offlineViewingContent: {
    flex: 1,
    minWidth: 0,
  },

  offlineViewingTitle: {
    color: COLORS.TEXT,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '900',
  },

  offlineViewingDescription: {
    color: COLORS.MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },
});
