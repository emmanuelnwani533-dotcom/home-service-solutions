import { Phone } from 'lucide-react';

export default function StickyCallButton() {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 z-50 md:hidden bg-white/90 backdrop-blur-sm border-t shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      <a
        href="tel:+17138069576"
        className="flex items-center justify-center w-full bg-[var(--color-brand-orange)] hover:bg-[var(--color-brand-orange-hover)] text-white py-4 rounded-lg font-bold text-lg shadow-lg active:scale-95 transition-transform"
      >
        <Phone className="mr-2" size={24} />
        Call Now: +1 713-806-9576
      </a>
    </div>
  );
}
