import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  AlertCircle,
  Info,
  AlertTriangle,
  Download,
  X,
  FileCheck,
  Sparkles,
} from 'lucide-react';

export type ToastType = 'success' | 'info' | 'warning' | 'error' | 'download';

export interface ToastOptions {
  id?: string;
  title: string;
  message?: string;
  type?: ToastType;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastItem extends ToastOptions {
  id: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => string;
  dismissToast: (id: string) => void;
  toast: {
    success: (title: string, message?: string, options?: Partial<ToastOptions>) => string;
    info: (title: string, message?: string, options?: Partial<ToastOptions>) => string;
    warning: (title: string, message?: string, options?: Partial<ToastOptions>) => string;
    error: (title: string, message?: string, options?: Partial<ToastOptions>) => string;
    download: (title: string, message?: string, options?: Partial<ToastOptions>) => string;
  };
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (options: ToastOptions): string => {
      const id = options.id || `toast-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      const type: ToastType = options.type || 'info';
      const duration = options.duration !== undefined ? options.duration : 4500;

      const newToast: ToastItem = {
        ...options,
        id,
        type,
      };

      setToasts((prev) => [...prev.filter((t) => t.id !== id), newToast]);

      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, duration);
      }

      return id;
    },
    [dismissToast]
  );

  const toast = {
    success: (title: string, message?: string, options?: Partial<ToastOptions>) =>
      showToast({ ...options, title, message, type: 'success' }),
    info: (title: string, message?: string, options?: Partial<ToastOptions>) =>
      showToast({ ...options, title, message, type: 'info' }),
    warning: (title: string, message?: string, options?: Partial<ToastOptions>) =>
      showToast({ ...options, title, message, type: 'warning' }),
    error: (title: string, message?: string, options?: Partial<ToastOptions>) =>
      showToast({ ...options, title, message, type: 'error' }),
    download: (title: string, message?: string, options?: Partial<ToastOptions>) =>
      showToast({ ...options, title, message, type: 'download', duration: 5000 }),
  };

  const getIcon = (type: ToastType) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />;
      case 'download':
        return <Download className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 animate-bounce" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />;
    }
  };

  const getCardStyle = (type: ToastType) => {
    switch (type) {
      case 'success':
        return 'border-emerald-200 dark:border-emerald-800 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 shadow-emerald-500/10';
      case 'download':
        return 'border-amber-300 dark:border-amber-700 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 shadow-amber-500/10';
      case 'warning':
        return 'border-amber-300 dark:border-amber-800 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 shadow-amber-500/10';
      case 'error':
        return 'border-red-200 dark:border-red-800 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 shadow-red-500/10';
      case 'info':
      default:
        return 'border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 shadow-slate-500/10';
    }
  };

  const getAccentBar = (type: ToastType) => {
    switch (type) {
      case 'success':
        return 'bg-emerald-600 dark:bg-emerald-500';
      case 'download':
        return 'bg-amber-500 dark:bg-amber-400';
      case 'warning':
        return 'bg-amber-500';
      case 'error':
        return 'bg-red-600';
      case 'info':
      default:
        return 'bg-sky-600';
    }
  };

  return (
    <ToastContext.Provider value={{ showToast, dismissToast, toast }}>
      {children}

      {/* Floating Toast Portal Container */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed top-20 right-4 sm:right-6 z-[100] flex flex-col gap-2.5 max-w-sm sm:max-w-md w-full pointer-events-none print:hidden"
      >
        <AnimatePresence>
          {toasts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
              className={`pointer-events-auto relative rounded-xl border p-4 shadow-xl backdrop-blur-md overflow-hidden flex items-start gap-3.5 transition-all ${getCardStyle(
                item.type
              )}`}
            >
              {/* Left Color Indicator Bar */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 ${getAccentBar(item.type)}`}
              />

              {/* Status Icon */}
              <div className="mt-0.5">{getIcon(item.type)}</div>

              {/* Toast Content */}
              <div className="flex-1 pr-2 space-y-1">
                <h4 className="text-sm font-bold leading-tight text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                {item.message && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.message}
                  </p>
                )}
                {item.action && (
                  <button
                    onClick={() => {
                      item.action?.onClick();
                      dismissToast(item.id);
                    }}
                    className="mt-2 text-xs font-bold text-emerald-700 dark:text-amber-400 hover:underline cursor-pointer"
                  >
                    {item.action.label}
                  </button>
                )}
              </div>

              {/* Close Button */}
              <button
                onClick={() => dismissToast(item.id)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Fermer la notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
