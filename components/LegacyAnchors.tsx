'use client';

import { useEffect } from 'react';

// The site used to be one long page. Links shared before the split (Meta's AI,
// posts, QR flyers) still point to anchors on the home page; send them to the
// page that now holds that content.
const MOVED: Record<string, string> = {
  '#menu': '/menu',
  '#grupos': '/posadas',
  '#posadas': '/posadas',
  '#sucursales': '/sucursales',
  '#faq': '/sucursales#faq',
  '#reservar': '/reservar',
};

export default function LegacyAnchors() {
  useEffect(() => {
    const go = () => {
      const to = MOVED[window.location.hash];
      if (to) window.location.replace(to);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);
  return null;
}
