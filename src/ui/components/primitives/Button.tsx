import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '@ui/lib/cn';

type Variant = 'primary' | 'whatsapp' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold ' +
  'transition-[transform,background-color,box-shadow,color] duration-200 ease-out ' +
  'select-none cursor-pointer whitespace-nowrap ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-primary-fg shadow-[var(--shadow-soft)] ' +
    'hover:bg-primary-hover hover:shadow-[var(--shadow-lift)] focus-visible:outline-[var(--ring)]',
  whatsapp:
    'bg-wa text-white shadow-[var(--shadow-soft)] ' +
    'hover:bg-wa-strong hover:shadow-[var(--shadow-lift)] focus-visible:outline-wa',
  outline:
    'border border-border-strong bg-surface/60 text-fg backdrop-blur ' +
    'hover:border-brand-400 hover:text-accent focus-visible:outline-[var(--ring)]',
  ghost:
    'text-fg-muted hover:bg-surface-2 hover:text-fg focus-visible:outline-[var(--ring)]',
};

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[0.95rem]',
  lg: 'h-14 px-8 text-base',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  children: ReactNode;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };

export function Button(props: ButtonProps | AnchorProps) {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className,
    children,
    as = 'button',
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className);

  if (as === 'a') {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
