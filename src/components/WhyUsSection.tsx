import React from 'react';
import { 
  Target, 
  Sliders, 
  CheckCircle, 
  Repeat, 
  FileCheck2, 
  TrendingDown,
  Sparkles
} from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const pillars = [
    {
      icon: <Target className="w-6 h-6 text-emerald-700" />,
      title: 'Industrial-Grade Sourcing',
      desc: 'Materials are sourced strictly according to the technical requirements and furnace thermodynamics of the end-use industry.'
    },
    {
      icon: <Sliders className="w-6 h-6 text-emerald-700" />,
      title: 'Specification-Based Supply',
      desc: 'We work against the buyer’s required chemical, physical, and size specifications rather than offering generic commodity grades.'
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-emerald-700" />,
      title: 'Quality Verification',
      desc: 'Independent third-party inspection (SGS, Intertek, Bureau Veritas) and laboratory testing can be arranged for qualifying transactions.'
    },
    {
      icon: <Repeat className="w-6 h-6 text-emerald-700" />,
      title: 'Consistent Supply Programs',
      desc: 'For suitable commodities and approved sources, we develop recurring monthly supply contracts and guaranteed laycan schedules.'
    },
    {
      icon: <FileCheck2 className="w-6 h-6 text-emerald-700" />,
      title: 'Export Documentation',
      desc: 'We handle complete documentation required for international commodity shipments including COA, Certificate of Origin, and B/L.'
    },
    {
      icon: <TrendingDown className="w-6 h-6 text-emerald-700" />,
      title: 'Competitive Procurement',
      desc: 'Our sourcing network enables us to consolidate material directly from primary producers, processors, and industrial generators.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center justify-center gap-1.5">
            <span className="w-6 h-0.5 bg-[#84cc16] rounded-full" />
            <span>WHY BUY FROM US</span>
            <span className="w-6 h-0.5 bg-[#84cc16] rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight">
            Built for Industrial Reliability & Trust
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Why steel plants, foundries, and cement conglomerates choose Rich-Mount Metallic & Allied Exporters as their long-term supply partner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#f8faf8] hover:bg-emerald-50/50 p-6 sm:p-7 rounded-3xl border border-slate-200/80 transition-all hover:border-emerald-300 hover:shadow-md flex flex-col justify-between space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-100/70 flex items-center justify-center shrink-0 border border-emerald-200">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
