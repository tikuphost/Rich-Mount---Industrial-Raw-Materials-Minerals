import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  CheckCircle2,
  Ship,
  Layers,
  ShieldCheck,
  Flame
} from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOpenRFQ: () => void;
}

interface HeroSlide {
  id: string;
  indexLabel: string;
  tabTitle: string;
  tabSubtitle: string;
  kicker: string;
  headline: string;
  subline: string[];
  description: string;
  image: string;
  imageAlt: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  highlightLabel: string;
  metrics: { label: string; value: string }[];
  icon: React.ReactNode;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'iron-ore-supply',
    indexLabel: '01',
    tabTitle: 'Industrial Ores & Minerals',
    tabSubtitle: 'Iron Ore · Manganese · Chrome',
    kicker: 'Global Supply · Sustainable Growth',
    headline: 'Industrial Raw Materials & Minerals',
    subline: ['Reliable Sourcing', 'Quality-Controlled Supply', 'Global Export'],
    description:
      'We supply and export industrial minerals, ores, metallurgical raw materials, ferrous and non-ferrous scrap to manufacturers, steel mills, foundries, ferroalloy producers, cement plants, refractory manufacturers, and mineral-processing industries worldwide.',
    image: '/assets/images/hero-iron-ore-quarry.jpg',
    imageAlt: 'Open-cast iron ore quarry with heavy mining excavator loading haul truck at golden hour',
    primaryCta: 'Request a Technical & Commercial Offer',
    secondaryCta: 'Explore Our Products',
    secondaryHref: '#products',
    highlightLabel: 'Metallurgical Ore Benchmarks',
    metrics: [
      { label: 'Iron Ore Grade', value: 'Fe 55–67%+' },
      { label: 'Sampling Standard', value: 'ISO 3082' },
      { label: 'Parcel Capacity', value: '5K–55K MT' }
    ],
    icon: <Layers className="w-4 h-4" />
  },
  {
    id: 'maritime-export',
    indexLabel: '02',
    tabTitle: 'Global Maritime Logistics',
    tabSubtitle: 'Vessel Charters · 20ft FCL',
    kicker: 'Indian Gateway Ports · Worldwide Maritime Delivery',
    headline: 'Bulk Vessel Charters & Containerized Export',
    subline: ['Handysize & Supramax Parcels', 'FOB, CFR & CIF Incoterms', 'SGS / Intertek Verified'],
    description:
      'Direct mine-mouth to port consolidation across Mangalore, Cochin, Chennai, Haldia, and Mundra—supported by independent marine draft surveys, moisture protection, and full negotiable trade documentation.',
    image: '/assets/images/hero-maritime-export-port.jpg',
    imageAlt: 'Bulk mineral carrier ship loading industrial ore at maritime export terminal at sunrise',
    primaryCta: 'Request Port Freight Quote',
    secondaryCta: 'Explore Global Trade',
    secondaryHref: '#global-trade',
    highlightLabel: 'Maritime Dispatch Capabilities',
    metrics: [
      { label: 'Export Reach', value: '30+ Nations' },
      { label: '20ft FCL Payload', value: '27.5 MT Max' },
      { label: 'Cargo Insurance', value: '110% ICC-A' }
    ],
    icon: <Ship className="w-4 h-4" />
  },
  {
    id: 'high-purity-quartz',
    indexLabel: '03',
    tabTitle: 'High-Purity Minerals',
    tabSubtitle: 'Quartz · Limestone · Gypsum',
    kicker: 'Solar PV · Float Glass · Cement & Ceramics',
    headline: 'High-Purity Quartz, Silica & Flux Minerals',
    subline: ['SiO₂ up to 99.9%', 'Low-Iron < 0.02% Fe₂O₃', 'Custom Particle Sizing'],
    description:
      'Beneficiated high-purity quartz lumps, washed foundry silica sand, high-calcium calcitic limestone, and natural or FGD gypsum engineered for solar ingot, container glass, refractory, and cement operations.',
    image: '/assets/images/mineral-high-purity-quartz.jpg',
    imageAlt: 'High-purity white crystalline quartz lumps and processed silica sand yard',
    primaryCta: 'Request Mineral Specification Offer',
    secondaryCta: 'View Mineral Catalog',
    secondaryHref: '#products',
    highlightLabel: 'Chemical Purity Thresholds',
    metrics: [
      { label: 'Quartz Purity', value: '99.9% SiO₂' },
      { label: 'Iron Limit', value: '< 0.02% Fe₂O₃' },
      { label: 'Export Packing', value: '1.25 MT FIBC' }
    ],
    icon: <ShieldCheck className="w-4 h-4" />
  },
  {
    id: 'steel-metallurgy',
    indexLabel: '04',
    tabTitle: 'Steelworks & Circular Inputs',
    tabSubtitle: 'Mill Scale · Scrap · Biomass',
    kicker: 'Integrated Steel Plants · Foundries · Clean Boilers',
    headline: 'Furnace-Ready Mill Scale, Scrap & Biomass',
    subline: ['68–72%+ Total Fe Mill Scale', 'ISRI Certified Metal Scrap', 'Clean Agro Biomass Fuel'],
    description:
      'High-yield iron oxide mill scale for clinker and sinter enrichment, 100% radiation-screened HMS 1&2 and non-ferrous scrap, plus high-calorific industrial biomass pellets from our Davanagere production facility.',
    image: '/assets/images/hero-steel-metallurgy.jpg',
    imageAlt: 'Integrated steelworks pouring molten steel ladle beneath overhead heavy bridge cranes',
    primaryCta: 'Consult Our Metallurgical Desk',
    secondaryCta: 'View Quality Protocols',
    secondaryHref: '#quality',
    highlightLabel: 'Furnace & Safety Verification',
    metrics: [
      { label: 'Mill Scale Fe', value: '68–72%+' },
      { label: 'Radiation Scan', value: '0.00 μSv/h' },
      { label: 'Biomass GCV', value: '4,800 kcal' }
    ],
    icon: <Flame className="w-4 h-4" />
  }
];

const SLIDE_DURATION_MS = 6500;

export const Hero: React.FC<HeroProps> = ({ onOpenRFQ }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || isHovered) return;
    const timer = window.setInterval(goToNext, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, goToNext, activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'ArrowLeft') goToPrev();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
    touchStartX.current = null;
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Featured industrial mineral capabilities showcase"
      className="relative bg-[#052616] text-white overflow-hidden outline-hidden"
    >
      {/* Full-Bleed Photorealistic Background Slides */}
      <div className="relative min-h-[600px] sm:min-h-[640px] lg:min-h-[700px] flex flex-col justify-between">
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#052616]">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <SafeImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  fallbackTitle={slide.headline}
                  className={`w-full h-full object-cover object-center ${
                    isActive ? 'animate-ken-burns' : ''
                  }`}
                />
              </div>
            );
          })}

          {/* Measured Multi-Directional Contrast Scrim (Guarantees >= 4.5:1 Legibility) */}
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#041d11]/95 via-[#072e1b]/80 to-[#041d11]/45" />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#041d11] via-transparent to-[#041d11]/35" />
        </div>

        {/* Main Hero Content Grid */}
        <div className="relative z-30 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 flex-1 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end w-full">
            {/* Left Dominant Editorial Column */}
            <div key={currentSlide.id} className="lg:col-span-8 space-y-5 animate-fadeIn">
              {/* Clean Unboxed Eyebrow Metadata */}
              <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-wide text-lime-300">
                <span className="font-mono tabular-nums text-white/80">
                  {currentSlide.indexLabel} / 0{totalSlides}
                </span>
                <span className="w-8 h-px bg-lime-400/70" aria-hidden="true" />
                <span>{currentSlide.kicker}</span>
              </div>

              {/* Balanced Display Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.08] max-w-3xl [text-wrap:balance]">
                {currentSlide.headline}
              </h1>

              {/* Concise Subline with Typographic Separators */}
              <p className="text-sm sm:text-lg font-semibold text-emerald-100 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {currentSlide.subline.map((item, i) => (
                  <React.Fragment key={i}>
                    <span>{item}</span>
                    {i < currentSlide.subline.length - 1 && (
                      <span className="text-lime-400" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </p>

              {/* Editorial Summary */}
              <p className="text-emerald-50/85 text-sm sm:text-base leading-relaxed max-w-2xl">
                {currentSlide.description}
              </p>

              {/* Primary + Secondary CTA Row */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  onClick={onOpenRFQ}
                  className="inline-flex items-center justify-center gap-2.5 bg-lime-400 hover:bg-lime-300 text-[#052616] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl cursor-pointer group whitespace-nowrap shrink-0"
                >
                  <span>{currentSlide.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href={currentSlide.secondaryHref}
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl border border-white/25 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{currentSlide.secondaryCta}</span>
                </a>
              </div>

              {/* Trust Proof Strip */}
              <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-emerald-100/90 border-t border-white/15 max-w-2xl">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                  <span>Government of India Licensed</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                  <span>SGS / Intertek / BV Inspection</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                  <span>Vessel, Bulk & Containerized</span>
                </span>
              </div>
            </div>

            {/* Right Slide Technical Benchmark Panel */}
            <div className="lg:col-span-4 flex flex-col justify-end space-y-4">
              <div className="bg-[#062415]/80 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6 shadow-2xl">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/15">
                  <span className="text-xs font-semibold text-lime-300 tracking-wide">
                    {currentSlide.highlightLabel}
                  </span>
                  <span className="text-emerald-200/80">{currentSlide.icon}</span>
                </div>

                <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-3.5">
                  {currentSlide.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-0.5 lg:pb-2.5 lg:border-b lg:border-white/10 last:border-b-0 last:pb-0"
                    >
                      <span className="text-[11px] sm:text-xs text-emerald-200/80">{m.label}</span>
                      <span className="text-sm sm:text-base font-bold font-mono tabular-nums text-white">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Slide Playback & Arrow Controls */}
                <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-100 hover:text-lime-300 transition-colors cursor-pointer"
                    aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    <span>{isPaused ? 'Resume' : 'Autoplay'}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goToPrev}
                      aria-label="Previous slide"
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goToNext}
                      aria-label="Next slide"
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Slide Interactive Thumbnail Navigation Bar */}
        <div className="relative z-30 border-t border-white/15 bg-[#041b10]/85 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative text-left px-3 py-3.5 sm:px-4 sm:py-4 transition-colors cursor-pointer group flex items-center gap-3 ${
                      isActive ? 'bg-white/10' : 'hover:bg-white/5'
                    }`}
                  >
                    {/* Top Progress Bar for Active Slide */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/10 overflow-hidden">
                      {isActive && (
                        <div
                          key={`${slide.id}-${isPaused || isHovered ? 'paused' : 'play'}`}
                          className={`h-full bg-lime-400 ${
                            isPaused || isHovered ? 'w-full' : 'animate-slide-progress'
                          }`}
                        />
                      )}
                    </div>

                    {/* Mini Realistic Preview Thumbnail */}
                    <div className="hidden sm:block w-14 h-10 rounded-lg overflow-hidden shrink-0 border border-white/20 bg-[#093c23]">
                      <SafeImage
                        src={slide.image}
                        alt={slide.tabTitle}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono tabular-nums text-lime-300/90">
                        <span>{slide.indexLabel}</span>
                        <span className="text-white/40" aria-hidden="true">
                          ·
                        </span>
                        <span className="truncate font-sans text-emerald-200/80">
                          {slide.tabSubtitle}
                        </span>
                      </div>
                      <div
                        className={`text-xs sm:text-sm font-bold truncate mt-0.5 transition-colors ${
                          isActive ? 'text-white' : 'text-emerald-100/70 group-hover:text-white'
                        }`}
                      >
                        {slide.tabTitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
