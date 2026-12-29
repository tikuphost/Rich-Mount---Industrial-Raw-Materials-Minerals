import React, { useState, useEffect } from 'react';
import { LogoConfig } from '../types';
import { resolveAssetSrc } from './SafeImage';

export const OFFICIAL_LOGO_URL = '/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png';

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
  const height = customHeight || config?.height || 48;
  const isDark = variant === 'dark';
  const brandName = config?.brandName || 'RICH-MOUNT';
  const brandSubline = config?.brandSubline || 'METALLIC & ALLIED EXPORTERS';
  const showText = config?.showText ?? true;
  const sourceType = config?.sourceType || 'upload';
  const presetId = config?.presetId || 'mountain';

  const rawActiveImg =
    (isDark && config?.darkImageUrl) || config?.imageUrl || OFFICIAL_LOGO_URL;
  const resolvedImg = resolveAssetSrc(rawActiveImg);

  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [resolvedImg]);

  // Render Preset 1: Geometric Metallic Mountain & Ingot Facets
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
          <stop offset="0%" stopColor="#955D3F" />
          <stop offset="100%" stopColor="#5D3D30" />
        </linearGradient>
        <linearGradient id="rm-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C18A3D" />
          <stop offset="100%" stopColor="#665D2B" />
        </linearGradient>
        <linearGradient id="rm-grad-3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isDark ? "#E0B46A" : "#314832"} />
          <stop offset="100%" stopColor={isDark ? "#C18A3D" : "#3A2B25"} />
        </linearGradient>
        <linearGradient id="rm-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0B46A" />
          <stop offset="100%" stopColor="#C18A3D" />
        </linearGradient>
      </defs>

      <rect 
        x="2" 
        y="2" 
        width="50" 
        height="50" 
        rx="12" 
        fill={isDark ? "rgba(93, 61, 48, 0.5)" : "#F3EDE4"} 
        stroke={isDark ? "rgba(193, 138, 61, 0.55)" : "#DFD2C0"} 
        strokeWidth="1.5"
      />
      <polygon points="27,10 13,38 27,38" fill="url(#rm-grad-1)" />
      <polygon points="27,10 41,38 27,38" fill="url(#rm-grad-2)" />
      <polygon points="27,10 21,38 33,38" fill="url(#rm-grad-3)" opacity="0.92" />
      <polygon points="27,24 35,38 27,44 19,38" fill={isDark ? "#FAF8F5" : "#ffffff"} opacity="0.95" />
      <polygon points="27,27 32,38 27,42 22,38" fill="url(#rm-gold)" />
      <rect x="13" y="41" width="28" height="3" rx="1.5" fill={isDark ? "#C18A3D" : "#314832"} />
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
          <stop offset="0%" stopColor="#955D3F" />
          <stop offset="100%" stopColor="#314832" />
        </linearGradient>
      </defs>
      <polygon 
        points="27,4 47,15 47,39 27,50 7,39 7,15" 
        fill={isDark ? "#5D3D30" : "#F3EDE4"}
        stroke={isDark ? "#C18A3D" : "#314832"}
        strokeWidth="2"
      />
      <polygon points="27,14 39,27 27,40 15,27" fill="url(#shield-grad)" />
      <path 
        d="M20 27L27 18L34 27M27 18V36M18 36H36" 
        stroke={isDark ? "#E0B46A" : "#ffffff"} 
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
        fill={isDark ? "#314832" : "#3A2B25"} 
        stroke={isDark ? "#C18A3D" : "#955D3F"} 
        strokeWidth="2"
      />
      <text x="13" y="36" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="24" fill="#ffffff" letterSpacing="-1">R</text>
      <text x="28" y="36" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="24" fill="#C18A3D" letterSpacing="-1">M</text>
      <circle cx="43" cy="15" r="3" fill="#955D3F" />
    </svg>
  );

  // Determine Emblem / Graphic to render
  const renderGraphic = () => {
    if (sourceType === 'svg' && config?.svgCode) {
      return (
        <div 
          className="flex items-center justify-center overflow-hidden shrink-0"
          style={{ height: `${height}px`, maxHeight: `${height}px` }}
          dangerouslySetInnerHTML={{ __html: config.svgCode }}
        />
      );
    }

    if ((sourceType === 'upload' || sourceType === 'url') && !imageError && resolvedImg) {
      return (
        <img 
          src={resolvedImg} 
          alt={brandName}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`shrink-0 object-contain transition-transform group-hover:scale-105 duration-200 ${
            isDark
              ? 'drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]'
              : 'drop-shadow-[0_1px_2px_rgba(58,43,37,0.22)]'
          }`}
          style={{ 
            height: `${height}px`, 
            maxHeight: `${height}px`,
            maxWidth: showText ? '140px' : '220px'
          }}
        />
      );
    }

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
                  ? 'text-white group-hover:text-[#E0B46A]' 
                  : 'text-[#3A2B25] group-hover:text-[#5D3D30]'
              }`}
              style={{ fontSize: `${Math.max(16, Math.round(height * 0.42))}px` }}
            >
              {brandName}
            </span>
            <span 
              className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded tracking-wider ${
                isDark 
                  ? 'bg-[#5D3D30] text-[#E0B46A] border border-[#955D3F]/60' 
                  : 'bg-[#F3EDE4] text-[#5D3D30] border border-[#DFD2C0]'
              }`}
            >
              EXIM
            </span>
          </div>

          <span 
            className={`font-bold tracking-widest uppercase transition-colors ${
              isDark 
                ? 'text-[#E0B46A]/90 group-hover:text-white' 
                : 'text-[#665D2B] group-hover:text-[#314832]'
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
