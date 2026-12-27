const { API_URL } = require('./constant')
const { safeJsonParse } = require('./helper')

/** Calls the LG NCMS retrieveProductList API and returns { status, ok, data }. */
async function retrieveProductList (locale, requestBody) {
  const localeUpper = locale.toUpperCase()
  const res = await fetch(`${API_URL}?locale=${encodeURIComponent(localeUpper)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'ncms-debug-path': `/${locale.toLowerCase()}/`,
      'x-lge-localecode': localeUpper
    },
    body: JSON.stringify(requestBody)
  })
  return { status: res.status, ok: res.ok, data: safeJsonParse(await res.text()) }
}

module.exports = { retrieveProductList }
