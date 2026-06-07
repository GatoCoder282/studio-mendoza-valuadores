import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@ui/components/brand/WhatsAppIcon';
import { useMessaging } from '@ui/hooks/useMessaging';

/** Persistent WhatsApp action — appears after the visitor scrolls past the hero. */
export function FloatingWhatsApp() {
  const { contact } = useMessaging();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => contact('general')}
      aria-label="Cotizar por WhatsApp"
      className={
        'fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full ' +
        'bg-wa text-white shadow-[var(--shadow-lift)] ring-1 ring-black/5 ' +
        'transition-all duration-300 hover:bg-wa-strong hover:scale-105 active:scale-95 ' +
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa ' +
        (visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0')
      }
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-wa motion-safe:animate-ping motion-safe:[animation-duration:2.5s] opacity-30"
      />
      <WhatsAppIcon className="relative h-7 w-7" />
    </button>
  );
}
