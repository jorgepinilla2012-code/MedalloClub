import { ColorOption, Product } from '../types';

export const PHOTO_POKER_HERO =
  '/src/assets/images/hero_medallo_coleccion_blanca_1796830846180.jpg';

// Nuevas hojas de colección Poker Medellín (2 estilos)
export const SHEET_POKER_TRADICIONAL =
  '/assets/aistudio/Gemini_Generated_Image_2r1r9x2r1r9x2r1r__4__963fbbba.jpeg';
export const SHEET_POKER_TRUCKER =
  '/assets/aistudio/Gemini_Generated_Image_f38i7wf38i7wf38i__2__352f4647.jpeg';

// Nuevas hojas de colección Barrios de Medellín (Fondo negro + base redonda)
export const SHEET_BARRIO_POBLADO =
  '/src/assets/images/barrio_poblado_dark_round_1796753275590.jpg';
export const SHEET_BARRIO_LAURELES =
  '/src/assets/images/barrio_laureles_dark_round_1796753277151.jpg';
export const SHEET_BARRIO_COMUNA_13 =
  '/src/assets/images/barrio_comuna13_dark_round_1796753277258.jpg';
export const SHEET_BARRIO_CASTILLA =
  '/src/assets/images/barrio_castilla_dark_round_1796753278051.jpg';
export const SHEET_BARRIO_MANRIQUE =
  '/src/assets/images/barrio_manrique_dark_round_1796753279777.jpg';
export const SHEET_BARRIO_ARANJUEZ =
  '/src/assets/images/barrio_aranjuez_dark_round_1796753279007.jpg';

// Busos y Camisetas (colección original intacta)
export const PHOTO_BUSO_POKER =
  '/src/assets/images/buso_poker_medellin_1796676766392.jpg';
export const PHOTO_CAMISETA_POKER =
  '/src/assets/images/camiseta_poker_medellin_1796676767085.jpg';
export const PHOTO_BUSO_BARRIOS =
  '/src/assets/images/buso_barrios_medellin_1796676767403.jpg';
export const PHOTO_CAMISETA_BARRIOS =
  '/src/assets/images/camiseta_barrios_medellin_1796676768108.jpg';

export const POKER_TRADICIONAL_COLORS: ColorOption[] = [
  { id: 'pm-06-golden-white', name: 'Golden White (Blanco & Oro)', primaryHex: '#ECEAE4', accentHex: '#C59633' },
  { id: 'pm-01-royal-black', name: 'Royal Black (Negro & Oro)', primaryHex: '#141417', accentHex: '#D4A843' },
  { id: 'pm-02-raw-canvas', name: 'Raw Canvas (Crema & Tabaco)', primaryHex: '#E8E1D3', accentHex: '#8C522B' },
  { id: 'pm-03-vino-reserva', name: 'Vino Reserva (Burdeos & Bronce)', primaryHex: '#5E1924', accentHex: '#C4934A' },
  { id: 'pm-04-monte-carlo', name: 'Monte Carlo (Verde Casino)', primaryHex: '#19432E', accentHex: '#D4A843' },
  { id: 'pm-05-midnight-navy', name: 'Midnight Navy (Azul & Oro)', primaryHex: '#1A2540', accentHex: '#D4A843' },
];

export const POKER_TRUCKER_COLORS: ColorOption[] = [
  { id: 'pm-trk-03-verde-crema', name: 'Verde Casino & Malla Crema', primaryHex: '#184C35', accentHex: '#E5DEC9' },
  { id: 'pm-trk-01-negro', name: 'Negro & Malla Negra', primaryHex: '#141417', accentHex: '#D4A843' },
  { id: 'pm-trk-02-blanco-negro', name: 'Blanco, Negro & Oro', primaryHex: '#EFECE6', accentHex: '#141417' },
  { id: 'pm-trk-04-burdeos', name: 'Burdeos & Malla Negra', primaryHex: '#651B28', accentHex: '#141417' },
  { id: 'pm-trk-05-crema-verde', name: 'Crema, Verde & Malla Crema', primaryHex: '#E6DFCE', accentHex: '#184C35' },
];

export const POBLADO_COLORS: ColorOption[] = [
  { id: 'poblado-01-verde', name: 'Verde Selva & Ante', primaryHex: '#1A4B34', accentHex: '#C9B18A' },
  { id: 'poblado-02-negro', name: 'Negro Total & Oro', primaryHex: '#141417', accentHex: '#D4A843' },
  { id: 'poblado-03-azul', name: 'Azul Marino & Crema', primaryHex: '#1C2A4A', accentHex: '#E5DEC9' },
  { id: 'poblado-04-crema', name: 'Crema & Carmelo', primaryHex: '#EAE3D5', accentHex: '#9C6334' },
];

export const LAURELES_COLORS: ColorOption[] = [
  { id: 'laureles-01-azul', name: 'Azul Marino & Crema', primaryHex: '#1C2A4A', accentHex: '#E5DEC9' },
  { id: 'laureles-02-verde', name: 'Verde Esmeralda & Oro', primaryHex: '#174B36', accentHex: '#D4A843' },
  { id: 'laureles-03-crema', name: 'Crema & Marrón Tabaco', primaryHex: '#EAE3D5', accentHex: '#8C522B' },
  { id: 'laureles-04-negro', name: 'Negro & Oro', primaryHex: '#141417', accentHex: '#D4A843' },
];

export const COMUNA13_COLORS: ColorOption[] = [
  { id: 'c13-01-burdeos', name: 'Burdeos & Oro', primaryHex: '#651A28', accentHex: '#D4A843' },
  { id: 'c13-02-negro', name: 'Negro & Terracota', primaryHex: '#141417', accentHex: '#A65239' },
  { id: 'c13-03-verde', name: 'Verde Militar & Oro', primaryHex: '#3E462C', accentHex: '#D4A843' },
  { id: 'c13-04-azul', name: 'Azul Noche & Arena', primaryHex: '#1D2842', accentHex: '#CBB994' },
];

export const CASTILLA_COLORS: ColorOption[] = [
  { id: 'cas-01-azul', name: 'Azul Rey & Blanco', primaryHex: '#1E4388', accentHex: '#ECEAE4' },
  { id: 'cas-02-negro', name: 'Negro & Bronce', primaryHex: '#141417', accentHex: '#C4934A' },
  { id: 'cas-03-gris', name: 'Gris Carbón & Negro', primaryHex: '#43464B', accentHex: '#141417' },
  { id: 'cas-04-burdeos', name: 'Burdeos & Crema', primaryHex: '#631C2B', accentHex: '#E2D8C0' },
];

export const MANRIQUE_COLORS: ColorOption[] = [
  { id: 'manrique-01-burdeos', name: 'Burdeos & Negro', primaryHex: '#651A2B', accentHex: '#141417' },
  { id: 'manrique-02-negro', name: 'Negro & Oro', primaryHex: '#141417', accentHex: '#D4A843' },
  { id: 'manrique-03-verde', name: 'Verde Oliva & Ante', primaryHex: '#4B5334', accentHex: '#CBB28C' },
  { id: 'manrique-04-azul', name: 'Azul Marino & Burdeos', primaryHex: '#1E2A48', accentHex: '#651A2B' },
];

export const ARANJUEZ_COLORS: ColorOption[] = [
  { id: 'arj-01-terracota', name: 'Terracota & Crema', primaryHex: '#9E4130', accentHex: '#E6DEC8' },
  { id: 'arj-02-negro', name: 'Negro & Oro', primaryHex: '#141417', accentHex: '#D4A843' },
  { id: 'arj-03-verde', name: 'Verde Bosque & Ante', primaryHex: '#224B34', accentHex: '#9C6B43' },
  { id: 'arj-04-azul', name: 'Azul Marino & Gris', primaryHex: '#1C2743', accentHex: '#8E9299' },
];

export const GARMENT_COLORS: ColorOption[] = [
  { id: 'negro-dorado', name: 'Negro / Dorado', primaryHex: '#131316', accentHex: '#D4A843' },
  { id: 'azul-dorado', name: 'Azul Marino / Dorado', primaryHex: '#17223B', accentHex: '#D4A843' },
  { id: 'vinotinto-dorado', name: 'Vinotinto / Dorado', primaryHex: '#541824', accentHex: '#D4A843' },
  { id: 'gris-negro', name: 'Gris / Negro', primaryHex: '#3B3C42', accentHex: '#141416' },
  { id: 'blanco-dorado', name: 'Blanco / Dorado', primaryHex: '#ECEAE4', accentHex: '#C59633' },
  { id: 'verde-dorado', name: 'Verde / Dorado', primaryHex: '#1B3326', accentHex: '#D4A843' },
];

export const BUSO_DISTRITO_COLORS: ColorOption[] = [
  { id: 'distrito-cafe', name: 'Café Tabaco / Dorado', primaryHex: '#3B261B', accentHex: '#D4A843' },
  { id: 'distrito-negro', name: 'Negro / Dorado', primaryHex: '#131316', accentHex: '#D4A843' },
  { id: 'distrito-crema', name: 'Crema Arena / Dorado', primaryHex: '#E5DEC9', accentHex: '#2A231C' },
];

// Ordered strictly by category: 1) Gorras, 2) Busos, 3) Camisetas
export const PRODUCTS: Product[] = [
  // === 1. GORRAS ===
  // Poker Medellín — Estilo 1: High Roller Club (Cerrada / Snapback Clásica)
  {
    id: 'gorra-poker-high-roller',
    slug: 'gorra-poker-medellin-high-roller-club',
    name: 'Gorra Poker Medellín — High Roller Club',
    shortTitle: 'Poker High Roller Club',
    category: 'gorra',
    theme: 'poker',
    themeLabel: 'Poker Medellín · Estilo Clásico',
    price: 60000,
    status: 'disponible',
    isLatest: true,
    description:
      'Estilo clásico cerrado de colección limitada con visera multimaterial (cuero texturizado, ante y dril), bordado 3D de alta densidad frontal y lateral más herraje dorado grabado.',
    highlights: [
      '6 referencias exclusivas: Golden White, Royal Black, Raw Canvas, Vino Reserva, Monte Carlo y Midnight Navy',
      'Bordado 3D de alta densidad frontal y emblema lateral',
      'Visera multi-material con ribete y herraje dorado grabado',
      'Ajuste snapback regulable premium (54–61 cm)',
    ],
    colors: POKER_TRADICIONAL_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'POKER MEDELLÍN',
    emblemSubtext: 'HIGH ROLLER CLUB',
    backText: 'PIENSA. JUEGA. GANA.',
    realPhoto: '/assets/items/v2_pm_06_blanco.jpg',
    lineupPhoto: SHEET_POKER_TRADICIONAL,
    colorImages: {
      'pm-01-royal-black': '/assets/items/v2_pm_01_negro.jpg',
      'pm-02-raw-canvas': '/assets/items/v2_pm_02_crema.jpg',
      'pm-03-vino-reserva': '/assets/items/v2_pm_03_burdeos.jpg',
      'pm-04-monte-carlo': '/assets/items/v2_pm_04_verde.jpg',
      'pm-05-midnight-navy': '/assets/items/v2_pm_05_azul.jpg',
      'pm-06-golden-white': '/assets/items/v2_pm_06_blanco.jpg',
    },
    fitNote: 'Horma estructurada de 6 paneles con broche snapback trasero.',
  },
  // Poker Medellín — Estilo 2: Línea Trucker Mesh (Malla Ventilada)
  {
    id: 'gorra-poker-trucker-mesh',
    slug: 'gorra-poker-medellin-trucker-mesh',
    name: 'Gorra Poker Medellín — Línea Trucker Mesh',
    shortTitle: 'Poker Trucker Mesh',
    category: 'gorra',
    theme: 'poker',
    themeLabel: 'Poker Medellín · Estilo Trucker',
    price: 45000,
    status: 'disponible',
    isLatest: true,
    description:
      'Estilo Trucker ventilado con malla trasera transpirable, As de Picas bordado en 3D dorado, pin metálico de ficha sobre la visera y ajuste snapback regulable.',
    highlights: [
      '5 combinaciones en malla transpirable negra o crema',
      'Bordado 3D frontal de alta densidad en hilo dorado',
      'Pin metálico exclusivo Poker Medellín en la visera',
      'Ajuste snapback regulable ideal para clima cálido',
    ],
    colors: POKER_TRUCKER_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'POKER MEDELLÍN',
    emblemSubtext: 'TRUCKER MESH',
    backText: 'PIENSA. JUEGA. GANA.',
    realPhoto: '/assets/items/v2_trk_03_verde_crema.jpg',
    lineupPhoto: SHEET_POKER_TRUCKER,
    colorImages: {
      'pm-trk-01-negro': '/assets/items/v2_trk_01_negro.jpg',
      'pm-trk-02-blanco-negro': '/assets/items/v2_trk_02_blanco_negro.jpg',
      'pm-trk-03-verde-crema': '/assets/items/v2_trk_03_verde_crema.jpg',
      'pm-trk-04-burdeos': '/assets/items/v2_trk_04_burdeos.jpg',
      'pm-trk-05-crema-verde': '/assets/items/v2_trk_05_crema_verde.jpg',
    },
    fitNote: 'Copa frontal estructurada con malla trasera ventilada y broche snapback.',
  },

  // Barrios de Medellín — 6 diseños nuevos (Fondo negro + superficie redonda)
  {
    id: 'gorra-barrio-poblado',
    slug: 'gorra-barrios-el-poblado',
    name: 'Gorra Barrios — El Poblado',
    shortTitle: 'Gorra El Poblado',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 65000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición Patrimonio 3D con montañas y palmas del Valle de Aburrá, sello lateral "14 MDE", visera en ante o dril con ribete contrastado y herraje metálico.',
    highlights: [
      '4 combinaciones: Verde Selva & Ante, Negro Total & Oro, Azul Marino & Crema y Crema & Carmelo',
      'Bordado 3D de alta densidad con detalles en oro metálico',
      'Sello lateral "14 MDE" y herraje metálico en visera',
      'Ajuste snapback regulable con corona estructurada',
    ],
    colors: POBLADO_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'POBLADO',
    emblemSubtext: 'VALLE DE ABURRÁ · 14 MDE',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: '/assets/items/v3_pob_01_verde.jpg',
    lineupPhoto: SHEET_BARRIO_POBLADO,
    colorImages: {
      'poblado-01-verde': '/assets/items/v3_pob_01_verde.jpg',
      'poblado-02-negro': '/assets/items/v3_pob_02_negro.jpg',
      'poblado-03-azul': '/assets/items/v3_pob_03_azul.jpg',
      'poblado-04-crema': '/assets/items/v3_pob_04_crema.jpg',
    },
    fitNote: 'Reserva en cualquiera de los 4 colores; despacho en 10 días hábiles.',
  },
  {
    id: 'gorra-barrio-laureles',
    slug: 'gorra-barrios-laureles',
    name: 'Gorra Barrios — Laureles',
    shortTitle: 'Gorra Laureles',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 65000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición Art Deco & Patrimonio inspirada en las avenidas Circulares del Barrio Jardín. Bordado tridimensional dorado, detalle lateral "CIRCULARES" y herraje de bronce.',
    highlights: [
      '4 combinaciones: Azul Marino & Crema, Verde Esmeralda & Oro, Crema & Marrón Tabaco y Negro & Oro',
      'Emblema Art Deco tridimensional en hilo dorado',
      'Bordado lateral "CIRCULARES" con laureles',
      'Visera de alta resistencia con ajuste snapback regulable',
    ],
    colors: LAURELES_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'LAURELES',
    emblemSubtext: 'BARRIO JARDÍN · CIRCULARES',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: '/assets/items/v3_lau_01_azul.jpg',
    lineupPhoto: SHEET_BARRIO_LAURELES,
    colorImages: {
      'laureles-01-azul': '/assets/items/v3_lau_01_azul.jpg',
      'laureles-02-verde': '/assets/items/v3_lau_02_verde.jpg',
      'laureles-03-crema': '/assets/items/v3_lau_03_crema.jpg',
      'laureles-04-negro': '/assets/items/v3_lau_04_negro.jpg',
    },
    fitNote: 'Horma snapback regulable de 6 paneles.',
  },
  {
    id: 'gorra-barrio-comuna13',
    slug: 'gorra-barrios-comuna-13',
    name: 'Gorra Barrios — Comuna 13',
    shortTitle: 'Gorra Comuna 13',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 65000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición Resistencia Urbana homenaje a San Javier. Escalinatas eléctricas y ave en vuelo bordadas en 3D de alta densidad, tag lateral "C13" y visera multitex.',
    highlights: [
      '4 combinaciones: Burdeos & Oro, Negro & Terracota, Verde Militar & Oro y Azul Noche & Arena',
      'Bordado frontal 3D "C-13 SAN JAVIER · RESISTENCIA Y ARTE"',
      'Grafiti bordado lateral "C13" y herraje de bronce',
      'Ajuste snapback premium con visera en dril o ante',
    ],
    colors: COMUNA13_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'C-13 SAN JAVIER',
    emblemSubtext: 'RESISTENCIA Y ARTE',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: '/assets/items/v3_c13_01_burdeos.jpg',
    lineupPhoto: SHEET_BARRIO_COMUNA_13,
    colorImages: {
      'c13-01-burdeos': '/assets/items/v3_c13_01_burdeos.jpg',
      'c13-02-negro': '/assets/items/v3_c13_02_negro.jpg',
      'c13-03-verde': '/assets/items/v3_c13_03_verde.jpg',
      'c13-04-azul': '/assets/items/v3_c13_04_azul.jpg',
    },
    fitNote: 'Horma estructurada de 6 paneles con broche snapback trasero.',
  },
  {
    id: 'gorra-barrio-castilla',
    slug: 'gorra-barrios-castilla',
    name: 'Gorra Barrios — Castilla',
    shortTitle: 'Gorra Castilla',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 65000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición Tradición & Barrio tributo a la Comuna 5. Escudo futbolero y arquitectura barrial en bordado 3D dorado, sello lateral "C-5" y visera multitex con herraje de bronce.',
    highlights: [
      '4 combinaciones: Azul Rey & Blanco, Negro & Bronce, Gris Carbón & Negro y Burdeos & Crema',
      'Bordado 3D frontal "CASTILLA · MEDELLÍN" y lateral "C-5"',
      'Visera multitex con pin metálico de bronce',
      'Ajuste snapback premium de 6 paneles',
    ],
    colors: CASTILLA_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'CASTILLA',
    emblemSubtext: 'MEDELLÍN · COMUNA 5',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: '/assets/items/v3_cas_01_azul.jpg',
    lineupPhoto: SHEET_BARRIO_CASTILLA,
    colorImages: {
      'cas-01-azul': '/assets/items/v3_cas_01_azul.jpg',
      'cas-02-negro': '/assets/items/v3_cas_02_negro.jpg',
      'cas-03-gris': '/assets/items/v3_cas_03_gris.jpg',
      'cas-04-burdeos': '/assets/items/v3_cas_04_burdeos.jpg',
    },
    fitNote: 'Horma snapback estructurada de 6 paneles.',
  },
  {
    id: 'gorra-barrio-manrique',
    slug: 'gorra-barrios-manrique',
    name: 'Gorra Barrios — Manrique',
    shortTitle: 'Gorra Manrique',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 65000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición Alma de Tango homenaje a la Comuna 3 Gardeliana. Guitarra, bandoneón y metrocable bordados en 3D dorado sobre visera en ante o dril bicolor.',
    highlights: [
      '4 combinaciones: Burdeos & Negro, Negro & Oro, Verde Oliva & Ante y Azul Marino & Burdeos',
      'Bordado frontal 3D "MANRIQUE · CUNA DE TANGO"',
      'Detalle lateral "COMUNA 3 GARDELIANA" y herraje de bronce',
      'Ajuste snapback premium y visera multitex',
    ],
    colors: MANRIQUE_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'MANRIQUE',
    emblemSubtext: 'CUNA DE TANGO · COMUNA 3',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: '/assets/items/v3_man_01_burdeos.jpg',
    lineupPhoto: SHEET_BARRIO_MANRIQUE,
    colorImages: {
      'manrique-01-burdeos': '/assets/items/v3_man_01_burdeos.jpg',
      'manrique-02-negro': '/assets/items/v3_man_02_negro.jpg',
      'manrique-03-verde': '/assets/items/v3_man_03_verde.jpg',
      'manrique-04-azul': '/assets/items/v3_man_04_azul.jpg',
    },
    fitNote: 'Horma snapback clásica de 6 paneles.',
  },
  {
    id: 'gorra-barrio-aranjuez',
    slug: 'gorra-barrios-aranjuez',
    name: 'Gorra Barrios — Aranjuez',
    shortTitle: 'Gorra Aranjuez',
    category: 'gorra',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 65000,
    status: 'preventa',
    isLatest: true,
    description:
      'Edición Cultura & Barrio inspirada en los arcos arquitectónicos tradicionales de la Comuna 4. Bordado 3D dorado, laurel lateral "C-4" y visera multitex en ante o lana.',
    highlights: [
      '4 combinaciones: Terracota & Crema, Negro & Oro, Verde Bosque & Ante y Azul Marino & Gris',
      'Bordado 3D frontal arquitectónico "ARANJUEZ · MEDELLÍN"',
      'Laurel lateral "C-4" y herraje metálico de bronce',
      'Ajuste snapback regulable de alta resistencia',
    ],
    colors: ARANJUEZ_COLORS,
    sizes: ['Talla Única (Snapback)'],
    emblemText: 'ARANJUEZ',
    emblemSubtext: 'MEDELLÍN · COMUNA 4',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: '/assets/items/v3_arj_01_terracota.jpg',
    lineupPhoto: SHEET_BARRIO_ARANJUEZ,
    colorImages: {
      'arj-01-terracota': '/assets/items/v3_arj_01_terracota.jpg',
      'arj-02-negro': '/assets/items/v3_arj_02_negro.jpg',
      'arj-03-verde': '/assets/items/v3_arj_03_verde.jpg',
      'arj-04-azul': '/assets/items/v3_arj_04_azul.jpg',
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
    price: 250000,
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
      GARMENT_COLORS[0],
      GARMENT_COLORS[5],
      GARMENT_COLORS[2],
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    emblemText: 'POKER',
    emblemSubtext: 'MEDELLÍN',
    backText: 'PIENSA. JUEGA. GANA.',
    realPhoto: '/assets/items/v4_buso_poker_negro.jpg',
    colorImages: {
      'negro-dorado': '/assets/items/v4_buso_poker_negro.jpg',
      'verde-dorado': '/assets/items/v4_buso_poker_verde.jpg',
      'vinotinto-dorado': '/assets/items/v4_buso_poker_vinotinto.jpg',
    },
    fitNote: 'Horma Relaxed Fit colombiana. Pide tu talla habitual para caída amplia.',
  },
  {
    id: 'buso-poker-edicion-distrito',
    slug: 'buso-capota-poker-medellin-edicion-distrito',
    name: 'Buso Capota Doble Estampado — Poker Medellín Distrito',
    shortTitle: 'Buso Poker Distrito',
    category: 'buso',
    theme: 'poker',
    themeLabel: 'Poker Medellín · Nueva Línea',
    price: 250000,
    status: 'disponible',
    isLatest: true,
    description:
      'Nueva línea heavyweight con bordado Poker Medellín en pecho y detalle "PM" en puño, combinada con gran gráfica trasera "Distrito Judicial Medellín 128482" en Café Tabaco, Negro y Crema Arena.',
    highlights: [
      'Disponible en 3 colores: Café Tabaco, Negro y Crema Arena',
      'Frente con emblema As de Picas Poker Medellín y bordado "PM" en puño',
      'Espalda con gráfica vintage de alto contraste "Medellín 128482"',
      'Algodón perchado pesado 420 g/m² con capota doble y bolsillo canguro',
    ],
    colors: BUSO_DISTRITO_COLORS,
    sizes: ['S', 'M', 'L', 'XL'],
    emblemText: 'POKER MEDELLÍN',
    emblemSubtext: 'EDICIÓN DISTRITO · PM',
    backText: 'DISTRITO JUDICIAL MEDELLÍN 128482',
    realPhoto: '/src/assets/images/buso_distrito_cafe_homog_1796831289744.jpg',
    colorImages: {
      'distrito-cafe': '/src/assets/images/buso_distrito_cafe_homog_1796831289744.jpg',
      'distrito-negro': '/src/assets/images/buso_distrito_negro_homog_1796831289559.jpg',
      'distrito-crema': '/src/assets/images/buso_distrito_crema_homog_1796831292086.jpg',
    },
    fitNote: 'Horma Oversize Boxy en algodón pesado de 420 g/m².',
  },
  {
    id: 'buso-barrio-comuna13',
    slug: 'buso-barrios-comuna-13',
    name: 'Buso Capota Barrios — Comuna 13',
    shortTitle: 'Buso Barrios Comuna 13',
    category: 'buso',
    theme: 'barrios',
    themeLabel: 'Barrios de Medellín',
    price: 250000,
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
      GARMENT_COLORS[0],
      GARMENT_COLORS[2],
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    emblemText: 'COMUNA 13',
    emblemSubtext: 'SAN JAVIER · MEDELLÍN',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: '/assets/items/v4_buso_barrios_negro.jpg',
    colorImages: {
      'negro-dorado': '/assets/items/v4_buso_barrios_negro.jpg',
      'vinotinto-dorado': '/assets/items/v4_buso_barrios_vinotinto.jpg',
    },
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
    price: 70000,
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
      GARMENT_COLORS[0],
      GARMENT_COLORS[4],
      GARMENT_COLORS[3],
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    emblemText: 'POKER',
    emblemSubtext: 'MEDELLÍN',
    backText: 'PIENSA. JUEGA. GANA.',
    realPhoto: '/assets/items/v4_tee_poker_negro.jpg',
    colorImages: {
      'negro-dorado': '/assets/items/v4_tee_poker_negro.jpg',
      'blanco-dorado': '/assets/items/v4_tee_poker_blanco.jpg',
      'gris-negro': '/assets/items/v4_tee_poker_gris.jpg',
    },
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
    price: 70000,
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
      GARMENT_COLORS[4],
      GARMENT_COLORS[0],
      GARMENT_COLORS[5],
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    emblemText: 'MEDELLÍN',
    emblemSubtext: 'BARRIOS',
    backText: 'ORGULLO. IDENTIDAD. MEDELLÍN.',
    realPhoto: '/assets/items/v4_tee_barrios_blanco.jpg',
    colorImages: {
      'blanco-dorado': '/assets/items/v4_tee_barrios_blanco.jpg',
      'negro-dorado': '/assets/items/v4_tee_barrios_negro.jpg',
      'verde-dorado': '/assets/items/v4_tee_barrios_verde.jpg',
    },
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
