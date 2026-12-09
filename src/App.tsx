import React, { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { AdminOrdersPage } from './components/AdminOrdersPage';
import { CheckoutModal } from './components/CheckoutModal';
import { HeroSection } from './components/HeroSection';
import { OrdersPage } from './components/OrdersPage';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { TopBar } from './components/TopBar';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { PRODUCTS } from './data/catalog';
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
async function syncOrder(order:OrderRecord,reference?:string):Promise<OrderRecord|null>{
 if(!order.trackingToken)return null;
 const res=await fetch('https://zfjjddbnvjnzoanakrdn.supabase.co/functions/v1/mc-customer-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({number:Number(order.orderNumber.replace('MC-','')),token:order.trackingToken,reference})});
 if(res.status===404)return null;
 if(!res.ok)throw Error('No fue posible actualizar el pedido. Intenta nuevamente.');
 const d=await res.json();return {...order,total:Number(d.total),live:d,paymentStatus:d.pendingReport||d.paymentStatus==='pagado'?'comprobante_enviado':'pendiente_consignacion'};
}

type CategoryFilter = 'todos' | ProductCategory;
type ThemeFilter = 'todos' | DesignTheme;

const HASH_TO_PAGE: Record<string, PageRoute> = {
  '#inicio': 'inicio',
  '#catalogo': 'catalogo',
  '#pedidos': 'pedidos',
};

const PAGE_TO_HASH: Record<PageRoute, string> = {
  inicio: '#inicio',
  catalogo: '#catalogo',
  pedidos: '#pedidos',
};

function getInitialPage(): PageRoute {
  const hash = window.location.hash;
  return HASH_TO_PAGE[hash] || 'inicio';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [adminMode, setAdminMode] = useState(window.location.hash === '#admin');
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
      return saved ? (JSON.parse(saved) as OrderRecord[]).filter(o=>o.trackingToken) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setAdminMode(window.location.hash === '#admin');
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

  const navigateTo = (page: PageRoute, initialTheme: ThemeFilter = 'todos') => {
    setCurrentPage(page);
    const nextHash = PAGE_TO_HASH[page];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    if (page === 'catalogo') {
      setThemeFilter(initialTheme);
      setCategoryFilter('todos');
      setOnlyLatest(false);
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
      product.colorImages?.[color.id] || product.realPhoto;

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

  const [syncError,setSyncError]=useState('');
  useEffect(()=>{
    if(adminMode)return;
    let active=true;
    const refresh=async()=>{
      try{
        const snapshot=JSON.parse(localStorage.getItem(STORAGE_ORDERS_KEY)||'[]') as OrderRecord[];
        const results=await Promise.all(snapshot.map(async o=>({number:o.orderNumber,token:o.trackingToken,value:await syncOrder(o)})));
        if(active){setOrders(prev=>prev.flatMap(o=>{const match=results.find(r=>r.number===o.orderNumber&&r.token===o.trackingToken);return match?(match.value?[match.value]:[]):[o];}));setSyncError('');}
      }catch{if(active)setSyncError('No se pudo actualizar el historial. Los datos guardados pueden estar desactualizados.');}
    };
    void refresh();
    const timer=window.setInterval(refresh,30000);
    window.addEventListener('focus',refresh);
    return()=>{active=false;window.clearInterval(timer);window.removeEventListener('focus',refresh);};
  },[currentPage,adminMode]);
  const handleAttachReference = async (orderNumber:string,reference:string) => {
    const order=orders.find(o=>o.orderNumber===orderNumber);if(!order)return;
    try{const updated=await syncOrder(order,reference);setOrders(prev=>prev.flatMap(o=>o.orderNumber===orderNumber?(updated?[updated]:[]):[o]));showToast(updated?'Comprobante enviado para revisión':'Pedido no disponible');}catch(e){showToast(e instanceof Error?e.message:'Error al registrar comprobante');}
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

  const renderGroupedProductSections = (items: Product[]) => {
    const rawGroups: {
      category: ProductCategory;
      title: string;
      subtitle: string;
      list: Product[];
    }[] = [
      {
        category: 'gorra',
        title: '01. Gorras Snapback',
        subtitle: 'Bordado 3D de alta definición, pin metálico y ribete en visera.',
        list: items.filter((p) => p.category === 'gorra'),
      },
      {
        category: 'buso',
        title: '02. Busos Capota 420g',
        subtitle: 'Algodón perchado Mónaco de alto gramaje con bordado frontal.',
        list: items.filter((p) => p.category === 'buso'),
      },
      {
        category: 'camiseta',
        title: '03. Camisetas Oversize 240g',
        subtitle: 'Algodón peinado pesado con cuello en rib ancho y horma boxy.',
        list: items.filter((p) => p.category === 'camiseta'),
      },
    ];
    const groups = rawGroups.filter((group) => group.list.length > 0);

    return (
      <div className="space-y-12">
        {groups.map((group) => (
          <div key={group.category}>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5 pb-3 border-b border-white/[0.08]">
              <h2 className="font-display text-2xl font-bold text-[#F4F3EF]">
                {group.title}
              </h2>
              <p className="text-xs text-[#9E9C96]">{group.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.list.map((product) => (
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
          </div>
        ))}
      </div>
    );
  };

  if (adminMode) return <AdminOrdersPage />;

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
        {/* PAGE 1: INICIO */}
        {currentPage === 'inicio' && (
          <HeroSection
            onExploreCatalog={() => navigateTo('catalogo', 'todos')}
            onExplorePoker={() => navigateTo('catalogo', 'poker')}
            onExploreBarrios={() => navigateTo('catalogo', 'barrios')}
            onSelectProduct={(product) =>
              setSelectedProduct({ product, color: product.colors[0] })
            }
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
              renderGroupedProductSections(filteredCatalogProducts)
            )}
          </section>
        )}

        {/* PAGE 3: MIS PEDIDOS (Página independiente) */}
        {currentPage === 'pedidos' && (
          <OrdersPage
            syncError={syncError}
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
