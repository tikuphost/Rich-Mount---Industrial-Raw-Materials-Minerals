import { SiteSectionsConfig, SocialLinkItem, MediaAsset } from '../types';
import {
  QUALITY_DOCS_LIST,
  PRE_SHIPMENT_STEPS,
  EXPORT_FORMAT_MATRIX
} from './initialData';

export const INITIAL_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'social-linkedin',
    platform: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/company/richexim',
    isEnabled: true,
    sortOrder: 1
  },
  {
    id: 'social-facebook',
    platform: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/richexim',
    isEnabled: true,
    sortOrder: 2
  },
  {
    id: 'social-instagram',
    platform: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/richexim',
    isEnabled: true,
    sortOrder: 3
  },
  {
    id: 'social-twitter',
    platform: 'twitter',
    label: 'X / Twitter',
    url: 'https://x.com/richexim',
    isEnabled: true,
    sortOrder: 4
  },
  {
    id: 'social-youtube',
    platform: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@richexim',
    isEnabled: true,
    sortOrder: 5
  },
  {
    id: 'social-whatsapp',
    platform: 'whatsapp',
    label: 'WhatsApp Export Desk',
    url: 'https://wa.me/918105233700',
    isEnabled: true,
    sortOrder: 6
  }
];

export const INITIAL_MEDIA_ASSETS: MediaAsset[] = [
  { id: 'img-logo-official', title: 'Rich-Mount Official Gold R Logo', url: '/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png', category: 'Brand Logo' },
  { id: 'img-1', title: 'Iron Ore Quarry', url: '/assets/images/hero-iron-ore-quarry.jpg', category: 'Hero & Ores' },
  { id: 'img-2', title: 'Maritime Export Port', url: '/assets/images/hero-maritime-export-port.jpg', category: 'Hero & Logistics' },
  { id: 'img-3', title: 'Steelworks & Smelting', url: '/assets/images/hero-steel-metallurgy.jpg', category: 'Hero & Metallurgy' },
  { id: 'img-4', title: 'High-Purity Quartz', url: '/assets/images/mineral-high-purity-quartz.jpg', category: 'Minerals' },
  { id: 'img-5', title: 'Manganese Ore', url: '/assets/images/mineral-manganese-chrome-ore.jpg', category: 'Ores' },
  { id: 'img-6', title: 'Chrome Ore Lumps', url: '/assets/images/product-chrome-ore.jpg', category: 'Ores' },
  { id: 'img-7', title: 'Steel Mill Scale', url: '/assets/images/industrial-mill-scale-steel.jpg', category: 'Scrap & Scale' },
  { id: 'img-8', title: 'Limestone & Dolomite', url: '/assets/images/product-limestone-dolomite.jpg', category: 'Minerals' },
  { id: 'img-9', title: 'Natural & FGD Gypsum', url: '/assets/images/product-gypsum-mineral.jpg', category: 'Minerals' },
  { id: 'img-10', title: 'Biomass Pellets', url: '/assets/images/industrial-biomass-pellets.jpg', category: 'Biomass' },
  { id: 'img-11', title: 'Metal Scrap Yard', url: '/assets/images/product-metal-scrap-yard.jpg', category: 'Scrap & Scale' },
  { id: 'img-12', title: 'Spices & Agro Export', url: '/assets/images/product-spices-export.jpg', category: 'Allied' }
];

export const INITIAL_SITE_SECTIONS: SiteSectionsConfig = {
  hero: {
    isEnabled: true,
    showBenchmarkOnFirstSlide: true,
    showTrustStrip: true,
    trustItems: [
      'Government of India Licensed',
      'SGS / Intertek / BV Inspection',
      'Vessel, Bulk & Containerized'
    ],
    slides: [
      {
        id: 'iron-ore-supply',
        indexLabel: '01',
        tabTitle: 'Industrial Ores & Minerals',
        tabSubtitle: 'Iron Ore · Manganese · Chrome',
        kicker: 'Global Supply · Sustainable Growth',
        headline: 'Industrial Raw Materials & Minerals',
        subline: ['Reliable Sourcing', 'Quality-Controlled Supply', 'Global Export'],
        description:
          'We supply and export industrial minerals, ores, metallurgical raw materials, ferrous and non-ferrous scrap to manufacturers, steel mills, foundries, ferroalloy producers, cement plants, refractory manufacturers, and mineral-processing industries worldwide.',
        image: '/assets/images/hero-iron-ore-quarry.jpg',
        imageAlt: 'Open-cast iron ore quarry with heavy mining excavator loading haul truck at golden hour',
        primaryCta: 'Request a Technical & Commercial Offer',
        secondaryCta: 'Explore Our Products',
        secondaryHref: '#products',
        highlightLabel: 'Metallurgical Ore Benchmarks',
        metrics: [
          { label: 'Iron Ore Grade', value: 'Fe 55–67%+' },
          { label: 'Sampling Standard', value: 'ISO 3082' },
          { label: 'Parcel Capacity', value: '5K–55K MT' }
        ],
        iconKey: 'layers',
        isEnabled: true
      },
      {
        id: 'maritime-export',
        indexLabel: '02',
        tabTitle: 'Global Maritime Logistics',
        tabSubtitle: 'Vessel Charters · 20ft FCL',
        kicker: 'Indian Gateway Ports · Worldwide Maritime Delivery',
        headline: 'Bulk Vessel Charters & Containerized Export',
        subline: ['Handysize & Supramax Parcels', 'FOB, CFR & CIF Incoterms', 'SGS / Intertek Verified'],
        description:
          'Direct mine-mouth to port consolidation across Mangalore, Cochin, Chennai, Haldia, and Mundra—supported by independent marine draft surveys, moisture protection, and full negotiable trade documentation.',
        image: '/assets/images/hero-maritime-export-port.jpg',
        imageAlt: 'Bulk mineral carrier ship loading industrial ore at maritime export terminal at sunrise',
        primaryCta: 'Request Port Freight Quote',
        secondaryCta: 'Explore Global Trade',
        secondaryHref: '#global-trade',
        highlightLabel: 'Maritime Dispatch Capabilities',
        metrics: [
          { label: 'Export Reach', value: '30+ Nations' },
          { label: '20ft FCL Payload', value: '27.5 MT Max' },
          { label: 'Cargo Insurance', value: '110% ICC-A' }
        ],
        iconKey: 'ship',
        isEnabled: true
      },
      {
        id: 'high-purity-quartz',
        indexLabel: '03',
        tabTitle: 'High-Purity Minerals',
        tabSubtitle: 'Quartz · Limestone · Gypsum',
        kicker: 'Solar PV · Float Glass · Cement & Ceramics',
        headline: 'High-Purity Quartz, Silica & Flux Minerals',
        subline: ['SiO₂ up to 99.9%', 'Low-Iron < 0.02% Fe₂O₃', 'Custom Particle Sizing'],
        description:
          'Beneficiated high-purity quartz lumps, washed foundry silica sand, high-calcium calcitic limestone, and natural or FGD gypsum engineered for solar ingot, container glass, refractory, and cement operations.',
        image: '/assets/images/mineral-high-purity-quartz.jpg',
        imageAlt: 'High-purity white crystalline quartz lumps and processed silica sand yard',
        primaryCta: 'Request Mineral Specification Offer',
        secondaryCta: 'View Mineral Catalog',
        secondaryHref: '#products',
        highlightLabel: 'Chemical Purity Thresholds',
        metrics: [
          { label: 'Quartz Purity', value: '99.9% SiO₂' },
          { label: 'Iron Limit', value: '< 0.02% Fe₂O₃' },
          { label: 'Export Packing', value: '1.25 MT FIBC' }
        ],
        iconKey: 'shield',
        isEnabled: true
      },
      {
        id: 'steel-metallurgy',
        indexLabel: '04',
        tabTitle: 'Steelworks & Circular Inputs',
        tabSubtitle: 'Mill Scale · Scrap · Biomass',
        kicker: 'Integrated Steel Plants · Foundries · Clean Boilers',
        headline: 'Furnace-Ready Mill Scale, Scrap & Biomass',
        subline: ['68–72%+ Total Fe Mill Scale', 'ISRI Certified Metal Scrap', 'Clean Agro Biomass Fuel'],
        description:
          'High-yield iron oxide mill scale for clinker and sinter enrichment, 100% radiation-screened HMS 1&2 and non-ferrous scrap, plus high-calorific industrial biomass pellets from our Davanagere production facility.',
        image: '/assets/images/hero-steel-metallurgy.jpg',
        imageAlt: 'Integrated steelworks pouring molten steel ladle beneath overhead heavy bridge cranes',
        primaryCta: 'Consult Our Metallurgical Desk',
        secondaryCta: 'View Quality Protocols',
        secondaryHref: '#quality',
        highlightLabel: 'Furnace & Safety Verification',
        metrics: [
          { label: 'Mill Scale Fe', value: '68–72%+' },
          { label: 'Radiation Scan', value: '0.00 μSv/h' },
          { label: 'Biomass GCV', value: '4,800 kcal' }
        ],
        iconKey: 'flame',
        isEnabled: true
      }
    ]
  },
  valuePillars: {
    isEnabled: true,
    items: [
      { id: 'vp-1', title: 'Wide Product Range', desc: 'From ores to industrial minerals', iconKey: 'layers', isEnabled: true },
      { id: 'vp-2', title: 'Quality Assured', desc: 'As per international standards', iconKey: 'shield', isEnabled: true },
      { id: 'vp-3', title: 'Global Supply', desc: 'Bulk, containerized & vessel quantities', iconKey: 'globe', isEnabled: true },
      { id: 'vp-4', title: 'Reliable Partner', desc: 'Long-term business relationships', iconKey: 'handshake', isEnabled: true }
    ]
  },
  about: {
    isEnabled: true,
    eyebrow: 'ABOUT US',
    heading: 'Global Supply of Industrial Minerals & Raw Materials',
    paragraph1:
      'is a Government of India–licensed manufacturer and trader serving domestic and global markets with industrial raw materials, minerals, metals, and scrap.',
    paragraph2:
      'Our sourcing network enables us to offer materials in bulk, containerized, and vessel quantities, subject to availability and buyer specifications. All materials can be supplied against buyer-approved specifications, inspection requirements, and applicable international trade standards.',
    operationalFootprint:
      'With primary administrative headquarters in Alleppey, Kerala and heavy biomass manufacturing facilities in Davanagere, Karnataka, Rich-Mount operates integrated logistics connecting mining concessions in Karnataka, Odisha, and Rajasthan directly to major maritime gateway ports including Mangalore, Cochin, Chennai, Haldia, and Mundra.',
    quoteLine1: 'Trusted Materials',
    quoteLine2: 'for a Stronger,',
    quoteHighlight: 'Sustainable World.',
    image: '/assets/images/hero-maritime-export-port.jpg',
    brands: ['Iron Ore & Ores', 'Biomass Fuel', 'Spices Export', 'FMCG Products']
  },
  industries: {
    isEnabled: true,
    eyebrow: 'KEY INDUSTRIES WE SERVE',
    heading: 'Engineered Sourcing for Heavy Manufacturing',
    subtitle:
      'Tailoring chemical purity, physical sizing, and delivery schedules to the exact operational needs of industrial consumers worldwide.',
    items: [
      {
        id: 'ind-0',
        name: 'Steel Mills',
        iconKey: 'factory',
        tagline: 'Integrated steel plants, mini steel mills, EAF/IF, blast furnaces, DRI sponge iron, sinter & pellet plants',
        materials: ['Iron Ore Lumps & Fines', 'DRI Pellets', 'Manganese Ore', 'Limestone Flux', 'Mill Scale'],
        isEnabled: true
      },
      {
        id: 'ind-1',
        name: 'Foundries',
        iconKey: 'flame',
        tagline: 'Iron & steel foundries, non-ferrous casting, moulding sands, desulfurization fluxes',
        materials: ['Quartz Foundry Sand', 'High-grade Manganese', 'Cast Iron Scrap', 'Lime Flux'],
        isEnabled: true
      },
      {
        id: 'ind-2',
        name: 'Ferroalloy Producers',
        iconKey: 'layers',
        tagline: 'High-Carbon Ferro Manganese (HC FeMn), Silico Manganese (SiMn), Charge Chrome & Ferro-Silicon',
        materials: ['Manganese Ore (High Mn/Fe)', 'Quartzite Lumps', 'Chrome Ore', 'Mill Scale'],
        isEnabled: true
      },
      {
        id: 'ind-3',
        name: 'Cement Plants',
        iconKey: 'building',
        tagline: 'Raw meal iron corrector, clinker flux, cement retarders, and kiln alternative fuels',
        materials: ['Limestone (High CaO)', 'Mill Scale (68%+ Total Fe)', 'Gypsum (FGD/Natural)', 'Biomass Fuel'],
        isEnabled: true
      },
      {
        id: 'ind-4',
        name: 'Refractory Manufacturers',
        iconKey: 'grid',
        tagline: 'High-alumina & silica bricks, magnesite-chrome refractories, monolithic castables',
        materials: ['High-Purity Quartz', 'Refractory Chrome Ore', 'Industrial Silica', 'Calcined Minerals'],
        isEnabled: true
      },
      {
        id: 'ind-5',
        name: 'Mineral Processing Industries',
        iconKey: 'cog',
        tagline: 'Beneficiation plants, micronizing facilities, synthetic pigments, and chemical processors',
        materials: ['Quartz Powder & Silica', 'Manganese Concentrate', 'Sea Shell Calcium', 'Biochar'],
        isEnabled: true
      },
      {
        id: 'ind-6',
        name: 'Manufacturing Companies',
        iconKey: 'warehouse',
        tagline: 'Glass container manufacturing, ceramics, solar PV ingot crucibles, paints, and biomass boilers',
        materials: ['Low-Iron Quartz Glass Grade', 'Biomass Pellets & Briquettes', 'FMCG & Agro Commodities'],
        isEnabled: true
      }
    ]
  },
  products: {
    isEnabled: true,
    eyebrow: 'OUR PRODUCTS',
    heading: 'A Complete Range of Industrial Minerals',
    subtitle:
      'Sourced according to the technical requirements of the end-use industry against buyer-approved chemical and physical specifications.'
  },
  statsBanner: {
    isEnabled: true,
    stats: [
      { id: 'stat-1', label: 'Global Reach', value: '30+', sublabel: 'Countries Served', iconKey: 'globe', isEnabled: true },
      { id: 'stat-2', label: 'Flexible Supply', value: 'Bulk, Containerized', sublabel: '& Vessel Quantities', iconKey: 'truck', isEnabled: true },
      { id: 'stat-3', label: 'Quality Focus', value: '100%', sublabel: 'Compliance Driven', iconKey: 'shield', isEnabled: true },
      { id: 'stat-4', label: 'Trusted Partner', value: 'Long-term', sublabel: 'Business Relationships', iconKey: 'users', isEnabled: true }
    ],
    ctaEyebrow: "LET'S WORK TOGETHER",
    ctaLine1: 'Reliable Supply.',
    ctaHighlight: 'Sustainable Growth.',
    ctaButtonText: 'Request a Quote'
  },
  quality: {
    isEnabled: true,
    eyebrow: 'QUALITY ASSURANCE & TECHNICAL VERIFICATION',
    heading: 'Pre-Shipment Quality Control & Trade Documentation',
    subtitle:
      'Every shipment undergoes systematic testing, third-party inspection (SGS, Intertek, Bureau Veritas), and comprehensive compliance documentation before vessel dispatch.',
    mineralsLabImage: '/assets/images/product-chrome-ore.jpg',
    scrapLabImage: '/assets/images/product-metal-scrap-yard.jpg',
    showFlowTab: true,
    showTestingTab: true,
    showDocsTab: true,
    steps: PRE_SHIPMENT_STEPS,
    docs: QUALITY_DOCS_LIST
  },
  globalTrade: {
    isEnabled: true,
    eyebrow: 'GLOBAL MARITIME TRADE & EXPORT LOGISTICS',
    heading: 'Worldwide Maritime Corridors & Trade Execution',
    subtitle:
      'Connecting Indian mineral belts and processing plants directly to steel mills, glassworks, and cement ports across 30+ countries via bulk vessel charters and heavy-duty containerized shipping.',
    gatewayPortsCount: '5',
    buyerCountriesCount: '30+',
    maxParcelCapacity: '55K MT',
    bulkVesselImage: '/assets/images/hero-maritime-export-port.jpg',
    containerFreightImage: '/assets/images/product-metal-scrap-yard.jpg',
    exportMatrix: EXPORT_FORMAT_MATRIX
  },
  whyUs: {
    isEnabled: true,
    eyebrow: 'WHY BUY FROM US',
    heading: 'Built for Industrial Reliability & Trust',
    subtitle:
      'Why steel plants, foundries, and cement conglomerates choose Rich-Mount Metallic & Allied Exporters as their long-term supply partner.',
    items: [
      {
        id: 'wu-1',
        title: 'Industrial-Grade Sourcing',
        desc: 'Materials are sourced strictly according to the technical requirements and furnace thermodynamics of the end-use industry.',
        iconKey: 'target',
        isEnabled: true
      },
      {
        id: 'wu-2',
        title: 'Specification-Based Supply',
        desc: 'We work against the buyer’s required chemical, physical, and size specifications rather than offering generic commodity grades.',
        iconKey: 'sliders',
        isEnabled: true
      },
      {
        id: 'wu-3',
        title: 'Quality Verification',
        desc: 'Independent third-party inspection (SGS, Intertek, Bureau Veritas) and laboratory testing can be arranged for qualifying transactions.',
        iconKey: 'check',
        isEnabled: true
      },
      {
        id: 'wu-4',
        title: 'Consistent Supply Programs',
        desc: 'For suitable commodities and approved sources, we develop recurring monthly supply contracts and guaranteed laycan schedules.',
        iconKey: 'repeat',
        isEnabled: true
      },
      {
        id: 'wu-5',
        title: 'Export Documentation',
        desc: 'We handle complete documentation required for international commodity shipments including COA, Certificate of Origin, and B/L.',
        iconKey: 'file',
        isEnabled: true
      },
      {
        id: 'wu-6',
        title: 'Competitive Procurement',
        desc: 'Our sourcing network enables us to consolidate material directly from primary producers, processors, and industrial generators.',
        iconKey: 'trending',
        isEnabled: true
      }
    ]
  },
  blog: {
    isEnabled: true,
    eyebrow: 'MARKET REPORTS & TECHNICAL INSIGHTS',
    heading: 'Industrial Minerals & Export Whitepapers',
    subtitle:
      'Metallurgical insights, export logistics guides, and raw material grading standards authored by Rich-Mount specialists.'
  },
  rfq: {
    isEnabled: true,
    eyebrow: 'COMMERCIAL DESK',
    heading: 'Request a Technical & Commercial Offer',
    subtitle:
      'Submit your specific chemical thresholds, quantity, destination port, and delivery schedule. Our technical team responds within 24 business hours.'
  },
  contact: {
    isEnabled: true,
    eyebrow: 'CONNECT WITH OUR GLOBAL EXPORT DESK',
    heading: 'Registered Offices & Production Facilities',
    subtitle:
      'Reach our administrative headquarters in Alleppey, Kerala, our production facility in Kottayam, Kerala, or our biomass production unit in Davanagere, Karnataka.',
    headOfficeImage: '/assets/images/hero-maritime-export-port.jpg',
    biomassFacilityImage: '/assets/images/industrial-biomass-pellets.jpg',
    keralaFacility: {
      isEnabled: true,
      name: 'RICHMOUNT KOTTAYAM',
      badge: 'Production Facility II · Kottayam, Kerala',
      unitTitle: 'Kerala Industrial Processing & Production Unit',
      address: 'RICHMOUNT KOTTAYAM, Kottayam District, Kerala, India',
      state: 'Kerala, India',
      gpsLabel: '9.642009, 76.496506',
      mapUrl: 'https://maps.google.com/?q=9.642009,76.496506',
      image: '/assets/images/mineral-high-purity-quartz.jpg'
    }
  },
  socialMedia: {
    isEnabled: true,
    showInTopBar: false,
    showInFooter: true
  },
  footer: {
    isEnabled: true,
    sloganEyebrow: 'INDUSTRIAL RAW MATERIALS • MINERALS • METALS • SCRAP • SPICES • BIOMASS FUEL • FMCG',
    sloganHeading: 'Reliable Sourcing. Verified Quality. Global Supply.',
    motto: 'Minerals for a Better Tomorrow',
    showMotto: true
  },
  chatWidget: {
    isEnabled: true,
    title: 'Rich-Mount Export Advisor',
    subtitle: 'Direct WhatsApp Available',
    welcomeMessage:
      'Welcome to the Rich-Mount & Richexim Export Desk. I can help you with technical specifications (Fe %, SiO₂, Mn %), inspection standards, container stuffing, or shipping incoterms (FOB/CFR/CIF).',
    autoReplyEnabled: true
  }
};
