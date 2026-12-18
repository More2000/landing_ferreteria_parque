// Filtros del catálogo: rubro/módulo, marca, búsqueda y orden. Sincroniza la URL.
import { normalizar } from '../lib/utils';

const plural = (n: number) => (n === 1 ? '1 producto' : `${n} productos`);

document.querySelectorAll<HTMLElement>('[data-catalogo]').forEach((root) => {
  const campo = (root.dataset.campo === 'categoria' ? 'categoria' : 'sub') as 'sub' | 'categoria';
  const paramChip = campo === 'sub' ? 'sub' : 'modulo';
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-chip]')];
  const q = root.querySelector<HTMLInputElement>('[data-filtro-q]');
  const marca = root.querySelector<HTMLSelectElement>('[data-filtro-marca]');
  const orden = root.querySelector<HTMLSelectElement>('[data-orden]');
  const grilla = root.querySelector<HTMLElement>('[data-grilla]');
  const conteo = root.querySelector<HTMLElement>('[data-conteo]');
  const vacio = root.querySelector<HTMLElement>('[data-vacio]');
  const vacioWa = root.querySelector<HTMLAnchorElement>('[data-vacio-wa]');
  const chipsBarra = root.querySelector<HTMLElement>('.chips-barra');
  if (!grilla) return;

  const items = [...grilla.querySelectorAll<HTMLElement>('[data-item]')].map((li) => {
    const card = li.querySelector<HTMLElement>('[data-producto]')!;
    return {
      li,
      chip: card.dataset[campo] ?? '',
      marca: card.dataset.marca ?? '',
      texto: card.dataset.texto ?? '',
      nombre: card.dataset.nombre ?? '',
    };
  });
  const original = items.slice();

  // estado inicial desde la URL
  const params = new URLSearchParams(location.search);
  let chip = params.get(paramChip) ?? '';
  if (!chips.some((c) => c.dataset.chip === chip)) chip = '';
  if (q) q.value = params.get('q') ?? '';
  if (marca) {
    const m = params.get('marca') ?? '';
    if ([...marca.options].some((o) => o.value === m)) marca.value = m;
  }
  if (orden) {
    const o = params.get('orden') ?? '';
    if ([...orden.options].some((x) => x.value === o)) orden.value = o;
  }

  const coincide = (it: (typeof items)[number], conChip: string, tokens: string[], m: string) =>
    (!conChip || it.chip === conChip) && (!m || it.marca === m) && tokens.every((t) => it.texto.includes(t));

  function aplicar({ sincronizar = true, ordenar = false } = {}) {
    const texto = q?.value.trim() ?? '';
    const tokens = normalizar(texto).split(/\s+/).filter(Boolean);
    const m = marca?.value ?? '';

    let n = 0;
    for (const it of items) {
      const ok = coincide(it, chip, tokens, m);
      it.li.hidden = !ok;
      if (ok) n++;
    }

    for (const c of chips) {
      const valor = c.dataset.chip ?? '';
      c.setAttribute('aria-pressed', String(valor === chip));
      const cuantos = items.filter((it) => coincide(it, valor, tokens, m)).length;
      const nEl = c.querySelector('[data-chip-n]');
      if (nEl) nEl.textContent = String(cuantos);
      c.toggleAttribute('data-vacio-chip', cuantos === 0 && valor !== chip);
    }

    if (ordenar) {
      const o = orden?.value ?? 'relevancia';
      const lista =
        o === 'relevancia'
          ? original
          : items.slice().sort((a, b) => {
              if (o === 'marca') return a.marca.localeCompare(b.marca, 'es') || a.nombre.localeCompare(b.nombre, 'es');
              const r = a.nombre.localeCompare(b.nombre, 'es');
              return o === 'za' ? -r : r;
            });
      grilla!.append(...lista.map((it) => it.li));
    }

    if (conteo) conteo.textContent = plural(n);
    if (vacio) vacio.hidden = n > 0;
    if (vacioWa && n === 0) {
      const u = new URL(vacioWa.href);
      u.searchParams.set(
        'text',
        texto
          ? `¡Hola! Estoy buscando "${texto}" y no lo encontré en la web. ¿Lo tienen?`
          : '¡Hola! Estoy buscando un producto y no lo encontré en la web.'
      );
      vacioWa.href = u.toString();
    }

    if (sincronizar) {
      const u = new URL(location.href);
      const set = (k: string, v: string) => (v ? u.searchParams.set(k, v) : u.searchParams.delete(k));
      set(paramChip, chip);
      set('marca', m);
      set('q', texto);
      set('orden', orden && orden.value !== 'relevancia' ? orden.value : '');
      history.replaceState(history.state, '', u);
    }
  }

  function subirAlCatalogo() {
    if (!chipsBarra) return;
    const top = root.getBoundingClientRect().top;
    if (top < 0) window.scrollTo({ top: window.scrollY + top, behavior: 'auto' });
  }

  chips.forEach((c) =>
    c.addEventListener('click', () => {
      chip = c.dataset.chip ?? '';
      aplicar();
      c.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      subirAlCatalogo();
    })
  );

  let espera = 0;
  q?.addEventListener('input', () => {
    clearTimeout(espera);
    espera = window.setTimeout(() => aplicar(), 120);
  });
  q?.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      q.blur();
    }
  });
  marca?.addEventListener('change', () => aplicar());
  orden?.addEventListener('change', () => aplicar({ ordenar: true }));

  root.querySelector('[data-limpiar]')?.addEventListener('click', () => {
    chip = '';
    if (q) q.value = '';
    if (marca) marca.value = '';
    aplicar();
    q?.focus();
  });

  aplicar({ sincronizar: false, ordenar: true });
});
