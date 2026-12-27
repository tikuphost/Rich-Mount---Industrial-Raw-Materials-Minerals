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
  sender: 'user' | 'bot' | 'agent';
  text: string;
  timestamp: string;
  quickActions?: { label: string; action: string }[];
}

export interface LogoConfig {
  sourceType: 'preset' | 'upload' | 'url' | 'svg';
  presetId?: 'mountain' | 'shield' | 'monogram';
  imageUrl?: string;          // For uploaded base64 image or image URL (light background / navbar)
  darkImageUrl?: string;      // Optional logo for dark background (footer)
  svgCode?: string;           // Direct raw SVG XML markup
  height: number;             // Logo height in px (default 44)
  brandName: string;          // e.g. "RICH-MOUNT"
  brandSubline: string;       // e.g. "METALLIC & ALLIED EXPORTERS"
  showText: boolean;          // Whether to display brand name text beside the emblem/image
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
