import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '@ui/components/brand/Logo';
import { WhatsAppIcon } from '@ui/components/brand/WhatsAppIcon';
import { Button } from '@ui/components/primitives/Button';
import { ThemeToggle } from '@ui/components/primitives/ThemeToggle';
import { useMessaging } from '@ui/hooks/useMessaging';
import { NAV_LINKS } from '@ui/content/site';
import { cn } from '@ui/lib/cn';

export function Navbar() {
  const { contact } = useMessaging();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu when resizing up to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const media = window.matchMedia('(min-width: 768px)');
    const onChange = () => media.matches && setMenuOpen(false);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || menuOpen
          ? 'border-b border-border-ui bg-bg/80 backdrop-blur-lg'
          : 'border-b border-transparent',
      )}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-20 lg:px-8"
      >
        <a
          href="#inicio"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring)]"
          aria-label="Studio Mendoza Valuadores — inicio"
        >
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            type="button"
            size="sm"
            variant="whatsapp"
            className="hidden sm:inline-flex"
            onClick={() => contact('general')}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Cotizar ahora
          </Button>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-ui bg-surface/70 text-fg backdrop-blur md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-border-ui bg-bg/95 backdrop-blur-lg md:hidden"
      >
        <ul className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <Button
              type="button"
              variant="whatsapp"
              fullWidth
              onClick={() => {
                setMenuOpen(false);
                contact('general');
              }}
            >
              <WhatsAppIcon className="h-5 w-5" />
              Cotizar por WhatsApp
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
