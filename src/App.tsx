import React, { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { HeroSection } from './components/HeroSection';
import { OrdersPage } from './components/OrdersPage';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { ThemesShowcase } from './components/ThemesShowcase';
import { TopBar } from './components/TopBar';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import {
  PHOTO_BARRIOS_LINEUP,
  PHOTO_POKER_LINEUP,
  PRODUCTS,
} from './data/catalog';
import { buildWhatsAppUrl, SELLER_WHATSAPP_DISPLAY } from './data/colombia';
import {
  CartItem,
  ColorOption,
  DesignTheme,
  OrderRecord,
  PageRoute,
  Product,
  ProductCategory,
} from './types';

const STORAGE_CART_KEY = 'medallo_club_cart_v1';
const STORAGE_ORDERS_KEY = 'medallo_club_orders_v1';

type CategoryFilter = 'todos' | ProductCategory;
type ThemeFilter = 'todos' | DesignTheme;

const HASH_TO_PAGE: Record<string, PageRoute> = {
  '#inicio': 'inicio',
  '#catalogo': 'catalogo',
  '#disenos': 'disenos',
  '#disenos-poker': 'diseno-poker',
  '#disenos-barrios': 'diseno-barrios',
  '#pedidos': 'pedidos',
};

const PAGE_TO_HASH: Record<PageRoute, string> = {
  inicio: '#inicio',
  catalogo: '#catalogo',
  disenos: '#disenos',
  'diseno-poker': '#disenos-poker',
  'diseno-barrios': '#disenos-barrios',
  pedidos: '#pedidos',
};

function getInitialPage(): PageRoute {
  const hash = window.location.hash;
  return HASH_TO_PAGE[hash] || 'inicio';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('todos');
  const [themeFilter, setThemeFilter] = useState<ThemeFilter>('todos');
  const [onlyLatest, setOnlyLatest] = useState<boolean>(false);

  const [selectedProduct, setSelectedProduct] = useState<{
    product: Product;
    color?: ColorOption;
  } | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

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
    const onHashChange = () => {
      const target = HASH_TO_PAGE[window.location.hash] || 'inicio';
      setCurrentPage(target);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    const nextHash = PAGE_TO_HASH[page];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    if (page === 'catalogo') {
      setThemeFilter('todos');
      setCategoryFilter('todos');
      setOnlyLatest(false);
    }
    if (page === 'diseno-poker' || page === 'diseno-barrios') {
      setCategoryFilter('todos');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const filteredCatalogProducts = useMemo(() => {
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

  const pokerProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.theme === 'poker' &&
          (categoryFilter === 'todos' || p.category === categoryFilter)
      ),
    [categoryFilter]
  );

  const barriosProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.theme === 'barrios' &&
          (categoryFilter === 'todos' || p.category === categoryFilter)
      ),
    [categoryFilter]
  );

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

  const renderCategoryFilters = () => (
    <div
      className="flex items-center gap-1 p-1 bg-[#141418] border border-white/[0.08] rounded-lg overflow-x-auto max-w-full"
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
            className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-[#D4A843] text-[#0B0B0D]'
                : 'text-[#A3A098] hover:text-[#F4F3EF]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-[#F4F3EF]">
      <TopBar
        currentPage={currentPage}
        cartCount={totalCartCount}
        ordersCount={orders.length}
        onNavigate={navigateTo}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {/* PAGE 1: INICIO (Solo la carátula) */}
        {currentPage === 'inicio' && (
          <HeroSection
            onExplorePoker={() => navigateTo('catalogo')}
            onExploreBarrios={() => navigateTo('diseno-barrios')}
          />
        )}

        {/* PAGE 2: CATÁLOGO */}
        {currentPage === 'catalogo' && (
          <section id="catalogo" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-white/[0.08]">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#D4A843] mb-2">
                  {onlyLatest ? 'Últimos lanzamientos' : 'Catálogo oficial'}
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EF]">
                  Productos y Diseños
                </h1>
              </div>

              {/* Original Dark-Surface Interactive Filters */}
              <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">
                {renderCategoryFilters()}

                <div
                  className="flex items-center gap-1 p-1 bg-[#141418] border border-white/[0.08] rounded-lg overflow-x-auto max-w-full"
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
                        className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#F4F3EF] text-[#0B0B0D]'
                            : 'text-[#A3A098] hover:text-[#F4F3EF]'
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
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    onlyLatest
                      ? 'border-[#D4A843] bg-[#D4A843]/15 text-[#D4A843]'
                      : 'border-white/[0.1] bg-[#141418] text-[#A3A098] hover:text-[#F4F3EF]'
                  }`}
                >
                  Solo últimos lanzamientos
                </button>
              </div>
            </div>

            {filteredCatalogProducts.length === 0 ? (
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
                {filteredCatalogProducts.map((product) => (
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
        )}

        {/* PAGE 3: DISEÑOS (Vista general de temáticas) */}
        {currentPage === 'disenos' && (
          <ThemesShowcase
            onSelectTheme={(theme) =>
              navigateTo(theme === 'poker' ? 'diseno-poker' : 'diseno-barrios')
            }
          />
        )}

        {/* PAGE 4: DISEÑO POKER MEDELLÍN (Página independiente) */}
        {currentPage === 'diseno-poker' && (
          <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 pb-8 border-b border-white/[0.08]">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium uppercase tracking-wider text-[#D4A843] mb-2">
                  Colección Poker Medellín
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#F4F3EF] leading-tight mb-4">
                  Piensa. Juega. Gana.
                </h1>
                <p className="text-sm sm:text-base text-[#B4B0A8] leading-relaxed mb-6">
                  Edición de lujo con bordado 3D frontal y lateral, pin metálico de ficha de póker y ribete dorado en visera. Disponible en 6 combinaciones de color en gorras, además de busos 420g y camisetas oversize 240g.
                </p>
                {renderCategoryFilters()}
              </div>
              <div className="lg:col-span-6">
                <div className="aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.08] bg-[#141418]">
                  <img
                    src={PHOTO_POKER_LINEUP}
                    alt="Colección completa de 6 colores Poker Medellín"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pokerProducts.map((product) => (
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
          </section>
        )}

        {/* PAGE 5: DISEÑO BARRIOS DE MEDELLÍN (Página independiente) */}
        {currentPage === 'diseno-barrios' && (
          <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 pb-8 border-b border-white/[0.08]">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium uppercase tracking-wider text-[#D4A843] mb-2">
                  Colección Barrios de Medellín
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#F4F3EF] leading-tight mb-4">
                  Orgullo. Identidad. Medellín.
                </h1>
                <p className="text-sm sm:text-base text-[#B4B0A8] leading-relaxed mb-6">
                  Homenaje a los barrios y comunas emblemáticas del Valle de Aburrá: El Poblado, Laureles, Comuna 13 y Envigado sobre nuestra horma premium con bordado 3D dorado, pin metálico y ribete en la visera.
                </p>
                {renderCategoryFilters()}
              </div>
              <div className="lg:col-span-6">
                <div className="aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.08] bg-[#141418]">
                  <img
                    src={PHOTO_BARRIOS_LINEUP}
                    alt="Colección Barrios de Medellín: El Poblado, Laureles, Comuna 13, Envigado, Belén y Aranjuez"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {barriosProducts.map((product) => (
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
          </section>
        )}

        {/* PAGE 6: MIS PEDIDOS (Página independiente) */}
        {currentPage === 'pedidos' && (
          <OrdersPage
            orders={orders}
            onAttachReference={handleAttachReference}
            onGoCatalog={() => navigateTo('catalogo')}
          />
        )}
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
            <button
              type="button"
              onClick={() => navigateTo('inicio')}
              className="hover:text-[#F4F3EF] transition-colors cursor-pointer"
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => navigateTo('catalogo')}
              className="hover:text-[#F4F3EF] transition-colors cursor-pointer"
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => navigateTo('disenos')}
              className="hover:text-[#F4F3EF] transition-colors cursor-pointer"
            >
              Diseños
            </button>
            <button
              type="button"
              onClick={() => navigateTo('pedidos')}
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
