import { StyleSheet } from 'react-native';

import { COLORS as THEME_COLORS } from '../../../../theme/colors';

// Map common theme colors to existing component colors
const COLORS = {
  ...THEME_COLORS,

  CARD_DARK: THEME_COLORS.MATERIAL_CARD_DARK,
  PANEL: THEME_COLORS.SELECT_SUGGESTION_BG,

  TEXT: THEME_COLORS.TEXT,
  MUTED: THEME_COLORS.MATERIAL_ITEM_MUTED,

  BORDER: THEME_COLORS.BORDER_ACCENT,

  BLUE: THEME_COLORS.MATERIAL_ACTION,
  RED: THEME_COLORS.MATERIAL_ITEM_DELETE_BG,
};

export const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.CARD_DARK,
    borderWidth: 1,
    borderColor: COLORS.MATERIAL_ITEM_BORDER,
    borderRadius: 14,
    overflow: 'hidden',
  },

  cardActive: {
    borderWidth: 2,
    borderColor: COLORS.BLUE,
    opacity: 0.96,

    elevation: 8,

    shadowColor: COLORS.SHADOW,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  cardRow: {
    minHeight: 96,
    flexDirection: 'row',
    alignItems: 'center',
  },

  cardRowCompact: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },

  dragTouchArea: {
    flex: 1,
    minHeight: 96,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },

  dragTouchAreaCompact: {
    alignItems: 'flex-start',
  },

  dragTouchAreaPressed: {
    backgroundColor: COLORS.MATERIAL_ITEM_PRESSED,
  },

  dragTouchAreaActive: {
    backgroundColor: COLORS.SELECT_SUGGESTION_PRESSED,
  },

  dragTouchAreaDisabled: {
    opacity: 0.55,
  },

  materialIconContainer: {
    width: 45,
    height: 45,
    borderRadius: 11,
    backgroundColor: COLORS.PANEL,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  materialIcon: {
    fontSize: 22,
  },

  materialInfo: {
    flex: 1,
    minWidth: 0,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  materialTitle: {
    flex: 1,
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '800',
    paddingRight: 10,
  },

  materialMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 6,
  },

  materialType: {
    color: COLORS.MATERIAL_ITEM_TYPE,
    fontSize: 10,
    fontWeight: '800',
  },

  materialSize: {
    color: COLORS.MUTED,
    fontSize: 10,
    marginLeft: 4,
  },

  previewLabel: {
    color: COLORS.MATERIAL_ITEM_PREVIEW,
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 8,
  },

  externalUrl: {
    color: COLORS.EDITOR_SLUG,
    fontSize: 10,
    marginTop: 5,
  },

  dragHandleIndicator: {
    width: 30,
    height: 28,
    borderRadius: 7,
    backgroundColor: COLORS.PANEL,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  dragHandleIndicatorText: {
    color: COLORS.MUTED,
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 19,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingRight: 12,
  },

  mobileActions: {
    borderTopWidth: 1,
    borderTopColor: COLORS.MATERIAL_ITEM_BORDER,
    padding: 10,
    alignItems: 'flex-end',
  },

  editButton: {
    minWidth: 67,
    height: 40,
    backgroundColor: COLORS.MATERIAL_ITEM_EDIT_BG,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },

  deleteButton: {
    minWidth: 75,
    height: 40,
    backgroundColor: COLORS.RED,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },

  actionButtonText: {
    color: COLORS.TEXT,
    fontSize: 12,
    fontWeight: '800',
  },

  deleteButtonText: {
    color: COLORS.BUTTON_TEXT,
  },

  actionButtonDisabled: {
    opacity: 0.4,
  },

  buttonPressed: {
    opacity: 0.75,
  },
});
