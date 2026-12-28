import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  FileText,
  CheckCircle2,
  Microscope,
  Scale,
  Award
} from 'lucide-react';
import { SiteSectionsConfig } from '../types';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';
import { SafeImage } from './SafeImage';

interface QualitySectionProps {
  sectionData?: SiteSectionsConfig['quality'];
}

export const QualitySection: React.FC<QualitySectionProps> = ({ sectionData }) => {
  const cfg = sectionData || INITIAL_SITE_SECTIONS.quality;
  const availableTabs = [
    cfg.showFlowTab !== false ? ('flow' as const) : null,
    cfg.showTestingTab !== false ? ('testing' as const) : null,
    cfg.showDocsTab !== false ? ('docs' as const) : null
  ].filter(Boolean) as Array<'flow' | 'testing' | 'docs'>;

  const [activeTab, setActiveTab] = useState<'flow' | 'docs' | 'testing'>(availableTabs[0] || 'flow');

  useEffect(() => {
    if (availableTabs.length > 0 && !availableTabs.includes(activeTab)) {
      setActiveTab(availableTabs[0]);
    }
  }, [cfg.showFlowTab, cfg.showTestingTab, cfg.showDocsTab, activeTab, availableTabs]);

  const steps = cfg.steps && cfg.steps.length > 0 ? cfg.steps : INITIAL_SITE_SECTIONS.quality.steps;
  const docs = cfg.docs && cfg.docs.length > 0 ? cfg.docs : INITIAL_SITE_SECTIONS.quality.docs;

  return (
    <section id="quality" className="py-16 sm:py-24 bg-white relative border-t border-[#E4DACB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#955D3F] mb-2 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#C18A3D]" />
            <span>{cfg.eyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A2B25] tracking-tight">
            {cfg.heading}
          </h2>
          <p className="text-[#5D3D30]/80 text-sm sm:text-base mt-2">
            {cfg.subtitle}
          </p>
        </div>

        {/* Tab Switcher */}
        {availableTabs.length > 0 && (
          <div className="flex justify-center mb-10">
            <div className="inline-flex flex-wrap justify-center bg-[#F3EDE4] p-1.5 rounded-full border border-[#E4DACB] gap-1">
              {cfg.showFlowTab !== false && (
                <button
                  onClick={() => setActiveTab('flow')}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeTab === 'flow'
                      ? 'bg-[#314832] text-white shadow-xs'
                      : 'text-[#5D3D30] hover:text-[#3A2B25]'
                  }`}
                >
                  10-Step Pre-Shipment QC Process
                </button>
              )}
              {cfg.showTestingTab !== false && (
                <button
                  onClick={() => setActiveTab('testing')}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeTab === 'testing'
                      ? 'bg-[#314832] text-white shadow-xs'
                      : 'text-[#5D3D30] hover:text-[#3A2B25]'
                  }`}
                >
                  Laboratory & Testing Scope
                </button>
              )}
              {cfg.showDocsTab !== false && (
                <button
                  onClick={() => setActiveTab('docs')}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeTab === 'docs'
                      ? 'bg-[#314832] text-white shadow-xs'
                      : 'text-[#5D3D30] hover:text-[#3A2B25]'
                  }`}
                >
                  Export Documentation ({docs.length} Dossiers)
                </button>
              )}
            </div>
          </div>
        )}

        {/* TAB 1: 10-Step Pre-Shipment Quality Control Flow */}
        {activeTab === 'flow' && cfg.showFlowTab !== false && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {steps.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-[#FAF8F5] hover:bg-[#F3EDE4] p-5 rounded-2xl border border-[#E4DACB] transition-all hover:border-[#C18A3D] relative group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black font-mono text-[#955D3F]/35 group-hover:text-[#955D3F] transition-colors">
                      {item.step}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#C18A3D]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#3A2B25] mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5D3D30]/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-[#F3EDE4] rounded-2xl border border-[#DFD2C0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#955D3F] shrink-0" />
                <span className="text-[#5D3D30]">
                  Inspections conducted strictly against <strong className="text-[#3A2B25]">ISO 3082, ASTM & ISRI</strong> global standards with independent draft survey and surveyor seal verification.
                </span>
              </div>
              <span className="font-bold text-[#314832] whitespace-nowrap">
                Zero Compromise on Contract Purity
              </span>
            </div>
          </div>
        )}

        {/* TAB 2: Laboratory & Testing Scope */}
        {activeTab === 'testing' && cfg.showTestingTab !== false && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">

            {/* Minerals & Ores Testing */}
            <div className="bg-[#FAF8F5] rounded-3xl border border-[#E4DACB] overflow-hidden flex flex-col">
              <div className="relative h-44 bg-[#3A2B25] overflow-hidden">
                <SafeImage
                  src={cfg.mineralsLabImage || '/assets/images/product-chrome-ore.jpg'}
                  alt="Graded chromite and metallurgical ore stockpiles ready for ISO 3082 sampling"
                  fallbackTitle="Minerals & Ores Laboratory Testing"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/90 via-[#3A2B25]/35 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#E0B46A] shrink-0">
                    <Microscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                      Minerals & Ores Laboratory Testing
                    </h3>
                    <p className="text-xs text-[#F3EDE4]/90">
                      XRF spectrometry, gravimetric & wet chemical analysis
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-7 space-y-4">

              <div className="space-y-2.5">
                {[
                  { param: 'Chemical Composition', desc: 'XRF & wet titration analysis for Fe, SiO₂, Al₂O₃, Mn, CaCO₃, CaO, MgO, etc.' },
                  { param: 'Free Moisture (H₂O)', desc: 'Dry-basis oven determination at 105°C to avoid transporting excess moisture cargo.' },
                  { param: 'Loss on Ignition (LOI)', desc: 'Thermal mass reduction analysis at 1000°C for volatiles and carbonate dissociation.' },
                  { param: 'Particle-Size Distribution', desc: 'Screen sieve testing for lump, fines, oversize and undersize control compliance.' },
                  { param: 'Bulk Density & Angle of Repose', desc: 'Maritime stowage factor calculations for safe vessel stability in bulk holds.' },
                  { param: 'Major & Minor Trace Elements', desc: 'ICP-MS detection for phosphorus, sulfur, alkalis, titanium, and heavy metals.' },
                  { param: 'Foreign Matter & Sieve Residue', desc: 'Magnetic separation and physical impurity screening protocols.' }
                ].map((t, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-[#E4DACB] flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#314832] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-[#3A2B25]">{t.param}: </span>
                      <span className="text-xs text-[#5D3D30]/80">{t.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>

            {/* Metal Scrap Testing */}
            <div className="bg-[#FAF8F5] rounded-3xl border border-[#E4DACB] overflow-hidden flex flex-col">
              <div className="relative h-44 bg-[#3A2B25] overflow-hidden">
                <SafeImage
                  src={cfg.scrapLabImage || '/assets/images/product-metal-scrap-yard.jpg'}
                  alt="Sorted ferrous HMS, copper millberry, and aluminum scrap bays prepared for radiation screening"
                  fallbackTitle="Metal Scrap Verification Protocols"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/90 via-[#3A2B25]/35 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#E0B46A] shrink-0">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                      Metal Scrap Verification Protocols
                    </h3>
                    <p className="text-xs text-[#F3EDE4]/90">
                      ISRI standards, radiation screening & zero-hazard guarantee
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-7 space-y-4">

              <div className="space-y-2.5">
                {[
                  { param: 'Chemical Composition & Metallics', desc: 'Optical emission spectrometry for ferrous and alloy chemistry verification.' },
                  { param: 'Visual & Grade Verification', desc: 'Screening to ensure HMS 1/2, ISRI 211, or clean aluminium/copper conformity.' },
                  { param: 'Size & Weight Profile', desc: 'Dimensions compliant with furnace charging door constraints (max 1.5m x 0.5m).' },
                  { param: 'Foreign Material & Slag', desc: 'Zero non-metallic slag inclusions, concrete residue, or dirt.' },
                  { param: 'Non-Metallic Contamination', desc: 'Separation of plastics, rubber, dirt, and combustible residues.' },
                  { param: 'Moisture & Hydrocarbons', desc: 'Strict absence of explosive trapped fluids, sealed cylinders, or free oil.' },
                  { param: 'Radiation Screening', desc: '100% dosimeter portal scan and handheld gamma inspection (Certificate of 0.00 μSv/h).' }
                ].map((t, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-[#E4DACB] flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#665D2B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-[#3A2B25]">{t.param}: </span>
                      <span className="text-xs text-[#5D3D30]/80">{t.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: Export Documentation List */}
        {activeTab === 'docs' && cfg.showDocsTab !== false && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
            {docs.map((doc) => (
              <div 
                key={doc.id}
                className="bg-[#FAF8F5] hover:bg-[#F3EDE4] p-4 rounded-2xl border border-[#E4DACB] hover:border-[#C18A3D] transition-all space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#955D3F] shrink-0" />
                  <h4 className="text-xs sm:text-sm font-bold text-[#3A2B25] leading-snug">
                    {doc.title}
                  </h4>
                </div>
                <p className="text-xs text-[#5D3D30]/75 pl-6 leading-relaxed">
                  {doc.desc}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
