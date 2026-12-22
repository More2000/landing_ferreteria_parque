import { site } from '../data/site';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

/**
 * Arma una URL interna respetando el `base` de Astro (útil si se publica en una subcarpeta,
 * como en GitHub Pages). A las páginas les agrega la barra final (`/herramientas/`) para que
 * el hosting no tenga que redirigir; los archivos (`/og.png`) quedan como están.
 */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  const corte = p.search(/[?#]/);
  let ruta = corte === -1 ? p : p.slice(0, corte);
  const resto = corte === -1 ? '' : p.slice(corte);
  const ultimo = ruta.split('/').pop() ?? '';
  if (!ruta.endsWith('/') && !ultimo.includes('.')) ruta += '/';
  return `${BASE}${ruta}${resto}`;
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

const NB = '\u00a0'; // espacio que no se corta
const UNIDADES = 'mm|cm|m|ml|L|l|g|kg|W|V|A|h|litros|piezas|unidades|minutos';

/**
 * Prepara un título para que corte bien: el último renglón nunca queda con una palabra sola,
 * un número no se separa de su unidad ("280 ml", "16:00 a 20:00") y la "y" acompaña a la palabra que sigue.
 */
export function unir(texto: string): string {
  const partes = texto
    .replace(/(\d) (a|×) (?=\d)/g, `$1${NB}$2${NB}`)
    .replace(new RegExp(`(\\d) (${UNIDADES})(?![\\wáéíóúñ])`, 'g'), `$1${NB}$2`)
    .replace(/ (y|e|o) (?=\S)/g, ` $1${NB}`)
    .split(' ');
  if (partes.length > 1 && !partes[partes.length - 1].includes(NB)) {
    const ultima = partes.pop();
    partes[partes.length - 1] += NB + ultima;
  }
  return partes.join(' ');
}
