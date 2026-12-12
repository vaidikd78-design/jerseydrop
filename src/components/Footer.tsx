import { MessageCircle, Instagram, MapPin } from 'lucide-react';
import { STORE_CONFIG } from '../data/catalog';

interface FooterProps {
  onOpenSizeGuide: () => void;
}

export function Footer({ onOpenSizeGuide }: FooterProps) {
  return (
    <footer className="bg-[#09090B] text-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Column 1: Brand Statement */}
        <div className="space-y-4">
          <div className="text-xl font-semibold tracking-[-0.03em] uppercase">
            {STORE_CONFIG.brandName}
          </div>
          <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
            Editorial football streetwear &amp; matchday archive curated for
            pitch sessions and city concrete.
          </p>
        </div>

        {/* Column 2: Direct Order Desks */}
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] mb-4">
            DIRECT ORDER DESKS
          </h3>
          <div className="space-y-3 font-mono text-xs">
            {STORE_CONFIG.whatsappDesks.map((desk, idx) => (
              <a
                key={desk.id}
                href={`https://wa.me/${desk.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#FAFAFA] hover:text-emerald-400 transition-colors"
              >
                <MessageCircle
                  className={`w-4 h-4 shrink-0 ${
                    idx === 0 ? 'text-emerald-400' : 'text-[#A1A1AA]'
                  }`}
                />
                <span>
                  {desk.name}: {desk.display}
                </span>
              </a>
            ))}

            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span>@{STORE_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Column 3: Delivery Info */}
        <div className="space-y-4">
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            DELIVERY &amp; SIZING
          </h3>
          <div className="flex items-start gap-2.5 text-sm text-[#A1A1AA] leading-relaxed">
            <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              Faridabad &amp; Delhi NCR express dispatch. Pan-India tracked
              shipping via WhatsApp order desk.
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="text-xs uppercase tracking-widest text-[#FAFAFA] hover:text-emerald-400 underline underline-offset-4 transition-colors cursor-pointer"
          >
            View Size Guide
          </button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-[#A1A1AA]">
          <span>© {new Date().getFullYear()} JERSEYDROP</span>
          <span>FARIDABAD &amp; DELHI NCR</span>
        </div>
      </div>
    </footer>
  );
}
