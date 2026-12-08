import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { formatCOP } from '../data/catalog';
import { buildWhatsAppUrl } from '../data/colombia';
import { ColorOption, Product } from '../types';
import { ProductVisual } from './ProductVisual';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductModalProps {
  product: Product | null;
  initialColor?: ColorOption;
  onClose: () => void;
  onAddToCart: (product: Product, color: ColorOption, size: string, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialColor,
  onClose,
  onAddToCart,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'photo' | 'lineup' | 'studio'>('photo');

  useEffect(() => {
    if (product) {
      const startColor = initialColor || product.colors[0];
      setSelectedColor(startColor);
      setSelectedSize(product.sizes[0]);
      setQuantity(1);
      setViewMode(product.realPhoto ? 'photo' : 'studio');
    }
  }, [product, initialColor]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product || !selectedColor) return null;

  const selectedColorPhoto =
    product.colorImages?.[selectedColor.id] || product.realPhoto;

  const activePhoto =
    viewMode === 'lineup' && product.lineupPhoto
      ? product.lineupPhoto
      : viewMode === 'photo' && selectedColorPhoto
      ? selectedColorPhoto
      : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#141418] border border-white/[0.1] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle de producto"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-lg bg-[#0B0B0D]/80 text-[#F4F3EF] hover:bg-white/15 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Sticky Gallery Left */}
          <div className="md:col-span-6 p-5 sm:p-6 bg-[#0F0F12] border-b md:border-b-0 md:border-r border-white/[0.08] flex flex-col gap-4">
            <div
              className={`w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#141418] ${
                viewMode === 'lineup' ? 'aspect-[3/4] max-h-[430px] mx-auto' : 'aspect-[4/3]'
              }`}
            >
              <ProductVisual
                category={product.category}
                theme={product.theme}
                color={selectedColor}
                emblemText={product.emblemText}
                emblemSubtext={product.emblemSubtext}
                realPhoto={activePhoto}
                preferStudioVector={viewMode === 'studio'}
                imageFit={viewMode === 'lineup' ? 'contain' : 'cover'}
              />
            </div>

            {/* View Switcher when real photos exist */}
            <div className="flex flex-wrap items-center gap-2">
              {selectedColorPhoto && (
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'photo'
                      ? 'bg-[#D4A843] text-[#0B0B0D]'
                      : 'bg-white/[0.06] text-[#B4B0A8] hover:text-[#F4F3EF]'
                  }`}
                >
                  {product.colorImages ? `Color: ${selectedColor.name}` : 'Foto del diseño'}
                </button>
              )}
              {product.lineupPhoto ? (
                <button
                  type="button"
                  onClick={() => setViewMode('lineup')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'lineup'
                      ? 'bg-[#D4A843] text-[#0B0B0D]'
                      : 'bg-white/[0.06] text-[#B4B0A8] hover:text-[#F4F3EF]'
                  }`}
                >
                  Ver todos los colores
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setViewMode('studio')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'studio'
                      ? 'bg-[#D4A843] text-[#0B0B0D]'
                      : 'bg-white/[0.06] text-[#B4B0A8] hover:text-[#F4F3EF]'
                  }`}
                >
                  Vista previa de color
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-white/[0.06]">
              <p className="text-xs text-[#9E9C96] mb-2">Especificaciones de confección</p>
              <ul className="space-y-1.5">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#D2CFC7]">
                    <Check className="w-3.5 h-3.5 text-[#D4A843] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contiguous Purchase Module Right */}
          <div className="md:col-span-6 p-5 sm:p-6 flex flex-col">
            <div className="flex items-center gap-2 text-xs text-[#9E9C96] mb-2">
              <span>{product.themeLabel}</span>
              <span aria-hidden="true">·</span>
              <span className={product.status === 'disponible' ? 'text-[#D4A843]' : 'text-[#C8C4BA]'}>
                {product.status === 'disponible' ? 'Entrega inmediata' : 'Preventa abierta'}
              </span>
            </div>

            <h2
              id="pdp-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#F4F3EF] leading-tight mb-2 pr-8"
            >
              {product.name}
            </h2>

            <p className="font-mono text-2xl font-medium text-[#D4A843] tabular-nums mb-4">
              {formatCOP(product.price)}
            </p>

            <p className="text-sm text-[#B4B0A8] leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#9E9C96]">Color seleccionado</span>
                <span className="text-[#F4F3EF] font-medium">{selectedColor.name}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.colors.map((color) => {
                  const isActive = selectedColor.id === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => {
                        setSelectedColor(color);
                        if (product.colorImages) {
                          setViewMode('photo');
                        }
                      }}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#D4A843] bg-[#D4A843]/10 text-[#F4F3EF]'
                          : 'border-white/[0.1] bg-white/[0.03] text-[#A3A098] hover:text-[#F4F3EF]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/30"
                        style={{
                          background: `linear-gradient(135deg, ${color.primaryHex} 60%, ${color.accentHex} 60%)`,
                        }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#9E9C96]">Talla</span>
                <span className="text-[#9E9C96]">{product.fitNote}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F4F3EF] text-[#0B0B0D] border-[#F4F3EF]'
                          : 'bg-white/[0.03] text-[#B4B0A8] border-white/[0.1] hover:border-white/25'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-auto pt-5 border-t border-white/[0.08] space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center justify-between border border-white/[0.12] rounded-lg bg-[#0B0B0D] px-2 h-11">
                  <button
                    type="button"
                    aria-label="Disminuir cantidad"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 flex items-center justify-center text-[#A3A098] hover:text-[#F4F3EF] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-mono text-sm text-[#F4F3EF] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar cantidad"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 flex items-center justify-center text-[#A3A098] hover:text-[#F4F3EF] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, selectedColor, selectedSize, quantity);
                    onClose();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    {product.status === 'preventa' ? 'Reservar' : 'Agregar'} · {formatCOP(product.price * quantity)}
                  </span>
                </button>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hola Medallo Club, quiero consultar sobre: ${product.name} (${selectedColor.name}, ${selectedSize}, ${quantity} und).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] text-xs font-semibold text-[#F4F3EF] bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 rounded-lg transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Consultar con el vendedor por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
