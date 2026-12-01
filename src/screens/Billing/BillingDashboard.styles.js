import { COLORS as THEME_COLORS } from '../../theme/colors';
import { Platform, StatusBar, StyleSheet, Dimensions } from 'react-native';

export const COLORS = {
  ...THEME_COLORS,
  BG: THEME_COLORS.ADMISSION_BG,
  CARD: THEME_COLORS.MY_BILLS_CARD,
  CARD_SOFT: THEME_COLORS.MY_BILLS_CARD_SOFT,
  TEXT: THEME_COLORS.PROFILE_TEXT,
  MUTED: THEME_COLORS.MY_BILLS_MUTED,
  BORDER: THEME_COLORS.MY_BILLS_BORDER,
  BORDER_SOFT: THEME_COLORS.MY_BILLS_BORDER_SOFT,
  PRIMARY: THEME_COLORS.MY_BILLS_PRIMARY,
  CTA: THEME_COLORS.CTA,
  DANGER: THEME_COLORS.DANGER,
  WARNING_BG: THEME_COLORS.MY_BILLS_WARNING_BG,
  WARNING_TEXT: THEME_COLORS.MY_BILLS_WARNING_TEXT,
};

const {
  BG,
  CARD,
  CARD_SOFT,
  TEXT,
  MUTED,
  BORDER,
  BORDER_SOFT,
  PRIMARY,
  CTA,
  DANGER,
  WARNING_BG,
  WARNING_TEXT,
} = COLORS;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BG,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: MUTED,
    fontWeight: '600',
  },

  errorBox: {
    backgroundColor: COLORS.MY_BILLS_ERROR_BG,
    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_ERROR_BORDER,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
  },

  errorText: {
    color: COLORS.DANGER_LIGHT,
    fontSize: 14,
    fontWeight: '600',
  },

  tabBar: {
    flexDirection: 'row',
    backgroundColor: CARD,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER_SOFT,
  },

  tab: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    borderRadius: 10,
  },

  tabActive: {
    backgroundColor: COLORS.MY_BILLS_TAB_ACTIVE,
  },

  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: MUTED,
  },

  tabTextActive: {
    color: TEXT,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 10,
  },

  selectAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.MGMT_CARD,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_PRIMARY,
    gap: 8,
  },

  selectAllText: {
    fontSize: 14,
    fontWeight: '700',
    color: TEXT,
  },

  payBtn: {
    backgroundColor: COLORS.MY_BILLS_PAY_BG,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_PAY_BORDER,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  payBtnDisabled: {
    opacity: 0.55,
  },

  payText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 14,
    fontWeight: '800',
  },

  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 1.5,
    borderColor: BORDER,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: CARD_SOFT,
  },

  checkboxSelected: {
    backgroundColor: PRIMARY,
    borderColor: PRIMARY,
  },

  checkmark: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 13,
    fontWeight: '900',
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 110,
  },

  emptyState: {
    backgroundColor: CARD,
    margin: 16,
    padding: 42,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER_SOFT,
  },

  emptyText: {
    fontSize: 15,
    color: MUTED,
    fontWeight: '600',
  },

  billCard: {
    backgroundColor: CARD,
    borderRadius: 18,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: BORDER,
  },

  billCardSelected: {
    borderColor: PRIMARY,
    backgroundColor: COLORS.MY_BILLS_SELECTED,
  },

  billHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },

  billHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    gap: 12,
  },

  billHeaderText: {
    flex: 1,
  },

  billTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: TEXT,
    marginBottom: 3,
  },

  billSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.FIELD_LABEL,
    marginBottom: 5,
  },

  billDates: {
    fontSize: 12,
    color: COLORS.DANGER_LIGHT,
    lineHeight: 18,
    fontWeight: '600',
    marginTop: 2,
  },

  billDatesPaid: {
    color: COLORS.TEXT_LIGHT,
  },

  classLabel: {
    fontSize: 11,
    color: COLORS.TEXT_ACCENT,
    fontWeight: '700',
    marginTop: 4,
  },

  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },

  statusPillUnpaid: {
    backgroundColor: COLORS.MY_BILLS_UNPAID_BG,
    borderColor: COLORS.MY_BILLS_UNPAID_BORDER,
  },

  statusPillPaid: {
    backgroundColor: COLORS.MY_BILLS_PAID_BG,
    borderColor: COLORS.MY_BILLS_PAID_BORDER,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
  },

  statusTextUnpaid: {
    color: WARNING_TEXT,
  },

  statusTextPaid: {
    color: COLORS.SUCCESS_TEXT,
  },

  divider: {
    height: 1,
    backgroundColor: BORDER_SOFT,
    marginVertical: 14,
  },

  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 7,
  },

  itemLabel: {
    fontSize: 14,
    color: COLORS.MGMT_FORM_TEXT,
    flex: 1,
    paddingRight: 12,
    fontWeight: '500',
  },

  amountPill: {
    backgroundColor: COLORS.MY_BILLS_AMOUNT_BG,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_AMOUNT_BORDER,
  },

  amountText: {
    fontSize: 13,
    fontWeight: '800',
    color: TEXT,
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },

  totalLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: TEXT,
  },

  totalAmount: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.MY_BILLS_TOTAL_TEXT,
  },

  printBtn: {
    marginTop: 14,
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: COLORS.MY_BILLS_PRINT_BG,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_PRINT_BORDER,
  },

  printText: {
    fontSize: 14,
    color: COLORS.MY_BILLS_PRINT_TEXT,
    fontWeight: '800',
  },

  summaryBox: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: COLORS.MGMT_CARD,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_AMOUNT_BORDER,
  },

  summaryLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: MUTED,
    flex: 1,
    paddingRight: 12,
  },

  summaryAmount: {
    fontSize: 20,
    fontWeight: '900',
    color: TEXT,
  },

  pdfModalContainer: {
    flex: 1,
    backgroundColor: BG,
  },

  pdfHeader: {
    backgroundColor: BG,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 8 : 12,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_SOFT,
  },

  pdfHeaderTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: TEXT,
  },

  closeIcon: {
    fontSize: 28,
    color: TEXT,
  },

  pdfBody: {
    flex: 1,
    backgroundColor: COLORS.MY_BILLS_PDF_BG,
  },

  pdf: {
    flex: 1,
    width: Dimensions.get('window').width,
  },

  pdfFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: BORDER_SOFT,
    backgroundColor: BG,
  },

  downloadBtn: {
    backgroundColor: PRIMARY,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  downloadText: {
    color: TEXT,
    fontSize: 16,
    fontWeight: '800',
  },
  paymentOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: COLORS.MY_BILLS_OVERLAY,

    paddingHorizontal: 14,
    paddingVertical: 20,
  },

  paymentModal: {
    width: '100%',
    maxWidth: 430,
    maxHeight: '92%',

    backgroundColor: COLORS.MGMT_CARD,

    borderRadius: 20,

    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_MODAL_BORDER,

    overflow: 'hidden',
  },

  paymentHeader: {
    minHeight: 72,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 16,
    paddingVertical: 13,

    borderBottomWidth: 1,
    borderBottomColor: COLORS.MY_BILLS_DIVIDER,

    backgroundColor: COLORS.MY_BILLS_HEADER_BG,
  },

  paymentHeaderText: {
    flex: 1,
    paddingRight: 12,
  },

  paymentTitle: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 18,
    lineHeight: 22,

    fontWeight: '900',
  },

  paymentSubtitle: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 10,
    lineHeight: 15,

    marginTop: 4,
  },

  paymentCloseBtn: {
    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 12,

    backgroundColor: COLORS.DANGER,
  },

  paymentCloseText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 24,
    lineHeight: 26,

    fontWeight: '700',
  },

  paymentScroll: {
    flexGrow: 0,
  },

  paymentBody: {
    padding: 14,
    flexDirection: 'column',
  },

  paymentLoadingBox: {
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  paymentLoadingText: {
    color: COLORS.FIELD_LABEL,
    marginTop: 10,
    fontWeight: '600',
  },

  qrSection: {
    width: '100%',

    alignItems: 'center',

    backgroundColor: COLORS.MY_BILLS_INPUT_BG,

    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_INPUT_BORDER,

    borderRadius: 16,

    padding: 14,

    marginBottom: 12,
  },

  qrSectionTitle: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 15,
    fontWeight: '900',
  },

  qrSectionSubtitle: {
    color: COLORS.MY_BILLS_SECONDARY,

    fontSize: 10,
    lineHeight: 14,

    textAlign: 'center',

    marginTop: 3,
    marginBottom: 12,
  },

  qrBox: {
    width: 215,
    height: 215,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.WHITE,

    borderRadius: 15,

    padding: 12,
  },

  merchantCard: {
    width: '100%',

    alignItems: 'center',

    backgroundColor: COLORS.MY_BILLS_INNER,

    borderRadius: 10,

    paddingHorizontal: 10,
    paddingVertical: 8,

    marginTop: 11,
  },

  merchantName: {
    color: COLORS.PROFILE_TEXT,

    fontSize: 12,
    fontWeight: '800',
  },

  merchantVpa: {
    color: COLORS.TEXT_ACCENT,

    fontSize: 10,

    marginTop: 2,
  },

  upiAppButton: {
    width: '100%',
    minHeight: 46,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.ACTION,

    borderRadius: 11,

    marginTop: 10,
  },

  upiAppButtonText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 13,
    fontWeight: '900',
  },

  qrImage: {
    width: '100%',
    height: '100%',
  },

  merchantText: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 10,

    marginTop: 9,
  },

  paymentForm: {
    width: '100%',

    backgroundColor: COLORS.MY_BILLS_INPUT_BG,

    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_INPUT_BORDER,

    borderRadius: 16,

    padding: 13,
  },

  paymentSummaryCard: {
    alignItems: 'center',

    backgroundColor: COLORS.CARD_DARK,

    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_INPUT_BORDER,

    borderRadius: 14,

    paddingHorizontal: 14,
    paddingVertical: 12,

    marginBottom: 12,
  },

  paymentSummaryLabel: {
    color: COLORS.MY_BILLS_SECONDARY,

    fontSize: 10,
    fontWeight: '700',
  },

  paymentSummaryAmount: {
    color: COLORS.TEXT,

    fontSize: 26,
    lineHeight: 32,

    fontWeight: '900',

    marginTop: 3,
  },

  paymentSelectedText: {
    color: COLORS.TEXT_ACCENT,

    fontSize: 10,
    fontWeight: '700',

    marginTop: 2,
  },

  transactionBox: {
    backgroundColor: COLORS.MY_BILLS_INNER,

    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_DIVIDER,

    borderRadius: 11,

    padding: 11,

    marginBottom: 13,
  },

  transactionLabel: {
    color: COLORS.MUTED,

    fontSize: 9,
    fontWeight: '700',

    marginBottom: 5,
  },

  transactionValue: {
    color: COLORS.MY_BILLS_DETAIL_TEXT,

    fontSize: 11,
    lineHeight: 16,

    fontWeight: '700',
  },

  paymentInputLabel: {
    color: COLORS.MGMT_FORM_TEXT,

    fontSize: 11,
    fontWeight: '800',

    marginBottom: 7,
  },

  optionalText: {
    color: COLORS.MUTED,
    fontWeight: '500',
  },

  paymentInput: {
    width: '100%',
    minHeight: 46,

    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_MODAL_BORDER,

    borderRadius: 11,

    backgroundColor: COLORS.MY_BILLS_INNER,

    color: COLORS.TEXT,

    fontSize: 13,

    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  paymentInputError: {
    borderColor: COLORS.DANGER,
  },

  paymentHintBox: {
    backgroundColor: COLORS.MY_BILLS_HINT_BG,

    borderRadius: 10,

    padding: 10,

    marginTop: 10,
  },

  paymentHintText: {
    color: COLORS.TEXT_LIGHT,

    fontSize: 10,
    lineHeight: 15,
  },

  paymentActionRow: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 14,
  },

  paymentCancelBtn: {
    flex: 1,

    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_MODAL_BORDER,

    borderRadius: 11,

    backgroundColor: COLORS.MY_BILLS_INNER,

    marginRight: 8,
  },

  paymentCancelText: {
    color: COLORS.MGMT_FORM_TEXT,

    fontSize: 12,
    fontWeight: '800',
  },

  paymentSubmitBtn: {
    flex: 1.4,

    minHeight: 44,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 11,

    backgroundColor: COLORS.ACTION,
  },

  paymentSubmitBtnDisabled: {
    opacity: 0.5,
  },

  paymentSubmitText: {
    color: COLORS.BUTTON_TEXT,

    fontSize: 12,
    fontWeight: '900',
  },

  paymentErrorBox: {
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.DANGER,
    backgroundColor: COLORS.MY_BILLS_ERROR_PANEL,
  },

  paymentErrorText: {
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: '600',
  },

  paymentRefText: {
    marginTop: 6,
    fontSize: 12,
    color: COLORS.DANGER_LIGHT,
    fontWeight: '800',
  },

  paymentRefTextPaid: {
    color: COLORS.SUCCESS_TEXT,
  },

  checkboxDisabled: {
    backgroundColor: COLORS.BORDER,
    borderColor: COLORS.PLACEHOLDER,
    opacity: 0.6,
  },

  actionSection: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: 10,
  },

  selectAllBtn: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: COLORS.MGMT_CARD,

    paddingHorizontal: 12,

    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_PRIMARY,

    gap: 8,
  },

  couponSection: {
    flex: 1,
    minWidth: 140,
  },

  couponLabel: {
    color: COLORS.MY_BILLS_MUTED,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 6,
  },

  couponInput: {
    minHeight: 46,

    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_AMOUNT_BORDER,

    borderRadius: 10,

    backgroundColor: COLORS.MY_BILLS_AMOUNT_BG,

    color: COLORS.PROFILE_TEXT,

    fontSize: 13,

    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  payBtn: {
    minHeight: 46,

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: COLORS.MY_BILLS_PAY_BG,

    paddingHorizontal: 16,

    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.MY_BILLS_PAY_BORDER,
  },

  payText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 13,
    fontWeight: '800',
  },

  paidDownloadActions: {
    marginTop: 12,
    gap: 9,
  },

  paidDownloadButton: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: COLORS.BORDER_ACCENT,
    borderRadius: 10,
    backgroundColor: COLORS.CARD_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  billDownloadButton: {
    backgroundColor: COLORS.PROFILE_ACTION,
    borderColor: COLORS.ACTION,
  },

  paidDownloadButtonText: {
    color: COLORS.BUTTON_TEXT,
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
  },

  secondaryDownloadButtonText: {
    color: COLORS.MY_BILLS_DOWNLOAD_TEXT,
  },

  downloadDisabled: {
    opacity: 0.45,
  },
  unpaidDownloadActions: {
    marginTop: 12,
    gap: 9,
  },

  continuePaymentButton: {
    backgroundColor: COLORS.PROFILE_ACTION,
    borderColor: COLORS.ACTION,
  },
});

export default styles;
