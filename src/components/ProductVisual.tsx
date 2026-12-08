import React from 'react';
import { ColorOption, DesignTheme, ProductCategory } from '../types';

interface ProductVisualProps {
  category: ProductCategory;
  theme: DesignTheme;
  color: ColorOption;
  emblemText: string;
  emblemSubtext: string;
  realPhoto?: string;
  preferStudioVector?: boolean;
  imageFit?: 'cover' | 'contain';
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  category,
  theme,
  color,
  emblemText,
  emblemSubtext,
  realPhoto,
  preferStudioVector = false,
  imageFit = 'cover',
  className = '',
}) => {
  // Show real photography when available and not overridden by interactive colorway preview
  if (realPhoto && !preferStudioVector) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#101013] ${className}`}>
        <img
          src={realPhoto}
          alt={`${emblemText} ${emblemSubtext}`}
          referrerPolicy="no-referrer"
          className={`w-full h-full transition-transform duration-500 ${
            imageFit === 'contain'
              ? 'object-contain p-1'
              : 'object-cover group-hover:scale-[1.03]'
          }`}
        />
      </div>
    );
  }

  const isLightBody =
    color.primaryHex.toLowerCase() === '#eceae4' ||
    color.primaryHex.toLowerCase() === '#ffffff';
  const strokeMain = isLightBody ? '#C8C4BA' : 'rgba(255,255,255,0.16)';
  const panelShade = isLightBody ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)';
  const emblemInk =
    color.accentHex === '#141416'
      ? '#141416'
      : color.accentHex;
  const emblemOutline =
    color.accentHex === '#141416' ? 'rgba(255,255,255,0.22)' : color.accentHex;

  if (category === 'gorra') {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center bg-[#121216] overflow-hidden select-none ${className}`}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(212,168,67,0.12), transparent 68%)',
          }}
        />
        <svg
          viewBox="0 0 360 280"
          className="w-[88%] h-[88%] drop-shadow-[0_18px_24px_rgba(0,0,0,0.65)]"
          aria-label={`Vista previa gorra ${emblemText} en color ${color.name}`}
        >
          {/* Crown shadow */}
          <ellipse cx="180" cy="236" rx="115" ry="14" fill="rgba(0,0,0,0.55)" />

          {/* Top button */}
          <ellipse cx="180" cy="48" rx="10" ry="5" fill={emblemInk} stroke={strokeMain} strokeWidth="1" />

          {/* Main 6-panel snapback crown */}
          <path
            d="M78 168 C78 88, 122 50, 180 50 C238 50, 282 88, 282 168 Z"
            fill={color.primaryHex}
            stroke={strokeMain}
            strokeWidth="1.5"
          />

          {/* Side panel seams */}
          <path
            d="M180 50 C142 82, 128 122, 126 168"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.2"
          />
          <path
            d="M180 50 C218 82, 232 122, 234 168"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.2"
          />
          <path
            d="M78 168 Q180 154 282 168"
            fill="none"
            stroke={panelShade}
            strokeWidth="2"
          />

          {/* Eyelets */}
          <circle cx="114" cy="94" r="3" fill="none" stroke={emblemInk} strokeWidth="1.3" />
          <circle cx="246" cy="94" r="3" fill="none" stroke={emblemInk} strokeWidth="1.3" />

          {/* Flat snapback brim */}
          <path
            d="M76 168 C135 156, 225 156, 284 168 L302 204 C252 222, 108 222, 58 204 Z"
            fill={color.primaryHex}
            stroke={strokeMain}
            strokeWidth="1.5"
          />
          {/* Gold/Accent brim piping */}
          <path
            d="M58 204 C108 222, 252 222, 302 204"
            fill="none"
            stroke={emblemInk}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Brim stitching */}
          <path
            d="M76 196 C126 211, 234 211, 284 196"
            fill="none"
            stroke={panelShade}
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Front 3D Embroidery Emblem */}
          {theme === 'poker' ? (
            <g transform="translate(180, 108)">
              {/* Spade Silhouette */}
              <path
                d="M0 -34 C12 -20, 26 -8, 26 6 C26 16, 17 22, 9 20 C5 19, 3 16, 2 14 L6 27 L-6 27 L-2 14 C-3 16, -5 19, -9 20 C-17 22, -26 16, -26 6 C-26 -8, -12 -20, 0 -34 Z"
                fill={emblemInk}
                stroke={emblemOutline}
                strokeWidth="1.2"
              />
              {/* Inner Ace Card */}
              <rect
                x="-9"
                y="-15"
                width="18"
                height="24"
                rx="2"
                fill={color.primaryHex}
                stroke={emblemOutline}
                strokeWidth="1"
              />
              <text
                x="-6"
                y="-6"
                fill={emblemInk}
                fontSize="7"
                fontWeight="700"
                fontFamily="Barlow Condensed, sans-serif"
              >
                A
              </text>
              <path
                d="M0 -8 C3 -4, 5 -1, 5 2 C5 5, 2 6, 0 5 C-2 6, -5 5, -5 2 C-5 -1, -3 -4, 0 -8 Z"
                fill={emblemInk}
              />
            </g>
          ) : (
            <g transform="translate(180, 104)">
              {/* Architectural Medellín Crest */}
              <polygon
                points="0,-28 24,-10 18,18 -18,18 -24,-10"
                fill="none"
                stroke={emblemInk}
                strokeWidth="2.2"
              />
              <path
                d="M-14 8 L-4 -6 L3 3 L10 -8 L16 8"
                fill="none"
                stroke={emblemInk}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="0" cy="-16" r="2.5" fill={emblemInk} />
            </g>
          )}

          {/* Brand / Neighborhood Embroidered Text */}
          <text
            x="180"
            y="147"
            textAnchor="middle"
            fill={emblemInk}
            fontSize="16"
            fontWeight="700"
            letterSpacing="1.6"
            fontFamily="Barlow Condensed, sans-serif"
          >
            {emblemText}
          </text>
          <text
            x="180"
            y="157"
            textAnchor="middle"
            fill={emblemInk}
            fontSize="6.8"
            fontWeight="600"
            letterSpacing="1.4"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {emblemSubtext}
          </text>

          {/* Poker chip metallic pin on brim base */}
          {theme === 'poker' && (
            <g transform="translate(180, 174)">
              <circle cx="0" cy="0" r="8.5" fill={emblemInk} stroke={strokeMain} strokeWidth="1" />
              <circle cx="0" cy="0" r="5" fill="none" stroke={color.primaryHex} strokeWidth="1.2" strokeDasharray="2 2" />
              <circle cx="0" cy="0" r="2.5" fill={color.primaryHex} />
            </g>
          )}
        </svg>
      </div>
    );
  }

  if (category === 'buso') {
    return (
      <div className={`relative w-full h-full flex items-center justify-center bg-[#121216] overflow-hidden select-none ${className}`}>
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(212,168,67,0.12), transparent 68%)',
          }}
        />
        <svg
          viewBox="0 0 360 320"
          className="w-[86%] h-[86%] drop-shadow-[0_18px_24px_rgba(0,0,0,0.65)]"
          aria-label={`Vista previa buso ${emblemText} en color ${color.name}`}
        >
          {/* Hood */}
          <path
            d="M135 58 C135 28, 225 28, 225 58 L236 86 L124 86 Z"
            fill={color.primaryHex}
            stroke={strokeMain}
            strokeWidth="1.5"
          />
          <path
            d="M150 62 C164 46, 196 46, 210 62 C202 78, 158 78, 150 62 Z"
            fill={panelShade}
            stroke={strokeMain}
            strokeWidth="1.2"
          />

          {/* Sleeves & Body */}
          <path
            d="M124 82 L68 112 L42 222 L72 228 L96 146 L96 276 L264 276 L264 146 L288 228 L318 222 L292 112 L236 82 Z"
            fill={color.primaryHex}
            stroke={strokeMain}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Ribbed cuffs & waistband */}
          <rect x="42" y="218" width="30" height="12" rx="2" fill={panelShade} stroke={strokeMain} strokeWidth="1" transform="rotate(12 57 224)" />
          <rect x="288" y="218" width="30" height="12" rx="2" fill={panelShade} stroke={strokeMain} strokeWidth="1" transform="rotate(-12 303 224)" />
          <rect x="96" y="258" width="168" height="18" fill={panelShade} stroke={strokeMain} strokeWidth="1" />

          {/* Kangaroo pocket */}
          <path
            d="M124 198 L236 198 L244 246 L116 246 Z"
            fill={panelShade}
            stroke={strokeMain}
            strokeWidth="1.2"
          />

          {/* Chest Embroidery */}
          <g transform="translate(180, 140)">
            {theme === 'poker' ? (
              <path
                d="M0 -22 C8 -13, 16 -5, 16 4 C16 11, 11 15, 5 13 C3 12, 2 11, 1 9 L4 18 L-4 18 L-1 9 C-2 11, -3 12, -5 13 C-11 15, -16 11, -16 4 C-16 -5, -8 -13, 0 -22 Z"
                fill={emblemInk}
                stroke={emblemOutline}
                strokeWidth="1"
              />
            ) : (
              <polygon
                points="0,-20 18,-7 13,14 -13,14 -18,-7"
                fill="none"
                stroke={emblemInk}
                strokeWidth="2"
              />
            )}
            <text
              x="0"
              y="34"
              textAnchor="middle"
              fill={emblemInk}
              fontSize="15"
              fontWeight="700"
              letterSpacing="1.8"
              fontFamily="Barlow Condensed, sans-serif"
            >
              {emblemText}
            </text>
            <text
              x="0"
              y="44"
              textAnchor="middle"
              fill={emblemInk}
              fontSize="6.5"
              fontWeight="600"
              letterSpacing="1.4"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {emblemSubtext}
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // Camiseta Oversize
  return (
    <div className={`relative w-full h-full flex items-center justify-center bg-[#121216] overflow-hidden select-none ${className}`}>
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(212,168,67,0.12), transparent 68%)',
        }}
      />
      <svg
        viewBox="0 0 360 320"
        className="w-[86%] h-[86%] drop-shadow-[0_18px_24px_rgba(0,0,0,0.65)]"
        aria-label={`Vista previa camiseta ${emblemText} en color ${color.name}`}
      >
        {/* Oversize boxy t-shirt */}
        <path
          d="M142 54 C155 68, 205 68, 218 54 L268 72 L316 138 L276 162 L256 128 L256 274 L104 274 L104 128 L84 162 L44 138 L92 72 Z"
          fill={color.primaryHex}
          stroke={strokeMain}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Thick rib collar */}
        <path
          d="M142 54 C155 72, 205 72, 218 54 C206 46, 154 46, 142 54 Z"
          fill={panelShade}
          stroke={strokeMain}
          strokeWidth="1.5"
        />
        {/* Sleeve seam lines */}
        <line x1="104" y1="128" x2="108" y2="80" stroke={strokeMain} strokeWidth="1" />
        <line x1="256" y1="128" x2="252" y2="80" stroke={strokeMain} strokeWidth="1" />

        {/* Graphic Emblem */}
        <g transform="translate(180, 146)">
          {theme === 'poker' ? (
            <g>
              <path
                d="M0 -24 C9 -14, 18 -6, 18 4 C18 11, 12 16, 6 14 C3 13, 2 11, 1 9 L4 19 L-4 19 L-1 9 C-2 11, -3 13, -6 14 C-12 16, -18 11, -18 4 C-18 -6, -9 -14, 0 -24 Z"
                fill={emblemInk}
                stroke={emblemOutline}
                strokeWidth="1"
              />
              <rect
                x="-6"
                y="-11"
                width="12"
                height="16"
                rx="1.5"
                fill={color.primaryHex}
              />
            </g>
          ) : (
            <g>
              <circle cx="0" cy="-4" r="18" fill="none" stroke={emblemInk} strokeWidth="1.8" />
              <path
                d="M-11 2 L-3 -10 L3 -2 L9 -11 L13 2"
                fill="none"
                stroke={emblemInk}
                strokeWidth="1.8"
              />
            </g>
          )}
          <text
            x="0"
            y="36"
            textAnchor="middle"
            fill={emblemInk}
            fontSize="16"
            fontWeight="700"
            letterSpacing="1.8"
            fontFamily="Barlow Condensed, sans-serif"
          >
            {emblemText}
          </text>
          <text
            x="0"
            y="47"
            textAnchor="middle"
            fill={emblemInk}
            fontSize="7"
            fontWeight="600"
            letterSpacing="1.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {emblemSubtext}
          </text>
        </g>
      </svg>
    </div>
  );
};
