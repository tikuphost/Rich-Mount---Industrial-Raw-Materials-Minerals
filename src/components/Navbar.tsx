import React, { useState } from 'react';
import { 
  Phone, 
  MessageSquare, 
  Search, 
  Menu, 
  X, 
  ShieldCheck, 
  Lock, 
  ChevronDown
} from 'lucide-react';
import { COMPANY_INFO } from '../data/initialData';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';
import { CompanyInfo, SiteSectionsConfig, SocialLinkItem } from '../types';
import { RichmountLogo } from './RichmountLogo';
import { SocialIconsRow } from './SocialIconsRow';

interface NavbarProps {
  onOpenRFQ: (productName?: string) => void;
  onOpenAdmin: () => void;
  onSelectCategory?: (category: string) => void;
  enquiriesCount: number;
  companyInfo?: CompanyInfo;
  sections?: SiteSectionsConfig;
  socialLinks?: SocialLinkItem[];
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenRFQ,
  onOpenAdmin,
  onSelectCategory,
  enquiriesCount,
  companyInfo,
  sections,
  socialLinks = []
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const info = companyInfo || COMPANY_INFO;
  const sec = sections || INITIAL_SITE_SECTIONS;
  const whatsappDigits = info.whatsApp.replace(/[^0-9]/g, '') || '918105233700';
  const showTopBarSocials = sec.socialMedia.isEnabled && sec.socialMedia.showInTopBar;

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs border-b border-[#E4DACB]">
      {/* Top Notification & Fast Contact Strip */}
      <div className="bg-[#3A2B25] text-[#EDE3D5] text-xs py-2 px-4 border-b border-[#5D3D30]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#E0B46A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C18A3D]" />
              Govt. of India Licensed Exporter
            </span>
            <span className="hidden sm:inline text-[#955D3F]">•</span>
            <span className="hidden sm:inline text-[#E6DDD1]">
              GST: <strong className="text-white font-mono">{info.gst}</strong>
            </span>
            <span className="hidden md:inline text-[#955D3F]">•</span>
            <span className="hidden md:inline text-[#E6DDD1]">
              Est. <strong className="text-white">{info.yearEstablished}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            {showTopBarSocials && (
              <div className="hidden md:flex items-center pr-2 border-r border-[#5D3D30]">
                <SocialIconsRow links={socialLinks} variant="topbar" />
              </div>
            )}

            <a
              href={`tel:${info.customerCare.replace(/\s+/g, '')}`}
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C18A3D]" />
              <span className="hidden sm:inline">Call:</span> {info.customerCare}
            </a>

            <a
              href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent('Hello Rich-Mount Export Desk, I am inquiring about industrial minerals supply.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-[#314832] hover:bg-[#3f5d40] px-2.5 py-0.5 rounded text-white transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#E0B46A]" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 bg-[#C18A3D]/20 hover:bg-[#C18A3D]/35 text-[#E0B46A] px-2.5 py-0.5 rounded border border-[#C18A3D]/40 transition-colors font-medium cursor-pointer"
              title="Open Website Admin Management Panel (Manage Logo, Content, RFQs)"
            >
              <Lock className="w-3 h-3 text-[#C18A3D]" />
              <span>Admin Portal</span>
              {enquiriesCount > 0 && (
                <span className="bg-[#C18A3D] text-[#241914] font-bold px-1.5 rounded-full text-[10px] leading-tight">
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
          
          {/* Richmount Brand Logo */}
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
              className="px-3 py-2 text-sm font-semibold text-[#314832] border-b-2 border-[#C18A3D]"
            >
              Home
            </a>
            {sec.about.isEnabled && (
              <a
                href="#about"
                className="px-3 py-2 text-sm font-medium text-[#3A2B25]/85 hover:text-[#955D3F] transition-colors"
              >
                About Us
              </a>
            )}

            {/* Products Dropdown */}
            {sec.products.isEnabled && (
              <div className="relative" onMouseLeave={() => setProductsDropdownOpen(false)}>
                <button
                  onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
                  onMouseEnter={() => setProductsDropdownOpen(true)}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#3A2B25]/85 hover:text-[#955D3F] transition-colors cursor-pointer"
                >
                  <span>Our Products</span>
                  <ChevronDown className="w-4 h-4 text-[#955D3F]/70" />
                </button>

                {productsDropdownOpen && (
                  <div className="absolute left-0 mt-1 w-64 rounded-xl shadow-xl bg-white border border-[#E4DACB] py-2 z-50 animate-fadeIn">
                    <a
                      href="#products"
                      onClick={() => onSelectCategory && onSelectCategory('all')}
                      className="block px-4 py-2 text-sm text-[#3A2B25] font-semibold hover:bg-[#F3EDE4] hover:text-[#314832]"
                    >
                      All Industrial Minerals & Ores
                    </a>
                    <div className="h-px bg-[#E4DACB]/70 my-1" />
                    <a
                      href="#products"
                      onClick={() => onSelectCategory && onSelectCategory('ores')}
                      className="block px-4 py-1.5 text-xs text-[#5D3D30] hover:bg-[#F3EDE4] hover:text-[#314832]"
                    >
                      • Iron Ore, Manganese & Chrome
                    </a>
                    <a
                      href="#products"
                      onClick={() => onSelectCategory && onSelectCategory('minerals')}
                      className="block px-4 py-1.5 text-xs text-[#5D3D30] hover:bg-[#F3EDE4] hover:text-[#314832]"
                    >
                      • High-Purity Quartz, Limestone & Gypsum
                    </a>
                    <a
                      href="#products"
                      onClick={() => onSelectCategory && onSelectCategory('scrap')}
                      className="block px-4 py-1.5 text-xs text-[#5D3D30] hover:bg-[#F3EDE4] hover:text-[#314832]"
                    >
                      • Mill Scale & Metal Scrap
                    </a>
                    <a
                      href="#products"
                      onClick={() => onSelectCategory && onSelectCategory('allied')}
                      className="block px-4 py-1.5 text-xs text-[#5D3D30] hover:bg-[#F3EDE4] hover:text-[#314832]"
                    >
                      • Biomass Fuels, Spices & FMCG
                    </a>
                  </div>
                )}
              </div>
            )}

            {sec.quality.isEnabled && (
              <a
                href="#quality"
                className="px-3 py-2 text-sm font-medium text-[#3A2B25]/85 hover:text-[#955D3F] transition-colors"
              >
                Quality & QC
              </a>
            )}

            {sec.globalTrade.isEnabled && (
              <a
                href="#global-trade"
                className="px-3 py-2 text-sm font-medium text-[#3A2B25]/85 hover:text-[#955D3F] transition-colors"
              >
                Global Trade
              </a>
            )}

            {sec.blog.isEnabled && (
              <a
                href="#blog"
                className="px-3 py-2 text-sm font-medium text-[#3A2B25]/85 hover:text-[#955D3F] transition-colors"
              >
                Market Blog
              </a>
            )}

            {sec.contact.isEnabled && (
              <a
                href="#contact"
                className="px-3 py-2 text-sm font-medium text-[#3A2B25]/85 hover:text-[#955D3F] transition-colors"
              >
                Contact
              </a>
            )}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a 
              href="#products"
              className="p-2 text-[#5D3D30] hover:text-[#314832] rounded-full hover:bg-[#F3EDE4] transition-colors"
              title="Search and filter specifications"
            >
              <Search className="w-4 h-4" />
            </a>

            <button
              onClick={() => onOpenRFQ()}
              className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group"
            >
              <span>Request a Quote</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C18A3D] group-hover:scale-125 transition-transform" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenRFQ()}
              className="bg-[#314832] text-white text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#3A2B25] hover:bg-[#F3EDE4] focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E4DACB] bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-fadeIn">
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-[#314832] bg-[#F3EDE4]"
          >
            Home
          </a>
          {sec.about.isEnabled && (
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#3A2B25] hover:bg-[#FAF8F5]"
            >
              About Us
            </a>
          )}
          {sec.products.isEnabled && (
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#3A2B25] hover:bg-[#FAF8F5]"
            >
              Our Products
            </a>
          )}
          {sec.quality.isEnabled && (
            <a
              href="#quality"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#3A2B25] hover:bg-[#FAF8F5]"
            >
              Quality & QC
            </a>
          )}
          {sec.globalTrade.isEnabled && (
            <a
              href="#global-trade"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#3A2B25] hover:bg-[#FAF8F5]"
            >
              Global Trade
            </a>
          )}
          {sec.blog.isEnabled && (
            <a
              href="#blog"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#3A2B25] hover:bg-[#FAF8F5]"
            >
              Market Blog
            </a>
          )}
          {sec.contact.isEnabled && (
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#3A2B25] hover:bg-[#FAF8F5]"
            >
              Contact & Facilities
            </a>
          )}

          <div className="pt-4 border-t border-[#E4DACB] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRFQ();
              }}
              className="w-full text-center bg-[#314832] hover:bg-[#5D3D30] text-white font-semibold py-2.5 rounded-lg shadow-xs"
            >
              Request a Technical & Commercial Offer
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full flex items-center justify-center gap-2 text-center bg-[#F3EDE4] hover:bg-[#EAE0D2] text-[#3A2B25] font-semibold py-2 rounded-lg"
            >
              <Lock className="w-4 h-4 text-[#955D3F]" />
              Website Admin Panel
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
