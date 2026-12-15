import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { COMMON_FAQ_RESPONSES } from '../data/craaData';
import { CRAA_SITE } from '../data/site';
import { useLanguage } from '../context/LanguageContext';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  quickActions?: { label: string; action: string }[];
}

/**
 * "Questions fréquentes" widget — keyword-based FAQ assistant.
 * 48px round trigger, token colors so it follows light/dark (§4).
 */
export const AIAssistantWidget: React.FC<{ onOpenAnalysisModal: () => void }> = ({ onOpenAnalysisModal }) => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Bonjour ! Je suis l'assistant du CRAA. Posez une question sur nos analyses, nos délais ou le dépôt d'échantillons.",
      timestamp: 'À l’instant',
      quickActions: [
        { label: 'Tarifs & packs d’analyses', action: 'tarifs' },
        { label: 'Déposer un échantillon', action: 'depot' },
        { label: 'Délais d’analyse', action: 'delais' },
        { label: 'Recherche & partenariats', action: 'stages' },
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

    // Keyword-based FAQ answers (no AI backend)
    setTimeout(() => {
      const lower = userText.toLowerCase();
      let responseText = `Pour toute question technique spécifique, contactez le secrétariat du CRAA à ${CRAA_SITE.email} ou au ${CRAA_SITE.phoneDisplay}.`;

      for (const faq of COMMON_FAQ_RESPONSES) {
        if (faq.keywords.some((kw) => lower.includes(kw))) {
          responseText = faq.answer;
          break;
        }
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  const handleQuickAction = (actionKey: string) => {
    const prompts: Record<string, string> = {
      tarifs: "Quels sont les tarifs et packs d'analyses au CRAA ?",
      depot: "Comment soumettre un échantillon de farine ou d'eau pour analyse ?",
      delais: "Quels sont les délais d'obtention des résultats du laboratoire ?",
      stages: "Comment postuler pour un stage académique ou de recherche au CRAA ?",
    };
    if (prompts[actionKey]) handleSendMessage(prompts[actionKey]);
  };

  const title = language === 'en' ? 'Frequently asked questions' : 'Questions fréquentes';

  return (
    <div id="ai-assistant-widget" className="fixed bottom-5 right-5 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-12 h-12 rounded-full bg-accent text-on-accent shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity duration-150 cursor-pointer"
          aria-label={title}
          title={title}
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-label={title}
          className="w-[92vw] sm:w-96 max-w-sm h-[520px] bg-surface rounded-xl shadow-2xl border border-line flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-ink text-bg px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-bg/10 flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-bg">{title}</h4>
                <p className="text-caption text-bg/70">
                  {language === 'en' ? 'CRAA help' : 'Aide CRAA'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-bg/70 hover:text-bg hover:bg-bg/10 transition-colors cursor-pointer"
              aria-label={language === 'en' ? 'Close' : 'Fermer'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Message stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-bg text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl p-3 ${
                    msg.sender === 'user'
                      ? 'bg-accent text-on-accent'
                      : 'bg-surface text-ink border border-line'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  <span
                    className={`block text-caption mt-1 ${
                      msg.sender === 'user' ? 'text-on-accent/70 text-right' : 'text-muted'
                    }`}
                  >
                    {msg.timestamp}
                  </span>

                  {msg.quickActions && (
                    <div className="mt-2 pt-2 border-t border-line flex flex-wrap gap-1.5">
                      {msg.quickActions.map((qa) => (
                        <button
                          key={qa.action}
                          onClick={() => handleQuickAction(qa.action)}
                          className="px-2 py-1 rounded-md text-caption font-medium bg-bg text-ink border border-line hover:border-muted transition-colors text-left cursor-pointer"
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
                <div className="bg-surface border border-line rounded-xl p-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Direct CTA */}
          <div className="px-3 py-2 bg-surface border-t border-line flex items-center justify-between text-caption">
            <span className="text-muted truncate">
              {language === 'en' ? 'Need a quote?' : 'Besoin d’un devis ?'}
            </span>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenAnalysisModal();
              }}
              className="text-accent font-semibold hover:underline ml-2 cursor-pointer"
            >
              {language === 'en' ? 'Request form →' : 'Formulaire →'}
            </button>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="p-3 bg-surface border-t border-line flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={language === 'en' ? 'Ask about our analyses…' : 'Posez votre question…'}
              className="flex-1 h-11 px-3 text-sm rounded-lg border border-line bg-bg text-ink placeholder:text-muted focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="flex items-center justify-center w-11 h-11 rounded-lg bg-accent text-on-accent disabled:opacity-50 transition-opacity cursor-pointer"
              aria-label={language === 'en' ? 'Send' : 'Envoyer'}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
