import type { ReactNode } from 'react';
import { cn } from '@ui/lib/cn';

export function Badge({
  children,
  className,
  icon,
}: {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border-ui',
        'bg-surface-2/70 px-3.5 py-1.5 text-xs font-semibold tracking-wide',
        'text-accent uppercase',
        className,
      )}
    >
      {icon ? <span className="text-brand-500" aria-hidden="true">{icon}</span> : null}
      {children}
    </span>
  );
}
