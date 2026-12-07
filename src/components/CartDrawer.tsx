import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatCOP } from '../data/catalog';
import { FREE_SHIPPING_THRESHOLD } from '../data/colombia';
import { CartItem } from '../types';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedCheckout,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#111114] border-l border-white/[0.1] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4A843]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold text-[#F4F3EF]">
              Tu Carrito
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#A3A098] hover:text-[#F4F3EF] hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="px-5 py-3 bg-[#17171B] border-b border-white/[0.06]">
          <p className="text-xs text-[#D2CFC7] mb-2">
            {remainingForFreeShipping === 0 && subtotal > 0
              ? 'Tu pedido aplica para envío nacional gratis a cualquier ciudad de Colombia.'
              : `Te faltan ${formatCOP(remainingForFreeShipping)} para envío nacional gratis (compras desde ${formatCOP(FREE_SHIPPING_THRESHOLD)}).`}
          </p>
          <div className="h-1.5 w-full bg-white/[0.08] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D4A843] transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#5C5A55] mb-3" aria-hidden="true" />
              <p className="font-display text-xl font-bold text-[#F4F3EF] mb-1">
                Tu carrito está vacío
              </p>
              <p className="text-sm text-[#9E9C96] max-w-xs mb-6">
                Explora nuestras gorras Poker Medellín, busos y camisetas para armar tu pedido.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors cursor-pointer"
              >
                Ir al catálogo
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.08]">
              {items.map((item) => (
                <li key={item.key} className="py-4 flex gap-4">
                  <div className="w-20 h-20 rounded-lg overflow-hidden border border-white/[0.08] bg-[#18181D] shrink-0">
                    <ProductVisual
                      category={item.category}
                      theme={item.themeLabel.includes('Poker') ? 'poker' : 'barrios'}
                      color={item.color}
                      emblemText={item.emblemText}
                      emblemSubtext={item.emblemSubtext}
                      realPhoto={item.realPhoto}
                      preferStudioVector={!item.realPhoto}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#F4F3EF] leading-snug">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Eliminar ${item.name}`}
                        className="text-[#78756E] hover:text-red-400 p-1 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#9E9C96] mt-0.5">
                      {item.color.name} · {item.size}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-white/[0.12] rounded-md bg-[#0B0B0D]">
                        <button
                          type="button"
                          aria-label="Disminuir cantidad"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          className="w-7 h-7 flex items-center justify-center text-[#A3A098] hover:text-[#F4F3EF] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs text-[#F4F3EF] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Aumentar cantidad"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#A3A098] hover:text-[#F4F3EF] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="font-mono text-sm font-medium text-[#F4F3EF] tabular-nums">
                        {formatCOP(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-white/[0.08] bg-[#141418]">
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-[#9E9C96]">Subtotal</span>
              <span className="font-mono text-lg font-semibold text-[#F4F3EF] tabular-nums">
                {formatCOP(subtotal)}
              </span>
            </div>
            <p className="text-xs text-[#9E9C96] mb-4">
              El costo de envío nacional y los datos de consignación se calculan en el siguiente paso.
            </p>
            <button
              type="button"
              onClick={onProceedCheckout}
              className="w-full py-3.5 px-5 min-h-[44px] text-sm font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors cursor-pointer"
            >
              Realizar pedido y consignación
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
