'use client';

import { usePathname } from 'next/navigation';

/**
 * Bottom tab bar, shown only when the site is opened from its Home Screen icon
 * (display-mode: standalone). In the browser the regular dock stays.
 */
const TABS = [
  { href: '/', label: 'Inicio', d: 'M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5' },
  { href: '/menu', label: 'Menú', d: 'M6 3v8a3 3 0 0 0 3 3v7M9 3v6M12 3v8a3 3 0 0 1-3 3M17 3c-1.7 1.3-2.5 3.6-2.5 6.5V13H17v8' },
  { href: '/posadas', label: 'Posadas', d: 'M12 3l2.2 4.6 5 .7-3.6 3.5.9 5L12 14.4 7.5 16.8l.9-5L4.8 8.3l5-.7z' },
  { href: '/sucursales', label: 'Sucursales', d: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { href: '/reservar', label: 'Reservar', d: 'M4 6.5h16V20H4zM4 10.5h16M8.5 3.5v5M15.5 3.5v5' },
];

export default function AppTabs() {
  const path = usePathname();
  return (
    <nav className="app-tabs" aria-label="Secciones de la app">
      {TABS.map((t) => (
        <a key={t.href} href={t.href} aria-current={path === t.href ? 'page' : undefined} className={t.href === '/reservar' ? 'is-main' : ''}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={t.d} />
          </svg>
          <span>{t.label}</span>
        </a>
      ))}
    </nav>
  );
}
