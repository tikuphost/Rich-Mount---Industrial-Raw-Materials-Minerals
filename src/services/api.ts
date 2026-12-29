/**
 * RICHMOUNT MINERALS - API Client Service
 * Production Domain: https://minerals.richexim.com/
 * Connects frontend React components to PHP / MySQL endpoints (Hostinger Shared Hosting)
 * with local preview storage fallback when running outside a PHP server.
 */

import {
  CompanyInfo,
  ProductItem,
  BlogPost,
  RFQEnquiry,
  LogoConfig,
  SocialLinkItem,
  SiteSectionsConfig,
  MediaAsset,
  ChatMessage,
  ChatSession
} from '../types';
import {
  COMPANY_INFO,
  INITIAL_PRODUCTS,
  INITIAL_BLOG_POSTS,
  INITIAL_ENQUIRIES
} from '../data/initialData';
import {
  INITIAL_SITE_SECTIONS,
  INITIAL_SOCIAL_LINKS,
  INITIAL_MEDIA_ASSETS
} from '../data/siteSectionsData';

let currentCsrfToken = '';

const LOCAL_STORAGE_KEY = 'rm_minerals_cms_preview_v2';
const PREVIEW_SALT = 'rm2026mineral84f9a2c1';
const PREVIEW_PASSWORD_HASH =
  '0f6478c1e7a371b24dbf617e150a714f6592662f8128413b6e1e21b3da1fbb15';

interface LocalCache {
  companyInfo?: CompanyInfo;
  products?: ProductItem[];
  blogPosts?: BlogPost[];
  socialLinks?: SocialLinkItem[];
  sections?: SiteSectionsConfig;
  mediaAssets?: MediaAsset[];
  enquiries?: RFQEnquiry[];
}

function readLocalCache(): LocalCache {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as LocalCache;
  } catch {
    return {};
  }
}

export function writeLocalCache(patch: Partial<LocalCache>): void {
  try {
    const existing = readLocalCache();
    window.localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ ...existing, ...patch })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function mergeSections(
  incoming?: Partial<SiteSectionsConfig> | Record<string, any>
): SiteSectionsConfig {
  if (!incoming || typeof incoming !== 'object') {
    return INITIAL_SITE_SECTIONS;
  }
  const merged: any = {};
  (Object.keys(INITIAL_SITE_SECTIONS) as (keyof SiteSectionsConfig)[]).forEach((key) => {
    const base = INITIAL_SITE_SECTIONS[key];
    const override = (incoming as any)[key];
    if (key === 'contact' && override && typeof override === 'object') {
      const baseContact = INITIAL_SITE_SECTIONS.contact;
      merged[key] = {
        ...baseContact,
        ...override,
        keralaFacility: {
          ...baseContact.keralaFacility,
          ...(override.keralaFacility && typeof override.keralaFacility === 'object'
            ? override.keralaFacility
            : {})
        }
      };
    } else {
      merged[key] =
        override && typeof override === 'object' ? { ...base, ...override } : base;
    }
  });
  return merged as SiteSectionsConfig;
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Get current CSRF token from memory or fetch fresh from server
 */
export async function getCsrfToken(): Promise<string> {
  if (currentCsrfToken) return currentCsrfToken;
  try {
    const res = await fetch('/api/auth.php?action=csrf', {
      headers: { Accept: 'application/json' }
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      if (data.success && data.data?.csrf_token) {
        currentCsrfToken = data.data.csrf_token;
        return currentCsrfToken;
      }
      if (data.success && data.csrf_token) {
        currentCsrfToken = data.csrf_token;
        return currentCsrfToken;
      }
    }
  } catch {
    // API not reachable in static preview
  }
  return '';
}

/**
 * Fetch all site content from MySQL via /api/content.php
 */
export async function fetchSiteContent(): Promise<{
  companyInfo: CompanyInfo;
  products: ProductItem[];
  blogPosts: BlogPost[];
  socialLinks: SocialLinkItem[];
  sections: SiteSectionsConfig;
  mediaAssets: MediaAsset[];
  isLiveSql: boolean;
}> {
  try {
    const res = await fetch('/api/content.php', {
      headers: { Accept: 'application/json' }
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success && result.data) {
        return {
          companyInfo: result.data.companyInfo || COMPANY_INFO,
          products:
            Array.isArray(result.data.products) && result.data.products.length > 0
              ? result.data.products
              : INITIAL_PRODUCTS,
          blogPosts:
            Array.isArray(result.data.blogPosts) && result.data.blogPosts.length > 0
              ? result.data.blogPosts
              : INITIAL_BLOG_POSTS,
          socialLinks:
            Array.isArray(result.data.socialLinks) && result.data.socialLinks.length > 0
              ? result.data.socialLinks
              : INITIAL_SOCIAL_LINKS,
          sections: mergeSections(result.data.sections),
          mediaAssets:
            Array.isArray(result.data.mediaAssets) && result.data.mediaAssets.length > 0
              ? result.data.mediaAssets
              : INITIAL_MEDIA_ASSETS,
          isLiveSql: true
        };
      }
    }
  } catch {
    // Static preview fallback below
  }

  const cached = readLocalCache();
  const cachedCompanyInfo = cached.companyInfo
    ? {
        ...cached.companyInfo,
        logo:
          cached.companyInfo.logo &&
          cached.companyInfo.logo.sourceType === 'preset' &&
          !cached.companyInfo.logo.imageUrl
            ? COMPANY_INFO.logo
            : cached.companyInfo.logo || COMPANY_INFO.logo
      }
    : COMPANY_INFO;
  return {
    companyInfo: cachedCompanyInfo,
    products:
      Array.isArray(cached.products) && cached.products.length > 0
        ? cached.products
        : INITIAL_PRODUCTS,
    blogPosts:
      Array.isArray(cached.blogPosts) && cached.blogPosts.length > 0
        ? cached.blogPosts
        : INITIAL_BLOG_POSTS,
    socialLinks:
      Array.isArray(cached.socialLinks) && cached.socialLinks.length > 0
        ? cached.socialLinks
        : INITIAL_SOCIAL_LINKS,
    sections: mergeSections(cached.sections),
    mediaAssets:
      Array.isArray(cached.mediaAssets) && cached.mediaAssets.length > 0
        ? cached.mediaAssets
        : INITIAL_MEDIA_ASSETS,
    isLiveSql: false
  };
}

/**
 * Check Admin Authentication Status
 */
export async function checkAdminAuth(): Promise<{
  authenticated: boolean;
  offline?: boolean;
  user?: { id: number; username: string; email: string; role: string };
  csrfToken?: string;
}> {
  try {
    const res = await fetch('/api/auth.php?action=check', {
      headers: { Accept: 'application/json' }
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { authenticated: false, offline: true };
    }
    if (res.ok) {
      const result = await res.json();
      if (result.success && result.data) {
        if (result.data.csrf_token) {
          currentCsrfToken = result.data.csrf_token;
        }
        return {
          authenticated: Boolean(result.data.authenticated),
          offline: false,
          user: result.data.user,
          csrfToken: result.data.csrf_token
        };
      }
    }
    return { authenticated: false, offline: false };
  } catch {
    return { authenticated: false, offline: true };
  }
}

/**
 * Admin Login Request (Hostinger PHP/MySQL primary; credential-verified offline fallback)
 */
export async function loginAdmin(
  username: string,
  password: string
): Promise<{
  success: boolean;
  offline?: boolean;
  message?: string;
  user?: { id: number; username: string; email: string; role: string };
}> {
  try {
    const res = await fetch('/api/auth.php?action=login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({ username, password })
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success && result.data) {
        if (result.data.csrf_token) {
          currentCsrfToken = result.data.csrf_token;
        }
        return { success: true, offline: false, user: result.data.user };
      }
      return {
        success: false,
        offline: false,
        message: result.message || 'Invalid username or password.'
      };
    }
  } catch {
    // Fall through to offline preview verification
  }

  // Static preview (no PHP server running): still enforce credential check
  const normalizedUser = username.trim().toLowerCase();
  const digest = await sha256Hex(PREVIEW_SALT + password);
  if (
    (normalizedUser === 'admin' || normalizedUser === 'info@richexim.com') &&
    digest === PREVIEW_PASSWORD_HASH
  ) {
    return {
      success: true,
      offline: true,
      user: {
        id: 1,
        username: 'admin',
        email: 'info@richexim.com',
        role: 'admin'
      }
    };
  }

  return {
    success: false,
    offline: true,
    message: 'Invalid admin username or password.'
  };
}

/**
 * Change Admin Password (Hostinger MySQL)
 */
export async function changeAdminPasswordInApi(
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; message: string }> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/auth.php?action=change_password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword
      })
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const result = await res.json();
      return {
        success: Boolean(result.success),
        message: result.message || (result.success ? 'Password updated.' : 'Update failed.')
      };
    }
  } catch {
    // Offline preview
  }
  return {
    success: false,
    message: 'Password updates require your live Hostinger PHP/MySQL server.'
  };
}

/**
 * Admin Logout Request
 */
export async function logoutAdmin(): Promise<void> {
  try {
    await fetch('/api/auth.php?action=logout', {
      method: 'POST',
      headers: { Accept: 'application/json' }
    });
  } catch {
    // Ignore error
  }
  currentCsrfToken = '';
}

/**
 * Submit RFQ Enquiry (Saves to MySQL)
 */
export async function submitEnquiryToApi(enquiryData: Partial<RFQEnquiry>): Promise<{
  success: boolean;
  data?: RFQEnquiry;
  message?: string;
}> {
  try {
    const res = await fetch('/api/enquiries.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(enquiryData)
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success && result.data) {
        return { success: true, data: result.data };
      }
      return { success: false, message: result.message || 'Submission failed.' };
    }
  } catch {
    // Offline preview fallback
  }
  const fallbackId = `RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const fullEnquiry: RFQEnquiry = {
    id: fallbackId,
    product: enquiryData.product || '',
    requiredGrade: enquiryData.requiredGrade || '',
    chemicalSpec: enquiryData.chemicalSpec || '',
    size: enquiryData.size || '',
    quantity: enquiryData.quantity || '',
    monthlyRequirement: enquiryData.monthlyRequirement || '',
    destinationPort: enquiryData.destinationPort || '',
    shipmentTerms: enquiryData.shipmentTerms || 'CIF',
    packingRequirement: enquiryData.packingRequirement || '',
    inspectionRequirement: enquiryData.inspectionRequirement || '',
    paymentTerms: enquiryData.paymentTerms || '',
    buyerName: enquiryData.buyerName || '',
    companyName: enquiryData.companyName || '',
    email: enquiryData.email || '',
    phone: enquiryData.phone || '',
    notes: enquiryData.notes || '',
    createdAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
    status: 'New'
  };
  return { success: true, data: fullEnquiry };
}

/**
 * Fetch Enquiries (Admin)
 */
export async function fetchEnquiriesFromApi(): Promise<RFQEnquiry[]> {
  try {
    const res = await fetch('/api/enquiries.php', {
      headers: { Accept: 'application/json' }
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success && Array.isArray(result.data)) {
        return result.data;
      }
    }
  } catch {
    // Fallback
  }
  const cached = readLocalCache();
  return Array.isArray(cached.enquiries) ? cached.enquiries : INITIAL_ENQUIRIES;
}

export async function updateEnquiryStatusInApi(
  id: string,
  status: RFQEnquiry['status']
): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/enquiries.php', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ id, status })
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function deleteEnquiryInApi(id: string): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/enquiries.php', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ id })
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function updateSiteSettingsInApi(info: CompanyInfo): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=update_settings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify(info)
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function updateLogoInApi(logo: LogoConfig): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=update_logo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ logo })
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function saveProductInApi(product: ProductItem): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=save_product', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify(product)
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function deleteProductInApi(id: string): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=delete_product', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ id })
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function saveBlogPostInApi(post: BlogPost): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=save_blog', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify(post)
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function deleteBlogPostInApi(id: string): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=delete_blog', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ id })
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function saveSocialLinkInApi(link: SocialLinkItem): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=save_social_link', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify(link)
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function deleteSocialLinkInApi(id: string): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=delete_social_link', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ id })
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function saveSectionInApi(
  sectionKey: keyof SiteSectionsConfig,
  sectionName: string,
  data: any
): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=save_section', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ sectionKey, sectionName, data })
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function saveAllSectionsInApi(
  sections: SiteSectionsConfig
): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=save_all_sections', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ sections })
    });
    const result = await res.json();
    return Boolean(result.success);
  } catch {
    return false;
  }
}

function xhrUploadMedia(
  file: File,
  csrfToken: string,
  onProgress?: (percent: number) => void
): Promise<{
  status: number;
  contentType: string;
  bodyText: string;
  networkError?: boolean;
}> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('file', file);

    xhr.open('POST', '/api/media.php', true);
    xhr.withCredentials = true;
    xhr.timeout = 45000;
    xhr.setRequestHeader('Accept', 'application/json');
    if (csrfToken) {
      xhr.setRequestHeader('X-CSRF-Token', csrfToken);
    }

    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable && onProgress) {
        onProgress(Math.min(99, Math.round((ev.loaded / ev.total) * 100)));
      }
    };

    xhr.onload = () => {
      resolve({
        status: xhr.status,
        contentType: xhr.getResponseHeader('content-type') || '',
        bodyText: xhr.responseText || ''
      });
    };

    xhr.onerror = () => {
      resolve({ status: 0, contentType: '', bodyText: '', networkError: true });
    };

    xhr.ontimeout = () => {
      resolve({ status: 408, contentType: '', bodyText: '', networkError: true });
    };

    xhr.send(formData);
  });
}

export async function uploadMediaFile(
  file: File,
  onProgress?: (percent: number) => void
): Promise<{
  success: boolean;
  url?: string;
  offline?: boolean;
  message?: string;
}> {
  let token = await getCsrfToken();
  let attempt = await xhrUploadMedia(file, token, onProgress);

  // Auto-refresh CSRF token once if session token rotated (HTTP 403)
  if (attempt.status === 403 && attempt.contentType.includes('application/json')) {
    currentCsrfToken = '';
    token = await getCsrfToken();
    if (token) {
      attempt = await xhrUploadMedia(file, token, onProgress);
    }
  }

  if (attempt.networkError) {
    return {
      success: false,
      offline: true,
      message: 'Upload endpoint not reachable in static preview.'
    };
  }

  if (!attempt.contentType.includes('application/json')) {
    const trimmedBody = attempt.bodyText.trimStart();
    const isStaticNonPhpHost =
      attempt.status === 404 ||
      attempt.status === 405 ||
      attempt.status === 501 ||
      attempt.status === 200 ||
      trimmedBody.startsWith('<?php') ||
      trimmedBody.startsWith('<!doctype') ||
      trimmedBody.startsWith('<!DOCTYPE') ||
      trimmedBody.startsWith('<html');

    if (attempt.status === 413) {
      return {
        success: false,
        offline: false,
        message: 'Image is larger than the server upload limit. Try a smaller image.'
      };
    }
    if (isStaticNonPhpHost) {
      return {
        success: false,
        offline: true,
        message: 'Running in local preview without PHP upload server.'
      };
    }
    return {
      success: false,
      offline: false,
      message: `Upload failed on server (HTTP ${attempt.status}).`
    };
  }

  try {
    const result = JSON.parse(attempt.bodyText);
    if (attempt.status >= 200 && attempt.status < 300 && result.success && result.data?.url) {
      onProgress?.(100);
      return { success: true, url: result.data.url, offline: false };
    }
    return {
      success: false,
      offline: false,
      message: result.message || 'Server rejected the image upload.'
    };
  } catch {
    return {
      success: false,
      offline: true,
      message: 'Invalid response from upload service.'
    };
  }
}

// =========================================================================
// LIVE TRADE DESK CHAT API (Hostinger MySQL /api/chat.php + Local Preview)
// =========================================================================

export const CHAT_UPDATED_EVENT = 'rm-chat-updated';
const LOCAL_CHAT_STORE_KEY = 'rm_minerals_chat_store_v1';

interface LocalChatStore {
  sessions: ChatSession[];
  messagesBySession: Record<string, ChatMessage[]>;
}

const INITIAL_PREVIEW_CHAT_STORE: LocalChatStore = {
  sessions: [
    {
      id: 'CHAT-2026-1042',
      sessionToken: 'preview-seed-token-1042',
      visitorName: 'Kenji Takahashi',
      visitorCompany: 'Nippon Refractories Trading Co.',
      visitorEmail: 'k.takahashi@nipponrefractories.jp',
      visitorPhone: '+81 3 5521 8840',
      pageUrl: '/#products',
      status: 'open',
      unreadForAdmin: 1,
      unreadForVisitor: 0,
      lastMessage:
        'Can you supply 1,500 MT low-iron Quartz Lumps (Fe2O3 < 0.02%) CFR Yokohama in 1.25 MT jumbo bags?',
      lastSender: 'user',
      lastMessageAt: '2026-09-19 07:42:00',
      createdAt: '2026-09-19 07:40:00'
    },
    {
      id: 'CHAT-2026-1039',
      sessionToken: 'preview-seed-token-1039',
      visitorName: 'Rashed Al-Suwaidi',
      visitorCompany: 'Emirates Clinker & Cement LLC',
      visitorEmail: 'rashed@emiratesclinker.ae',
      visitorPhone: '+971 50 442 7819',
      pageUrl: '/#global-trade',
      status: 'resolved',
      unreadForAdmin: 0,
      unreadForVisitor: 0,
      lastMessage:
        'Thank you, we have submitted RFQ-2026-8940 and await the SGS certificate sample.',
      lastSender: 'user',
      lastMessageAt: '2026-09-18 11:25:00',
      createdAt: '2026-09-18 11:10:00'
    }
  ],
  messagesBySession: {
    'CHAT-2026-1042': [
      {
        id: 'MSG-SEED-1042-1',
        sessionId: 'CHAT-2026-1042',
        sender: 'user',
        senderName: 'Kenji Takahashi',
        text: 'Hello, do you export high-purity quartz lumps for fused silica and glass plants?',
        timestamp: '2026-09-19 07:40:00'
      },
      {
        id: 'MSG-SEED-1042-2',
        sessionId: 'CHAT-2026-1042',
        sender: 'bot',
        senderName: 'Export Advisor',
        text: 'Our Quartz Ore supplies range from SiO₂ 95% to 99.9% high-purity grade. For glass and solar photovoltaic crucibles, we supply low-iron quartz with Fe₂O₃ < 0.02%, whiteness > 92%, and tightly classified grain sizes packed in 1.25 MT UV-protected jumbo bags.',
        timestamp: '2026-09-19 07:40:05'
      },
      {
        id: 'MSG-SEED-1042-3',
        sessionId: 'CHAT-2026-1042',
        sender: 'user',
        senderName: 'Kenji Takahashi',
        text: 'Can you supply 1,500 MT low-iron Quartz Lumps (Fe2O3 < 0.02%) CFR Yokohama in 1.25 MT jumbo bags?',
        timestamp: '2026-09-19 07:42:00'
      }
    ],
    'CHAT-2026-1039': [
      {
        id: 'MSG-SEED-1039-1',
        sessionId: 'CHAT-2026-1039',
        sender: 'user',
        senderName: 'Rashed Al-Suwaidi',
        text: 'Do you provide SGS inspection and COA for Steel Mill Scale shipments to Jebel Ali?',
        timestamp: '2026-09-18 11:10:00'
      },
      {
        id: 'MSG-SEED-1039-2',
        sessionId: 'CHAT-2026-1039',
        sender: 'agent',
        senderName: 'admin',
        text: 'Yes Mr. Al-Suwaidi — every Mill Scale parcel to Jebel Ali includes independent SGS load-port sampling, Total Fe / FeO / Oil COA, and weighbridge certificates. Would you like us to prepare a 2,000 MT CIF quote?',
        timestamp: '2026-09-18 11:18:00'
      },
      {
        id: 'MSG-SEED-1039-3',
        sessionId: 'CHAT-2026-1039',
        sender: 'user',
        senderName: 'Rashed Al-Suwaidi',
        text: 'Thank you, we have submitted RFQ-2026-8940 and await the SGS certificate sample.',
        timestamp: '2026-09-18 11:25:00'
      }
    ]
  }
};

function formatNowSql(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function randomHex(bytes = 12): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function readLocalChatStore(): LocalChatStore {
  try {
    const raw = window.localStorage.getItem(LOCAL_CHAT_STORE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        LOCAL_CHAT_STORE_KEY,
        JSON.stringify(INITIAL_PREVIEW_CHAT_STORE)
      );
      return JSON.parse(JSON.stringify(INITIAL_PREVIEW_CHAT_STORE));
    }
    const parsed = JSON.parse(raw) as LocalChatStore;
    if (Array.isArray(parsed.sessions) && parsed.messagesBySession) {
      return parsed;
    }
  } catch {
    // Fallback to initial seed
  }
  return JSON.parse(JSON.stringify(INITIAL_PREVIEW_CHAT_STORE));
}

function writeLocalChatStore(store: LocalChatStore): void {
  try {
    window.localStorage.setItem(LOCAL_CHAT_STORE_KEY, JSON.stringify(store));
    window.dispatchEvent(new Event(CHAT_UPDATED_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function sortSessions(sessions: ChatSession[]): ChatSession[] {
  return [...sessions].sort((a, b) => {
    if (a.status !== b.status) return a.status === 'open' ? -1 : 1;
    return b.lastMessageAt.localeCompare(a.lastMessageAt);
  });
}

export async function sendVisitorChatToApi(payload: {
  sessionId?: string;
  sessionToken?: string;
  visitorName?: string;
  visitorCompany?: string;
  visitorEmail?: string;
  visitorPhone?: string;
  pageUrl?: string;
  message: string;
  botReply?: string;
}): Promise<{
  success: boolean;
  session?: ChatSession;
  messages?: ChatMessage[];
  isLiveSql?: boolean;
}> {
  try {
    const res = await fetch('/api/chat.php?action=send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success && result.data) {
        window.dispatchEvent(new Event(CHAT_UPDATED_EVENT));
        return {
          success: true,
          session: result.data.session,
          messages: result.data.messages,
          isLiveSql: true
        };
      }
    }
  } catch {
    // Static preview fallback below
  }

  const store = readLocalChatStore();
  const now = formatNowSql();
  let session = store.sessions.find(
    (s) =>
      payload.sessionId &&
      payload.sessionToken &&
      s.id === payload.sessionId &&
      s.sessionToken === payload.sessionToken
  );

  if (!session) {
    const id = `CHAT-${new Date().getFullYear()}-${randomHex(3).toUpperCase()}`;
    const token = randomHex(24);
    session = {
      id,
      sessionToken: token,
      visitorName: payload.visitorName?.trim() || 'Website Visitor',
      visitorCompany: payload.visitorCompany?.trim() || '',
      visitorEmail: payload.visitorEmail?.trim() || '',
      visitorPhone: payload.visitorPhone?.trim() || '',
      pageUrl: payload.pageUrl || '/',
      status: 'open',
      unreadForAdmin: 1,
      unreadForVisitor: 0,
      lastMessage: payload.message.slice(0, 500),
      lastSender: 'user',
      lastMessageAt: now,
      createdAt: now
    };
    store.sessions.unshift(session);
    store.messagesBySession[id] = [];
  } else {
    if (payload.visitorName?.trim()) session.visitorName = payload.visitorName.trim();
    if (payload.visitorCompany?.trim()) session.visitorCompany = payload.visitorCompany.trim();
    if (payload.visitorEmail?.trim()) session.visitorEmail = payload.visitorEmail.trim();
    if (payload.visitorPhone?.trim()) session.visitorPhone = payload.visitorPhone.trim();
    session.status = 'open';
    session.unreadForAdmin = (session.unreadForAdmin || 0) + 1;
    session.unreadForVisitor = 0;
    session.lastMessage = payload.message.slice(0, 500);
    session.lastSender = 'user';
    session.lastMessageAt = now;
  }

  const msgs = store.messagesBySession[session.id] || [];
  msgs.push({
    id: `MSG-${Date.now()}-${randomHex(3)}`,
    sessionId: session.id,
    sender: 'user',
    senderName: session.visitorName,
    text: payload.message,
    timestamp: now
  });

  const hasAgentReplied = msgs.some((m) => m.sender === 'agent');
  if (payload.botReply && !hasAgentReplied) {
    msgs.push({
      id: `MSG-${Date.now() + 1}-${randomHex(3)}`,
      sessionId: session.id,
      sender: 'bot',
      senderName: 'Export Advisor',
      text: payload.botReply,
      timestamp: now
    });
  }

  store.messagesBySession[session.id] = msgs;
  store.sessions = sortSessions(store.sessions);
  writeLocalChatStore(store);

  return {
    success: true,
    session,
    messages: msgs,
    isLiveSql: false
  };
}

export async function pollVisitorChatFromApi(
  sessionId: string,
  sessionToken: string,
  markRead = true
): Promise<{
  success: boolean;
  session?: ChatSession;
  messages?: ChatMessage[];
  notFound?: boolean;
}> {
  try {
    const qs = new URLSearchParams({
      action: 'poll',
      session_id: sessionId,
      token: sessionToken,
      mark_read: markRead ? '1' : '0'
    });
    const res = await fetch(`/api/chat.php?${qs.toString()}`, {
      headers: { Accept: 'application/json' }
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const result = await res.json();
      if (res.status === 404) {
        return { success: false, notFound: true };
      }
      if (res.ok && result.success && result.data) {
        return {
          success: true,
          session: result.data.session,
          messages: result.data.messages
        };
      }
    }
  } catch {
    // Fallback below
  }

  const store = readLocalChatStore();
  const session = store.sessions.find(
    (s) => s.id === sessionId && s.sessionToken === sessionToken
  );
  if (!session) {
    return { success: false, notFound: true };
  }
  if (markRead && session.unreadForVisitor > 0) {
    session.unreadForVisitor = 0;
    writeLocalChatStore(store);
  }
  return {
    success: true,
    session,
    messages: store.messagesBySession[session.id] || []
  };
}

export async function updateVisitorChatContactInApi(payload: {
  sessionId: string;
  sessionToken: string;
  visitorName: string;
  visitorCompany: string;
  visitorEmail: string;
  visitorPhone: string;
}): Promise<{ success: boolean; session?: ChatSession }> {
  try {
    const res = await fetch('/api/chat.php?action=update_visitor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success && result.data?.session) {
        window.dispatchEvent(new Event(CHAT_UPDATED_EVENT));
        return { success: true, session: result.data.session };
      }
    }
  } catch {
    // Fallback below
  }

  const store = readLocalChatStore();
  const session = store.sessions.find(
    (s) => s.id === payload.sessionId && s.sessionToken === payload.sessionToken
  );
  if (!session) return { success: false };

  session.visitorName = payload.visitorName.trim() || session.visitorName;
  session.visitorCompany = payload.visitorCompany.trim();
  session.visitorEmail = payload.visitorEmail.trim();
  session.visitorPhone = payload.visitorPhone.trim();
  writeLocalChatStore(store);

  return { success: true, session };
}

export async function fetchChatSessionsFromApi(): Promise<{
  sessions: ChatSession[];
  unreadTotal: number;
  openCount: number;
  isLiveSql: boolean;
}> {
  try {
    const res = await fetch('/api/chat.php?action=list', {
      headers: { Accept: 'application/json' }
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success && result.data) {
        return {
          sessions: result.data.sessions || [],
          unreadTotal: Number(result.data.unreadTotal || 0),
          openCount: Number(result.data.openCount || 0),
          isLiveSql: true
        };
      }
    }
  } catch {
    // Fallback below
  }

  const store = readLocalChatStore();
  const sessions = sortSessions(store.sessions);
  return {
    sessions,
    unreadTotal: sessions.reduce((acc, s) => acc + (s.unreadForAdmin || 0), 0),
    openCount: sessions.filter((s) => s.status === 'open').length,
    isLiveSql: false
  };
}

export async function fetchChatMessagesFromApi(sessionId: string): Promise<{
  session?: ChatSession;
  messages: ChatMessage[];
}> {
  try {
    const qs = new URLSearchParams({ action: 'messages', session_id: sessionId });
    const res = await fetch(`/api/chat.php?${qs.toString()}`, {
      headers: { Accept: 'application/json' }
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success && result.data) {
        return {
          session: result.data.session,
          messages: result.data.messages || []
        };
      }
    }
  } catch {
    // Fallback below
  }

  const store = readLocalChatStore();
  const session = store.sessions.find((s) => s.id === sessionId);
  return {
    session,
    messages: store.messagesBySession[sessionId] || []
  };
}

export async function sendAdminChatReplyInApi(
  sessionId: string,
  message: string,
  adminName = 'Export Desk'
): Promise<{
  success: boolean;
  session?: ChatSession;
  messages?: ChatMessage[];
}> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/chat.php?action=reply', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ sessionId, message })
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success && result.data) {
        window.dispatchEvent(new Event(CHAT_UPDATED_EVENT));
        return {
          success: true,
          session: result.data.session,
          messages: result.data.messages
        };
      }
    }
  } catch {
    // Fallback below
  }

  const store = readLocalChatStore();
  const session = store.sessions.find((s) => s.id === sessionId);
  if (!session) return { success: false };

  const now = formatNowSql();
  const msgs = store.messagesBySession[sessionId] || [];
  msgs.push({
    id: `MSG-${Date.now()}-${randomHex(3)}`,
    sessionId,
    sender: 'agent',
    senderName: adminName,
    text: message,
    timestamp: now
  });
  store.messagesBySession[sessionId] = msgs;

  session.status = 'open';
  session.unreadForAdmin = 0;
  session.unreadForVisitor = (session.unreadForVisitor || 0) + 1;
  session.lastMessage = message.slice(0, 500);
  session.lastSender = 'agent';
  session.lastMessageAt = now;
  store.sessions = sortSessions(store.sessions);
  writeLocalChatStore(store);

  return { success: true, session, messages: msgs };
}

export async function markChatSessionReadInApi(sessionId: string): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/chat.php?action=mark_read', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ sessionId })
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      return Boolean(result.success);
    }
  } catch {
    // Fallback below
  }

  const store = readLocalChatStore();
  const session = store.sessions.find((s) => s.id === sessionId);
  if (session && session.unreadForAdmin > 0) {
    session.unreadForAdmin = 0;
    writeLocalChatStore(store);
  }
  return true;
}

export async function updateChatSessionStatusInApi(
  sessionId: string,
  status: 'open' | 'resolved'
): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/chat.php?action=status', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ sessionId, status })
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success) {
        window.dispatchEvent(new Event(CHAT_UPDATED_EVENT));
        return true;
      }
    }
  } catch {
    // Fallback below
  }

  const store = readLocalChatStore();
  const session = store.sessions.find((s) => s.id === sessionId);
  if (!session) return false;
  session.status = status;
  session.unreadForAdmin = 0;
  store.sessions = sortSessions(store.sessions);
  writeLocalChatStore(store);
  return true;
}

export async function deleteChatSessionInApi(sessionId: string): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/chat.php?action=delete', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': token
      },
      body: JSON.stringify({ sessionId })
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const result = await res.json();
      if (result.success) {
        window.dispatchEvent(new Event(CHAT_UPDATED_EVENT));
        return true;
      }
    }
  } catch {
    // Fallback below
  }

  const store = readLocalChatStore();
  store.sessions = store.sessions.filter((s) => s.id !== sessionId);
  delete store.messagesBySession[sessionId];
  writeLocalChatStore(store);
  return true;
}

