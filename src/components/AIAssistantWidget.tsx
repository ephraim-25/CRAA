import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { COMMON_FAQ_RESPONSES } from '../data/craaData';
import { CRAA_SITE } from '../data/site';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  quickActions?: { label: string; action: string }[];
}

export const AIAssistantWidget: React.FC<{ onOpenAnalysisModal: () => void }> = ({ onOpenAnalysisModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Bonjour ! Je suis l'Assistant Technique du CRAA (Centre de Recherche en Agro-Alimentaire de Lubumbashi). Comment puis-je vous orienter aujourd'hui ?",
      timestamp: 'À l’instant',
      quickActions: [
        { label: '🧪 Tarifs & Packs d’analyses', action: 'tarifs' },
        { label: '📦 Déposer un échantillon', action: 'depot' },
        { label: '⏱️ Délais d’analyse', action: 'delais' },
        { label: '🎓 Recherche & Partenariats', action: 'stages' },
      ],
    },
  ]);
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

  const handleSendMessage = (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate smart CRAA expert response
    setTimeout(() => {
      const lower = userText.toLowerCase();
      let responseText = `Pour toute question technique spécifique, vous pouvez joindre directement le secrétariat technique du CRAA à ${CRAA_SITE.email} ou au ${CRAA_SITE.phoneDisplay}.`;

      for (const faq of COMMON_FAQ_RESPONSES) {
        if (faq.keywords.some((kw) => lower.includes(kw))) {
          responseText = faq.answer;
          break;
        }
      }

      if (lower.includes('demande') || lower.includes('devis') || lower.includes('analys')) {
        responseText += " Vous pouvez également initier une demande formelle via notre bouton 'Demander une Analyse'.";
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  const handleQuickAction = (actionKey: string) => {
    if (actionKey === 'tarifs') {
      handleSendMessage("Quels sont les tarifs et packs d'analyses au CRAA ?");
    } else if (actionKey === 'depot') {
      handleSendMessage("Comment soumettre un échantillon de farine ou d'eau pour analyse ?");
    } else if (actionKey === 'delais') {
      handleSendMessage("Quels sont les délais d'obtention des résultats du laboratoire ?");
    } else if (actionKey === 'stages') {
      handleSendMessage("Comment postuler pour un stage académique ou de recherche au CRAA ?");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Lightened & Professional Floating Widget Button */}
      {!isOpen && (
        <button
          id="open-ai-assistant"
          onClick={() => setIsOpen(true)}
          className="bg-white hover:bg-emerald-50 text-emerald-950 px-4 py-2.5 rounded-full shadow-xl border border-emerald-200 transition-all duration-200 flex items-center gap-2.5 group cursor-pointer hover:shadow-2xl hover:-translate-y-0.5"
          aria-label="Ouvrir l'assistant CRAA"
        >
          <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-emerald-100/80 text-emerald-900">
            <MessageCircle className="w-4 h-4 text-emerald-900 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-amber-500 rounded-full" />
          </div>
          <span className="text-xs font-bold text-emerald-900 tracking-tight">
            Besoin d'aide ?
          </span>
        </button>
      )}

      {/* Chat Box Dialog */}
      {isOpen && (
        <div
          id="ai-assistant-modal"
          className="w-[92vw] sm:w-96 max-w-sm h-[520px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          {/* Header */}
          <div className="bg-emerald-950 p-4 text-white flex items-center justify-between border-b border-emerald-900">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-emerald-900 text-amber-400 flex items-center justify-center border border-emerald-800">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white flex items-center space-x-1.5 tracking-tight">
                  <span>Assistant CRAA RDC</span>
                  <Sparkles className="w-3 h-3 text-amber-400" />
                </h4>
                <p className="text-[11px] text-emerald-300/80">
                  Orientation Scientifique & Analyses
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-emerald-900 transition-colors"
              aria-label="Fermer la fenêtre d'assistance"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Message Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs sm:text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-emerald-800 text-white rounded-br-none'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  <span
                    className={`block text-[10px] mt-1 ${
                      msg.sender === 'user' ? 'text-emerald-200 text-right' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>

                  {/* Quick Action suggestions if provided */}
                  {msg.quickActions && (
                    <div className="mt-2 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {msg.quickActions.map((qa, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuickAction(qa.action)}
                          className="px-2 py-1 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200 transition-colors text-left"
                        >
                          {qa.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none p-3 text-xs text-slate-500 flex items-center space-x-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.4s]" />
                  <span className="text-[11px] ml-1">L'assistant prépare la réponse...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Direct CTA */}
          <div className="px-3 py-2 bg-amber-50/80 border-t border-amber-200/80 flex items-center justify-between text-[11px]">
            <span className="text-amber-900 font-medium truncate">
              Besoin d'un devis immédiat ?
            </span>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenAnalysisModal();
              }}
              className="text-emerald-900 font-bold hover:underline ml-2"
            >
              Formulaire direct →
            </button>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Posez votre question (ex: prix analyse maïs)..."
              className="flex-1 text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white disabled:opacity-50 transition-colors"
              aria-label="Envoyer le message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
