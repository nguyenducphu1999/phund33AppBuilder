const { CORS_HEADERS } = require('./constant')

const reply = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  body
})

// raw-http: __ow_body is a plain string, or base64 when the content type is not JSON/text
function parseRequestBody (raw) {
  if (!raw) return undefined
  try {
    return JSON.parse(raw)
  } catch (e) {
    return JSON.parse(Buffer.from(raw, 'base64').toString('utf8'))
  }
}

const getLocale = (params) => new URLSearchParams(params.__ow_query || '').get('locale')

function safeJsonParse (text) {
  try {
    return JSON.parse(text)
  } catch (e) {
    return text
  }
}

module.exports = { reply, parseRequestBody, getLocale, safeJsonParse }
