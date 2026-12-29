export interface SpecRow {
  parameter: string;
  requirement: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'ores' | 'minerals' | 'scrap' | 'allied';
  tagline: string;
  image: string;
  badge?: string;
  suppliedItems: string[];
  specs: SpecRow[];
  applications: string[];
  standardOrigin?: string;
  minOrder?: string;
  packingOptions?: string[];
  isFeatured?: boolean;
  isEnabled?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string;
  isPublished: boolean;
  tags: string[];
}

export interface RFQEnquiry {
  id: string;
  product: string;
  requiredGrade: string;
  chemicalSpec: string;
  size: string;
  quantity: string;
  monthlyRequirement: string;
  destinationPort: string;
  shipmentTerms: 'FOB' | 'CFR' | 'CIF';
  packingRequirement: string;
  inspectionRequirement: string;
  paymentTerms: string;
  buyerName: string;
  companyName: string;
  email: string;
  phone: string;
  notes?: string;
  createdAt: string;
  status: 'New' | 'Under Review' | 'Commercial Offer Sent' | 'Closed';
}

export interface ChatMessage {
  id: string;
  sessionId?: string;
  sender: 'user' | 'bot' | 'agent';
  senderName?: string | null;
  text: string;
  timestamp: string;
  quickActions?: { label: string; action: string }[];
}

export interface ChatSession {
  id: string;
  sessionToken?: string;
  visitorName: string;
  visitorCompany: string;
  visitorEmail: string;
  visitorPhone: string;
  pageUrl?: string;
  status: 'open' | 'resolved';
  unreadForAdmin: number;
  unreadForVisitor: number;
  lastMessage: string;
  lastSender: 'user' | 'bot' | 'agent';
  lastMessageAt: string;
  createdAt: string;
}

export interface LogoConfig {
  sourceType: 'preset' | 'upload' | 'url' | 'svg';
  presetId?: 'mountain' | 'shield' | 'monogram';
  imageUrl?: string;
  darkImageUrl?: string;
  svgCode?: string;
  height: number;
  brandName: string;
  brandSubline: string;
  showText: boolean;
}

export type SocialPlatform =
  | 'linkedin'
  | 'facebook'
  | 'instagram'
  | 'twitter'
  | 'youtube'
  | 'whatsapp'
  | 'website';

export interface SocialLinkItem {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
  isEnabled: boolean;
  sortOrder: number;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  category: string;
}

export interface HeroSlideItem {
  id: string;
  indexLabel: string;
  tabTitle: string;
  tabSubtitle: string;
  kicker: string;
  headline: string;
  subline: string[];
  description: string;
  image: string;
  imageAlt: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  highlightLabel: string;
  metrics: { label: string; value: string }[];
  iconKey: 'layers' | 'ship' | 'shield' | 'flame';
  isEnabled: boolean;
}

export interface ValuePillarItem {
  id: string;
  title: string;
  desc: string;
  iconKey: 'layers' | 'shield' | 'globe' | 'handshake';
  isEnabled: boolean;
}

export interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  materials: string[];
  iconKey: 'factory' | 'flame' | 'layers' | 'building' | 'grid' | 'cog' | 'warehouse';
  isEnabled: boolean;
}

export interface StatBannerItem {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  iconKey: 'globe' | 'truck' | 'shield' | 'users';
  isEnabled: boolean;
}

export interface WhyUsPillarItem {
  id: string;
  title: string;
  desc: string;
  iconKey: 'target' | 'sliders' | 'check' | 'repeat' | 'file' | 'trending';
  isEnabled: boolean;
}

export interface SiteSectionsConfig {
  hero: {
    isEnabled: boolean;
    showBenchmarkOnFirstSlide: boolean;
    showTrustStrip: boolean;
    trustItems: string[];
    slides: HeroSlideItem[];
  };
  valuePillars: {
    isEnabled: boolean;
    items: ValuePillarItem[];
  };
  about: {
    isEnabled: boolean;
    eyebrow: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    operationalFootprint: string;
    quoteLine1: string;
    quoteLine2: string;
    quoteHighlight: string;
    image: string;
    brands: string[];
  };
  industries: {
    isEnabled: boolean;
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: IndustryItem[];
  };
  products: {
    isEnabled: boolean;
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  statsBanner: {
    isEnabled: boolean;
    stats: StatBannerItem[];
    ctaEyebrow: string;
    ctaLine1: string;
    ctaHighlight: string;
    ctaButtonText: string;
  };
  quality: {
    isEnabled: boolean;
    eyebrow: string;
    heading: string;
    subtitle: string;
    mineralsLabImage: string;
    scrapLabImage: string;
    showFlowTab: boolean;
    showTestingTab: boolean;
    showDocsTab: boolean;
    steps: { step: string; title: string; desc: string }[];
    docs: { id: string; title: string; desc: string }[];
  };
  globalTrade: {
    isEnabled: boolean;
    eyebrow: string;
    heading: string;
    subtitle: string;
    gatewayPortsCount: string;
    buyerCountriesCount: string;
    maxParcelCapacity: string;
    bulkVesselImage: string;
    containerFreightImage: string;
    exportMatrix: { label: string; value: string }[];
  };
  whyUs: {
    isEnabled: boolean;
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: WhyUsPillarItem[];
  };
  blog: {
    isEnabled: boolean;
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  rfq: {
    isEnabled: boolean;
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  contact: {
    isEnabled: boolean;
    eyebrow: string;
    heading: string;
    subtitle: string;
    headOfficeImage: string;
    biomassFacilityImage: string;
    keralaFacility?: {
      isEnabled: boolean;
      name: string;
      badge: string;
      unitTitle: string;
      address: string;
      state: string;
      gpsLabel: string;
      mapUrl: string;
      image: string;
    };
  };
  socialMedia: {
    isEnabled: boolean;
    showInTopBar: boolean;
    showInFooter: boolean;
  };
  footer: {
    isEnabled: boolean;
    sloganEyebrow: string;
    sloganHeading: string;
    motto: string;
    showMotto: boolean;
  };
  chatWidget: {
    isEnabled: boolean;
    title: string;
    subtitle: string;
    welcomeMessage: string;
    autoReplyEnabled?: boolean;
  };
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  license: string;
  yearEstablished: string;
  gst: string;
  website: string;
  email: string;
  customerCare: string;
  whatsApp: string;
  emergencyContact: string;
  logo?: LogoConfig;
  registeredOffice: {
    address: string;
    mapUrl: string;
  };
  biomassFacility: {
    address: string;
    mapUrl: string;
  };
  businessHours: string;
  weeklyHoliday: string;
}
