import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Search,
  Send,
  RefreshCw,
  CheckCircle2,
  RotateCcw,
  Trash2,
  X,
  MessageSquare,
  Settings2,
  Eye,
  EyeOff,
  Bot,
  User,
  UserCheck,
  ExternalLink,
  ArrowLeft,
  Save,
  Mail,
  Phone,
  Building2
} from 'lucide-react';
import { ChatMessage, ChatSession, CompanyInfo, SiteSectionsConfig } from '../../types';
import {
  CHAT_UPDATED_EVENT,
  fetchChatMessagesFromApi,
  sendAdminChatReplyInApi,
  markChatSessionReadInApi,
  updateChatSessionStatusInApi,
  deleteChatSessionInApi
} from '../../services/api';

interface ChatManagerProps {
  sessions: ChatSession[];
  isLoadingSessions: boolean;
  onRefreshSessions: () => Promise<void>;
  adminUsername: string;
  companyInfo: CompanyInfo;
  chatConfig: SiteSectionsConfig['chatWidget'];
  onSaveChatConfig: (nextConfig: SiteSectionsConfig['chatWidget']) => void;
  initialTab?: 'inbox' | 'settings';
  onNotify: (msg: string) => void;
}

const QUICK_REPLY_TEMPLATES: { label: string; text: string }[] = [
  {
    label: 'Ask Specs & Port',
    text: 'Thank you for reaching out to Rich-Mount. Could you share your required chemical specification, target quantity (MT), and destination discharge port so we can prepare a formal FOB/CIF offer?'
  },
  {
    label: 'SGS & COA Info',
    text: 'Yes, independent SGS, Intertek, or Bureau Veritas pre-shipment inspection at the loading port is available along with a full Certificate of Analysis (COA), weight certificate, and loading photo dossier.'
  },
  {
    label: 'WhatsApp Desk',
    text: 'For faster specification sheet sharing and live freight pricing, you may also reach our export desk directly on WhatsApp at +91 8105233700.'
  },
  {
    label: 'Invite to RFQ',
    text: 'Please share your email or submit the Request a Quote (RFQ) form on the page so our commercial team can issue a formal proforma offer within 24 hours.'
  }
];

function formatShortTimestamp(raw: string): string {
  if (!raw) return '';
  const normalized = raw.includes('T') ? raw : raw.replace(' ', 'T');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return raw.slice(0, 16);

  const now = new Date();
  const isSameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();

  if (isSameDay) {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

function formatMessageTimestamp(raw: string): string {
  if (!raw) return '';
  const normalized = raw.includes('T') ? raw : raw.replace(' ', 'T');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export const ChatManager: React.FC<ChatManagerProps> = ({
  sessions,
  isLoadingSessions,
  onRefreshSessions,
  adminUsername,
  companyInfo,
  chatConfig,
  onSaveChatConfig,
  initialTab = 'inbox',
  onNotify
}) => {
  const [activeTab, setActiveTab] = useState<'inbox' | 'settings'>(initialTab);
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(sessions[0]?.id || null);
  const [mobileShowThread, setMobileShowThread] = useState(false);

  // Active thread state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isSendingReply, setIsSendingReply] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Settings form draft
  const [configDraft, setConfigDraft] = useState<SiteSectionsConfig['chatWidget']>(chatConfig);

  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setConfigDraft(chatConfig);
  }, [chatConfig]);

  // Keep selectedId valid if sessions change
  useEffect(() => {
    if (sessions.length === 0) {
      setSelectedId(null);
      setMessages([]);
      return;
    }
    if (!selectedId || !sessions.some((s) => s.id === selectedId)) {
      setSelectedId(sessions[0].id);
    }
  }, [sessions, selectedId]);

  const selectedSession = sessions.find((s) => s.id === selectedId) || null;

  const loadSelectedMessages = useCallback(
    async (sessionId: string, showSpinner = false) => {
      if (showSpinner) setIsLoadingMessages(true);
      const res = await fetchChatMessagesFromApi(sessionId);
      setMessages(res.messages || []);
      if (showSpinner) setIsLoadingMessages(false);
    },
    []
  );

  // Load messages when selecting a session & mark as read
  useEffect(() => {
    if (!selectedId) return;
    loadSelectedMessages(selectedId, true);

    const target = sessions.find((s) => s.id === selectedId);
    if (target && target.unreadForAdmin > 0) {
      markChatSessionReadInApi(selectedId).then(() => {
        onRefreshSessions();
      });
    }
    setConfirmDeleteId(null);
  }, [selectedId]);

  // Auto-poll selected thread while on Inbox tab
  useEffect(() => {
    if (activeTab !== 'inbox' || !selectedId) return;

    const timer = window.setInterval(() => {
      loadSelectedMessages(selectedId, false);
    }, 6000);

    const handleUpdated = () => {
      loadSelectedMessages(selectedId, false);
    };

    window.addEventListener(CHAT_UPDATED_EVENT, handleUpdated);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener(CHAT_UPDATED_EVENT, handleUpdated);
    };
  }, [activeTab, selectedId, loadSelectedMessages]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, selectedId]);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await onRefreshSessions();
    if (selectedId) {
      await loadSelectedMessages(selectedId, false);
    }
    setIsRefreshing(false);
  };

  const handleSendReply = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedSession || !replyText.trim() || isSendingReply) return;

    const text = replyText.trim();
    setIsSendingReply(true);
    setReplyText('');

    const res = await sendAdminChatReplyInApi(
      selectedSession.id,
      text,
      adminUsername || 'Export Desk'
    );

    if (res.success) {
      if (res.messages) {
        setMessages(res.messages);
      }
      await onRefreshSessions();
      onNotify(`Reply sent to ${selectedSession.visitorName}.`);
    } else {
      setReplyText(text);
      onNotify('Could not send reply. Please check your connection and try again.');
    }
    setIsSendingReply(false);
  };

  const handleToggleStatus = async () => {
    if (!selectedSession) return;
    const nextStatus = selectedSession.status === 'open' ? 'resolved' : 'open';
    const ok = await updateChatSessionStatusInApi(selectedSession.id, nextStatus);
    if (ok) {
      await onRefreshSessions();
      onNotify(
        nextStatus === 'resolved'
          ? `Marked chat with ${selectedSession.visitorName} as resolved.`
          : `Reopened chat with ${selectedSession.visitorName}.`
      );
    }
  };

  const handleDeleteSession = async (sessionId: string) => {
    const ok = await deleteChatSessionInApi(sessionId);
    if (ok) {
      setConfirmDeleteId(null);
      setMobileShowThread(false);
      await onRefreshSessions();
      onNotify('Deleted chat conversation.');
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveChatConfig(configDraft);
    onNotify('Saved Trade Desk Chat Widget settings.');
  };

  const filteredSessions = sessions.filter((s) => {
    if (statusFilter !== 'all' && s.status !== statusFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      s.id.toLowerCase().includes(q) ||
      s.visitorName.toLowerCase().includes(q) ||
      s.visitorCompany.toLowerCase().includes(q) ||
      s.visitorEmail.toLowerCase().includes(q) ||
      s.visitorPhone.toLowerCase().includes(q) ||
      s.lastMessage.toLowerCase().includes(q)
    );
  });

  const openCount = sessions.filter((s) => s.status === 'open').length;
  const resolvedCount = sessions.filter((s) => s.status === 'resolved').length;
  const unreadTotal = sessions.reduce((acc, s) => acc + (s.unreadForAdmin || 0), 0);

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#3A2B25]">Trade Desk Live Chat</h2>
          <p className="text-sm text-[#5D3D30]/80 mt-0.5">
            View and reply directly to website visitors, or customize your chat widget greeting.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex items-center bg-white border border-[#E4DACB] rounded-lg p-1">
            <button
              type="button"
              onClick={() => setActiveTab('inbox')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'inbox'
                  ? 'bg-[#314832] text-white'
                  : 'text-[#5D3D30] hover:bg-[#F3EDE4]'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Conversations</span>
              <span
                className={`font-mono tabular-nums text-[11px] ml-0.5 ${
                  activeTab === 'inbox' ? 'text-[#E0B46A]' : 'text-[#955D3F]'
                }`}
              >
                {unreadTotal > 0 ? `${unreadTotal} new` : openCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'settings'
                  ? 'bg-[#314832] text-white'
                  : 'text-[#5D3D30] hover:bg-[#F3EDE4]'
              }`}
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>Widget Settings</span>
            </button>
          </div>

          {activeTab === 'inbox' && (
            <button
              type="button"
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#E4DACB] hover:border-[#C18A3D] text-xs font-semibold text-[#3A2B25] transition-colors cursor-pointer whitespace-nowrap"
              title="Refresh conversations"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#314832] ${isRefreshing ? 'animate-spin' : ''}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          )}
        </div>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: LIVE CONVERSATIONS INBOX                                   */}
      {/* ================================================================= */}
      {activeTab === 'inbox' && (
        <div className="bg-white rounded-xl border border-[#E4DACB] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
          {/* LEFT PANE: Conversation List */}
          <div
            className={`lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E4DACB] flex flex-col ${
              mobileShowThread ? 'hidden lg:flex' : 'flex'
            }`}
          >
            {/* Search & Status Filter */}
            <div className="p-3.5 border-b border-[#E4DACB] space-y-2.5 bg-[#FAF8F5]">
              <div className="relative">
                <Search className="w-4 h-4 text-[#955D3F] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search visitor, company, message..."
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg pl-9 pr-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
              </div>

              <div className="grid grid-cols-3 gap-1 bg-[#F3EDE4] p-1 rounded-lg text-[11px] font-semibold">
                {(
                  [
                    { id: 'all', label: 'All', count: sessions.length },
                    { id: 'open', label: 'Open', count: openCount },
                    { id: 'resolved', label: 'Resolved', count: resolvedCount }
                  ] as const
                ).map((tab) => {
                  const active = statusFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusFilter(tab.id)}
                      className={`py-1.5 px-2 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                        active
                          ? 'bg-white text-[#3A2B25] shadow-2xs'
                          : 'text-[#5D3D30]/80 hover:text-[#3A2B25]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span className="font-mono tabular-nums text-[10px] text-[#955D3F]">
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Thread List */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#E4DACB]/80 max-h-[540px]">
              {isLoadingSessions && sessions.length === 0 ? (
                <div className="p-4 space-y-3">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="space-y-2 py-2 animate-pulse">
                      <div className="h-3.5 w-2/3 bg-[#F3EDE4] rounded" />
                      <div className="h-3 w-full bg-[#FAF8F5] rounded" />
                    </div>
                  ))}
                </div>
              ) : filteredSessions.length === 0 ? (
                <div className="p-8 text-center space-y-2">
                  <MessageSquare className="w-7 h-7 text-[#DFD2C0] mx-auto" />
                  <p className="text-xs font-bold text-[#3A2B25]">
                    {sessions.length === 0
                      ? 'No visitor chats yet'
                      : 'No conversations match your filter'}
                  </p>
                  <p className="text-[11px] text-[#5D3D30]/75 leading-relaxed">
                    {sessions.length === 0
                      ? 'When a buyer sends a message through the website chat widget, it will appear here immediately.'
                      : 'Try clearing your search or switching to All.'}
                  </p>
                  {sessions.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setStatusFilter('all');
                      }}
                      className="text-xs font-semibold text-[#314832] hover:underline cursor-pointer"
                    >
                      Show all chats
                    </button>
                  )}
                </div>
              ) : (
                filteredSessions.map((item) => {
                  const isSelected = selectedSession?.id === item.id;
                  const hasUnread = item.unreadForAdmin > 0;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setMobileShowThread(true);
                      }}
                      className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex flex-col gap-1 border-l-2 ${
                        isSelected
                          ? 'bg-[#F3EDE4]/85 border-l-[#314832]'
                          : 'hover:bg-[#FAF8F5] border-l-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`text-xs truncate ${
                              hasUnread
                                ? 'font-extrabold text-[#3A2B25]'
                                : 'font-bold text-[#3A2B25]'
                            }`}
                          >
                            {item.visitorName || 'Website Visitor'}
                          </span>
                          {hasUnread && (
                            <span className="shrink-0 px-1.5 py-0.5 rounded bg-[#C18A3D] text-[#241914] font-mono tabular-nums text-[10px] font-extrabold leading-none">
                              {item.unreadForAdmin}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#5D3D30]/65 font-mono tabular-nums shrink-0">
                          {formatShortTimestamp(item.lastMessageAt)}
                        </span>
                      </div>

                      {item.visitorCompany && (
                        <div className="text-[11px] font-medium text-[#955D3F] truncate">
                          {item.visitorCompany}
                        </div>
                      )}

                      <p className="text-xs text-[#5D3D30]/85 truncate">
                        {item.lastSender === 'agent' ? 'You: ' : ''}
                        {item.lastMessage || 'Started a conversation'}
                      </p>

                      <div className="flex items-center justify-between text-[10px] pt-0.5">
                        <span className="font-mono tabular-nums text-[#5D3D30]/55">
                          {item.id}
                        </span>
                        <span
                          className={`font-semibold ${
                            item.status === 'open'
                              ? 'text-[#314832]'
                              : 'text-[#5D3D30]/60'
                          }`}
                        >
                          {item.status === 'open' ? 'Open' : 'Resolved'}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT PANE: Active Conversation Thread */}
          <div
            className={`lg:col-span-8 flex flex-col bg-[#FAF8F5] ${
              mobileShowThread ? 'flex' : 'hidden lg:flex'
            }`}
          >
            {!selectedSession ? (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-2">
                <MessageSquare className="w-9 h-9 text-[#DFD2C0]" />
                <h3 className="text-sm font-bold text-[#3A2B25]">Select a conversation</h3>
                <p className="text-xs text-[#5D3D30]/75 max-w-sm">
                  Choose any visitor thread on the left to read their inquiry and send a live reply directly to their chat window.
                </p>
              </div>
            ) : (
              <>
                {/* Thread Header */}
                <div className="bg-white border-b border-[#E4DACB] px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setMobileShowThread(false)}
                        className="lg:hidden p-1 -ml-1 text-[#5D3D30] hover:text-[#3A2B25] cursor-pointer"
                        aria-label="Back to conversations"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h3 className="text-sm font-bold text-[#3A2B25] truncate">
                        {selectedSession.visitorName}
                      </h3>
                      <span className="font-mono tabular-nums text-[11px] text-[#5D3D30]/60">
                        · {selectedSession.id}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#5D3D30]/80">
                      {selectedSession.visitorCompany && (
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-[#955D3F]" />
                          <span>{selectedSession.visitorCompany}</span>
                        </span>
                      )}
                      {selectedSession.visitorEmail && (
                        <a
                          href={`mailto:${selectedSession.visitorEmail}`}
                          className="inline-flex items-center gap-1 hover:text-[#314832] hover:underline"
                        >
                          <Mail className="w-3 h-3 text-[#955D3F]" />
                          <span>{selectedSession.visitorEmail}</span>
                        </a>
                      )}
                      {selectedSession.visitorPhone && (
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Phone className="w-3 h-3 text-[#955D3F]" />
                          <span>{selectedSession.visitorPhone}</span>
                        </span>
                      )}
                      {!selectedSession.visitorCompany &&
                        !selectedSession.visitorEmail &&
                        !selectedSession.visitorPhone && (
                          <span className="text-[#5D3D30]/60">
                            Visitor has not shared contact details yet
                          </span>
                        )}
                    </div>
                  </div>

                  {/* Header Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {selectedSession.visitorPhone && (
                      <a
                        href={`https://wa.me/${selectedSession.visitorPhone.replace(
                          /[^0-9]/g,
                          ''
                        )}?text=${encodeURIComponent(
                          `Hello ${selectedSession.visitorName}, this is Rich-Mount Metallic & Allied Exporters following up on your live chat (${selectedSession.id}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#E0B46A]" />
                        <span>WhatsApp</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleToggleStatus}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F3EDE4] border border-[#DFD2C0] text-xs font-semibold text-[#3A2B25] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {selectedSession.status === 'open' ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#314832]" />
                          <span>Mark Resolved</span>
                        </>
                      ) : (
                        <>
                          <RotateCcw className="w-3.5 h-3.5 text-[#955D3F]" />
                          <span>Reopen</span>
                        </>
                      )}
                    </button>

                    {confirmDeleteId === selectedSession.id ? (
                      <div className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200 px-2.5 py-1 rounded-lg text-xs">
                        <span className="font-semibold text-red-700">Delete?</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteSession(selectedSession.id)}
                          className="font-bold text-white bg-red-600 hover:bg-red-700 px-2 py-0.5 rounded cursor-pointer"
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-[#5D3D30] hover:text-[#3A2B25] p-0.5 cursor-pointer"
                          aria-label="Cancel delete"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(selectedSession.id)}
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        title="Delete conversation"
                        aria-label="Delete conversation"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Message Thread */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 max-h-[380px]">
                  {isLoadingMessages ? (
                    <div className="space-y-3 py-4 animate-pulse">
                      <div className="h-12 w-2/3 bg-[#E4DACB]/60 rounded-xl" />
                      <div className="h-12 w-1/2 bg-[#E4DACB]/60 rounded-xl ml-auto" />
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="text-center py-10 text-xs text-[#5D3D30]/70">
                      No messages recorded in this session yet.
                    </div>
                  ) : (
                    messages.map((msg) => {
                      const isVisitor = msg.sender === 'user';
                      const isBot = msg.sender === 'bot';

                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            isVisitor ? 'items-start' : 'items-end'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#5D3D30]/75 mb-1 px-1">
                            {isVisitor ? (
                              <>
                                <User className="w-3 h-3 text-[#955D3F]" />
                                <span>{msg.senderName || selectedSession.visitorName}</span>
                              </>
                            ) : isBot ? (
                              <>
                                <Bot className="w-3 h-3 text-[#955D3F]" />
                                <span>Auto-Assistant</span>
                              </>
                            ) : (
                              <>
                                <UserCheck className="w-3 h-3 text-[#314832]" />
                                <span>You ({msg.senderName || adminUsername})</span>
                              </>
                            )}
                            <span className="font-mono tabular-nums text-[#5D3D30]/55">
                              · {formatMessageTimestamp(msg.timestamp)}
                            </span>
                          </div>

                          <div
                            className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                              isVisitor
                                ? 'bg-white text-[#3A2B25] border border-[#E4DACB] rounded-tl-sm'
                                : isBot
                                ? 'bg-[#F3EDE4] text-[#5D3D30] border border-[#DFD2C0] rounded-tr-sm'
                                : 'bg-[#314832] text-white rounded-tr-sm'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={threadEndRef} />
                </div>

                {/* Quick Reply Templates + Composer */}
                <div className="bg-white border-t border-[#E4DACB] p-3.5 sm:p-4 space-y-2.5">
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                    <span className="text-[11px] font-semibold text-[#5D3D30]/70 shrink-0 mr-1">
                      Quick Insert:
                    </span>
                    {QUICK_REPLY_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.label}
                        type="button"
                        onClick={() => setReplyText(tpl.text)}
                        className="px-2.5 py-1 rounded-md bg-[#FAF8F5] hover:bg-[#F3EDE4] border border-[#E4DACB] hover:border-[#C18A3D] text-[11px] font-semibold text-[#5D3D30] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSendReply} className="flex items-end gap-2.5">
                    <textarea
                      rows={2}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendReply();
                        }
                      }}
                      placeholder={`Reply directly to ${selectedSession.visitorName}... (Press Enter to send)`}
                      maxLength={2000}
                      className="flex-1 bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl px-3.5 py-2.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white resize-none"
                    />
                    <button
                      type="submit"
                      disabled={!replyText.trim() || isSendingReply}
                      className="inline-flex items-center gap-1.5 bg-[#314832] hover:bg-[#5D3D30] disabled:opacity-40 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0 h-[42px]"
                    >
                      <Send className="w-3.5 h-3.5 text-[#E0B46A]" />
                      <span>{isSendingReply ? 'Sending...' : 'Send Reply'}</span>
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: CHAT WIDGET SETTINGS & LIVE PREVIEW                        */}
      {/* ================================================================= */}
      {activeTab === 'settings' && (
        <form
          onSubmit={handleSaveSettings}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
        >
          {/* Settings Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
            {/* Visibility Toggle Row */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E4DACB]">
              <div>
                <h3 className="text-sm font-bold text-[#3A2B25]">Show Chat Widget on Website</h3>
                <p className="text-xs text-[#5D3D30]/75 mt-0.5">
                  Display the floating Trade Desk Chat button in the bottom-right corner for visitors.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setConfigDraft((prev) => ({ ...prev, isEnabled: !(prev.isEnabled !== false) }))
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer shrink-0 ${
                  configDraft.isEnabled !== false
                    ? 'bg-[#314832] text-white'
                    : 'bg-[#F3EDE4] text-[#5D3D30] border border-[#DFD2C0]'
                }`}
              >
                {configDraft.isEnabled !== false ? (
                  <>
                    <Eye className="w-3.5 h-3.5 text-[#E0B46A]" />
                    <span>Enabled</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hidden</span>
                  </>
                )}
              </button>
            </div>

            {/* Auto-Reply Toggle Row */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E4DACB]">
              <div>
                <h3 className="text-sm font-bold text-[#3A2B25]">
                  Instant Auto-Assistant Replies
                </h3>
                <p className="text-xs text-[#5D3D30]/75 mt-0.5">
                  Automatically answer common grade, SGS, and shipping questions until your team joins the chat.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setConfigDraft((prev) => ({
                    ...prev,
                    autoReplyEnabled: !(prev.autoReplyEnabled !== false)
                  }))
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer shrink-0 ${
                  configDraft.autoReplyEnabled !== false ? 'bg-[#314832]' : 'bg-[#DFD2C0]'
                }`}
                aria-label="Toggle auto-assistant replies"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    configDraft.autoReplyEnabled !== false ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                  Chat Window Title
                </label>
                <input
                  type="text"
                  value={configDraft.title}
                  onChange={(e) =>
                    setConfigDraft((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                  Subtitle / Status Line
                </label>
                <input
                  type="text"
                  value={configDraft.subtitle}
                  onChange={(e) =>
                    setConfigDraft((prev) => ({ ...prev, subtitle: e.target.value }))
                  }
                  className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Welcome Greeting Message
              </label>
              <textarea
                rows={4}
                value={configDraft.welcomeMessage}
                onChange={(e) =>
                  setConfigDraft((prev) => ({ ...prev, welcomeMessage: e.target.value }))
                }
                className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
              />
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4 text-[#E0B46A]" />
                <span>Save Widget Settings</span>
              </button>
            </div>
          </div>

          {/* Live Compact Preview */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#E4DACB] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#3A2B25]">Live Widget Preview</span>
              <span className="text-[11px] font-semibold text-[#955D3F]">
                {configDraft.isEnabled !== false ? 'Visible to visitors' : 'Hidden on website'}
              </span>
            </div>

            <div className="rounded-xl border border-[#DFD2C0] overflow-hidden">
              <div className="bg-[#3A2B25] text-white px-4 py-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#314832] border border-[#C18A3D] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-[#E0B46A]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">
                    {configDraft.title || 'Rich-Mount Export Advisor'}
                  </div>
                  <div className="text-[11px] text-[#E6DDD1] truncate">
                    {configDraft.subtitle || 'Direct WhatsApp Available'}
                  </div>
                </div>
              </div>

              <div className="bg-[#314832] text-white px-4 py-2 text-[11px] font-semibold flex items-center justify-between">
                <span>Continue on WhatsApp ({companyInfo.whatsApp})</span>
                <ExternalLink className="w-3 h-3 text-[#E0B46A]" />
              </div>

              <div className="bg-[#FAF8F5] p-4 space-y-2">
                <div className="bg-white border border-[#E4DACB] rounded-xl rounded-bl-sm p-3 text-xs text-[#3A2B25] leading-relaxed">
                  {configDraft.welcomeMessage || 'Welcome to our Export Desk.'}
                </div>
                <div className="text-[10px] text-[#5D3D30]/70">
                  Auto-Assistant:{' '}
                  <strong className="text-[#3A2B25]">
                    {configDraft.autoReplyEnabled !== false ? 'On' : 'Off (Manual Desk Only)'}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
