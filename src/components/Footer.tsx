import { MessageCircle, Instagram, MapPin } from 'lucide-react';
import { STORE_CONFIG } from '../data/catalog';

interface FooterProps {
  onOpenSizeGuide: () => void;
}

export function Footer({ onOpenSizeGuide }: FooterProps) {
  return (
    <footer className="bg-[#070D19] text-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Column 1: Brand Statement */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 text-xl font-bold tracking-[-0.03em] uppercase">
            <span className="w-2 h-2 bg-[#00E5FF]" />
            <span>{STORE_CONFIG.brandName}</span>
          </div>
          <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
            Stadium editorial football streetwear &amp; matchday archive curated
            for pitch sessions and city concrete.
          </p>
        </div>

        {/* Column 2: Direct Order Desks */}
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00E5FF] mb-4">
            DIRECT ORDER DESKS
          </h3>
          <div className="space-y-3 font-mono text-xs">
            {STORE_CONFIG.whatsappDesks.map((desk, idx) => (
              <a
                key={desk.id}
                href={`https://wa.me/${desk.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#F8FAFC] hover:text-[#00E5FF] transition-colors"
              >
                <MessageCircle
                  className={`w-4 h-4 shrink-0 ${
                    idx === 0 ? 'text-[#00E5FF]' : 'text-slate-400'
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
              className="flex items-center gap-2.5 text-slate-300 hover:text-[#00E5FF] transition-colors"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span>@{STORE_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Column 3: Delivery Info */}
        <div className="space-y-4">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00E5FF]">
            DELIVERY &amp; SIZING
          </h3>
          <div className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
            <MapPin className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
            <span>
              Faridabad &amp; Delhi NCR express dispatch. Pan-India tracked
              shipping via WhatsApp order desk.
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="text-xs font-semibold uppercase tracking-widest text-[#F8FAFC] hover:text-[#00E5FF] underline underline-offset-4 transition-colors cursor-pointer"
          >
            View Size Guide
          </button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
          <span>© {new Date().getFullYear()} JERSEYDROP</span>
          <span>FARIDABAD &amp; DELHI NCR</span>
        </div>
      </div>
    </footer>
  );
}
