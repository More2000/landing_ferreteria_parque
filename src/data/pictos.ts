// Ilustraciones de producto dibujadas a mano en una grilla de 48 × 48.
// Se usan cuando un producto todavía no tiene foto.
// Clases: .a = relleno dorado · .h = "agujero" (color de fondo) · .fina = trazo fino · .ao = trazo dorado

export const pictos: Record<string, string> = {
  taladro: `
    <path d="M9 12h21a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4H9a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z"/>
    <path d="M34 14.5h4v6h-4"/><path d="M38 17.5h7"/>
    <path d="M14 23l-1.8 13h9.6L23 23"/>
    <rect class="a" x="9.5" y="36" width="15" height="5.5" rx="1.5"/>
    <path d="M12 16.5h9"/><path d="M23 26.5h2.5"/>`,
  amoladora: `
    <rect x="4" y="17" width="25" height="9" rx="4.5"/>
    <path d="M29 15h7a2 2 0 0 1 2 2v9h-9z"/><path d="M33.5 26v3"/>
    <ellipse class="a" cx="33.5" cy="31" rx="10" ry="2.2"/>
    <path d="M38 19.5l6-4"/><path d="M9 21.5h8"/>`,
  minitorno: `
    <path d="M8 19h21l7 3v4l-7 3H8a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3z"/>
    <path d="M36 24h8"/><circle class="a" cx="12" cy="24" r="2.4"/>
    <path d="M18 21.5v5M21.5 21.5v5"/><path d="M5 25c-3 1-3 9 2 11"/>`,
  llave: `
    <g transform="rotate(45 24 24)">
      <path d="M21 3.68V9h6V3.68A7 7 0 0 1 26.5 16.54v16.01A6 6 0 1 1 21.5 32.55V16.54A7 7 0 0 1 21 3.68z"/>
      <path class="a" d="M26.8 38l-1.4 2.42h-2.8L21.2 38l1.4-2.42h2.8z"/>
    </g>`,
  'llave-ajustable': `
    <g transform="rotate(-40 24 24)">
      <path d="M20.5 3.81V10h7V3.81A8 8 0 0 1 26.5 18.6V40a2.5 2.5 0 0 1-5 0V18.6A8 8 0 0 1 20.5 3.81z"/>
      <rect class="a" x="21" y="12.2" width="6" height="3.2" rx="1"/>
      <circle cx="24" cy="39.6" r="1"/>
    </g>`,
  tubos: `
    <circle cx="14" cy="14" r="6.5"/><circle class="a" cx="14" cy="14" r="2.6"/>
    <path d="M17.15 19.69 35.33 37.87a1.8 1.8 0 0 0 2.54-2.54L19.69 17.15"/>
    <rect x="27" y="7" width="8" height="12" rx="1.5"/><path d="M27 10.5h8"/>
    <rect x="37.5" y="10" width="6" height="9" rx="1.2"/><path d="M37.5 13h6"/>`,
  destornillador: `
    <g transform="rotate(40 24 24)">
      <rect class="a" x="19.5" y="3" width="9" height="17" rx="3.5"/>
      <path d="M22 7v9M24 7v9M26 7v9"/>
      <path d="M22 20h4v3.5h-4z"/><path d="M24 23.5V40"/>
      <path d="M22.6 40h2.8l-.5 4.5h-1.8z"/>
    </g>`,
  martillo: `
    <g transform="rotate(-35 24 24)">
      <path d="M14 9h18v8H14z"/><path d="M32 8h5.5v10H32"/>
      <path d="M14 10c-4.5-.5-7.5 1.5-9 5.5 3-1.5 6-1.8 9-1"/>
      <rect class="a" x="20.2" y="17" width="5.6" height="26" rx="2.2"/>
    </g>`,
  cinta: `
    <rect x="7" y="11" width="24" height="24" rx="6"/>
    <circle class="a" cx="19" cy="23" r="5"/>
    <path d="M31 29.5h13v4.5H31"/>
    <path class="fina" d="M35 29.5v2M38 29.5v2.8M41 29.5v2"/><path d="M44 28.5v6.5"/>`,
  disco: `
    <circle cx="24" cy="24" r="17"/>
    <circle class="a" cx="24" cy="24" r="8.5"/>
    <circle class="h" cx="24" cy="24" r="3"/>
    <path class="fina" d="M24 10.5a13.5 13.5 0 0 1 11.7 6.75"/>
    <path class="fina" d="M35.6 13.4l.1 3.9-3.6-1.3"/>`,
  mecha: `
    <g transform="rotate(35 24 24)">
      <rect x="21.5" y="3" width="5" height="13" rx="1"/>
      <path d="M21 16v22M27 16v22"/>
      <path class="fina" d="M21 18l6 4M21 24l6 4M21 30l6 4"/>
      <path class="a" d="M21 38h6l-3 5.5z"/>
    </g>`,
  cepillo: `
    <rect x="22" y="4" width="4" height="10"/><path class="fina" d="M22 7h4M22 10h4"/>
    <rect class="a" x="17" y="14" width="14" height="5" rx="1"/>
    <path d="M12 19h24l-3 8H15z"/>
    <path class="fina" d="M15.5 27l-3.5 13M19 27l-1.5 13M22.5 27l-.5 13M26 27l.5 13M29.5 27l1.5 13M33 27l3.5 13"/>`,
  balde: `
    <rect x="9" y="11" width="30" height="5" rx="1.5"/>
    <path d="M11 16h26l-2.4 25a2 2 0 0 1-2 1.8H15.4a2 2 0 0 1-2-1.8z"/>
    <rect class="a" x="15.5" y="23" width="17" height="10" rx="1"/>
    <path d="M24 25.2c-1.7 2.1-2.4 3.4-2.4 4.3a2.4 2.4 0 0 0 4.8 0c0-.9-.7-2.2-2.4-4.3z"/>`,
  pastillas: `
    <ellipse class="a" cx="24" cy="12" rx="8.5" ry="3"/><path d="M15.5 12v4.5a8.5 3 0 0 0 17 0V12"/>
    <ellipse cx="14.5" cy="27" rx="8.5" ry="3"/><path d="M6 27v4.5a8.5 3 0 0 0 17 0V27"/>
    <ellipse cx="33.5" cy="30" rx="8.5" ry="3"/><path d="M25 30v4.5a8.5 3 0 0 0 17 0V30"/>`,
  bidon: `
    <rect class="a" x="17" y="7" width="9" height="5" rx="1"/>
    <path d="M15.5 12h12l4.5 6v22a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V18z"/>
    <path d="M32 20h2.5a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H32"/>
    <rect x="14.5" y="24" width="14" height="10" rx="1"/><path class="fina" d="M17.5 29h8"/>`,
  sacahojas: `
    <path d="M9 6h26a2 2 0 0 1 2 2v7c0 6.6-5.4 12-12 12h-6C12.4 27 7 21.6 7 15V8a2 2 0 0 1 2-2z"/>
    <path class="fina" d="M13 6v19.4M19 6v21M25 6v21M31 6v19.4M7 12h30M7.4 18h29.2M10.1 23h23.8"/>
    <rect class="a" x="20.25" y="27" width="3.5" height="18" rx="1.5"/>`,
  barrefondo: `
    <path d="M26 18l9-12"/>
    <rect class="a" x="20" y="18" width="8" height="6" rx="1"/>
    <path d="M8 32h32l-4-8H12z"/><path d="M9 35h30"/>
    <path class="fina" d="M11 35v3.5M15 35v3.5M19 35v3.5M23 35v3.5M27 35v3.5M31 35v3.5M35 35v3.5"/>`,
  manguera: `
    <circle cx="21" cy="25" r="14"/><circle cx="21" cy="25" r="9.5"/>
    <circle class="a" cx="21" cy="25" r="4.5"/>
    <path d="M35 25h4"/><path class="a" d="M39 22h4l2 1.5v3L43 28h-4z"/>`,
  kit: `
    <rect x="9" y="8" width="7.5" height="31" rx="3.75"/>
    <path class="a" d="M9 26h7.5v9.25a3.75 3.75 0 0 1-7.5 0z"/>
    <rect x="19.5" y="8" width="7.5" height="31" rx="3.75"/>
    <path class="fina" d="M19.5 30h7.5M9 13h7.5M19.5 13h7.5"/>
    <path d="M31 24h9v15a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z"/>
    <path d="M33.5 24v-4l2-3.5 2 3.5v4"/>`,
  dosificador: `
    <path class="a" d="M17 9h14l3 7H14z"/>
    <rect x="12" y="16" width="24" height="12" rx="2.5"/>
    <path class="fina" d="M18 19v6M22 19v6M26 19v6M30 19v6"/>
    <path d="M4 33c3.3-2.7 6.7 2.7 10 0s6.7 2.7 10 0 6.7 2.7 10 0 6.7 2.7 10 0"/>
    <path class="fina" d="M9 39c3.3-2.7 6.7 2.7 10 0s6.7 2.7 10 0 6.7 2.7 10 0"/>`,
  cartucho: `
    <rect x="5" y="17" width="27" height="14" rx="2"/>
    <rect class="a" x="11" y="17" width="12" height="14"/>
    <path d="M32 20.5h3l9 2.5v2l-9 2.5h-3z"/><path d="M8 17v14"/>`,
  pomo: `
    <path d="M6 15h3v18H6z"/>
    <path d="M9 15.5h20l5 5v7l-5 5H9z"/>
    <rect class="a" x="34" y="20.5" width="7" height="7" rx="1"/>
    <path class="fina" d="M13 21h11M13 27h7"/>`,
  tijera: `
    <path class="a" d="M22.5 20.5c1-7.5 6-12.5 13.5-13.5-.5 7.5-5.5 12.5-13.5 13.5z"/>
    <path d="M22.5 20.5c-4-3.2-9-4.2-13.5-2.2 2.8 3.2 7.8 4.6 13.5 2.2z"/>
    <path d="M21 22.5 12 40a2.2 2.2 0 0 0 4 1.8L24.2 24"/>
    <path d="M24.8 23.2 30 41a2.2 2.2 0 0 0 4.2-1.3L27.4 21.6"/>
    <circle class="h" cx="23.4" cy="21.9" r="2.2"/>`,
  serrucho: `
    <path d="M33 17v14H5v-6z"/>
    <path class="fina" d="M5 31l2 2.2 2-2.2 2 2.2 2-2.2 2 2.2 2-2.2 2 2.2 2-2.2 2 2.2 2-2.2 2 2.2 2-2.2 2 2.2"/>
    <path class="a" d="M33 14.5h6a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4h-6z"/>
    <rect class="h" x="36" y="19" width="4" height="9" rx="2"/>`,
  hacha: `
    <path d="M27.5 7c-2 13-1 25 2.5 36.5.4 1.3 2.8.9 2.6-.5C29.8 31 29 19 31 7"/>
    <path class="a" d="M29.5 9 15 6.5c-3.5 4.5-4.5 10-2.5 15.5L30 18z"/>`,
  motosierra: `
    <rect class="a" x="5" y="19" width="18" height="15" rx="3"/>
    <path d="M8 19v-5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5"/>
    <path d="M23 22h16a4.5 4.5 0 0 1 0 9H23"/>
    <path class="fina" stroke-dasharray="1.6 1.6" d="M23 19.5h16.5a7 7 0 0 1 0 14H23"/>`,
  pala: `
    <g transform="rotate(-20 24 24)">
      <path d="M20 4h8v4.5h-8z"/><rect x="22.8" y="8.5" width="2.4" height="17.5"/>
      <rect x="22" y="26" width="4" height="4" rx=".8"/>
      <path class="a" d="M16.5 30h15v6.5c0 3.8-3.2 6.9-7.5 9-4.3-2.1-7.5-5.2-7.5-9z"/>
    </g>`,
  rastrillo: `
    <rect x="22.8" y="3" width="2.4" height="27"/>
    <rect class="a" x="9" y="30" width="30" height="4" rx="1.5"/>
    <path d="M11 34v8M15.3 34v8M19.6 34v8M24 34v8M28.4 34v8M32.7 34v8M37 34v8"/>`,
  carretilla: `
    <path class="a" d="M8 15h31l-6 12H14z"/>
    <path d="M14 27h18l4 9"/><path d="M14 27 4 22"/>
    <path d="M16 27v8M14 35h4"/>
    <circle cx="36" cy="36" r="5"/><circle cx="36" cy="36" r="1.2"/>`,
  aspersor: `
    <path d="M22.5 31v9l1.5 4 1.5-4v-9"/>
    <rect class="a" x="20" y="24" width="8" height="7" rx="1.2"/>
    <path d="M24 24v-5l9-6"/><path d="M24 19l-7-4.5"/><circle cx="15.4" cy="13.4" r="2"/>
    <path class="fina" stroke-dasharray="1.5 2.2" d="M35 11c3.5-1.5 6-4 7-7.5M36.5 15c3.5-.5 6.5-2 8-4.5"/>`,
  guantes: `
    <path d="M15 44V27.5l-4.6-6.2a2.1 2.1 0 0 1 3.3-2.6L17 23V9.5a2 2 0 0 1 4 0V21V6.5a2 2 0 0 1 4 0V21V8a2 2 0 0 1 4 0v13V11a2 2 0 0 1 4 0v17c0 6-2 10.5-5 13v3"/>
    <rect class="a" x="14" y="38" width="17" height="6.5" rx="1"/>`,
  tarugo: `
    <path d="M4 21.5h4v5H4z"/><path d="M8 24h4"/>
    <rect class="a" x="12" y="19" width="23" height="10" rx="2"/>
    <path d="M17 19v10M22 19v10M27 19v10"/>
    <path d="M35 19.5l6 4.5-6 4.5"/>
    <path class="fina" d="M14 15l2 4M14 33l2-4M30 15l2 4M30 33l2-4"/>`,
  cano: `
    <path d="M10 17h28M10 31h28"/>
    <path d="M10 17a3.5 7 0 0 0 0 14"/>
    <ellipse cx="38" cy="24" rx="3.5" ry="7"/>
    <ellipse class="h" cx="38" cy="24" rx="1.8" ry="4"/>
    <path class="ao" d="M12 27.5h23"/>`,
  codo: `
    <path d="M8 15h14a12 12 0 0 1 12 12v13"/>
    <path d="M8 25h12a4 4 0 0 1 4 4v11"/>
    <rect class="a" x="4" y="13" width="6" height="14" rx="1.2"/>
    <rect class="a" x="22" y="38" width="14" height="6" rx="1.2"/>`,
  'llave-luz': `
    <rect x="10" y="7" width="28" height="34" rx="3"/>
    <rect class="a" x="17.5" y="13" width="13" height="22" rx="2"/>
    <path d="M17.5 24h13"/>
    <circle cx="24" cy="10" r=".9"/><circle cx="24" cy="38" r=".9"/>`,
  termica: `
    <rect x="13" y="5" width="22" height="38" rx="2"/>
    <path d="M13 12h22M13 36h22"/>
    <rect class="a" x="20.5" y="16.5" width="7" height="11" rx="1.2"/>
    <circle cx="24" cy="8.5" r="1.4"/><circle cx="24" cy="39.5" r="1.4"/>
    <path class="fina" d="M17 31.5h6"/>`,
  cerradura: `
    <rect x="9" y="5" width="7" height="38" rx="1.5"/>
    <rect x="16" y="10" width="23" height="28" rx="1.5"/>
    <path d="M5 14h4v5H5zM5 25h4v4H5z"/>
    <circle cx="28" cy="18" r="3"/>
    <path class="a" d="M28 26.5a2.2 2.2 0 0 0-1.1 4.1L26.2 35h3.6l-.7-4.4A2.2 2.2 0 0 0 28 26.5z"/>`,
  candado: `
    <path d="M16.5 22v-6a7.5 7.5 0 0 1 15 0v6"/>
    <rect class="a" x="11" y="22" width="26" height="20" rx="3"/>
    <circle cx="24" cy="30.5" r="2.3"/><path d="M24 32.8v4"/>`,
};

export const nombresPictos = Object.keys(pictos);
