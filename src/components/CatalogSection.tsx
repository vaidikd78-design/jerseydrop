import {
  BOOTS_TABS,
  CATEGORY_TABS,
  NORMAL_TABS,
  formatINR,
  type BootsFilterTab,
  type FilterTab,
  type NormalFilterTab,
  type Product,
  type SortOption,
} from '../data/catalog';

export type StoreTier =
  | 'authentic'
  | 'normal'
  | 'dupes'
  | 'jackets'
  | 'hoodies'
  | 'boots';

interface CatalogSectionProps {
  activeTier: StoreTier;
  onSelectTier: (tier: StoreTier) => void;
  authenticProducts: Product[];
  normalProducts: Product[];
  dupesProducts: Product[];
  jacketsProducts: Product[];
  hoodiesProducts: Product[];
  bootsProducts: Product[];
  activeTab: FilterTab;
  onSelectTab: (tab: FilterTab) => void;
  normalTab: NormalFilterTab;
  onSelectNormalTab: (tab: NormalFilterTab) => void;
  bootsTab: BootsFilterTab;
  onSelectBootsTab: (tab: BootsFilterTab) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectProduct: (product: Product) => void;
}

const TIER_OPTIONS: {
  id: StoreTier;
  label: string;
  sublabel: string;
  status: string;
  isLive: boolean;
}[] = [
  {
    id: 'authentic',
    label: 'AUTHENTIC',
    sublabel: 'FROM ₹1,399',
    status: 'LIVE',
    isLive: true,
  },
  {
    id: 'normal',
    label: 'NORMAL',
    sublabel: '₹800 / ₹1,000',
    status: 'LIVE',
    isLive: true,
  },
  {
    id: 'dupes',
    label: 'DUPES',
    sublabel: '₹600 EACH',
    status: 'LIVE',
    isLive: true,
  },
  {
    id: 'jackets',
    label: 'JACKETS',
    sublabel: '₹2,550 FLAT',
    status: 'LIVE',
    isLive: true,
  },
  {
    id: 'hoodies',
    label: 'HOODIES',
    sublabel: '₹2,550 FLAT',
    status: 'LIVE',
    isLive: true,
  },
  {
    id: 'boots',
    label: 'BOOTS',
    sublabel: 'FROM ₹4,000',
    status: 'LIVE',
    isLive: true,
  },
];

function getCardBadge(product: Product): string | null {
  if (product.tier === 'DUPES') return 'DUPES ₹600';
  if (product.tier === 'NORMAL') {
    return product.category === 'retros' ? 'NORMAL RETRO' : 'NORMAL ₹800';
  }
  if (product.tier === 'JACKETS' || product.category === 'jackets') {
    return 'JACKET ₹2,550';
  }
  if (product.tier === 'HOODIES' || product.category === 'hoodies') {
    return 'HOODIE ₹2,550';
  }
  if (product.tier === 'BOOTS' || product.category === 'boots') {
    return product.bootGrade === 'trainer' ? 'TRAINER ₹4,000' : 'ELITE ₹4,500';
  }
  if (product.category === 'f1') return 'F1 ₹2,200';
  if (product.category === 'retros') return 'RETRO ₹2,300';
  if (product.category === 'jerseys') {
    return product.price === 1700 ? 'LONG SLEEVE' : 'XMAS ₹1,399';
  }
  return null;
}

export function CatalogSection({
  activeTier,
  onSelectTier,
  authenticProducts,
  normalProducts,
  dupesProducts,
  jacketsProducts,
  hoodiesProducts,
  bootsProducts,
  activeTab,
  onSelectTab,
  normalTab,
  onSelectNormalTab,
  bootsTab,
  onSelectBootsTab,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onSelectProduct,
}: CatalogSectionProps) {
  const displayedProducts =
    activeTier === 'normal'
      ? normalProducts
      : activeTier === 'dupes'
        ? dupesProducts
        : activeTier === 'jackets'
          ? jacketsProducts
          : activeTier === 'hoodies'
            ? hoodiesProducts
            : activeTier === 'boots'
              ? bootsProducts
              : authenticProducts;

  return (
    <section
      id="catalog-section"
      className="relative bg-[#070D19] text-[#F8FAFC] border-b border-white/10"
    >
      {/* Subtle Ambient Radial Glow Behind Active Switcher */}
      <div
        className="absolute inset-x-0 top-0 h-56 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(0, 229, 255, 0.1) 0%, rgba(7, 13, 25, 0) 100%)',
        }}
      />

      {/* 6-Section Top-Level Segmented Switcher */}
      <div className="relative border-b border-white/15 bg-[#0B1324]/80">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-white/10">
          {TIER_OPTIONS.map((tier) => {
            const isSelected = activeTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectTier(tier.id)}
                className={`py-4 sm:py-6 px-2 sm:px-4 text-center transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#00E5FF] text-[#070D19]'
                    : 'bg-transparent text-[#F8FAFC] hover:bg-[#0E172A]'
                }`}
              >
                <div className="flex flex-col items-center justify-center gap-1">
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="font-editorial font-bold text-base sm:text-xl xl:text-2xl tracking-[-0.02em] uppercase">
                      {tier.label}
                    </span>
                    <span
                      className={`text-[9px] font-mono font-bold uppercase tracking-widest px-1.5 py-0.5 border ${
                        isSelected
                          ? 'border-[#070D19]/30 bg-[#070D19] text-[#00E5FF]'
                          : tier.isLive
                            ? 'border-[#00E5FF]/40 text-[#00E5FF] bg-[#00E5FF]/10'
                            : 'border-white/15 text-slate-400'
                      }`}
                    >
                      {tier.status}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[10px] font-semibold tracking-wider ${
                      isSelected ? 'text-[#070D19]/85' : 'text-[#00E5FF]'
                    }`}
                  >
                    {tier.sublabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Toolbar: Filter Pills or Section Header + Sort */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-8 border-b border-white/10 mb-10">
          {activeTier === 'authentic' ? (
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
                        ? 'bg-[#00E5FF] text-[#070D19] border-[#00E5FF] font-bold'
                        : 'bg-[#0E172A] text-slate-300 border-white/10 hover:border-[#00E5FF]/50 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          ) : activeTier === 'normal' ? (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {NORMAL_TABS.map((tab) => {
                const isActive = normalTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectNormalTab(tab.id)}
                    className={`px-4 py-2 text-xs uppercase tracking-widest whitespace-nowrap border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#00E5FF] text-[#070D19] border-[#00E5FF] font-bold'
                        : 'bg-[#0E172A] text-slate-300 border-white/10 hover:border-[#00E5FF]/50 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          ) : activeTier === 'boots' ? (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {BOOTS_TABS.map((tab) => {
                const isActive = bootsTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectBootsTab(tab.id)}
                    className={`px-4 py-2 text-xs uppercase tracking-widest whitespace-nowrap border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#00E5FF] text-[#070D19] border-[#00E5FF] font-bold'
                        : 'bg-[#0E172A] text-slate-300 border-white/10 hover:border-[#00E5FF]/50 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/40">
                {activeTier === 'dupes'
                  ? 'LIVE (₹600 EACH)'
                  : 'LIVE (₹2,550 FLAT)'}
              </span>
              <p className="text-sm font-medium text-[#F8FAFC]">
                {activeTier === 'dupes'
                  ? `Dupes Edition Jerseys — Flat ₹600 Each (${dupesProducts.length} Kits)`
                  : activeTier === 'jackets'
                    ? `Track Jackets & Shells — Flat ₹2,550 Each (${jacketsProducts.length} Pieces)`
                    : `Matchday & Archive Hoodies — Flat ₹2,550 Each (${hoodiesProducts.length} Pieces)`}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between sm:justify-end gap-4">
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-[11px] uppercase tracking-widest text-[#00E5FF] hover:underline underline-offset-4 cursor-pointer"
              >
                Clear "{searchQuery}"
              </button>
            )}

            <div className="flex items-center gap-2 border border-white/15 bg-[#0E172A] px-3 h-9">
              <label htmlFor="catalog-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="bg-[#0E172A] text-xs uppercase tracking-widest text-[#F8FAFC] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Studio-Lit Gallery Grid */}
        {displayedProducts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-editorial text-2xl font-semibold text-[#F8FAFC] mb-2">
              No pieces match your filter
            </p>
            <p className="text-sm text-slate-400 mb-6">
              Clear your search or switch to another category.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectTab('all');
                onSelectNormalTab('all');
                onSelectBootsTab('all');
                onSearchChange('');
              }}
              className="px-6 py-2.5 bg-[#00E5FF] text-[#070D19] text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayedProducts.map((product) => {
              const badge = getCardBadge(product);
              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="group cursor-pointer bg-[#0E172A] border border-white/10 hover:border-[#00E5FF]/60 transition-colors flex flex-col"
                >
                  {/* Studio Spotlight 4:5 Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-slate-800/60 to-slate-900/90">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Hover Quick-View Bar */}
                    <div className="hidden sm:flex absolute bottom-0 left-0 right-0 bg-[#070D19]/95 border-t border-[#00E5FF]/40 text-[#00E5FF] px-3 py-2.5 items-center justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                        ORDER / QUICK VIEW
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                          {product.tier ?? product.category}
                        </span>
                        {badge && (
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00E5FF]">
                            {badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm sm:text-[15px] font-semibold text-[#F8FAFC] leading-snug group-hover:text-[#00E5FF] transition-colors">
                        {product.title}
                      </h3>
                    </div>

                    <div className="flex items-baseline gap-2.5 font-mono pt-2 border-t border-white/10">
                      <span className="text-sm sm:text-base font-bold text-[#F8FAFC]">
                        {formatINR(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-slate-400 line-through">
                          {formatINR(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
