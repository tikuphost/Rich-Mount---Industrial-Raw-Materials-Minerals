import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  Phone, 
  Sparkles, 
  ExternalLink,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { ChatMessage } from '../types';
import { COMPANY_INFO } from '../data/initialData';

interface ChatWidgetProps {
  onOpenRFQForProduct?: (productName: string) => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ onOpenRFQForProduct }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'bot',
      text: `Welcome to the Rich-Mount & Richexim Export Desk. I can help you with technical specifications (Fe %, SiO₂, Mn %), inspection standards, container stuffing, or shipping incoterms (FOB/CFR/CIF).`,
      timestamp: 'Just now',
      quickActions: [
        { label: 'Iron Ore Grades & Fe %', action: 'iron-ore' },
        { label: 'Quartz SiO₂ for Glass', action: 'quartz' },
        { label: 'Mill Scale Total Fe & Oil', action: 'mill-scale' },
        { label: 'SGS Inspection & COA', action: 'sgs' },
        { label: 'WhatsApp Live Chat', action: 'whatsapp' }
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    // Knowledge base response matching Rich-Mount / Richexim export expertise
    setTimeout(() => {
      let botResponse = '';
      let actions: { label: string; action: string }[] | undefined = undefined;

      const lower = text.toLowerCase();

      if (lower.includes('iron') || lower.includes('fe')) {
        botResponse = `Rich-Mount supplies Iron Ore from 55% up to 67%+ Fe content in Lumps (10-30mm / 5-18mm), Fines (-10mm), Pellet Iron, and DRI Pellets. Moisture is maintained <6-8% max, and gangue (SiO₂ + Al₂O₃) is tailored strictly to your furnace specification. We ship in 20ft containerized lots (approx. 27 MT/container) or Supramax vessel parcels.`;
        actions = [
          { label: 'Request Iron Ore Quote', action: 'rfq-iron' },
          { label: 'Connect to WhatsApp', action: 'whatsapp' }
        ];
      } else if (lower.includes('quartz') || lower.includes('silica')) {
        botResponse = `Our Quartz Ore supplies range from SiO₂ 95% to 99.9% high-purity grade. For glass and solar photovoltaic crucibles, we supply low-iron quartz with Fe₂O₃ < 0.02%, whiteness > 92%, and tightly classified grain sizes (0.1–0.6mm sand or 20–60mm lumps). Packed in 1.25 MT UV-protected jumbo bags.`;
        actions = [
          { label: 'Request Quartz Quote', action: 'rfq-quartz' },
          { label: 'Chat on WhatsApp', action: 'whatsapp' }
        ];
      } else if (lower.includes('mill scale') || lower.includes('scale')) {
        botResponse = `We supply heavy Steel Mill Scale generated during hot rolling and continuous casting, featuring Total Fe of 68% to 72%+, high FeO (>45-55%), and controlled oil/grease (<0.5%). Widely utilized in cement clinker production and sinter plants. Shipments available in 20ft lined containers or bulk vessels.`;
        actions = [
          { label: 'Request Mill Scale Quote', action: 'rfq-millscale' }
        ];
      } else if (lower.includes('manganese') || lower.includes('mn')) {
        botResponse = `Manganese Ore is available in grades from Mn 28% up to 48%+ with optimized Mn/Fe ratios (5.5:1 to 7.5:1) tailored for High-Carbon Ferro Manganese (HC FeMn) and Silico Manganese (SiMn) smelting, with phosphorus strictly capped <0.10-0.15%.`;
      } else if (lower.includes('limestone') || lower.includes('cao') || lower.includes('caco3')) {
        botResponse = `We supply high-calcium Calcitic Limestone with CaCO₃ 90-96%+ and CaO 50-54%+, suitable for steelmaking flux, cement raw meal, and quicklime kilns. Sized in lumps 20-80mm or fine aggregates.`;
      } else if (lower.includes('sgs') || lower.includes('inspection') || lower.includes('coa')) {
        botResponse = `Yes! All commercial export shipments can be inspected by independent third-party agencies including SGS, Intertek, or Bureau Veritas at the loading port. A complete Certificate of Analysis (COA), draft survey weight certificate, and photos dossier are provided with every transaction.`;
      } else if (lower.includes('biomass') || lower.includes('pellet') || lower.includes('wood')) {
        botResponse = `Operated from our Davenagere facility in Karnataka, we manufacture high-calorific white coal briquettes, wood sawdust pellets, and agro-pellets (rice husk, groundnut shell) with GCV of 3,800 to 4,800+ kcal/kg, low moisture, and virtually zero sulfur.`;
      } else if (lower.includes('whatsapp') || lower.includes('call') || lower.includes('contact')) {
        botResponse = `You can connect directly with our export desk via WhatsApp or phone at +91 8105233700, or emergency line +91 8971482255. Our office hours are Monday–Saturday 8:00 AM to 5:00 PM IST.`;
        actions = [
          { label: 'Open WhatsApp Now', action: 'whatsapp' }
        ];
      } else if (lower.includes('price') || lower.includes('quote') || lower.includes('cost') || lower.includes('cif') || lower.includes('fob')) {
        botResponse = `Industrial mineral prices fluctuate based on international index benchmarks (e.g. Platts 62% Fe, Fastmarkets, Metal Bulletin) and maritime ocean freight. Please provide your destination port, required chemical purity, and quantity in our RFQ form for an exact FOB or CIF quote.`;
        actions = [
          { label: 'Submit Technical RFQ', action: 'rfq' },
          { label: 'WhatsApp Trade Desk', action: 'whatsapp' }
        ];
      } else {
        botResponse = `Thank you for contacting Rich-Mount Metallic & Allied Exporters. We supply Iron Ore, High-Purity Quartz, Manganese Ore, Mill Scale, Limestone, Gypsum, Biomass Fuel, and Metal Scrap under strict quality control. How may our export desk assist your procurement today?`;
        actions = [
          { label: 'Request Technical Offer', action: 'rfq' },
          { label: 'Direct WhatsApp Connect', action: 'whatsapp' }
        ];
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botResponse,
        timestamp: 'Just now',
        quickActions: actions
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  const handleActionClick = (action: string) => {
    if (action === 'whatsapp') {
      window.open(
        `https://wa.me/918105233700?text=${encodeURIComponent('Hello Rich-Mount Export Desk, I am chatting via your website regarding mineral procurement.')}`,
        '_blank'
      );
    } else if (action === 'rfq-iron') {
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

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative group flex items-center gap-3 bg-[#093c23] hover:bg-[#062917] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-lime-400 cursor-pointer"
          aria-label="Open Richexim Chat"
        >
          <div className="relative">
            <MessageSquare className="w-6 h-6 text-lime-400" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full" />
          </div>

          <div className="hidden sm:flex flex-col items-start text-left">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-lime-300 leading-none">
              Richexim Trade Desk
            </span>
            <span className="text-xs font-bold text-white mt-0.5">
              Chat or WhatsApp Live
            </span>
          </div>
        </button>
      )}

      {/* Expanded Chat Box */}
      {isOpen && (
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-[90vw] sm:w-[380px] h-[520px] flex flex-col overflow-hidden animate-fadeIn">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#093c23] to-[#125c38] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-emerald-950 flex items-center justify-center border border-lime-400">
                  <Bot className="w-5 h-5 text-lime-300" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-lime-400 rounded-full border-2 border-[#093c23]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white leading-tight">
                  Rich-Mount Export Advisor
                </h4>
                <p className="text-[11px] text-emerald-200 flex items-center gap-1">
                  <span>Online</span>
                  <span>•</span>
                  <span>Direct WhatsApp Available</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-emerald-200 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick WhatsApp Bar */}
          <a
            href={`https://wa.me/918105233700?text=${encodeURIComponent('Hello Rich-Mount Export Desk, I am inquiring about industrial minerals supply.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 px-4 py-2 flex items-center justify-between text-xs font-bold transition-colors"
          >
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 fill-slate-950" />
              <span>Continue on WhatsApp (+91 8105233700)</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#f8faf8] text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-[#093c23] text-white rounded-br-none'
                      : 'bg-white text-slate-800 border border-slate-200/90 shadow-2xs rounded-bl-none'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>

                <span className="text-[9px] text-slate-400 mt-1 px-1">
                  {msg.timestamp}
                </span>

                {/* Quick Action Chips */}
                {msg.quickActions && msg.quickActions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[95%]">
                    {msg.quickActions.map((act, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleActionClick(act.action)}
                        className="bg-emerald-50 hover:bg-emerald-100 text-[#093c23] border border-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                      >
                        {act.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 bg-white p-2.5 rounded-2xl border border-slate-200 w-20">
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about mineral grades, SGS, pricing..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-slate-100 border border-slate-200 rounded-full px-4 py-2 text-xs text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:bg-white"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-[#093c23] hover:bg-[#062917] text-white p-2 rounded-full disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 text-lime-400" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
};
