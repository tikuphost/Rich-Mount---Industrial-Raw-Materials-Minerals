import React from 'react';
import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/initialData';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';
import { CompanyInfo, SiteSectionsConfig, SocialLinkItem } from '../types';
import { RichmountLogo } from './RichmountLogo';
import { SocialIconsRow } from './SocialIconsRow';

interface FooterProps {
  onOpenRFQ: () => void;
  onOpenAdmin: () => void;
  companyInfo?: CompanyInfo;
  sections?: SiteSectionsConfig;
  socialLinks?: SocialLinkItem[];
}

export const Footer: React.FC<FooterProps> = ({
  onOpenRFQ,
  onOpenAdmin,
  companyInfo,
  sections,
  socialLinks = []
}) => {
  const info = companyInfo || COMPANY_INFO;
  const sec = sections || INITIAL_SITE_SECTIONS;
  const footerCfg = sec.footer || INITIAL_SITE_SECTIONS.footer;
  const showFooterSocials = sec.socialMedia.isEnabled && sec.socialMedia.showInFooter;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#3A2B25] text-white border-t border-[#5D3D30] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Upper Slogan Banner */}
        <div className="text-center pb-10 border-b border-[#5D3D30] space-y-2">
          <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#E0B46A] uppercase">
            {footerCfg.sloganEyebrow}
          </p>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            {footerCfg.sloganHeading}
          </h3>
          <div className="pt-2 flex items-center justify-center gap-4 text-xs font-semibold text-[#E6DDD1]">
            {sec.contact.isEnabled && (
              <>
                <a href="#contact" className="hover:text-[#E0B46A] transition-colors">Contact & Facilities</a>
                <span className="text-[#955D3F]">|</span>
              </>
            )}
            {sec.rfq.isEnabled && (
              <>
                <button onClick={onOpenRFQ} className="hover:text-[#E0B46A] transition-colors cursor-pointer">
                  Request a Quote
                </button>
                <span className="text-[#955D3F]">|</span>
              </>
            )}
            <button onClick={scrollToTop} className="hover:text-[#E0B46A] transition-colors cursor-pointer inline-flex items-center gap-1">
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Main Footer Middle Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between">

          {/* Richmount Brand Logo */}
          <div className="md:col-span-4 flex items-center">
            <a href="#home" className="group" title={info.name}>
              <RichmountLogo
                config={info.logo}
                variant="dark"
              />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-5 flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-xs font-semibold text-[#E6DDD1]/85">
            <a href="#home" className="hover:text-[#E0B46A] transition-colors">Home</a>
            {sec.about.isEnabled && <a href="#about" className="hover:text-[#E0B46A] transition-colors">About Us</a>}
            {sec.products.isEnabled && <a href="#products" className="hover:text-[#E0B46A] transition-colors">Our Products</a>}
            {sec.quality.isEnabled && <a href="#quality" className="hover:text-[#E0B46A] transition-colors">Quality & QC</a>}
            {sec.globalTrade.isEnabled && <a href="#global-trade" className="hover:text-[#E0B46A] transition-colors">Global Trade</a>}
            {sec.blog.isEnabled && <a href="#blog" className="hover:text-[#E0B46A] transition-colors">Market Blog</a>}
            {sec.contact.isEnabled && <a href="#contact" className="hover:text-[#E0B46A] transition-colors">Contact</a>}
          </div>

          {/* Socials & Motto */}
          <div className="md:col-span-3 flex flex-wrap items-center justify-center md:justify-end gap-4">
            {showFooterSocials && (
              <SocialIconsRow links={socialLinks} variant="footer" />
            )}

            {footerCfg.showMotto !== false && footerCfg.motto && (
              <div className="hidden sm:flex items-center gap-1.5 pl-3 border-l border-[#5D3D30] text-xs text-[#E0B46A] font-bold">
                <span>{footerCfg.motto}</span>
                <span className="w-2 h-2 rounded-full bg-[#C18A3D]" />
              </div>
            )}
          </div>

        </div>

        {/* Corporate Legal & Bottom Strip */}
        <div className="pt-8 border-t border-[#5D3D30] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D5C9BC]">
          <div>
            © {new Date().getFullYear()} {info.name}. All rights reserved. (GST: {info.gst})
          </div>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hover:text-white transition-colors">Compliance & Legal</a>
            <span className="text-[#955D3F]">•</span>
            <button onClick={onOpenAdmin} className="text-[#E0B46A] hover:underline cursor-pointer">
              Admin Login
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
