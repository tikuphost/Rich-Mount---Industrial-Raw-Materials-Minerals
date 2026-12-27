import React, { useState } from 'react';
import { 
  Factory, 
  Flame, 
  Layers, 
  Building, 
  Grid, 
  Cog, 
  Warehouse,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const IndustriesSection: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<number | null>(null);

  const industries = [
    {
      id: 0,
      name: 'Steel Mills',
      icon: <Factory className="w-7 h-7 text-emerald-800" />,
      tagline: 'Integrated steel plants, mini steel mills, EAF/IF, blast furnaces, DRI sponge iron, sinter & pellet plants',
      materials: ['Iron Ore Lumps & Fines', 'DRI Pellets', 'Manganese Ore', 'Limestone Flux', 'Mill Scale']
    },
    {
      id: 1,
      name: 'Foundries',
      icon: <Flame className="w-7 h-7 text-emerald-800" />,
      tagline: 'Iron & steel foundries, non-ferrous casting, moulding sands, desulfurization fluxes',
      materials: ['Quartz Foundry Sand', 'High-grade Manganese', 'Cast Iron Scrap', 'Lime Flux']
    },
    {
      id: 2,
      name: 'Ferroalloy Producers',
      icon: <Layers className="w-7 h-7 text-emerald-800" />,
      tagline: 'High-Carbon Ferro Manganese (HC FeMn), Silico Manganese (SiMn), Charge Chrome & Ferro-Silicon',
      materials: ['Manganese Ore (High Mn/Fe)', 'Quartzite Lumps', 'Chrome Ore', 'Mill Scale']
    },
    {
      id: 3,
      name: 'Cement Plants',
      icon: <Building className="w-7 h-7 text-emerald-800" />,
      tagline: 'Raw meal iron corrector, clinker flux, cement retarders, and kiln alternative fuels',
      materials: ['Limestone (High CaO)', 'Mill Scale (68%+ Total Fe)', 'Gypsum (FGD/Natural)', 'Biomass Fuel']
    },
    {
      id: 4,
      name: 'Refractory Manufacturers',
      icon: <Grid className="w-7 h-7 text-emerald-800" />,
      tagline: 'High-alumina & silica bricks, magnesite-chrome refractories, monolithic castables',
      materials: ['High-Purity Quartz', 'Refractory Chrome Ore', 'Industrial Silica', 'Calcined Minerals']
    },
    {
      id: 5,
      name: 'Mineral Processing Industries',
      icon: <Cog className="w-7 h-7 text-emerald-800" />,
      tagline: 'Beneficiation plants, micronizing facilities, synthetic pigments, and chemical processors',
      materials: ['Quartz Powder & Silica', 'Manganese Concentrate', 'Sea Shell Calcium', 'Biochar']
    },
    {
      id: 6,
      name: 'Manufacturing Companies',
      icon: <Warehouse className="w-7 h-7 text-emerald-800" />,
      tagline: 'Glass container manufacturing, ceramics, solar PV ingot crucibles, paints, and biomass boilers',
      materials: ['Low-Iron Quartz Glass Grade', 'Biomass Pellets & Briquettes', 'FMCG & Agro Commodities']
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center justify-center gap-1.5">
            <span className="w-6 h-0.5 bg-[#84cc16] rounded-full" />
            <span>KEY INDUSTRIES WE SERVE</span>
            <span className="w-6 h-0.5 bg-[#84cc16] rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight">
            Engineered Sourcing for Heavy Manufacturing
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Tailoring chemical purity, physical sizing, and delivery schedules to the exact operational needs of industrial consumers worldwide.
          </p>
        </div>

        {/* Tiles Grid matching the uploaded screenshot */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4">
          {industries.map((ind) => (
            <div
              key={ind.id}
              onClick={() => setSelectedIndustry(selectedIndustry === ind.id ? null : ind.id)}
              className={`p-4 rounded-2xl flex flex-col items-center text-center transition-all duration-200 cursor-pointer border ${
                selectedIndustry === ind.id
                  ? 'bg-emerald-800 text-white shadow-md border-emerald-900 scale-105'
                  : 'bg-[#edf7f0] hover:bg-[#e2f1e6] text-slate-800 border-emerald-100 hover:shadow-xs'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-colors ${
                selectedIndustry === ind.id ? 'bg-emerald-900/60' : 'bg-white shadow-2xs'
              }`}>
                {React.cloneElement(ind.icon, {
                  className: `w-7 h-7 ${selectedIndustry === ind.id ? 'text-lime-300' : 'text-emerald-800'}`
                })}
              </div>

              <h3 className={`text-xs sm:text-sm font-bold leading-snug ${
                selectedIndustry === ind.id ? 'text-white' : 'text-slate-900'
              }`}>
                {ind.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Interactive Industry Details Drawer */}
        {selectedIndustry !== null && (
          <div className="mt-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-200 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                  Industrial Supply Profile
                </span>
                <h4 className="text-xl font-bold text-[#093c23]">
                  {industries[selectedIndustry].name}
                </h4>
                <p className="text-xs text-slate-600 mt-1 max-w-2xl">
                  {industries[selectedIndustry].tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {industries[selectedIndustry].materials.map((mat, i) => (
                  <span 
                    key={i} 
                    className="bg-white text-[#093c23] border border-emerald-300 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-2xs"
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
