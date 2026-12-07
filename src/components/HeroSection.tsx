import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { PHOTO_POKER_HERO } from '../data/catalog';

interface HeroSectionProps {
  onExplorePoker: () => void;
  onExploreBarrios: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplorePoker,
  onExploreBarrios,
}) => {
  return (
    <section id="inicio" className="border-b border-white/[0.08]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-12 lg:pt-12 lg:pb-14">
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
              Iniciamos con nuestra edición de lujo <strong className="text-[#F4F3EF] font-semibold">Poker Medellín</strong> en bordado 3D de alta definición y abrimos reservas para los primeros diseños de <strong className="text-[#F4F3EF] font-semibold">Barrios de Medellín</strong>. Pago seguro por consignación y envíos a todo el país.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onExplorePoker}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F3EF]"
              >
                <span>Ver últimos lanzamientos</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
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
                alt="Gorra Snapback Poker Medellín bordado 3D dorado con pin metálico"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
                <p className="text-xs text-[#D4A843] font-medium">
                  Edición Insignia · Negro / Dorado
                </p>
                <p className="text-sm text-[#F4F3EF] font-medium mt-0.5">
                  Bordado 3D frontal y lateral · Pin metálico · Broche snapback
                </p>
              </div>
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
      </div>
    </section>
  );
};
