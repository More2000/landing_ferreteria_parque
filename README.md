# Ferretería Parque · sitio web y catálogo

Sitio de la ferretería con catálogo por módulos, pedido por WhatsApp y página de contacto y consultas.
Está hecho con [Astro](https://astro.build): se genera como páginas estáticas (rápidas y baratas de alojar) y no necesita base de datos ni servidor.

- **Módulos:** Inicio · 01 Herramientas · 02 Piletas y Mantenimiento · 03 Bosques y Jardín · 04 Insumos
- **Contacto y consultas:** WhatsApp, formulario que arma el mensaje, horarios, mapa y preguntas frecuentes
- **Pedido:** el cliente suma productos y lo envía armado por WhatsApp (sin pagos online)
- **Carrusel angosto de marcas** con los 20 logos
- **Celular:** barra inferior tipo app con los 5 módulos, filtros deslizables, grilla de 2 columnas y el pedido como hoja inferior

## Cómo correrlo

Requiere **Node 22.23.4 o superior**.

```bash
npm install
```

```bash
npm run dev
```

Abre el sitio en `http://localhost:4321` y se recarga solo al guardar cambios.

```bash
npm run build
```

Genera el sitio final en la carpeta `dist/` (eso es lo que se publica). Para revisarlo antes de subirlo:

```bash
npm run preview
```

## Qué editar

Casi todo se cambia desde `src/data/`, sin tocar el diseño:

| Archivo | Qué tiene |
| --- | --- |
| `src/data/site.ts` | **Datos del local:** WhatsApp, teléfono, email, dirección, mapa, horarios, redes, entregas y preguntas frecuentes. Lo que quede vacío (`''`) no se muestra. |
| `src/data/productos.ts` | **Catálogo.** Los productos actuales son **de muestra**: reemplazalos por los reales. `precio: null` muestra “Consultar precio”. |
| `src/data/categorias.ts` | Los 4 módulos, sus textos y sus rubros (subcategorías). |
| `src/data/marcas.ts` | Marcas del carrusel, en orden. Los logos están en `public/marcas/`. |
| `src/data/logo.ts` | Trazos del logo (llave + pino). |

### Fotos de productos

Cada producto puede llevar foto: guardala en `public/productos/` (idealmente cuadrada, en `.webp` o `.jpg`, unos 900 × 900 px) y agregá al producto:

```ts
imagen: '/productos/taladro-percutor.webp',
```

Si un producto no tiene foto se muestra su ilustración (campo `picto`, ver `src/data/pictos.ts`).

### Logos de marcas

Los logos de `public/marcas/` son **máscaras de un solo color** (PNG blanco con transparencia): el color lo pone el CSS, por eso el carrusel queda parejo. Para sumar una marca, agregá el PNG con el mismo formato y una línea en `src/data/marcas.ts` (`w` y `h` son el tamaño visual en píxeles).

### Logo de la ferretería

El logo actual es **provisorio** (una llave con un pino en la boca). Para cambiarlo:

1. `src/data/logo.ts` (lo usan la cabecera, el pie y el mapa)
2. `public/favicon.svg`, `public/logo/` y `public/apple-touch-icon.png`
3. `public/og.png`: la imagen que aparece al compartir el link por WhatsApp o redes (1200 × 630)

## Cómo funciona el pedido

- El pedido se guarda en el navegador del cliente (`localStorage`), así no se pierde si cambia de página o cierra la pestaña.
- Al tocar **“Enviar pedido por WhatsApp”** se abre WhatsApp con la lista, la forma de entrega, el nombre y la nota ya escritos, para enviarlos al número de `site.whatsapp`.
- No hay cobros online: el local responde con precio, stock y forma de pago.

## Publicarlo

Cualquier hosting de sitios estáticos sirve. **Netlify**, **Vercel** o **Cloudflare Pages**: conectá el repositorio y configurá

- comando de build: `npm run build`
- carpeta a publicar: `dist`
- variable `SITE_URL` con la dirección final (por ejemplo `https://ferreteriaparque.com.ar`), para que los links al compartir muestren la imagen y el título.

### GitHub Pages (ya configurado)

El repositorio incluye `.github/workflows/deploy.yml`, que arma y publica el sitio solo cada vez que se suben cambios a la rama principal. Queda en:

**https://more2000.github.io/landing_ferreteria_parque/**

La primera vez hay que activarlo: en GitHub, **Settings → Pages → Source: GitHub Actions**. El avance de cada publicación se ve en la pestaña **Actions** (tarda un par de minutos).

Para probar en la compu cómo queda dentro de esa subcarpeta:

```bash
SITE_URL=https://more2000.github.io BASE_PATH=/landing_ferreteria_parque npm run build
```

Si más adelante usan un dominio propio (por ejemplo `ferreteriaparque.com.ar`), se configura en Settings → Pages → Custom domain y el sitio se adapta solo.

## Pendiente con datos reales

- [ ] Número de WhatsApp (`site.whatsapp` y `site.whatsappVisible`)
- [ ] Dirección, ciudad y mapa de Google Maps (`mapaEmbed` y `mapaLink`)
- [ ] Horarios reales
- [ ] Teléfono, email, Instagram y Facebook (si tienen)
- [ ] Productos reales con fotos (y precios, si se quieren mostrar)
- [ ] Logo definitivo a partir de los dos íconos (llave inglesa + árbol)

## Créditos

- Tipografías **Archivo** y **Chivo Mono**, de Omnibus-Type (Argentina), con licencia SIL Open Font License, incluidas en el sitio con Fontsource.
- Las marcas y logos del carrusel pertenecen a sus respectivos dueños y se muestran sólo para indicar qué marcas se venden en el local.
- Íconos e ilustraciones de productos dibujados para este sitio.
