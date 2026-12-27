/**
 * Proxy action: calls LG NCMS retrieveProductList and returns the upstream response as-is.
 * Optional params (query string or JSON body): locale (default "UK"), path (default "/uk/")
 */
const API_URL = 'https://www.lg.com/ncms/eu/api/v1/proxy/retrieveProductList'

const REQUEST_BODY = {
  bizType: 'B2C',
  productList: [{ listType: 'LGPICK' }],
  pageType: 'PLP'
}

async function main (params) {
  const locale = params.locale || 'UK'
  const debugPath = params.path || '/uk/'

  try {
    const res = await fetch(`${API_URL}?locale=${encodeURIComponent(locale)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'ncms-debug-path': debugPath,
        'x-lge-localecode': locale
      },
      body: JSON.stringify(REQUEST_BODY)
    })

    const text = await res.text()
    let body
    try {
      body = JSON.parse(text)
    } catch (e) {
      body = text
    }

    return {
      statusCode: res.status,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body
    }
  } catch (e) {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: { error: `Upstream request failed: ${e.message}` }
    }
  }
}

exports.main = main
