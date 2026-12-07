import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PHOTO_BARRIOS_LINEUP, PHOTO_POKER_LINEUP } from '../data/catalog';
import { DesignTheme } from '../types';

interface ThemesShowcaseProps {
  onSelectTheme: (theme: DesignTheme) => void;
}

export const ThemesShowcase: React.FC<ThemesShowcaseProps> = ({ onSelectTheme }) => {
  return (
    <section id="disenos" className="bg-[#0B0B0D]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-white/[0.08]">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#D4A843] mb-2">
              Líneas creativas
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EF]">
              Explora por diseño y temática
            </h1>
          </div>
          <p className="text-sm text-[#9E9C96] max-w-md">
            Cada colección comparte nuestra base de confección en gorras snapback con bordado 3D, ribete dorado, pin metálico, busos 420g y camisetas 240g.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Poker Medellín Real Lineup */}
          <div className="flex flex-col bg-[#141418] border border-white/[0.08] rounded-xl overflow-hidden">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#101013]">
              <img
                src={PHOTO_POKER_LINEUP}
                alt="Carta completa de 6 colores de la gorra Poker Medellín"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between gap-4">
              <div>
                <p className="text-xs text-[#D4A843] font-medium mb-1">
                  Colección Activa · 6 Combinaciones
                </p>
                <h3 className="font-display text-2xl font-bold text-[#F4F3EF] mb-2">
                  Poker Medellín — Piensa. Juega. Gana.
                </h3>
                <p className="text-sm text-[#B4B0A8] leading-relaxed">
                  Negro/Dorado, Azul Marino/Dorado, Vinotinto/Dorado, Gris/Negro, Blanco/Dorado y Verde/Dorado. Bordado 3D frontal y lateral, pin metálico de ficha y ribete en visera.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onSelectTheme('poker')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4A843] hover:text-[#E5BC5E] transition-colors cursor-pointer"
                >
                  <span>Filtrar catálogo Poker Medellín</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Barrios de Medellín Real Lineup */}
          <div className="flex flex-col bg-[#141418] border border-white/[0.08] rounded-xl overflow-hidden">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#101013]">
              <img
                src={PHOTO_BARRIOS_LINEUP}
                alt="Carta de gorras Barrios de Medellín: El Poblado, Laureles, Comuna 13, Envigado, Belén y Aranjuez"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between gap-4">
              <div>
                <p className="text-xs text-[#D4A843] font-medium mb-1">
                  Lanzamiento Territorial · Preventa Abierta
                </p>
                <h3 className="font-display text-2xl font-bold text-[#F4F3EF] mb-2">
                  Barrios de Medellín — Orgullo e Identidad
                </h3>
                <p className="text-sm text-[#B4B0A8] leading-relaxed">
                  Ediciones dedicadas a El Poblado, Laureles, Comuna 13, Envigado, Belén y Aranjuez sobre la misma horma premium con bordado 3D dorado, pin metálico y ribete en visera.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onSelectTheme('barrios')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4A843] hover:text-[#E5BC5E] transition-colors cursor-pointer"
                >
                  <span>Filtrar catálogo Barrios de Medellín</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
