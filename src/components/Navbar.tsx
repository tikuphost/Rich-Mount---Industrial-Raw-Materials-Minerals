import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  Search, 
  Menu, 
  X, 
  ShieldCheck, 
  Lock, 
  Globe, 
  FileText,
  ChevronDown
} from 'lucide-react';
import { COMPANY_INFO } from '../data/initialData';
import { CompanyInfo } from '../types';
import { RichmountLogo } from './RichmountLogo';

interface NavbarProps {
  onOpenRFQ: (productName?: string) => void;
  onOpenAdmin: () => void;
  onSelectCategory?: (category: string) => void;
  enquiriesCount: number;
  companyInfo?: CompanyInfo;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenRFQ,
  onOpenAdmin,
  onSelectCategory,
  enquiriesCount,
  companyInfo
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const info = companyInfo || COMPANY_INFO;

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs border-b border-slate-200">
      {/* Top Notification & Fast Contact Strip */}
      <div className="bg-[#093c23] text-emerald-100 text-xs py-2 px-4 border-b border-emerald-900/60">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 text-lime-400" />
              Govt. of India Licensed Exporter
            </span>
            <span className="hidden sm:inline text-emerald-400/50">•</span>
            <span className="hidden sm:inline text-slate-300">
              GST: <strong className="text-white font-mono">{info.gst}</strong>
            </span>
            <span className="hidden md:inline text-emerald-400/50">•</span>
            <span className="hidden md:inline text-slate-300">
              Est. <strong className="text-white">{info.yearEstablished}</strong>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <a 
              href={`tel:${info.customerCare.replace(/\s+/g, '')}`} 
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-lime-400" />
              <span className="hidden sm:inline">Call:</span> {info.customerCare}
            </a>

            <a 
              href={`https://wa.me/918105233700?text=${encodeURIComponent('Hello Rich-Mount Export Desk, I am inquiring about industrial minerals supply.')}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-emerald-700/60 hover:bg-emerald-600 px-2 py-0.5 rounded text-white transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-lime-300" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 bg-lime-400/20 hover:bg-lime-400/30 text-lime-300 px-2.5 py-0.5 rounded border border-lime-400/30 transition-colors font-medium cursor-pointer"
              title="Open Website Admin Management Panel (Manage Logo, Content, RFQs)"
            >
              <Lock className="w-3 h-3 text-lime-400" />
              <span>Admin Portal</span>
              {enquiriesCount > 0 && (
                <span className="bg-lime-400 text-slate-950 font-bold px-1.5 rounded-full text-[10px] leading-tight">
                  {enquiriesCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Richmount Brand Logo (No NUTRA) */}
          <a href="#" className="flex items-center group py-2" title="Rich-Mount Metallic & Allied Exporters">
            <RichmountLogo 
              config={info.logo} 
              variant="light" 
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            <a 
              href="#home" 
              className="px-3 py-2 text-sm font-semibold text-[#093c23] border-b-2 border-emerald-600"
            >
              Home
            </a>
            <a 
              href="#about" 
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors"
            >
              About Us
            </a>

            {/* Products Dropdown */}
            <div className="relative" onMouseLeave={() => setProductsDropdownOpen(false)}>
              <button
                onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
                onMouseEnter={() => setProductsDropdownOpen(true)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
              >
                <span>Products</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {productsDropdownOpen && (
                <div className="absolute left-0 mt-1 w-64 rounded-xl shadow-xl bg-white border border-slate-100 py-2 z-50 animate-fadeIn">
                  <a 
                    href="#products" 
                    onClick={() => onSelectCategory && onSelectCategory('all')}
                    className="block px-4 py-2 text-sm text-slate-800 font-semibold hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    All Industrial Minerals & Ores
                  </a>
                  <div className="h-px bg-slate-100 my-1" />
                  <a 
                    href="#products" 
                    onClick={() => onSelectCategory && onSelectCategory('ores')}
                    className="block px-4 py-1.5 text-xs text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    • Iron Ore, Manganese & Chrome
                  </a>
                  <a 
                    href="#products" 
                    onClick={() => onSelectCategory && onSelectCategory('minerals')}
                    className="block px-4 py-1.5 text-xs text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    • High-Purity Quartz, Limestone & Gypsum
                  </a>
                  <a 
                    href="#products" 
                    onClick={() => onSelectCategory && onSelectCategory('scrap')}
                    className="block px-4 py-1.5 text-xs text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    • Mill Scale & Metal Scrap
                  </a>
                  <a 
                    href="#products" 
                    onClick={() => onSelectCategory && onSelectCategory('allied')}
                    className="block px-4 py-1.5 text-xs text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    • Biomass Fuels, Spices & FMCG
                  </a>
                </div>
              )}
            </div>

            <a 
              href="#quality" 
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors"
            >
              Quality & QC
            </a>

            <a 
              href="#global-trade" 
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors"
            >
              Global Trade
            </a>

            <a 
              href="#blog" 
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-600" />
              <span>Market Blog</span>
            </a>

            <a 
              href="#contact" 
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a 
              href="#products"
              className="p-2 text-slate-500 hover:text-emerald-700 rounded-full hover:bg-emerald-50 transition-colors"
              title="Search and filter specifications"
            >
              <Search className="w-4 h-4" />
            </a>

            <button
              onClick={() => onOpenRFQ()}
              className="inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#072f1b] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group"
            >
              <span>Request a Quote</span>
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400 group-hover:scale-125 transition-transform" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenRFQ()}
              className="bg-[#093c23] text-white text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-fadeIn">
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-emerald-800 bg-emerald-50"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            About Us
          </a>
          <a
            href="#products"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            Our Products & Specifications
          </a>
          <a
            href="#quality"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            Quality Assurance & 10-Step QC
          </a>
          <a
            href="#global-trade"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            Export Supply Formats (FOB/CIF)
          </a>
          <a
            href="#blog"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            Industry Blog & Market Insights
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            Contact & Facilities
          </a>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRFQ();
              }}
              className="w-full text-center bg-[#093c23] text-white font-semibold py-2.5 rounded-lg shadow-xs"
            >
              Request a Technical & Commercial Offer
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full flex items-center justify-center gap-2 text-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2 rounded-lg"
            >
              <Lock className="w-4 h-4 text-emerald-700" />
              Website Admin Panel
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
