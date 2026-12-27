/**
 * POST-only proxy for LG NCMS retrieveProductList.
 *   POST .../productList?locale=UK   Body: JSON forwarded unchanged to the upstream API
 * Returns only the `productLists` JSON, and only when upstream code === 200 and productLists is not empty
 * (otherwise 502 for an upstream error, 404 for an empty list).
 */
const { CORS_HEADERS, ERROR_MESSAGES } = require('./constant')
const { reply, parseRequestBody, getLocale } = require('./helper')
const { retrieveProductList } = require('./service')

async function main (params) {
  const method = (params.__ow_method || '').toLowerCase()
  if (method === 'options') return { statusCode: 204, headers: CORS_HEADERS }
  if (method !== 'post') return reply(405, { error: ERROR_MESSAGES.METHOD_NOT_ALLOWED })

  const locale = getLocale(params)
  if (!locale) return reply(400, { error: ERROR_MESSAGES.MISSING_LOCALE })

  let requestBody
  try {
    requestBody = parseRequestBody(params.__ow_body)
  } catch (e) {
    return reply(400, { error: ERROR_MESSAGES.INVALID_JSON })
  }
  if (!requestBody || typeof requestBody !== 'object') {
    return reply(400, { error: ERROR_MESSAGES.MISSING_BODY })
  }

  try {
    const { status, ok, data } = await retrieveProductList(locale, requestBody)

    if (!ok || !data || data.code !== 200) {
      return reply(502, { error: ERROR_MESSAGES.UPSTREAM_ERROR, upstreamStatus: status, upstream: data })
    }
    if (!Array.isArray(data.productLists) || data.productLists.length === 0) {
      return reply(404, { error: ERROR_MESSAGES.EMPTY_PRODUCT_LISTS })
    }
    return reply(200, data.productLists)
  } catch (e) {
    return reply(502, { error: `Upstream request failed: ${e.message}` })
  }
}

exports.main = main
