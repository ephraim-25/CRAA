import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Accessible dialog title (also used for aria-labelledby). */
  title: string;
  children: React.ReactNode;
  /** Max width utility, e.g. 'max-w-3xl'. Defaults to 'max-w-3xl'. */
  maxWidth?: string;
  /** Hide the built-in header/close button when the modal renders its own. */
  hideHeader?: boolean;
  className?: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible modal shell — role="dialog" + aria-modal, Escape to close,
 * focus trapped inside while open, focus restored on close, background
 * scroll locked. Shadow is allowed on modals per §3.3.
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'max-w-3xl',
  hideHeader = false,
  className = '',
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<Element | null>(null);

  // Scroll lock + focus restore
  useEffect(() => {
    if (!isOpen) return;
    restoreFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      (restoreFocusRef.current as HTMLElement | null)?.focus?.();
    };
  }, [isOpen]);

  // Escape to close + initial focus
  useEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    const firstFocusable = panel?.querySelector<HTMLElement>(FOCUSABLE);
    firstFocusable?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const focusables = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={hideHeader ? title : undefined}
        aria-labelledby={hideHeader ? undefined : 'modal-title'}
        className={`bg-surface border border-line rounded-xl shadow-2xl w-full ${maxWidth} max-h-[92vh] flex flex-col overflow-hidden ${className}`}
      >
        {!hideHeader && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-line">
            <h2 id="modal-title" className="text-h3 text-ink">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="p-2 -mr-2 rounded-lg text-muted hover:text-ink hover:bg-bg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
};
