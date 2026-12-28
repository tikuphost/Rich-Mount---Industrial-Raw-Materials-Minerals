import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play
} from 'lucide-react';
import { SafeImage } from './SafeImage';
import { SiteSectionsConfig } from '../types';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';

interface HeroProps {
  onOpenRFQ: () => void;
  sectionData?: SiteSectionsConfig['hero'];
}

const SLIDE_DURATION_MS = 6500;

export const Hero: React.FC<HeroProps> = ({ onOpenRFQ, sectionData }) => {
  const config = sectionData || INITIAL_SITE_SECTIONS.hero;
  const activeSlides = (config.slides || []).filter((s) => s.isEnabled !== false);
  const slides = activeSlides.length > 0 ? activeSlides : INITIAL_SITE_SECTIONS.hero.slides;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = slides.length;
  const safeIndex = activeIndex >= totalSlides ? 0 : activeIndex;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || isHovered || totalSlides <= 1) return;
    const timer = window.setInterval(goToNext, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, goToNext, safeIndex, totalSlides]);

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

  const currentSlide = slides[safeIndex];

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
      className="relative bg-[#3A2B25] text-white overflow-hidden outline-hidden"
    >
      <div className="relative min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex flex-col justify-between">
        {/* Full-Bleed Photorealistic Background Slides */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#3A2B25]">
          {slides.map((slide, idx) => {
            const isActive = idx === safeIndex;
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
                  alt={slide.imageAlt || slide.headline}
                  fallbackTitle={slide.headline}
                  className={`w-full h-full object-cover object-center ${
                    isActive ? 'animate-ken-burns' : ''
                  }`}
                />
              </div>
            );
          })}

          {/* Refined Minimal Directional Contrast Scrim */}
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#241914]/92 via-[#3A2B25]/62 to-[#241914]/15" />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#241914]/80 via-transparent to-[#241914]/25" />
        </div>

        {/* Clean Minimal Editorial Content */}
        <div className="relative z-30 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 flex-1 flex flex-col justify-between">
          <div className="my-auto py-4">
            <div key={currentSlide.id} className="max-w-2xl space-y-5 animate-fadeIn">
              {/* Quiet Architectural Kicker */}
              <div className="flex items-center gap-3 text-xs sm:text-sm font-medium tracking-wide text-[#E6C282]">
                <span className="w-7 h-px bg-[#C18A3D]" aria-hidden="true" />
                <span>{currentSlide.kicker}</span>
              </div>

              {/* Balanced Display Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-tight leading-[1.08] [text-wrap:balance]">
                {currentSlide.headline}
              </h1>

              {/* Clean Unboxed Subline Metadata */}
              {currentSlide.subline && currentSlide.subline.length > 0 && (
                <p className="text-sm sm:text-base font-medium text-[#F3EDE4]/95 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {currentSlide.subline.map((item, i) => (
                    <React.Fragment key={i}>
                      <span>{item}</span>
                      {i < currentSlide.subline.length - 1 && (
                        <span className="text-[#C18A3D]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              )}

              {/* Concise Summary */}
              <p className="text-[#FAF8F5]/80 text-sm sm:text-base leading-relaxed max-w-xl">
                {currentSlide.description}
              </p>

              {/* Refined Primary & Secondary Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenRFQ}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#C18A3D] hover:bg-[#cf9749] text-[#241914] font-semibold text-sm sm:text-[15px] px-6 py-3 rounded-lg transition-all duration-200 cursor-pointer group whitespace-nowrap shrink-0"
                >
                  <span>{currentSlide.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                </button>

                <a
                  href={currentSlide.secondaryHref || '#products'}
                  className="inline-flex items-center justify-center gap-2 bg-white/8 hover:bg-white/16 backdrop-blur-xs text-white font-medium text-sm sm:text-[15px] px-6 py-3 rounded-lg border border-white/25 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{currentSlide.secondaryCta}</span>
                </a>
              </div>

              {/* Whisper-Quiet Unboxed Trust Line */}
              {config.showTrustStrip !== false && (config.trustItems || []).length > 0 && (
                <div className="pt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#F3EDE4]/70">
                  {config.trustItems.map((trust, idx) => (
                    <React.Fragment key={idx}>
                      <span>{trust}</span>
                      {idx < config.trustItems.length - 1 && (
                        <span className="text-[#C18A3D]/80" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Ultra-Minimal Floating Slide Controls */}
          {totalSlides > 1 && (
            <div className="pt-8 flex items-center justify-between gap-4 border-t border-white/12">
              <div className="flex items-center gap-4 min-w-0">
                <span className="text-xs font-mono tabular-nums text-white/85 shrink-0">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-2" role="tablist" aria-label="Banner slides">
                  {slides.map((slide, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Go to slide ${idx + 1}: ${slide.tabTitle}`}
                        onClick={() => setActiveIndex(idx)}
                        className="py-2.5 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C18A3D]"
                      >
                        <span
                          className={`block h-[3px] rounded-full overflow-hidden transition-all duration-300 ${
                            isActive ? 'w-10 sm:w-12 bg-white/25' : 'w-5 sm:w-6 bg-white/30 group-hover:bg-white/55'
                          }`}
                        >
                          {isActive && (
                            <span
                              key={`${slide.id}-${isPaused || isHovered ? 'paused' : 'play'}`}
                              className={`block h-full bg-[#C18A3D] ${
                                isPaused || isHovered ? 'w-full' : 'animate-slide-progress'
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <span className="hidden md:inline text-xs text-[#F3EDE4]/70 truncate">
                  {currentSlide.tabTitle}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  className="w-9 h-9 rounded-full bg-[#241914]/35 hover:bg-[#241914]/65 border border-white/20 backdrop-blur-xs flex items-center justify-center text-white/85 hover:text-[#E6C282] transition-colors duration-200 cursor-pointer"
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous slide"
                  className="w-9 h-9 rounded-full bg-[#241914]/35 hover:bg-[#241914]/65 border border-white/20 backdrop-blur-xs flex items-center justify-center text-white/85 hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next slide"
                  className="w-9 h-9 rounded-full bg-[#241914]/35 hover:bg-[#241914]/65 border border-white/20 backdrop-blur-xs flex items-center justify-center text-white/85 hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
