import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageSquare, 
  ExternalLink, 
  ShieldCheck, 
  Building2, 
  Flame,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { COMPANY_INFO } from '../data/initialData';
import { SafeImage } from './SafeImage';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>CONNECT WITH OUR GLOBAL EXPORT DESK</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight">
            Registered Offices & Production Facilities
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Reach our administrative headquarters in Kerala or our heavy biomass production unit in Karnataka.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Registered Office (Alleppey, Kerala) */}
          <div className="lg:col-span-6 bg-[#f8faf8] rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col justify-between">
            <div className="relative h-44 bg-[#093c23] overflow-hidden">
              <SafeImage
                src="/assets/images/hero-maritime-export-port.jpg"
                alt="Rich-Mount export port hub and international logistics desk"
                fallbackTitle="Registered Head Office & Export Desk"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/25 to-transparent" />
              <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white">
                <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-lime-300 shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-lime-300 block">
                    Corporate Headquarters · Alleppey, Kerala
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                    Registered Head Office
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">

              <div className="p-4 bg-white rounded-2xl border border-slate-200/80 text-xs text-slate-700 space-y-2">
                <div className="font-bold text-slate-900 text-sm">
                  {COMPANY_INFO.name}
                </div>
                <div className="leading-relaxed text-slate-600">
                  {COMPANY_INFO.registeredOffice.address}
                </div>
                <div className="pt-2 flex items-center gap-4 text-[11px] text-slate-500">
                  <span>State: <strong>Kerala, India</strong></span>
                  <span>PIN: <strong>688529</strong></span>
                </div>
              </div>

              {/* Map Coordinates & Link */}
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs">
                <div className="flex items-center gap-2 text-emerald-900 font-medium">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span>GPS: 9.709812, 76.297684</span>
                </div>
                <a
                  href={COMPANY_INFO.registeredOffice.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#093c23] hover:underline font-bold text-xs"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Direct Connect */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${COMPANY_INFO.customerCare.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-lime-400" />
                <span>Call: {COMPANY_INFO.customerCare}</span>
              </a>

              <a
                href={`https://wa.me/918105233700`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-600 text-xs font-bold px-4 py-2.5 rounded-full transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp Desk</span>
              </a>
              </div>
            </div>
          </div>

          {/* Biomass Production Facility (Davanagere, Karnataka) */}
          <div className="lg:col-span-6 bg-[#f8faf8] rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col justify-between">
            <div className="relative h-44 bg-[#093c23] overflow-hidden">
              <SafeImage
                src="/assets/images/industrial-biomass-pellets.jpg"
                alt="Rich-Mount Davanagere biomass briquettes and wood pellet production plant"
                fallbackTitle="Biomass Production Facility"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/25 to-transparent" />
              <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white">
                <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-lime-300 shrink-0">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-lime-300 block">
                    Heavy Manufacturing Unit · Davanagere, Karnataka
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                    Biomass Production Facility
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">

              <div className="p-4 bg-white rounded-2xl border border-slate-200/80 text-xs text-slate-700 space-y-2">
                <div className="font-bold text-slate-900 text-sm">
                  White Coal Briquettes & Agro-Pellet Unit
                </div>
                <div className="leading-relaxed text-slate-600">
                  {COMPANY_INFO.biomassFacility.address}
                </div>
                <div className="pt-2 flex items-center gap-4 text-[11px] text-slate-500">
                  <span>State: <strong>Karnataka, India</strong></span>
                  <span>PIN: <strong>577601</strong></span>
                </div>
              </div>

              {/* Map Coordinates & Link */}
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs">
                <div className="flex items-center gap-2 text-emerald-900 font-medium">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span>GPS: 4°29'22.6"N 75°47'09.6"E</span>
                </div>
                <a
                  href={COMPANY_INFO.biomassFacility.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#093c23] hover:underline font-bold text-xs"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Direct Connect */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1.5 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-lime-400" />
                <span>{COMPANY_INFO.email}</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.emergencyContact.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold px-4 py-2.5 rounded-full transition-all"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>Emergency: {COMPANY_INFO.emergencyContact}</span>
              </a>
              </div>
            </div>
          </div>

        </div>

        {/* Operating Hours & Corporate Credential Strip */}
        <div className="mt-8 p-6 bg-[#093c23] text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-lime-400 shrink-0" />
            <div>
              <span className="font-bold text-sm block">Business Operating Hours</span>
              <span className="text-emerald-200">{COMPANY_INFO.businessHours} • Weekly Holiday: {COMPANY_INFO.weeklyHoliday}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-emerald-200">
            <span>GST: <strong className="text-white font-mono">{COMPANY_INFO.gst}</strong></span>
            <span>•</span>
            <span>Government of India Licensed</span>
            <span>•</span>
            <a href={`https://${COMPANY_INFO.website}`} target="_blank" rel="noopener noreferrer" className="text-lime-300 underline font-bold">
              {COMPANY_INFO.website}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
