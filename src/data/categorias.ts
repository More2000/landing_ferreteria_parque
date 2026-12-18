// Los cuatro módulos del catálogo (además de Inicio y Contacto).

export type Tono = 'musgo' | 'papel' | 'oro' | 'tinta';

export type Categoria = {
  slug: string;
  numero: string;
  nombre: string;
  corto: string; // para la barra inferior del celular
  icono: string; // nombre de ícono en Icon.astro
  picto: string; // ilustración grande del módulo
  tono: Tono;
  bajada: string;
  descripcion: string;
  subcategorias: { slug: string; nombre: string }[];
};

export const categorias: Categoria[] = [
  {
    slug: 'herramientas',
    numero: '01',
    nombre: 'Herramientas',
    corto: 'Herramientas',
    icono: 'herramientas',
    picto: 'taladro',
    tono: 'musgo',
    bajada: 'Eléctricas, manuales y de medición.',
    descripcion:
      'Taladros, amoladoras, llaves y todo lo que se gasta en el trabajo: discos, mechas y cepillos de las marcas que conocés.',
    subcategorias: [
      { slug: 'electricas', nombre: 'Eléctricas' },
      { slug: 'manuales', nombre: 'Manuales' },
      { slug: 'medicion', nombre: 'Medición' },
      { slug: 'accesorios', nombre: 'Discos y accesorios' },
    ],
  },
  {
    slug: 'piletas-y-mantenimiento',
    numero: '02',
    nombre: 'Piletas y Mantenimiento',
    corto: 'Piletas',
    icono: 'piletas',
    picto: 'sacahojas',
    tono: 'papel',
    bajada: 'Químicos, limpieza y control del agua.',
    descripcion:
      'Cloro, alguicidas, clarificadores, sacahojas y barrefondos para tener la pileta lista toda la temporada, más selladores para las reparaciones.',
    subcategorias: [
      { slug: 'quimicos', nombre: 'Químicos' },
      { slug: 'limpieza', nombre: 'Limpieza' },
      { slug: 'control', nombre: 'Control del agua' },
      { slug: 'reparacion', nombre: 'Reparación y sellado' },
    ],
  },
  {
    slug: 'bosques-y-jardin',
    numero: '03',
    nombre: 'Bosques y Jardín',
    corto: 'Jardín',
    icono: 'jardin',
    picto: 'tijera',
    tono: 'oro',
    bajada: 'Poda, corte, riego y protección.',
    descripcion:
      'Tijeras de podar, serruchos, hachas, motosierras y todo para el riego: para el jardín de casa, la quinta o el monte.',
    subcategorias: [
      { slug: 'poda', nombre: 'Poda y corte' },
      { slug: 'riego', nombre: 'Riego' },
      { slug: 'jardin', nombre: 'Herramientas de jardín' },
      { slug: 'proteccion', nombre: 'Protección' },
    ],
  },
  {
    slug: 'insumos',
    numero: '04',
    nombre: 'Insumos',
    corto: 'Insumos',
    icono: 'insumos',
    picto: 'tarugo',
    tono: 'tinta',
    bajada: 'Fijaciones, adhesivos, plomería y más.',
    descripcion:
      'Tarugos, siliconas, adhesivos, caños y conexiones, materiales eléctricos y cerrajería: lo que hace falta en cada arreglo.',
    subcategorias: [
      { slug: 'fijaciones', nombre: 'Fijaciones' },
      { slug: 'adhesivos', nombre: 'Adhesivos y selladores' },
      { slug: 'plomeria', nombre: 'Plomería' },
      { slug: 'electricidad', nombre: 'Electricidad' },
      { slug: 'cerrajeria', nombre: 'Cerrajería' },
    ],
  },
];

export const categoriaPorSlug = Object.fromEntries(categorias.map((c) => [c.slug, c])) as Record<string, Categoria>;
