import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { Link } from 'react-router';

type Variant = 'primary' | 'secondary' | 'ghost' | 'accent';

// Hover lifts the button by a pixel and a press settles it back; both are dropped under reduced motion.
const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-none border px-6 py-3 text-sm font-medium tracking-wide transition-[background-color,border-color,color,transform] duration-200 ease-out hover:-translate-y-px active:translate-y-0 active:duration-75 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 motion-reduce:transform-none';
const variants: Record<Variant, string> = {
  primary: 'border-primary bg-primary text-surface hover:bg-primary-deep',
  secondary: 'border-primary bg-transparent text-primary hover:bg-primary hover:text-surface',
  ghost: 'border-transparent bg-transparent text-primary hover:bg-line/60',
  // For dark primary surfaces, where the primary button would disappear.
  accent: 'border-accent bg-accent text-primary hover:border-accent-soft hover:bg-accent-soft',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

export function Button({
  variant = 'primary',
  loading,
  children,
  className = '',
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {loading && (
        <span
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}

export function ButtonLink({
  to,
  variant = 'primary',
  children,
  className = '',
}: {
  to: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
