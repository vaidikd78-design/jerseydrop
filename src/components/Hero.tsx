import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_COPY, STORE_CONFIG } from '../data/catalog';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  const handleExplore = () => {
    const el = document.getElementById('catalog-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative bg-[#09090B] text-[#FAFAFA] border-b border-white/10 overflow-hidden"
    >
      {/* Subtle Background Image + Matte Obsidian Gradient */}
      <div className="absolute inset-0 pointer-events-none">
        {!imgError && (
          <img
            src={STORE_CONFIG.heroImage}
            alt="JERSEYDROP Editorial"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center opacity-25"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,9,11,0.75) 0%, rgba(9,9,11,0.92) 70%, #09090B 100%)',
          }}
        />
      </div>

      {/* Compact Editorial Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] mb-4">
            {HERO_COPY.eyebrow}
          </p>

          <h1 className="font-editorial font-semibold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[0.98] text-[#FAFAFA] mb-5">
            {HERO_COPY.headline}
          </h1>

          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-lg leading-relaxed mb-8">
            {HERO_COPY.subline}
          </p>

          <button
            type="button"
            onClick={handleExplore}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FAFAFA] text-[#09090B] hover:bg-zinc-200 text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
          >
            <span>{HERO_COPY.primaryCta}</span>
            <ArrowDownRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
