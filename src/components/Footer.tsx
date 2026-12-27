import React from 'react';
import { ArrowUp, Linkedin, Twitter, Youtube, ShieldCheck, Mail, Phone, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/initialData';
import { CompanyInfo } from '../types';
import { RichmountLogo } from './RichmountLogo';

interface FooterProps {
  onOpenRFQ: () => void;
  onOpenAdmin: () => void;
  companyInfo?: CompanyInfo;
}

export const Footer: React.FC<FooterProps> = ({ onOpenRFQ, onOpenAdmin, companyInfo }) => {
  const info = companyInfo || COMPANY_INFO;
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#052616] text-white border-t border-emerald-950 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Upper Slogan Banner matching user prompt */}
        <div className="text-center pb-10 border-b border-emerald-900/60 space-y-2">
          <p className="text-xs sm:text-sm font-extrabold tracking-widest text-lime-400 uppercase">
            INDUSTRIAL RAW MATERIALS • MINERALS • METALS • SCRAP • SPICES • BIOMASS FUEL • FMCG
          </p>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            Reliable Sourcing. Verified Quality. Global Supply.
          </h3>
          <div className="pt-2 flex items-center justify-center gap-4 text-xs font-semibold text-emerald-300">
            <a href="#contact" className="hover:text-white transition-colors">Contact Us</a>
            <span>|</span>
            <button onClick={onOpenRFQ} className="hover:text-white transition-colors cursor-pointer">
              Request a Quote
            </button>
            <span>|</span>
            <button onClick={scrollToTop} className="hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1">
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Main Footer Middle Row matching uploaded screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between">
          
          {/* Richmount Brand Logo (Dark variant, No NUTRA) */}
          <div className="md:col-span-4 flex items-center">
            <a href="#" className="group" title="Rich-Mount Metallic & Allied Exporters">
              <RichmountLogo 
                config={info.logo} 
                variant="dark" 
              />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-5 flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-xs font-semibold text-slate-300">
            <a href="#home" className="hover:text-lime-300 transition-colors">Home</a>
            <a href="#about" className="hover:text-lime-300 transition-colors">About Us</a>
            <a href="#products" className="hover:text-lime-300 transition-colors">Products</a>
            <a href="#quality" className="hover:text-lime-300 transition-colors">Quality</a>
            <a href="#global-trade" className="hover:text-lime-300 transition-colors">Global Trade</a>
            <a href="#blog" className="hover:text-lime-300 transition-colors">Blog</a>
            <a href="#contact" className="hover:text-lime-300 transition-colors">Contact</a>
          </div>

          {/* Socials & Motto */}
          <div className="md:col-span-3 flex items-center justify-center md:justify-end gap-4">
            <div className="flex items-center gap-3">
              <a href="#" className="w-8 h-8 rounded-full bg-emerald-900/80 hover:bg-emerald-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-emerald-900/80 hover:bg-emerald-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-emerald-900/80 hover:bg-emerald-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 pl-3 border-l border-emerald-900/80 text-xs text-lime-300 font-bold">
              <span>Minerals for a Better Tomorrow</span>
              <span className="w-2 h-2 rounded-full bg-lime-400" />
            </div>
          </div>

        </div>

        {/* Corporate Legal & Bottom Strip */}
        <div className="pt-8 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved. (GST: {COMPANY_INFO.gst})
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-200 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-200 transition-colors">Terms of Use</a>
            <span>•</span>
            <button onClick={onOpenAdmin} className="text-lime-400 hover:underline cursor-pointer">
              Admin Login
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
