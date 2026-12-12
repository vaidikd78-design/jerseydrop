import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_COPY, STORE_CONFIG, type FilterTab } from '../data/catalog';

interface HeroProps {
  onNavigateCategory: (tab: FilterTab) => void;
}

export function Hero({ onNavigateCategory }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  const handleCta = (tab: FilterTab) => {
    onNavigateCategory(tab);
    const el = document.getElementById('authentic-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative bg-[#0B0B0C] text-[#F8F8F6] border-b border-[#0B0B0C] overflow-hidden"
    >
      {/* Background Image with Crisp Fallback Gradient */}
      <div className="absolute inset-0 pointer-events-none">
        {!imgError && (
          <img
            src={STORE_CONFIG.heroImage}
            alt="JERSEYDROP Editorial Campaign"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center opacity-50"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(11,11,12,0.92) 0%, rgba(20,20,24,0.72) 50%, rgba(11,11,12,0.94) 100%)',
          }}
        />
        {/* Subtle Architectural Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #F8F8F6 1px, transparent 1px), linear-gradient(to bottom, #F8F8F6 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 border border-[#F8F8F6]/25 bg-[#0B0B0C]/70 px-3 py-1.5 mb-6">
            <span className="w-2 h-2 bg-[#C8FF00]" />
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#F8F8F6]">
              {HERO_COPY.eyebrow}
            </span>
          </div>

          <h1 className="font-display-tight font-extrabold text-6xl sm:text-8xl lg:text-[112px] text-[#F8F8F6] mb-6">
            {HERO_COPY.headline}
          </h1>

          <p className="text-sm sm:text-base text-[#F8F8F6]/75 max-w-xl leading-relaxed mb-8 sm:mb-10">
            {HERO_COPY.subline}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => handleCta('all')}
              className="h-12 px-7 bg-[#C8FF00] text-[#0B0B0C] hover:bg-[#d8ff4d] font-display font-bold text-lg tracking-[0.06em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {HERO_COPY.primaryCta}
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              type="button"
              onClick={() => handleCta('retros')}
              className="h-12 px-7 border border-[#F8F8F6]/60 text-[#F8F8F6] hover:bg-[#F8F8F6] hover:text-[#0B0B0C] font-display font-bold text-lg tracking-[0.06em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {HERO_COPY.secondaryCta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
