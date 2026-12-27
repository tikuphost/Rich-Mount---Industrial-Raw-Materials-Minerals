import React, { useState, useEffect } from 'react';
import { 
  X, 
  LayoutDashboard, 
  FileText, 
  Package, 
  Settings, 
  MessageSquare, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle, 
  Clock, 
  Download, 
  Search, 
  ExternalLink,
  Shield,
  Save,
  Tag,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
  Code,
  Palette,
  Sliders,
  RotateCcw,
  AlertCircle,
  Info,
  Sparkles,
  Check,
  Lock,
  LogIn,
  LogOut,
  User
} from 'lucide-react';
import { RFQEnquiry, BlogPost, ProductItem, CompanyInfo, LogoConfig } from '../types';
import { RichmountLogo } from './RichmountLogo';
import { checkAdminAuth, loginAdmin, logoutAdmin, uploadMediaFile } from '../services/api';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  enquiries: RFQEnquiry[];
  onUpdateEnquiryStatus: (id: string, newStatus: RFQEnquiry['status']) => void;
  onDeleteEnquiry: (id: string) => void;
  blogPosts: BlogPost[];
  onAddBlogPost: (post: BlogPost) => void;
  onUpdateBlogPost: (post: BlogPost) => void;
  onDeleteBlogPost: (id: string) => void;
  products: ProductItem[];
  onUpdateProduct: (product: ProductItem) => void;
  companyInfo: CompanyInfo;
  onUpdateCompanyInfo: (info: CompanyInfo) => void;
}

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
  onUpdateProduct,
  companyInfo,
  onUpdateCompanyInfo
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'enquiries' | 'blog' | 'products' | 'logo' | 'settings'>('overview');
  const [selectedEnquiry, setSelectedEnquiry] = useState<RFQEnquiry | null>(null);
  
  // Blog editor state
  const [isEditingBlog, setIsEditingBlog] = useState(false);
  const [blogFormData, setBlogFormData] = useState<BlogPost>({
    id: '',
    title: '',
    slug: '',
    category: 'Ores & Metallurgy',
    author: 'Rich-Mount Technical Desk',
    authorRole: 'Senior Metallurgist',
    publishedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    readTime: '5 min read',
    image: '/assets/images/hero-iron-ore-quarry.jpg',
    excerpt: '',
    content: '',
    isPublished: true,
    tags: ['Export', 'Minerals']
  });

  // Settings state
  const [settingsData, setSettingsData] = useState<CompanyInfo>(companyInfo);
  const [saveSettingsSuccess, setSaveSettingsSuccess] = useState(false);

  // Logo management state
  const [logoData, setLogoData] = useState<LogoConfig>(() => {
    return companyInfo.logo || {
      sourceType: 'preset',
      presetId: 'mountain',
      height: 48,
      brandName: 'RICH-MOUNT',
      brandSubline: 'METALLIC & ALLIED EXPORTERS',
      showText: true
    };
  });
  const [logoFormatMode, setLogoFormatMode] = useState<'upload' | 'url' | 'svg' | 'preset'>('upload');
  const [urlInput, setUrlInput] = useState<string>(companyInfo.logo?.imageUrl || '');
  const [darkUrlInput, setDarkUrlInput] = useState<string>(companyInfo.logo?.darkImageUrl || '');
  const [svgInput, setSvgInput] = useState<string>(companyInfo.logo?.svgCode || '');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [darkUploadError, setDarkUploadError] = useState<string | null>(null);
  const [saveLogoSuccess, setSaveLogoSuccess] = useState(false);

  // Session Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [adminUser, setAdminUser] = useState<{ id: number; username: string; email: string; role: string } | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [usernameInput, setUsernameInput] = useState<string>('richmount_admin');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setAuthChecking(true);
      checkAdminAuth().then(res => {
        setIsAuthenticated(res.authenticated);
        if (res.user) setAdminUser(res.user);
        setAuthChecking(false);
      });
    }
  }, [isOpen]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    const res = await loginAdmin(usernameInput, passwordInput);
    setIsLoggingIn(false);
    if (res.success) {
      setIsAuthenticated(true);
      if (res.user) setAdminUser(res.user);
    } else {
      setLoginError(res.message || 'Invalid administrator credentials. Access denied.');
    }
  };

  const handleLogoutClick = async () => {
    await logoutAdmin();
    setIsAuthenticated(false);
    setAdminUser(null);
  };

  // Handlers for logo upload and management
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isDarkVariant: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size under 8MB
    if (file.size > 8 * 1024 * 1024) {
      const err = `File size (${(file.size / (1024 * 1024)).toFixed(1)}MB) exceeds 8MB limit.`;
      if (isDarkVariant) setDarkUploadError(err);
      else setUploadError(err);
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (isDarkVariant) {
        setLogoData(prev => ({
          ...prev,
          darkImageUrl: result
        }));
        setDarkUploadError(null);
      } else {
        setLogoData(prev => ({
          ...prev,
          sourceType: 'upload',
          imageUrl: result
        }));
        setUploadError(null);
      }
    };
    reader.onerror = () => {
      const err = 'Failed to process file format. Please try another image.';
      if (isDarkVariant) setDarkUploadError(err);
      else setUploadError(err);
    };
    reader.readAsDataURL(file);

    // Securely upload file to /uploads/ via Hostinger PHP API
    uploadMediaFile(file).then(res => {
      if (res.success && res.url) {
        if (isDarkVariant) {
          setLogoData(prev => ({ ...prev, darkImageUrl: res.url }));
        } else {
          setLogoData(prev => ({ ...prev, sourceType: 'upload', imageUrl: res.url }));
        }
      }
    });
  };

  const handleApplyUrl = () => {
    if (!urlInput.trim()) return;
    setLogoData(prev => ({
      ...prev,
      sourceType: 'url',
      imageUrl: urlInput.trim(),
      darkImageUrl: darkUrlInput.trim() || undefined
    }));
  };

  const handleApplySvg = () => {
    if (!svgInput.trim()) return;
    setLogoData(prev => ({
      ...prev,
      sourceType: 'svg',
      svgCode: svgInput.trim()
    }));
  };

  const handleSelectPreset = (preset: 'mountain' | 'shield' | 'monogram') => {
    setLogoData(prev => ({
      ...prev,
      sourceType: 'preset',
      presetId: preset
    }));
  };

  const handleSaveLogo = () => {
    const updatedCompany: CompanyInfo = {
      ...companyInfo,
      logo: logoData
    };
    onUpdateCompanyInfo(updatedCompany);
    setSaveLogoSuccess(true);
    setTimeout(() => setSaveLogoSuccess(false), 2500);
  };

  const handleResetLogo = () => {
    const defaultLogo: LogoConfig = {
      sourceType: 'preset',
      presetId: 'mountain',
      height: 48,
      brandName: 'RICH-MOUNT',
      brandSubline: 'METALLIC & ALLIED EXPORTERS',
      showText: true
    };
    setLogoData(defaultLogo);
    setUrlInput('');
    setDarkUrlInput('');
    setSvgInput('');
    const updatedCompany: CompanyInfo = {
      ...companyInfo,
      logo: defaultLogo
    };
    onUpdateCompanyInfo(updatedCompany);
    setSaveLogoSuccess(true);
    setTimeout(() => setSaveLogoSuccess(false), 2500);
  };

  if (!isOpen) return null;

  // Export enquiries as CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Date', 'Product', 'Grade', 'Quantity', 'Port', 'Incoterms', 'Buyer Name', 'Company', 'Email', 'Phone', 'Status'];
    const rows = enquiries.map(e => [
      e.id,
      e.createdAt,
      `"${e.product}"`,
      `"${e.requiredGrade}"`,
      `"${e.quantity}"`,
      `"${e.destinationPort}"`,
      e.shipmentTerms,
      `"${e.buyerName}"`,
      `"${e.companyName}"`,
      e.email,
      e.phone,
      e.status
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `RichMount_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogFormData.title || !blogFormData.content) return;

    if (blogFormData.id) {
      onUpdateBlogPost(blogFormData);
    } else {
      const newPost: BlogPost = {
        ...blogFormData,
        id: `blog-${Date.now()}`,
        slug: blogFormData.title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-')
      };
      onAddBlogPost(newPost);
    }
    setIsEditingBlog(false);
  };

  const handleOpenNewBlog = () => {
    setBlogFormData({
      id: '',
      title: '',
      slug: '',
      category: 'Ores & Metallurgy',
      author: 'Rich-Mount Technical Desk',
      authorRole: 'Senior Metallurgist',
      publishedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: '5 min read',
      image: '/assets/images/hero-iron-ore-quarry.jpg',
      excerpt: '',
      content: '',
      isPublished: true,
      tags: ['Industrial Minerals', 'Export']
    });
    setIsEditingBlog(true);
  };

  const handleEditBlog = (post: BlogPost) => {
    setBlogFormData(post);
    setIsEditingBlog(true);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCompanyInfo(settingsData);
    setSaveSettingsSuccess(true);
    setTimeout(() => setSaveSettingsSuccess(false), 2500);
  };

  // If unauthenticated, show secure login gate
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
        <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
          <div className="bg-[#093c23] text-white p-6 border-b border-emerald-900 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-lime-400 text-slate-950 font-black flex items-center justify-center text-sm">
                RM
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Staff Management Portal</h3>
                <p className="text-[11px] text-emerald-200">minerals.richexim.com</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-emerald-200 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
            <div className="text-center pb-2">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto mb-2 border border-emerald-200">
                <Lock className="w-5 h-5 text-emerald-700" />
              </div>
              <h4 className="text-base font-bold text-slate-900">Administrator Sign In</h4>
              <p className="text-xs text-slate-500 mt-1">
                Enter your credentials to access the Rich-Mount CMS & RFQ manager.
              </p>
            </div>

            {loginError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Username / Email</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="e.g. richmount_admin"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter administrator password"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-[#093c23] hover:bg-[#062917] text-white font-bold py-3 px-4 rounded-xl text-xs cursor-pointer shadow-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <LogIn className="w-4 h-4 text-lime-400" />
              <span>{isLoggingIn ? 'Verifying Session...' : 'Sign In with PHP Session'}</span>
            </button>

            <div className="pt-2 text-center border-t border-slate-100">
              <span className="text-[10px] text-slate-400">
                Secured by PHP 8.1+ & MySQL 8.0+ Session Authentication (CSRF Protected)
              </span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-fadeIn">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-6xl w-full h-[95vh] overflow-hidden flex flex-col border border-slate-200">
        
        {/* Admin Header */}
        <div className="bg-[#093c23] text-white px-6 py-4 flex items-center justify-between border-b border-emerald-900">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-lime-400 text-slate-950 font-black flex items-center justify-center text-xs">
              RM
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>Rich-Mount Website Admin Panel</span>
                <span className="text-[10px] bg-lime-400/20 text-lime-300 px-2 py-0.5 rounded-full border border-lime-400/30">
                  Staff Portal
                </span>
                {adminUser && (
                  <span className="text-[10px] bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-700">
                    User: {adminUser.username}
                  </span>
                )}
              </h2>
              <p className="text-[11px] text-emerald-200">
                Manage commercial RFQ inquiries, articles, mineral technical datasheets, and site settings.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleLogoutClick}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              title="Sign out of administrative session"
            >
              <LogOut className="w-3.5 h-3.5 text-lime-300" />
              <span>Sign Out</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-emerald-200 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-100 px-6 py-2 border-b border-slate-200 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
            { id: 'enquiries', label: `RFQ Enquiries (${enquiries.length})`, icon: <FileText className="w-4 h-4" /> },
            { id: 'blog', label: `Blog & Reports (${blogPosts.length})`, icon: <MessageSquare className="w-4 h-4" /> },
            { id: 'products', label: `Products (${products.length})`, icon: <Package className="w-4 h-4" /> },
            { id: 'logo', label: 'Logo & Branding', icon: <ImageIcon className="w-4 h-4 text-emerald-700" /> },
            { id: 'settings', label: 'Site Settings', icon: <Settings className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setIsEditingBlog(false);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white text-[#093c23] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Main Panel Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          
          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-xs text-slate-400 font-semibold block uppercase">Total Inquiries</span>
                  <div className="text-3xl font-extrabold text-[#093c23] mt-1 font-mono">{enquiries.length}</div>
                  <span className="text-[11px] text-emerald-600 font-medium">Recorded via live portal</span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-xs text-slate-400 font-semibold block uppercase">Pending Review</span>
                  <div className="text-3xl font-extrabold text-amber-600 mt-1 font-mono">
                    {enquiries.filter(e => e.status === 'New' || e.status === 'Under Review').length}
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium">Awaiting commercial response</span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-xs text-slate-400 font-semibold block uppercase">Published Articles</span>
                  <div className="text-3xl font-extrabold text-emerald-700 mt-1 font-mono">
                    {blogPosts.filter(b => b.isPublished).length}
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium">Active on market blog</span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-xs text-slate-400 font-semibold block uppercase">Active Minerals</span>
                  <div className="text-3xl font-extrabold text-slate-900 mt-1 font-mono">{products.length}</div>
                  <span className="text-[11px] text-slate-500 font-medium">Ores, minerals & fuels</span>
                </div>
              </div>

              {/* Recent Enquiries Preview */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">
                    Latest Commercial Inquiries (RFQs)
                  </h3>
                  <button
                    onClick={() => setActiveTab('enquiries')}
                    className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
                  >
                    View All & Manage →
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {enquiries.slice(0, 3).map((e) => (
                    <div key={e.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[#093c23]">{e.id}</span>
                          <span className="text-slate-900 font-bold">{e.product}</span>
                          <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold">
                            {e.quantity}
                          </span>
                        </div>
                        <div className="text-slate-500 mt-0.5">
                          {e.buyerName} ({e.companyName}) • Destination: {e.destinationPort} ({e.shipmentTerms})
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          e.status === 'New' ? 'bg-amber-100 text-amber-900' :
                          e.status === 'Commercial Offer Sent' ? 'bg-emerald-100 text-emerald-900' :
                          'bg-slate-100 text-slate-800'
                        }`}>
                          {e.status}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedEnquiry(e);
                            setActiveTab('enquiries');
                          }}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded text-xs font-medium cursor-pointer"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB: ENQUIRIES MANAGER */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Commercial Enquiries & RFQ Log
                  </h3>
                  <p className="text-xs text-slate-500">
                    Track buyer requests, update status, and launch direct WhatsApp/Email commercial offers.
                  </p>
                </div>

                <button
                  onClick={handleExportCSV}
                  className="inline-flex items-center gap-1.5 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              {/* Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#093c23] text-white text-[11px] font-semibold uppercase tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Ref ID</th>
                        <th className="py-3 px-4">Buyer & Company</th>
                        <th className="py-3 px-4">Product & Grade</th>
                        <th className="py-3 px-4">Quantity & Port</th>
                        <th className="py-3 px-4">Incoterms</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {enquiries.map((e) => (
                        <tr key={e.id} className="hover:bg-slate-50/80">
                          <td className="py-3 px-4 font-mono font-bold text-[#093c23]">{e.id}</td>
                          <td className="py-3 px-4">
                            <div className="font-bold text-slate-900">{e.buyerName}</div>
                            <div className="text-slate-500 text-[11px]">{e.companyName}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-semibold text-slate-800">{e.product}</div>
                            <div className="text-slate-500 text-[11px] truncate max-w-[150px]">{e.requiredGrade}</div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-bold text-slate-900">{e.quantity}</span>
                            <div className="text-slate-500 text-[11px]">{e.destinationPort}</div>
                          </td>
                          <td className="py-3 px-4 font-mono font-semibold">{e.shipmentTerms}</td>
                          <td className="py-3 px-4">
                            <select
                              value={e.status}
                              onChange={(ev) => onUpdateEnquiryStatus(e.id, ev.target.value as any)}
                              className={`text-[11px] font-bold px-2 py-1 rounded-lg border focus:outline-hidden cursor-pointer ${
                                e.status === 'New' ? 'bg-amber-50 text-amber-800 border-amber-300' :
                                e.status === 'Under Review' ? 'bg-blue-50 text-blue-800 border-blue-300' :
                                e.status === 'Commercial Offer Sent' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                                'bg-slate-100 text-slate-700 border-slate-300'
                              }`}
                            >
                              <option value="New">New</option>
                              <option value="Under Review">Under Review</option>
                              <option value="Commercial Offer Sent">Commercial Offer Sent</option>
                              <option value="Closed">Closed</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                            <button
                              onClick={() => setSelectedEnquiry(e)}
                              className="bg-emerald-50 text-emerald-800 hover:bg-emerald-100 px-2.5 py-1 rounded text-xs font-bold cursor-pointer"
                            >
                              View
                            </button>
                            <a
                              href={`https://wa.me/${e.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${e.buyerName}, this is Rich-Mount Metallic & Allied Exporters regarding your enquiry ${e.id} for ${e.product}.`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-[#25D366]/20 hover:bg-[#25D366]/30 text-emerald-900 px-2 py-1 rounded text-xs font-bold"
                              title="Message on WhatsApp"
                            >
                              WA
                            </a>
                            <button
                              onClick={() => onDeleteEnquiry(e.id)}
                              className="text-red-500 hover:text-red-700 p-1 rounded cursor-pointer"
                              title="Delete enquiry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Detail Modal */}
              {selectedEnquiry && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h4 className="text-base font-bold text-slate-900">
                      Enquiry Details: {selectedEnquiry.id}
                    </h4>
                    <button
                      onClick={() => setSelectedEnquiry(null)}
                      className="text-xs text-slate-400 hover:text-slate-800"
                    >
                      Close Detail View
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 font-bold block">Buyer Name</span>
                      <span className="font-semibold text-slate-900">{selectedEnquiry.buyerName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block">Company</span>
                      <span className="font-semibold text-slate-900">{selectedEnquiry.companyName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block">Email & Phone</span>
                      <span className="font-semibold text-slate-900">{selectedEnquiry.email} • {selectedEnquiry.phone}</span>
                    </div>
                    <div className="sm:col-span-3">
                      <span className="text-slate-400 font-bold block">Chemical / Quality Thresholds</span>
                      <p className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 font-mono text-[11px] text-slate-800 mt-1">
                        {selectedEnquiry.chemicalSpec}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block">Sizing Requirement</span>
                      <span className="font-semibold text-slate-900">{selectedEnquiry.size}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block">Packing Format</span>
                      <span className="font-semibold text-slate-900">{selectedEnquiry.packingRequirement}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block">Inspection Agency</span>
                      <span className="font-semibold text-slate-900">{selectedEnquiry.inspectionRequirement}</span>
                    </div>
                    <div className="sm:col-span-3">
                      <span className="text-slate-400 font-bold block">Payment Terms</span>
                      <span className="font-semibold text-slate-900">{selectedEnquiry.paymentTerms}</span>
                    </div>
                    {selectedEnquiry.notes && (
                      <div className="sm:col-span-3">
                        <span className="text-slate-400 font-bold block">Buyer Additional Notes</span>
                        <p className="bg-slate-50 p-2 rounded-lg text-slate-700 mt-1">{selectedEnquiry.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB: BLOG MANAGER */}
          {activeTab === 'blog' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Industrial Blog & Market Reports
                  </h3>
                  <p className="text-xs text-slate-500">
                    Publish whitepapers, market updates, and mineral testing guides to attract international buyers.
                  </p>
                </div>

                <button
                  onClick={handleOpenNewBlog}
                  className="inline-flex items-center gap-1.5 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4 text-lime-400" />
                  <span>Create New Article</span>
                </button>
              </div>

              {/* Editor Form */}
              {isEditingBlog ? (
                <form onSubmit={handleSaveBlog} className="bg-white rounded-2xl p-6 border border-emerald-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h4 className="font-bold text-slate-900 text-sm">
                      {blogFormData.id ? 'Edit Article' : 'Draft New Article'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setIsEditingBlog(false)}
                      className="text-xs text-slate-400 hover:text-slate-700"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="sm:col-span-2">
                      <label className="block font-bold text-slate-700 mb-1">Article Title *</label>
                      <input
                        type="text"
                        value={blogFormData.title}
                        onChange={(e) => setBlogFormData({ ...blogFormData, title: e.target.value })}
                        placeholder="e.g. Iron Ore Fe 55-67% Grading & International Price Dynamics"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold focus:ring-2 focus:ring-emerald-600"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Category</label>
                      <select
                        value={blogFormData.category}
                        onChange={(e) => setBlogFormData({ ...blogFormData, category: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold"
                      >
                        <option value="Ores & Metallurgy">Ores & Metallurgy</option>
                        <option value="Industrial Minerals">Industrial Minerals</option>
                        <option value="Industrial Recycling">Industrial Recycling</option>
                        <option value="Renewable Fuel">Renewable Fuel</option>
                        <option value="Global Trade & Logistics">Global Trade & Logistics</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Author Name & Role</label>
                      <input
                        type="text"
                        value={blogFormData.author}
                        onChange={(e) => setBlogFormData({ ...blogFormData, author: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Cover Image URL</label>
                      <input
                        type="url"
                        value={blogFormData.image}
                        onChange={(e) => setBlogFormData({ ...blogFormData, image: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Read Time</label>
                      <input
                        type="text"
                        value={blogFormData.readTime}
                        onChange={(e) => setBlogFormData({ ...blogFormData, readTime: e.target.value })}
                        placeholder="5 min read"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-bold text-slate-700 mb-1">Summary / Excerpt *</label>
                      <textarea
                        rows={2}
                        value={blogFormData.excerpt}
                        onChange={(e) => setBlogFormData({ ...blogFormData, excerpt: e.target.value })}
                        placeholder="Brief 2-sentence summary for search and cards..."
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs"
                        required
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-bold text-slate-700 mb-1">Article Content (Markdown supported) *</label>
                      <textarea
                        rows={8}
                        value={blogFormData.content}
                        onChange={(e) => setBlogFormData({ ...blogFormData, content: e.target.value })}
                        placeholder="Use ### for headings, - for bullets, 1. for lists..."
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-mono"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={blogFormData.isPublished}
                        onChange={(e) => setBlogFormData({ ...blogFormData, isPublished: e.target.checked })}
                        className="rounded text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>Publish Immediately on Live Website</span>
                    </label>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-6 py-2.5 rounded-full cursor-pointer shadow-xs"
                    >
                      <Save className="w-4 h-4 text-lime-400" />
                      <span>Save & Publish Article</span>
                    </button>
                  </div>
                </form>
              ) : null}

              {/* Articles List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {blogPosts.map((post) => (
                  <div key={post.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col justify-between space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                            {post.category}
                          </span>
                          <span className="text-[10px] text-slate-400">{post.publishedDate}</span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm mt-1 leading-snug">
                          {post.title}
                        </h4>
                      </div>

                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        post.isPublished ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {post.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-400 text-[11px]">By {post.author}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditBlog(post)}
                          className="text-emerald-700 hover:text-emerald-900 font-bold cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDeleteBlogPost(post.id)}
                          className="text-red-500 hover:text-red-700 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB: PRODUCTS & SPECS */}
          {activeTab === 'products' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Product Catalog & Specification Profiles
                </h3>
                <p className="text-xs text-slate-500">
                  Review the technical specifications and parameters presented to prospective buyers on the frontend.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map((p) => (
                  <div key={p.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-emerald-700 block">
                          {p.category}
                        </span>
                        <h4 className="text-base font-bold text-[#093c23]">{p.name}</h4>
                        <p className="text-xs text-slate-500">{p.tagline}</p>
                      </div>
                      <span className="bg-lime-100 text-[#093c23] text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {p.badge || 'Standard'}
                      </span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 text-xs space-y-1">
                      <div className="font-bold text-slate-700 text-[11px] mb-1">Key Contract Specs:</div>
                      {p.specs.slice(0, 3).map((s, i) => (
                        <div key={i} className="flex justify-between text-[11px]">
                          <span className="text-slate-500">{s.parameter}:</span>
                          <span className="font-mono font-semibold text-slate-800 truncate max-w-[170px]">{s.requirement}</span>
                        </div>
                      ))}
                    </div>

                    <div className="text-[11px] text-slate-500 flex justify-between">
                      <span>Origin: <strong>{p.standardOrigin?.split(',')[0]}</strong></span>
                      <span>Min Order: <strong>{p.minOrder}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: LOGO & BRANDING */}
          {activeTab === 'logo' && (
            <div className="max-w-4xl bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6 animate-fadeIn">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Palette className="w-5 h-5 text-emerald-700" />
                    <span>Corporate Logo & Brand Identity Studio</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Configure the official Richmount brand logo. Upload any image format (PNG, SVG, JPG, WebP, GIF, ICO, AVIF), connect image links, paste raw vector SVG markup, or select built-in presets.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetLogo}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                    title="Restore default Richmount vector emblem"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                    <span>Reset Default</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveLogo}
                    className="inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer shadow-xs transition-colors"
                  >
                    <Save className="w-4 h-4 text-lime-400" />
                    <span>Save & Apply Logo</span>
                  </button>
                </div>
              </div>

              {/* Success Notification */}
              {saveLogoSuccess && (
                <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-950 rounded-xl text-xs font-bold flex items-center gap-2 animate-fadeIn">
                  <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Logo and branding settings updated successfully! Changes are live across the website.</span>
                </div>
              )}

              {/* LIVE DUAL PREVIEW */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-emerald-700" />
                    Live Website Logo Preview
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">
                    Active Height: <strong className="font-mono text-slate-900">{logoData.height}px</strong>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Navbar Light Preview */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold text-slate-500">
                      1. Navbar Header (Light Background)
                    </span>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between min-h-[76px] overflow-hidden">
                      <RichmountLogo config={logoData} variant="light" />
                      <span className="text-[10px] text-slate-400 hidden sm:inline">Nav Menu Preview</span>
                    </div>
                  </div>

                  {/* Footer Dark Preview */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold text-slate-500">
                      2. Footer (Dark Forest Green Background)
                    </span>
                    <div className="bg-[#052616] p-4 rounded-xl border border-emerald-950 shadow-2xs flex items-center justify-between min-h-[76px] overflow-hidden">
                      <RichmountLogo config={logoData} variant="dark" />
                      <span className="text-[10px] text-emerald-400/60 hidden sm:inline">Footer Preview</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* LOGO INPUT FORMAT SELECTOR */}
              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-2">
                    Select Logo Format & Source:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'upload', label: 'Upload File', desc: 'PNG, SVG, JPG, WebP', icon: <Upload className="w-4 h-4" /> },
                      { id: 'url', label: 'Image URL', desc: 'Direct Web Link', icon: <LinkIcon className="w-4 h-4" /> },
                      { id: 'svg', label: 'Raw SVG Code', desc: 'Custom XML Markup', icon: <Code className="w-4 h-4" /> },
                      { id: 'preset', label: 'Richmount Presets', desc: 'Vector Emblems', icon: <Sparkles className="w-4 h-4" /> }
                    ].map(fmt => (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => {
                          setLogoFormatMode(fmt.id as any);
                          if (fmt.id === 'upload' && logoData.sourceType !== 'upload') {
                            setLogoData(prev => ({ ...prev, sourceType: 'upload' }));
                          } else if (fmt.id === 'url' && logoData.sourceType !== 'url') {
                            setLogoData(prev => ({ ...prev, sourceType: 'url' }));
                          } else if (fmt.id === 'svg' && logoData.sourceType !== 'svg') {
                            setLogoData(prev => ({ ...prev, sourceType: 'svg' }));
                          } else if (fmt.id === 'preset' && logoData.sourceType !== 'preset') {
                            setLogoData(prev => ({ ...prev, sourceType: 'preset' }));
                          }
                        }}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                          logoFormatMode === fmt.id
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-bold shadow-2xs'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`p-1.5 rounded-lg mb-1 ${logoFormatMode === fmt.id ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                          {fmt.icon}
                        </div>
                        <span className="text-xs font-bold">{fmt.label}</span>
                        <span className="text-[10px] text-slate-400">{fmt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* FORMAT 1: FILE UPLOAD */}
                {logoFormatMode === 'upload' && (
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">
                          Upload Custom Logo File (Any Image Format)
                        </h4>
                        <p className="text-[11px] text-slate-500">
                          Supports <strong>PNG (transparent recommended)</strong>, <strong>SVG vector</strong>, <strong>JPG / JPEG</strong>, <strong>WebP</strong>, <strong>GIF</strong>, <strong>ICO</strong>, and <strong>AVIF</strong> up to 8MB.
                        </p>
                      </div>
                    </div>

                    {uploadError && (
                      <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{uploadError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Primary Logo Upload */}
                      <div className="space-y-2">
                        <label className="block text-[11px] font-bold text-slate-700">
                          Main Logo (Light Background / Navbar) *
                        </label>
                        <div className="relative border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-xl p-4 bg-white text-center transition-colors">
                          <input
                            type="file"
                            accept="image/*,.svg,.png,.jpg,.jpeg,.webp,.gif,.ico,.avif"
                            onChange={(e) => handleFileUpload(e, false)}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <div className="flex flex-col items-center justify-center gap-1.5 pointer-events-none">
                            <Upload className="w-6 h-6 text-emerald-700" />
                            <span className="text-xs font-bold text-slate-700">
                              Click or Drag & Drop File
                            </span>
                            <span className="text-[10px] text-slate-400">
                              PNG, SVG, JPG, WebP (Max 8MB)
                            </span>
                          </div>
                        </div>
                        {logoData.imageUrl && (
                          <div className="flex items-center justify-between p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-[11px]">
                            <span className="font-semibold text-emerald-800 truncate max-w-[200px]">
                              Active Main Logo Loaded
                            </span>
                            <button
                              type="button"
                              onClick={() => setLogoData(prev => ({ ...prev, imageUrl: undefined }))}
                              className="text-red-600 hover:text-red-800 font-bold cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Optional Dark Logo Upload */}
                      <div className="space-y-2">
                        <label className="block text-[11px] font-bold text-slate-700">
                          Optional Footer Logo (Dark Green Background / White)
                        </label>
                        <div className="relative border-2 border-dashed border-slate-300 hover:border-slate-400 rounded-xl p-4 bg-white text-center transition-colors">
                          <input
                            type="file"
                            accept="image/*,.svg,.png,.jpg,.jpeg,.webp,.gif,.ico,.avif"
                            onChange={(e) => handleFileUpload(e, true)}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <div className="flex flex-col items-center justify-center gap-1.5 pointer-events-none">
                            <Upload className="w-6 h-6 text-slate-400" />
                            <span className="text-xs font-bold text-slate-700">
                              Upload Inverted / White Logo
                            </span>
                            <span className="text-[10px] text-slate-400">
                              Optional (uses main logo if empty)
                            </span>
                          </div>
                        </div>
                        {logoData.darkImageUrl && (
                          <div className="flex items-center justify-between p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-[11px]">
                            <span className="font-semibold text-emerald-800 truncate max-w-[200px]">
                              Dark Variant Loaded
                            </span>
                            <button
                              type="button"
                              onClick={() => setLogoData(prev => ({ ...prev, darkImageUrl: undefined }))}
                              className="text-red-600 hover:text-red-800 font-bold cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* FORMAT 2: IMAGE URL */}
                {logoFormatMode === 'url' && (
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 animate-fadeIn">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">
                        Connect External Image URL / CDN Link
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Paste a direct URL to any hosted logo file (e.g. on CDN, AWS S3, or corporate server).
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Primary Logo URL (Light Background / Navbar) *
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="url"
                            placeholder="https://richexim.com/assets/logo.png"
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                            className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono"
                          />
                          <button
                            type="button"
                            onClick={handleApplyUrl}
                            className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                          >
                            Apply URL
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Optional Dark Logo URL (Footer)
                        </label>
                        <input
                          type="url"
                          placeholder="https://richexim.com/assets/logo-white.png"
                          value={darkUrlInput}
                          onChange={(e) => setDarkUrlInput(e.target.value)}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* FORMAT 3: RAW SVG XML */}
                {logoFormatMode === 'svg' && (
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 animate-fadeIn">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">
                        Raw Vector SVG XML Code
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Paste vector code exported from Figma, Adobe Illustrator, or Inkscape. Allows infinite scaling without pixelation.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <textarea
                        rows={6}
                        placeholder={'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">\n  <path d="..." fill="#093c23" />\n</svg>'}
                        value={svgInput}
                        onChange={(e) => setSvgInput(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl p-3 font-mono text-[11px]"
                      />
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-slate-400">
                          Must be valid &lt;svg&gt; markup with viewBox attribute.
                        </span>
                        <button
                          type="button"
                          onClick={handleApplySvg}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                        >
                          Apply SVG Vector
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* FORMAT 4: PRESETS */}
                {logoFormatMode === 'preset' && (
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 animate-fadeIn">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">
                        Richmount Official Vector Presets
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Select one of our bespoke vector emblems created specifically for Rich-Mount Metallic & Allied Exporters.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { 
                          id: 'mountain', 
                          title: 'Metallic Mountain (Default)', 
                          desc: 'Mineral ridges, gold ingot crystal & emerald facets'
                        },
                        { 
                          id: 'shield', 
                          title: 'Industrial Hexagon Shield', 
                          desc: 'Heavy metallurgical crest with precision geometric facets'
                        },
                        { 
                          id: 'monogram', 
                          title: 'Modern RM Monogram', 
                          desc: 'Clean bold industrial typography with green accents'
                        }
                      ].map((preset) => (
                        <div
                          key={preset.id}
                          onClick={() => handleSelectPreset(preset.id as any)}
                          className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col items-center text-center gap-2 ${
                            logoData.sourceType === 'preset' && logoData.presetId === preset.id
                              ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-500/30'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="p-2 bg-slate-50 rounded-xl">
                            <RichmountLogo 
                              config={{ ...logoData, sourceType: 'preset', presetId: preset.id as any, showText: false }} 
                              customHeight={44}
                            />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-900 block">{preset.title}</span>
                            <span className="text-[10px] text-slate-500 block mt-0.5">{preset.desc}</span>
                          </div>
                          {logoData.sourceType === 'preset' && logoData.presetId === preset.id && (
                            <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Check className="w-3 h-3" /> Selected
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SIZING & TYPOGRAPHY CUSTOMIZER */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <Sliders className="w-4 h-4 text-emerald-700" />
                    <h4 className="text-xs font-bold text-slate-800">
                      Dimensions & Brand Typography Display
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Height Slider */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-[11px] font-bold text-slate-700">Logo Height</label>
                        <span className="text-xs font-mono font-bold text-emerald-800">{logoData.height} px</span>
                      </div>
                      <input
                        type="range"
                        min="28"
                        max="72"
                        step="2"
                        value={logoData.height}
                        onChange={(e) => setLogoData({ ...logoData, height: parseInt(e.target.value) })}
                        className="w-full accent-emerald-700 cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-400">Recommended: 42px – 50px</span>
                    </div>

                    {/* Brand Name */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Brand Name</label>
                      <input
                        type="text"
                        value={logoData.brandName}
                        onChange={(e) => setLogoData({ ...logoData, brandName: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2 font-bold text-xs"
                      />
                    </div>

                    {/* Subline */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Brand Subtitle</label>
                      <input
                        type="text"
                        value={logoData.brandSubline}
                        onChange={(e) => setLogoData({ ...logoData, brandSubline: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2 text-xs font-medium"
                      />
                    </div>
                  </div>

                  {/* Toggle text next to logo */}
                  <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">
                        Display Brand Text Beside Logo
                      </span>
                      <span className="text-[10px] text-slate-500">
                        Turn OFF if your uploaded image already contains the company name.
                      </span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={logoData.showText}
                        onChange={(e) => setLogoData({ ...logoData, showText: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-700"></div>
                    </label>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <span className="text-[11px] text-slate-500">
                    Changes take effect immediately on header, footer, and modals.
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetLogo}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      Reset Default
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveLogo}
                      className="inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-6 py-2.5 rounded-xl cursor-pointer shadow-xs transition-colors"
                    >
                      <Save className="w-4 h-4 text-lime-400" />
                      <span>Save & Apply Logo</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-3xl bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Corporate Website Settings
                </h3>
                <p className="text-xs text-slate-500">
                  Update corporate contact numbers, registered office addresses, and portal display details.
                </p>
              </div>

              {/* Logo Quick Shortcut */}
              <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-600 text-white rounded-xl shrink-0">
                    <Palette className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      Brand Logo & Formats (Richmount Logo)
                    </h4>
                    <p className="text-[11px] text-slate-600">
                      Upload your logo file (PNG, SVG, JPG, WebP), paste URLs, or configure vector dimensions.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('logo')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer shrink-0"
                >
                  <span>Open Logo Studio</span>
                  <ExternalLink className="w-3.5 h-3.5 text-lime-400" />
                </button>
              </div>

              {saveSettingsSuccess && (
                <div className="p-3 bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-700" />
                  <span>Company profile and contact details updated successfully!</span>
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Customer Care Phone</label>
                    <input
                      type="text"
                      value={settingsData.customerCare}
                      onChange={(e) => setSettingsData({ ...settingsData, customerCare: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">WhatsApp Desk Number</label>
                    <input
                      type="text"
                      value={settingsData.whatsApp}
                      onChange={(e) => setSettingsData({ ...settingsData, whatsApp: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Official Inquiry Email</label>
                    <input
                      type="email"
                      value={settingsData.email}
                      onChange={(e) => setSettingsData({ ...settingsData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">GST Registration Number</label>
                    <input
                      type="text"
                      value={settingsData.gst}
                      onChange={(e) => setSettingsData({ ...settingsData, gst: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono font-semibold"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Registered Office Address (Alleppey, Kerala)</label>
                    <textarea
                      rows={2}
                      value={settingsData.registeredOffice.address}
                      onChange={(e) => setSettingsData({
                        ...settingsData,
                        registeredOffice: { ...settingsData.registeredOffice, address: e.target.value }
                      })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Biomass Facility Address (Davanagere, Karnataka)</label>
                    <textarea
                      rows={2}
                      value={settingsData.biomassFacility.address}
                      onChange={(e) => setSettingsData({
                        ...settingsData,
                        biomassFacility: { ...settingsData.biomassFacility, address: e.target.value }
                      })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-6 py-3 rounded-full cursor-pointer shadow-xs"
                  >
                    <Save className="w-4 h-4 text-lime-400" />
                    <span>Save Company Settings</span>
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
