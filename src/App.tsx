import React, { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { HeroSection } from './components/HeroSection';
import { OrdersModal } from './components/OrdersModal';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { ThemesShowcase } from './components/ThemesShowcase';
import { TopBar } from './components/TopBar';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { PRODUCTS } from './data/catalog';
import { buildWhatsAppUrl, SELLER_WHATSAPP_DISPLAY } from './data/colombia';
import {
  CartItem,
  ColorOption,
  DesignTheme,
  OrderRecord,
  Product,
  ProductCategory,
} from './types';

const STORAGE_CART_KEY = 'medallo_club_cart_v1';
const STORAGE_ORDERS_KEY = 'medallo_club_orders_v1';

type CategoryFilter = 'todos' | ProductCategory;
type ThemeFilter = 'todos' | DesignTheme;

export default function App() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('todos');
  const [themeFilter, setThemeFilter] = useState<ThemeFilter>('todos');
  const [onlyLatest, setOnlyLatest] = useState<boolean>(false);

  const [selectedProduct, setSelectedProduct] = useState<{
    product: Product;
    color?: ColorOption;
  } | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (categoryFilter !== 'todos' && product.category !== categoryFilter) {
        return false;
      }
      if (themeFilter !== 'todos' && product.theme !== themeFilter) {
        return false;
      }
      if (onlyLatest && !product.isLatest) {
        return false;
      }
      return true;
    });
  }, [categoryFilter, themeFilter, onlyLatest]);

  const totalCartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (
    product: Product,
    color: ColorOption,
    size: string,
    quantity: number
  ) => {
    const key = `${product.id}__${color.id}__${size}`;
    const usePhoto =
      product.realPhoto && color.id === product.colors[0].id
        ? product.realPhoto
        : undefined;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.shortTitle,
          category: product.category,
          themeLabel: product.themeLabel,
          color,
          size,
          unitPrice: product.price,
          quantity,
          status: product.status,
          realPhoto: usePhoto,
          emblemText: product.emblemText,
          emblemSubtext: product.emblemSubtext,
        },
      ];
    });

    showToast(`Agregado al carrito: ${product.shortTitle} (${color.name})`);
  };

  const handleQuickAdd = (product: Product, color: ColorOption) => {
    // If product has multiple garment sizes (Buso / Camiseta), open detail modal so user picks S/M/L/XL
    if (product.sizes.length > 1) {
      setSelectedProduct({ product, color });
      return;
    }
    handleAddToCart(product, color, product.sizes[0], 1);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleOrderCreated = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleAttachReference = (orderNumber: string, reference: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.orderNumber === orderNumber
          ? {
              ...order,
              paymentReference: reference,
              paymentStatus: 'comprobante_enviado',
            }
          : order
      )
    );
    showToast(`Comprobante registrado para ${orderNumber}`);
  };

  const scrollToCatalogWithTheme = (theme: ThemeFilter) => {
    setThemeFilter(theme);
    setCategoryFilter('todos');
    setOnlyLatest(false);
    const el = document.getElementById('catalogo');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-[#F4F3EF]">
      <TopBar
        cartCount={totalCartCount}
        ordersCount={orders.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onExplorePoker={() => {
            setThemeFilter('todos');
            setCategoryFilter('todos');
            setOnlyLatest(true);
            document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onExploreBarrios={() => scrollToCatalogWithTheme('barrios')}
        />

        {/* Catalog Section: Latest Drops + Filters by Product Type & Design Theme */}
        <section id="catalogo" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#D4A843] mb-2">
                {onlyLatest ? 'Últimos lanzamientos' : 'Catálogo oficial'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EF]">
                Productos y Diseños
              </h2>
            </div>

            {/* Interactive Segmented Filters (+2pt larger text with gold surface) */}
            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">
              {/* Product Category Filter */}
              <div
                className="flex items-center gap-1 p-1 bg-[#D4A843] border border-[#B38928] rounded-lg overflow-x-auto max-w-full"
                role="group"
                aria-label="Filtrar por tipo de producto"
              >
                {(
                  [
                    { id: 'todos', label: 'Todos' },
                    { id: 'gorra', label: 'Gorras' },
                    { id: 'buso', label: 'Busos' },
                    { id: 'camiseta', label: 'Camisetas' },
                  ] as const
                ).map((tab) => {
                  const active = categoryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCategoryFilter(tab.id)}
                      className={`px-3.5 py-1.5 text-[15px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0B0B0D] text-[#D4A843]'
                          : 'text-[#0B0B0D]/85 hover:text-[#0B0B0D] hover:bg-black/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Design Theme Filter */}
              <div
                className="flex items-center gap-1 p-1 bg-[#D4A843] border border-[#B38928] rounded-lg overflow-x-auto max-w-full"
                role="group"
                aria-label="Filtrar por diseño"
              >
                {(
                  [
                    { id: 'todos', label: 'Todos los diseños' },
                    { id: 'poker', label: 'Poker Medellín' },
                    { id: 'barrios', label: 'Barrios de Medellín' },
                  ] as const
                ).map((tab) => {
                  const active = themeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setThemeFilter(tab.id)}
                      className={`px-3.5 py-1.5 text-[15px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0B0B0D] text-[#D4A843]'
                          : 'text-[#0B0B0D]/85 hover:text-[#0B0B0D] hover:bg-black/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setOnlyLatest((v) => !v)}
                aria-pressed={onlyLatest}
                className={`px-4 py-2 text-[15px] font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  onlyLatest
                    ? 'border-[#0B0B0D] bg-[#0B0B0D] text-[#D4A843] ring-1 ring-[#D4A843]'
                    : 'border-[#B38928] bg-[#D4A843] text-[#0B0B0D] hover:bg-[#E0B755]'
                }`}
              >
                Solo últimos lanzamientos
              </button>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="p-12 rounded-xl bg-[#141418] border border-white/[0.08] text-center">
              <p className="font-display text-2xl font-bold text-[#F4F3EF] mb-2">
                Sin coincidencias en este filtro
              </p>
              <p className="text-sm text-[#9E9C96] mb-5">
                Prueba limpiando los filtros para explorar toda la colección de gorras, busos y camisetas.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('todos');
                  setThemeFilter('todos');
                  setOnlyLatest(false);
                }}
                className="px-5 py-2.5 text-xs font-semibold text-[#0B0B0D] bg-[#D4A843] rounded-lg cursor-pointer"
              >
                Mostrar todo el catálogo
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={(prod, color) =>
                    setSelectedProduct({ product: prod, color })
                  }
                  onQuickAdd={handleQuickAdd}
                />
              ))}
            </div>
          )}
        </section>

        <ThemesShowcase onSelectTheme={(theme) => scrollToCatalogWithTheme(theme)} />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-white/[0.08] bg-[#0B0B0D]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-bold text-[#F4F3EF]">
              MEDALLO CLUB
            </p>
            <p className="text-xs text-[#9E9C96] mt-1">
              Medellín, Antioquia · Envíos nacionales a toda Colombia · Pago por consignación Bancolombia, Nequi y Daviplata
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#A3A098]">
            <a href="#inicio" className="hover:text-[#F4F3EF] transition-colors">
              Inicio
            </a>
            <a href="#catalogo" className="hover:text-[#F4F3EF] transition-colors">
              Catálogo
            </a>
            <a href="#disenos" className="hover:text-[#F4F3EF] transition-colors">
              Diseños
            </a>
            <button
              type="button"
              onClick={() => setIsOrdersOpen(true)}
              className="hover:text-[#F4F3EF] transition-colors cursor-pointer"
            >
              Mis Pedidos ({orders.length})
            </button>
            <a
              href={buildWhatsAppUrl('Hola Medallo Club, quiero información sobre gorras, busos y camisetas.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-[#4AE282] font-medium transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp {SELLER_WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct?.product || null}
        initialColor={selectedProduct?.color}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderCreated={handleOrderCreated}
      />

      <OrdersModal
        isOpen={isOrdersOpen}
        orders={orders}
        onClose={() => setIsOrdersOpen(false)}
        onAttachReference={handleAttachReference}
      />

      {/* Round Direct Seller WhatsApp Action Button */}
      <a
        href={buildWhatsAppUrl('Hola Medallo Club, quiero comunicarme con un vendedor sobre las gorras y prendas.')}
        target="_blank"
        rel="noopener noreferrer"
        title={`WhatsApp vendedor: ${SELLER_WHATSAPP_DISPLAY}`}
        aria-label={`Chatear por WhatsApp con el vendedor al ${SELLER_WHATSAPP_DISPLAY}`}
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#2EE372] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.38)] ring-2 ring-[#0B0B0D]/25 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F3EF]"
      >
        <WhatsAppIcon className="w-8 h-8" />
      </a>

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-22 right-5 z-50 px-4 py-3 rounded-lg bg-[#1C1C22] border border-[#D4A843]/50 text-xs font-medium text-[#F4F3EF] shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
