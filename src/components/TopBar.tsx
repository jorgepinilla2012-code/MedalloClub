import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ShoppingBag } from 'lucide-react';
import { PageRoute } from '../types';

interface TopBarProps {
  currentPage: PageRoute;
  cartCount: number;
  ordersCount: number;
  onNavigate: (page: PageRoute) => void;
  onOpenCart: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentPage,
  cartCount,
  ordersCount,
  onNavigate,
  onOpenCart,
}) => {
  const [designsMenuOpen, setDesignsMenuOpen] = useState(false);
  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const inDesktop = desktopDropdownRef.current?.contains(target);
      const inMobile = mobileDropdownRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setDesignsMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDesignsMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const isDesignsActive =
    currentPage === 'disenos' ||
    currentPage === 'diseno-poker' ||
    currentPage === 'diseno-barrios';

  const go = (page: PageRoute) => {
    setDesignsMenuOpen(false);
    onNavigate(page);
  };

  const renderDesignsDropdown = (alignRight = false) =>
    designsMenuOpen ? (
      <div
        role="menu"
        aria-label="Opciones de diseños"
        className={`absolute top-full mt-2 ${
          alignRight ? 'right-0' : 'left-0'
        } z-50 w-52 py-1.5 rounded-xl bg-[#141418] border border-white/[0.12] shadow-2xl`}
      >
        <button
          type="button"
          role="menuitem"
          onClick={() => go('disenos')}
          className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
            currentPage === 'disenos'
              ? 'text-[#D4A843] bg-white/[0.05] font-semibold'
              : 'text-[#D2CFC7] hover:text-[#F4F3EF] hover:bg-white/[0.05]'
          }`}
        >
          Todas las temáticas
        </button>
        <button
          type="button"
          role="menuitem"
          onClick={() => go('diseno-poker')}
          className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
            currentPage === 'diseno-poker'
              ? 'text-[#D4A843] bg-white/[0.05] font-semibold'
              : 'text-[#D2CFC7] hover:text-[#F4F3EF] hover:bg-white/[0.05]'
          }`}
        >
          Poker Medellín
        </button>
        <button
          type="button"
          role="menuitem"
          onClick={() => go('diseno-barrios')}
          className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
            currentPage === 'diseno-barrios'
              ? 'text-[#D4A843] bg-white/[0.05] font-semibold'
              : 'text-[#D2CFC7] hover:text-[#F4F3EF] hover:bg-white/[0.05]'
          }`}
        >
          Barrios de Medellín
        </button>
      </div>
    ) : null;

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0D]/95 backdrop-blur-md border-b border-white/[0.08]">
      {/* Primary Desktop & Mobile Top Row */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => go('inicio')}
          className="font-display text-2xl font-bold tracking-tight text-[#F4F3EF] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] rounded-sm"
        >
          MEDALLO CLUB
        </button>

        {/* Zone 2: Desktop Single-Line Navigation with Dropdown for Diseños */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium"
        >
          <button
            type="button"
            onClick={() => go('inicio')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'inicio'
                ? 'text-[#F4F3EF] underline underline-offset-8 decoration-2 decoration-[#D4A843]'
                : 'text-[#A3A098] hover:text-[#F4F3EF]'
            }`}
          >
            Inicio
          </button>

          <button
            type="button"
            onClick={() => go('catalogo')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'catalogo'
                ? 'text-[#F4F3EF] underline underline-offset-8 decoration-2 decoration-[#D4A843]'
                : 'text-[#A3A098] hover:text-[#F4F3EF]'
            }`}
          >
            Catálogo
          </button>

          <div ref={desktopDropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={designsMenuOpen}
              aria-haspopup="menu"
              onClick={() => setDesignsMenuOpen((open) => !open)}
              className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isDesignsActive
                  ? 'text-[#F4F3EF] underline underline-offset-8 decoration-2 decoration-[#D4A843]'
                  : 'text-[#A3A098] hover:text-[#F4F3EF]'
              }`}
            >
              <span>Diseños</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  designsMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {renderDesignsDropdown(false)}
          </div>

          <button
            type="button"
            onClick={() => go('pedidos')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'pedidos'
                ? 'text-[#F4F3EF] underline underline-offset-8 decoration-2 decoration-[#D4A843]'
                : 'text-[#A3A098] hover:text-[#F4F3EF]'
            }`}
          >
            {ordersCount > 0 ? `Mis Pedidos (${ordersCount})` : 'Mis Pedidos'}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F3EF]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Carrito ({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Mobile Top Navigation Bar (always visible at top on mobile screens) */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden border-t border-white/[0.06] px-4 py-2 flex items-center justify-between gap-3 text-[13px] font-medium"
      >
        <button
          type="button"
          onClick={() => go('inicio')}
          className={`whitespace-nowrap shrink-0 py-1 cursor-pointer ${
            currentPage === 'inicio'
              ? 'text-[#D4A843] font-semibold'
              : 'text-[#A3A098] hover:text-[#F4F3EF]'
          }`}
        >
          Inicio
        </button>

        <button
          type="button"
          onClick={() => go('catalogo')}
          className={`whitespace-nowrap shrink-0 py-1 cursor-pointer ${
            currentPage === 'catalogo'
              ? 'text-[#D4A843] font-semibold'
              : 'text-[#A3A098] hover:text-[#F4F3EF]'
          }`}
        >
          Catálogo
        </button>

        <div ref={mobileDropdownRef} className="relative">
          <button
            type="button"
            aria-expanded={designsMenuOpen}
            aria-haspopup="menu"
            onClick={() => setDesignsMenuOpen((open) => !open)}
            className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 cursor-pointer ${
              isDesignsActive
                ? 'text-[#D4A843] font-semibold'
                : 'text-[#A3A098] hover:text-[#F4F3EF]'
            }`}
          >
            <span>Diseños</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                designsMenuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          {renderDesignsDropdown(true)}
        </div>

        <button
          type="button"
          onClick={() => go('pedidos')}
          className={`whitespace-nowrap shrink-0 py-1 cursor-pointer ${
            currentPage === 'pedidos'
              ? 'text-[#D4A843] font-semibold'
              : 'text-[#A3A098] hover:text-[#F4F3EF]'
          }`}
        >
          {ordersCount > 0 ? `Pedidos (${ordersCount})` : 'Mis Pedidos'}
        </button>
      </nav>
    </header>
  );
};
