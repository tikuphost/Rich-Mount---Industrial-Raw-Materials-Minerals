import React, { useState, useEffect } from 'react';
import { Save, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { SiteSectionsConfig, MediaAsset } from '../../types';
import { MediaPicker } from './MediaPicker';

export type EditableSectionTab =
  | 'valuePillars'
  | 'about'
  | 'industries'
  | 'statsBanner'
  | 'quality'
  | 'globalTrade'
  | 'whyUs'
  | 'rfq'
  | 'footer'
  | 'chatWidget';

const SECTION_TABS: { id: EditableSectionTab; label: string }[] = [
  { id: 'valuePillars', label: 'Value Pillars' },
  { id: 'about', label: 'About Us' },
  { id: 'industries', label: 'Key Industries We Serve' },
  { id: 'statsBanner', label: 'Stats & CTA Banner' },
  { id: 'quality', label: 'Quality & QC' },
  { id: 'globalTrade', label: 'Global Trade' },
  { id: 'whyUs', label: 'Why Buy From Us' },
  { id: 'rfq', label: 'Request a Quote (RFQ)' },
  { id: 'footer', label: 'Footer' },
  { id: 'chatWidget', label: 'Trade Desk Chat Widget' }
];

interface SiteSectionsManagerProps {
  sections: SiteSectionsConfig;
  initialTab?: EditableSectionTab;
  onSaveSection: <K extends keyof SiteSectionsConfig>(
    key: K,
    websiteName: string,
    data: SiteSectionsConfig[K]
  ) => void;
  mediaAssets?: MediaAsset[];
  onAssetUploaded?: (asset: MediaAsset) => void;
  onNotify: (msg: string) => void;
}

export const SiteSectionsManager: React.FC<SiteSectionsManagerProps> = ({
  sections,
  initialTab = 'about',
  onSaveSection,
  mediaAssets,
  onAssetUploaded,
  onNotify
}) => {
  const [activeTab, setActiveTab] = useState<EditableSectionTab>(initialTab);
  const [draft, setDraft] = useState<SiteSectionsConfig>(sections);

  useEffect(() => {
    setDraft(sections);
  }, [sections]);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  const currentTabMeta = SECTION_TABS.find((t) => t.id === activeTab) || SECTION_TABS[0];

  const handleSaveCurrent = () => {
    onSaveSection(activeTab, currentTabMeta.label, draft[activeTab]);
    onNotify(`Saved "${currentTabMeta.label}" section to SQL database.`);
  };

  const renderSectionEnableBar = (key: EditableSectionTab, label: string) => {
    const enabled = draft[key].isEnabled !== false;
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FAF8F5] border border-[#E4DACB]">
        <div>
          <span className="text-sm font-bold text-[#3A2B25]">{label}</span>
          <span className="block text-xs text-[#5D3D30]/75">
            {enabled ? 'Currently visible on your live website.' : 'Currently hidden from website visitors.'}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            setDraft((prev) => ({
              ...prev,
              [key]: { ...prev[key], isEnabled: !enabled }
            }))
          }
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
            enabled ? 'bg-[#314832] text-white' : 'bg-[#DFD2C0] text-[#5D3D30]'
          }`}
        >
          {enabled ? <Eye className="w-3.5 h-3.5 text-[#E0B46A]" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{enabled ? 'Section Enabled' : 'Section Disabled'}</span>
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#3A2B25]">{currentTabMeta.label}</h2>
          <p className="text-sm text-[#5D3D30]/75 mt-0.5">
            Edit headlines, descriptions, photos, and enable/disable individual items for every section of your website.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveCurrent}
          className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-5 py-2.5 rounded-lg cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <Save className="w-4 h-4 text-[#E0B46A]" />
          <span>Save {currentTabMeta.label}</span>
        </button>
      </div>

      {/* Section Picker Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-white p-2.5 rounded-xl border border-[#E4DACB]">
        {SECTION_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const isSecEnabled = draft[tab.id]?.isEnabled !== false;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#314832] text-white'
                  : 'text-[#5D3D30] hover:bg-[#F3EDE4] hover:text-[#3A2B25]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isSecEnabled ? (isActive ? 'bg-[#E0B46A]' : 'bg-[#314832]') : 'bg-[#DFD2C0]'
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* TAB: VALUE PILLARS                                                */}
      {/* ================================================================= */}
      {activeTab === 'valuePillars' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
          {renderSectionEnableBar('valuePillars', 'Value Pillars')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {draft.valuePillars.items.map((item, idx) => (
              <div key={item.id} className="p-4 rounded-xl border border-[#E4DACB] bg-[#FAF8F5] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#314832]">Pillar #{idx + 1}</span>
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5D3D30] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.isEnabled !== false}
                      onChange={(e) => {
                        const next = [...draft.valuePillars.items];
                        next[idx] = { ...next[idx], isEnabled: e.target.checked };
                        setDraft({ ...draft, valuePillars: { ...draft.valuePillars, items: next } });
                      }}
                      className="accent-[#314832]"
                    />
                    <span>Enabled</span>
                  </label>
                </div>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => {
                    const next = [...draft.valuePillars.items];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setDraft({ ...draft, valuePillars: { ...draft.valuePillars, items: next } });
                  }}
                  placeholder="Title"
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
                <input
                  type="text"
                  value={item.desc}
                  onChange={(e) => {
                    const next = [...draft.valuePillars.items];
                    next[idx] = { ...next[idx], desc: e.target.value };
                    setDraft({ ...draft, valuePillars: { ...draft.valuePillars, items: next } });
                  }}
                  placeholder="Short description"
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB: ABOUT US                                                     */}
      {/* ================================================================= */}
      {activeTab === 'about' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
          {renderSectionEnableBar('about', 'About Us')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Eyebrow Label</label>
              <input
                type="text"
                value={draft.about.eyebrow}
                onChange={(e) => setDraft({ ...draft, about: { ...draft.about, eyebrow: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Main Heading</label>
              <input
                type="text"
                value={draft.about.heading}
                onChange={(e) => setDraft({ ...draft, about: { ...draft.about, heading: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Lead Paragraph (follows Company Name)</label>
              <textarea
                rows={2}
                value={draft.about.paragraph1}
                onChange={(e) => setDraft({ ...draft, about: { ...draft.about, paragraph1: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Second Paragraph</label>
              <textarea
                rows={2}
                value={draft.about.paragraph2}
                onChange={(e) => setDraft({ ...draft, about: { ...draft.about, paragraph2: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Operational Footprint Note</label>
              <textarea
                rows={2}
                value={draft.about.operationalFootprint}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, operationalFootprint: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Brands List (comma-separated)</label>
              <input
                type="text"
                value={draft.about.brands.join(', ')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    about: {
                      ...draft.about,
                      brands: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean)
                    }
                  })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Highlight Quote Ending</label>
              <input
                type="text"
                value={draft.about.quoteHighlight}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, quoteHighlight: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#E4DACB]">
            <MediaPicker
              label="About Us Visual Banner Photo"
              value={draft.about.image}
              onChange={(url) => setDraft({ ...draft, about: { ...draft.about, image: url } })}
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB: KEY INDUSTRIES WE SERVE                                      */}
      {/* ================================================================= */}
      {activeTab === 'industries' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
          {renderSectionEnableBar('industries', 'Key Industries We Serve')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Eyebrow Label</label>
              <input
                type="text"
                value={draft.industries.eyebrow}
                onChange={(e) =>
                  setDraft({ ...draft, industries: { ...draft.industries, eyebrow: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Heading</label>
              <input
                type="text"
                value={draft.industries.heading}
                onChange={(e) =>
                  setDraft({ ...draft, industries: { ...draft.industries, heading: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Subtitle</label>
              <input
                type="text"
                value={draft.industries.subtitle}
                onChange={(e) =>
                  setDraft({ ...draft, industries: { ...draft.industries, subtitle: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#E4DACB]">
            {draft.industries.items.map((ind, idx) => (
              <div key={ind.id} className="p-4 rounded-xl border border-[#E4DACB] bg-[#FAF8F5] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#314832]">{ind.name}</span>
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5D3D30] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ind.isEnabled !== false}
                      onChange={(e) => {
                        const next = [...draft.industries.items];
                        next[idx] = { ...next[idx], isEnabled: e.target.checked };
                        setDraft({ ...draft, industries: { ...draft.industries, items: next } });
                      }}
                      className="accent-[#314832]"
                    />
                    <span>Enabled</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={ind.name}
                    onChange={(e) => {
                      const next = [...draft.industries.items];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setDraft({ ...draft, industries: { ...draft.industries, items: next } });
                    }}
                    placeholder="Industry Name"
                    className="bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  />
                  <input
                    type="text"
                    value={ind.materials.join(', ')}
                    onChange={(e) => {
                      const next = [...draft.industries.items];
                      next[idx] = {
                        ...next[idx],
                        materials: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean)
                      };
                      setDraft({ ...draft, industries: { ...draft.industries, items: next } });
                    }}
                    placeholder="Materials (comma-separated)"
                    className="bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  />
                  <input
                    type="text"
                    value={ind.tagline}
                    onChange={(e) => {
                      const next = [...draft.industries.items];
                      next[idx] = { ...next[idx], tagline: e.target.value };
                      setDraft({ ...draft, industries: { ...draft.industries, items: next } });
                    }}
                    placeholder="Operational description"
                    className="md:col-span-2 bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB: STATS & CTA BANNER                                           */}
      {/* ================================================================= */}
      {activeTab === 'statsBanner' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
          {renderSectionEnableBar('statsBanner', 'Stats & CTA Banner')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {draft.statsBanner.stats.map((stat, idx) => (
              <div key={stat.id} className="p-4 rounded-xl border border-[#E4DACB] bg-[#FAF8F5] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#314832]">Stat Card #{idx + 1}</span>
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5D3D30] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={stat.isEnabled !== false}
                      onChange={(e) => {
                        const next = [...draft.statsBanner.stats];
                        next[idx] = { ...next[idx], isEnabled: e.target.checked };
                        setDraft({ ...draft, statsBanner: { ...draft.statsBanner, stats: next } });
                      }}
                      className="accent-[#314832]"
                    />
                    <span>Enabled</span>
                  </label>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => {
                      const next = [...draft.statsBanner.stats];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setDraft({ ...draft, statsBanner: { ...draft.statsBanner, stats: next } });
                    }}
                    placeholder="Label"
                    className="bg-white border border-[#DFD2C0] rounded px-2.5 py-1.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  />
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => {
                      const next = [...draft.statsBanner.stats];
                      next[idx] = { ...next[idx], value: e.target.value };
                      setDraft({ ...draft, statsBanner: { ...draft.statsBanner, stats: next } });
                    }}
                    placeholder="Value"
                    className="bg-white border border-[#DFD2C0] rounded px-2.5 py-1.5 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  />
                  <input
                    type="text"
                    value={stat.sublabel}
                    onChange={(e) => {
                      const next = [...draft.statsBanner.stats];
                      next[idx] = { ...next[idx], sublabel: e.target.value };
                      setDraft({ ...draft, statsBanner: { ...draft.statsBanner, stats: next } });
                    }}
                    placeholder="Sublabel"
                    className="bg-white border border-[#DFD2C0] rounded px-2.5 py-1.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#E4DACB]">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">CTA Eyebrow</label>
              <input
                type="text"
                value={draft.statsBanner.ctaEyebrow}
                onChange={(e) =>
                  setDraft({ ...draft, statsBanner: { ...draft.statsBanner, ctaEyebrow: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">CTA Button Text</label>
              <input
                type="text"
                value={draft.statsBanner.ctaButtonText}
                onChange={(e) =>
                  setDraft({ ...draft, statsBanner: { ...draft.statsBanner, ctaButtonText: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">CTA Headline Line 1</label>
              <input
                type="text"
                value={draft.statsBanner.ctaLine1}
                onChange={(e) =>
                  setDraft({ ...draft, statsBanner: { ...draft.statsBanner, ctaLine1: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">CTA Highlight Line 2</label>
              <input
                type="text"
                value={draft.statsBanner.ctaHighlight}
                onChange={(e) =>
                  setDraft({ ...draft, statsBanner: { ...draft.statsBanner, ctaHighlight: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB: QUALITY & QC                                                 */}
      {/* ================================================================= */}
      {activeTab === 'quality' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
          {renderSectionEnableBar('quality', 'Quality & QC')}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <label className="flex items-center justify-between p-3 rounded-lg bg-[#FAF8F5] border border-[#E4DACB] text-xs font-semibold text-[#3A2B25] cursor-pointer">
              <span>Show 10-Step QC Tab</span>
              <input
                type="checkbox"
                checked={draft.quality.showFlowTab !== false}
                onChange={(e) =>
                  setDraft({ ...draft, quality: { ...draft.quality, showFlowTab: e.target.checked } })
                }
                className="accent-[#314832]"
              />
            </label>
            <label className="flex items-center justify-between p-3 rounded-lg bg-[#FAF8F5] border border-[#E4DACB] text-xs font-semibold text-[#3A2B25] cursor-pointer">
              <span>Show Lab Testing Tab</span>
              <input
                type="checkbox"
                checked={draft.quality.showTestingTab !== false}
                onChange={(e) =>
                  setDraft({ ...draft, quality: { ...draft.quality, showTestingTab: e.target.checked } })
                }
                className="accent-[#314832]"
              />
            </label>
            <label className="flex items-center justify-between p-3 rounded-lg bg-[#FAF8F5] border border-[#E4DACB] text-xs font-semibold text-[#3A2B25] cursor-pointer">
              <span>Show Export Docs Tab</span>
              <input
                type="checkbox"
                checked={draft.quality.showDocsTab !== false}
                onChange={(e) =>
                  setDraft({ ...draft, quality: { ...draft.quality, showDocsTab: e.target.checked } })
                }
                className="accent-[#314832]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Eyebrow Label</label>
              <input
                type="text"
                value={draft.quality.eyebrow}
                onChange={(e) =>
                  setDraft({ ...draft, quality: { ...draft.quality, eyebrow: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Heading</label>
              <input
                type="text"
                value={draft.quality.heading}
                onChange={(e) =>
                  setDraft({ ...draft, quality: { ...draft.quality, heading: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Subtitle</label>
              <textarea
                rows={2}
                value={draft.quality.subtitle}
                onChange={(e) =>
                  setDraft({ ...draft, quality: { ...draft.quality, subtitle: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>

          <div className="space-y-4 pt-3 border-t border-[#E4DACB]">
            <MediaPicker
              label="Minerals & Ores Testing Card Photo"
              value={draft.quality.mineralsLabImage}
              onChange={(url) =>
                setDraft({ ...draft, quality: { ...draft.quality, mineralsLabImage: url } })
              }
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
            />
            <MediaPicker
              label="Metal Scrap Verification Card Photo"
              value={draft.quality.scrapLabImage}
              onChange={(url) =>
                setDraft({ ...draft, quality: { ...draft.quality, scrapLabImage: url } })
              }
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB: GLOBAL TRADE                                                 */}
      {/* ================================================================= */}
      {activeTab === 'globalTrade' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
          {renderSectionEnableBar('globalTrade', 'Global Trade')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Eyebrow Label</label>
              <input
                type="text"
                value={draft.globalTrade.eyebrow}
                onChange={(e) =>
                  setDraft({ ...draft, globalTrade: { ...draft.globalTrade, eyebrow: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Heading</label>
              <input
                type="text"
                value={draft.globalTrade.heading}
                onChange={(e) =>
                  setDraft({ ...draft, globalTrade: { ...draft.globalTrade, heading: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Subtitle</label>
              <textarea
                rows={2}
                value={draft.globalTrade.subtitle}
                onChange={(e) =>
                  setDraft({ ...draft, globalTrade: { ...draft.globalTrade, subtitle: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Indian Gateway Ports</label>
              <input
                type="text"
                value={draft.globalTrade.gatewayPortsCount}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    globalTrade: { ...draft.globalTrade, gatewayPortsCount: e.target.value }
                  })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-mono font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Buyer Countries</label>
              <input
                type="text"
                value={draft.globalTrade.buyerCountriesCount}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    globalTrade: { ...draft.globalTrade, buyerCountriesCount: e.target.value }
                  })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-mono font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Max Single Parcel</label>
              <input
                type="text"
                value={draft.globalTrade.maxParcelCapacity}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    globalTrade: { ...draft.globalTrade, maxParcelCapacity: e.target.value }
                  })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-mono font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>

          {/* Commercial Export Matrix Rows */}
          <div className="space-y-2.5 pt-3 border-t border-[#E4DACB]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#3A2B25]">Commercial Export Supply Parameters</span>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    globalTrade: {
                      ...draft.globalTrade,
                      exportMatrix: [...draft.globalTrade.exportMatrix, { label: '', value: '' }]
                    }
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#314832] bg-[#F3EDE4] hover:bg-[#EAE0D2] border border-[#DFD2C0] px-2.5 py-1 rounded cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Row</span>
              </button>
            </div>
            {draft.globalTrade.exportMatrix.map((row, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={row.label}
                  onChange={(e) => {
                    const next = [...draft.globalTrade.exportMatrix];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setDraft({ ...draft, globalTrade: { ...draft.globalTrade, exportMatrix: next } });
                  }}
                  placeholder="Parameter"
                  className="col-span-4 bg-white border border-[#DFD2C0] rounded px-2.5 py-1.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
                <input
                  type="text"
                  value={row.value}
                  onChange={(e) => {
                    const next = [...draft.globalTrade.exportMatrix];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setDraft({ ...draft, globalTrade: { ...draft.globalTrade, exportMatrix: next } });
                  }}
                  placeholder="Value"
                  className="col-span-7 bg-white border border-[#DFD2C0] rounded px-2.5 py-1.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = draft.globalTrade.exportMatrix.filter((_, i) => i !== idx);
                    setDraft({ ...draft, globalTrade: { ...draft.globalTrade, exportMatrix: next } });
                  }}
                  className="col-span-1 p-1.5 text-[#5D3D30]/60 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-3 border-t border-[#E4DACB]">
            <MediaPicker
              label="Bulk Vessel Charters Card Photo"
              value={draft.globalTrade.bulkVesselImage}
              onChange={(url) =>
                setDraft({ ...draft, globalTrade: { ...draft.globalTrade, bulkVesselImage: url } })
              }
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
            />
            <MediaPicker
              label="20ft Heavy-Duty FCL Card Photo"
              value={draft.globalTrade.containerFreightImage}
              onChange={(url) =>
                setDraft({ ...draft, globalTrade: { ...draft.globalTrade, containerFreightImage: url } })
              }
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB: WHY BUY FROM US                                              */}
      {/* ================================================================= */}
      {activeTab === 'whyUs' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
          {renderSectionEnableBar('whyUs', 'Why Buy From Us')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Eyebrow Label</label>
              <input
                type="text"
                value={draft.whyUs.eyebrow}
                onChange={(e) => setDraft({ ...draft, whyUs: { ...draft.whyUs, eyebrow: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Heading</label>
              <input
                type="text"
                value={draft.whyUs.heading}
                onChange={(e) => setDraft({ ...draft, whyUs: { ...draft.whyUs, heading: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Subtitle</label>
              <input
                type="text"
                value={draft.whyUs.subtitle}
                onChange={(e) => setDraft({ ...draft, whyUs: { ...draft.whyUs, subtitle: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E4DACB]">
            {draft.whyUs.items.map((item, idx) => (
              <div key={item.id} className="p-4 rounded-xl border border-[#E4DACB] bg-[#FAF8F5] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#314832]">Benefit #{idx + 1}</span>
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5D3D30] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.isEnabled !== false}
                      onChange={(e) => {
                        const next = [...draft.whyUs.items];
                        next[idx] = { ...next[idx], isEnabled: e.target.checked };
                        setDraft({ ...draft, whyUs: { ...draft.whyUs, items: next } });
                      }}
                      className="accent-[#314832]"
                    />
                    <span>Enabled</span>
                  </label>
                </div>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => {
                    const next = [...draft.whyUs.items];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setDraft({ ...draft, whyUs: { ...draft.whyUs, items: next } });
                  }}
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
                <textarea
                  rows={2}
                  value={item.desc}
                  onChange={(e) => {
                    const next = [...draft.whyUs.items];
                    next[idx] = { ...next[idx], desc: e.target.value };
                    setDraft({ ...draft, whyUs: { ...draft.whyUs, items: next } });
                  }}
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB: REQUEST A QUOTE (RFQ)                                        */}
      {/* ================================================================= */}
      {activeTab === 'rfq' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-4">
          {renderSectionEnableBar('rfq', 'Request a Quote (RFQ)')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Eyebrow Label</label>
              <input
                type="text"
                value={draft.rfq.eyebrow}
                onChange={(e) => setDraft({ ...draft, rfq: { ...draft.rfq, eyebrow: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Heading</label>
              <input
                type="text"
                value={draft.rfq.heading}
                onChange={(e) => setDraft({ ...draft, rfq: { ...draft.rfq, heading: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Subtitle</label>
              <textarea
                rows={2}
                value={draft.rfq.subtitle}
                onChange={(e) => setDraft({ ...draft, rfq: { ...draft.rfq, subtitle: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB: FOOTER                                                       */}
      {/* ================================================================= */}
      {activeTab === 'footer' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-4">
          {renderSectionEnableBar('footer', 'Footer')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Top Slogan Strip</label>
              <input
                type="text"
                value={draft.footer.sloganEyebrow}
                onChange={(e) =>
                  setDraft({ ...draft, footer: { ...draft.footer, sloganEyebrow: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Slogan Main Heading</label>
              <input
                type="text"
                value={draft.footer.sloganHeading}
                onChange={(e) =>
                  setDraft({ ...draft, footer: { ...draft.footer, sloganHeading: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Brand Motto Text</label>
              <input
                type="text"
                value={draft.footer.motto}
                onChange={(e) => setDraft({ ...draft, footer: { ...draft.footer, motto: e.target.value } })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#3A2B25] cursor-pointer">
            <input
              type="checkbox"
              checked={draft.footer.showMotto !== false}
              onChange={(e) =>
                setDraft({ ...draft, footer: { ...draft.footer, showMotto: e.target.checked } })
              }
              className="accent-[#314832]"
            />
            <span>Show Brand Motto next to Social Media Icons in Footer</span>
          </label>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB: TRADE DESK CHAT WIDGET                                       */}
      {/* ================================================================= */}
      {activeTab === 'chatWidget' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-4">
          {renderSectionEnableBar('chatWidget', 'Trade Desk Chat Widget')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Chat Header Title</label>
              <input
                type="text"
                value={draft.chatWidget.title}
                onChange={(e) =>
                  setDraft({ ...draft, chatWidget: { ...draft.chatWidget, title: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-bold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Chat Subtitle</label>
              <input
                type="text"
                value={draft.chatWidget.subtitle}
                onChange={(e) =>
                  setDraft({ ...draft, chatWidget: { ...draft.chatWidget, subtitle: e.target.value } })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Welcome Message</label>
              <textarea
                rows={3}
                value={draft.chatWidget.welcomeMessage}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    chatWidget: { ...draft.chatWidget, welcomeMessage: e.target.value }
                  })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSaveCurrent}
          className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-6 py-2.5 rounded-lg cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#E0B46A]" />
          <span>Save {currentTabMeta.label}</span>
        </button>
      </div>
    </div>
  );
};
