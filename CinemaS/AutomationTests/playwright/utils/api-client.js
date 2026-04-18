const postJson = async (apiRequestContext, endpoint, payload) => {
  const response = await apiRequestContext.post(endpoint, {
    data: payload
  });

  if (!response.ok()) {
    const status = response.status();
    const rawBody = await response.text().catch(() => '');
    throw new Error(`POST ${endpoint} failed with HTTP ${status}. Response body: ${rawBody}`);
  }

  return response.json();
};

const getByUrl = async (apiRequestContext, url) => {
  const response = await apiRequestContext.get(url);
  if (!response.ok()) {
    const status = response.status();
    const rawBody = await response.text().catch(() => '');
    throw new Error(`GET ${url} failed with HTTP ${status}. Response body: ${rawBody}`);
  }

  return response;
};

const createPendingInvoice = async (apiRequestContext, showTimeId, seatId, snackId) => {
  const payload = {
    showTimeId,
    seatIds: [seatId]
  };

  if (snackId) {
    payload.snacks = [{ snackId, quantity: 1 }];
  }

  const json = await postJson(apiRequestContext, '/Booking/BookSeats', payload);
  if (!json.success || !json.invoiceId) {
    throw new Error(`Failed to create pending invoice. Response: ${JSON.stringify(json)}`);
  }

  return json.invoiceId;
};

const createPaymentUrl = async (apiRequestContext, invoiceId) => {
  return postJson(apiRequestContext, '/Payment/Create', {
    orderId: invoiceId,
    amount: 0,
    orderInfo: `Playwright ${invoiceId}`
  });
};

const applyPromotion = async (apiRequestContext, invoiceId, code) => {
  return postJson(apiRequestContext, '/Payment/ApplyPromotion', {
    invoiceId,
    code
  });
};

module.exports = {
  postJson,
  getByUrl,
  createPendingInvoice,
  createPaymentUrl,
  applyPromotion
};
