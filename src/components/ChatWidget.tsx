import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  MessageSquare,
  X,
  Send,
  ExternalLink,
  UserCheck,
  User,
  RotateCcw,
  Check
} from 'lucide-react';
import { ChatMessage, CompanyInfo, SiteSectionsConfig } from '../types';
import { COMPANY_INFO } from '../data/initialData';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';
import { OFFICIAL_LOGO_URL } from './RichmountLogo';
import { resolveAssetSrc } from './SafeImage';
import {
  CHAT_UPDATED_EVENT,
  sendVisitorChatToApi,
  pollVisitorChatFromApi,
  updateVisitorChatContactInApi
} from '../services/api';

interface ChatWidgetProps {
  onOpenRFQForProduct?: (productName: string) => void;
  companyInfo?: CompanyInfo;
  sectionData?: SiteSectionsConfig['chatWidget'];
}

interface StoredVisitorSession {
  sessionId: string;
  sessionToken: string;
  visitorName: string;
  visitorCompany: string;
  visitorEmail: string;
  visitorPhone: string;
}

const VISITOR_SESSION_KEY = 'rm_visitor_chat_session_v1';

function loadStoredVisitorSession(): StoredVisitorSession | null {
  try {
    const raw = window.localStorage.getItem(VISITOR_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredVisitorSession;
    if (parsed.sessionId && parsed.sessionToken) {
      return parsed;
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

function saveStoredVisitorSession(data: StoredVisitorSession | null): void {
  try {
    if (!data) {
      window.localStorage.removeItem(VISITOR_SESSION_KEY);
    } else {
      window.localStorage.setItem(VISITOR_SESSION_KEY, JSON.stringify(data));
    }
  } catch {
    // Ignore storage errors
  }
}

function formatChatTime(raw: string): string {
  if (!raw || raw === 'Just now') return 'Just now';
  const normalized = raw.includes('T') ? raw : raw.replace(' ', 'T');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({
  onOpenRFQForProduct,
  companyInfo,
  sectionData
}) => {
  const info = companyInfo || COMPANY_INFO;
  const cfg = sectionData || INITIAL_SITE_SECTIONS.chatWidget;
  const autoReplyEnabled = cfg.autoReplyEnabled !== false;

  const whatsappDigits = info.whatsApp.replace(/[^0-9]/g, '') || '918105233700';
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Hello Rich-Mount Export Desk, I am inquiring about industrial minerals supply.'
  )}`;

  const buildWelcomeMessage = useCallback(
    (): ChatMessage => ({
      id: 'welcome-msg',
      sender: 'bot',
      senderName: cfg.title,
      text: cfg.welcomeMessage,
      timestamp: 'Just now',
      quickActions: [
        { label: 'Iron Ore Grades & Fe %', action: 'iron-ore' },
        { label: 'Quartz SiO₂ for Glass', action: 'quartz' },
        { label: 'Mill Scale Total Fe & Oil', action: 'mill-scale' },
        { label: 'SGS Inspection & COA', action: 'sgs' },
        { label: 'WhatsApp Live Chat', action: 'whatsapp' }
      ]
    }),
    [cfg.title, cfg.welcomeMessage]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [session, setSession] = useState<StoredVisitorSession | null>(() =>
    loadStoredVisitorSession()
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() => [buildWelcomeMessage()]);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [unreadFromAgent, setUnreadFromAgent] = useState(0);
  const [hasAgentJoined, setHasAgentJoined] = useState(false);

  // Optional visitor identity drawer
  const [showContactForm, setShowContactForm] = useState(false);
  const [visitorName, setVisitorName] = useState(session?.visitorName || '');
  const [visitorCompany, setVisitorCompany] = useState(session?.visitorCompany || '');
  const [visitorEmail, setVisitorEmail] = useState(session?.visitorEmail || '');
  const [visitorPhone, setVisitorPhone] = useState(session?.visitorPhone || '');
  const [contactSavedNotice, setContactSavedNotice] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'welcome-msg' ? { ...m, text: cfg.welcomeMessage } : m))
    );
  }, [cfg.welcomeMessage]);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Sync messages with backend/dashboard (MySQL /api/chat.php or preview store)
  const syncSession = useCallback(
    async (activeSession: StoredVisitorSession, markRead: boolean) => {
      const res = await pollVisitorChatFromApi(
        activeSession.sessionId,
        activeSession.sessionToken,
        markRead
      );

      if (res.notFound) {
        saveStoredVisitorSession(null);
        setSession(null);
        setHasAgentJoined(false);
        setUnreadFromAgent(0);
        setMessages([buildWelcomeMessage()]);
        return;
      }

      if (res.success && res.messages) {
        const syncedMsgs = res.messages;
        setMessages([buildWelcomeMessage(), ...syncedMsgs]);
        setHasAgentJoined(syncedMsgs.some((m) => m.sender === 'agent'));
        if (res.session) {
          setUnreadFromAgent(markRead ? 0 : res.session.unreadForVisitor || 0);
        }
      }
    },
    [buildWelcomeMessage]
  );

  // Initial sync & polling when a visitor session exists
  useEffect(() => {
    if (!session) return;

    syncSession(session, isOpen);

    const intervalMs = isOpen ? 5000 : 12000;
    const timer = window.setInterval(() => {
      syncSession(session, isOpen);
    }, intervalMs);

    const handleChatEvent = () => {
      syncSession(session, isOpen);
    };

    window.addEventListener(CHAT_UPDATED_EVENT, handleChatEvent);
    window.addEventListener('storage', handleChatEvent);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener(CHAT_UPDATED_EVENT, handleChatEvent);
      window.removeEventListener('storage', handleChatEvent);
    };
  }, [session, isOpen, syncSession]);

  const generateAutoReply = (
    text: string
  ): { text: string; quickActions?: { label: string; action: string }[] } => {
    const lower = text.toLowerCase();

    if (lower.includes('iron') || lower.includes('fe')) {
      return {
        text: 'Rich-Mount supplies Iron Ore from 55% up to 67%+ Fe content in Lumps (10-30mm / 5-18mm), Fines (-10mm), Pellet Iron, and DRI Pellets. Moisture is maintained <6-8% max, shipped in 20ft containerized lots (~27 MT/container) or Supramax vessel parcels. Our export desk has also received your message and can reply live here.',
        quickActions: [
          { label: 'Request Iron Ore Quote', action: 'rfq-iron' },
          { label: 'Connect to WhatsApp', action: 'whatsapp' }
        ]
      };
    }
    if (lower.includes('quartz') || lower.includes('silica')) {
      return {
        text: 'Our Quartz Ore ranges from SiO₂ 95% to 99.9% high-purity grade. For glass and solar photovoltaic crucibles, we supply low-iron quartz with Fe₂O₃ < 0.02%, whiteness > 92%, packed in 1.25 MT UV-protected jumbo bags. Your message is now live with our export desk.',
        quickActions: [
          { label: 'Request Quartz Quote', action: 'rfq-quartz' },
          { label: 'Chat on WhatsApp', action: 'whatsapp' }
        ]
      };
    }
    if (lower.includes('mill scale') || lower.includes('scale')) {
      return {
        text: 'We supply heavy Steel Mill Scale with Total Fe 68%–72%+, high FeO (>45–55%), and controlled oil/grease (<0.5%), available in 20ft lined containers or bulk vessels. An export specialist can also follow up directly in this chat.',
        quickActions: [{ label: 'Request Mill Scale Quote', action: 'rfq-millscale' }]
      };
    }
    if (lower.includes('manganese') || lower.includes('mn')) {
      return {
        text: 'Manganese Ore is available from Mn 28% up to 48%+ with Mn/Fe ratios of 5.5:1 to 7.5:1 for HC FeMn and SiMn smelting, phosphorus capped <0.10–0.15%. Our desk has logged your inquiry and can respond directly here.'
      };
    }
    if (lower.includes('limestone') || lower.includes('cao') || lower.includes('caco3')) {
      return {
        text: 'We supply high-calcium Calcitic Limestone (CaCO₃ 90–96%+, CaO 50–54%+) for steelmaking flux, cement raw meal, and quicklime kilns in 20–80mm lumps or aggregates.'
      };
    }
    if (lower.includes('sgs') || lower.includes('inspection') || lower.includes('coa')) {
      return {
        text: 'All commercial export shipments can be inspected by SGS, Intertek, or Bureau Veritas at the loading port, complete with Certificate of Analysis (COA), draft survey weight certificate, and loading photo dossier.'
      };
    }
    if (lower.includes('biomass') || lower.includes('pellet') || lower.includes('wood')) {
      return {
        text: 'From our Davanagere facility in Karnataka, we manufacture white coal briquettes, wood sawdust pellets, and agro-pellets (rice husk, groundnut shell) with GCV of 3,800 to 4,800+ kcal/kg and near-zero sulfur.'
      };
    }
    if (lower.includes('whatsapp') || lower.includes('call') || lower.includes('contact')) {
      return {
        text: `You can connect directly with our export desk via WhatsApp or phone at ${info.customerCare}, or emergency line ${info.emergencyContact}. Office hours: ${info.businessHours}.`,
        quickActions: [{ label: 'Open WhatsApp Now', action: 'whatsapp' }]
      };
    }
    if (
      lower.includes('price') ||
      lower.includes('quote') ||
      lower.includes('cost') ||
      lower.includes('cif') ||
      lower.includes('fob')
    ) {
      return {
        text: 'Export pricing is indexed to chemical specification, tonnage, and destination port freight. Share your required grade, quantity, and discharge port here or in the RFQ form—our trade desk will respond shortly.',
        quickActions: [
          { label: 'Submit Technical RFQ', action: 'rfq' },
          { label: 'WhatsApp Trade Desk', action: 'whatsapp' }
        ]
      };
    }
    return {
      text: 'Thank you for messaging Rich-Mount Metallic & Allied Exporters. Your message has been delivered to our live Trade Desk—an export specialist will reply right here. You can also share your name/email above or submit a technical RFQ.',
      quickActions: [
        { label: 'Request Technical Offer', action: 'rfq' },
        { label: 'Direct WhatsApp Connect', action: 'whatsapp' }
      ]
    };
  };

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend ?? inputText).trim();
    if (!text || isSending) return;

    if (!textToSend) setInputText('');
    setIsSending(true);

    const shouldAutoReply = autoReplyEnabled && !hasAgentJoined;
    const autoReply = shouldAutoReply ? generateAutoReply(text) : null;

    // Optimistic local bubble
    const tempUserId = `temp-u-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: tempUserId,
        sender: 'user',
        senderName: visitorName.trim() || 'You',
        text,
        timestamp: 'Just now'
      }
    ]);

    const res = await sendVisitorChatToApi({
      sessionId: session?.sessionId,
      sessionToken: session?.sessionToken,
      visitorName: visitorName.trim() || undefined,
      visitorCompany: visitorCompany.trim() || undefined,
      visitorEmail: visitorEmail.trim() || undefined,
      visitorPhone: visitorPhone.trim() || undefined,
      pageUrl: window.location.pathname + window.location.hash,
      message: text,
      botReply: autoReply?.text
    });

    if (res.success && res.session) {
      const nextSession: StoredVisitorSession = {
        sessionId: res.session.id,
        sessionToken: res.session.sessionToken || session?.sessionToken || '',
        visitorName: res.session.visitorName || visitorName,
        visitorCompany: res.session.visitorCompany || visitorCompany,
        visitorEmail: res.session.visitorEmail || visitorEmail,
        visitorPhone: res.session.visitorPhone || visitorPhone
      };
      setSession(nextSession);
      saveStoredVisitorSession(nextSession);

      if (res.messages) {
        // Attach quick action chips to the newest bot reply if applicable
        const enriched = res.messages.map((m, idx) => {
          if (
            autoReply?.quickActions &&
            m.sender === 'bot' &&
            idx === res.messages!.length - 1
          ) {
            return { ...m, quickActions: autoReply.quickActions };
          }
          return m;
        });
        setMessages([buildWelcomeMessage(), ...enriched]);
        setHasAgentJoined(enriched.some((m) => m.sender === 'agent'));
      }
    }

    setIsSending(false);
  };

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (session) {
      const res = await updateVisitorChatContactInApi({
        sessionId: session.sessionId,
        sessionToken: session.sessionToken,
        visitorName: visitorName.trim() || 'Website Visitor',
        visitorCompany: visitorCompany.trim(),
        visitorEmail: visitorEmail.trim(),
        visitorPhone: visitorPhone.trim()
      });
      if (res.success) {
        const updated: StoredVisitorSession = {
          ...session,
          visitorName: visitorName.trim() || session.visitorName,
          visitorCompany: visitorCompany.trim(),
          visitorEmail: visitorEmail.trim(),
          visitorPhone: visitorPhone.trim()
        };
        setSession(updated);
        saveStoredVisitorSession(updated);
      }
    }
    setContactSavedNotice(true);
    window.setTimeout(() => {
      setContactSavedNotice(false);
      setShowContactForm(false);
    }, 900);
  };

  const handleResetChat = () => {
    saveStoredVisitorSession(null);
    setSession(null);
    setHasAgentJoined(false);
    setUnreadFromAgent(0);
    setMessages([buildWelcomeMessage()]);
  };

  const handleActionClick = (action: string) => {
    if (action === 'rfq-iron') {
      onOpenRFQForProduct?.('Iron Ore & Its Products');
      setIsOpen(false);
    } else if (action === 'rfq-quartz') {
      onOpenRFQForProduct?.('Quartz Ore / Quartz');
      setIsOpen(false);
    } else if (action === 'rfq-millscale') {
      onOpenRFQForProduct?.('Mill Scale');
      setIsOpen(false);
    } else if (action === 'rfq') {
      onOpenRFQForProduct?.('Industrial Raw Materials');
      setIsOpen(false);
    } else if (action === 'iron-ore') {
      handleSend('What are the key technical specifications for your Iron Ore products?');
    } else if (action === 'quartz') {
      handleSend('What is the SiO2 purity and iron content for quartz used in glass?');
    } else if (action === 'mill-scale') {
      handleSend('Tell me about Steel Mill Scale specifications and applications.');
    } else if (action === 'sgs') {
      handleSend('Do you provide SGS inspection and Certificate of Analysis?');
    }
  };

  const hasSavedContact = Boolean(
    visitorName.trim() && visitorName.trim() !== 'Website Visitor'
  );

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            setUnreadFromAgent(0);
          }}
          className="relative group flex items-center gap-3 bg-[#3A2B25] hover:bg-[#5D3D30] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-xl transition-all duration-200 border-2 border-[#C18A3D] cursor-pointer"
          aria-label="Open Richexim Trade Desk Chat"
        >
          <div className="relative">
            <MessageSquare className="w-6 h-6 text-[#C18A3D]" />
            {unreadFromAgent > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 bg-[#C18A3D] text-[#241914] font-mono tabular-nums text-[10px] font-extrabold rounded-full flex items-center justify-center">
                {unreadFromAgent}
              </span>
            )}
          </div>

          <div className="hidden sm:flex flex-col items-start text-left">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E0B46A] leading-none">
              Richexim Trade Desk
            </span>
            <span className="text-xs font-bold text-white mt-0.5">
              {unreadFromAgent > 0 ? 'New reply from desk' : 'Chat or WhatsApp Live'}
            </span>
          </div>
        </button>
      )}

      {/* Expanded Chat Box */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-[#DFD2C0] w-[92vw] sm:w-[390px] h-[550px] max-h-[82vh] flex flex-col overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-[#3A2B25] text-white px-4 py-3.5 flex items-center justify-between gap-2 border-b border-[#5D3D30]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#314832] flex items-center justify-center border border-[#C18A3D] shrink-0">
                {hasAgentJoined ? (
                  <UserCheck className="w-4 h-4 text-[#E0B46A]" />
                ) : (
                  <img
                    src={resolveAssetSrc(info.logo?.darkImageUrl || info.logo?.imageUrl || OFFICIAL_LOGO_URL)}
                    alt={info.logo?.brandName || 'Rich-Mount'}
                    className="w-6 h-6 object-contain"
                  />
                )}
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-white leading-tight truncate">
                  {cfg.title}
                </h4>
                <p className="text-[11px] text-[#E6DDD1] truncate">
                  {hasAgentJoined ? 'Export Specialist Connected' : cfg.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setShowContactForm((prev) => !prev)}
                title="Share your contact details with our export desk"
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  showContactForm || hasSavedContact
                    ? 'bg-[#C18A3D]/25 text-[#E0B46A]'
                    : 'text-[#E6DDD1] hover:text-white hover:bg-white/10'
                }`}
                aria-label="Share your contact details"
              >
                <User className="w-4 h-4" />
              </button>
              {session && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Start a new conversation"
                  className="p-1.5 text-[#E6DDD1] hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                  aria-label="Start new conversation"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-[#E6DDD1] hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick WhatsApp Bar */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#314832] hover:bg-[#263a27] text-white px-4 py-2 flex items-center justify-between text-xs font-semibold transition-colors border-b border-[#C18A3D]/30"
          >
            <div className="flex items-center gap-2 truncate">
              <MessageSquare className="w-3.5 h-3.5 text-[#E0B46A] shrink-0" />
              <span className="truncate">Continue on WhatsApp ({info.whatsApp})</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-[#E0B46A] shrink-0" />
          </a>

          {/* Optional Visitor Contact Drawer */}
          {showContactForm && (
            <form
              onSubmit={handleSaveContact}
              className="bg-[#F3EDE4] border-b border-[#DFD2C0] px-4 py-3 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#3A2B25]">Your Contact Details (Optional)</span>
                <span className="text-[10px] text-[#5D3D30]/80">Helps our desk follow up</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  className="bg-white border border-[#DFD2C0] rounded-lg px-2.5 py-1.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-1 focus:ring-[#C18A3D]"
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  value={visitorCompany}
                  onChange={(e) => setVisitorCompany(e.target.value)}
                  className="bg-white border border-[#DFD2C0] rounded-lg px-2.5 py-1.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-1 focus:ring-[#C18A3D]"
                />
                <input
                  type="email"
                  placeholder="Work Email"
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                  className="bg-white border border-[#DFD2C0] rounded-lg px-2.5 py-1.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-1 focus:ring-[#C18A3D]"
                />
                <input
                  type="tel"
                  placeholder="WhatsApp / Phone"
                  value={visitorPhone}
                  onChange={(e) => setVisitorPhone(e.target.value)}
                  className="bg-white border border-[#DFD2C0] rounded-lg px-2.5 py-1.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-1 focus:ring-[#C18A3D]"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setShowContactForm(false)}
                  className="text-[11px] font-semibold text-[#5D3D30] hover:text-[#3A2B25] px-2 py-1 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 bg-[#314832] hover:bg-[#5D3D30] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  {contactSavedNotice ? (
                    <>
                      <Check className="w-3 h-3 text-[#E0B46A]" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <span>Save Details</span>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#FAF8F5] text-xs">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              const isAgent = msg.sender === 'agent';

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  {isAgent && (
                    <span className="text-[10px] font-bold text-[#314832] mb-1 px-1 flex items-center gap-1">
                      <UserCheck className="w-3 h-3 text-[#C18A3D]" />
                      <span>Export Specialist{msg.senderName ? ` · ${msg.senderName}` : ''}</span>
                    </span>
                  )}

                  <div
                    className={`max-w-[86%] p-3 rounded-2xl ${
                      isUser
                        ? 'bg-[#314832] text-white rounded-br-sm'
                        : isAgent
                        ? 'bg-[#F3EDE4] text-[#3A2B25] border border-[#C18A3D]/50 rounded-bl-sm'
                        : 'bg-white text-[#3A2B25] border border-[#E4DACB] rounded-bl-sm'
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>

                  <span className="text-[10px] text-[#955D3F]/80 font-mono tabular-nums mt-1 px-1">
                    {formatChatTime(msg.timestamp)}
                  </span>

                  {/* Quick Action Chips */}
                  {msg.quickActions && msg.quickActions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[95%]">
                      {msg.quickActions.map((act, idx) =>
                        act.action === 'whatsapp' ? (
                          <a
                            key={idx}
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#F3EDE4] hover:bg-[#EAE0D2] text-[#5D3D30] border border-[#C18A3D]/50 text-[10px] font-bold px-2.5 py-1 rounded-lg transition-colors inline-flex items-center gap-1"
                          >
                            <span>{act.label}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleActionClick(act.action)}
                            className="bg-[#F3EDE4] hover:bg-[#EAE0D2] text-[#5D3D30] border border-[#C18A3D]/50 text-[10px] font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                          >
                            {act.label}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {isSending && (
              <div className="flex items-center gap-1.5 bg-white p-2.5 rounded-xl border border-[#E4DACB] w-16">
                <span className="w-1.5 h-1.5 bg-[#955D3F] rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-[#C18A3D] rounded-full animate-bounce [animation-delay:0.15s]" />
                <span className="w-1.5 h-1.5 bg-[#314832] rounded-full animate-bounce [animation-delay:0.3s]" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Subtle Contact Prompt Strip when visitor hasn't shared name yet */}
          {session && !hasSavedContact && !showContactForm && (
            <button
              type="button"
              onClick={() => setShowContactForm(true)}
              className="px-4 py-1.5 bg-[#F3EDE4] hover:bg-[#EAE0D2] border-t border-[#E4DACB] text-[11px] font-semibold text-[#5D3D30] flex items-center justify-between transition-colors cursor-pointer"
            >
              <span>Add your name or email for a direct desk reply</span>
              <span className="text-[#314832] font-bold">Add →</span>
            </button>
          )}

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-[#E4DACB] flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about mineral grades, SGS, pricing..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              maxLength={2000}
              className="flex-1 bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isSending}
              className="bg-[#314832] hover:bg-[#5D3D30] text-white p-2.5 rounded-xl disabled:opacity-40 transition-colors cursor-pointer shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4 text-[#E0B46A]" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
