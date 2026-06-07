import { cn } from '@ui/lib/cn';

/**
 * Vectorised re-creation of the flyer's mark: a stacked upward peak / "A".
 * Uses `currentColor` so it themes via text color and scales crisply.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-hidden="true"
      className={cn('h-10 w-10', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 53 L32 11 L55 53" opacity={0.95} />
      <path d="M22 53 L32 34 L42 53" opacity={0.6} />
    </svg>
  );
}
