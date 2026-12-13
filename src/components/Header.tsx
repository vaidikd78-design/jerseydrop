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
    <header className="sticky top-0 z-40 bg-[#070D19]/90 backdrop-blur-md">
      {/* Top Xmas Sale Announcement Bar */}
      <div className="bg-[#0B1324] border-b border-white/10 py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2.5 flex-wrap text-center">
          <span className="inline-flex items-center px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-widest bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/35">
            XMAS SALE
          </span>
          <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8FAFC]/85">
            {STORE_CONFIG.tickerText}
          </p>
        </div>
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
            className="shrink-0 flex items-center gap-2.5"
          >
            {STORE_CONFIG.logoImage ? (
              <img
                src={STORE_CONFIG.logoImage}
                alt={STORE_CONFIG.brandName}
                className="h-6 w-auto object-contain"
              />
            ) : (
              <>
                <img
                  src="/logo.png"
                  alt="JERSEYDROP"
                  className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg object-cover border border-cyan-400/30"
                />
                <span className="text-lg sm:text-xl font-bold tracking-[-0.03em] uppercase text-[#F8FAFC]">
                  {STORE_CONFIG.brandName}
                </span>
              </>
            )}
          </a>

          {/* Right Controls */}
          <div className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="hidden sm:inline-block text-xs uppercase tracking-widest text-slate-400 hover:text-[#00E5FF] transition-colors cursor-pointer"
            >
              Size Guide
            </button>

            <button
              type="button"
              onClick={searchOpen ? onCloseSearch : onOpenSearch}
              aria-label="Search catalog"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400 hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              {searchOpen ? (
                <X className="w-4 h-4 text-[#00E5FF]" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label="Open Bag"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F8FAFC] hover:text-[#00E5FF] transition-colors cursor-pointer"
            >
              <span>BAG</span>
              <span
                className={`font-mono text-[11px] px-1.5 py-0.5 leading-none ${
                  bagCount > 0
                    ? 'bg-[#00E5FF] text-[#070D19] font-bold'
                    : 'bg-[#0E172A] text-slate-300 border border-white/15'
                }`}
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Input */}
        {searchOpen && (
          <div className="border-t border-white/10 bg-[#0B1324]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3">
              <Search className="w-4 h-4 text-[#00E5FF] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  scrollToCatalog();
                }}
                placeholder="Search kits, retros, jackets, hoodies, boots..."
                className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-[11px] uppercase tracking-widest text-slate-400 hover:text-[#F8FAFC] cursor-pointer"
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
