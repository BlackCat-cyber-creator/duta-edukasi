/**
 * Vercel Serverless adapter for the Duta e-dukasi MCP endpoint (/mcp and /api/mcp).
 * Keeps protocol logic in api/_dutaMcp.js so it can be tested with Web Requests.
 */
import { handleMcpWebRequest } from './_dutaMcp.js';

const SKIP_REQUEST_HEADERS = new Set([
  'host',
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'content-length'
]);

function headersFromNode(req) {
  const headers = new Headers();
  const incoming = req?.headers && typeof req.headers === 'object' ? req.headers : {};
  for (const [key, value] of Object.entries(incoming)) {
    const normalizedKey = key.toLowerCase();
    if (SKIP_REQUEST_HEADERS.has(normalizedKey) || value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      for (const item of value) headers.append(key, String(item));
    } else {
      headers.set(key, String(value));
    }
  }
  return headers;
}

function bodyFromNode(req, method) {
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return undefined;
  const body = req?.body;
  if (body === undefined || body === null) return undefined;
  if (typeof body === 'string') return body;
  if (Buffer.isBuffer(body) || body instanceof Uint8Array) return body;
  return JSON.stringify(body);
}

function requestUrl(req) {
  const forwardedHost = String(req?.headers?.['x-forwarded-host'] || '').split(',')[0].trim();
  const host = forwardedHost || String(req?.headers?.host || '').trim() || 'dutaedukasi.vercel.app';
  const forwardedProto = String(req?.headers?.['x-forwarded-proto'] || '').split(',')[0].trim();
  const protocol = forwardedProto === 'http' || forwardedProto === 'https' ? forwardedProto : 'https';
  const rawUrl = typeof req?.url === 'string' && req.url.startsWith('/') ? req.url : '/api/mcp';
  return new URL(rawUrl, `${protocol}://${host}`);
}

export default async function handler(req, res) {
  try {
    const method = String(req?.method || 'GET').toUpperCase();
    const init = {
      method,
      headers: headersFromNode(req)
    };
    const body = bodyFromNode(req, method);
    if (body !== undefined) init.body = body;

    const webRequest = new Request(requestUrl(req), init);
    const webResponse = await handleMcpWebRequest(webRequest);

    res.statusCode = webResponse.status;
    webResponse.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });
    const payload = Buffer.from(await webResponse.arrayBuffer());
    res.end(payload);
  } catch (err) {
    console.error('[duta-mcp] adapter error:', err?.message || err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
    }
    res.end(JSON.stringify({
      jsonrpc: '2.0',
      error: { code: -32603, message: 'Internal server error' },
      id: null
    }));
  }
}
