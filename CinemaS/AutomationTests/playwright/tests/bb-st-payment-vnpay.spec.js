const { test, expect } = require('@playwright/test');
const { getEnv, readPlaywrightData } = require('../utils/data-resolver');
const { loginByUi } = require('../utils/auth-helper');
const {
  createPendingInvoice,
  createPaymentUrl,
  applyPromotion,
  getByUrl
} = require('../utils/api-client');
const { buildReturnVnpayPath } = require('../utils/vnpay-signature');
const { upsertReportRows } = require('../utils/report-writer');

const env = getEnv();
const data = readPlaywrightData();
const caseMap = new Map(data.paymentCases.map((item) => [item.id, item]));
const runResults = [];
let sharedPendingInvoiceId = null;

const getCase = (id) => {
  const found = caseMap.get(id);
  if (!found) {
    throw new Error(`Missing testcase definition ${id} in data/testdata.playwright.json`);
  }
  return found;
};

const pushResult = (caseData, status, actualText) => {
  runResults.push({
    id: caseData.id,
    feature: caseData.feature,
    description: caseData.description,
    inputText: caseData.report.inputText,
    expectedText: caseData.report.expectedText,
    actualText,
    status
  });
};

const nowAsVnpDate = () => {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, '0');
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
};

const requireSeatConfig = () => Boolean(env.PW_VALID_SHOWTIME_ID && env.PW_VALID_SEAT_ID);

const ensureSharedPendingInvoice = async (apiRequestContext) => {
  if (sharedPendingInvoiceId) {
    return sharedPendingInvoiceId;
  }

  sharedPendingInvoiceId = await createPendingInvoice(
    apiRequestContext,
    env.PW_VALID_SHOWTIME_ID,
    env.PW_VALID_SEAT_ID
  );
  return sharedPendingInvoiceId;
};

test.describe('Playwright Black-box - BB-ST Payment VNPay', () => {
  test.beforeEach(async ({ page }) => {
    await loginByUi(page, env);
  });

  test.afterAll(async () => {
    upsertReportRows(runResults);
  });

  test('[BB-ST-01] Tạo liên kết thanh toán VNPay thành công', async ({ page }) => {
    const caseData = getCase('BB-ST-01');
    test.skip(!requireSeatConfig(), 'Thiếu PW_VALID_SHOWTIME_ID hoặc PW_VALID_SEAT_ID');

    try {
      const invoiceId = await ensureSharedPendingInvoice(page.request);
      const createResponse = await createPaymentUrl(page.request, invoiceId);

      expect(createResponse.success).toBe(caseData.expected.success);
      expect(createResponse.paymentUrl).toContain('vnp');
      pushResult(caseData, 'Pass', `Tạo liên kết thanh toán thành công cho hóa đơn ${invoiceId}`);
    } catch (error) {
      pushResult(caseData, 'Fail', `Không tạo được liên kết thanh toán. Chi tiết: ${error.message}`);
      throw error;
    }
  });

  test('[BB-ST-03] Callback sai chữ ký không được cập nhật đã thanh toán', async ({ page }) => {
    const caseData = getCase('BB-ST-03');
    test.skip(!requireSeatConfig(), 'Thiếu PW_VALID_SHOWTIME_ID hoặc PW_VALID_SEAT_ID');

    try {
      const invoiceId = await ensureSharedPendingInvoice(page.request);
      const callbackPath = buildReturnVnpayPath(
        {
          vnp_TxnRef: invoiceId,
          vnp_ResponseCode: '00',
          vnp_TransactionStatus: '00',
          vnp_TransactionNo: `PW${Date.now()}`,
          vnp_BankCode: 'NCB',
          vnp_PayDate: nowAsVnpDate(),
          vnp_Amount: '100000'
        },
        env.PW_VNP_HASH_SECRET || 'UNUSED',
        true
      );
      await getByUrl(page.request, callbackPath);

      const applyResponse = await applyPromotion(page.request, invoiceId, 'FAKECODE');
      expect(String(applyResponse.message || '')).toContain(caseData.expected.applyPromotionMessageIncludes);
      pushResult(caseData, 'Pass', `Callback sai chữ ký không làm hóa đơn ${invoiceId} chuyển sang đã thanh toán`);
    } catch (error) {
      pushResult(caseData, 'Fail', `Hệ thống xử lý sai với callback chữ ký lỗi. Chi tiết: ${error.message}`);
      throw error;
    }
  });

  test('[BB-ST-04] Callback response thất bại không được cập nhật đã thanh toán', async ({ page }) => {
    const caseData = getCase('BB-ST-04');
    test.skip(!requireSeatConfig(), 'Thiếu PW_VALID_SHOWTIME_ID hoặc PW_VALID_SEAT_ID');
    test.skip(!env.PW_VNP_HASH_SECRET, 'Thiếu PW_VNP_HASH_SECRET để tạo chữ ký hợp lệ');

    try {
      const invoiceId = await ensureSharedPendingInvoice(page.request);
      const callbackPath = buildReturnVnpayPath(
        {
          vnp_TxnRef: invoiceId,
          vnp_ResponseCode: '07',
          vnp_TransactionStatus: '02',
          vnp_TransactionNo: `PW${Date.now()}`,
          vnp_BankCode: 'NCB',
          vnp_PayDate: nowAsVnpDate(),
          vnp_Amount: '100000'
        },
        env.PW_VNP_HASH_SECRET,
        false
      );
      await getByUrl(page.request, callbackPath);

      const applyResponse = await applyPromotion(page.request, invoiceId, 'FAKECODE');
      expect(String(applyResponse.message || '')).toContain(caseData.expected.applyPromotionMessageIncludes);
      pushResult(caseData, 'Pass', `Callback thất bại không làm hóa đơn ${invoiceId} chuyển sang đã thanh toán`);
    } catch (error) {
      pushResult(caseData, 'Fail', `Hệ thống xử lý sai với callback mã phản hồi thất bại. Chi tiết: ${error.message}`);
      throw error;
    }
  });

  test('[BB-ST-05] Từ chối áp mã giảm giá cho hóa đơn đã thanh toán', async ({ page }) => {
    const caseData = getCase('BB-ST-05');
    test.skip(!requireSeatConfig(), 'Thiếu PW_VALID_SHOWTIME_ID hoặc PW_VALID_SEAT_ID');
    test.skip(!env.PW_VNP_HASH_SECRET, 'Thiếu PW_VNP_HASH_SECRET để tạo callback thành công');

    try {
      const invoiceId = await ensureSharedPendingInvoice(page.request);
      const callbackPath = buildReturnVnpayPath(
        {
          vnp_TxnRef: invoiceId,
          vnp_ResponseCode: '00',
          vnp_TransactionStatus: '00',
          vnp_TransactionNo: `PW${Date.now()}`,
          vnp_BankCode: 'NCB',
          vnp_PayDate: nowAsVnpDate(),
          vnp_Amount: '100000'
        },
        env.PW_VNP_HASH_SECRET,
        false
      );
      await getByUrl(page.request, callbackPath);

      const applyResponse = await applyPromotion(page.request, invoiceId, 'SALE20');
      expect(String(applyResponse.message || '')).toContain(caseData.expected.applyPromotionMessageIncludes);
      pushResult(caseData, 'Pass', `Hệ thống từ chối áp mã khuyến mãi cho hóa đơn ${invoiceId} đã thanh toán`);
    } catch (error) {
      pushResult(caseData, 'Fail', `Không xác nhận được hành vi từ chối áp mã trên hóa đơn đã thanh toán. Chi tiết: ${error.message}`);
      throw error;
    }
  });

  test('[BB-ST-02] Callback VNPay thành công cập nhật hóa đơn đã thanh toán', async ({ page }) => {
    const caseData = getCase('BB-ST-02');
    test.skip(!requireSeatConfig(), 'Thiếu PW_VALID_SHOWTIME_ID hoặc PW_VALID_SEAT_ID');
    test.skip(!env.PW_VNP_HASH_SECRET, 'Thiếu PW_VNP_HASH_SECRET để tạo chữ ký hợp lệ');

    try {
      const invoiceId = await ensureSharedPendingInvoice(page.request);
      const callbackPath = buildReturnVnpayPath(
        {
          vnp_TxnRef: invoiceId,
          vnp_ResponseCode: '00',
          vnp_TransactionStatus: '00',
          vnp_TransactionNo: `PW${Date.now()}`,
          vnp_BankCode: 'NCB',
          vnp_PayDate: nowAsVnpDate(),
          vnp_Amount: '100000'
        },
        env.PW_VNP_HASH_SECRET,
        false
      );
      await getByUrl(page.request, callbackPath);

      const applyResponse = await applyPromotion(page.request, invoiceId, 'SALE20');
      expect(String(applyResponse.message || '')).toContain(caseData.expected.applyPromotionMessageIncludes);
      pushResult(caseData, 'Pass', `Callback thành công, hóa đơn ${invoiceId} đã chuyển sang trạng thái đã thanh toán`);
    } catch (error) {
      pushResult(caseData, 'Fail', `Không xác nhận được trạng thái thanh toán sau callback thành công. Chi tiết: ${error.message}`);
      throw error;
    }
  });
});
