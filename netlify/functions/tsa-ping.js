// Netlify Function: /.netlify/functions/tsa-ping
// Diagnostic: real RFC 3161 round-trip against every configured TSA endpoint.
// Pass ?hash=<64 hex> to reuse an existing digest, otherwise a test digest is used.

const tsaLib = require('./lib/tsa');

const json = (code, obj) => ({
  statusCode: code,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(obj),
});

exports.handler = async (event) => {
  const qs = event && event.queryStringParameters ? event.queryStringParameters : {};
  const provided = (qs.hash || '').trim();
  const sha = /^[0-9a-fA-F]{64}$/.test(provided) ? provided.toLowerCase() : 'a'.repeat(64);
  const endpoints = tsaLib.endpoints();

  let result;
  let error = null;
  try {
    result = await tsaLib.obtain(sha);
  } catch (e) {
    error = e;
  }

  if (result) {
    return json(200, {
      ok: true,
      hash: sha,
      endpoint: result.endpoint,
      pki_status: result.pkiStatus,
      tsr_bytes: result.raw.length,
      endpoints_tried: endpoints.length,
      attempts: result.attempts.map((a) => ({ endpoint: a.endpoint, ok: a.ok, ms: a.ms })),
    });
  }

  return json(502, {
    ok: false,
    hash: sha,
    error: String(error && error.message || error),
    attempts: (error && error.details ? error.details : []).map((a) => ({
      endpoint: a.endpoint,
      ok: a.ok,
      status: a.status || null,
      reason: a.reason || null,
      bytes: a.bytes || null,
      contentType: a.contentType || null,
      ms: a.ms,
    })),
  });
};
