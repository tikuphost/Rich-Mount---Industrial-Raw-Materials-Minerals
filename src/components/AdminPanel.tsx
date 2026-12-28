import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  FileText,
  Image as ImageIcon,
  Inbox,
  Building2,
  LogOut,
  Menu,
  X,
  Lock,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Plus,
  PenLine,
  Eye,
  ChevronRight,
  SlidersHorizontal,
  Share2,
  Sparkles,
  Layers,
  MessageSquare
} from 'lucide-react';
import {
  RFQEnquiry,
  BlogPost,
  ProductItem,
  CompanyInfo,
  LogoConfig,
  SocialLinkItem,
  SiteSectionsConfig,
  MediaAsset,
  ChatSession
} from '../types';
import { RichmountLogo } from './RichmountLogo';
import {
  checkAdminAuth,
  loginAdmin,
  logoutAdmin,
  CHAT_UPDATED_EVENT,
  fetchChatSessionsFromApi
} from '../services/api';
import { ProductsManager } from './admin/ProductsManager';
import { BlogManager } from './admin/BlogManager';
import { EnquiriesManager } from './admin/EnquiriesManager';
import { LogoStudio } from './admin/LogoStudio';
import { CompanySettingsManager } from './admin/CompanySettingsManager';
import { SocialMediaManager } from './admin/SocialMediaManager';
import {
  SectionVisibilityManager,
  WEBSITE_SECTIONS_REGISTRY
} from './admin/SectionVisibilityManager';
import { HeroManager } from './admin/HeroManager';
import { SiteSectionsManager, EditableSectionTab } from './admin/SiteSectionsManager';
import { ChatManager } from './admin/ChatManager';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  enquiries: RFQEnquiry[];
  onUpdateEnquiryStatus: (id: string, status: RFQEnquiry['status']) => void;
  onDeleteEnquiry: (id: string) => void;
  blogPosts: BlogPost[];
  onAddBlogPost: (post: BlogPost) => void;
  onUpdateBlogPost: (post: BlogPost) => void;
  onDeleteBlogPost: (id: string) => void;
  products: ProductItem[];
  onAddProduct: (product: ProductItem) => void;
  onUpdateProduct: (product: ProductItem) => void;
  onDeleteProduct: (id: string) => void;
  companyInfo: CompanyInfo;
  onUpdateCompanyInfo: (info: CompanyInfo) => void;
  sections: SiteSectionsConfig;
  onSaveSection: <K extends keyof SiteSectionsConfig>(
    key: K,
    websiteName: string,
    data: SiteSectionsConfig[K]
  ) => void;
  socialLinks: SocialLinkItem[];
  onSaveSocialLink: (link: SocialLinkItem) => void;
  onDeleteSocialLink: (id: string) => void;
  mediaAssets: MediaAsset[];
  onAssetUploaded: (asset: MediaAsset) => void;
}

type AdminSection =
  | 'overview'
  | 'visibility'
  | 'hero'
  | 'products'
  | 'blog'
  | 'social'
  | 'sections'
  | 'chat'
  | 'enquiries'
  | 'logo'
  | 'settings';

const SECTION_TITLES: Record<AdminSection, string> = {
  overview: 'Overview',
  visibility: 'Sections Visibility',
  hero: 'Hero Banner',
  products: 'Our Products',
  blog: 'Market Blog',
  social: 'Social Media Links',
  sections: 'Website Sections',
  chat: 'Trade Desk Live Chat',
  enquiries: 'Request a Quote (RFQ) Inbox',
  logo: 'Logo & Branding',
  settings: 'Contact & Facilities'
};

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  enquiries,
  onUpdateEnquiryStatus,
  onDeleteEnquiry,
  blogPosts,
  onAddBlogPost,
  onUpdateBlogPost,
  onDeleteBlogPost,
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  companyInfo,
  onUpdateCompanyInfo,
  sections,
  onSaveSection,
  socialLinks,
  onSaveSocialLink,
  onDeleteSocialLink,
  mediaAssets,
  onAssetUploaded
}) => {
  // Authentication State (Always requires verified credentials)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [isOfflineSession, setIsOfflineSession] = useState(false);
  const [adminUser, setAdminUser] = useState<{ username: string; email?: string } | null>(null);
  const [loginUsername, setLoginUsername] = useState('admin');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Navigation & UX State
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [activeSubTab, setActiveSubTab] = useState<EditableSectionTab>('about');
  const [chatInitialTab, setChatInitialTab] = useState<'inbox' | 'settings'>('inbox');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Live Chat Sessions State (Hostinger MySQL /api/chat.php + local preview)
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [isLoadingChats, setIsLoadingChats] = useState(false);

  // Deep-link triggers from Overview Quick Actions
  const [createProductTrigger, setCreateProductTrigger] = useState(0);
  const [createBlogTrigger, setCreateBlogTrigger] = useState(0);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setAuthChecking(true);
    setLoginError(null);

    checkAdminAuth().then((res) => {
      if (!active) return;
      if (res.authenticated && res.user) {
        setIsAuthenticated(true);
        setAdminUser(res.user);
        setIsOfflineSession(false);
      } else if (!isOfflineSession) {
        setIsAuthenticated(false);
        setAdminUser(null);
      }
      setAuthChecking(false);
    });

    return () => {
      active = false;
    };
  }, [isOpen, isOfflineSession]);

  // Auto-hide toast notifications
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const refreshChatSessions = async () => {
    const res = await fetchChatSessionsFromApi();
    setChatSessions(res.sessions);
  };

  // Load & poll live chat conversations when authenticated
  useEffect(() => {
    if (!isOpen || !isAuthenticated) return;

    let cancelled = false;
    setIsLoadingChats(true);
    fetchChatSessionsFromApi().then((res) => {
      if (!cancelled) {
        setChatSessions(res.sessions);
        setIsLoadingChats(false);
      }
    });

    const pollTimer = window.setInterval(() => {
      fetchChatSessionsFromApi().then((res) => {
        if (!cancelled) setChatSessions(res.sessions);
      });
    }, 8000);

    const handleChatUpdated = () => {
      fetchChatSessionsFromApi().then((res) => {
        if (!cancelled) setChatSessions(res.sessions);
      });
    };

    window.addEventListener(CHAT_UPDATED_EVENT, handleChatUpdated);
    window.addEventListener('storage', handleChatUpdated);

    return () => {
      cancelled = true;
      window.clearInterval(pollTimer);
      window.removeEventListener(CHAT_UPDATED_EVENT, handleChatUpdated);
      window.removeEventListener('storage', handleChatUpdated);
    };
  }, [isOpen, isAuthenticated]);

  if (!isOpen) return null;

  const notify = (msg: string) => {
    setToastMessage(msg);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);

    const res = await loginAdmin(loginUsername.trim(), loginPassword);
    setIsLoggingIn(false);

    if (res.success && res.user) {
      setIsAuthenticated(true);
      setAdminUser(res.user);
      setIsOfflineSession(Boolean(res.offline));
      setLoginPassword('');
    } else {
      setLoginError(res.message || 'Incorrect admin username or password. Please try again.');
    }
  };

  const handleLogoutClick = async () => {
    if (!isOfflineSession) {
      await logoutAdmin();
    }
    setIsAuthenticated(false);
    setIsOfflineSession(false);
    setAdminUser(null);
    setActiveSection('overview');
  };

  const handleSaveLogo = (newLogo: LogoConfig) => {
    onUpdateCompanyInfo({
      ...companyInfo,
      logo: newLogo
    });
  };

  const navigateTo = (section: AdminSection, subTab?: string) => {
    setActiveSection(section);
    if (section === 'chat') {
      setChatInitialTab(subTab === 'settings' ? 'settings' : 'inbox');
    } else if (subTab) {
      setActiveSubTab(subTab as EditableSectionTab);
    }
    setIsMobileSidebarOpen(false);
  };

  // =========================================================================
  // 1. MANDATORY CREDENTIAL LOGIN GATE
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 bg-[#3A2B25]/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-[#E4DACB] overflow-hidden">
          <div className="bg-[#3A2B25] px-6 py-6 text-white relative border-b-2 border-[#C18A3D]">
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-[#E0B46A] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close admin sign in"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <RichmountLogo config={companyInfo.logo} variant="dark" customHeight={40} />
            </div>

            <h2 className="text-lg font-bold tracking-tight">Website Admin Sign In</h2>
            <p className="text-xs text-[#F3EDE4]/85 mt-1">
              Sign in with your administrator credentials to edit website sections, products, social links, blog posts, and enquiries.
            </p>
          </div>

          <div className="p-6 space-y-5">
            {authChecking ? (
              <div className="py-10 flex flex-col items-center justify-center gap-3 text-[#5D3D30]">
                <Loader2 className="w-6 h-6 animate-spin text-[#314832]" />
                <span className="text-xs font-medium">Verifying admin session...</span>
              </div>
            ) : (
              <>
                {loginError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                      Admin Username or Email
                    </label>
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      placeholder="admin"
                      className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your admin password"
                      className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoggingIn}
                    className="w-full bg-[#314832] hover:bg-[#5D3D30] disabled:opacity-60 text-white font-bold text-sm py-3 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isLoggingIn ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verifying credentials...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 text-[#E0B46A]" />
                        <span>Sign In to Admin Panel</span>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. FULL-WORKSPACE WEBSITE CONTENT MANAGER
  // =========================================================================
  const pendingEnquiriesCount = enquiries.filter(
    (e) => e.status === 'New' || e.status === 'Under Review'
  ).length;
  const unreadChatsCount = chatSessions.reduce(
    (acc, s) => acc + (s.unreadForAdmin || 0),
    0
  );
  const openChatsCount = chatSessions.filter((s) => s.status === 'open').length;
  const enabledProductsCount = products.filter((p) => p.isEnabled !== false).length;
  const publishedBlogsCount = blogPosts.filter((b) => b.isPublished).length;
  const enabledSocialCount = socialLinks.filter((s) => s.isEnabled).length;
  const enabledSectionsCount = WEBSITE_SECTIONS_REGISTRY.filter(
    (item) => sections[item.key]?.isEnabled !== false
  ).length;

  const navGroups: {
    groupLabel: string;
    items: {
      id: AdminSection;
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      count?: number | string;
      highlightCount?: boolean;
    }[];
  }[] = [
    {
      groupLabel: 'Dashboard',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        {
          id: 'visibility',
          label: 'Sections Visibility',
          icon: SlidersHorizontal,
          count: `${enabledSectionsCount}/${WEBSITE_SECTIONS_REGISTRY.length}`
        }
      ]
    },
    {
      groupLabel: 'Website Sections',
      items: [
        { id: 'hero', label: 'Hero Banner', icon: Sparkles, count: sections.hero.slides.length },
        { id: 'products', label: 'Our Products', icon: Package, count: products.length },
        { id: 'blog', label: 'Market Blog', icon: FileText, count: blogPosts.length },
        {
          id: 'social',
          label: 'Social Media Links',
          icon: Share2,
          count: enabledSocialCount
        },
        { id: 'sections', label: 'Website Sections', icon: Layers }
      ]
    },
    {
      groupLabel: 'Enquiries & Settings',
      items: [
        {
          id: 'chat',
          label: 'Trade Desk Live Chat',
          icon: MessageSquare,
          count: unreadChatsCount > 0 ? unreadChatsCount : openChatsCount,
          highlightCount: unreadChatsCount > 0
        },
        {
          id: 'enquiries',
          label: 'Request a Quote (RFQ)',
          icon: Inbox,
          count: pendingEnquiriesCount > 0 ? pendingEnquiriesCount : enquiries.length,
          highlightCount: pendingEnquiriesCount > 0
        },
        { id: 'logo', label: 'Logo & Branding', icon: ImageIcon },
        { id: 'settings', label: 'Contact & Facilities', icon: Building2 }
      ]
    }
  ];

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#3A2B25] text-white">
      {/* Brand Area */}
      <div className="px-5 py-5 border-b border-[#5D3D30] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <RichmountLogo config={companyInfo.logo} variant="dark" customHeight={34} />
          <p className="text-[11px] text-[#E0B46A] font-medium mt-2">
            SQL Website Manager
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsMobileSidebarOpen(false)}
          className="lg:hidden p-1.5 text-[#E0B46A] hover:text-white rounded-lg cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navGroups.map((group) => (
          <div key={group.groupLabel} className="space-y-1">
            <div className="px-3 text-[11px] font-semibold text-[#C18A3D] tracking-wide">
              {group.groupLabel}
            </div>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#5D3D30] text-white shadow-xs'
                      : 'text-[#F3EDE4]/80 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#E0B46A]' : 'text-[#C18A3D]/80'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span
                      className={`font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded ${
                        item.highlightCount
                          ? 'bg-[#C18A3D] text-[#241914] font-bold'
                          : isActive
                          ? 'bg-[#3A2B25]/80 text-[#E0B46A]'
                          : 'text-[#F3EDE4]/65'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Sidebar Bottom Controls */}
      <div className="p-3.5 border-t border-[#5D3D30] space-y-2">
        <div className="px-3 py-2 rounded-lg bg-[#241914]/60 text-xs border border-[#5D3D30]/70">
          <div className="font-semibold text-white truncate">
            {adminUser?.username || 'admin'}
          </div>
          <div className="text-[11px] text-[#E0B46A]/85 truncate">
            {isOfflineSession ? 'Signed In (Local Preview)' : 'Signed In (Hostinger MySQL)'}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5 text-[#E0B46A]" />
          <span>View Live Website</span>
        </button>

        <button
          type="button"
          onClick={handleLogoutClick}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-[#F3EDE4]/80 hover:text-white hover:bg-white/5 text-xs font-semibold transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#FAF8F5] flex overflow-hidden">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#5D3D30]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 max-w-[82vw] h-full shadow-2xl">{renderSidebarContent()}</div>
          <div
            className="flex-1 bg-[#3A2B25]/70 backdrop-blur-xs"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Contextual Breadcrumb Header */}
        <header className="h-16 bg-white border-b border-[#E4DACB] px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#E4DACB] text-[#3A2B25] hover:bg-[#F3EDE4] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <button
                type="button"
                onClick={() => navigateTo('overview')}
                className="text-[#955D3F] hover:text-[#3A2B25] font-medium hidden sm:inline cursor-pointer"
              >
                Website Manager
              </button>
              <ChevronRight className="w-4 h-4 text-[#DFD2C0] hidden sm:inline shrink-0" />
              <span className="font-bold text-[#3A2B25] truncate">
                {SECTION_TITLES[activeSection]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {toastMessage && (
              <div className="hidden md:inline-flex items-center gap-2 bg-[#F3EDE4] border border-[#DFD2C0] text-[#314832] text-xs font-semibold px-3 py-1.5 rounded-lg animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-[#314832] shrink-0" />
                <span>{toastMessage}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DFD2C0] bg-white hover:bg-[#F3EDE4] text-[#3A2B25] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5 text-[#314832]" />
              <span>View Website</span>
            </button>
          </div>
        </header>

        {/* Mobile Toast Bar */}
        {toastMessage && (
          <div className="md:hidden bg-[#F3EDE4] border-b border-[#DFD2C0] px-4 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#314832]">
            <CheckCircle2 className="w-4 h-4 text-[#314832] shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Scrollable Workspace Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {/* ========================================================= */}
            {/* OVERVIEW HOME SCREEN                                      */}
            {/* ========================================================= */}
            {activeSection === 'overview' && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <h1 className="text-2xl font-bold text-[#3A2B25]">
                    Welcome back, {adminUser?.username || 'Admin'}
                  </h1>
                  <p className="text-sm text-[#5D3D30]/80 mt-1">
                    Every section, product, photo, and social link on your website is synced here and saved directly to SQL.
                  </p>
                </div>

                {/* 4 Clean KPI Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    type="button"
                    onClick={() => navigateTo('visibility')}
                    className="bg-white rounded-xl border border-[#E4DACB] hover:border-[#C18A3D] p-5 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-[#5D3D30]/75">Active Website Sections</div>
                    <div className="text-3xl font-extrabold text-[#314832] font-mono tabular-nums mt-2">
                      {enabledSectionsCount}/{WEBSITE_SECTIONS_REGISTRY.length}
                    </div>
                    <div className="text-xs text-[#955D3F] font-medium mt-1">
                      Toggle visibility →
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('products')}
                    className="bg-white rounded-xl border border-[#E4DACB] hover:border-[#C18A3D] p-5 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-[#5D3D30]/75">Our Products (Visible)</div>
                    <div className="text-3xl font-extrabold text-[#3A2B25] font-mono tabular-nums mt-2">
                      {enabledProductsCount}/{products.length}
                    </div>
                    <div className="text-xs text-[#955D3F] font-medium mt-1">
                      Manage products →
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('chat')}
                    className="bg-white rounded-xl border border-[#E4DACB] hover:border-[#C18A3D] p-5 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-[#5D3D30]/75">Trade Desk Live Chat</div>
                    <div className="text-3xl font-extrabold text-[#3A2B25] font-mono tabular-nums mt-2">
                      {unreadChatsCount > 0 ? unreadChatsCount : openChatsCount}
                    </div>
                    <div className="text-xs text-[#955D3F] font-medium mt-1">
                      {unreadChatsCount > 0
                        ? `${unreadChatsCount} unread · Reply now →`
                        : `${openChatsCount} open chat${openChatsCount === 1 ? '' : 's'} →`}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('enquiries')}
                    className="bg-white rounded-xl border border-[#E4DACB] hover:border-[#C18A3D] p-5 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-[#5D3D30]/75">Pending RFQ Enquiries</div>
                    <div className="text-3xl font-extrabold text-[#C18A3D] font-mono tabular-nums mt-2">
                      {pendingEnquiriesCount}
                    </div>
                    <div className="text-xs text-[#5D3D30]/75 mt-1">
                      {publishedBlogsCount} live blog posts · {enabledSocialCount} social links
                    </div>
                  </button>
                </div>

                {/* Quick Actions Grid */}
                <div className="space-y-3">
                  <h2 className="text-sm font-bold text-[#3A2B25]">Quick Actions</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button
                      type="button"
                      onClick={() => navigateTo('visibility')}
                      className="bg-white hover:bg-[#F3EDE4]/50 rounded-xl border border-[#E4DACB] hover:border-[#C18A3D] p-4 text-left transition-colors cursor-pointer flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#3A2B25] text-[#E0B46A] flex items-center justify-center shrink-0">
                        <SlidersHorizontal className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#3A2B25]">Sections Visibility</div>
                        <div className="text-xs text-[#5D3D30]/75 mt-0.5">
                          Enable or disable any section
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateTo('social')}
                      className="bg-white hover:bg-[#F3EDE4]/50 rounded-xl border border-[#E4DACB] hover:border-[#C18A3D] p-4 text-left transition-colors cursor-pointer flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F3EDE4] text-[#955D3F] flex items-center justify-center shrink-0">
                        <Share2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#3A2B25]">Social Media Links</div>
                        <div className="text-xs text-[#5D3D30]/75 mt-0.5">
                          Edit or toggle social icons
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCreateProductTrigger((n) => n + 1);
                        navigateTo('products');
                      }}
                      className="bg-white hover:bg-[#F3EDE4]/50 rounded-xl border border-[#E4DACB] hover:border-[#C18A3D] p-4 text-left transition-colors cursor-pointer flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F3EDE4] text-[#314832] flex items-center justify-center shrink-0">
                        <Plus className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#3A2B25]">Add to Our Products</div>
                        <div className="text-xs text-[#5D3D30]/75 mt-0.5">
                          Add ores, specs &amp; photo
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCreateBlogTrigger((n) => n + 1);
                        navigateTo('blog');
                      }}
                      className="bg-white hover:bg-[#F3EDE4]/50 rounded-xl border border-[#E4DACB] hover:border-[#C18A3D] p-4 text-left transition-colors cursor-pointer flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F3EDE4] text-[#665D2B] flex items-center justify-center shrink-0">
                        <PenLine className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#3A2B25]">Write Market Blog</div>
                        <div className="text-xs text-[#5D3D30]/75 mt-0.5">
                          Publish market report or guide
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Recent Enquiries Table */}
                <div className="bg-white rounded-xl border border-[#E4DACB] overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#E4DACB]/70 flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-bold text-[#3A2B25]">Recent Request a Quote (RFQ) Submissions</h2>
                      <p className="text-xs text-[#5D3D30]/75">
                        Click any request to view full technical specifications and reply.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('enquiries')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#314832] hover:text-[#955D3F] hover:underline cursor-pointer"
                    >
                      <span>View all</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {enquiries.length === 0 ? (
                    <div className="p-8 text-center text-xs text-[#5D3D30]/70">
                      No buyer quote requests have been received yet.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#FAF8F5] text-[#5D3D30] font-semibold border-b border-[#E4DACB]">
                          <tr>
                            <th className="py-3 px-5">Reference</th>
                            <th className="py-3 px-5">Product</th>
                            <th className="py-3 px-5">Buyer &amp; Company</th>
                            <th className="py-3 px-5">Quantity / Port</th>
                            <th className="py-3 px-5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E4DACB]/60">
                          {enquiries.slice(0, 5).map((item) => (
                            <tr
                              key={item.id}
                              onClick={() => {
                                setSelectedEnquiryId(item.id);
                                navigateTo('enquiries');
                              }}
                              className="hover:bg-[#F3EDE4]/50 cursor-pointer transition-colors"
                            >
                              <td className="py-3.5 px-5 font-mono tabular-nums font-bold text-[#314832]">
                                {item.id}
                              </td>
                              <td className="py-3.5 px-5 font-semibold text-[#3A2B25]">
                                {item.product}
                              </td>
                              <td className="py-3.5 px-5 text-[#5D3D30]">
                                <span className="font-medium text-[#3A2B25]">{item.buyerName}</span>
                                <span className="text-[#955D3F]"> · {item.companyName}</span>
                              </td>
                              <td className="py-3.5 px-5 text-[#5D3D30]">
                                {item.quantity} · {item.destinationPort}
                              </td>
                              <td className="py-3.5 px-5">
                                <span
                                  className={`inline-block font-semibold px-2 py-0.5 rounded border text-[11px] whitespace-nowrap ${
                                    item.status === 'New'
                                      ? 'text-[#5D3D30] bg-[#C18A3D]/20 border-[#C18A3D]/50'
                                      : item.status === 'Under Review'
                                      ? 'text-[#665D2B] bg-[#F3EDE4] border-[#DFD2C0]'
                                      : item.status === 'Commercial Offer Sent'
                                      ? 'text-[#314832] bg-[#314832]/10 border-[#314832]/30'
                                      : 'text-[#5D3D30]/75 bg-[#FAF8F5] border-[#E4DACB]'
                                  }`}
                                >
                                  {item.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SECTIONS VISIBILITY SWITCHBOARD */}
            {activeSection === 'visibility' && (
              <SectionVisibilityManager
                sections={sections}
                onToggleSection={(key, websiteName, nextEnabled) => {
                  onSaveSection(key, websiteName, {
                    ...sections[key],
                    isEnabled: nextEnabled
                  } as any);
                  notify(
                    nextEnabled
                      ? `Enabled "${websiteName}" on your live website.`
                      : `Disabled "${websiteName}" on your live website.`
                  );
                }}
                onJumpToEditor={(adminSec, subTab) =>
                  navigateTo(adminSec as AdminSection, subTab)
                }
              />
            )}

            {/* HERO BANNER MANAGER */}
            {activeSection === 'hero' && (
              <HeroManager
                heroSection={sections.hero}
                onSaveHero={(nextHero) => onSaveSection('hero', 'Hero Banner', nextHero)}
                mediaAssets={mediaAssets}
                onAssetUploaded={onAssetUploaded}
                onNotify={notify}
              />
            )}

            {/* OUR PRODUCTS MANAGER */}
            {activeSection === 'products' && (
              <ProductsManager
                products={products}
                onAddProduct={onAddProduct}
                onUpdateProduct={onUpdateProduct}
                onDeleteProduct={onDeleteProduct}
                onNotify={notify}
                startCreateTrigger={createProductTrigger}
                mediaAssets={mediaAssets}
                onAssetUploaded={onAssetUploaded}
              />
            )}

            {/* MARKET BLOG MANAGER */}
            {activeSection === 'blog' && (
              <BlogManager
                blogPosts={blogPosts}
                onAddBlogPost={onAddBlogPost}
                onUpdateBlogPost={onUpdateBlogPost}
                onDeleteBlogPost={onDeleteBlogPost}
                onNotify={notify}
                startCreateTrigger={createBlogTrigger}
                mediaAssets={mediaAssets}
                onAssetUploaded={onAssetUploaded}
              />
            )}

            {/* SOCIAL MEDIA LINKS MANAGER */}
            {activeSection === 'social' && (
              <SocialMediaManager
                socialLinks={socialLinks}
                socialConfig={sections.socialMedia}
                onSaveSocialLink={onSaveSocialLink}
                onDeleteSocialLink={onDeleteSocialLink}
                onUpdateSocialConfig={(nextCfg) =>
                  onSaveSection('socialMedia', 'Social Media Links', nextCfg)
                }
                onNotify={notify}
              />
            )}

            {/* ALL WEBSITE SECTIONS EDITOR */}
            {activeSection === 'sections' && (
              <SiteSectionsManager
                sections={sections}
                initialTab={activeSubTab}
                onSaveSection={onSaveSection}
                mediaAssets={mediaAssets}
                onAssetUploaded={onAssetUploaded}
                onNotify={notify}
              />
            )}

            {/* TRADE DESK LIVE CHAT INBOX & WIDGET SETTINGS */}
            {activeSection === 'chat' && (
              <ChatManager
                sessions={chatSessions}
                isLoadingSessions={isLoadingChats}
                onRefreshSessions={refreshChatSessions}
                adminUsername={adminUser?.username || 'Export Desk'}
                companyInfo={companyInfo}
                chatConfig={sections.chatWidget}
                onSaveChatConfig={(nextCfg) =>
                  onSaveSection('chatWidget', 'Trade Desk Chat Widget', nextCfg)
                }
                initialTab={chatInitialTab}
                onNotify={notify}
              />
            )}

            {/* REQUEST A QUOTE (RFQ) INBOX */}
            {activeSection === 'enquiries' && (
              <EnquiriesManager
                enquiries={enquiries}
                onUpdateStatus={onUpdateEnquiryStatus}
                onDelete={onDeleteEnquiry}
                initialSelectedId={selectedEnquiryId}
                onNotify={notify}
              />
            )}

            {/* LOGO & BRANDING */}
            {activeSection === 'logo' && (
              <LogoStudio
                currentLogo={companyInfo.logo}
                onSaveLogo={handleSaveLogo}
                onNotify={notify}
              />
            )}

            {/* CONTACT & FACILITIES + ADMIN SECURITY */}
            {activeSection === 'settings' && (
              <CompanySettingsManager
                companyInfo={companyInfo}
                onUpdateCompanyInfo={onUpdateCompanyInfo}
                contactSection={sections.contact}
                onUpdateContactSection={(nextContact) =>
                  onSaveSection('contact', 'Contact & Facilities', nextContact)
                }
                mediaAssets={mediaAssets}
                onAssetUploaded={onAssetUploaded}
                onNotify={notify}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
