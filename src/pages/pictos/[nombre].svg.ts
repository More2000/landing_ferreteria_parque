// Versión en archivo de cada ilustración, para usarla como <img> (por ejemplo en el pedido).
// Cada una sale en dos colores: <nombre>.svg (detalle oro) y <nombre>-agua.svg (celeste, para piletas).
import type { APIRoute, GetStaticPaths } from 'astro';
import { pictos, nombresPictos } from '../../data/pictos';

export const getStaticPaths: GetStaticPaths = () =>
  nombresPictos.flatMap((nombre) => [{ params: { nombre } }, { params: { nombre: `${nombre}-agua` } }]);

export const GET: APIRoute = ({ params }) => {
  const pedido = params.nombre as string;
  const agua = pedido.endsWith('-agua');
  const cuerpo = pictos[agua ? pedido.slice(0, -5) : pedido] ?? '';
  const acento = agua ? '#1883ff' : '#daa520';
  const fondo = agua ? '#e8f2ff' : '#ece5d5';
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#16201b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    `<style>.a{fill:${acento}}.h{fill:${fondo}}.fina{stroke-width:1}.ao{stroke:${acento};stroke-width:2.2}</style>` +
    cuerpo.replace(/\s+/g, ' ').trim() +
    '</svg>';
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
