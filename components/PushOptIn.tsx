'use client';

import { useEffect, useState } from 'react';
import { trackEvent as track } from '@/lib/analytics';
import { getOrigin } from '@/lib/origin';
import { Close } from './icons';

export const OPEN_PUSH = 'agave:push';
export function openPush() {
  window.dispatchEvent(new Event(OPEN_PUSH));
}

const SNOOZE_KEY = 'agave_push_snooze';
const DELAY_MS = 8_000;

export function pushSupported() {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}
export function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function toKey(base64: string) {
  const pad = '='.repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

export async function subscribePush() {
  const key = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  if (!key || !pushSupported()) return false;
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return false;
  const reg = await navigator.serviceWorker.ready;
  const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: toKey(key) }));
  const res = await fetch('/api/push/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...sub.toJSON(), origen: isStandalone() ? 'app' : getOrigin() }),
  });
  return res.ok;
}

/**
 * Asks once (in the installed app) whether they want notices about karaoke and
 * promos. Push on iPhone only works inside the installed app, so outside it the
 * card is offered only where the browser supports push (Android, desktop).
 */
export default function PushOptIn() {
  const [show, setShow] = useState(false);
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'denied'>('idle');

  useEffect(() => {
    if (!pushSupported() || !process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY) return;
    const onOpen = () => {
      setState(Notification.permission === 'denied' ? 'denied' : 'idle');
      setShow(true);
    };
    window.addEventListener(OPEN_PUSH, onOpen);

    let snoozed = false;
    try {
      snoozed = Date.now() < Number(localStorage.getItem(SNOOZE_KEY) || 0);
    } catch {}
    const timer =
      isStandalone() && Notification.permission === 'default' && !snoozed
        ? window.setTimeout(() => setShow(true), DELAY_MS)
        : undefined;

    return () => {
      window.removeEventListener(OPEN_PUSH, onOpen);
      window.clearTimeout(timer);
    };
  }, []);

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(SNOOZE_KEY, String(Date.now() + 30 * 86_400_000));
    } catch {}
  };

  const activate = async () => {
    setState('busy');
    try {
      const ok = await subscribePush();
      setState(ok ? 'done' : Notification.permission === 'denied' ? 'denied' : 'idle');
      if (ok) {
        track('Avisos activados', { origen: isStandalone() ? 'app' : getOrigin() });
        window.setTimeout(() => setShow(false), 2500);
      }
    } catch {
      setState('idle');
    }
  };

  if (!show) return null;

  return (
    <div className="install push" role="dialog" aria-labelledby="push-title">
      <button type="button" className="install-x" onClick={close} aria-label="Cerrar">
        <Close size={16} />
      </button>
      <span className="push-bell" aria-hidden="true">🔔</span>
      <div className="install-copy">
        <strong id="push-title">{state === 'done' ? '¡Listo! Ya te avisamos' : '¿Te avisamos del karaoke y las promos?'}</strong>
        <span>
          {state === 'denied'
            ? 'Los avisos están bloqueados. Actívalos en los ajustes de notificaciones de tu celular.'
            : state === 'done'
              ? 'Puedes desactivarlos cuando quieras desde los ajustes de tu celular.'
              : 'Pocos avisos: los días de karaoke, el domingo de birria y promos especiales.'}
        </span>
      </div>
      {(state === 'idle' || state === 'busy') && (
        <button type="button" className="btn btn-primary btn-sm install-btn" onClick={activate} disabled={state === 'busy'}>
          {state === 'busy' ? '…' : 'Activar'}
        </button>
      )}
    </div>
  );
}
