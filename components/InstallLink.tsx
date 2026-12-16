'use client';

import { useEffect, useState } from 'react';
import { openInstall } from './Pwa';
import { isStandalone, openPush, pushSupported } from './PushOptIn';

/** Footer links: install the app (in the browser) and turn on notices (where the phone allows it). */
export default function InstallLink() {
  const [app, setApp] = useState<boolean | null>(null);
  const [push, setPush] = useState(false);
  useEffect(() => {
    setApp(isStandalone());
    setPush(pushSupported() && !!process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY);
  }, []);
  if (app === null) return null;
  return (
    <>
      {!app && (
        <button type="button" className="footer-install" onClick={openInstall}>
          Instalar la app
        </button>
      )}
      {push && (
        <button type="button" className="footer-install" onClick={openPush}>
          Recibir avisos
        </button>
      )}
    </>
  );
}
