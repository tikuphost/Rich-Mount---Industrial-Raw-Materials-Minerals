import React from 'react';
import { Globe, Truck, ShieldCheck, Users, ArrowRight } from 'lucide-react';
import { SiteSectionsConfig, StatBannerItem } from '../types';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';

interface StatsBannerProps {
  onOpenRFQ: () => void;
  sectionData?: SiteSectionsConfig['statsBanner'];
}

const renderStatIcon = (key: StatBannerItem['iconKey']) => {
  switch (key) {
    case 'truck':
      return <Truck className="w-5 h-5" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5" />;
    case 'users':
      return <Users className="w-5 h-5" />;
    default:
      return <Globe className="w-5 h-5" />;
  }
};

export const StatsBanner: React.FC<StatsBannerProps> = ({ onOpenRFQ, sectionData }) => {
  const config = sectionData || INITIAL_SITE_SECTIONS.statsBanner;
  const activeStats = (config.stats || []).filter((s) => s.isEnabled !== false);

  return (
    <section className="bg-[#314832] text-white relative overflow-hidden py-12 sm:py-16">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C18A3D]/12 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {activeStats.map((stat, idx) => (
              <div
                key={stat.id}
                className="pt-4 sm:pt-0 sm:px-4 text-center sm:text-left flex flex-col items-center sm:items-start"
              >
                <div className="w-10 h-10 rounded-full bg-[#3A2B25]/70 border border-[#C18A3D]/35 flex items-center justify-center mb-2 text-[#E0B46A]">
                  {renderStatIcon(stat.iconKey)}
                </div>
                <span className="text-xs text-[#E6DDD1] font-medium">{stat.label}</span>
                <div
                  className={`font-extrabold mt-0.5 leading-snug ${
                    stat.value.length <= 6
                      ? `text-2xl sm:text-3xl font-mono ${idx === 2 ? 'text-[#E0B46A]' : 'text-white'}`
                      : 'text-sm sm:text-base text-white mt-1'
                  }`}
                >
                  {stat.value}
                </div>
                <span className="text-[11px] text-[#E6DDD1]/75">{stat.sublabel}</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 bg-[#F3EDE4] text-[#3A2B25] p-6 sm:p-7 rounded-3xl border border-[#C18A3D]/55 shadow-xl flex flex-col justify-between space-y-4">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#955D3F] flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#C18A3D]" />
                {config.ctaEyebrow}
              </div>
              <h3 className="text-2xl font-extrabold text-[#3A2B25] leading-tight">
                {config.ctaLine1} <br />
                <span className="text-[#5D3D30]">{config.ctaHighlight}</span>
              </h3>
            </div>

            <div>
              <button
                onClick={onOpenRFQ}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#5D3D30] hover:bg-[#3A2B25] text-white font-bold text-sm px-5 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer group"
              >
                <span>{config.ctaButtonText}</span>
                <ArrowRight className="w-4 h-4 text-[#E0B46A] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
