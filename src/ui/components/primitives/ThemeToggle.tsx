import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@ui/hooks/useTheme';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
      title={isDark ? 'Modo claro' : 'Modo oscuro'}
      className={
        'inline-flex h-11 w-11 items-center justify-center rounded-full ' +
        'border border-border-ui bg-surface/70 text-fg-muted backdrop-blur ' +
        'transition-colors duration-200 hover:text-accent hover:border-brand-400 ' +
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] ' +
        'cursor-pointer ' +
        (className ?? '')
      }
    >
      <Sun className={'h-5 w-5 ' + (isDark ? 'hidden' : 'block')} aria-hidden="true" />
      <Moon className={'h-5 w-5 ' + (isDark ? 'block' : 'hidden')} aria-hidden="true" />
    </button>
  );
}
