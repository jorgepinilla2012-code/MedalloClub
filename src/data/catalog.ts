import { ColorOption, Product } from '../types';

export const PHOTO_POKER_HERO =
  '/assets/aistudio/WhatsApp_Image_2026-12-07_at_2.52.33_PM__1__10992ed5.jpeg';
export const PHOTO_POKER_LINEUP =
  '/assets/aistudio/WhatsApp_Image_2026-12-07_at_2.52.33_PM_cc1b32e3.jpeg';

export const PHOTO_BARRIO_POBLADO =
  '/src/assets/images/gorra_barrio_el_poblado_1796673853845.jpg';
export const PHOTO_LINEUP_POBLADO =
  '/src/assets/images/lineup_barrio_el_poblado_1796676767690.jpg';

export const PHOTO_BARRIO_LAURELES =
  '/src/assets/images/gorra_barrio_laureles_1796673858954.jpg';
export const PHOTO_LINEUP_LAURELES =
  '/src/assets/images/lineup_barrio_laureles_1796676766576.jpg';

export const PHOTO_BARRIO_COMUNA_13 =
  '/assets/aistudio/Gorra_Comuna_13_60673b95.jpg';
export const PHOTO_LINEUP_COMUNA_13 =
  '/src/assets/images/lineup_barrio_comuna13_1796677192647.jpg';

export const PHOTO_BARRIO_ENVIGADO =
  '/assets/aistudio/Gorra_Envigado_770bd111.jpg';
export const PHOTO_LINEUP_ENVIGADO =
  '/src/assets/images/lineup_barrio_envigado_1796677192554.jpg';

export const PHOTO_BARRIO_BELEN =
  '/src/assets/images/gorra_barrio_belen_1796677193956.jpg';
export const PHOTO_LINEUP_BELEN =
  '/src/assets/images/lineup_barrio_belen_1796677192241.jpg';

export const PHOTO_BARRIO_ARANJUEZ =
  '/src/assets/images/gorra_barrio_aranjuez_1796677193445.jpg';
export const PHOTO_LINEUP_ARANJUEZ =
  '/src/assets/images/lineup_barrio_aranjuez_1796677193609.jpg';

export const PHOTO_BARRIOS_LINEUP =
  '/src/assets/images/barrios_medellin_lineup_1796673859937.jpg';

export const PHOTO_BUSO_POKER =
  '/src/assets/images/buso_poker_medellin_1796676766392.jpg';
export const PHOTO_CAMISETA_POKER =
  '/src/assets/images/camiseta_poker_medellin_1796676767085.jpg';
export const PHOTO_BUSO_BARRIOS =
  '/src/assets/images/buso_barrios_medellin_1796676767403.jpg';
export const PHOTO_CAMISETA_BARRIOS =
  '/src/assets/images/camiseta_barrios_medellin_1796676768108.jpg';

export const POKER_COLORS: ColorOption[] = [
  { id: 'negro-dorado', name: 'Negro / Dorado', primaryHex: '#131316', accentHex: '#D4A843' },
  { id: 'azul-dorado', name: 'Azul Marino / Dorado', primaryHex: '#17223B', accentHex: '#D4A843' },
  { id: 'vinotinto-dorado', name: 'Vinotinto / Dorado', primaryHex: '#541824', accentHex: '#D4A843' },
  { id: 'gris-negro', name: 'Gris / Negro', primaryHex: '#3B3C42', accentHex: '#141416' },
  { id: 'blanco-dorado', name: 'Blanco / Dorado', primaryHex: '#ECEAE4', accentHex: '#C59633' },
  { id: 'verde-dorado', name: 'Verde / Dorado', primaryHex: '#1B3326', accentHex: '#D4A843' },
];

// Ordered strictly by category: 1) Gorras, 2) Busos, 3) Camisetas
export const PRODUCTS: Product[] = [
  // === 1. GORRAS ===
  {
    id: 'gorra-poker-clasica',
    slug: 'gorra-poker-medellin-clasica',
    name: 'Gorra Snapback Poker Medellín — As de Picas',
    shortTitle: 'Gorra Poker Medellín',
    category: 'gorra',
    theme: 'poker',
    themeLabel: 'Poker Medellín',
    price: 89000,
    status: 'disponible',
    isLatest: true,
    description:
      'Nuestra gorra insignia en 6 combinaciones disponibles. Bordado 3D frontal y lateral, pin metálico de ficha de póker y ribete en visera.',
    highlights: [
      'Disponible en 6 colores con la misma horma y diseño 3D',
      'Frase trasera exclusiva: PIENSA. JUEGA. GANA.',
      'Pin metálico de ficha de póker en la visera',
      'Ajuste snapback regulable y cómodo (54–61 cm)',
    ],
    colors: POKER_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'POKER',
    emblemSubtext: 'MEDELLÍN',
    backText: 'PIENSA. JUEGA. GANA.',
    realPhoto: '/assets/items/poker_negro.jpg',
    lineupPhoto: PHOTO_POKER_LINEUP,
    colorImages: {
      'negro-dorado': '/assets/items/poker_negro.jpg',
      'azul-dorado': '/assets/items/poker_azul.jpg',
      'vinotinto-dorado': '/assets/items/poker_vinotinto.jpg',
      'gris-negro': '/assets/items/poker_gris.jpg',
      'blanco-dorado': '/assets/aistudio/Gorra_Poker_Medellin_8f5e3609.jpg',
      'verde-dorado': '/assets/items/poker_verde.jpg',
    },
    fitNote: 'Broche snapback trasero regulable con horma estructurada de 6 paneles.',
  },
  {
    id: 'gorra-barrio-poblado',
    slug: 'gorra-barrios-el-poblado',
    name: 'Gorra Snapback Barrios — El Poblado',
    shortTitle: 'Gorra El Poblado',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 89000,
    status: 'preventa',
    isLatest: true,
    description:
      'Colección territorial El Poblado disponible en 6 combinaciones de color. Silueta de ciudad y montañas bordadas en 3D, detalle lateral "COMUNA 14", pin metálico exclusivo y ribete en visera.',
    highlights: [
      'Disponible en los 6 colores de colección (Preventa)',
      'Bordado frontal 3D "EL POBLADO · MEDELLÍN" y lateral "COMUNA 14"',
      'Pin metálico exclusivo y visera plana con ribete',
      'Dril premium de 6 paneles con broche snapback regulable',
    ],
    colors: POKER_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'EL POBLADO',
    emblemSubtext: 'MEDELLÍN · COMUNA 14',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: PHOTO_BARRIO_POBLADO,
    lineupPhoto: PHOTO_LINEUP_POBLADO,
    colorImages: {
      'negro-dorado': PHOTO_BARRIO_POBLADO,
      'azul-dorado': '/assets/items/poblado_azul.jpg',
      'vinotinto-dorado': '/assets/items/poblado_vinotinto.jpg',
      'gris-negro': '/assets/items/poblado_gris.jpg',
      'blanco-dorado': '/assets/items/poblado_blanco.jpg',
      'verde-dorado': '/assets/items/poblado_verde.jpg',
    },
    fitNote: 'Reserva tu unidad en el color que prefieras; despacho en 10 días hábiles.',
  },
  {
    id: 'gorra-barrio-laureles',
    slug: 'gorra-barrios-laureles',
    name: 'Gorra Snapback Barrios — Laureles',
    shortTitle: 'Gorra Laureles',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 89000,
    status: 'preventa',
    isLatest: true,
    description:
      'Inspirada en las glorietas arborizadas y la tradición de Laureles, disponible en 6 colores. Emblema circular bordado en relieve 3D, bordado lateral "LA 70", pin metálico y ribete en visera.',
    highlights: [
      'Disponible en los 6 colores de colección (Preventa)',
      'Emblema circular en relieve 3D y detalle lateral "LA 70"',
      'Bordado trasero "ORGULLO. IDENTIDAD. MEDELLÍN."',
      'Pin metálico exclusivo incluido',
    ],
    colors: [
      POKER_COLORS[1],
      POKER_COLORS[0],
      POKER_COLORS[2],
      POKER_COLORS[3],
      POKER_COLORS[4],
      POKER_COLORS[5],
    ],
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'LAURELES',
    emblemSubtext: 'MEDELLÍN · LA 70',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: PHOTO_BARRIO_LAURELES,
    lineupPhoto: PHOTO_LINEUP_LAURELES,
    colorImages: {
      'azul-dorado': PHOTO_BARRIO_LAURELES,
      'negro-dorado': '/assets/items/laureles_negro.jpg',
      'vinotinto-dorado': '/assets/items/laureles_vinotinto.jpg',
      'gris-negro': '/assets/items/laureles_gris.jpg',
      'blanco-dorado': '/assets/items/laureles_blanco.jpg',
      'verde-dorado': '/assets/items/laureles_verde.jpg',
    },
    fitNote: 'Horma snapback clásica de 6 cascos con visera plana moldeable.',
  },
  {
    id: 'gorra-barrio-comuna13',
    slug: 'gorra-barrios-comuna-13',
    name: 'Gorra Snapback Barrios — Comuna 13',
    shortTitle: 'Gorra Comuna 13',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 89000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición homenaje a las escaleras y el arte urbano de San Javier en 6 colores disponibles. Bordado geométrico en alto relieve, detalle lateral "SAN JAVIER", pin metálico y ribete en visera.',
    highlights: [
      'Disponible en los 6 colores de colección (Preventa)',
      'Bordado frontal 3D de escalinatas y lateral "SAN JAVIER"',
      'Pin metálico exclusivo y visera plana con ribete',
      'Material resistente con ajuste snapback regulable',
    ],
    colors: [
      POKER_COLORS[2],
      POKER_COLORS[0],
      POKER_COLORS[1],
      POKER_COLORS[3],
      POKER_COLORS[4],
      POKER_COLORS[5],
    ],
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'COMUNA 13',
    emblemSubtext: 'SAN JAVIER · MEDELLÍN',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: PHOTO_BARRIO_COMUNA_13,
    lineupPhoto: PHOTO_LINEUP_COMUNA_13,
    colorImages: {
      'vinotinto-dorado': PHOTO_BARRIO_COMUNA_13,
      'negro-dorado': '/assets/items/comuna13_negro.jpg',
      'azul-dorado': '/assets/items/comuna13_azul.jpg',
      'gris-negro': '/assets/items/comuna13_gris.jpg',
      'blanco-dorado': '/assets/items/comuna13_blanco.jpg',
      'verde-dorado': '/assets/items/comuna13_verde.jpg',
    },
    fitNote: 'Horma estructurada de 6 paneles con broche snapback trasero.',
  },
  {
    id: 'gorra-barrio-envigado',
    slug: 'gorra-barrios-envigado',
    name: 'Gorra Snapback Barrios — Envigado',
    shortTitle: 'Gorra Envigado',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 89000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición Patrimonio en 6 colores disponibles con bordado 3D de montañas y arco tradicional, escudo lateral y pin metálico. Homenaje a la Ciudad Señorial del sur del Valle de Aburrá.',
    highlights: [
      'Disponible en los 6 colores de colección (Preventa)',
      'Bordado frontal 3D en hilo de alta definición',
      'Escudo lateral bordado y ribete en visera',
      'Ajuste snapback cómodo y resistente',
    ],
    colors: [
      POKER_COLORS[4],
      POKER_COLORS[0],
      POKER_COLORS[1],
      POKER_COLORS[2],
      POKER_COLORS[3],
      POKER_COLORS[5],
    ],
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'ENVIGADO',
    emblemSubtext: 'VALLE DE ABURRÁ',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: PHOTO_BARRIO_ENVIGADO,
    lineupPhoto: PHOTO_LINEUP_ENVIGADO,
    colorImages: {
      'blanco-dorado': PHOTO_BARRIO_ENVIGADO,
      'negro-dorado': '/assets/items/envigado_negro.jpg',
      'azul-dorado': '/assets/items/envigado_azul.jpg',
      'vinotinto-dorado': '/assets/items/envigado_vinotinto.jpg',
      'gris-negro': '/assets/items/envigado_gris.jpg',
      'verde-dorado': '/assets/items/envigado_verde.jpg',
    },
    fitNote: 'Horma snapback regulable con corona media-alta.',
  },
  {
    id: 'gorra-barrio-belen',
    slug: 'gorra-barrios-belen',
    name: 'Gorra Snapback Barrios — Belén',
    shortTitle: 'Gorra Belén',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 89000,
    status: 'preventa',
    isLatest: true,
    description:
      'Tributo a la Comuna 16 en 6 combinaciones de color. Emblema bordado 3D de atardecer en las montañas y puente urbano, detalle lateral "COMUNA 16", pin metálico y ribete en visera.',
    highlights: [
      'Disponible en los 6 colores de colección (Preventa)',
      'Bordado frontal 3D "BELÉN · MEDELLÍN" y lateral "COMUNA 16"',
      'Pin metálico exclusivo y visera plana con ribete',
      'Ajuste snapback regulable de alta resistencia',
    ],
    colors: POKER_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'BELÉN',
    emblemSubtext: 'MEDELLÍN · COMUNA 16',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: PHOTO_BARRIO_BELEN,
    lineupPhoto: PHOTO_LINEUP_BELEN,
    colorImages: {
      'negro-dorado': PHOTO_BARRIO_BELEN,
      'azul-dorado': '/assets/items/belen_azul.jpg',
      'vinotinto-dorado': '/assets/items/belen_vinotinto.jpg',
      'gris-negro': '/assets/items/belen_gris.jpg',
      'blanco-dorado': '/assets/items/belen_blanco.jpg',
      'verde-dorado': '/assets/items/belen_verde.jpg',
    },
    fitNote: 'Horma snapback clásica de 6 paneles.',
  },
  {
    id: 'gorra-barrio-aranjuez',
    slug: 'gorra-barrios-aranjuez',
    name: 'Gorra Snapback Barrios — Aranjuez',
    shortTitle: 'Gorra Aranjuez',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 89000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición Comuna 4 en 6 combinaciones disponibles. Bordado 3D de arco tradicional y palma botánica sobre dril premium, detalle lateral "COMUNA 4", pin metálico y ribete en visera.',
    highlights: [
      'Disponible en los 6 colores de colección (Preventa)',
      'Bordado frontal 3D "ARANJUEZ · MEDELLÍN" y lateral "COMUNA 4"',
      'Pin metálico exclusivo y ribete en visera',
      'Ajuste snapback regulable',
    ],
    colors: [
      POKER_COLORS[5],
      POKER_COLORS[0],
      POKER_COLORS[1],
      POKER_COLORS[2],
      POKER_COLORS[3],
      POKER_COLORS[4],
    ],
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'ARANJUEZ',
    emblemSubtext: 'MEDELLÍN · COMUNA 4',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: PHOTO_BARRIO_ARANJUEZ,
    lineupPhoto: PHOTO_LINEUP_ARANJUEZ,
    colorImages: {
      'verde-dorado': PHOTO_BARRIO_ARANJUEZ,
      'negro-dorado': '/assets/items/aranjuez_negro.jpg',
      'azul-dorado': '/assets/items/aranjuez_azul.jpg',
      'vinotinto-dorado': '/assets/items/aranjuez_vinotinto.jpg',
      'gris-negro': '/assets/items/aranjuez_gris.jpg',
      'blanco-dorado': '/assets/items/aranjuez_blanco.jpg',
    },
    fitNote: 'Horma snapback estructurada de 6 paneles.',
  },

  // === 2. BUSOS ===
  {
    id: 'buso-poker-medellin',
    slug: 'buso-capota-poker-medellin',
    name: 'Buso Capota Heavyweight — Poker Medellín',
    shortTitle: 'Buso Poker Medellín',
    category: 'buso',
    theme: 'poker',
    themeLabel: 'Poker Medellín',
    price: 189000,
    status: 'disponible',
    isLatest: true,
    description:
      'Buso tipo hoodie de alto gramaje (420 g/m²) en algodón perchado Mónaco. Incorpora bordado As de Picas dorado en el pecho, costuras contrastadas en capota y tipografía trasera "PIENSA. JUEGA. GANA.".',
    highlights: [
      'Algodón perchado Mónaco de 420 g/m² cero motas',
      'Bordado 3D dorado de alta definición en pecho',
      'Capota doble forrada con pespuntes dorados',
      'Puños y pretina en rib acanalado de larga duración',
    ],
    colors: [
      POKER_COLORS[0],
      POKER_COLORS[5],
      POKER_COLORS[2],
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    emblemText: 'POKER',
    emblemSubtext: 'MEDELLÍN',
    backText: 'PIENSA. JUEGA. GANA.',
    realPhoto: PHOTO_BUSO_POKER,
    fitNote: 'Horma Relaxed Fit colombiana. Pide tu talla habitual para caída amplia.',
  },
  {
    id: 'buso-barrio-comuna13',
    slug: 'buso-barrios-comuna-13',
    name: 'Buso Capota Barrios — Comuna 13',
    shortTitle: 'Buso Barrios Comuna 13',
    category: 'buso',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 195000,
    status: 'preventa',
    isLatest: true,
    description:
      'Pieza tributo al arte urbano y las escaleras de San Javier — Comuna 13. Confeccionado en algodón pesado 420 g/m² con bordado frontal dorado en alto relieve y punteras metálicas doradas.',
    highlights: [
      'Preventa abierta — Despacho en 10 días hábiles',
      'Algodón pesado 420 g/m² con lavado suave enzimático',
      'Bordado frontal 3D en hilo dorado metalizado',
      'Ojales y punteras doradas con bolsillo canguro reforzado',
    ],
    colors: [
      POKER_COLORS[0],
      POKER_COLORS[2],
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    emblemText: 'COMUNA 13',
    emblemSubtext: 'SAN JAVIER · MEDELLÍN',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: PHOTO_BUSO_BARRIOS,
    fitNote: 'Horma urbana amplia con puños ajustados.',
  },

  // === 3. CAMISETAS ===
  {
    id: 'camiseta-poker-medellin',
    slug: 'camiseta-oversize-poker-medellin',
    name: 'Camiseta Oversize 240g — Poker Medellín',
    shortTitle: 'Camiseta Poker Medellín',
    category: 'camiseta',
    theme: 'poker',
    themeLabel: 'Poker Medellín',
    price: 95000,
    status: 'disponible',
    isLatest: true,
    description:
      'Camiseta urbana de cuello alto en rib grueso, confeccionada en algodón peinado de 240 gramos. Emblema As de Picas Poker Medellín en acabado dorado metalizado sobre Negro, Blanco Hueso o Gris Carbón.',
    highlights: [
      'Algodón peinado pesado 240 g/m² fresco y estructurado',
      'Cuello en rib ancho de 2.8 cm que no se deforma',
      'Emblema As de Picas dorado en pecho de alta resistencia',
      'Hombro caído con corte boxy contemporáneo',
    ],
    colors: [
      POKER_COLORS[0],
      POKER_COLORS[4],
      POKER_COLORS[3],
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    emblemText: 'POKER',
    emblemSubtext: 'MEDELLÍN',
    backText: 'PIENSA. JUEGA. GANA.',
    realPhoto: PHOTO_CAMISETA_POKER,
    fitNote: 'Corte Oversize Boxy. Si prefieres ajuste clásico, elige una talla menos.',
  },
  {
    id: 'camiseta-barrio-envigado',
    slug: 'camiseta-barrios-medellin',
    name: 'Camiseta Oversize Barrios — Medellín',
    shortTitle: 'Camiseta Barrios Medellín',
    category: 'camiseta',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 95000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición urbana Barrios de Medellín en algodón peinado 240 g/m² con gráfica de montañas y ciudad en acabado dorado metalizado. Disponible en Blanco Hueso, Negro Mate y Verde Bosque.',
    highlights: [
      'Preventa abierta — Despacho en 10 días hábiles',
      'Algodón peruano 240g fresco para clima cálido y templado',
      'Cuello reforzado anti-elongación en rib grueso',
      'Gráfica dorada metalizada de alta definición',
    ],
    colors: [
      POKER_COLORS[4],
      POKER_COLORS[0],
      POKER_COLORS[5],
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    emblemText: 'MEDELLÍN',
    emblemSubtext: 'BARRIOS',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: PHOTO_CAMISETA_BARRIOS,
    fitNote: 'Corte Boxy Oversize unisex.',
  },
];

export function formatCOP(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}
