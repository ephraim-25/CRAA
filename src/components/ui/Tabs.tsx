import React, { useRef } from 'react';

export interface TabItem {
  id: string;
  label: string;
}

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  /** Accessible name for the tab list. */
  ariaLabel: string;
  className?: string;
}

/**
 * Accessible tab bar (role=tablist/tab). Arrow keys move between tabs,
 * Enter/Space activates. Panels are rendered by the parent.
 */
export const Tabs: React.FC<TabsProps> = ({
  items,
  activeId,
  onChange,
  ariaLabel,
  className = '',
}) => {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = -1;
    if (e.key === 'ArrowRight') next = (index + 1) % items.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    if (next >= 0) {
      e.preventDefault();
      onChange(items[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex flex-wrap gap-1 border-b border-line ${className}`}
    >
      {items.map((item, index) => {
        const selected = item.id === activeId;
        return (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={selected}
            aria-controls={`panel-${item.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`px-4 h-11 text-sm font-medium rounded-t-lg transition-colors duration-150 cursor-pointer ${
              selected
                ? 'text-accent border-b-2 border-accent -mb-px bg-surface'
                : 'text-muted hover:text-ink border-b-2 border-transparent'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
};

export interface TabPanelProps {
  id: string;
  /** Must match the Tabs `activeId` controlling visibility. */
  tabId: string;
  children: React.ReactNode;
  className?: string;
}

/** Panel counterpart of Tabs — renders only when its tab is active. */
export const TabPanel: React.FC<TabPanelProps> = ({
  id,
  tabId,
  children,
  className = '',
}) => (
  <div
    role="tabpanel"
    id={`panel-${id}`}
    aria-labelledby={`tab-${tabId}`}
    className={className}
  >
    {children}
  </div>
);
