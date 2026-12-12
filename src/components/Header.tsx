import { Search, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/catalog';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenSizeGuide: () => void;
  onOpenBag: () => void;
  bagCount: number;
  searchOpen: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onCloseSearch: () => void;
}

export function Header({
  onOpenSearch,
  onOpenSizeGuide,
  onOpenBag,
  bagCount,
  searchOpen,
  searchQuery,
  onSearchChange,
  onCloseSearch,
}: HeaderProps) {
  const scrollToCatalog = () => {
    const el = document.getElementById('catalog-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/95 backdrop-blur-md">
      {/* Single Top Announcement Strip */}
      <div className="border-b border-white/10 py-2 px-4 text-center">
        <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#A1A1AA]">
          {STORE_CONFIG.tickerText}
        </p>
      </div>

      {/* Minimal Sticky Header */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0"
          >
            {STORE_CONFIG.logoImage ? (
              <img
                src={STORE_CONFIG.logoImage}
                alt={STORE_CONFIG.brandName}
                className="h-6 w-auto object-contain"
              />
            ) : (
              <span className="text-lg sm:text-xl font-semibold tracking-[-0.03em] uppercase text-[#FAFAFA]">
                {STORE_CONFIG.brandName}
              </span>
            )}
          </a>

          {/* Right Minimal Controls */}
          <div className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="hidden sm:inline-block text-xs uppercase tracking-widest text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              Size Guide
            </button>

            <button
              type="button"
              onClick={searchOpen ? onCloseSearch : onOpenSearch}
              aria-label="Search catalog"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              {searchOpen ? (
                <X className="w-4 h-4 text-[#FAFAFA]" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label="Open Bag"
              className="text-xs font-medium uppercase tracking-widest text-[#FAFAFA] hover:text-emerald-400 transition-colors cursor-pointer"
            >
              BAG ({bagCount})
            </button>
          </div>
        </div>

        {/* Subtle Expandable Search Input */}
        {searchOpen && (
          <div className="border-t border-white/10 bg-[#09090B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3">
              <Search className="w-4 h-4 text-[#A1A1AA] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  scrollToCatalog();
                }}
                placeholder="Search kits, retros, jackets, hoodies, boots..."
                className="w-full bg-transparent text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/50 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-[11px] uppercase tracking-widest text-[#A1A1AA] hover:text-[#FAFAFA] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
