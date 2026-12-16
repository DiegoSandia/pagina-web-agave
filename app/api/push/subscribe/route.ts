import { NextResponse } from 'next/server';
import { callSheet } from '@/lib/sheets';

type Body = { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown }; origen?: unknown };

const okEndpoint = (v: unknown): v is string => typeof v === 'string' && /^https:\/\/[^\s]{10,600}$/.test(v);
const okKey = (v: unknown): v is string => typeof v === 'string' && /^[A-Za-z0-9_-]{10,200}$/.test(v);

// Saves (POST) or forgets (DELETE) this phone's permission to receive notices.
export async function POST(req: Request) {
  let b: Body;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!okEndpoint(b.endpoint) || !okKey(b.keys?.p256dh) || !okKey(b.keys?.auth)) return NextResponse.json({ ok: false }, { status: 422 });
  const origen = typeof b.origen === 'string' ? b.origen.slice(0, 40) : 'web';
  const res = await callSheet<{ ok: boolean }>({ action: 'push_sub', endpoint: b.endpoint, p256dh: b.keys!.p256dh, auth: b.keys!.auth, origen });
  return NextResponse.json({ ok: !!res?.ok }, { status: res?.ok ? 200 : 502 });
}

export async function DELETE(req: Request) {
  let b: Body;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!okEndpoint(b.endpoint)) return NextResponse.json({ ok: false }, { status: 422 });
  const res = await callSheet<{ ok: boolean }>({ action: 'push_unsub', endpoint: b.endpoint });
  return NextResponse.json({ ok: !!res?.ok });
}
