import React from 'react';
import { Layers, ShieldCheck, Globe2, Handshake } from 'lucide-react';

export const ValuePillars: React.FC = () => {
  const pillars = [
    {
      icon: <Layers className="w-6 h-6 text-emerald-700" />,
      title: 'Wide Product Range',
      desc: 'From ores to industrial minerals'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-700" />,
      title: 'Quality Assured',
      desc: 'As per international standards'
    },
    {
      icon: <Globe2 className="w-6 h-6 text-emerald-700" />,
      title: 'Global Supply',
      desc: 'Bulk, containerized & vessel quantities'
    },
    {
      icon: <Handshake className="w-6 h-6 text-emerald-700" />,
      title: 'Reliable Partner',
      desc: 'Long-term business relationships'
    }
  ];

  return (
    <section className="bg-white border-y border-emerald-100/80 py-6 sm:py-8 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-4 p-3 rounded-2xl transition-all hover:bg-emerald-50/60"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-100/70 flex items-center justify-center shrink-0 border border-emerald-200">
                {item.icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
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
