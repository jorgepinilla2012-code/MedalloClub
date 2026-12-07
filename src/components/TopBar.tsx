import React from 'react';
import { ShoppingBag } from 'lucide-react';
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
  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0D]/95 backdrop-blur-md border-b border-white/[0.08]">
      {/* Primary Desktop & Mobile Top Row */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="font-display text-2xl font-bold tracking-tight text-[#F4F3EF] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] rounded-sm"
        >
          MEDALLO CLUB
        </button>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium"
        >
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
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
            onClick={() => onNavigate('catalogo')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'catalogo'
                ? 'text-[#F4F3EF] underline underline-offset-8 decoration-2 decoration-[#D4A843]'
                : 'text-[#A3A098] hover:text-[#F4F3EF]'
            }`}
          >
            Catálogo
          </button>

          <button
            type="button"
            onClick={() => onNavigate('pedidos')}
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
        className="md:hidden border-t border-white/[0.06] px-4 py-2 flex items-center justify-between gap-4 text-[13px] font-medium"
      >
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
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
          onClick={() => onNavigate('catalogo')}
          className={`whitespace-nowrap shrink-0 py-1 cursor-pointer ${
            currentPage === 'catalogo'
              ? 'text-[#D4A843] font-semibold'
              : 'text-[#A3A098] hover:text-[#F4F3EF]'
          }`}
        >
          Catálogo
        </button>

        <button
          type="button"
          onClick={() => onNavigate('pedidos')}
          className={`whitespace-nowrap shrink-0 py-1 cursor-pointer ${
            currentPage === 'pedidos'
              ? 'text-[#D4A843] font-semibold'
              : 'text-[#A3A098] hover:text-[#F4F3EF]'
          }`}
        >
          {ordersCount > 0 ? `Mis Pedidos (${ordersCount})` : 'Mis Pedidos'}
        </button>
      </nav>
    </header>
  );
};
