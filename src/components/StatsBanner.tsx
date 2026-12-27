import React from 'react';
import { Globe, Truck, ShieldCheck, Users, ArrowRight, Sparkles } from 'lucide-react';

interface StatsBannerProps {
  onOpenRFQ: () => void;
}

export const StatsBanner: React.FC<StatsBannerProps> = ({ onOpenRFQ }) => {
  return (
    <section className="bg-[#093c23] text-white relative overflow-hidden py-12 sm:py-16">
      
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Stats Grid (4 items matching screenshot) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-emerald-800/60">
            
            {/* Stat 1 */}
            <div className="pt-4 sm:pt-0 sm:px-4 text-center sm:text-left flex flex-col items-center sm:items-start">
              <div className="w-10 h-10 rounded-full bg-emerald-800/80 flex items-center justify-center mb-2 text-lime-400">
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-xs text-emerald-200 font-medium">Global Reach</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono mt-0.5">
                30+
              </div>
              <span className="text-[11px] text-emerald-300/80">Countries Served</span>
            </div>

            {/* Stat 2 */}
            <div className="pt-4 sm:pt-0 sm:px-4 text-center sm:text-left flex flex-col items-center sm:items-start">
              <div className="w-10 h-10 rounded-full bg-emerald-800/80 flex items-center justify-center mb-2 text-lime-400">
                <Truck className="w-5 h-5" />
              </div>
              <span className="text-xs text-emerald-200 font-medium">Flexible Supply</span>
              <div className="text-sm sm:text-base font-bold text-white mt-1 leading-snug">
                Bulk, Containerized
              </div>
              <span className="text-[11px] text-emerald-300/80">& Vessel Quantities</span>
            </div>

            {/* Stat 3 */}
            <div className="pt-4 sm:pt-0 sm:px-4 text-center sm:text-left flex flex-col items-center sm:items-start">
              <div className="w-10 h-10 rounded-full bg-emerald-800/80 flex items-center justify-center mb-2 text-lime-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xs text-emerald-200 font-medium">Quality Focus</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-lime-300 font-mono mt-0.5">
                100%
              </div>
              <span className="text-[11px] text-emerald-300/80">Compliance Driven</span>
            </div>

            {/* Stat 4 */}
            <div className="pt-4 sm:pt-0 sm:px-4 text-center sm:text-left flex flex-col items-center sm:items-start">
              <div className="w-10 h-10 rounded-full bg-emerald-800/80 flex items-center justify-center mb-2 text-lime-400">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-xs text-emerald-200 font-medium">Trusted Partner</span>
              <div className="text-sm sm:text-base font-bold text-white mt-1 leading-snug">
                Long-term
              </div>
              <span className="text-[11px] text-emerald-300/80">Business Relationships</span>
            </div>

          </div>

          {/* Right CTA Card matching screenshot */}
          <div className="lg:col-span-4 bg-[#dcfce7] text-[#093c23] p-6 sm:p-7 rounded-3xl border border-emerald-300 shadow-xl flex flex-col justify-between space-y-4">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803d] flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                LET'S WORK TOGETHER
              </div>
              <h3 className="text-2xl font-extrabold text-[#093c23] leading-tight">
                Reliable Supply. <br />
                <span className="text-[#15803d]">Sustainable Growth.</span>
              </h3>
            </div>

            <div>
              <button
                onClick={onOpenRFQ}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white font-bold text-sm px-5 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer group"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 text-lime-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
