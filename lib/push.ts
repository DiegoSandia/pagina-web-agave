import webpush from 'web-push';
import { callSheet } from './sheets';

export type Sub = { endpoint: string; p256dh: string; auth: string };
export type Notice = { title: string; body: string; url?: string };

let ready = false;
function setup() {
  if (ready) return true;
  const pub = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const priv = process.env.VAPID_PRIVATE_KEY;
  if (!pub || !priv) return false;
  webpush.setVapidDetails(process.env.VAPID_SUBJECT || 'mailto:elagavearandas@gmail.com', pub, priv);
  ready = true;
  return true;
}

export async function listSubs(): Promise<Sub[] | null> {
  const res = await callSheet<{ ok: boolean; subs?: Sub[] }>({ action: 'push_list' }, 15_000);
  return res?.ok && Array.isArray(res.subs) ? res.subs : null;
}

/** Sends one notice to every subscriber and forgets the ones the push service says are gone. */
export async function sendToAll(notice: Notice) {
  if (!setup()) return { ok: false, error: 'Faltan las llaves de notificaciones en el servidor.' } as const;
  const subs = await listSubs();
  if (!subs) return { ok: false, error: 'No se pudo leer la lista de suscriptores.' } as const;

  const payload = JSON.stringify({ title: notice.title, body: notice.body, url: notice.url || '/' });
  let sent = 0;
  const gone: string[] = [];
  await Promise.all(
    subs.map(async (s) => {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 6 * 3600, urgency: 'normal' });
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) gone.push(s.endpoint);
      }
    }),
  );
  await Promise.all(gone.map((endpoint) => callSheet({ action: 'push_unsub', endpoint })));
  return { ok: true, total: subs.length, sent, removed: gone.length } as const;
}

/** Automatic notices for the strong days of the week (Mexico City time). */
export function noticeForToday(now = new Date()): Notice | null {
  const day = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short' }).format(now);
  switch (day) {
    case 'Wed':
      return { title: 'Hoy hay karaoke en Arboledas 🎤', body: 'Miércoles de karaoke y pulque 2×1. Aparta tu mesa.', url: '/reservar?ref=aviso' };
    case 'Fri':
      return { title: 'Viernes de karaoke en Centro 🎤', body: 'Hoy y mañana karaoke en Centro, con 2×1 en copeo. Aparta tu mesa.', url: '/reservar?ref=aviso' };
    case 'Sun':
      return { title: 'Domingo de desayuno y birria 🌵', body: 'Abrimos a las 10 AM en Arboledas y Centro.', url: '/menu?ref=aviso' };
    default:
      return null;
  }
}
