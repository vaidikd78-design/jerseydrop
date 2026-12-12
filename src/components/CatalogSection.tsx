import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  CATEGORY_TABS,
  formatINR,
  type FilterTab,
  type Product,
  type SortOption,
} from '../data/catalog';

type StoreTier = 'authentic' | 'dupes' | 'normal';

interface CatalogSectionProps {
  products: Product[];
  activeTab: FilterTab;
  onSelectTab: (tab: FilterTab) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectProduct: (product: Product) => void;
}

const TIER_OPTIONS: {
  id: StoreTier;
  label: string;
  status: string;
  isLive: boolean;
}[] = [
  { id: 'authentic', label: 'AUTHENTIC', status: 'LIVE', isLive: true },
  { id: 'dupes', label: 'DUPES', status: 'SOON', isLive: false },
  { id: 'normal', label: 'NORMAL', status: 'SOON', isLive: false },
];

const UPCOMING_CATEGORIES = [
  {
    name: 'Jerseys',
    note: 'Matchday silhouettes and training tops.',
  },
  {
    name: 'Jackets',
    note: 'Anthem track shells and windbreakers.',
  },
  {
    name: 'Hoodies',
    note: 'Heavyweight fleece and terrace pullovers.',
  },
  {
    name: 'Boots',
    note: 'Firm-ground and turf-ready speed silhouettes.',
  },
];

export function CatalogSection({
  products,
  activeTab,
  onSelectTab,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onSelectProduct,
}: CatalogSectionProps) {
  const [activeTier, setActiveTier] = useState<StoreTier>('authentic');

  const comingSoonCopy =
    activeTier === 'dupes'
      ? 'High-grade Dupe editions are currently being sourced with strict fabric and crest quality checks.'
      : 'Everyday budget-friendly Normal editions for daily training and casual wear are dropping soon.';

  const comingSoonWhatsAppUrl =
    activeTier === 'dupes'
      ? 'https://wa.me/919211350050?text=Hi%20JERSEYDROP%2C%20notify%20me%20when%20DUPES%20drop!'
      : 'https://wa.me/919211350050?text=Hi%20JERSEYDROP%2C%20notify%20me%20when%20NORMAL%20editions%20drop!';

  return (
    <section
      id="catalog-section"
      className="bg-[#09090B] text-[#FAFAFA] border-b border-white/10"
    >
      {/* Prominent, Full-Width, Large-Font 3-Tier Switcher */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-3 divide-x divide-white/10">
          {TIER_OPTIONS.map((tier) => {
            const isSelected = activeTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setActiveTier(tier.id)}
                className={`py-6 sm:py-8 px-3 sm:px-6 text-center transition-colors relative cursor-pointer ${
                  isSelected
                    ? 'bg-white/[0.04] text-[#FAFAFA]'
                    : 'bg-transparent text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/[0.02]'
                }`}
              >
                {isSelected && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FAFAFA]" />
                )}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3">
                  <span className="font-editorial font-semibold text-xl sm:text-3xl lg:text-4xl tracking-[-0.02em] uppercase">
                    {tier.label}
                  </span>
                  <span
                    className={`text-[9px] sm:text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 border ${
                      tier.isLive
                        ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                        : 'border-white/10 text-[#A1A1AA]'
                    }`}
                  >
                    {tier.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tier Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {activeTier === 'authentic' ? (
          <>
            {/* Minimalist Category Filter Pills + Sort */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-8 border-b border-white/10 mb-10">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                {CATEGORY_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onSelectTab(tab.id)}
                      className={`px-4 py-2 text-xs uppercase tracking-widest whitespace-nowrap border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#FAFAFA] text-[#09090B] border-[#FAFAFA] font-semibold'
                          : 'bg-transparent text-[#A1A1AA] border-white/10 hover:border-white/30 hover:text-[#FAFAFA]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="text-[11px] uppercase tracking-widest text-[#A1A1AA] hover:text-[#FAFAFA] underline underline-offset-4 cursor-pointer"
                  >
                    Clear "{searchQuery}"
                  </button>
                )}

                <div className="flex items-center gap-2 border border-white/10 px-3 h-9">
                  <label htmlFor="catalog-sort" className="sr-only">
                    Sort products
                  </label>
                  <select
                    id="catalog-sort"
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value as SortOption)}
                    className="bg-[#09090B] text-xs uppercase tracking-widest text-[#A1A1AA] focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Clean Breathable Gallery Grid */}
            {products.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-editorial text-2xl font-medium text-[#FAFAFA] mb-2">
                  No pieces match your filter
                </p>
                <p className="text-sm text-[#A1A1AA] mb-6">
                  Clear your search or switch to another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab('all');
                    onSearchChange('');
                  }}
                  className="px-6 py-2.5 bg-[#FAFAFA] text-[#09090B] text-xs font-semibold uppercase tracking-widest cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-12">
                {products.map((product) => (
                  <article
                    key={product.id}
                    onClick={() => onSelectProduct(product)}
                    className="group cursor-pointer flex flex-col"
                  >
                    {/* Clean 4:5 Image Container — No Cluttered Badges */}
                    <div className="aspect-[4/5] overflow-hidden bg-zinc-900 border border-white/10 mb-3.5">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Clean Title & Price */}
                    <h3 className="text-sm sm:text-[15px] font-medium text-[#FAFAFA] leading-snug mb-1.5 group-hover:text-zinc-300 transition-colors">
                      {product.title}
                    </h3>

                    <div className="flex items-baseline gap-2.5 font-mono text-xs sm:text-sm">
                      <span className="text-[#FAFAFA] font-medium">
                        {formatINR(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[#A1A1AA]/60 line-through text-xs">
                          {formatINR(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        ) : (
          /* Editorial Coming Soon Showcase for DUPES & NORMAL */
          <div className="py-10 sm:py-16">
            <div className="max-w-2xl mb-12">
              <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-400 mb-3">
                {activeTier === 'dupes' ? '02 // DUPES TIER' : '03 // NORMAL TIER'}
              </p>
              <h2 className="font-editorial font-semibold text-4xl sm:text-5xl tracking-[-0.02em] text-[#FAFAFA] mb-4">
                COMING SOON
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-8">
                {comingSoonCopy}
              </p>

              <a
                href={comingSoonWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-emerald-500 text-[#09090B] hover:bg-emerald-400 text-xs font-semibold uppercase tracking-widest transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Get Notified on WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {UPCOMING_CATEGORIES.map((cat, idx) => (
                <div
                  key={cat.name}
                  className="p-6 border border-white/10 bg-white/[0.02] flex flex-col justify-between gap-8"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A1A1AA] block mb-4">
                      0{idx + 1} // UPCOMING
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-[#FAFAFA] mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      {cat.note}
                    </p>
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#A1A1AA] border-t border-white/10 pt-3">
                    {activeTier.toUpperCase()} — COMING SOON
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
