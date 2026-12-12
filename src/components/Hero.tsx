import { ArrowDownRight } from 'lucide-react';
import {
  HERO_COPY,
  PRODUCTS,
  formatINR,
  type Product,
} from '../data/catalog';

interface HeroProps {
  onSelectProduct: (product: Product) => void;
}

const FEATURED_HERO_IDS = [
  'barcelona-2526-home-ls-player',
  'uruguay-2026-away-ls-player',
  'man-utd-2008-ronaldo-ls-retro',
];

export function Hero({ onSelectProduct }: HeroProps) {
  const featuredKits = FEATURED_HERO_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const handleExplore = () => {
    const el = document.getElementById('catalog-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative bg-[#070D19] text-[#F8FAFC] border-b border-white/10 overflow-hidden"
    >
      {/* Ambient Cyan / Midnight Radial Lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 60% at 75% 40%, rgba(0, 229, 255, 0.14) 0%, rgba(14, 23, 42, 0.5) 48%, rgba(7, 13, 25, 0) 100%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left: Editorial Copy + Electric Cyan CTA */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-[#00E5FF]" />
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00E5FF]">
              {HERO_COPY.eyebrow}
            </p>
          </div>

          <h1 className="font-editorial font-bold text-4xl sm:text-6xl lg:text-[64px] tracking-[-0.03em] leading-[0.96] text-[#F8FAFC] mb-5">
            {HERO_COPY.headline}
          </h1>

          <p className="text-sm sm:text-base text-slate-300/90 max-w-lg leading-relaxed mb-8">
            {HERO_COPY.subline}
          </p>

          <button
            type="button"
            onClick={handleExplore}
            className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#00E5FF] text-[#070D19] hover:bg-[#47ECFF] text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
          >
            <span>{HERO_COPY.primaryCta}</span>
            <ArrowDownRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Right: 3 Featured Jerseys Studio Showcase */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-3 gap-3 sm:gap-4 items-center">
            {featuredKits.map((kit, idx) => {
              const tiltClass =
                idx === 0
                  ? 'lg:-rotate-3 lg:translate-y-2'
                  : idx === 1
                    ? 'lg:rotate-0 lg:-translate-y-2 z-10 border-[#00E5FF]/40'
                    : 'lg:rotate-3 lg:translate-y-2';

              return (
                <button
                  key={kit.id}
                  type="button"
                  onClick={() => onSelectProduct(kit)}
                  className={`group text-left bg-[#0E172A] border border-white/15 hover:border-[#00E5FF] p-2 sm:p-2.5 transition-all duration-300 cursor-pointer ${tiltClass}`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-slate-800/60 to-slate-900/90 mb-2">
                    <img
                      src={kit.images[0]}
                      alt={kit.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-0.5">
                    <p className="text-[10px] sm:text-xs font-semibold text-[#F8FAFC] truncate">
                      {kit.title}
                    </p>
                    <p className="font-mono text-[10px] sm:text-xs font-bold text-[#00E5FF] mt-0.5">
                      {formatINR(kit.price)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
