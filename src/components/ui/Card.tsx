import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Remove inner padding (default `p-6`). */
  bare?: boolean;
  /** Make the whole card clickable. */
  onClick?: () => void;
}

/**
 * Surface card — 12px radius, hairline `--line` border, no shadow.
 */
export const Card: React.FC<CardProps> = ({
  bare = false,
  className = '',
  children,
  onClick,
  ...rest
}) => {
  const interactive = Boolean(onClick);
  return (
    <div
      onClick={onClick}
      className={`bg-surface border border-line rounded-xl ${
        bare ? '' : 'p-6'
      } ${interactive ? 'cursor-pointer' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
