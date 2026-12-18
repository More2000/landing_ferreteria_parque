// ─────────────────────────────────────────────────────────────
//  Datos del negocio. ESTE es el archivo a completar con la
//  información real (teléfono, dirección, horarios, redes).
//  Todo lo que esté vacío ('') no se muestra en el sitio.
// ─────────────────────────────────────────────────────────────

export const site = {
  nombre: 'Ferretería Parque',
  nombreCorto: 'Parque',
  descripcion:
    'Herramientas, artículos para piletas, jardín e insumos de obra. Armá tu pedido online y lo confirmamos por WhatsApp.',

  // WhatsApp en formato internacional, sólo números (54 + 9 + característica + número).
  // TODO: reemplazar por el número real.
  whatsapp: '5490000000000',
  whatsappVisible: '+54 9 0000 00-0000',

  telefono: '', // ej. '0341 400-0000'
  email: '', // ej. 'consultas@ferreteriaparque.com.ar'

  // TODO: dirección real. Si `mapaEmbed` queda vacío se muestra un mapa ilustrado.
  direccion: 'Dirección del local',
  ciudad: '',
  mapaEmbed: '', // URL de "Insertar un mapa" de Google Maps (src del iframe)
  mapaLink: '', // link "Cómo llegar" de Google Maps

  // TODO: confirmar horarios.
  horarios: [
    { dias: 'Lunes a viernes', horas: '8:00 a 12:30 · 16:00 a 20:00' },
    { dias: 'Sábados', horas: '8:30 a 13:00' },
  ],

  instagram: '', // ej. 'https://instagram.com/ferreteriaparque'
  facebook: '',

  // Servicios que se muestran en el sitio (editar libremente).
  entregas: ['Retiro en el local', 'Envíos a domicilio · consultá tu zona'],
} as const;

export const preguntas = [
  {
    q: '¿Cómo hago un pedido?',
    a: 'Sumá los productos a tu pedido desde el catálogo y tocá “Enviar por WhatsApp”. Te respondemos confirmando stock, precio y forma de entrega.',
  },
  {
    q: '¿Los precios están actualizados?',
    a: 'Los precios y el stock se confirman al momento del pedido. Si un producto dice “Consultar”, te pasamos el precio del día.',
  },
  {
    q: '¿Hacen envíos?',
    a: 'Escribinos por WhatsApp con tu dirección y te decimos si llegamos a tu zona, el costo y cuándo te lo podemos llevar.',
  },
  {
    q: '¿Qué medios de pago aceptan?',
    a: 'Te contamos los medios de pago vigentes cuando confirmamos tu pedido.',
  },
  {
    q: '¿Me ayudan a elegir?',
    a: 'Sí. Mandanos una foto o la medida de lo que necesitás y te recomendamos la herramienta o el repuesto indicado.',
  },
] as const;
