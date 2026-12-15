import React from 'react';

export interface SectionHeaderProps {
  title: string;
  description?: string;
  /** Optional action rendered on the right of the title row. */
  action?: React.ReactNode;
  className?: string;
}

/**
 * Left-aligned section heading: H2 title + one supporting sentence.
 * No pill badge, no decorative icon (§3.2/§3.3).
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  action,
  className = '',
}) => (
  <div className={`max-w-2xl ${className}`}>
    <div className="flex items-start justify-between gap-4">
      <h2 className="text-h2 text-ink tracking-tight">{title}</h2>
      {action}
    </div>
    {description && (
      <p className="mt-3 text-secondary text-muted leading-relaxed">{description}</p>
    )}
  </div>
);
