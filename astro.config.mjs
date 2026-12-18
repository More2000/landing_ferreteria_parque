// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL: dominio final (ej. https://www.ferreteriaparque.com.ar) para URLs canónicas.
// BASE_PATH: sólo si se publica en una subcarpeta (ej. GitHub Pages: /landing_ferreteria_parque).
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
