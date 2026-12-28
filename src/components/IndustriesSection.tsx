import React, { useState } from 'react';
import { Factory, Flame, Layers, Building, Grid, Cog, Warehouse } from 'lucide-react';
import { SiteSectionsConfig, IndustryItem } from '../types';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';

interface IndustriesSectionProps {
  sectionData?: SiteSectionsConfig['industries'];
}

const renderIndustryIcon = (iconKey: IndustryItem['iconKey'], selected: boolean) => {
  const cls = `w-7 h-7 ${selected ? 'text-[#E0B46A]' : 'text-[#5D3D30]'}`;
  switch (iconKey) {
    case 'flame':
      return <Flame className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'building':
      return <Building className={cls} />;
    case 'grid':
      return <Grid className={cls} />;
    case 'cog':
      return <Cog className={cls} />;
    case 'warehouse':
      return <Warehouse className={cls} />;
    default:
      return <Factory className={cls} />;
  }
};

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ sectionData }) => {
  const config = sectionData || INITIAL_SITE_SECTIONS.industries;
  const industries = (config.items || []).filter((i) => i.isEnabled !== false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedItem = industries.find((i) => i.id === selectedId) || null;

  if (industries.length === 0) return null;

  return (
    <section id="industries" className="py-16 sm:py-20 bg-white border-t border-[#E4DACB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#955D3F] mb-2 flex items-center justify-center gap-1.5">
            <span className="w-6 h-0.5 bg-[#C18A3D] rounded-full" />
            <span>{config.eyebrow}</span>
            <span className="w-6 h-0.5 bg-[#C18A3D] rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A2B25] tracking-tight">
            {config.heading}
          </h2>
          <p className="text-[#5D3D30]/80 text-sm sm:text-base mt-2">{config.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4">
          {industries.map((ind) => {
            const isSelected = selectedId === ind.id;
            return (
              <div
                key={ind.id}
                onClick={() => setSelectedId(isSelected ? null : ind.id)}
                className={`p-4 rounded-2xl flex flex-col items-center text-center transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#5D3D30] text-white shadow-md border-[#3A2B25] scale-105'
                    : 'bg-[#F3EDE4] hover:bg-[#EAE0D2] text-[#3A2B25] border-[#E4DACB] hover:shadow-xs'
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-colors ${
                    isSelected ? 'bg-[#3A2B25]/70' : 'bg-white shadow-2xs'
                  }`}
                >
                  {renderIndustryIcon(ind.iconKey, isSelected)}
                </div>

                <h3
                  className={`text-xs sm:text-sm font-bold leading-snug ${
                    isSelected ? 'text-white' : 'text-[#3A2B25]'
                  }`}
                >
                  {ind.name}
                </h3>
              </div>
            );
          })}
        </div>

        {selectedItem && (
          <div className="mt-8 p-6 bg-[#FAF8F5] rounded-2xl border border-[#C18A3D]/45 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#955D3F]">
                  Industrial Supply Profile
                </span>
                <h4 className="text-xl font-bold text-[#3A2B25]">{selectedItem.name}</h4>
                <p className="text-xs text-[#5D3D30]/85 mt-1 max-w-2xl">{selectedItem.tagline}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedItem.materials.map((mat, i) => (
                  <span
                    key={i}
                    className="bg-white text-[#314832] border border-[#DFD2C0] text-xs font-semibold px-3 py-1.5 rounded-lg shadow-2xs"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
