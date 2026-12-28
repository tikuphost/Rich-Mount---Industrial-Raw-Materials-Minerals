import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValuePillars } from './components/ValuePillars';
import { AboutSection } from './components/AboutSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ProductsSection } from './components/ProductsSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StatsBanner } from './components/StatsBanner';
import { QualitySection } from './components/QualitySection';
import { ExportMatrixSection } from './components/ExportMatrixSection';
import { WhyUsSection } from './components/WhyUsSection';
import { BlogSection } from './components/BlogSection';
import { BlogDetailModal } from './components/BlogDetailModal';
import { RFQSection } from './components/RFQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { AdminPanel } from './components/AdminPanel';

import {
  INITIAL_PRODUCTS,
  INITIAL_BLOG_POSTS,
  INITIAL_ENQUIRIES,
  COMPANY_INFO
} from './data/initialData';
import {
  INITIAL_SITE_SECTIONS,
  INITIAL_SOCIAL_LINKS,
  INITIAL_MEDIA_ASSETS
} from './data/siteSectionsData';
import {
  ProductItem,
  BlogPost,
  RFQEnquiry,
  CompanyInfo,
  SiteSectionsConfig,
  SocialLinkItem,
  MediaAsset
} from './types';
import {
  fetchSiteContent,
  fetchEnquiriesFromApi,
  submitEnquiryToApi,
  updateEnquiryStatusInApi,
  deleteEnquiryInApi,
  updateSiteSettingsInApi,
  updateLogoInApi,
  saveProductInApi,
  deleteProductInApi,
  saveBlogPostInApi,
  deleteBlogPostInApi,
  saveSocialLinkInApi,
  deleteSocialLinkInApi,
  saveSectionInApi,
  writeLocalCache
} from './services/api';

export default function App() {
  // Full SQL-backed website state (Hostinger MySQL via PHP API + preview cache)
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [enquiries, setEnquiries] = useState<RFQEnquiry[]>(INITIAL_ENQUIRIES);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(COMPANY_INFO);
  const [sections, setSections] = useState<SiteSectionsConfig>(INITIAL_SITE_SECTIONS);
  const [socialLinks, setSocialLinks] = useState<SocialLinkItem[]>(INITIAL_SOCIAL_LINKS);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(INITIAL_MEDIA_ASSETS);

  // Modals & filter state
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [rfqPrefillProduct, setRfqPrefillProduct] = useState<string>('Iron Ore & Its Products');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  // Load all data from Hostinger MySQL via /api/content.php on mount
  useEffect(() => {
    fetchSiteContent().then((res) => {
      if (res.companyInfo) setCompanyInfo(res.companyInfo);
      if (res.products && res.products.length > 0) setProducts(res.products);
      if (res.blogPosts && res.blogPosts.length > 0) setBlogPosts(res.blogPosts);
      if (res.sections) setSections(res.sections);
      if (res.socialLinks) setSocialLinks(res.socialLinks);
      if (res.mediaAssets && res.mediaAssets.length > 0) setMediaAssets(res.mediaAssets);
    });

    fetchEnquiriesFromApi().then((enqs) => {
      if (enqs && enqs.length > 0) setEnquiries(enqs);
    });
  }, []);

  // Handlers
  const handleOpenRFQ = (productName?: string) => {
    if (productName) {
      setRfqPrefillProduct(productName);
    }
    const rfqElement = document.getElementById('rfq');
    if (rfqElement) {
      rfqElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquirySubmitted = async (newEnquiry: RFQEnquiry) => {
    setEnquiries((prev) => {
      const next = [newEnquiry, ...prev];
      writeLocalCache({ enquiries: next });
      return next;
    });
    await submitEnquiryToApi(newEnquiry);
  };

  const handleUpdateEnquiryStatus = async (id: string, newStatus: RFQEnquiry['status']) => {
    setEnquiries((prev) => {
      const next = prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e));
      writeLocalCache({ enquiries: next });
      return next;
    });
    await updateEnquiryStatusInApi(id, newStatus);
  };

  const handleDeleteEnquiry = async (id: string) => {
    setEnquiries((prev) => {
      const next = prev.filter((e) => e.id !== id);
      writeLocalCache({ enquiries: next });
      return next;
    });
    await deleteEnquiryInApi(id);
  };

  const handleAddBlogPost = async (post: BlogPost) => {
    setBlogPosts((prev) => {
      const next = [post, ...prev];
      writeLocalCache({ blogPosts: next });
      return next;
    });
    await saveBlogPostInApi(post);
  };

  const handleUpdateBlogPost = async (updated: BlogPost) => {
    setBlogPosts((prev) => {
      const next = prev.map((b) => (b.id === updated.id ? updated : b));
      writeLocalCache({ blogPosts: next });
      return next;
    });
    await saveBlogPostInApi(updated);
  };

  const handleDeleteBlogPost = async (id: string) => {
    setBlogPosts((prev) => {
      const next = prev.filter((b) => b.id !== id);
      writeLocalCache({ blogPosts: next });
      return next;
    });
    await deleteBlogPostInApi(id);
  };

  const handleAddProduct = async (product: ProductItem) => {
    setProducts((prev) => {
      const next = [product, ...prev];
      writeLocalCache({ products: next });
      return next;
    });
    await saveProductInApi(product);
  };

  const handleUpdateProduct = async (updated: ProductItem) => {
    setProducts((prev) => {
      const next = prev.map((p) => (p.id === updated.id ? updated : p));
      writeLocalCache({ products: next });
      return next;
    });
    await saveProductInApi(updated);
  };

  const handleDeleteProduct = async (id: string) => {
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      writeLocalCache({ products: next });
      return next;
    });
    await deleteProductInApi(id);
  };

  const handleUpdateCompanyInfo = async (info: CompanyInfo) => {
    setCompanyInfo(info);
    writeLocalCache({ companyInfo: info });
    await updateSiteSettingsInApi(info);
    if (info.logo) {
      await updateLogoInApi(info.logo);
    }
  };

  const handleSaveSection = async <K extends keyof SiteSectionsConfig>(
    key: K,
    websiteName: string,
    data: SiteSectionsConfig[K]
  ) => {
    setSections((prev) => {
      const next = { ...prev, [key]: data };
      writeLocalCache({ sections: next });
      return next;
    });
    await saveSectionInApi(key, websiteName, data);
  };

  const handleSaveSocialLink = async (link: SocialLinkItem) => {
    setSocialLinks((prev) => {
      const exists = prev.some((s) => s.id === link.id);
      const next = exists
        ? prev.map((s) => (s.id === link.id ? link : s))
        : [...prev, link];
      writeLocalCache({ socialLinks: next });
      return next;
    });
    await saveSocialLinkInApi(link);
  };

  const handleDeleteSocialLink = async (id: string) => {
    setSocialLinks((prev) => {
      const next = prev.filter((s) => s.id !== id);
      writeLocalCache({ socialLinks: next });
      return next;
    });
    await deleteSocialLinkInApi(id);
  };

  const handleAssetUploaded = (asset: MediaAsset) => {
    setMediaAssets((prev) => {
      if (prev.some((a) => a.url === asset.url)) return prev;
      const next = [asset, ...prev];
      writeLocalCache({ mediaAssets: next });
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#3A2B25] font-sans selection:bg-[#C18A3D]/30 selection:text-[#3A2B25]">

      {/* Top Navigation */}
      <Navbar
        onOpenRFQ={(prodName) => handleOpenRFQ(prodName)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        enquiriesCount={enquiries.length}
        companyInfo={companyInfo}
        sections={sections}
        socialLinks={socialLinks}
        onSelectCategory={(cat) => {
          setActiveCategoryFilter(cat);
          const el = document.getElementById('products');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Hero Banner */}
      {sections.hero.isEnabled !== false && (
        <Hero
          onOpenRFQ={() => handleOpenRFQ()}
          sectionData={sections.hero}
        />
      )}

      {/* Value Pillars */}
      {sections.valuePillars.isEnabled !== false && (
        <ValuePillars sectionData={sections.valuePillars} />
      )}

      {/* About Us */}
      {sections.about.isEnabled !== false && (
        <AboutSection companyInfo={companyInfo} sectionData={sections.about} />
      )}

      {/* Key Industries We Serve */}
      {sections.industries.isEnabled !== false && (
        <IndustriesSection sectionData={sections.industries} />
      )}

      {/* Our Products */}
      {sections.products.isEnabled !== false && (
        <ProductsSection
          products={products}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onOpenRFQForProduct={(productName) => handleOpenRFQ(productName)}
          activeCategoryFilter={activeCategoryFilter}
          setActiveCategoryFilter={setActiveCategoryFilter}
          sectionData={sections.products}
        />
      )}

      {/* Stats & CTA Banner */}
      {sections.statsBanner.isEnabled !== false && (
        <StatsBanner
          onOpenRFQ={() => handleOpenRFQ()}
          sectionData={sections.statsBanner}
        />
      )}

      {/* Quality & QC */}
      {sections.quality.isEnabled !== false && (
        <QualitySection sectionData={sections.quality} />
      )}

      {/* Global Trade */}
      {sections.globalTrade.isEnabled !== false && (
        <ExportMatrixSection
          onOpenRFQ={() => handleOpenRFQ()}
          sectionData={sections.globalTrade}
        />
      )}

      {/* Why Buy From Us */}
      {sections.whyUs.isEnabled !== false && (
        <WhyUsSection sectionData={sections.whyUs} />
      )}

      {/* Market Blog */}
      {sections.blog.isEnabled !== false && (
        <BlogSection
          posts={blogPosts}
          onSelectPost={(post) => setSelectedBlog(post)}
          sectionData={sections.blog}
        />
      )}

      {/* Request a Quote (RFQ) */}
      {sections.rfq.isEnabled !== false && (
        <RFQSection
          products={products}
          prefilledProduct={rfqPrefillProduct}
          onEnquirySubmitted={handleEnquirySubmitted}
          companyInfo={companyInfo}
          sectionData={sections.rfq}
        />
      )}

      {/* Contact & Facilities */}
      {sections.contact.isEnabled !== false && (
        <ContactSection
          companyInfo={companyInfo}
          sectionData={sections.contact}
        />
      )}

      {/* Footer */}
      {sections.footer.isEnabled !== false && (
        <Footer
          onOpenRFQ={() => handleOpenRFQ()}
          onOpenAdmin={() => setIsAdminOpen(true)}
          companyInfo={companyInfo}
          sections={sections}
          socialLinks={socialLinks}
        />
      )}

      {/* Trade Desk Chat Widget */}
      {sections.chatWidget.isEnabled !== false && (
        <ChatWidget
          onOpenRFQForProduct={(productName) => handleOpenRFQ(productName)}
          companyInfo={companyInfo}
          sectionData={sections.chatWidget}
        />
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenRFQForProduct={(productName: string) => handleOpenRFQ(productName)}
      />

      {/* Blog Article Reader Modal */}
      <BlogDetailModal
        post={selectedBlog}
        onClose={() => setSelectedBlog(null)}
        onOpenRFQ={() => handleOpenRFQ()}
      />

      {/* Admin Panel Dashboard */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        enquiries={enquiries}
        onUpdateEnquiryStatus={handleUpdateEnquiryStatus}
        onDeleteEnquiry={handleDeleteEnquiry}
        blogPosts={blogPosts}
        onAddBlogPost={handleAddBlogPost}
        onUpdateBlogPost={handleUpdateBlogPost}
        onDeleteBlogPost={handleDeleteBlogPost}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        companyInfo={companyInfo}
        onUpdateCompanyInfo={handleUpdateCompanyInfo}
        sections={sections}
        onSaveSection={handleSaveSection}
        socialLinks={socialLinks}
        onSaveSocialLink={handleSaveSocialLink}
        onDeleteSocialLink={handleDeleteSocialLink}
        mediaAssets={mediaAssets}
        onAssetUploaded={handleAssetUploaded}
      />

    </div>
  );
}
