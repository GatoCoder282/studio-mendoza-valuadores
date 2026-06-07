import type { ReactNode } from 'react';
import { cn } from '@ui/lib/cn';
import { useScrollReveal } from '@ui/hooks/useScrollReveal';
import { Container } from './Container';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Removes the default vertical rhythm when a section needs custom spacing. */
  bare?: boolean;
  /** Constrains content to the standard container (default true). */
  contained?: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

export function Section({
  id,
  children,
  className,
  bare = false,
  contained = true,
  ...aria
}: SectionProps) {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id={id}
      ref={ref}
      className={cn('reveal scroll-mt-24', !bare && 'py-20 sm:py-24', className)}
      {...aria}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
