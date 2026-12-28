import React from 'react';
import { Layers, ShieldCheck, Globe2, Handshake } from 'lucide-react';
import { SiteSectionsConfig, ValuePillarItem } from '../types';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';

interface ValuePillarsProps {
  sectionData?: SiteSectionsConfig['valuePillars'];
}

const renderPillarIcon = (key: ValuePillarItem['iconKey']) => {
  switch (key) {
    case 'shield':
      return <ShieldCheck className="w-6 h-6 text-[#314832]" />;
    case 'globe':
      return <Globe2 className="w-6 h-6 text-[#955D3F]" />;
    case 'handshake':
      return <Handshake className="w-6 h-6 text-[#665D2B]" />;
    default:
      return <Layers className="w-6 h-6 text-[#5D3D30]" />;
  }
};

export const ValuePillars: React.FC<ValuePillarsProps> = ({ sectionData }) => {
  const config = sectionData || INITIAL_SITE_SECTIONS.valuePillars;
  const pillars = (config.items || []).filter((i) => i.isEnabled !== false);

  if (pillars.length === 0) return null;

  return (
    <section className="bg-white border-y border-[#E4DACB] py-6 sm:py-8 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-3 rounded-2xl transition-all hover:bg-[#FAF8F5]"
            >
              <div className="w-12 h-12 rounded-full bg-[#F3EDE4] flex items-center justify-center shrink-0 border border-[#DFD2C0]">
                {renderPillarIcon(item.iconKey)}
              </div>
              <div>
                <h3 className="text-base font-bold text-[#3A2B25] leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5D3D30]/80 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
