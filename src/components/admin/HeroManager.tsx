import React, { useState, useEffect } from 'react';
import {
  Save,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { SiteSectionsConfig, HeroSlideItem, MediaAsset } from '../../types';
import { MediaPicker } from './MediaPicker';

interface HeroManagerProps {
  heroSection: SiteSectionsConfig['hero'];
  onSaveHero: (next: SiteSectionsConfig['hero']) => void;
  mediaAssets?: MediaAsset[];
  onAssetUploaded?: (asset: MediaAsset) => void;
  onNotify: (msg: string) => void;
}

export const HeroManager: React.FC<HeroManagerProps> = ({
  heroSection,
  onSaveHero,
  mediaAssets,
  onAssetUploaded,
  onNotify
}) => {
  const [draft, setDraft] = useState<SiteSectionsConfig['hero']>(heroSection);
  const [expandedId, setExpandedId] = useState<string | null>(heroSection.slides[0]?.id || null);

  useEffect(() => {
    setDraft(heroSection);
  }, [heroSection]);

  const handleSaveAll = () => {
    onSaveHero(draft);
    onNotify('Saved Hero Banner slides and settings to SQL database.');
  };

  const updateSlide = (slideId: string, patch: Partial<HeroSlideItem>) => {
    setDraft((prev) => ({
      ...prev,
      slides: prev.slides.map((s) => (s.id === slideId ? { ...s, ...patch } : s))
    }));
  };

  const handleAddSlide = () => {
    const nextNum = String(draft.slides.length + 1).padStart(2, '0');
    const newSlide: HeroSlideItem = {
      id: `slide-${Date.now()}`,
      indexLabel: nextNum,
      tabTitle: `Slide ${nextNum}`,
      tabSubtitle: 'Industrial Raw Materials',
      kicker: 'Global Supply · Verified Quality',
      headline: 'New Industrial Supply Highlight',
      subline: ['Reliable Sourcing', 'SGS Inspected', 'Global Export'],
      description: 'Describe this highlight banner for buyers visiting your homepage.',
      image: '/assets/images/hero-iron-ore-quarry.jpg',
      imageAlt: 'Rich-Mount Minerals banner slide',
      primaryCta: 'Request a Technical & Commercial Offer',
      secondaryCta: 'Explore Our Products',
      secondaryHref: '#products',
      highlightLabel: 'Key Benchmarks',
      metrics: [
        { label: 'Quality Standard', value: 'ISO 3082' },
        { label: 'Supply Capacity', value: 'Bulk & FCL' },
        { label: 'Global Reach', value: '30+ Nations' }
      ],
      iconKey: 'layers',
      isEnabled: true
    };
    setDraft((prev) => ({ ...prev, slides: [...prev.slides, newSlide] }));
    setExpandedId(newSlide.id);
  };

  const handleDeleteSlide = (slideId: string) => {
    if (draft.slides.length <= 1) return;
    setDraft((prev) => ({
      ...prev,
      slides: prev.slides
        .filter((s) => s.id !== slideId)
        .map((s, idx) => ({ ...s, indexLabel: String(idx + 1).padStart(2, '0') }))
    }));
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#3A2B25]">Hero Banner</h2>
          <p className="text-sm text-[#5D3D30]/80 mt-0.5">
            Edit homepage carousel slides, realistic background photos, headlines, and enable/disable individual banners.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleAddSlide}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F3EDE4] text-[#314832] border border-[#DFD2C0] text-xs font-bold px-3.5 py-2.5 rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Banner Slide</span>
          </button>
          <button
            type="button"
            onClick={handleSaveAll}
            className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-5 py-2.5 rounded-lg cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#E0B46A]" />
            <span>Save Hero Banner</span>
          </button>
        </div>
      </div>

      {/* Master Hero Settings */}
      <div className="bg-white rounded-xl border border-[#E4DACB] p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E4DACB] cursor-pointer">
            <div>
              <span className="block text-xs font-bold text-[#3A2B25]">Show Hero Banner</span>
              <span className="block text-[11px] text-[#5D3D30]/75">Section visibility on homepage</span>
            </div>
            <input
              type="checkbox"
              checked={draft.isEnabled}
              onChange={(e) => setDraft({ ...draft, isEnabled: e.target.checked })}
              className="w-4 h-4 accent-[#314832]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E4DACB] cursor-pointer">
            <div>
              <span className="block text-xs font-bold text-[#3A2B25]">Show Trust Line</span>
              <span className="block text-[11px] text-[#5D3D30]/75">Govt. licensed / SGS inspection line</span>
            </div>
            <input
              type="checkbox"
              checked={draft.showTrustStrip}
              onChange={(e) => setDraft({ ...draft, showTrustStrip: e.target.checked })}
              className="w-4 h-4 accent-[#314832]"
            />
          </label>
        </div>
      </div>

      {/* Slides Accordion */}
      <div className="space-y-3">
        {draft.slides.map((slide, idx) => {
          const isExpanded = expandedId === slide.id;
          return (
            <div
              key={slide.id}
              className="bg-white rounded-xl border border-[#E4DACB] overflow-hidden"
            >
              {/* Slide Summary Bar */}
              <div className="p-4 flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F5]">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : slide.id)}
                  className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#3A2B25] text-[#E0B46A] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#3A2B25] truncate">
                        {slide.headline || slide.tabTitle}
                      </span>
                    </div>
                    <span className="text-xs text-[#5D3D30]/75 truncate block">
                      {slide.tabTitle}
                    </span>
                  </div>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateSlide(slide.id, { isEnabled: !slide.isEnabled })}
                    className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full cursor-pointer ${
                      slide.isEnabled !== false
                        ? 'bg-[#314832] text-white'
                        : 'bg-[#DFD2C0] text-[#5D3D30]'
                    }`}
                  >
                    {slide.isEnabled !== false ? (
                      <>
                        <Eye className="w-3 h-3" />
                        <span>Enabled</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3 h-3" />
                        <span>Hidden</span>
                      </>
                    )}
                  </button>

                  {draft.slides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteSlide(slide.id)}
                      className="p-1.5 text-[#5D3D30]/60 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      aria-label="Delete slide"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : slide.id)}
                    className="p-1.5 text-[#5D3D30] hover:text-[#3A2B25] cursor-pointer"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="p-5 border-t border-[#E4DACB] space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#5D3D30] mb-1">
                        Kicker / Top Label
                      </label>
                      <input
                        type="text"
                        value={slide.kicker}
                        onChange={(e) => updateSlide(slide.id, { kicker: e.target.value })}
                        className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#5D3D30] mb-1">
                        Headline
                      </label>
                      <input
                        type="text"
                        value={slide.headline}
                        onChange={(e) => updateSlide(slide.id, { headline: e.target.value })}
                        className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-[#5D3D30] mb-1">
                        Slide Indicator Label
                      </label>
                      <input
                        type="text"
                        value={slide.tabTitle}
                        onChange={(e) => updateSlide(slide.id, { tabTitle: e.target.value })}
                        className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-[#5D3D30] mb-1">
                        Subline Highlights (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={slide.subline.join(', ')}
                        onChange={(e) =>
                          updateSlide(slide.id, {
                            subline: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean)
                          })
                        }
                        className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-[#5D3D30] mb-1">
                        Description Paragraph
                      </label>
                      <textarea
                        rows={2}
                        value={slide.description}
                        onChange={(e) => updateSlide(slide.id, { description: e.target.value })}
                        className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#5D3D30] mb-1">
                        Primary Button Text
                      </label>
                      <input
                        type="text"
                        value={slide.primaryCta}
                        onChange={(e) => updateSlide(slide.id, { primaryCta: e.target.value })}
                        className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#5D3D30] mb-1">
                        Secondary Button Text
                      </label>
                      <input
                        type="text"
                        value={slide.secondaryCta}
                        onChange={(e) => updateSlide(slide.id, { secondaryCta: e.target.value })}
                        className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                      />
                    </div>
                  </div>

                  {/* Background Photo Picker */}
                  <div className="pt-3 border-t border-[#E4DACB]/70">
                    <MediaPicker
                      label="Banner Background Photograph"
                      value={slide.image}
                      onChange={(url) => updateSlide(slide.id, { image: url })}
                      mediaAssets={mediaAssets}
                      onAssetUploaded={onAssetUploaded}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSaveAll}
          className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-6 py-2.5 rounded-lg cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#E0B46A]" />
          <span>Save Hero Banner</span>
        </button>
      </div>
    </div>
  );
};
