import React from 'react';
import { Eye, EyeOff, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { SiteSectionsConfig } from '../../types';

export interface SectionRegistryItem {
  key: keyof SiteSectionsConfig;
  websiteName: string;
  description: string;
  editorTarget: {
    adminSection: string;
    subTab?: string;
  };
}

export const WEBSITE_SECTIONS_REGISTRY: SectionRegistryItem[] = [
  {
    key: 'hero',
    websiteName: 'Hero Banner',
    description: 'Full-width homepage carousel slides, headlines, CTAs, and Slide 1 benchmark card.',
    editorTarget: { adminSection: 'hero' }
  },
  {
    key: 'valuePillars',
    websiteName: 'Value Pillars',
    description: '4-column trust strip directly below the Hero Banner (Wide Product Range, Quality Assured, etc.).',
    editorTarget: { adminSection: 'sections', subTab: 'valuePillars' }
  },
  {
    key: 'about',
    websiteName: 'About Us',
    description: 'Company overview, operational footprint, corporate profile card, and brands list.',
    editorTarget: { adminSection: 'sections', subTab: 'about' }
  },
  {
    key: 'industries',
    websiteName: 'Key Industries We Serve',
    description: 'Interactive industry cards (Steel Mills, Foundries, Ferroalloy, Cement, Refractory, etc.).',
    editorTarget: { adminSection: 'sections', subTab: 'industries' }
  },
  {
    key: 'products',
    websiteName: 'Our Products',
    description: 'Full catalog of industrial minerals, ores, scrap, and technical specifications.',
    editorTarget: { adminSection: 'products' }
  },
  {
    key: 'statsBanner',
    websiteName: 'Stats & CTA Banner',
    description: 'Dark forest-green 4-KPI banner and "Let\'s Work Together" quote call-to-action strip.',
    editorTarget: { adminSection: 'sections', subTab: 'statsBanner' }
  },
  {
    key: 'quality',
    websiteName: 'Quality & QC',
    description: '10-Step Pre-Shipment QC, Laboratory Testing Scope, and Export Documentation tabs.',
    editorTarget: { adminSection: 'sections', subTab: 'quality' }
  },
  {
    key: 'globalTrade',
    websiteName: 'Global Trade',
    description: 'Interactive world maritime export map, Incoterms® 2020 matrix, and Bulk/Container freight cards.',
    editorTarget: { adminSection: 'sections', subTab: 'globalTrade' }
  },
  {
    key: 'whyUs',
    websiteName: 'Why Buy From Us',
    description: '6-pillar industrial reliability grid explaining why buyers partner with Rich-Mount.',
    editorTarget: { adminSection: 'sections', subTab: 'whyUs' }
  },
  {
    key: 'blog',
    websiteName: 'Market Blog',
    description: 'Market reports, whitepapers, and technical articles section.',
    editorTarget: { adminSection: 'blog' }
  },
  {
    key: 'rfq',
    websiteName: 'Request a Quote (RFQ)',
    description: 'Buyer technical & commercial enquiry submission form.',
    editorTarget: { adminSection: 'sections', subTab: 'rfq' }
  },
  {
    key: 'contact',
    websiteName: 'Contact & Facilities',
    description: 'Registered Head Office (Kerala), Biomass Facility (Karnataka), and operating hours.',
    editorTarget: { adminSection: 'settings' }
  },
  {
    key: 'socialMedia',
    websiteName: 'Social Media Links',
    description: 'LinkedIn, Facebook, Instagram, X, YouTube, and WhatsApp icons in Footer & Top Bar.',
    editorTarget: { adminSection: 'social' }
  },
  {
    key: 'footer',
    websiteName: 'Footer',
    description: 'Bottom slogan banner, navigation links, brand logo, and corporate legal strip.',
    editorTarget: { adminSection: 'sections', subTab: 'footer' }
  },
  {
    key: 'chatWidget',
    websiteName: 'Trade Desk Chat Widget',
    description: 'Floating bottom-right Richexim Export Advisor & live WhatsApp chat widget synced with Live Chat inbox.',
    editorTarget: { adminSection: 'chat', subTab: 'settings' }
  }
];

interface SectionVisibilityManagerProps {
  sections: SiteSectionsConfig;
  onToggleSection: (key: keyof SiteSectionsConfig, websiteName: string, nextEnabled: boolean) => void;
  onJumpToEditor: (adminSection: string, subTab?: string) => void;
}

export const SectionVisibilityManager: React.FC<SectionVisibilityManagerProps> = ({
  sections,
  onToggleSection,
  onJumpToEditor
}) => {
  const enabledCount = WEBSITE_SECTIONS_REGISTRY.filter(
    (item) => sections[item.key]?.isEnabled !== false
  ).length;

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#3A2B25]">Sections Visibility</h2>
          <p className="text-sm text-[#5D3D30]/80 mt-0.5">
            Turn any website section or component on or off with one click. Disabled sections also hide automatically from the navigation menu.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-[#F3EDE4] border border-[#DFD2C0] text-[#314832] px-3.5 py-2 rounded-lg text-xs font-bold self-start">
          <SlidersHorizontal className="w-4 h-4 text-[#955D3F]" />
          <span>
            {enabledCount} of {WEBSITE_SECTIONS_REGISTRY.length} Sections Active
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E4DACB] divide-y divide-[#E4DACB]/70 overflow-hidden">
        {WEBSITE_SECTIONS_REGISTRY.map((item) => {
          const isEnabled = sections[item.key]?.isEnabled !== false;
          return (
            <div
              key={item.key}
              className={`p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                isEnabled ? 'hover:bg-[#FAF8F5]' : 'bg-[#FAF8F5]/75'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-[#3A2B25]">{item.websiteName}</h3>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded border ${
                      isEnabled
                        ? 'bg-[#314832]/10 text-[#314832] border-[#314832]/25'
                        : 'bg-[#F3EDE4] text-[#5D3D30]/70 border-[#DFD2C0]'
                    }`}
                  >
                    {isEnabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    <span>{isEnabled ? 'Visible on Website' : 'Hidden'}</span>
                  </span>
                </div>
                <p className="text-xs text-[#5D3D30]/75">{item.description}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() =>
                    onJumpToEditor(item.editorTarget.adminSection, item.editorTarget.subTab)
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#314832] hover:text-[#5D3D30] bg-white border border-[#DFD2C0] hover:border-[#C18A3D] px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  <span>Edit Content</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSection(item.key, item.websiteName, !isEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    isEnabled ? 'bg-[#314832]' : 'bg-[#DFD2C0]'
                  }`}
                  aria-label={`Toggle ${item.websiteName}`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
