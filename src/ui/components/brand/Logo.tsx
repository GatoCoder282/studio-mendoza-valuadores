import { cn } from '@ui/lib/cn';
import { BUSINESS } from '@infrastructure/config/businessConfig';
import { LogoMark } from './LogoMark';

interface LogoProps {
  className?: string;
  /** 'default' for light surfaces, 'onNavy' for dark hero/footer panels. */
  tone?: 'default' | 'onNavy';
  markClassName?: string;
}

export function Logo({ className, tone = 'default', markClassName }: LogoProps) {
  const wordTop = tone === 'onNavy' ? 'text-on-navy' : 'text-fg';
  const wordSub = tone === 'onNavy' ? 'text-on-navy-muted' : 'text-fg-subtle';

  return (
    <span className={cn('flex items-center gap-3', className)}>
      <LogoMark className={cn('text-brand-500', markClassName)} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.05rem] font-extrabold tracking-tight sm:text-lg',
            wordTop,
          )}
        >
          {BUSINESS.name.replace(' Valuadores', '')}
        </span>
        <span className={cn('text-[0.62rem] font-semibold tracking-[0.42em]', wordSub)}>
          VALUADORES
        </span>
      </span>
    </span>
  );
}
