// ---------------------------------------------------------------------------
// RFQ submission layer.
//
// Posts the enquiry to a third-party form endpoint configured at runtime in
// public/site-config.js (Web3Forms by default, Formspree or any JSON endpoint
// also supported). Nothing is hard-coded, so the endpoint can be swapped or
// turned off after deploy without rebuilding the bundle.
//
// When no endpoint is configured the caller falls back to the legacy mailto
// flow, so the site keeps working before the endpoint is wired.
// ---------------------------------------------------------------------------

const TIMEOUT_MS = 12000;

const cfg = () => (typeof window !== 'undefined' && window.__SITE_CONFIG__) || {};

export const rfqEndpoint = () => String(cfg().rfqEndpoint || '').trim();

export const rfqEnabled = () => rfqEndpoint().length > 0;

export const rfqProvider = () => {
  const explicit = String(cfg().rfqProvider || '').trim().toLowerCase();
  if (explicit) return explicit;
  const ep = rfqEndpoint();
  if (ep.includes('web3forms')) return 'web3forms';
  if (ep.includes('formspree')) return 'formspree';
  // A custom/proxy endpoint still speaks the Web3Forms shape when a key is set
  if (String(cfg().rfqAccessKey || '').trim()) return 'web3forms';
  return 'generic';
};

/**
 * Send one enquiry.
 * @param {object} fields flat key/value map already shaped for the endpoint
 * @returns {Promise<{ok: boolean, code?: string, message?: string}>}
 */
export async function submitRfq(fields) {
  const endpoint = rfqEndpoint();
  if (!endpoint) return { ok: false, code: 'not-configured' };

  const provider = rfqProvider();
  const payload = {
    ...fields,
    page_url: typeof location !== 'undefined' ? location.href : '',
    submitted_at: new Date().toISOString(),
  };

  let body = payload;

  if (provider === 'web3forms') {
    // access_key is a public alias for the destination mailbox, safe in client code
    body = {
      access_key: String(cfg().rfqAccessKey || '').trim(),
      subject: fields.subject || 'New RFQ from xiahuafaucet.com',
      from_name: fields.name || 'Website visitor',
      botcheck: '', // honeypot must stay empty
      ...payload,
    };
  } else if (provider === 'formspree') {
    body = {
      _subject: fields.subject || 'New RFQ from xiahuafaucet.com',
      _replyto: fields.email || '',
      ...payload,
    };
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), TIMEOUT_MS) : null;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller ? controller.signal : undefined,
    });

    let data = {};
    try {
      data = await res.json();
    } catch (e) {
      data = {};
    }

    if (res.ok && data.success !== false) return { ok: true };
    return {
      ok: false,
      code: 'rejected',
      message: (data && (data.message || data.error)) || `HTTP ${res.status}`,
    };
  } catch (err) {
    return {
      ok: false,
      code: 'network',
      message: String(err && err.message ? err.message : err),
    };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
