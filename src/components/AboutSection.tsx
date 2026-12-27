import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/initialData';
import { SafeImage } from './SafeImage';

export const AboutSection: React.FC = () => {
  const [showFullDetails, setShowFullDetails] = useState(false);

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#f8faf8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-6 space-y-6">
            
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center gap-1.5">
                <span>ABOUT US</span>
                <span className="w-6 h-0.5 bg-[#84cc16] rounded-full" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight leading-tight">
                Global Supply of Industrial Minerals & Raw Materials
              </h2>
            </div>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              <strong className="text-slate-900 font-bold">{COMPANY_INFO.name}</strong> is a Government of India–licensed manufacturer and trader established in {COMPANY_INFO.yearEstablished}, serving domestic and global markets with industrial raw materials, minerals, metals, and scrap.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Our sourcing network enables us to offer materials in <strong className="text-[#093c23] font-semibold">bulk, containerized, and vessel quantities</strong>, subject to availability and buyer specifications. All materials can be supplied against <strong className="text-slate-900 font-semibold">buyer-approved specifications, inspection requirements, and applicable international trade standards</strong>.
            </p>

            {/* Corporate Profile Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-3">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 font-semibold block uppercase text-[10px]">Nature of Business</span>
                  <span className="font-bold text-slate-800">Manufacture & Trading</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block uppercase text-[10px]">GST Number</span>
                  <span className="font-bold text-emerald-800 font-mono">{COMPANY_INFO.gst}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block uppercase text-[10px]">Year Established</span>
                  <span className="font-bold text-slate-800">{COMPANY_INFO.yearEstablished} (Active Export)</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block uppercase text-[10px]">Global Web Portal</span>
                  <a href={`https://${COMPANY_INFO.website}`} target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-700 hover:underline inline-flex items-center gap-1">
                    {COMPANY_INFO.website}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                <span className="font-semibold text-slate-700">Brands & Divisions:</span>
                <span className="bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded-md font-medium text-[11px]">Iron Ore & Ores</span>
                <span className="bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded-md font-medium text-[11px]">Biomass Fuel</span>
                <span className="bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded-md font-medium text-[11px]">Spices Export</span>
                <span className="bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded-md font-medium text-[11px]">FMCG Products</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={() => setShowFullDetails(!showFullDetails)}
                className="inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white font-bold text-sm px-6 py-3 rounded-full transition-all shadow-sm hover:shadow-md cursor-pointer group"
              >
                <span>{showFullDetails ? 'Hide Detailed Profile' : 'Learn More About Us'}</span>
                <ArrowRight className="w-4 h-4 text-lime-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Extended information collapse */}
            {showFullDetails && (
              <div className="bg-white rounded-2xl p-6 border border-emerald-200 shadow-sm space-y-4 animate-fadeIn text-xs text-slate-600">
                <h4 className="font-bold text-slate-900 text-sm">Rich-Mount Operational Footprint</h4>
                <p>
                  With primary administrative headquarters in Alleppey, Kerala and heavy biomass manufacturing facilities in Davanagere, Karnataka, Rich-Mount operates integrated logistics connecting mining concessions in Karnataka, Odisha, and Rajasthan directly to major maritime gateway ports including Mangalore, Cochin, Chennai, Haldia, and Mundra.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                    <span className="font-bold text-[#093c23] block text-xs">Registered Head Office</span>
                    <span className="text-slate-600 text-[11px]">Alleppey, Kerala, India</span>
                  </div>
                  <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                    <span className="font-bold text-[#093c23] block text-xs">Biomass Production Facility</span>
                    <span className="text-slate-600 text-[11px]">Davanagere, Karnataka, India</span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Right Visual (Ship at mineral export berth + Quote card matching screenshot) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
              
              {/* International bulk vessel at berth */}
              <SafeImage
                src="/assets/images/hero-maritime-export-port.jpg"
                alt="Bulk mineral vessel cargo loading at maritime seaport terminal"
                fallbackTitle="Rich-Mount Maritime Export Operations"
                className="w-full h-[400px] sm:h-[460px] object-cover"
              />

              {/* Dark tint gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#093c23]/80 via-black/30 to-transparent" />

              {/* Quote Block matching screenshot exactly */}
              <div className="absolute top-6 left-6 right-6 sm:max-w-md bg-[#093c23]/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-emerald-500/30 text-white shadow-xl">
                <span className="text-4xl sm:text-5xl font-serif text-lime-400 leading-none block mb-1">
                  “
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white">
                  Trusted Materials <br />
                  for a Stronger, <br />
                  <span className="text-lime-300">Sustainable World.</span>
                </h3>
                <div className="w-12 h-1 bg-lime-400 rounded-full mt-4" />
              </div>

              {/* Bottom statistics strip */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-xs p-3.5 rounded-xl border border-white/10 flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-lime-400" />
                  <span className="font-semibold">Vessel Charter & Container Loading</span>
                </div>
                <span className="text-emerald-300 font-mono text-[11px]">
                  FOB / CFR / CIF Incoterms
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
