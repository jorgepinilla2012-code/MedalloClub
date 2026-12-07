import React, { useState } from 'react';
import { Eye, Plus } from 'lucide-react';
import { formatCOP } from '../data/catalog';
import { ColorOption, Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product, initialColor: ColorOption) => void;
  onQuickAdd: (product: Product, color: ColorOption) => void;
}

const CATEGORY_LABEL: Record<Product['category'], string> = {
  gorra: 'Gorra Snapback',
  buso: 'Buso Capota',
  camiseta: 'Camiseta Oversize',
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onQuickAdd,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [useStudioColor, setUseStudioColor] = useState(false);

  const handleColorClick = (e: React.MouseEvent, color: ColorOption, index: number) => {
    e.stopPropagation();
    setSelectedColor(color);
    // For the flagship hero cap, index 0 shows the real black photo; selecting other swatches renders the interactive color preview
    setUseStudioColor(Boolean(product.realPhoto && index !== 0));
  };

  return (
    <article className="group flex flex-col bg-[#141418] border border-white/[0.08] rounded-xl overflow-hidden transition-transform duration-150 hover:-translate-y-0.5 hover:border-white/[0.16]">
      {/* 4:3 Visual Container */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelectProduct(product, selectedColor)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectProduct(product, selectedColor);
          }
        }}
        className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843]"
      >
        <ProductVisual
          category={product.category}
          theme={product.theme}
          color={selectedColor}
          emblemText={product.emblemText}
          emblemSubtext={product.emblemSubtext}
          realPhoto={product.realPhoto}
          preferStudioVector={useStudioColor}
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Clean unboxed metadata line */}
        <div className="flex items-center gap-1.5 text-xs text-[#9E9C96] mb-1.5">
          <span>{CATEGORY_LABEL[product.category]}</span>
          <span aria-hidden="true">·</span>
          <span>{product.themeLabel}</span>
          <span aria-hidden="true">·</span>
          <span className={product.status === 'disponible' ? 'text-[#D4A843]' : 'text-[#C8C4BA]'}>
            {product.status === 'disponible' ? 'Disponible' : 'Preventa'}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold tracking-tight text-[#F4F3EF] leading-snug mb-1.5">
          <button
            type="button"
            onClick={() => onSelectProduct(product, selectedColor)}
            className="text-left hover:text-[#D4A843] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <p className="text-sm text-[#9E9C96] line-clamp-2 mb-4 leading-relaxed">
          {product.description}
        </p>

        {/* Colorway selector */}
        <div className="flex items-center justify-between gap-3 mb-4 pt-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-2" role="group" aria-label={`Colores de ${product.shortTitle}`}>
            {product.colors.map((color, idx) => {
              const active = selectedColor.id === color.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  title={color.name}
                  aria-label={`Color ${color.name}`}
                  aria-pressed={active}
                  onClick={(e) => handleColorClick(e, color, idx)}
                  className={`w-5 h-5 rounded-full border transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] ${
                    active ? 'border-[#D4A843] scale-110 ring-1 ring-[#D4A843]' : 'border-white/25 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.primaryHex }}
                />
              );
            })}
          </div>
          <span className="text-xs text-[#9E9C96] truncate">{selectedColor.name}</span>
        </div>

        {/* Price + Actions */}
        <div className="mt-auto flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-base font-medium text-[#F4F3EF] tabular-nums">
              {formatCOP(product.price)}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectProduct(product, selectedColor)}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#F4F3EF] bg-white/[0.06] hover:bg-white/[0.12] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Detalle</span>
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product, selectedColor)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{product.status === 'preventa' ? 'Reservar' : 'Agregar'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
