// Avisos cortos en pantalla + anuncios para lectores de pantalla.

type Accion = { texto: string; alHacer: () => void };

function cerrar(el: HTMLElement) {
  if (el.dataset.cerrando) return;
  el.dataset.cerrando = '1';
  el.classList.add('toast-sale');
  const quitar = () => el.remove();
  el.addEventListener('animationend', quitar, { once: true });
  setTimeout(quitar, 400);
}

export function toast(texto: string, accion?: Accion, ms = 4600) {
  const region = document.querySelector<HTMLElement>('[data-toasts]');
  if (!region) return;
  region.querySelectorAll<HTMLElement>('.toast').forEach(cerrar);

  const el = document.createElement('div');
  el.className = 'toast';
  const p = document.createElement('p');
  p.textContent = texto;
  el.append(p);

  if (accion) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'toast-accion';
    b.textContent = accion.texto;
    b.addEventListener('click', () => {
      accion.alHacer();
      cerrar(el);
    });
    el.append(b);
  }

  region.append(el);
  let timer = window.setTimeout(() => cerrar(el), ms);
  el.addEventListener('pointerenter', () => clearTimeout(timer));
  el.addEventListener('pointerleave', () => (timer = window.setTimeout(() => cerrar(el), 1800)));
  el.addEventListener('focusin', () => clearTimeout(timer));
}

export function anunciar(texto: string) {
  const r = document.querySelector<HTMLElement>('[data-anuncio]');
  if (!r) return;
  r.textContent = '';
  window.setTimeout(() => (r.textContent = texto), 60);
}
