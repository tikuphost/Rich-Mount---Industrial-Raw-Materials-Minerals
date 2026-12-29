import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  ExternalLink,
  Building2,
  Flame,
  Factory,
  AlertTriangle
} from 'lucide-react';
import { COMPANY_INFO } from '../data/initialData';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';
import { CompanyInfo, SiteSectionsConfig } from '../types';
import { SafeImage } from './SafeImage';

interface ContactSectionProps {
  companyInfo?: CompanyInfo;
  sectionData?: SiteSectionsConfig['contact'];
}

export const ContactSection: React.FC<ContactSectionProps> = ({ companyInfo, sectionData }) => {
  const info = companyInfo || COMPANY_INFO;
  const cfg = sectionData || INITIAL_SITE_SECTIONS.contact;
  const keralaFacility = {
    ...INITIAL_SITE_SECTIONS.contact.keralaFacility!,
    ...(cfg.keralaFacility || {})
  };
  const showKeralaFacility = keralaFacility.isEnabled !== false;
  const whatsappDigits = info.whatsApp.replace(/[^0-9]/g, '') || '918105233700';

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FAF8F5] relative border-t border-[#E4DACB]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#955D3F] mb-2 flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C18A3D]" />
            <span>{cfg.eyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A2B25] tracking-tight">
            {cfg.heading}
          </h2>
          <p className="text-[#5D3D30]/80 text-sm sm:text-base mt-2">
            {cfg.subtitle}
          </p>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            showKeralaFacility ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          } gap-6 lg:gap-7 items-stretch`}
        >

          {/* 1. Registered Office (Alleppey, Kerala) */}
          <div className="bg-white rounded-3xl border border-[#E4DACB] shadow-2xs overflow-hidden flex flex-col justify-between">
            <div className="relative h-44 bg-[#3A2B25] overflow-hidden">
              <SafeImage
                src={cfg.headOfficeImage || '/assets/images/hero-maritime-export-port.jpg'}
                alt="Rich-Mount export port hub and international logistics desk"
                fallbackTitle="Registered Head Office & Export Desk"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/92 via-[#3A2B25]/35 to-transparent" />
              <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white">
                <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#E0B46A] shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold text-[#E0B46A] block truncate">
                    Corporate Headquarters · Alleppey, Kerala
                  </span>
                  <h3 className="text-lg font-extrabold text-white leading-tight truncate">
                    Registered Head Office
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#E4DACB] text-xs text-[#5D3D30] space-y-2">
                  <div className="font-bold text-[#3A2B25] text-sm leading-snug">
                    {info.name}
                  </div>
                  <div className="leading-relaxed text-[#5D3D30]/85">
                    {info.registeredOffice.address}
                  </div>
                  <div className="pt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#955D3F]">
                    <span>State: <strong className="text-[#3A2B25]">Kerala, India</strong></span>
                    <span>PIN: <strong className="text-[#3A2B25]">688529</strong></span>
                  </div>
                </div>

                {/* Map Coordinates & Link */}
                <div className="flex items-center justify-between gap-2 p-3 bg-[#F3EDE4] rounded-xl border border-[#DFD2C0] text-xs">
                  <div className="flex items-center gap-2 text-[#3A2B25] font-medium min-w-0">
                    <MapPin className="w-4 h-4 text-[#955D3F] shrink-0" />
                    <span className="truncate font-mono text-[11px]">GPS: 9.709812, 76.297684</span>
                  </div>
                  <a
                    href={info.registeredOffice.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#314832] hover:underline font-bold text-xs whitespace-nowrap shrink-0"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Direct Connect */}
              <div className="pt-4 border-t border-[#E4DACB] flex flex-wrap items-center gap-2.5">
                <a
                  href={`tel:${info.customerCare.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-3.5 py-2 rounded-full transition-all whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E0B46A]" />
                  <span>{info.customerCare}</span>
                </a>

                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F3EDE4] text-[#314832] border border-[#314832] text-xs font-bold px-3.5 py-2 rounded-full transition-all whitespace-nowrap"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#314832]" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* 2. Biomass Production Facility (Davanagere, Karnataka) */}
          <div className="bg-white rounded-3xl border border-[#E4DACB] shadow-2xs overflow-hidden flex flex-col justify-between">
            <div className="relative h-44 bg-[#3A2B25] overflow-hidden">
              <SafeImage
                src={cfg.biomassFacilityImage || '/assets/images/industrial-biomass-pellets.jpg'}
                alt="Rich-Mount Davanagere biomass briquettes and wood pellet production plant"
                fallbackTitle="Biomass Production Facility"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/92 via-[#3A2B25]/35 to-transparent" />
              <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white">
                <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#E0B46A] shrink-0">
                  <Flame className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold text-[#E0B46A] block truncate">
                    Production Facility I · Davanagere, Karnataka
                  </span>
                  <h3 className="text-lg font-extrabold text-white leading-tight truncate">
                    Biomass Production Facility
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#E4DACB] text-xs text-[#5D3D30] space-y-2">
                  <div className="font-bold text-[#3A2B25] text-sm leading-snug">
                    White Coal Briquettes &amp; Agro-Pellet Unit
                  </div>
                  <div className="leading-relaxed text-[#5D3D30]/85">
                    {info.biomassFacility.address}
                  </div>
                  <div className="pt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#955D3F]">
                    <span>State: <strong className="text-[#3A2B25]">Karnataka, India</strong></span>
                    <span>PIN: <strong className="text-[#3A2B25]">577601</strong></span>
                  </div>
                </div>

                {/* Map Coordinates & Link */}
                <div className="flex items-center justify-between gap-2 p-3 bg-[#F3EDE4] rounded-xl border border-[#DFD2C0] text-xs">
                  <div className="flex items-center gap-2 text-[#3A2B25] font-medium min-w-0">
                    <MapPin className="w-4 h-4 text-[#955D3F] shrink-0" />
                    <span className="truncate font-mono text-[11px]">GPS: 4°29&apos;22.6&quot;N 75°47&apos;09.6&quot;E</span>
                  </div>
                  <a
                    href={info.biomassFacility.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#314832] hover:underline font-bold text-xs whitespace-nowrap shrink-0"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Direct Connect */}
              <div className="pt-4 border-t border-[#E4DACB] flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${info.email}`}
                  className="inline-flex items-center gap-1.5 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-3.5 py-2 rounded-full transition-all whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 text-[#E0B46A]" />
                  <span>{info.email}</span>
                </a>

                <a
                  href={`tel:${info.emergencyContact.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 bg-[#F3EDE4] hover:bg-[#EAE0D2] text-[#5D3D30] border border-[#C18A3D] text-xs font-bold px-3.5 py-2 rounded-full transition-all whitespace-nowrap"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-[#955D3F]" />
                  <span>Emergency: {info.emergencyContact}</span>
                </a>
              </div>
            </div>
          </div>

          {/* 3. Second Production Facility in Kerala (RICHMOUNT KOTTAYAM) */}
          {showKeralaFacility && (
            <div className="bg-white rounded-3xl border border-[#E4DACB] shadow-2xs overflow-hidden flex flex-col justify-between md:col-span-2 lg:col-span-1">
              <div className="relative h-44 bg-[#3A2B25] overflow-hidden">
                <SafeImage
                  src={keralaFacility.image || '/assets/images/mineral-high-purity-quartz.jpg'}
                  alt="RICHMOUNT KOTTAYAM production facility in Kerala"
                  fallbackTitle={keralaFacility.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/92 via-[#3A2B25]/35 to-transparent" />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#E0B46A] shrink-0">
                    <Factory className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold text-[#E0B46A] block truncate">
                      {keralaFacility.badge}
                    </span>
                    <h3 className="text-lg font-extrabold text-white leading-tight truncate">
                      {keralaFacility.name}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#E4DACB] text-xs text-[#5D3D30] space-y-2">
                    <div className="font-bold text-[#3A2B25] text-sm leading-snug">
                      {keralaFacility.unitTitle}
                    </div>
                    <div className="leading-relaxed text-[#5D3D30]/85">
                      {keralaFacility.address}
                    </div>
                    <div className="pt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#955D3F]">
                      <span>State: <strong className="text-[#3A2B25]">{keralaFacility.state}</strong></span>
                      <span>District: <strong className="text-[#3A2B25]">Kottayam</strong></span>
                    </div>
                  </div>

                  {/* Map Coordinates & Link */}
                  <div className="flex items-center justify-between gap-2 p-3 bg-[#F3EDE4] rounded-xl border border-[#DFD2C0] text-xs">
                    <div className="flex items-center gap-2 text-[#3A2B25] font-medium min-w-0">
                      <MapPin className="w-4 h-4 text-[#955D3F] shrink-0" />
                      <span className="truncate font-mono text-[11px]">GPS: {keralaFacility.gpsLabel}</span>
                    </div>
                    <a
                      href={keralaFacility.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#314832] hover:underline font-bold text-xs whitespace-nowrap shrink-0"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Direct Connect */}
                <div className="pt-4 border-t border-[#E4DACB] flex flex-wrap items-center gap-2.5">
                  <a
                    href={keralaFacility.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-3.5 py-2 rounded-full transition-all whitespace-nowrap"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#E0B46A]" />
                    <span>Open Directions</span>
                  </a>

                  <a
                    href={`tel:${info.customerCare.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F3EDE4] text-[#314832] border border-[#314832] text-xs font-bold px-3.5 py-2 rounded-full transition-all whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#314832]" />
                    <span>{info.customerCare}</span>
                  </a>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Operating Hours & Corporate Credential Strip */}
        <div className="mt-8 p-6 bg-[#3A2B25] text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs border border-[#5D3D30]">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#E0B46A] shrink-0" />
            <div>
              <span className="font-bold text-sm block">Business Operating Hours</span>
              <span className="text-[#F3EDE4]/85">{info.businessHours} • Weekly Holiday: {info.weeklyHoliday}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 text-[#F3EDE4]/85">
            <span>GST: <strong className="text-white font-mono">{info.gst}</strong></span>
            <span className="text-[#C18A3D]">•</span>
            <span>Government of India Licensed</span>
            <span className="text-[#C18A3D]">•</span>
            <a href={`https://${info.website}`} target="_blank" rel="noopener noreferrer" className="text-[#E0B46A] underline font-bold">
              {info.website}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
