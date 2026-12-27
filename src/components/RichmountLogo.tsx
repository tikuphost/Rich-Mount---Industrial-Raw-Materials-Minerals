import React, { useState } from 'react';
import { LogoConfig } from '../types';

interface RichmountLogoProps {
  config?: LogoConfig;
  variant?: 'light' | 'dark';
  className?: string;
  customHeight?: number;
}

export const RichmountLogo: React.FC<RichmountLogoProps> = ({
  config,
  variant = 'light',
  className = '',
  customHeight
}) => {
  const [imageError, setImageError] = useState(false);

  const height = customHeight || config?.height || 46;
  const isDark = variant === 'dark';
  const brandName = config?.brandName || 'RICH-MOUNT';
  const brandSubline = config?.brandSubline || 'METALLIC & ALLIED EXPORTERS';
  const showText = config?.showText ?? true;
  const sourceType = config?.sourceType || 'preset';
  const presetId = config?.presetId || 'mountain';

  // Render Preset 1: Geometric Metallic Mountain & Ingot Facets (The Primary Richmount Logo)
  const renderMountainPreset = () => (
    <svg 
      height={height} 
      viewBox="0 0 54 54" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform group-hover:scale-105 duration-300 drop-shadow-xs"
    >
      <defs>
        <linearGradient id="rm-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="rm-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="rm-grad-3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isDark ? "#a7f3d0" : "#093c23"} />
          <stop offset="100%" stopColor={isDark ? "#34d399" : "#062917"} />
        </linearGradient>
        <linearGradient id="rm-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
      </defs>

      {/* Outer subtle shield / base glow */}
      <rect 
        x="2" 
        y="2" 
        width="50" 
        height="50" 
        rx="12" 
        fill={isDark ? "rgba(6, 78, 59, 0.45)" : "#f0fdf4"} 
        stroke={isDark ? "rgba(52, 211, 153, 0.35)" : "#bbf7d0"} 
        strokeWidth="1.5"
      />

      {/* Left Mountain Ridge - Mineral Peak */}
      <polygon 
        points="27,10 13,38 27,38" 
        fill="url(#rm-grad-1)" 
      />

      {/* Right Mountain Ridge - Metallurgical Peak */}
      <polygon 
        points="27,10 41,38 27,38" 
        fill="url(#rm-grad-2)" 
      />

      {/* Inner Central Ingot Crest (Rich Mineral Core) */}
      <polygon 
        points="27,10 21,38 33,38" 
        fill="url(#rm-grad-3)" 
        opacity="0.9"
      />

      {/* Front Foreground Diamond / Crystal Cut */}
      <polygon 
        points="27,24 35,38 27,44 19,38" 
        fill={isDark ? "#ecfdf5" : "#ffffff"} 
        opacity="0.95"
      />
      <polygon 
        points="27,27 32,38 27,42 22,38" 
        fill="url(#rm-gold)" 
      />

      {/* Base Foundation Bar (Export Stability) */}
      <rect 
        x="13" 
        y="41" 
        width="28" 
        height="3" 
        rx="1.5" 
        fill={isDark ? "#86efac" : "#093c23"} 
      />
    </svg>
  );

  // Render Preset 2: Industrial Hexagon & Mineral Shield
  const renderShieldPreset = () => (
    <svg 
      height={height} 
      viewBox="0 0 54 54" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform group-hover:scale-105 duration-300 drop-shadow-xs"
    >
      <defs>
        <linearGradient id="shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
      </defs>
      {/* Hexagonal Shield */}
      <polygon 
        points="27,4 47,15 47,39 27,50 7,39 7,15" 
        fill={isDark ? "#064e3b" : "#f0fdf4"}
        stroke={isDark ? "#34d399" : "#15803d"}
        strokeWidth="2"
      />
      {/* Inner Diamond / Crystal */}
      <polygon 
        points="27,14 39,27 27,40 15,27" 
        fill="url(#shield-grad)" 
      />
      {/* Stylized M & R crossing facets */}
      <path 
        d="M20 27L27 18L34 27M27 18V36M18 36H36" 
        stroke={isDark ? "#a7f3d0" : "#ffffff"} 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );

  // Render Preset 3: Modern RM Monogram
  const renderMonogramPreset = () => (
    <svg 
      height={height} 
      viewBox="0 0 54 54" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform group-hover:scale-105 duration-300 drop-shadow-xs"
    >
      <rect 
        x="3" 
        y="3" 
        width="48" 
        height="48" 
        rx="10" 
        fill={isDark ? "#093c23" : "#093c23"} 
        stroke={isDark ? "#4ade80" : "#84cc16"} 
        strokeWidth="2" 
      />
      <text 
        x="13" 
        y="36" 
        fontFamily="system-ui, -apple-system, sans-serif" 
        fontWeight="900" 
        fontSize="24" 
        fill="#ffffff"
        letterSpacing="-1"
      >
        R
      </text>
      <text 
        x="28" 
        y="36" 
        fontFamily="system-ui, -apple-system, sans-serif" 
        fontWeight="900" 
        fontSize="24" 
        fill="#84cc16"
        letterSpacing="-1"
      >
        M
      </text>
      <circle cx="43" cy="15" r="3" fill="#4ade80" />
    </svg>
  );

  // Determine Emblem / Graphic to render
  const renderGraphic = () => {
    // If raw SVG was provided
    if (sourceType === 'svg' && config?.svgCode) {
      return (
        <div 
          className="flex items-center justify-center overflow-hidden shrink-0"
          style={{ height: `${height}px`, maxHeight: `${height}px` }}
          dangerouslySetInnerHTML={{ __html: config.svgCode }}
        />
      );
    }

    // If an uploaded image or image URL is used
    if ((sourceType === 'upload' || sourceType === 'url') && !imageError) {
      const activeImg = (isDark && config?.darkImageUrl) ? config.darkImageUrl : config?.imageUrl;
      if (activeImg) {
        return (
          <img 
            src={activeImg} 
            alt={brandName}
            onError={() => setImageError(true)}
            className="shrink-0 object-contain transition-transform group-hover:scale-105 duration-200"
            style={{ 
              height: `${height}px`, 
              maxHeight: `${height}px`,
              maxWidth: showText ? '140px' : '220px'
            }}
          />
        );
      }
    }

    // Default to presets
    if (presetId === 'shield') return renderShieldPreset();
    if (presetId === 'monogram') return renderMonogramPreset();
    return renderMountainPreset();
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {renderGraphic()}

      {showText && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5">
            <span 
              className={`font-black tracking-tight leading-tight transition-colors ${
                isDark 
                  ? 'text-white group-hover:text-lime-300' 
                  : 'text-[#093c23] group-hover:text-emerald-800'
              }`}
              style={{ fontSize: `${Math.max(16, Math.round(height * 0.42))}px` }}
            >
              {brandName}
            </span>
            <span 
              className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded tracking-wider ${
                isDark 
                  ? 'bg-emerald-900/90 text-lime-400 border border-emerald-700/60' 
                  : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              }`}
            >
              EXIM
            </span>
          </div>

          <span 
            className={`font-bold tracking-widest uppercase transition-colors ${
              isDark 
                ? 'text-emerald-300 group-hover:text-emerald-200' 
                : 'text-emerald-700 group-hover:text-emerald-900'
            }`}
            style={{ fontSize: `${Math.max(8, Math.round(height * 0.19))}px`, letterSpacing: '0.12em' }}
          >
            {brandSubline}
          </span>
        </div>
      )}
    </div>
  );
};
