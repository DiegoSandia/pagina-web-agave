'use client';

import { useEffect, useState } from 'react';
import { openInstall } from './Pwa';

/** Footer link that opens the install prompt; hidden once the app is installed. */
export default function InstallLink() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(!window.matchMedia('(display-mode: standalone)').matches);
  }, []);
  if (!show) return null;
  return (
    <button type="button" className="footer-install" onClick={openInstall}>
      Instalar la app
    </button>
  );
}
