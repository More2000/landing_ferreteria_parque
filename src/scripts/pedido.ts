// ─────────────────────────────────────────────────────────────
//  Pedido: se guarda en el navegador (localStorage) y se envía
//  armado por WhatsApp. No hay pagos online.
// ─────────────────────────────────────────────────────────────
import { site } from '../data/site';
import { url, waLink } from '../lib/utils';
import { anunciar, toast } from './toast';

type Producto = {
  slug: string;
  codigo: string;
  nombre: string;
  marca: string | null;
  picto: string;
  imagen: string | null;
  precio: number | null;
  tema?: string | null;
};
type Item = Producto & { cantidad: number };
type Estado = {
  items: Item[];
  nombre: string;
  entrega: 'retiro' | 'envio';
  direccion: string;
  nota: string;
};

const CLAVE = 'fp-pedido-v1';
const vacio = (): Estado => ({ items: [], nombre: '', entrega: 'retiro', direccion: '', nota: '' });

function cargar(): Estado {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return vacio();
    const e = JSON.parse(crudo);
    const items = Array.isArray(e.items)
      ? e.items.filter((i: Item) => i && typeof i.slug === 'string' && i.cantidad > 0)
      : [];
    return { ...vacio(), ...e, items, entrega: e.entrega === 'envio' ? 'envio' : 'retiro' };
  } catch {
    return vacio();
  }
}

let estado = cargar();

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch {
    /* modo privado o sin espacio: el pedido vive mientras la página esté abierta */
  }
}

const total = () => estado.items.reduce((n, i) => n + i.cantidad, 0);
const cantidadDe = (slug: string) => estado.items.find((i) => i.slug === slug)?.cantidad ?? 0;
const plural = (n: number) => (n === 1 ? '1 producto' : `${n} productos`);

function setCantidad(p: Producto, cantidad: number) {
  const n = Math.max(0, Math.min(999, Math.round(cantidad)));
  const i = estado.items.findIndex((x) => x.slug === p.slug);
  if (n === 0) {
    if (i >= 0) estado.items.splice(i, 1);
  } else if (i >= 0) {
    estado.items[i].cantidad = n;
  } else {
    const { slug, codigo, nombre, marca, picto, imagen, precio, tema = null } = p;
    estado.items.push({ slug, codigo, nombre, marca, picto, imagen, precio, tema, cantidad: n });
  }
  guardar();
  render();
}

// ── Mensaje de WhatsApp ───────────────────────────────────────
function mensaje(): string {
  const lineas = estado.items.map(
    (i) => `• ${i.cantidad} × ${i.nombre}${i.marca ? ` (${i.marca})` : ''} · cód. ${i.codigo}`
  );
  const entrega =
    estado.entrega === 'envio'
      ? `Envío a domicilio${estado.direccion.trim() ? `: ${estado.direccion.trim()}` : ''}`
      : 'Retiro en el local';
  const partes = [`¡Hola, ${site.nombre}! Quiero hacer este pedido:`, '', ...lineas, '', `Entrega: ${entrega}`];
  if (estado.nombre.trim()) partes.push(`Nombre: ${estado.nombre.trim()}`);
  if (estado.nota.trim()) partes.push(`Nota: ${estado.nota.trim()}`);
  partes.push('', '¿Me confirman precio y disponibilidad? ¡Gracias!');
  return partes.join('\n');
}

// ── Panel ─────────────────────────────────────────────────────
const dialogo = document.querySelector<HTMLDialogElement>('[data-pedido]');
const lista = document.querySelector<HTMLUListElement>('[data-pedido-items]');
const tpl = document.querySelector<HTMLTemplateElement>('[data-tpl-item]');
const form = document.querySelector<HTMLFormElement>('[data-pedido-form]');
const pie = document.querySelector<HTMLElement>('[data-pedido-pie]');
const vacioEl = document.querySelector<HTMLElement>('[data-pedido-vacio]');
const enviar = document.querySelector<HTMLAnchorElement>('[data-pedido-enviar]');
const BASE = url('/').replace(/\/$/, '');

let ultimoFoco: HTMLElement | null = null;

function abrir() {
  if (!dialogo || dialogo.open) return;
  ultimoFoco = document.activeElement as HTMLElement | null;
  llenarFormulario();
  dialogo.classList.remove('cerrando');
  dialogo.showModal();
}

function cerrar() {
  if (!dialogo?.open || dialogo.classList.contains('cerrando')) return;
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const terminar = () => {
    dialogo.classList.remove('cerrando');
    dialogo.close();
    ultimoFoco?.focus?.();
  };
  if (reducido) return terminar();
  dialogo.classList.add('cerrando');
  setTimeout(terminar, 230);
}

function llenarFormulario() {
  if (!form) return;
  const f = form.elements as unknown as Record<string, HTMLInputElement & RadioNodeList>;
  f.nombre.value = estado.nombre;
  f.direccion.value = estado.direccion;
  f.nota.value = estado.nota;
  f.entrega.value = estado.entrega;
  mostrarDireccion();
}

function mostrarDireccion() {
  form?.querySelector<HTMLElement>('[data-solo-envio]')?.toggleAttribute('hidden', estado.entrega !== 'envio');
}

function renderLista() {
  if (!lista || !tpl) return;
  // conservar el foco si se tocó + / − dentro del panel
  const activo = document.activeElement as HTMLElement | null;
  const focoSlug = activo?.closest<HTMLElement>('.item')?.dataset.slug;
  const focoAccion = activo?.dataset.itemAccion;

  lista.replaceChildren(
    ...estado.items.map((i) => {
      const li = tpl.content.firstElementChild!.cloneNode(true) as HTMLLIElement;
      li.dataset.slug = i.slug;
      const img = li.querySelector('img')!;
      img.src = i.imagen ? url(i.imagen) : `${BASE}/pictos/${i.picto}${i.tema === 'agua' ? '-agua' : ''}.svg`;
      if (i.tema) img.dataset.tema = i.tema;
      li.querySelector('.item-marca')!.textContent = i.marca ?? '';
      const a = li.querySelector<HTMLAnchorElement>('.item-nombre')!;
      a.textContent = i.nombre;
      a.href = url(`/producto/${i.slug}`);
      li.querySelector('.item-codigo')!.textContent = `Cód. ${i.codigo}`;
      li.querySelector('.item-n')!.textContent = String(i.cantidad);
      li.querySelector('.item-cantidad')!.setAttribute('aria-label', `Cantidad de ${i.nombre}`);
      return li;
    })
  );

  if (focoSlug && focoAccion) {
    lista
      .querySelector<HTMLElement>(`.item[data-slug="${CSS.escape(focoSlug)}"] [data-item-accion="${focoAccion}"]`)
      ?.focus();
  }
}

// ── Pintar todo ───────────────────────────────────────────────
function render() {
  const n = total();
  document.querySelectorAll<HTMLElement>('[data-pedido-cantidad]').forEach((el) => {
    el.textContent = String(n);
    el.toggleAttribute('data-cero', n === 0);
  });
  document.querySelectorAll<HTMLElement>('[data-pedido-resumen]').forEach((el) => (el.textContent = plural(n)));
  document.querySelectorAll<HTMLElement>('[data-pedido-flotante]').forEach((el) => (el.hidden = n === 0));
  document.documentElement.classList.toggle('con-pedido', n > 0);

  document.querySelectorAll<HTMLElement>('[data-producto]').forEach((card) => {
    const slug = card.dataset.slug;
    if (!slug) return;
    const c = cantidadDe(slug);
    card.querySelectorAll<HTMLElement>('[data-agregar]').forEach((a) => {
      a.dataset.cantidad = String(c);
      const nEl = a.querySelector('[data-n]');
      if (nEl) nEl.textContent = String(c);
    });
  });

  vacioEl?.toggleAttribute('hidden', n > 0);
  form?.toggleAttribute('hidden', n === 0);
  if (pie) pie.hidden = n === 0;
  if (enviar) enviar.href = n ? waLink(mensaje()) : '#';
  renderLista();
}

function saltarContador() {
  document.querySelectorAll<HTMLElement>('.contador[data-pedido-cantidad], .pf-n').forEach((el) => {
    el.classList.remove('salto');
    void el.offsetWidth;
    el.classList.add('salto');
  });
}

function leerProducto(el: HTMLElement): Producto | null {
  try {
    return JSON.parse(el.dataset.producto || '');
  } catch {
    return null;
  }
}

// ── Eventos ───────────────────────────────────────────────────
document.addEventListener('click', (ev) => {
  const t = ev.target as Element | null;
  if (!t?.closest) return;

  if (t.closest('[data-abrir-pedido]')) {
    ev.preventDefault();
    abrir();
    return;
  }
  if (t.closest('[data-cerrar-pedido]')) {
    cerrar();
    return;
  }

  // Botones de las tarjetas y de la ficha de producto
  const boton = t.closest<HTMLElement>('[data-agregar] [data-accion]');
  if (boton) {
    const card = boton.closest<HTMLElement>('[data-producto]');
    const p = card && leerProducto(card);
    if (!card || !p) return;
    const antes = cantidadDe(p.slug);
    const despues = boton.dataset.accion === 'sumar' ? antes + 1 : antes - 1;
    setCantidad(p, despues);
    const control = boton.closest<HTMLElement>('[data-agregar]')!;
    if (antes === 0 && despues > 0) {
      saltarContador();
      control.querySelector<HTMLElement>('.agregar-stepper [data-accion="sumar"]')?.focus();
      toast(`Sumaste “${p.nombre}” al pedido.`, { texto: 'Ver pedido', alHacer: abrir });
    } else if (despues === 0) {
      control.querySelector<HTMLElement>('.agregar-btn')?.focus();
      anunciar(`Quitaste ${p.nombre} del pedido.`);
    } else {
      if (despues > antes) saltarContador();
      anunciar(`${p.nombre}: ${despues} en el pedido.`);
    }
    return;
  }

  // Botones dentro del panel
  const accion = t.closest<HTMLElement>('[data-item-accion]');
  if (accion) {
    const slug = accion.closest<HTMLElement>('.item')?.dataset.slug;
    const item = estado.items.find((i) => i.slug === slug);
    if (!item) return;
    const tipo = accion.dataset.itemAccion;
    if (tipo === 'quitar' || (tipo === 'restar' && item.cantidad === 1)) {
      const copia = { ...item };
      const pos = estado.items.indexOf(item);
      setCantidad(item, 0);
      (lista?.querySelector<HTMLElement>('.item [data-item-accion="restar"]') ?? enviar)?.focus();
      toast(`Quitaste “${copia.nombre}”.`, {
        texto: 'Deshacer',
        alHacer: () => {
          estado.items.splice(Math.min(pos, estado.items.length), 0, copia);
          guardar();
          render();
        },
      });
    } else {
      setCantidad(item, item.cantidad + (tipo === 'sumar' ? 1 : -1));
      anunciar(`${item.nombre}: ${cantidadDe(item.slug)}.`);
    }
    return;
  }

  if (t.closest('[data-pedido-vaciar]')) {
    const copia = estado.items.map((i) => ({ ...i }));
    estado.items = [];
    guardar();
    render();
    dialogo?.querySelector<HTMLElement>('[data-cerrar-pedido]')?.focus();
    toast('Vaciaste el pedido.', {
      texto: 'Deshacer',
      alHacer: () => {
        estado.items = copia;
        guardar();
        render();
      },
    });
    return;
  }

  if (t.closest('[data-pedido-enviar]') && total() > 0) {
    setTimeout(
      () =>
        toast('Se abrió WhatsApp con tu pedido. Cuando te confirmemos, podés vaciar la lista.', undefined, 7000),
      400
    );
  }
});

// cerrar tocando afuera del panel
dialogo?.addEventListener('click', (ev) => {
  if (ev.target === dialogo) cerrar();
});
// Escape con animación
dialogo?.addEventListener('cancel', (ev) => {
  ev.preventDefault();
  cerrar();
});

form?.addEventListener('input', (ev) => {
  const el = ev.target as HTMLInputElement;
  if (el.name === 'entrega') {
    estado.entrega = el.value === 'envio' ? 'envio' : 'retiro';
    mostrarDireccion();
  } else if (el.name === 'nombre' || el.name === 'direccion' || el.name === 'nota') {
    estado[el.name] = el.value.slice(0, 400);
  }
  guardar();
  if (enviar && total()) enviar.href = waLink(mensaje());
});
form?.addEventListener('submit', (ev) => ev.preventDefault());

// sincronizar entre pestañas
window.addEventListener('storage', (ev) => {
  if (ev.key !== CLAVE) return;
  estado = cargar();
  render();
});

// abrir el pedido desde un enlace (…#pedido)
if (location.hash === '#pedido') abrir();

render();
