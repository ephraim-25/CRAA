import React, { useId } from 'react';

export interface FieldProps {
  label: string;
  /** Mark the label as required (visual asterisk + aria-required). */
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: (props: {
    id: string;
    'aria-invalid'?: boolean;
    'aria-describedby'?: string;
  }) => React.ReactNode;
}

const inputBase =
  'w-full h-11 px-3.5 text-sm rounded-lg border bg-surface text-ink placeholder:text-muted transition-colors duration-150 focus:outline-none';

export const fieldInputClass = (state?: { error?: boolean; valid?: boolean }) =>
  `${inputBase} ${
    state?.error
      ? 'border-red-500 focus:border-red-600'
      : state?.valid
        ? 'border-emerald-600 focus:border-emerald-600'
        : 'border-line focus:border-accent'
  }`;

/**
 * Labelled form field wrapper — wires id, aria-invalid and
 * aria-describedby so errors are announced. Apply `fieldInputClass`
 * to the inner input/select/textarea for consistent styling.
 */
export const Field: React.FC<FieldProps> = ({
  label,
  required = false,
  error,
  hint,
  className = '',
  children,
}) => {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-ink mb-1.5"
      >
        {label}
        {required && <span className="text-red-600 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children({
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
      })}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-caption text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-caption text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};
