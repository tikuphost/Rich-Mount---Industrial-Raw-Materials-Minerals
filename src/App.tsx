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
import { ProductItem, BlogPost, RFQEnquiry, CompanyInfo } from './types';
import {
  fetchSiteContent,
  fetchEnquiriesFromApi,
  submitEnquiryToApi,
  updateEnquiryStatusInApi,
  deleteEnquiryInApi,
  updateSiteSettingsInApi,
  updateLogoInApi,
  saveProductInApi,
  saveBlogPostInApi,
  deleteBlogPostInApi
} from './services/api';

export default function App() {
  // State management (MySQL via PHP API with verified offline fallback)
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [enquiries, setEnquiries] = useState<RFQEnquiry[]>(INITIAL_ENQUIRIES);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(COMPANY_INFO);

  // Modals & filter state
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [rfqPrefillProduct, setRfqPrefillProduct] = useState<string>('Iron Ore & Its Products');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  // Load from MySQL via PHP API on mount
  useEffect(() => {
    fetchSiteContent().then(res => {
      if (res.companyInfo) setCompanyInfo(res.companyInfo);
      if (res.products && res.products.length > 0) setProducts(res.products);
      if (res.blogPosts && res.blogPosts.length > 0) setBlogPosts(res.blogPosts);
    });

    fetchEnquiriesFromApi().then(enqs => {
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
    setEnquiries(prev => [newEnquiry, ...prev]);
    await submitEnquiryToApi(newEnquiry);
  };

  const handleUpdateEnquiryStatus = async (id: string, newStatus: RFQEnquiry['status']) => {
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e));
    await updateEnquiryStatusInApi(id, newStatus);
  };

  const handleDeleteEnquiry = async (id: string) => {
    setEnquiries(prev => prev.filter(e => e.id !== id));
    await deleteEnquiryInApi(id);
  };

  const handleAddBlogPost = async (post: BlogPost) => {
    setBlogPosts(prev => [post, ...prev]);
    await saveBlogPostInApi(post);
  };

  const handleUpdateBlogPost = async (updated: BlogPost) => {
    setBlogPosts(prev => prev.map(b => b.id === updated.id ? updated : b));
    await saveBlogPostInApi(updated);
  };

  const handleDeleteBlogPost = async (id: string) => {
    setBlogPosts(prev => prev.filter(b => b.id !== id));
    await deleteBlogPostInApi(id);
  };

  const handleUpdateProduct = async (updated: ProductItem) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    await saveProductInApi(updated);
  };

  const handleUpdateCompanyInfo = async (info: CompanyInfo) => {
    setCompanyInfo(info);
    await updateSiteSettingsInApi(info);
    if (info.logo) {
      await updateLogoInApi(info.logo);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      
      {/* Top Navigation */}
      <Navbar 
        onOpenRFQ={(prodName) => handleOpenRFQ(prodName)} 
        onOpenAdmin={() => setIsAdminOpen(true)}
        enquiriesCount={enquiries.length}
        companyInfo={companyInfo}
        onSelectCategory={(cat) => {
          setActiveCategoryFilter(cat);
          const el = document.getElementById('products');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Hero Section */}
      <Hero 
        onOpenRFQ={() => handleOpenRFQ()} 
      />

      {/* Trust & Credential Metrics */}
      <ValuePillars />

      {/* About Section */}
      <AboutSection />

      {/* Key Industries We Serve */}
      <IndustriesSection />

      {/* Products & Technical Catalog */}
      <ProductsSection 
        products={products}
        onSelectProduct={(product) => setSelectedProduct(product)}
        onOpenRFQForProduct={(productName) => handleOpenRFQ(productName)}
        activeCategoryFilter={activeCategoryFilter}
        setActiveCategoryFilter={setActiveCategoryFilter}
      />

      {/* Dark Green Stats & CTA Banner matching screenshot */}
      <StatsBanner 
        onOpenRFQ={() => handleOpenRFQ()}
      />

      {/* Quality Assurance, 10-step QC & Testing Scope */}
      <QualitySection />

      {/* Global Trade & Export Logistics Matrix */}
      <ExportMatrixSection 
        onOpenRFQ={() => handleOpenRFQ()}
      />

      {/* Why Buy From Us */}
      <WhyUsSection />

      {/* Market Reports & Whitepapers Blog */}
      <BlogSection 
        posts={blogPosts}
        onSelectPost={(post) => setSelectedBlog(post)}
      />

      {/* Request a Technical & Commercial Offer (RFQ) */}
      <RFQSection 
        products={products}
        prefilledProduct={rfqPrefillProduct}
        onEnquirySubmitted={handleEnquirySubmitted}
      />

      {/* Contact Us & Facilities */}
      <ContactSection />

      {/* Footer */}
      <Footer 
        onOpenRFQ={() => handleOpenRFQ()}
        onOpenAdmin={() => setIsAdminOpen(true)}
        companyInfo={companyInfo}
      />

      {/* Floating Chat Widget (Richexim Export Desk + WhatsApp) */}
      <ChatWidget 
        onOpenRFQForProduct={(productName) => handleOpenRFQ(productName)}
      />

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

      {/* Admin Panel Modal */}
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
        onUpdateProduct={handleUpdateProduct}
        companyInfo={companyInfo}
        onUpdateCompanyInfo={setCompanyInfo}
      />

    </div>
  );
}
