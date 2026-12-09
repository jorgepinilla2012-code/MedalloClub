import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PHOTO_POKER_HERO, PRODUCTS } from '../data/catalog';
import { Product } from '../types';

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onExplorePoker: () => void;
  onExploreBarrios: () => void;
  onSelectProduct: (product: Product) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCatalog,
  onExplorePoker,
  onExploreBarrios,
  onSelectProduct,
}) => {
  const pokerStyles = PRODUCTS.filter(
    (p) => p.category === 'gorra' && p.theme === 'poker'
  );
  const barrioCaps = PRODUCTS.filter(
    (p) => p.category === 'gorra' && p.theme === 'barrios'
  );

  return (
    <section id="inicio">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
            <p className="text-xs font-medium tracking-wider uppercase text-[#D4A843] mb-4">
              Medellín, Colombia · Colección 2026
            </p>
            <h1 className="font-display text-[clamp(2.5rem,4.5vw,3.9rem)] font-bold leading-[1.03] tracking-tight text-[#F4F3EF] mb-5">
              Gorras, busos y camisetas con carácter propio.
            </h1>
            <p className="text-base leading-relaxed text-[#B4B0A8] max-w-xl mb-8">
              Presentamos nuestras dos líneas de gorras <strong className="text-[#F4F3EF] font-semibold">Poker Medellín</strong> (High Roller Club y Trucker Mesh) junto con la nueva serie territorial <strong className="text-[#F4F3EF] font-semibold">Barrios de Medellín</strong>. Pago seguro por consignación y envíos a todo el país.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F3EF]"
              >
                <span>Entrar al catálogo</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreBarrios}
                className="text-sm font-medium text-[#F4F3EF] hover:text-[#D4A843] underline underline-offset-4 decoration-white/25 hover:decoration-[#D4A843] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explorar Barrios de Medellín
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] lg:min-h-[440px] rounded-xl overflow-hidden bg-[#141418] border border-white/[0.08]">
              <img
                src={PHOTO_POKER_HERO}
                alt="Colección Medallo Club: gorra blanca Poker Medellín, gorra Barrios El Poblado, buso Barrios Comuna 13 y camiseta Poker Medellín"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof / Service Strip below hero split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10 pt-8 border-t border-white/[0.08]">
          <div>
            <p className="text-xs text-[#9E9C96] mb-1">Confección</p>
            <p className="text-sm font-semibold text-[#F4F3EF]">Bordado 3D de alta definición</p>
          </div>
          <div>
            <p className="text-xs text-[#9E9C96] mb-1">Prendas disponibles</p>
            <p className="text-sm font-semibold text-[#F4F3EF]">Gorras, busos 420g y camisetas</p>
          </div>
          <div>
            <p className="text-xs text-[#9E9C96] mb-1">Pago verificado</p>
            <p className="text-sm font-semibold text-[#F4F3EF]">Consignación Bancolombia y Nequi</p>
          </div>
          <div>
            <p className="text-xs text-[#9E9C96] mb-1">Cobertura</p>
            <p className="text-sm font-semibold text-[#F4F3EF]">Envíos a toda Colombia</p>
          </div>
        </div>

        {/* Sample Showcase of Both Themes: Poker Medellín & Barrios de Medellín */}
        <div className="mt-14 pt-10 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#D4A843] mb-2">
                Muestra de temáticas
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F3EF]">
                Poker Medellín y Barrios de Medellín
              </h2>
            </div>
            <button
              type="button"
              onClick={onExploreCatalog}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4A843] hover:text-[#E5BC5E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Theme 1: Poker Medellín (2 estilos separados) */}
            <div className="flex flex-col bg-[#141418] border border-white/[0.08] rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <p className="text-xs text-[#D4A843] font-medium mb-1">
                    Temática 01 · 2 estilos disponibles
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#F4F3EF]">
                    Poker Medellín
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onExplorePoker}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Ver Poker</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm text-[#A3A098] mb-5 leading-relaxed">
                Elige entre dos hormas independientes: la edición cerrada <strong className="text-[#F4F3EF] font-medium">High Roller Club</strong> (6 colores) o la línea ventilada <strong className="text-[#F4F3EF] font-medium">Trucker Mesh</strong> (5 colores), además de busos y camisetas.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-auto">
                {pokerStyles.map((styleProduct) => (
                  <button
                    key={styleProduct.id}
                    type="button"
                    onClick={() => onSelectProduct(styleProduct)}
                    className="group text-left rounded-lg overflow-hidden bg-[#0E0E11] border border-white/[0.08] hover:border-[#D4A843]/50 transition-colors cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#101013]">
                      <img
                        src={styleProduct.realPhoto}
                        alt={styleProduct.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-semibold text-[#F4F3EF] truncate">
                        {styleProduct.shortTitle}
                      </p>
                      <p className="text-[11px] text-[#9E9C96] mt-0.5">
                        {styleProduct.colors.length} colores
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Theme 2: Barrios de Medellín (6 barrios) */}
            <div className="flex flex-col bg-[#141418] border border-white/[0.08] rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <p className="text-xs text-[#D4A843] font-medium mb-1">
                    Temática 02 · 6 barrios emblemáticos
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#F4F3EF]">
                    Barrios de Medellín
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onExploreBarrios}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Ver Barrios</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm text-[#A3A098] mb-5 leading-relaxed">
                Cada sector con bordado arquitectónico o cultural propio en 4 combinaciones de color: El Poblado, Laureles, Comuna 13, Castilla, Manrique y Aranjuez.
              </p>

              <div className="grid grid-cols-3 gap-3 mt-auto">
                {barrioCaps.map((barrioProduct) => (
                  <button
                    key={barrioProduct.id}
                    type="button"
                    onClick={() => onSelectProduct(barrioProduct)}
                    className="group text-left rounded-lg overflow-hidden bg-[#0E0E11] border border-white/[0.08] hover:border-[#D4A843]/50 transition-colors cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#101013]">
                      <img
                        src={barrioProduct.realPhoto}
                        alt={barrioProduct.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="px-2.5 py-2">
                      <p className="text-[11px] font-semibold text-[#F4F3EF] truncate">
                        {barrioProduct.shortTitle.replace('Gorra ', '')}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
