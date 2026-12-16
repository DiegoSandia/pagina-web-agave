'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import icon from '@/public/icons/icon-192.png';
import { trackEvent as track } from '@/lib/analytics';
import { Close } from './icons';

/** Anything on the page can ask to show the install prompt (e.g. the footer link). */
export const OPEN_INSTALL = 'agave:install';
export function openInstall() {
  window.dispatchEvent(new Event(OPEN_INSTALL));
}

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

const SNOOZE_KEY = 'agave_install_snooze';
const SNOOZE_DAYS = 14;
const DELAY_MS = 15_000;

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}
function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function snoozed() {
  try {
    return Date.now() < Number(localStorage.getItem(SNOOZE_KEY) || 0);
  } catch {
    return false;
  }
}

export default function Pwa() {
  const [deferred, setDeferred] = useState<InstallEvent | null>(null);
  const [mode, setMode] = useState<'hidden' | 'android' | 'ios'>('hidden');

  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    if (isStandalone()) return;

    let captured: InstallEvent | null = null;
    const onPrompt = (e: Event) => {
      e.preventDefault();
      captured = e as InstallEvent;
      setDeferred(captured);
    };
    const onInstalled = () => {
      setMode('hidden');
      track('App instalada');
    };
    const onOpen = () => setMode(captured ? 'android' : isIos() ? 'ios' : 'android');

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    window.addEventListener(OPEN_INSTALL, onOpen);

    // /app (QR de las mesas) llega con ?instalar=1: el aviso sale de inmediato.
    const directo = new URLSearchParams(window.location.search).has('instalar');
    const ya = directo ? window.setTimeout(onOpen, 1500) : undefined;

    // Offer it once on phones, after they have looked around for a bit.
    const mobile = window.matchMedia('(max-width: 900px)').matches;
    const timer = window.setTimeout(() => {
      if (directo || !mobile || snoozed()) return;
      if (captured) setMode('android');
      else if (isIos()) setMode('ios');
    }, DELAY_MS);

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      window.removeEventListener(OPEN_INSTALL, onOpen);
      window.clearTimeout(timer);
      window.clearTimeout(ya);
    };
  }, []);

  const close = () => {
    setMode('hidden');
    try {
      localStorage.setItem(SNOOZE_KEY, String(Date.now() + SNOOZE_DAYS * 86_400_000));
    } catch {}
  };

  const install = async () => {
    if (!deferred) return;
    track('Instalar app', { plataforma: 'android' });
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    if (outcome === 'accepted') setMode('hidden');
    setDeferred(null);
  };

  if (mode === 'hidden') return null;

  return (
    <div className="install" role="dialog" aria-labelledby="install-title">
      <button type="button" className="install-x" onClick={close} aria-label="Cerrar">
        <Close size={16} />
      </button>
      <Image src={icon} alt="" width={52} height={52} className="install-icon" />
      <div className="install-copy">
        <strong id="install-title">Lleva El Agave en tu celular</strong>
        {mode === 'android' && deferred ? (
          <span>Menú, reservas y horarios a un toque, como app.</span>
        ) : mode === 'ios' ? (
          <span>
            Toca <b>Compartir</b> <span aria-hidden="true">⎋</span> y luego <b>“Agregar a inicio”</b>.
          </span>
        ) : (
          <span>Abre el menú de tu navegador y elige <b>“Instalar app”</b> o <b>“Agregar a pantalla de inicio”</b>.</span>
        )}
      </div>
      {mode === 'android' && deferred && (
        <button type="button" className="btn btn-primary btn-sm install-btn" onClick={install}>
          Instalar
        </button>
      )}
    </div>
  );
}
