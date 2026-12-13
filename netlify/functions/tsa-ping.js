// Netlify Function: /.netlify/functions/tsa-ping
// Diagnostic: real RFC 3161 round-trip against every configured TSA endpoint.
// Pass ?hash=<64 hex> to reuse an existing digest, otherwise a test digest is used.

// --- inline RFC 3161 client (Netlify does not bundle cross-file requires) ---
const tsaLib = (function () {
// RFC 3161 timestamp acquisition: multi-TSA failover + strict reply validation.
// Hard time budget: Netlify kills a function at ~10s, so total work must stay under it.

const DEFAULT_ENDPOINTS = [
  'https://timestamp.sectigo.com',
  'http://timestamp.digicert.com',
  'https://freetsa.org/tsr',
];

const USER_AGENT = process.env.TSA_USER_AGENT || 'IMARCH-Passport/1.0 (+https://imarch.ltd)';
const PER_TRY_MS = Number(process.env.TSA_TIMEOUT_MS || 4000);
const TOTAL_BUDGET_MS = Number(process.env.TSA_BUDGET_MS || 8000);

// env endpoints first, but known-good public TSAs always stay in the list
// so a stale TSA_URL/TSA_URLS value cannot silently disable failover
function endpoints() {
  const list = [];
  const push = function (u) {
    const v = String(u || '').trim();
    if (v && list.indexOf(v) < 0) list.push(v);
  };
  const multi = process.env.TSA_URLS;
  if (multi && String(multi).trim()) {
    String(multi).split(',').forEach(push);
  } else {
    push(process.env.TSA_URL);
  }
  DEFAULT_ENDPOINTS.forEach(push);
  return list;
}

function derLength(n) {
  if (n < 0x80) return Buffer.from([n]);
  const bytes = [];
  let v = n;
  while (v > 0) { bytes.unshift(v & 0xff); v = Math.floor(v / 256); }
  return Buffer.from([0x80 | bytes.length].concat(bytes));
}

function tlv(tag, value) {
  return Buffer.concat([Buffer.from([tag]), derLength(value.length), value]);
}

function seq(body) { return tlv(0x30, body); }

const SHA256_ALG_ID = Buffer.from('300d06096086480165030402010500', 'hex');

function buildRequest(sha256Hex) {
  const hex = String(sha256Hex || '').trim();
  if (!/^[0-9a-fA-F]{64}$/.test(hex)) throw new Error('tsa_bad_hash: expected 64 hex chars');
  const hash = Buffer.from(hex, 'hex');
  const messageImprint = seq(Buffer.concat([SHA256_ALG_ID, tlv(0x04, hash)]));
  const version = tlv(0x02, Buffer.from([0x01]));
  const reqPolicy = Buffer.from([0x01, 0x01, 0xff]);
  return seq(Buffer.concat([version, messageImprint, reqPolicy]));
}

function readTlv(buf, off) {
  if (off >= buf.length) throw new Error('tsr_truncated');
  const tag = buf[off];
  let p = off + 1;
  let len = buf[p++];
  if (len === 0x80) throw new Error('tsr_indefinite_length');
  if (len > 0x80) {
    const n = len & 0x7f;
    len = 0;
    for (let i = 0; i < n; i++) len = len * 256 + buf[p++];
  }
  if (p + len > buf.length) throw new Error('tsr_truncated');
  return { tag: tag, length: len, contentStart: p, contentEnd: p + len };
}

function parseResponse(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 16) throw new Error('tsr_empty');
  const resp = readTlv(buf, 0);
  if (resp.tag !== 0x30) throw new Error('tsr_bad_toplevel');
  const info = readTlv(buf, resp.contentStart);
  if (info.tag !== 0x30) throw new Error('tsr_bad_status_info');
  const statusInt = readTlv(buf, info.contentStart);
  if (statusInt.tag !== 0x02) throw new Error('tsr_bad_pki_status');
  if (statusInt.length > 4) throw new Error('tsr_pki_status_too_long');
  const pkiStatus = buf.readUIntBE(statusInt.contentStart, statusInt.length);
  const token = buf.slice(info.contentEnd, resp.contentEnd);
  if (pkiStatus !== 0 && pkiStatus !== 1) throw new Error('tsr_rejected_pki_status_' + pkiStatus);
  if (token.length < 32) throw new Error('tsr_no_token');
  if (token[0] !== 0x30) throw new Error('tsr_bad_token');
  return { pkiStatus: pkiStatus, token: token, raw: buf };
}

async function postOne(endpoint, body, budgetMs) {
  const started = Date.now();
  const wait = Math.max(800, Math.min(PER_TRY_MS, budgetMs));
  let res;
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/timestamp-query',
        'Accept': 'application/timestamp-reply',
        'User-Agent': USER_AGENT,
      },
      body: body,
      signal: AbortSignal.timeout(wait),
    });
  } catch (e) {
    const code = (e && (e.code || (e.cause && e.cause.code))) || 'unknown';
    return { ok: false, endpoint: endpoint, reason: 'network_' + code + ': ' + String(e && e.message || e), ms: Date.now() - started };
  }

  const raw = Buffer.from(await res.arrayBuffer());
  const ms = Date.now() - started;
  if (!res.ok) {
    const preview = raw.toString('utf8').replace(/\s+/g, ' ').slice(0, 160);
    return { ok: false, endpoint: endpoint, status: res.status, reason: 'http_' + res.status + ': ' + preview, ms: ms };
  }
  try {
    const parsed = parseResponse(raw);
    return { ok: true, endpoint: endpoint, status: res.status, pkiStatus: parsed.pkiStatus, token: parsed.token, raw: parsed.raw, ms: ms };
  } catch (e) {
    return { ok: false, endpoint: endpoint, status: res.status, reason: String(e && e.message || e), contentType: res.headers.get('content-type') || null, bytes: raw.length, ms: ms };
  }
}

async function obtain(sha256Hex) {
  const body = buildRequest(sha256Hex);
  const list = endpoints();
  if (!list.length) throw new Error('tsa_no_endpoints_configured');
  const deadline = Date.now() + TOTAL_BUDGET_MS;
  const attempts = [];
  for (const endpoint of list) {
    const left = deadline - Date.now();
    if (left < 800) {
      attempts.push({ ok: false, endpoint: endpoint, reason: 'skipped_time_budget_exhausted', ms: 0 });
      continue;
    }
    const attempt = await postOne(endpoint, body, left - 300);
    attempts.push(attempt);
    if (attempt.ok) {
      return { raw: attempt.raw, token: attempt.token, pkiStatus: attempt.pkiStatus, statusCode: attempt.pkiStatus, endpoint: attempt.endpoint, attempts: attempts };
    }
  }
  const err = new Error('tsa_all_failed: ' + attempts.map(function (a) { return a.endpoint + ' -> ' + a.reason; }).join(' | '));
  err.details = attempts;
  throw err;
}

  return { obtain: obtain, buildRequest: buildRequest, parseResponse: parseResponse, endpoints: endpoints };
})();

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
