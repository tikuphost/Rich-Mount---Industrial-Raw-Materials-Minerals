import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/initialData';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';
import { CompanyInfo, SiteSectionsConfig } from '../types';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  companyInfo?: CompanyInfo;
  sectionData?: SiteSectionsConfig['about'];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ companyInfo, sectionData }) => {
  const [showFullDetails, setShowFullDetails] = useState(false);
  const info = companyInfo || COMPANY_INFO;
  const about = sectionData || INITIAL_SITE_SECTIONS.about;

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#955D3F] mb-2 flex items-center gap-1.5">
                <span>{about.eyebrow}</span>
                <span className="w-6 h-0.5 bg-[#C18A3D] rounded-full" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A2B25] tracking-tight leading-tight">
                {about.heading}
              </h2>
            </div>

            <p className="text-[#5D3D30] text-sm sm:text-base leading-relaxed">
              <strong className="text-[#3A2B25] font-bold">{info.name}</strong> {about.paragraph1}
            </p>

            <p className="text-[#5D3D30]/85 text-sm sm:text-base leading-relaxed">
              {about.paragraph2}
            </p>

            {/* Corporate Profile Card */}
            <div className="bg-white rounded-2xl p-5 border border-[#E4DACB] shadow-2xs space-y-3">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#955D3F] font-semibold block uppercase text-[10px]">
                    Nature of Business
                  </span>
                  <span className="font-bold text-[#3A2B25]">Manufacture & Trading</span>
                </div>
                <div>
                  <span className="text-[#955D3F] font-semibold block uppercase text-[10px]">
                    GST Number
                  </span>
                  <span className="font-bold text-[#314832] font-mono">{info.gst}</span>
                </div>
                <div>
                  <span className="text-[#955D3F] font-semibold block uppercase text-[10px]">
                    Year Established
                  </span>
                  <span className="font-bold text-[#3A2B25]">
                    {info.yearEstablished} (Active Export)
                  </span>
                </div>
                <div>
                  <span className="text-[#955D3F] font-semibold block uppercase text-[10px]">
                    Global Web Portal
                  </span>
                  <a
                    href={`https://${info.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#314832] hover:text-[#955D3F] hover:underline inline-flex items-center gap-1"
                  >
                    {info.website}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {about.brands && about.brands.length > 0 && (
                <div className="pt-2 border-t border-[#F0E8DC] flex flex-wrap items-center gap-1.5 text-xs text-[#5D3D30]">
                  <span className="font-semibold text-[#3A2B25]">Brands & Divisions:</span>
                  {about.brands.map((brand, i) => (
                    <span
                      key={i}
                      className="bg-[#F3EDE4] text-[#5D3D30] px-2 py-0.5 rounded-md font-medium text-[11px] border border-[#E4DACB]"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={() => setShowFullDetails(!showFullDetails)}
                className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white font-bold text-sm px-6 py-3 rounded-full transition-all shadow-sm hover:shadow-md cursor-pointer group"
              >
                <span>{showFullDetails ? 'Hide Detailed Profile' : 'Learn More About Us'}</span>
                <ArrowRight className="w-4 h-4 text-[#E0B46A] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Extended information collapse */}
            {showFullDetails && (
              <div className="bg-white rounded-2xl p-6 border border-[#DFD2C0] shadow-sm space-y-4 animate-fadeIn text-xs text-[#5D3D30]">
                <h4 className="font-bold text-[#3A2B25] text-sm">Rich-Mount Operational Footprint</h4>
                <p>{about.operationalFootprint}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E4DACB]">
                    <span className="font-bold text-[#314832] block text-xs">
                      Registered Head Office
                    </span>
                    <span className="text-[#5D3D30]/85 text-[11px]">Alleppey, Kerala, India</span>
                  </div>
                  <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E4DACB]">
                    <span className="font-bold text-[#314832] block text-xs">
                      Biomass Production Facility
                    </span>
                    <span className="text-[#5D3D30]/85 text-[11px]">Davanagere, Karnataka, India</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#3A2B25]">
              <SafeImage
                src={about.image}
                alt="Bulk mineral vessel cargo loading at maritime seaport terminal"
                fallbackTitle="Rich-Mount Maritime Export Operations"
                className="w-full h-[400px] sm:h-[460px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/85 via-[#3A2B25]/25 to-transparent" />

              <div className="absolute top-6 left-6 right-6 sm:max-w-md bg-[#3A2B25]/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#C18A3D]/40 text-white shadow-xl">
                <span className="text-4xl sm:text-5xl font-serif text-[#C18A3D] leading-none block mb-1">
                  “
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white">
                  {about.quoteLine1} <br />
                  {about.quoteLine2} <br />
                  <span className="text-[#E0B46A]">{about.quoteHighlight}</span>
                </h3>
                <div className="w-12 h-1 bg-[#C18A3D] rounded-full mt-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 bg-[#3A2B25]/85 backdrop-blur-xs p-3.5 rounded-xl border border-[#C18A3D]/30 flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C18A3D]" />
                  <span className="font-semibold">Vessel Charter & Container Loading</span>
                </div>
                <span className="text-[#E0B46A] font-mono text-[11px]">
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
