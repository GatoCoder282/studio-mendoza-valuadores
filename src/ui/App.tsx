import { ThemeProvider } from '@ui/theme/ThemeProvider';
import { Navbar } from '@ui/components/layout/Navbar';
import { Footer } from '@ui/components/layout/Footer';
import { FloatingWhatsApp } from '@ui/components/layout/FloatingWhatsApp';
import { Hero } from '@ui/components/sections/Hero';
import { Services } from '@ui/components/sections/Services';
import { PropertyTypes } from '@ui/components/sections/PropertyTypes';
import { AdvisorBanner } from '@ui/components/sections/AdvisorBanner';
import { QuoteCalculator } from '@ui/components/sections/QuoteCalculator';
import { TrustValues } from '@ui/components/sections/TrustValues';
import { Process } from '@ui/components/sections/Process';
import { Faq } from '@ui/components/sections/Faq';
import { FinalCta } from '@ui/components/sections/FinalCta';

export function App() {
  return (
    <ThemeProvider>
      {/* Skip link for keyboard / screen-reader users */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-fg"
      >
        Saltar al contenido
      </a>

      <Navbar />

      <main id="contenido">
        <Hero />
        <Services />
        <PropertyTypes />
        <AdvisorBanner />
        <QuoteCalculator />
        <TrustValues />
        <Process />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </ThemeProvider>
  );
}
