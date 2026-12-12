import { MessageCircle, Instagram, MapPin } from 'lucide-react';
import { STORE_CONFIG, type FilterTab } from '../data/catalog';

interface FooterProps {
  onSelectTab: (tab: FilterTab) => void;
  onOpenSizeGuide: () => void;
}

export function Footer({ onSelectTab, onOpenSizeGuide }: FooterProps) {
  const jumpToCatalog = (tab: FilterTab) => {
    onSelectTab(tab);
    const el = document.getElementById('authentic-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0B0C] text-[#F8F8F6]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2 space-y-4">
          <div className="font-display font-extrabold text-3xl uppercase tracking-tight flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-[#C8FF00]" />
            {STORE_CONFIG.brandName}
          </div>
          <p className="text-sm text-[#F8F8F6]/70 max-w-md leading-relaxed">
            Editorial football streetwear curated for pitch sessions and city
            concrete. Limited drops, authentic silhouettes, zero clutter.
          </p>
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#C8FF00]">
            <MapPin className="w-3.5 h-3.5" />
            <span>{STORE_CONFIG.deliveryNote}</span>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F8F8F6]/50 mb-4">
            CATALOG
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                type="button"
                onClick={() => jumpToCatalog('jerseys')}
                className="hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                Match Jerseys
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToCatalog('retros')}
                className="hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                Archive Retros
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToCatalog('jackets')}
                className="hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                Track Jackets
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToCatalog('boots')}
                className="hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                FG Boots
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                Size Guide
              </button>
            </li>
          </ul>
        </div>

        {/* Direct Channels */}
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F8F8F6]/50 mb-4">
            DIRECT ORDER DESK
          </h3>
          <div className="space-y-3 font-mono text-xs">
            {STORE_CONFIG.whatsappDesks.map((desk) => (
              <a
                key={desk.id}
                href={`https://wa.me/${desk.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#C8FF00] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C8FF00] shrink-0" />
                <span>
                  {desk.name} ({desk.display})
                </span>
              </a>
            ))}

            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-[#C8FF00] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#C8FF00] shrink-0" />
              <span>Instagram — @{STORE_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#F8F8F6]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-[#F8F8F6]/50">
          <span>© {new Date().getFullYear()} JERSEYDROP. ALL RIGHTS RESERVED.</span>
          <span>
            DELHI NCR • AUTHENTIC IN STOCK • JERSEYS ₹800 • JACKETS FROM ₹2,299
          </span>
        </div>
      </div>
    </footer>
  );
}
