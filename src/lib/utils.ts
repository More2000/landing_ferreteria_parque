import { site } from '../data/site';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

/** Arma una URL interna respetando el `base` de Astro (útil si se publica en una subcarpeta). */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${p}` || '/';
}

/** Link a WhatsApp con mensaje opcional. */
export function waLink(texto?: string): string {
  const numero = site.whatsapp.replace(/\D/g, '');
  return `https://wa.me/${numero}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
}

export function formatPrecio(n: number): string {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n);
}

/** Minúsculas y sin acentos, para buscar sin importar cómo se escriba. */
export function normalizar(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
