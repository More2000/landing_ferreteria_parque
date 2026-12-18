// Versión en archivo de cada ilustración, para usarla como <img> (por ejemplo en el pedido).
import type { APIRoute, GetStaticPaths } from 'astro';
import { pictos, nombresPictos } from '../../data/pictos';

export const getStaticPaths: GetStaticPaths = () => nombresPictos.map((nombre) => ({ params: { nombre } }));

export const GET: APIRoute = ({ params }) => {
  const cuerpo = pictos[params.nombre as string] ?? '';
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#16201b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    '<style>.a{fill:#daa520}.h{fill:#ece5d5}.fina{stroke-width:1}.ao{stroke:#daa520;stroke-width:2.2}</style>' +
    cuerpo.replace(/\s+/g, ' ').trim() +
    '</svg>';
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
