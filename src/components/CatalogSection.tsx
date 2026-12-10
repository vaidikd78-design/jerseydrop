import { Search, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORY_TABS,
  formatINR,
  type FilterTab,
  type Product,
  type SortOption,
} from '../data/catalog';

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
  return (
    <section id="catalog" className="border-b border-[#E4E4E0] bg-[#F8F8F6]">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Toolbar */}
        <div className="px-4 sm:px-6 lg:px-8 py-5 border-b border-[#E4E4E0] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0B0B0C] text-[#F8F8F6] border-[#0B0B0C]'
                      : 'bg-transparent text-[#0B0B0C] border-[#E4E4E0] hover:border-[#0B0B0C]'
                  }`}
                >
                  {tab.label}
                  {tab.id === 'new' && (
                    <span className="ml-1.5 inline-block w-1.5 h-1.5 bg-[#C8FF00] align-middle" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#0B0B0C]/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter catalog..."
                className="w-full h-9 pl-9 pr-3 border border-[#E4E4E0] focus:border-[#0B0B0C] bg-transparent text-xs font-mono text-[#0B0B0C] placeholder:text-[#0B0B0C]/45 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 border border-[#E4E4E0] px-3 h-9 bg-transparent">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0B0B0C]/60 shrink-0" />
              <label htmlFor="catalog-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="bg-transparent text-xs font-mono uppercase tracking-wider text-[#0B0B0C] focus:outline-none cursor-pointer pr-1"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="px-4 sm:px-6 lg:px-8 py-20 text-center">
            <p className="font-display font-bold text-3xl uppercase tracking-tight mb-2">
              No drops match your filter
            </p>
            <p className="text-sm text-[#0B0B0C]/65 mb-6">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectTab('all');
                onSearchChange('');
              }}
              className="px-6 py-2.5 bg-[#0B0B0C] text-[#F8F8F6] text-xs uppercase tracking-[0.12em] font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-[#E4E4E0]">
            {products.map((product) => (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group border-r border-b border-[#E4E4E0] bg-[#F8F8F6] hover:bg-[#F1F1ED] transition-colors cursor-pointer flex flex-col"
              >
                {/* 4:5 Image Frame */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#141416] border-b border-[#E4E4E0]">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-2 pointer-events-none">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {product.originalPrice && (
                        <span className="bg-[#C8FF00] text-[#0B0B0C] font-mono text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 border border-[#0B0B0C]">
                          {product.category === 'jackets'
                            ? 'WINTER SPECIAL'
                            : 'XMAS SALE'}
                        </span>
                      )}
                      {product.isNewDrop && !product.originalPrice && (
                        <span className="bg-[#C8FF00] text-[#0B0B0C] font-mono text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 border border-[#0B0B0C]">
                          NEW DROP
                        </span>
                      )}
                    </div>
                    <span className="bg-[#0B0B0C]/80 text-[#F8F8F6] font-mono text-[10px] tracking-[0.08em] px-1.5 py-0.5 shrink-0">
                      {product.code}
                    </span>
                  </div>

                  {/* Quick-View Hover Cue */}
                  <div className="hidden sm:flex absolute bottom-0 left-0 right-0 bg-[#0B0B0C]/90 text-[#F8F8F6] px-3 py-2 items-center justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                      Quick View + Sizes
                    </span>
                    <span className="font-mono text-[10px] text-[#C8FF00]">
                      {product.sizes.join(' / ')}
                    </span>
                  </div>
                </div>

                {/* Card Metadata */}
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0B0B0C]/55 mb-1">
                      {product.category}
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight leading-tight text-[#0B0B0C]">
                      {product.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#E4E4E0]/70">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-sm font-semibold text-[#0B0B0C]">
                        {formatINR(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="font-mono text-xs text-[#0B0B0C]/45 line-through">
                          {formatINR(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    {product.originalPrice && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#0B0B0C]/70 font-semibold">
                        {product.category === 'jackets'
                          ? 'WINTER SPECIAL'
                          : 'XMAS SALE'}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
