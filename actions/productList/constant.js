const API_URL = 'https://www.lg.com/ncms/eu/api/v1/proxy/retrieveProductList'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
}

const ERROR_MESSAGES = {
  METHOD_NOT_ALLOWED: 'Method not allowed, use POST',
  MISSING_LOCALE: 'Missing query param: locale',
  INVALID_JSON: 'Request body must be valid JSON',
  MISSING_BODY: 'Missing JSON request body',
  UPSTREAM_ERROR: 'Upstream API returned an error',
  EMPTY_PRODUCT_LISTS: 'productLists is empty'
}

module.exports = { API_URL, CORS_HEADERS, ERROR_MESSAGES }
