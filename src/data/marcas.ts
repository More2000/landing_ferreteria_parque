// Marcas que se muestran en el carrusel (en este orden).
// Los logos están en /public/marcas/<slug>.png: son máscaras de un solo color,
// así el carrusel queda prolijo y el color se controla desde CSS.
// `w` y `h` son el tamaño visual en px, calculado para que todas pesen parecido.

export type Marca = { slug: string; nombre: string; w: number; h: number };

export const marcas: Marca[] = [
  { slug: 'bahco', nombre: 'Bahco', w: 75.7, h: 34 },
  { slug: 'awaduct', nombre: 'Awaduct', w: 97.9, h: 30.7 },
  { slug: 'norton', nombre: 'Norton', w: 97.9, h: 30.6 },
  { slug: 'sica', nombre: 'SICA', w: 96.3, h: 31.2 },
  { slug: 'skil', nombre: 'Skil', w: 100, h: 30 },
  { slug: 'rhein', nombre: 'Rhein', w: 101.4, h: 29.6 },
  { slug: 'bulit', nombre: 'Bulit', w: 39.4, h: 34 },
  { slug: 'fortex', nombre: 'Fortex', w: 109.5, h: 27.4 },
  { slug: 'tyrolit', nombre: 'Tyrolit', w: 82.9, h: 34 },
  { slug: 'acqua', nombre: 'Acqua System', w: 94.1, h: 31.9 },
  { slug: 'ezeta', nombre: 'Ezeta', w: 109.6, h: 27.4 },
  { slug: 'sekur', nombre: 'Sekur', w: 93.1, h: 32.2 },
  { slug: 'fischer', nombre: 'Fischer', w: 138.5, h: 21.7 },
  { slug: 'bosch', nombre: 'Bosch', w: 115.9, h: 25.9 },
  { slug: 'dremel', nombre: 'Dremel', w: 139.6, h: 21.5 },
  { slug: 'sika', nombre: 'Sika', w: 39.2, h: 34 },
  { slug: 'ips', nombre: 'IPS', w: 20, h: 34 },
  { slug: 'mota', nombre: 'Mota', w: 103.1, h: 29.1 },
  { slug: 'fastix', nombre: 'Fastix', w: 69.4, h: 34 },
  { slug: 'poxipol', nombre: 'Poxipol', w: 64.1, h: 34 },
];

export const marcaPorSlug = Object.fromEntries(marcas.map((m) => [m.slug, m])) as Record<string, Marca>;
