import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { listSubs, sendToAll } from '@/lib/push';

type Body = { pin?: unknown; action?: unknown; title?: unknown; body?: unknown; url?: unknown };

const PAGES = ['/', '/menu', '/posadas', '/sucursales', '/reservar'];

function pinOk(pin: unknown) {
  const real = process.env.AVISOS_PIN;
  if (!real || typeof pin !== 'string') return false;
  const a = Buffer.from(pin);
  const b = Buffer.from(real);
  return a.length === b.length && timingSafeEqual(a, b);
}

// Admin panel (/avisos): count subscribers or send a notice. Protected by AVISOS_PIN.
export async function POST(req: Request) {
  let b: Body;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!pinOk(b.pin)) {
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ ok: false, error: 'Clave incorrecta.' }, { status: 401 });
  }

  if (b.action === 'count') {
    const subs = await listSubs();
    return NextResponse.json({ ok: subs !== null, total: subs?.length ?? 0 });
  }

  const title = typeof b.title === 'string' ? b.title.trim().slice(0, 60) : '';
  const body = typeof b.body === 'string' ? b.body.trim().slice(0, 160) : '';
  const page = typeof b.url === 'string' && PAGES.includes(b.url) ? b.url : '/';
  if (title.length < 3 || body.length < 3) return NextResponse.json({ ok: false, error: 'Escribe título y mensaje.' }, { status: 422 });

  const sep = page.includes('?') ? '&' : '?';
  const result = await sendToAll({ title, body, url: `${page}${sep}ref=aviso` });
  return NextResponse.json(result, { status: result.ok ? 200 : 502 });
}
