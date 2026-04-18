const crypto = require('node:crypto');

const encodeLikeVnpay = (value) => encodeURIComponent(String(value)).replace(/%20/g, '+');

const toSortedQuery = (params) => {
  const sortedKeys = Object.keys(params)
    .filter((key) => params[key] !== undefined && params[key] !== null && String(params[key]).length > 0)
    .sort((left, right) => left.localeCompare(right, 'en'));

  return sortedKeys
    .map((key) => `${encodeLikeVnpay(key)}=${encodeLikeVnpay(params[key])}`)
    .join('&');
};

const createSecureHash = (params, secret) => {
  const data = toSortedQuery(params);
  return crypto.createHmac('sha512', secret).update(data, 'utf8').digest('hex');
};

const buildReturnVnpayPath = (params, secret, forceInvalidSignature) => {
  const mutableParams = { ...params };
  if (forceInvalidSignature) {
    mutableParams.vnp_SecureHash = 'INVALID_SIGNATURE_FOR_TEST';
  } else {
    mutableParams.vnp_SecureHash = createSecureHash(mutableParams, secret);
  }

  const finalQuery = toSortedQuery(mutableParams);
  return `/Payment/ReturnVnPay?${finalQuery}`;
};

module.exports = {
  buildReturnVnpayPath
};
