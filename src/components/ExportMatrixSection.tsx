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
import { EXPORT_FORMAT_MATRIX } from '../data/initialData';
import { SafeImage } from './SafeImage';

interface ExportMatrixProps {
  onOpenRFQ: () => void;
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
  // SVG map coordinates (viewBox 0 0 1000 460)
  destX: number;
  destY: number;
  ctrlX: number;
  ctrlY: number;
}

const ORIGIN_HUB = {
  x: 682,
  y: 256,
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
    destX: 834,
    destY: 186,
    ctrlX: 778,
    ctrlY: 295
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
    destX: 604,
    destY: 224,
    ctrlX: 642,
    ctrlY: 224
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
    destX: 730,
    destY: 244,
    ctrlX: 708,
    ctrlY: 274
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
    destX: 780,
    destY: 294,
    ctrlX: 736,
    ctrlY: 298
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
    destX: 486,
    destY: 132,
    ctrlX: 548,
    ctrlY: 238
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
    destX: 556,
    destY: 344,
    ctrlX: 625,
    ctrlY: 325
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

export const ExportMatrixSection: React.FC<ExportMatrixProps> = ({ onOpenRFQ }) => {
  const [activeCorridorId, setActiveCorridorId] = useState<string>('east-asia');

  const activeCorridor =
    TRADE_CORRIDORS.find((c) => c.id === activeCorridorId) || TRADE_CORRIDORS[0];

  return (
    <section id="global-trade" className="py-16 sm:py-24 bg-[#f4f8f5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center gap-2">
              <Anchor className="w-4 h-4 text-emerald-600" />
              <span>GLOBAL MARITIME TRADE & EXPORT LOGISTICS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight leading-tight">
              Worldwide Maritime Corridors & Trade Execution
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              Connecting Indian mineral belts and processing plants directly to steel mills, glassworks, and cement ports across 30+ countries via bulk vessel charters and heavy-duty containerized shipping.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs sm:text-sm border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-200">
            <div>
              <span className="block text-2xl font-extrabold font-mono tabular-nums text-[#093c23]">
                5
              </span>
              <span className="text-slate-500 text-xs">Indian Gateway Ports</span>
            </div>
            <div className="w-px h-9 bg-slate-200" aria-hidden="true" />
            <div>
              <span className="block text-2xl font-extrabold font-mono tabular-nums text-[#093c23]">
                30+
              </span>
              <span className="text-slate-500 text-xs">Buyer Countries</span>
            </div>
            <div className="w-px h-9 bg-slate-200" aria-hidden="true" />
            <div>
              <span className="block text-2xl font-extrabold font-mono tabular-nums text-[#15803d]">
                55K MT
              </span>
              <span className="text-slate-500 text-xs">Max Single Parcel</span>
            </div>
          </div>
        </div>

        {/* Interactive Graphical World Maritime Trade Corridor Map */}
        <div className="bg-[#052616] text-white rounded-3xl border border-emerald-900/70 shadow-xl overflow-hidden">
          {/* Map Top Bar with Interactive Corridor Tabs */}
          <div className="px-5 py-4 sm:px-7 border-b border-white/10 flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-[#041d11]">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-lime-400 shrink-0" />
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                  Active Maritime Export Corridors
                </h3>
                <p className="text-[11px] text-emerald-200/75">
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
                        ? 'bg-lime-400 text-[#052616] shadow-xs'
                        : 'bg-white/5 text-emerald-100 hover:bg-white/15'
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
            {/* Interactive Vector Cartography */}
            <div className="lg:col-span-8 relative p-4 sm:p-6 bg-[radial-gradient(ellipse_at_center,_#0b4528_0%,_#052616_72%)] flex flex-col justify-between min-h-[320px] sm:min-h-[410px]">
              <svg
                viewBox="0 0 1000 460"
                className="w-full h-auto max-h-[380px] select-none"
                role="img"
                aria-label="Global maritime trade routes radiating from Indian export ports to East Asia, Middle East, South Asia, Southeast Asia, Europe, and Africa"
              >
                <defs>
                  <linearGradient id="landGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#165b38" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#0d3d25" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="indiaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#84cc16" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity="0.35" />
                  </linearGradient>
                  <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle Maritime Latitude / Longitude Coordinate Grid */}
                <g stroke="#34d399" strokeOpacity="0.09" strokeWidth="1">
                  {[80, 155, 230, 305, 380].map((y) => (
                    <line key={`lat-${y}`} x1="20" y1={y} x2="980" y2={y} />
                  ))}
                  {[120, 240, 360, 480, 600, 720, 840].map((x) => (
                    <line key={`lon-${x}`} x1={x} y1="20" x2={x} y2="440" />
                  ))}
                </g>

                {/* Stylized World Continents Silhouette (Equirectangular Maritime Chart) */}
                <g fill="url(#landGrad)" stroke="#4ade80" strokeOpacity="0.22" strokeWidth="1">
                  {/* North America */}
                  <path d="M58,86 L128,64 L218,68 L272,102 L254,142 L212,174 L178,202 L166,226 L142,216 L116,184 L84,158 L62,126 Z" />
                  {/* Greenland */}
                  <path d="M294,42 L352,36 L376,68 L340,94 L302,82 Z" />
                  {/* South America */}
                  <path d="M204,242 L256,246 L296,284 L286,336 L252,396 L226,422 L212,374 L198,308 L188,266 Z" />
                  {/* Europe */}
                  <path d="M438,144 L452,110 L488,90 L534,76 L584,84 L604,114 L574,144 L538,154 L498,156 L464,162 L440,158 Z" />
                  {/* UK / Ireland */}
                  <path d="M442,108 L456,104 L460,126 L444,128 Z" />
                  {/* Africa */}
                  <path d="M440,178 L496,170 L554,182 L592,226 L608,266 L584,322 L554,378 L516,386 L494,334 L478,284 L436,246 L426,208 Z" />
                  {/* Madagascar */}
                  <path d="M598,322 L610,318 L612,354 L598,358 Z" />
                  {/* Arabian Peninsula & Middle East */}
                  <path d="M566,182 L616,178 L636,214 L608,242 L574,230 Z" />
                  {/* Eurasia & Asia */}
                  <path d="M584,84 L684,68 L792,76 L886,96 L912,134 L868,168 L848,208 L810,236 L776,256 L752,248 L724,234 L696,226 L652,216 L616,178 L588,148 Z" />
                  {/* India Subcontinent Highlighted */}
                  <path
                    d="M652,208 L704,206 L724,234 L694,284 L676,286 L654,242 Z"
                    fill="url(#indiaGrad)"
                    stroke="#a3e635"
                    strokeOpacity="0.7"
                    strokeWidth="1.4"
                  />
                  {/* Sri Lanka */}
                  <path d="M694,292 L702,292 L700,304 L692,302 Z" />
                  {/* Southeast Asia / Indonesia Archipelago */}
                  <path d="M754,264 L774,268 L784,296 L768,300 Z" />
                  <path d="M768,312 L818,316 L826,328 L774,326 Z" />
                  <path d="M828,282 L846,278 L852,304 L832,306 Z" />
                  {/* Japan */}
                  <path d="M878,154 L894,148 L898,186 L878,196 Z" />
                  {/* Australia */}
                  <path d="M800,348 L866,338 L912,368 L904,412 L856,422 L808,402 L794,376 Z" />
                </g>

                {/* Inactive Sea-Lane Arcs */}
                {TRADE_CORRIDORS.filter((c) => c.id !== activeCorridorId).map((corridor) => (
                  <path
                    key={`arc-inactive-${corridor.id}`}
                    d={`M ${ORIGIN_HUB.x} ${ORIGIN_HUB.y} Q ${corridor.ctrlX} ${corridor.ctrlY} ${corridor.destX} ${corridor.destY}`}
                    fill="none"
                    stroke="#86efac"
                    strokeOpacity="0.28"
                    strokeWidth="1.75"
                    strokeDasharray="4 5"
                  />
                ))}

                {/* Active Highlighted Animated Sea-Lane Arc */}
                <path
                  d={`M ${ORIGIN_HUB.x} ${ORIGIN_HUB.y} Q ${activeCorridor.ctrlX} ${activeCorridor.ctrlY} ${activeCorridor.destX} ${activeCorridor.destY}`}
                  fill="none"
                  stroke="#a3e635"
                  strokeWidth="3"
                  filter="url(#glowSoft)"
                  className="animate-route-flow"
                />

                {/* Origin Hub Marker (India Ports) */}
                <g transform={`translate(${ORIGIN_HUB.x}, ${ORIGIN_HUB.y})`}>
                  <circle r="13" fill="#a3e635" fillOpacity="0.18" stroke="#a3e635" strokeWidth="1.2" />
                  <circle r="5.5" fill="#a3e635" />
                  <text
                    x="0"
                    y="26"
                    textAnchor="middle"
                    className="fill-lime-300 text-[11px] font-bold"
                  >
                    INDIA PORTS
                  </text>
                </g>

                {/* Interactive Destination Port Nodes */}
                {TRADE_CORRIDORS.map((corridor) => {
                  const isSelected = corridor.id === activeCorridorId;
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
                        r={isSelected ? 15 : 10}
                        fill={isSelected ? '#a3e635' : '#34d399'}
                        fillOpacity={isSelected ? 0.22 : 0.14}
                      />
                      <circle
                        r={isSelected ? 6 : 4}
                        fill={isSelected ? '#bef264' : '#ffffff'}
                        stroke="#052616"
                        strokeWidth="1.5"
                      />
                      <text
                        x="0"
                        y={corridor.id === 'south-asia' ? -13 : -14}
                        textAnchor="middle"
                        className={`text-[11px] font-bold transition-all ${
                          isSelected ? 'fill-white' : 'fill-emerald-200/80'
                        }`}
                      >
                        {corridor.region}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Map Legend Footer */}
              <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-emerald-200/80">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-lime-400" />
                    Origin: {ORIGIN_HUB.ports}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-4 h-0.5 bg-lime-400" />
                    Active Sea Corridor
                  </span>
                </div>
                <span className="font-mono tabular-nums text-lime-300/90">
                  Incoterms® 2020 Compliant
                </span>
              </div>
            </div>

            {/* Right Selected Corridor Dispatch Dossier */}
            <div className="lg:col-span-4 bg-[#07311c] p-6 sm:p-7 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between space-y-6">
              <div key={activeCorridor.id} className="space-y-5 animate-fadeIn">
                <div>
                  <div className="flex items-center justify-between text-xs text-lime-300 font-semibold">
                    <span>Selected Export Lane</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-white">
                      <Clock className="w-3.5 h-3.5 text-lime-400" />
                      {activeCorridor.transitDays}
                    </span>
                  </div>
                  <h4 className="text-2xl font-extrabold text-white mt-1">
                    {activeCorridor.region}
                  </h4>
                  <p className="text-xs text-emerald-200/85 mt-1">
                    Key Ports: <strong className="text-white">{activeCorridor.ports}</strong>
                  </p>
                </div>

                <div className="space-y-3.5 text-xs border-y border-white/10 py-4">
                  <div>
                    <span className="text-emerald-300/75 block font-semibold mb-0.5">
                      Loading Ports (India)
                    </span>
                    <span className="text-white font-medium">{activeCorridor.originPorts}</span>
                  </div>

                  <div>
                    <span className="text-emerald-300/75 block font-semibold mb-0.5">
                      Primary Exported Materials
                    </span>
                    <span className="text-white font-medium leading-relaxed block">
                      {activeCorridor.commodities}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-emerald-300/75 block font-semibold mb-0.5">
                        Vessel / Mode
                      </span>
                      <span className="text-white font-medium">{activeCorridor.vesselModes}</span>
                    </div>
                    <div>
                      <span className="text-emerald-300/75 block font-semibold mb-0.5">
                        Trade Terms
                      </span>
                      <span className="text-lime-300 font-mono font-bold">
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
                  className="w-full inline-flex items-center justify-center gap-2 bg-lime-400 hover:bg-lime-300 text-[#052616] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md cursor-pointer group"
                >
                  <span>Request Freight Quote ({activeCorridor.region})</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-[11px] text-emerald-200/70 text-center">
                  Spot ocean freight & vessel laycan confirmed within 24 business hours.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Visual 4-Stage Export Execution Flow */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#093c23]">
                End-to-End Export Execution Pipeline
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Standardized chain-of-custody from Indian mineral concession to buyer discharge berth
              </p>
            </div>
            <span className="text-xs font-semibold text-emerald-800 inline-flex items-center gap-1.5">
              <Globe2 className="w-4 h-4 text-emerald-600" />
              <span>ISO 3082 & ICEGATE Customs Cleared</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {EXECUTION_PIPELINE.map((stage, idx) => (
              <div
                key={stage.step}
                className="relative bg-[#f8faf8] rounded-2xl p-5 border border-slate-200/80 flex flex-col justify-between space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-[#093c23] text-lime-300 flex items-center justify-center">
                    {stage.icon}
                  </div>
                  <span className="font-mono tabular-nums text-xs font-bold text-emerald-800/60">
                    Stage {stage.step}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{stage.title}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{stage.desc}</p>
                </div>
                {idx < EXECUTION_PIPELINE.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-emerald-600/60 absolute -right-4 top-1/2 -translate-y-1/2 z-10" />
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
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold text-[#093c23]">
                    Incoterms® 2020 Responsibility Matrix
                  </h3>
                  <p className="text-xs text-slate-500">
                    Visual scope breakdown of Rich-Mount seller coverage vs. buyer coverage
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#093c23]">
                    <span className="w-3 h-2.5 rounded-xs bg-[#093c23]" />
                    Rich-Mount (Seller)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <span className="w-3 h-2.5 rounded-xs bg-slate-200" />
                    Buyer
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {INCOTERMS_COMPARISON.map((term) => (
                  <div
                    key={term.code}
                    className="p-4 rounded-2xl bg-[#f8faf8] border border-slate-200/80 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono font-extrabold text-sm text-[#093c23]">
                          {term.code}
                        </span>
                        <span className="text-xs font-bold text-slate-700">{term.name}</span>
                      </div>
                      <span className="text-[11px] font-mono tabular-nums font-semibold text-emerald-700">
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
                                coveredBySeller ? 'bg-[#093c23]' : 'bg-slate-200'
                              }`}
                            />
                            <span className="block text-[10px] leading-tight text-slate-500 truncate">
                              {stageName}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <p className="text-xs text-slate-600">{term.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Commercial Export Format Matrix */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
              <div className="px-5 py-4 bg-[#093c23] text-white flex items-center justify-between">
                <span className="text-sm font-bold">Commercial Export Supply Parameters</span>
                <span className="text-[11px] text-lime-300 font-mono">Standard Contract Terms</span>
              </div>
              <div className="divide-y divide-slate-100">
                {EXPORT_FORMAT_MATRIX.map((row, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 hover:bg-emerald-50/40 transition-colors"
                  >
                    <span className="text-xs font-bold text-[#093c23] w-40 shrink-0">
                      {row.label}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-700">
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
            <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
              <div className="relative h-44 bg-[#093c23]">
                <SafeImage
                  src="/assets/images/hero-maritime-export-port.jpg"
                  alt="Bulk mineral vessel loading at seaport conveyor berth"
                  fallbackTitle="Bulk Vessel Charters"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/25 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <Ship className="w-4 h-4 text-lime-300" />
                    <span className="text-sm font-bold">Bulk Vessel Charters</span>
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-lime-300">
                    25K–55K+ MT
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-2.5">
                <h4 className="text-base font-bold text-slate-900">
                  Handysize & Supramax Ocean Parcels
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Built for integrated steelworks and cement conglomerates requiring 25,000 to 55,000+ MT per single parcel with high-speed port conveyor loading and independent draft survey certification.
                </p>
                <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-emerald-800">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Draft Survey Verified
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Hold Moisture Sealing
                  </span>
                </div>
              </div>
            </div>

            {/* 20ft FCL Containerized Freight Card with Realistic Yard Photo */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
              <div className="relative h-44 bg-[#093c23]">
                <SafeImage
                  src="/assets/images/product-metal-scrap-yard.jpg"
                  alt="Containerized export terminal and sorted industrial cargo yard"
                  fallbackTitle="20ft Heavy-Duty Containerized Freight"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/25 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <Container className="w-4 h-4 text-lime-300" />
                    <span className="text-sm font-bold">20ft Heavy-Duty FCL</span>
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-lime-300">
                    27.5 MT / Box
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-2.5">
                <h4 className="text-base font-bold text-slate-900">
                  Maximized Containerized Payload Stuffing
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Up to 27.5–28 MT per 20ft container using heavy-duty moisture-barrier liners or 1.25 MT UV-stabilized FIBC jumbo bags for high-purity quartz, mill scale, manganese ore, and metal scrap.
                </p>
                <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-emerald-800">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Lined 1.25 MT Jumbo Bags
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Full Loading Photo Dossier
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Port CIF Freight CTA */}
            <div className="p-6 bg-gradient-to-br from-[#093c23] to-[#125c38] text-white rounded-3xl shadow-md space-y-3">
              <h4 className="font-bold text-base text-lime-300">
                Need a Custom Port CIF Freight Quote?
              </h4>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Specify your discharge port (Qingdao, Jebel Ali, Chittagong, Rotterdam, Mombasa, or any global seaport) and our logistics desk will quote live ocean freight and vessel laycan.
              </p>
              <button
                type="button"
                onClick={onOpenRFQ}
                className="inline-flex items-center gap-2 bg-white text-[#093c23] hover:bg-emerald-50 text-xs font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer"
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
