const BLOCKED_COUNTRIES = new Set(['RU', 'BY']);

export async function onRequest(context) {
  const country = context.request.cf?.country;
  if (country && BLOCKED_COUNTRIES.has(country)) {
    return new Response(
      '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>403 Forbidden</title></head><body style="font-family:sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#0b1120;color:#f1f5f9"><div style="text-align:center"><h1>403 — Access Denied</h1><p>This service is not available in your region.</p></div></body></html>',
      {
        status: 403,
        headers: { 'content-type': 'text/html; charset=utf-8' }
      }
    );
  }
  return context.next();
}
