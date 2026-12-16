/**
 * Videos de la casa (se producen en videos/dimar-promo). Los datos viven aquí,
 * no en el componente, porque VideoSection es 'use client' y las páginas del
 * servidor necesitan pasarlos como prop.
 *
 * Ninguno tiene audio: todo se explica con texto en pantalla.
 */
export type Video = {
  id: string;
  eyebrow: string;
  titulo: string;
  /** Se pinta con el acento de neón dentro del título. */
  resalta?: string;
  lede: string;
  src: string;
  poster: string;
  ariaLabel: string;
  cta: { href: string; texto: string };
  /** Si ya la abrieron como app instalada, la sección no aparece. */
  soloFueraDeLaApp?: boolean;
};

/** Portada: el reel de marca. */
export const CAEMOS_HOY: Video = {
  id: 'video-casa',
  eyebrow: 'En video',
  titulo: '¿Dónde caemos',
  resalta: 'hoy?',
  lede:
    'Birria a fuego lento, cantaritos en barro y dos sucursales en Tlalnepantla. Treinta segundos para que te des una idea de cómo se pone.',
  src: '/media/caemos-hoy.mp4',
  poster: '/media/caemos-hoy-portada.jpg',
  ariaLabel: 'Video: birria, cantaritos y ambiente de El Agave en Tlalnepantla',
  cta: { href: '/menu', texto: 'Ver el menú' },
};

/** Página de reservar: cómo se aparta una mesa, paso a paso. */
export const APARTAR_MESA: Video = {
  id: 'video-reserva',
  eyebrow: 'En video',
  titulo: 'Así se aparta',
  resalta: 'una mesa',
  lede:
    'Eliges sucursal, día, hora y cuántos son. La reserva sale armada a nuestro WhatsApp y te confirmamos ahí mismo.',
  src: '/media/apartar-mesa.mp4',
  poster: '/media/apartar-mesa-portada.jpg',
  ariaLabel: 'Video: cómo apartar una mesa en El Agave paso a paso',
  cta: { href: '#reservar', texto: 'Apartar mi mesa' },
};

/** Menú: quien escaneó el QR de la mesa es justo quien querría instalarla. */
export const INSTALAR_APP: Video = {
  id: 'video-app',
  eyebrow: 'En video',
  titulo: 'Llévate el menú',
  resalta: 'en el celular',
  lede:
    'Se instala desde la página en unos segundos, en Android y en iPhone. No ocupa espacio, abre directo en el menú y te avisa de lo que sale nuevo.',
  src: '/media/instalar-app.mp4',
  poster: '/media/instalar-app-portada.jpg',
  ariaLabel: 'Video: cómo instalar El Agave como app en Android y en iPhone',
  cta: { href: '/reservar', texto: 'Apartar mesa' },
  soloFueraDeLaApp: true,
};
