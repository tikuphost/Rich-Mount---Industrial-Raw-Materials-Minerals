import React, { useState } from 'react';
import {
  Ship,
  Anchor,
  Container,
  ArrowRight,
  ShieldCheck,
  Globe2,
  Compass,
  Clock,
  CheckCircle2,
  FileCheck2,
  Package,
  MapPin
} from 'lucide-react';
import { SiteSectionsConfig } from '../types';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';
import { SafeImage, resolveAssetSrc } from './SafeImage';

interface ExportMatrixProps {
  onOpenRFQ: () => void;
  sectionData?: SiteSectionsConfig['globalTrade'];
}

interface TradeCorridor {
  id: string;
  region: string;
  ports: string;
  originPorts: string;
  transitDays: string;
  commodities: string;
  vesselModes: string;
  incoterms: string;
  // Coordinates aligned to 1000x562 realistic 16:9 equirectangular maritime world map
  destX: number;
  destY: number;
  routePath: string;
  labelDx?: number;
  labelDy?: number;
}

const ORIGIN_HUB = {
  x: 706,
  y: 266,
  label: 'India Gateway Ports',
  ports: 'Mangalore · Cochin · Chennai · Haldia · Mundra'
};

const TRADE_CORRIDORS: TradeCorridor[] = [
  {
    id: 'east-asia',
    region: 'East Asia',
    ports: 'Qingdao, Shanghai, Busan',
    originPorts: 'Haldia, Paradip, Mangalore',
    transitDays: '14–18 Days',
    commodities: 'Iron Ore Lumps & Fines, Manganese Ore, Chromite Concentrates',
    vesselModes: 'Supramax (50,000+ MT) & 20ft FCL',
    incoterms: 'FOB · CFR · CIF',
    destX: 830,
    destY: 204,
    routePath: 'M 706 266 C 742 332, 822 318, 830 204',
    labelDy: -16
  },
  {
    id: 'middle-east',
    region: 'Middle East & GCC',
    ports: 'Jebel Ali, Sohar, Dammam',
    originPorts: 'Mundra, Mangalore, Cochin',
    transitDays: '5–7 Days',
    commodities: 'High-Purity Quartz, Calcitic Limestone, Natural & FGD Gypsum',
    vesselModes: 'Handysize Bulk & 20ft Heavy-Duty FCL',
    incoterms: 'FOB · CFR · CIF',
    destX: 636,
    destY: 238,
    routePath: 'M 706 266 Q 668 262 636 238',
    labelDx: -8,
    labelDy: -16
  },
  {
    id: 'south-asia',
    region: 'South Asia',
    ports: 'Chittagong, Colombo, Mongla',
    originPorts: 'Haldia, Chennai, Tuticorin',
    transitDays: '4–6 Days',
    commodities: 'Steel Mill Scale (68–72% Fe), Limestone Flux, Biomass Briquettes',
    vesselModes: 'Coastal Bulk Carrier & 20ft FCL',
    incoterms: 'CFR · CIF · FOB',
    destX: 746,
    destY: 248,
    routePath: 'M 706 266 Q 730 294 746 248',
    labelDx: 10,
    labelDy: -15
  },
  {
    id: 'southeast-asia',
    region: 'Southeast Asia',
    ports: 'Singapore, Port Klang, Haiphong',
    originPorts: 'Chennai, Cochin, Visakhapatnam',
    transitDays: '6–9 Days',
    commodities: 'Industrial Silica Sand, Ferroalloy Ores, Metal Scrap, Spices',
    vesselModes: '20ft FCL Containerized & Breakbulk',
    incoterms: 'FOB · CIF · CFR',
    destX: 782,
    destY: 312,
    routePath: 'M 706 266 Q 746 312 782 312',
    labelDx: 8,
    labelDy: 24
  },
  {
    id: 'europe',
    region: 'Europe & Mediterranean',
    ports: 'Rotterdam, Antwerp, Genoa',
    originPorts: 'Mundra, Cochin, Nhava Sheva',
    transitDays: '21–26 Days',
    commodities: 'Solar-Grade Quartz, Low-Iron Silica, Chrome Ore, Malabar Spices',
    vesselModes: '20ft Lined FCL & 1.25 MT Jumbo FIBC',
    incoterms: 'CIF · CFR · FOB',
    destX: 502,
    destY: 148,
    routePath: 'M 706 266 C 618 286, 566 200, 502 148',
    labelDy: -16
  },
  {
    id: 'africa',
    region: 'East & Southern Africa',
    ports: 'Mombasa, Dar es Salaam, Durban',
    originPorts: 'Mundra, Mangalore, Cochin',
    transitDays: '10–15 Days',
    commodities: 'Gypsum, Limestone Flux, Mill Scale, Industrial Minerals',
    vesselModes: 'Handysize Bulk & Containerized FCL',
    incoterms: 'CIF · CFR',
    destX: 594,
    destY: 344,
    routePath: 'M 706 266 Q 654 328 594 344',
    labelDx: -10,
    labelDy: 24
  }
];

const INCOTERMS_COMPARISON = [
  {
    code: 'FOB',
    name: 'Free On Board',
    summary: 'Rich-Mount handles mine haulage, lab assay, Indian customs, and vessel loading.',
    sellerSteps: 3
  },
  {
    code: 'CFR',
    name: 'Cost & Freight',
    summary: 'Includes ocean charter freight paid to your named destination port.',
    sellerSteps: 4
  },
  {
    code: 'CIF',
    name: 'Cost, Insurance & Freight',
    summary: 'End-to-end freight plus Institute Cargo Clauses (A) marine insurance at 110% value.',
    sellerSteps: 5
  }
];

const INCOTERM_STAGES = [
  'Mine Haulage',
  'Export Customs',
  'Vessel Loading & Survey',
  'Ocean Freight',
  'Marine Insurance (110%)'
];

const EXECUTION_PIPELINE = [
  {
    step: '01',
    title: 'Mine-Mouth Consolidation',
    desc: 'Direct sourcing from Karnataka, Odisha, Rajasthan & Davanagere processing hubs.',
    icon: <MapPin className="w-4 h-4" />
  },
  {
    step: '02',
    title: 'ISO 3082 Assay & Inspection',
    desc: 'Independent XRF testing, moisture verification & SGS / Intertek / BV survey.',
    icon: <ShieldCheck className="w-4 h-4" />
  },
  {
    step: '03',
    title: 'Gateway Port Loading',
    desc: 'High-speed bulk conveyor loading or 27.5 MT heavy-duty 20ft FCL stuffing.',
    icon: <Package className="w-4 h-4" />
  },
  {
    step: '04',
    title: 'Ocean Transit & Clean B/L',
    desc: 'Negotiable Bill of Lading, COA, CoO & live maritime laycan tracking worldwide.',
    icon: <FileCheck2 className="w-4 h-4" />
  }
];

export const ExportMatrixSection: React.FC<ExportMatrixProps> = ({ onOpenRFQ, sectionData }) => {
  const [activeCorridorId, setActiveCorridorId] = useState<string>('east-asia');
  const cfg = sectionData || INITIAL_SITE_SECTIONS.globalTrade;
  const exportRows =
    cfg.exportMatrix && cfg.exportMatrix.length > 0
      ? cfg.exportMatrix
      : INITIAL_SITE_SECTIONS.globalTrade.exportMatrix;

  const activeCorridor =
    TRADE_CORRIDORS.find((c) => c.id === activeCorridorId) || TRADE_CORRIDORS[0];
  const worldMapSrc = resolveAssetSrc('/assets/images/world-maritime-trade-map.jpg');

  return (
    <section id="global-trade" className="py-16 sm:py-24 bg-[#F3EDE4] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#955D3F] mb-2 flex items-center gap-2">
              <Anchor className="w-4 h-4 text-[#C18A3D]" />
              <span>{cfg.eyebrow}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A2B25] tracking-tight leading-tight">
              {cfg.heading}
            </h2>
            <p className="text-[#5D3D30]/85 text-sm sm:text-base mt-2 leading-relaxed">
              {cfg.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs sm:text-sm border-t lg:border-t-0 pt-4 lg:pt-0 border-[#DFD2C0]">
            <div>
              <span className="block text-2xl font-extrabold font-mono tabular-nums text-[#314832]">
                {cfg.gatewayPortsCount}
              </span>
              <span className="text-[#5D3D30]/75 text-xs">Indian Gateway Ports</span>
            </div>
            <div className="w-px h-9 bg-[#DFD2C0]" aria-hidden="true" />
            <div>
              <span className="block text-2xl font-extrabold font-mono tabular-nums text-[#5D3D30]">
                {cfg.buyerCountriesCount}
              </span>
              <span className="text-[#5D3D30]/75 text-xs">Buyer Countries</span>
            </div>
            <div className="w-px h-9 bg-[#DFD2C0]" aria-hidden="true" />
            <div>
              <span className="block text-2xl font-extrabold font-mono tabular-nums text-[#955D3F]">
                {cfg.maxParcelCapacity}
              </span>
              <span className="text-[#5D3D30]/75 text-xs">Max Single Parcel</span>
            </div>
          </div>
        </div>

        {/* Interactive Realistic World Maritime Trade Corridor Map */}
        <div className="bg-[#2C211C] text-white rounded-3xl border border-[#5D3D30] shadow-xl overflow-hidden">
          {/* Map Top Bar with Interactive Corridor Tabs */}
          <div className="px-5 py-4 sm:px-7 border-b border-white/10 flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-[#241914]">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-[#C18A3D] shrink-0" />
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                  Active Maritime Export Corridors
                </h3>
                <p className="text-[11px] text-[#E6DDD1]/75">
                  Select a destination region or port pin to inspect transit time, vessel mode, and commodities
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 xl:pb-0 no-scrollbar">
              {TRADE_CORRIDORS.map((corridor) => {
                const isSelected = corridor.id === activeCorridorId;
                return (
                  <button
                    key={corridor.id}
                    type="button"
                    onClick={() => setActiveCorridorId(corridor.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#C18A3D] text-[#241914] shadow-xs'
                        : 'bg-white/8 text-[#F3EDE4] hover:bg-[#5D3D30]'
                    }`}
                  >
                    {corridor.region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Map Canvas + Corridor Intelligence Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Realistic Physical Relief World Map with Interactive Maritime Overlay */}
            <div className="lg:col-span-8 relative p-3 sm:p-5 bg-[#241914] flex flex-col justify-between">
              <div className="relative w-full aspect-16/9 rounded-2xl overflow-hidden border border-[#5D3D30]/70 bg-[#2C211C]">
                <img
                  src={worldMapSrc}
                  alt="Realistic physical relief world map showing continents and oceans for Rich-Mount maritime export routes"
                  className="absolute inset-0 w-full h-full object-cover select-none"
                  loading="lazy"
                  decoding="async"
                />

                {/* Subtle edge vignette so port pins and gold sea-lanes stand out crisply */}
                <div
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_45%,_rgba(28,20,16,0.48)_100%)] pointer-events-none"
                  aria-hidden="true"
                />

                {/* Interactive Maritime Route & Port Pin Overlay */}
                <svg
                  viewBox="0 0 1000 562"
                  className="absolute inset-0 w-full h-full select-none"
                  role="img"
                  aria-label="Global maritime trade routes radiating from Indian export ports to East Asia, Middle East, South Asia, Southeast Asia, Europe, and Africa"
                >
                  <defs>
                    <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <filter id="labelShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#1A120E" floodOpacity="0.95" />
                    </filter>
                  </defs>

                  {/* Inactive Sea-Lane Corridors */}
                  {TRADE_CORRIDORS.filter((c) => c.id !== activeCorridorId).map((corridor) => (
                    <path
                      key={`arc-inactive-${corridor.id}`}
                      d={corridor.routePath}
                      fill="none"
                      stroke="#E0B46A"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                      strokeDasharray="5 6"
                    />
                  ))}

                  {/* Active Highlighted Animated Sea-Lane Corridor */}
                  <path
                    d={activeCorridor.routePath}
                    fill="none"
                    stroke="#E0B46A"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    filter="url(#glowSoft)"
                    className="animate-route-flow"
                  />

                  {/* Origin Hub Marker (India Ports) */}
                  <g transform={`translate(${ORIGIN_HUB.x}, ${ORIGIN_HUB.y})`}>
                    <circle r="15" fill="#C18A3D" fillOpacity="0.28" stroke="#E0B46A" strokeWidth="1.5" />
                    <circle r="6" fill="#E0B46A" stroke="#241914" strokeWidth="1.5" />
                    <rect
                      x="-44"
                      y="13"
                      width="88"
                      height="19"
                      rx="4"
                      fill="#241914"
                      fillOpacity="0.88"
                      stroke="#C18A3D"
                      strokeOpacity="0.7"
                      strokeWidth="0.9"
                    />
                    <text
                      x="0"
                      y="26"
                      textAnchor="middle"
                      className="fill-[#E0B46A] text-[10.5px] font-extrabold tracking-wide"
                    >
                      INDIA PORTS
                    </text>
                  </g>

                  {/* Interactive Destination Port Nodes */}
                  {TRADE_CORRIDORS.map((corridor) => {
                    const isSelected = corridor.id === activeCorridorId;
                    const dx = corridor.labelDx ?? 0;
                    const dy = corridor.labelDy ?? -16;
                    return (
                      <g
                        key={`node-${corridor.id}`}
                        transform={`translate(${corridor.destX}, ${corridor.destY})`}
                        onClick={() => setActiveCorridorId(corridor.id)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${corridor.region} maritime trade route`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveCorridorId(corridor.id);
                          }
                        }}
                      >
                        <circle
                          r={isSelected ? 16 : 11}
                          fill={isSelected ? '#C18A3D' : '#955D3F'}
                          fillOpacity={isSelected ? 0.34 : 0.24}
                        />
                        <circle
                          r={isSelected ? 6.5 : 4.5}
                          fill={isSelected ? '#E0B46A' : '#FAF8F5'}
                          stroke="#241914"
                          strokeWidth="1.8"
                        />
                        <text
                          x={dx}
                          y={dy}
                          textAnchor="middle"
                          filter="url(#labelShadow)"
                          className={`text-[11.5px] font-extrabold transition-all ${
                            isSelected ? 'fill-[#E0B46A]' : 'fill-white/90'
                          }`}
                        >
                          {corridor.region}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Map Legend Footer */}
              <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#E6DDD1]/80 px-1">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C18A3D]" />
                    Origin: {ORIGIN_HUB.ports}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-4 h-0.5 bg-[#E0B46A]" />
                    Active Sea Corridor
                  </span>
                </div>
                <span className="font-mono tabular-nums text-[#E0B46A]">
                  Incoterms® 2020 Compliant
                </span>
              </div>
            </div>

            {/* Right Selected Corridor Dispatch Dossier */}
            <div className="lg:col-span-4 bg-[#314832] p-6 sm:p-7 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between space-y-6">
              <div key={activeCorridor.id} className="space-y-5 animate-fadeIn">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#E0B46A] font-semibold">
                    <span>Selected Export Lane</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-white">
                      <Clock className="w-3.5 h-3.5 text-[#C18A3D]" />
                      {activeCorridor.transitDays}
                    </span>
                  </div>
                  <h4 className="text-2xl font-extrabold text-white mt-1">
                    {activeCorridor.region}
                  </h4>
                  <p className="text-xs text-[#E6DDD1]/85 mt-1">
                    Key Ports: <strong className="text-white">{activeCorridor.ports}</strong>
                  </p>
                </div>

                <div className="space-y-3.5 text-xs border-y border-white/15 py-4">
                  <div>
                    <span className="text-[#E0B46A]/85 block font-semibold mb-0.5">
                      Loading Ports (India)
                    </span>
                    <span className="text-white font-medium">{activeCorridor.originPorts}</span>
                  </div>

                  <div>
                    <span className="text-[#E0B46A]/85 block font-semibold mb-0.5">
                      Primary Exported Materials
                    </span>
                    <span className="text-white font-medium leading-relaxed block">
                      {activeCorridor.commodities}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-[#E0B46A]/85 block font-semibold mb-0.5">
                        Vessel / Mode
                      </span>
                      <span className="text-white font-medium">{activeCorridor.vesselModes}</span>
                    </div>
                    <div>
                      <span className="text-[#E0B46A]/85 block font-semibold mb-0.5">
                        Trade Terms
                      </span>
                      <span className="text-[#E0B46A] font-mono font-bold">
                        {activeCorridor.incoterms}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={onOpenRFQ}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#C18A3D] hover:bg-[#d39a4b] text-[#241914] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md cursor-pointer group"
                >
                  <span>Request Freight Quote ({activeCorridor.region})</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-[11px] text-[#E6DDD1]/75 text-center">
                  Spot ocean freight & vessel laycan confirmed within 24 business hours.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Visual 4-Stage Export Execution Flow */}
        <div className="bg-white rounded-3xl border border-[#E4DACB] p-6 sm:p-8 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#3A2B25]">
                End-to-End Export Execution Pipeline
              </h3>
              <p className="text-xs sm:text-sm text-[#5D3D30]/80">
                Standardized chain-of-custody from Indian mineral concession to buyer discharge berth
              </p>
            </div>
            <span className="text-xs font-semibold text-[#314832] inline-flex items-center gap-1.5">
              <Globe2 className="w-4 h-4 text-[#955D3F]" />
              <span>ISO 3082 & ICEGATE Customs Cleared</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {EXECUTION_PIPELINE.map((stage, idx) => (
              <div
                key={stage.step}
                className="relative bg-[#FAF8F5] rounded-2xl p-5 border border-[#E4DACB] flex flex-col justify-between space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-[#314832] text-[#E0B46A] flex items-center justify-center">
                    {stage.icon}
                  </div>
                  <span className="font-mono tabular-nums text-xs font-bold text-[#955D3F]">
                    Stage {stage.step}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#3A2B25]">{stage.title}</h4>
                  <p className="text-xs text-[#5D3D30]/80 mt-1 leading-relaxed">{stage.desc}</p>
                </div>
                {idx < EXECUTION_PIPELINE.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#C18A3D] absolute -right-4 top-1/2 -translate-y-1/2 z-10" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Graphical Incoterms® 2020 Coverage Chart + Export Format Matrix + Photorealistic Mode Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Graphical Incoterms Bar Chart + Complete Export Format Matrix */}
          <div className="lg:col-span-7 space-y-6">
            {/* Graphical Incoterms Responsibility Matrix */}
            <div className="bg-white rounded-3xl border border-[#E4DACB] p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold text-[#3A2B25]">
                    Incoterms® 2020 Responsibility Matrix
                  </h3>
                  <p className="text-xs text-[#5D3D30]/80">
                    Visual scope breakdown of Rich-Mount seller coverage vs. buyer coverage
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#314832]">
                    <span className="w-3 h-2.5 rounded-xs bg-[#314832]" />
                    Rich-Mount (Seller)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#5D3D30]/70">
                    <span className="w-3 h-2.5 rounded-xs bg-[#E4DACB]" />
                    Buyer
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {INCOTERMS_COMPARISON.map((term) => (
                  <div
                    key={term.code}
                    className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4DACB] space-y-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono font-extrabold text-sm text-[#314832]">
                          {term.code}
                        </span>
                        <span className="text-xs font-bold text-[#3A2B25]">{term.name}</span>
                      </div>
                      <span className="text-[11px] font-mono tabular-nums font-semibold text-[#955D3F]">
                        {term.sellerSteps}/5 Stages Covered by Seller
                      </span>
                    </div>

                    {/* 5-Stage Graphical Bar */}
                    <div className="grid grid-cols-5 gap-1.5">
                      {INCOTERM_STAGES.map((stageName, sIdx) => {
                        const coveredBySeller = sIdx < term.sellerSteps;
                        return (
                          <div key={stageName} className="space-y-1">
                            <div
                              className={`h-2.5 rounded-full transition-colors ${
                                coveredBySeller ? 'bg-[#314832]' : 'bg-[#E4DACB]'
                              }`}
                            />
                            <span className="block text-[10px] leading-tight text-[#5D3D30]/75 truncate">
                              {stageName}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <p className="text-xs text-[#5D3D30]/85">{term.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Commercial Export Format Matrix */}
            <div className="bg-white rounded-3xl border border-[#E4DACB] shadow-2xs overflow-hidden">
              <div className="px-5 py-4 bg-[#3A2B25] text-white flex items-center justify-between">
                <span className="text-sm font-bold">Commercial Export Supply Parameters</span>
                <span className="text-[11px] text-[#E0B46A] font-mono">Standard Contract Terms</span>
              </div>
              <div className="divide-y divide-[#F0E8DC]">
                {exportRows.map((row, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 hover:bg-[#FAF8F5] transition-colors"
                  >
                    <span className="text-xs font-bold text-[#5D3D30] w-40 shrink-0">
                      {row.label}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#3A2B25]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Photorealistic Freight Mode Cards + Freight Offer CTA */}
          <div className="lg:col-span-5 space-y-5">
            {/* Bulk Vessel Charter Card with Realistic Port Photo */}
            <div className="bg-white rounded-3xl border border-[#E4DACB] shadow-2xs overflow-hidden">
              <div className="relative h-44 bg-[#3A2B25]">
                <SafeImage
                  src={cfg.bulkVesselImage || '/assets/images/hero-maritime-export-port.jpg'}
                  alt="Bulk mineral vessel loading at seaport conveyor berth"
                  fallbackTitle="Bulk Vessel Charters"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/90 via-[#3A2B25]/25 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <Ship className="w-4 h-4 text-[#E0B46A]" />
                    <span className="text-sm font-bold">Bulk Vessel Charters</span>
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-[#E0B46A]">
                    25K–55K+ MT
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-2.5">
                <h4 className="text-base font-bold text-[#3A2B25]">
                  Handysize & Supramax Ocean Parcels
                </h4>
                <p className="text-xs text-[#5D3D30]/85 leading-relaxed">
                  Built for integrated steelworks and cement conglomerates requiring 25,000 to 55,000+ MT per single parcel with high-speed port conveyor loading and independent draft survey certification.
                </p>
                <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-[#314832]">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#665D2B]" />
                    Draft Survey Verified
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#665D2B]" />
                    Hold Moisture Sealing
                  </span>
                </div>
              </div>
            </div>

            {/* 20ft FCL Containerized Freight Card with Realistic Yard Photo */}
            <div className="bg-white rounded-3xl border border-[#E4DACB] shadow-2xs overflow-hidden">
              <div className="relative h-44 bg-[#3A2B25]">
                <SafeImage
                  src={cfg.containerFreightImage || '/assets/images/product-metal-scrap-yard.jpg'}
                  alt="Containerized export terminal and sorted industrial cargo yard"
                  fallbackTitle="20ft Heavy-Duty Containerized Freight"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/90 via-[#3A2B25]/25 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <Container className="w-4 h-4 text-[#E0B46A]" />
                    <span className="text-sm font-bold">20ft Heavy-Duty FCL</span>
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-[#E0B46A]">
                    27.5 MT / Box
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-2.5">
                <h4 className="text-base font-bold text-[#3A2B25]">
                  Maximized Containerized Payload Stuffing
                </h4>
                <p className="text-xs text-[#5D3D30]/85 leading-relaxed">
                  Up to 27.5–28 MT per 20ft container using heavy-duty moisture-barrier liners or 1.25 MT UV-stabilized FIBC jumbo bags for high-purity quartz, mill scale, manganese ore, and metal scrap.
                </p>
                <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-[#314832]">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#665D2B]" />
                    Lined 1.25 MT Jumbo Bags
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#665D2B]" />
                    Full Loading Photo Dossier
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Port CIF Freight CTA */}
            <div className="p-6 bg-gradient-to-br from-[#5D3D30] to-[#3A2B25] text-white rounded-3xl shadow-md space-y-3 border border-[#955D3F]/40">
              <h4 className="font-bold text-base text-[#E0B46A]">
                Need a Custom Port CIF Freight Quote?
              </h4>
              <p className="text-xs text-[#F3EDE4]/90 leading-relaxed">
                Specify your discharge port (Qingdao, Jebel Ali, Chittagong, Rotterdam, Mombasa, or any global seaport) and our logistics desk will quote live ocean freight and vessel laycan.
              </p>
              <button
                type="button"
                onClick={onOpenRFQ}
                className="inline-flex items-center gap-2 bg-[#C18A3D] text-[#241914] hover:bg-[#d39a4b] text-xs font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                <span>Request Port Freight Offer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
