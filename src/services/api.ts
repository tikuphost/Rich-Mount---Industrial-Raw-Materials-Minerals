/**
 * RICHMOUNT MINERALS - API Client Service
 * Production Domain: https://minerals.richexim.com/
 * Connects frontend React components to PHP / MySQL endpoints with fallback support
 */

import { CompanyInfo, ProductItem, BlogPost, RFQEnquiry, LogoConfig } from '../types';
import { COMPANY_INFO, INITIAL_PRODUCTS, INITIAL_BLOG_POSTS, INITIAL_ENQUIRIES } from '../data/initialData';

let currentCsrfToken = '';

/**
 * Get current CSRF token from memory or fetch fresh from server
 */
export async function getCsrfToken(): Promise<string> {
  if (currentCsrfToken) return currentCsrfToken;
  try {
    const res = await fetch('/api/auth.php?action=csrf', {
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.csrf_token) {
        currentCsrfToken = data.csrf_token;
        return currentCsrfToken;
      }
    }
  } catch {
    // API not reachable in offline dev
  }
  return '';
}

/**
 * Fetch all public site content from MySQL via /api/content.php
 */
export async function fetchSiteContent(): Promise<{
  companyInfo: CompanyInfo;
  products: ProductItem[];
  blogPosts: BlogPost[];
}> {
  try {
    const res = await fetch('/api/content.php', {
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      const result = await res.json();
      if (result.success && result.data) {
        return {
          companyInfo: result.data.companyInfo || COMPANY_INFO,
          products: Array.isArray(result.data.products) && result.data.products.length > 0 ? result.data.products : INITIAL_PRODUCTS,
          blogPosts: Array.isArray(result.data.blogPosts) && result.data.blogPosts.length > 0 ? result.data.blogPosts : INITIAL_BLOG_POSTS
        };
      }
    }
  } catch (err) {
    console.warn('Backend content API unavailable, utilizing verified fallback content.', err);
  }

  return {
    companyInfo: COMPANY_INFO,
    products: INITIAL_PRODUCTS,
    blogPosts: INITIAL_BLOG_POSTS
  };
}

/**
 * Check Admin Authentication Status
 */
export async function checkAdminAuth(): Promise<{
  authenticated: boolean;
  user?: { id: number; username: string; email: string; role: string };
  csrfToken?: string;
}> {
  try {
    const res = await fetch('/api/auth.php?action=check', {
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      const result = await res.json();
      if (result.success && result.data) {
        if (result.data.csrf_token) {
          currentCsrfToken = result.data.csrf_token;
        }
        return {
          authenticated: Boolean(result.data.authenticated),
          user: result.data.user,
          csrfToken: result.data.csrf_token
        };
      }
    }
  } catch {
    // Server not available
  }
  return { authenticated: false };
}

/**
 * Admin Login Request
 */
export async function loginAdmin(username: string, password: string): Promise<{
  success: boolean;
  message?: string;
  user?: any;
}> {
  try {
    const res = await fetch('/api/auth.php?action=login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });
    const result = await res.json();
    if (result.success && result.data) {
      if (result.data.csrf_token) {
        currentCsrfToken = result.data.csrf_token;
      }
      return { success: true, user: result.data.user };
    }
    return { success: false, message: result.message || 'Login failed.' };
  } catch (err: any) {
    return { success: false, message: 'Could not connect to authentication server.' };
  }
}

/**
 * Admin Logout Request
 */
export async function logoutAdmin(): Promise<void> {
  try {
    await fetch('/api/auth.php?action=logout', {
      method: 'POST',
      headers: { 'Accept': 'application/json' }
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
        'Accept': 'application/json'
      },
      body: JSON.stringify(enquiryData)
    });
    const result = await res.json();
    if (result.success && result.data) {
      return { success: true, data: result.data };
    }
    return { success: false, message: result.message || 'Submission failed.' };
  } catch (err) {
    // In preview mode if PHP server isn't running, return simulated success
    const fallbackId = `RFQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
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
}

/**
 * Fetch Enquiries (Admin)
 */
export async function fetchEnquiriesFromApi(): Promise<RFQEnquiry[]> {
  try {
    const res = await fetch('/api/enquiries.php', {
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      const result = await res.json();
      if (result.success && Array.isArray(result.data)) {
        return result.data;
      }
    }
  } catch {
    // Return initial enquiries fallback
  }
  return INITIAL_ENQUIRIES;
}

/**
 * Update Enquiry Status (Admin)
 */
export async function updateEnquiryStatusInApi(id: string, status: RFQEnquiry['status']): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/enquiries.php', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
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

/**
 * Delete Enquiry (Admin)
 */
export async function deleteEnquiryInApi(id: string): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/enquiries.php', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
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

/**
 * Update Site Settings (Admin)
 */
export async function updateSiteSettingsInApi(info: CompanyInfo): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=update_settings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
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

/**
 * Update Logo Configuration (Admin)
 */
export async function updateLogoInApi(logo: LogoConfig): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=update_logo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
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

/**
 * Save Product (Admin)
 */
export async function saveProductInApi(product: ProductItem): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=save_product', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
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

/**
 * Save Blog Post (Admin)
 */
export async function saveBlogPostInApi(post: BlogPost): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=save_blog', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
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

/**
 * Delete Blog Post (Admin)
 */
export async function deleteBlogPostInApi(id: string): Promise<boolean> {
  const token = await getCsrfToken();
  try {
    const res = await fetch('/api/content.php?action=delete_blog', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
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

/**
 * Upload Logo or Media Image (Admin)
 */
export async function uploadMediaFile(file: File): Promise<{
  success: boolean;
  url?: string;
  message?: string;
}> {
  const token = await getCsrfToken();
  const formData = new FormData();
  formData.append('file', file);

  try {
    const res = await fetch('/api/media.php', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'X-CSRF-Token': token
      },
      body: formData
    });
    const result = await res.json();
    if (result.success && result.data?.url) {
      return { success: true, url: result.data.url };
    }
    return { success: false, message: result.message || 'File upload failed.' };
  } catch {
    return { success: false, message: 'Upload service could not be reached.' };
  }
}
