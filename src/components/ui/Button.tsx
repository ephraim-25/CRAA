import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'link';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Render as an anchor instead of a button. */
  href?: string;
  /** Optional trailing/leading icon — only when it informs. */
  icon?: React.ReactNode;
  iconPosition?: 'start' | 'end';
}

const baseClasses =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-on-accent hover:opacity-90',
  secondary:
    'bg-transparent text-ink border border-line hover:border-muted hover:bg-surface',
  link: 'bg-transparent text-accent underline-offset-4 hover:underline px-0 h-auto',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'h-11 px-5 text-sm',
  sm: 'h-11 px-4 text-sm',
};

/**
 * Base button — 44px touch target, 8px radius, accent-only color.
 * Variants: primary (filled), secondary (outline), link (text).
 */
export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(
  {
    variant = 'primary',
    size = 'md',
    href,
    icon,
    iconPosition = 'end',
    className = '',
    children,
    ...rest
  },
  ref,
) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${
    variant === 'link' ? '' : sizeClasses[size]
  } ${className}`;

  const content = (
    <>
      {icon && iconPosition === 'start' && <span aria-hidden="true">{icon}</span>}
      {children}
      {icon && iconPosition === 'end' && <span aria-hidden="true">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...(rest as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      {...rest}
    >
      {content}
    </button>
  );
});
