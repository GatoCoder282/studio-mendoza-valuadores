import { MapPin, Phone, Mail } from 'lucide-react';
import { Logo } from '@ui/components/brand/Logo';
import { WhatsAppIcon } from '@ui/components/brand/WhatsAppIcon';
import { useMessaging } from '@ui/hooks/useMessaging';
import { BUSINESS } from '@infrastructure/config/businessConfig';
import { NAV_LINKS } from '@ui/content/site';

export function Footer() {
  const { contactLink } = useMessaging();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-ui bg-surface-2/50">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-pretty leading-relaxed text-fg-muted">
              Avalúos comerciales con respaldo técnico para locales, oficinas, bodegas y
              terrenos. <span className="font-medium text-fg">{BUSINESS.tagline}</span>
            </p>
            <a
              href={contactLink('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-wa-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Cotizar por WhatsApp
            </a>
          </div>

          {/* Navigation */}
          <nav aria-label="Pie de página">
            <h2 className="text-sm font-bold uppercase tracking-wide text-fg">Navegación</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-fg-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-fg">Contacto</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-fg-muted">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`tel:+${BUSINESS.whatsappNumber}`}
                  className="transition-colors hover:text-accent"
                >
                  {BUSINESS.localPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{BUSINESS.contactName}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>Bolivia · Atención a domicilio</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border-ui pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-fg-subtle">
            © {year} {BUSINESS.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs font-medium text-fg-muted">
            {BUSINESS.name}, tu mejor respaldo.
          </p>
        </div>
      </div>
    </footer>
  );
}
