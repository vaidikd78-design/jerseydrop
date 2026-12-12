import { ArrowRight } from 'lucide-react';
import {
  PRICE_INDEX_STRIP,
  formatINR,
  type FilterTab,
  type ProductCategory,
} from '../data/catalog';

interface PriceIndexStripProps {
  activeTab: FilterTab;
  onSelectCategory: (category: ProductCategory) => void;
}

export function PriceIndexStrip({
  activeTab,
  onSelectCategory,
}: PriceIndexStripProps) {
  const handleSelect = (category: ProductCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('authentic-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label="Category Starting Price Index"
      className="border-b border-[#E4E4E0] bg-[#F8F8F6]"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#E4E4E0]">
        {PRICE_INDEX_STRIP.map((item) => {
          const isActive = activeTab === item.category;
          return (
            <button
              key={item.category}
              type="button"
              onClick={() => handleSelect(item.category)}
              className={`group text-left p-4 sm:p-6 transition-colors relative cursor-pointer ${
                isActive ? 'bg-[#0B0B0C] text-[#F8F8F6]' : 'hover:bg-[#EFEFEA]'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 left-0 right-0 h-1 bg-[#C8FF00]" />
              )}
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`font-mono text-[10px] tracking-[0.14em] uppercase ${
                    isActive ? 'text-[#C8FF00]' : 'text-[#0B0B0C]/55'
                  }`}
                >
                  {item.countLabel}
                </span>
                <ArrowRight
                  className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 ${
                    isActive ? 'text-[#C8FF00]' : 'text-[#0B0B0C]/50'
                  }`}
                />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight">
                  {item.label}
                </span>
                <span
                  className={`font-mono text-xs sm:text-sm font-medium ${
                    isActive ? 'text-[#F8F8F6]/90' : 'text-[#0B0B0C]/80'
                  }`}
                >
                  {item.pricePrefix ?? 'Starting'} {formatINR(item.startingPrice)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
