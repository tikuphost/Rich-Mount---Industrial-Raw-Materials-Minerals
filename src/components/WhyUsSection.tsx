import React from 'react';
import {
  Target,
  Sliders,
  CheckCircle,
  Repeat,
  FileCheck2,
  TrendingDown
} from 'lucide-react';
import { SiteSectionsConfig, WhyUsPillarItem } from '../types';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';

interface WhyUsSectionProps {
  sectionData?: SiteSectionsConfig['whyUs'];
}

const renderPillarIcon = (key: WhyUsPillarItem['iconKey']) => {
  switch (key) {
    case 'target':
      return <Target className="w-6 h-6 text-[#955D3F]" />;
    case 'sliders':
      return <Sliders className="w-6 h-6 text-[#314832]" />;
    case 'check':
      return <CheckCircle className="w-6 h-6 text-[#665D2B]" />;
    case 'repeat':
      return <Repeat className="w-6 h-6 text-[#5D3D30]" />;
    case 'file':
      return <FileCheck2 className="w-6 h-6 text-[#955D3F]" />;
    case 'trending':
      return <TrendingDown className="w-6 h-6 text-[#314832]" />;
    default:
      return <CheckCircle className="w-6 h-6 text-[#665D2B]" />;
  }
};

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ sectionData }) => {
  const cfg = sectionData || INITIAL_SITE_SECTIONS.whyUs;
  const visiblePillars = (cfg.items || []).filter((item) => item.isEnabled !== false);

  if (visiblePillars.length === 0) return null;

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-white border-t border-[#E4DACB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#955D3F] mb-2 flex items-center justify-center gap-1.5">
            <span className="w-6 h-0.5 bg-[#C18A3D] rounded-full" />
            <span>{cfg.eyebrow}</span>
            <span className="w-6 h-0.5 bg-[#C18A3D] rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A2B25] tracking-tight">
            {cfg.heading}
          </h2>
          <p className="text-[#5D3D30]/80 text-sm sm:text-base mt-2">
            {cfg.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {visiblePillars.map((item) => (
            <div
              key={item.id}
              className="bg-[#FAF8F5] hover:bg-[#F3EDE4] p-6 sm:p-7 rounded-3xl border border-[#E4DACB] transition-all hover:border-[#C18A3D]/60 hover:shadow-md flex flex-col justify-between space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#F3EDE4] flex items-center justify-center shrink-0 border border-[#DFD2C0]">
                {renderPillarIcon(item.iconKey)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#3A2B25] mb-1.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5D3D30]/85 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
