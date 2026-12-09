export type ProductCategory = 'gorra' | 'buso' | 'camiseta';
export type DesignTheme = 'poker' | 'barrios';
export type PageRoute = 'inicio' | 'catalogo' | 'pedidos';

export interface ColorOption {
  id: string;
  name: string;
  primaryHex: string;
  accentHex: string;
  textHex?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  category: ProductCategory;
  theme: DesignTheme;
  themeLabel: string;
  price: number;
  status: 'disponible' | 'preventa';
  isLatest: boolean;
  description: string;
  highlights: string[];
  colors: ColorOption[];
  sizes: string[];
  emblemText: string;
  emblemSubtext: string;
  backText: string;
  realPhoto?: string;
  lineupPhoto?: string;
  colorImages?: Record<string, string>;
  fitNote: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  themeLabel: string;
  color: ColorOption;
  size: string;
  unitPrice: number;
  quantity: number;
  status: 'disponible' | 'preventa';
  realPhoto?: string;
  emblemText: string;
  emblemSubtext: string;
}

export interface ShippingDepartment {
  id: string;
  name: string;
  cities: string[];
  cost: number;
  estimatedDays: string;
}

export interface BankChannel {
  id: string;
  name: string;
  type: string;
  accountNumber: string;
  holder: string;
  documentId: string;
  instructions: string;
}

export interface OrderRecord {
  orderNumber: string;
  trackingToken?: string;
  live?: { paid:number; balance:number; orderStatus:string; paymentStatus:string; pendingReport:boolean; shipments:{carrier:string;tracking:string;status:string}[] };
  createdAt: string;
  customerName: string;
  documentId: string;
  phone: string;
  email: string;
  department: string;
  city: string;
  address: string;
  addressNotes?: string;
  bankId: string;
  bankName: string;
  paymentReference: string;
  receiptFileName?: string;
  receiptPreviewUrl?: string;
  paymentStatus: 'comprobante_enviado' | 'pendiente_consignacion';
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  estimatedDelivery: string;
}
