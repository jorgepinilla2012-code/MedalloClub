import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface TopBarProps {
  cartCount: number;
  ordersCount: number;
  onOpenCart: () => void;
  onOpenOrders: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  cartCount,
  ordersCount,
  onOpenCart,
  onOpenOrders,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#D4A843] border-b border-[#B38928] shadow-md">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#0B0B0D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0D] rounded-sm"
        >
          MEDALLO CLUB
        </a>

        {/* Zone 2: 4 concise single-line text navigation links (+2pt larger font on gold bar) */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-[17px] font-semibold text-[#0B0B0D]"
        >
          <a
            href="#inicio"
            className="hover:underline underline-offset-4 decoration-2 decoration-[#0B0B0D] transition-colors whitespace-nowrap shrink-0"
          >
            Inicio
          </a>
          <a
            href="#catalogo"
            className="hover:underline underline-offset-4 decoration-2 decoration-[#0B0B0D] transition-colors whitespace-nowrap shrink-0"
          >
            Catálogo
          </a>
          <a
            href="#disenos"
            className="hover:underline underline-offset-4 decoration-2 decoration-[#0B0B0D] transition-colors whitespace-nowrap shrink-0"
          >
            Diseños
          </a>
          <button
            type="button"
            onClick={onOpenOrders}
            className="hover:underline underline-offset-4 decoration-2 decoration-[#0B0B0D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {ordersCount > 0 ? `Mis Pedidos (${ordersCount})` : 'Mis Pedidos'}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-[15px] font-semibold text-[#D4A843] bg-[#0B0B0D] hover:bg-[#1B1B20] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0D]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Carrito ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
