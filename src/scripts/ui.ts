// Comportamientos generales: apariciones al scroll, cabecera, buscador y carruseles.
import { toast } from './toast';

const html = document.documentElement;
const reducido = matchMedia('(prefers-reduced-motion: reduce)');

// ── Aparición al entrar en pantalla ──────────────────────────
const elementos = document.querySelectorAll<HTMLElement>('[data-aparece]');
if ('IntersectionObserver' in window && !reducido.matches) {
  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
  );
  elementos.forEach((el) => io.observe(el));
} else {
  elementos.forEach((el) => el.classList.add('visible'));
}

// ── Cabecera: sombra al bajar y se esconde mientras se scrollea hacia abajo ──
const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
if (cabecera) {
  const medir = () => html.style.setProperty('--cabecera-h', `${cabecera.offsetHeight}px`);
  medir();
  if ('ResizeObserver' in window) new ResizeObserver(medir).observe(cabecera);

  let ultimo = window.scrollY;
  let pendiente = false;
  const actualizar = () => {
    pendiente = false;
    const y = Math.max(0, window.scrollY);
    html.classList.toggle('con-scroll', y > 4);
    const delta = y - ultimo;
    if (Math.abs(delta) < 8) return;
    const ocupado =
      html.classList.contains('buscando') || cabecera.contains(document.activeElement) || cabecera.matches(':hover');
    html.classList.toggle('cabecera-oculta', delta > 0 && y > 360 && !ocupado);
    ultimo = y;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(actualizar);
      }
    },
    { passive: true }
  );
  cabecera.addEventListener('focusin', () => html.classList.remove('cabecera-oculta'));
}

// ── Buscador desplegable en el celular ───────────────────────
const abrirBuscador = document.querySelector<HTMLAnchorElement>('[data-abrir-buscador]');
const buscador = document.querySelector<HTMLFormElement>('[data-buscador]');
if (abrirBuscador && buscador) {
  const input = buscador.querySelector<HTMLInputElement>('input[type="search"]');
  const setAbierto = (abierto: boolean) => {
    html.classList.toggle('buscando', abierto);
    abrirBuscador.setAttribute('aria-expanded', String(abierto));
    if (abierto) input?.focus();
  };
  abrirBuscador.addEventListener('click', (ev) => {
    ev.preventDefault();
    setAbierto(!html.classList.contains('buscando'));
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && html.classList.contains('buscando')) {
      setAbierto(false);
      abrirBuscador.focus();
    }
  });
  document.addEventListener('click', (ev) => {
    const t = ev.target as Node;
    if (html.classList.contains('buscando') && !buscador.contains(t) && !abrirBuscador.contains(t)) setAbierto(false);
  });
  // en la página de búsqueda, el campo arranca con lo buscado
  const q = new URLSearchParams(location.search).get('q');
  if (q && input && location.pathname.replace(/\/$/, '').endsWith('/buscar')) input.value = q;
}

// ── Carruseles horizontales con flechas ──────────────────────
document.querySelectorAll<HTMLElement>('[data-carrusel]').forEach((root) => {
  const pista = root.querySelector<HTMLElement>('[data-pista]');
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-next]');
  if (!pista) return;
  const paso = () => Math.max(pista.clientWidth * 0.8, 240);
  const estado = () => {
    const max = pista.scrollWidth - pista.clientWidth - 2;
    if (prev) prev.disabled = pista.scrollLeft <= 2;
    if (next) next.disabled = pista.scrollLeft >= max;
  };
  prev?.addEventListener('click', () =>
    pista.scrollBy({ left: -paso(), behavior: reducido.matches ? 'auto' : 'smooth' })
  );
  next?.addEventListener('click', () =>
    pista.scrollBy({ left: paso(), behavior: reducido.matches ? 'auto' : 'smooth' })
  );
  pista.addEventListener('scroll', estado, { passive: true });
  window.addEventListener('resize', estado);
  estado();
});

// ── Compartir (ficha de producto) ────────────────────────────
document.querySelectorAll<HTMLButtonElement>('[data-compartir]').forEach((b) => {
  b.addEventListener('click', async () => {
    const datos = { title: document.title, url: location.href };
    try {
      if (navigator.share) await navigator.share(datos);
      else {
        await navigator.clipboard.writeText(location.href);
        toast('Copiamos el enlace del producto.');
      }
    } catch {
      /* el usuario canceló */
    }
  });
});
