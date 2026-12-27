import React, { useState } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Search, 
  Sparkles, 
  ExternalLink,
  ClipboardCheck,
  Microscope,
  Scale,
  Award
} from 'lucide-react';
import { QUALITY_DOCS_LIST, PRE_SHIPMENT_STEPS } from '../data/initialData';
import { SafeImage } from './SafeImage';

export const QualitySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flow' | 'docs' | 'testing'>('flow');

  return (
    <section id="quality" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>QUALITY ASSURANCE & TECHNICAL VERIFICATION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight">
            Pre-Shipment Quality Control & Trade Documentation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Every shipment undergoes systematic testing, third-party inspection (SGS, Intertek, Bureau Veritas), and comprehensive compliance documentation before vessel dispatch.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-slate-100 p-1.5 rounded-full border border-slate-200">
            <button
              onClick={() => setActiveTab('flow')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'flow'
                  ? 'bg-[#093c23] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              10-Step Pre-Shipment QC Process
            </button>
            <button
              onClick={() => setActiveTab('testing')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'testing'
                  ? 'bg-[#093c23] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Laboratory & Testing Scope
            </button>
            <button
              onClick={() => setActiveTab('docs')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'docs'
                  ? 'bg-[#093c23] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Export Documentation (15+ Dossiers)
            </button>
          </div>
        </div>

        {/* TAB 1: 10-Step Pre-Shipment Quality Control Flow */}
        {activeTab === 'flow' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PRE_SHIPMENT_STEPS.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-[#f8faf8] hover:bg-emerald-50/70 p-5 rounded-2xl border border-slate-200/80 transition-all hover:border-emerald-300 relative group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black font-mono text-emerald-800/30 group-hover:text-emerald-700 transition-colors">
                      {item.step}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-lime-500" />
                  </div>
                  <h3 className="text-sm font-bold text-[#093c23] mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-emerald-700 shrink-0" />
                <span className="text-slate-700">
                  Inspections conducted strictly against <strong>ISO 3082, ASTM & ISRI</strong> global standards with independent draft survey and surveyor seal verification.
                </span>
              </div>
              <span className="font-bold text-[#093c23] whitespace-nowrap">
                Zero Compromise on Contract Purity
              </span>
            </div>
          </div>
        )}

        {/* TAB 2: Laboratory & Testing Scope */}
        {activeTab === 'testing' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
            
            {/* Minerals & Ores Testing */}
            <div className="bg-[#f8faf8] rounded-3xl border border-emerald-200 overflow-hidden flex flex-col">
              <div className="relative h-44 bg-[#093c23] overflow-hidden">
                <SafeImage
                  src="/assets/images/product-chrome-ore.jpg"
                  alt="Graded chromite and metallurgical ore stockpiles ready for ISO 3082 sampling"
                  fallbackTitle="Minerals & Ores Laboratory Testing"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/30 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-lime-300 shrink-0">
                    <Microscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                      Minerals & Ores Laboratory Testing
                    </h3>
                    <p className="text-xs text-emerald-100/90">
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
                  <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200/80 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-slate-900">{t.param}: </span>
                      <span className="text-xs text-slate-600">{t.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>

            {/* Metal Scrap Testing */}
            <div className="bg-[#f8faf8] rounded-3xl border border-emerald-200 overflow-hidden flex flex-col">
              <div className="relative h-44 bg-[#093c23] overflow-hidden">
                <SafeImage
                  src="/assets/images/product-metal-scrap-yard.jpg"
                  alt="Sorted ferrous HMS, copper millberry, and aluminum scrap bays prepared for radiation screening"
                  fallbackTitle="Metal Scrap Verification Protocols"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/30 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-lime-300 shrink-0">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                      Metal Scrap Verification Protocols
                    </h3>
                    <p className="text-xs text-emerald-100/90">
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
                  <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200/80 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-slate-900">{t.param}: </span>
                      <span className="text-xs text-slate-600">{t.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: Export Documentation List */}
        {activeTab === 'docs' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
            {QUALITY_DOCS_LIST.map((doc) => (
              <div 
                key={doc.id}
                className="bg-[#f8faf8] hover:bg-emerald-50/80 p-4 rounded-2xl border border-slate-200/90 transition-all space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-700 shrink-0" />
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {doc.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-500 pl-6 leading-relaxed">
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
