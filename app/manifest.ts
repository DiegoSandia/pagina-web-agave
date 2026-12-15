import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'El Agave — Birria & Cantaritos',
    short_name: 'El Agave',
    description: 'Menú, reservas, posadas y sucursales de El Agave en Tlalnepantla.',
    start_url: '/?ref=app',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#0A0706',
    theme_color: '#0A0706',
    lang: 'es-MX',
    dir: 'ltr',
    categories: ['food', 'lifestyle'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Reservar mesa', short_name: 'Reservar', url: '/reservar?ref=app', icons: [{ src: '/icons/shortcut-96.png', sizes: '96x96', type: 'image/png' }] },
      { name: 'Menú con precios', short_name: 'Menú', url: '/menu?ref=app', icons: [{ src: '/icons/shortcut-96.png', sizes: '96x96', type: 'image/png' }] },
      { name: 'Posadas y grupos', short_name: 'Posadas', url: '/posadas?ref=app', icons: [{ src: '/icons/shortcut-96.png', sizes: '96x96', type: 'image/png' }] },
      { name: 'Sucursales y horarios', short_name: 'Sucursales', url: '/sucursales?ref=app', icons: [{ src: '/icons/shortcut-96.png', sizes: '96x96', type: 'image/png' }] },
    ],
  };
}
