/**
 * Datos del sitio de ejemplo "La Esquina de Tere" (comercio FICTICIO).
 *
 * PRECIOS ILUSTRATIVOS, redondeados a partir de la investigación de competencia
 * (C:\Dev\mindwave-clientes\deliverables\san_guchiito\research\, capturas 26/27-10-2026):
 *  - [S33] Grippa'z (Miramar): "ñoquis con boloñesa a solo $9900" (11-sep-2026)
 *  - [S21] Mucho Gusto (Miramar): sándwich milanesa completo $13.500, lomo completo $14.500
 *  - [S12] Monchi's (Miramar): sándwiches entre $18.000 y $24.000
 *  - Referentes [10][11] Zorba Catering (CABA): lunch 5 personas $70.000, 10 personas $115.000;
 *    "party" $12.900 a $20.900 por persona; menores de 5 a 12 años abonan el 50 %
 *  - Referentes [1][2] Sandwichs & Co: anticipación mínima 24 h; [32] Quijote: 48 h
 * ESTIMADOS SIN FUENTE DIRECTA (marcados con `estimado: true`): empanadas, medio pollo,
 * guarniciones y postre. En un sitio real, todos los precios los carga el comercio.
 */

export const IMG = '/ejemplos/rotiseria';

export const NEGOCIO = {
  nombre: 'La Esquina de Tere',
  rubro: 'Rotisería y viandas',
  ciudad: 'Miramar',
  direccion: 'Calle Ejemplo 123, Miramar (dirección ficticia)',
  horario: 'Martes a domingo · 11 a 15 h y 19 a 23 h',
  cerrado: 'Lunes cerrado',
  preciosAl: '13/11/2026',
  anticipacionCatering: 48, // horas
};

/** WhatsApp real de MindWave: destino del aviso "esto es un ejemplo". */
export const MINDWAVE_WA = '5492291455602';

export type Categoria = 'empanadas' | 'platos' | 'pastas' | 'tartas' | 'guarniciones' | 'postres';

export const CATEGORIAS: { id: Categoria; label: string }[] = [
  { id: 'empanadas', label: 'Empanadas' },
  { id: 'platos', label: 'Platos' },
  { id: 'pastas', label: 'Pastas' },
  { id: 'tartas', label: 'Tartas y tortillas' },
  { id: 'guarniciones', label: 'Guarniciones' },
  { id: 'postres', label: 'Postres' },
];

export interface Producto {
  id: string;
  cat: Categoria;
  nombre: string;
  desc: string;
  precio: number;
  unidad: string;
  img?: string;
  rinde?: string;
  tag?: string;
  estimado?: boolean;
}

export const CARTA: Producto[] = [
  { id: 'emp-carne', cat: 'empanadas', nombre: 'Empanada de carne cortada a cuchillo', desc: 'Al horno, con cebolla de verdeo y huevo.', precio: 1500, unidad: 'c/u', img: 'empanadas', tag: 'La más pedida', estimado: true },
  { id: 'emp-jyq', cat: 'empanadas', nombre: 'Empanada de jamón y queso', desc: 'Clásica, con mozzarella.', precio: 1500, unidad: 'c/u', estimado: true },
  { id: 'emp-verdura', cat: 'empanadas', nombre: 'Empanada de verdura', desc: 'Acelga, salsa blanca y queso.', precio: 1500, unidad: 'c/u', estimado: true },
  { id: 'emp-docena', cat: 'empanadas', nombre: 'Docena surtida', desc: 'Elegís los gustos al confirmar el pedido.', precio: 16500, unidad: 'x 12', rinde: 'Para 4 a 6 personas', estimado: true },

  { id: 'milanesa', cat: 'platos', nombre: 'Milanesa con papas fritas', desc: 'De nalga, con limón. Napolitana +$1.500.', precio: 12900, unidad: 'porción', img: 'milanesa' },
  { id: 'pollo', cat: 'platos', nombre: 'Pollo al spiedo entero', desc: 'Dorado, con chimichurri de la casa.', precio: 14500, unidad: 'entero', img: 'pollo', rinde: 'Para 3 o 4 personas' },
  { id: 'medio-pollo', cat: 'platos', nombre: 'Medio pollo al spiedo', desc: 'Con chimichurri.', precio: 8500, unidad: '½ pollo', estimado: true },

  { id: 'lasagna', cat: 'pastas', nombre: 'Lasagna de carne', desc: 'En bandeja, lista para calentar.', precio: 11900, unidad: 'porción', img: 'lasagna' },
  { id: 'noquis', cat: 'pastas', nombre: 'Ñoquis de papa', desc: 'Con boloñesa o fileto. Los 29, con descuento.', precio: 9900, unidad: 'porción', img: 'noquis' },

  { id: 'tarta', cat: 'tartas', nombre: 'Tarta de jamón, queso y tomate', desc: 'Masa casera.', precio: 13500, unidad: 'entera', img: 'tarta', rinde: '6 porciones' },
  { id: 'tortilla', cat: 'tartas', nombre: 'Tortilla de papa', desc: 'Jugosa o cocida, como la pidas.', precio: 10900, unidad: 'entera', img: 'tortilla', rinde: '4 porciones' },

  { id: 'papas', cat: 'guarniciones', nombre: 'Papas fritas', desc: 'Porción grande.', precio: 5900, unidad: 'porción', img: 'papas', estimado: true },
  { id: 'ensalada', cat: 'guarniciones', nombre: 'Ensalada de estación', desc: 'Verdes, tomate, zanahoria y huevo.', precio: 6500, unidad: 'porción', img: 'ensalada', estimado: true },

  { id: 'flan', cat: 'postres', nombre: 'Flan casero', desc: 'Con dulce de leche o crema.', precio: 3900, unidad: 'porción', img: 'flan', estimado: true },
];

export interface Paquete {
  id: string;
  nombre: string;
  porPersona: number;
  ideal: string;
  incluye: string[];
  destacado?: boolean;
}

/** Precio por persona dentro del rango "party" de Zorba ($12.900–$20.900). */
export const PAQUETES: Paquete[] = [
  { id: 'reunion', nombre: 'Reunión', porPersona: 12900, ideal: 'Cumple en casa, oficina, juntada', incluye: ['Empanadas surtidas (4 por persona)', 'Sándwiches de miga', 'Tarta y tortilla en porciones'] },
  { id: 'almuerzo', nombre: 'Almuerzo completo', porPersona: 16900, ideal: 'Comida principal para el grupo', incluye: ['Entrada de empanadas', 'Pollo al spiedo o lasagna', 'Ensalada y papas', 'Flan o postre del día'], destacado: true },
  { id: 'fiesta', nombre: 'Fiesta', porPersona: 20900, ideal: 'Eventos largos, bautismos, aniversarios', incluye: ['Recepción de miga y empanadas', 'Dos platos principales a elección', 'Guarniciones y postre', 'Vajilla descartable incluida'] },
];

export const CATERING_MIN_PERSONAS = 10;

export type Momento = 'comida' | 'picada' | 'evento';

/**
 * Regla ORIENTATIVA para la guía "¿cuántos pido?".
 * En un sitio real la define el comercio (la investigación lo marca como dato a pedir al cliente).
 */
export const REGLA: Record<Momento, { label: string; ayuda: string; porAdulto: number; porMenor: number }> = {
  comida: { label: 'Es la comida principal', ayuda: 'Almuerzo o cena solo con empanadas', porAdulto: 4, porMenor: 2 },
  picada: { label: 'Es para picar', ayuda: 'Hay otra comida o es una merienda', porAdulto: 2, porMenor: 1 },
  evento: { label: 'Evento largo', ayuda: 'Varias horas, gente que va y viene', porAdulto: 5, porMenor: 3 },
};

export const FAQ: { q: string; a: string }[] = [
  { q: '¿Con cuánta anticipación tengo que pedir?', a: 'La carta del día se pide en el momento. Catering y pedidos de más de 6 docenas, con 48 h de anticipación. En fechas especiales (fiestas, Día de la Madre), consultá antes.' },
  { q: '¿Hacen delivery?', a: 'Sí, dentro del casco urbano de Miramar. Fuera de esa zona se coordina por WhatsApp. También podés retirar en el local.' },
  { q: '¿Cómo puedo pagar?', a: 'Efectivo, transferencia y Mercado Pago. Para catering se pide una seña del 30 %.' },
  { q: '¿Hay opciones sin TACC o vegetarianas?', a: 'Vegetarianas sí (verdura, tarta, tortilla). Sin TACC no, porque trabajamos con harina en la misma cocina.' },
  { q: '¿Cuál es el mínimo para catering?', a: `${CATERING_MIN_PERSONAS} personas. Menores de 5 a 12 años pagan el 50 %.` },
];

export const ars = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');
