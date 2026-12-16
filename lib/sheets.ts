/**
 * Calls the Google Apps Script web app behind the "Base de datos AGAVE" sheet.
 * Reservations are posted without an action (the original contract); every
 * other call names one: push_sub, push_unsub, push_list, resumen.
 */
export async function callSheet<T = unknown>(payload: Record<string, unknown>, timeoutMs = 10_000): Promise<T | null> {
  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_SECRET;
  if (!url || !secret) return null;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, secret }),
      signal: AbortSignal.timeout(timeoutMs),
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const text = await res.text();
    try {
      return JSON.parse(text) as T;
    } catch {
      return null;
    }
  } catch {
    return null;
  }
}
