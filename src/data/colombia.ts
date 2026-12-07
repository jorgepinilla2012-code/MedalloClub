import { BankChannel, ShippingDepartment } from '../types';

export const SELLER_WHATSAPP_NUMBER = '573023685879';
export const SELLER_WHATSAPP_DISPLAY = '+57 302 368 5879';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SELLER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const FREE_SHIPPING_THRESHOLD = 220000;

export const COLOMBIA_DEPARTMENTS: ShippingDepartment[] = [
  {
    id: 'antioquia-am',
    name: 'Antioquia — Medellín y Área Metropolitana',
    cities: [
      'Medellín',
      'Envigado',
      'Sabaneta',
      'Itagüí',
      'Bello',
      'La Estrella',
      'Caldas',
      'Copacabana',
      'Rionegro (Oriente)',
    ],
    cost: 9000,
    estimatedDays: '1 a 2 días hábiles',
  },
  {
    id: 'antioquia-resto',
    name: 'Antioquia — Otros Municipios',
    cities: ['Apartadó', 'Turbo', 'Caucasia', 'Santa Fe de Antioquia', 'Marinilla', 'La Ceja', 'El Retiro'],
    cost: 15000,
    estimatedDays: '2 a 3 días hábiles',
  },
  {
    id: 'cundinamarca-bogota',
    name: 'Bogotá D.C. y Cundinamarca',
    cities: ['Bogotá D.C.', 'Chía', 'Soacha', 'Zipaquirá', 'Cajicá', 'Mosquera', 'Funza', 'Facatativá', 'Girardot'],
    cost: 16000,
    estimatedDays: '2 a 3 días hábiles',
  },
  {
    id: 'valle',
    name: 'Valle del Cauca',
    cities: ['Cali', 'Palmira', 'Yumbo', 'Jamundí', 'Tuluá', 'Buga', 'Cartago', 'Buenaventura'],
    cost: 17000,
    estimatedDays: '2 a 4 días hábiles',
  },
  {
    id: 'atlantico-bolivar',
    name: 'Caribe (Atlántico, Bolívar, Magdalena, Córdoba)',
    cities: ['Barranquilla', 'Soledad', 'Cartagena', 'Santa Marta', 'Montería', 'Sincelejo', 'Valledupar'],
    cost: 19000,
    estimatedDays: '3 a 4 días hábiles',
  },
  {
    id: 'eje-cafetero',
    name: 'Eje Cafetero (Risaralda, Caldas, Quindío)',
    cities: ['Pereira', 'Dosquebradas', 'Manizales', 'Armenia', 'Santa Rosa de Cabal'],
    cost: 15000,
    estimatedDays: '2 a 3 días hábiles',
  },
  {
    id: 'santanderes',
    name: 'Santander y Norte de Santander',
    cities: ['Bucaramanga', 'Floridablanca', 'Girón', 'Piedecuesta', 'Barrancabermeja', 'Cúcuta'],
    cost: 18000,
    estimatedDays: '3 a 4 días hábiles',
  },
  {
    id: 'otros-nacional',
    name: 'Otros Departamentos (Tolima, Huila, Nariño, Meta, Boyacá)',
    cities: ['Ibagué', 'Neiva', 'Pasto', 'Villavicencio', 'Tunja', 'Popayán', 'Yopal', 'Riohacha'],
    cost: 21000,
    estimatedDays: '3 a 5 días hábiles',
  },
];

export const BANK_CHANNELS: BankChannel[] = [
  {
    id: 'bancolombia',
    name: 'Bancolombia — Consignación o Transferencia',
    type: 'Cuenta de Ahorros',
    accountNumber: '482-000194-72',
    holder: 'Medallo Club S.A.S.',
    documentId: 'NIT 901.745.320-4',
    instructions:
      'Puedes consignar en cualquier Corresponsal Bancario Bancolombia, cajero multifuncional o transferir desde la App Bancolombia sin costo adicional.',
  },
  {
    id: 'nequi',
    name: 'Nequi — Transferencia o Recarga en Corresponsal',
    type: 'Cuenta Nequi',
    accountNumber: '314 682 4910',
    holder: 'Medallo Club — Jorge Pinilla',
    documentId: 'C.C. 1.037.624.819',
    instructions:
      'Envía el valor exacto por Nequi o realiza consignación en efectivo en puntos Redeban / Corresponsal Bancolombia a nombre de Nequi.',
  },
  {
    id: 'daviplata',
    name: 'Daviplata / Davivienda',
    type: 'Cuenta Daviplata',
    accountNumber: '314 682 4910',
    holder: 'Medallo Club',
    documentId: 'C.C. 1.037.624.819',
    instructions:
      'Consigna en cualquier punto Baloto, Efecty aliado o sucursal Davivienda indicando el número de celular Daviplata.',
  },
];
