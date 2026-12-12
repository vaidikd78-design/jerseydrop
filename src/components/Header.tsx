import { Search, ShoppingBag, Ruler, X } from 'lucide-react';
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

const TIER_NAV_LINKS = [
  { id: 'authentic-section', label: '01. Authentic', badge: 'IN STOCK' },
  { id: 'dupes-section', label: '02. Dupes', badge: 'SOON' },
  { id: 'normal-section', label: '03. Normal', badge: 'SOON' },
];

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
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6]/95 backdrop-blur-sm">
      {/* Slim Black Announcement Ticker */}
      <div className="bg-[#0B0B0C] text-[#F8F8F6] border-b border-[#0B0B0C] overflow-hidden py-2">
        <div className="animate-marquee font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap">
          <span className="px-6">{STORE_CONFIG.tickerText}</span>
          <span className="px-6" aria-hidden="true">
            {STORE_CONFIG.tickerText}
          </span>
          <span className="px-6" aria-hidden="true">
            {STORE_CONFIG.tickerText}
          </span>
          <span className="px-6" aria-hidden="true">
            {STORE_CONFIG.tickerText}
          </span>
        </div>
      </div>

      {/* Main Minimal Header */}
      <div className="border-b border-[#E4E4E0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            {STORE_CONFIG.logoImage ? (
              <img
                src={STORE_CONFIG.logoImage}
                alt={STORE_CONFIG.brandName}
                className="h-7 w-auto object-contain"
              />
            ) : (
              <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] uppercase text-[#0B0B0C] flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 bg-[#C8FF00] border border-[#0B0B0C]" />
                {STORE_CONFIG.brandName}
              </span>
            )}
          </a>

          {/* Desktop 3-Tier Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {TIER_NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="text-xs uppercase tracking-[0.12em] font-semibold text-[#0B0B0C]/80 hover:text-[#0B0B0C] transition-colors py-1 flex items-center gap-1.5 cursor-pointer"
              >
                <span>{link.label}</span>
                {link.badge === 'IN STOCK' && (
                  <span className="w-1.5 h-1.5 bg-[#C8FF00] border border-[#0B0B0C]" />
                )}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="text-xs uppercase tracking-[0.12em] font-semibold text-[#0B0B0C]/65 hover:text-[#0B0B0C] transition-colors py-1 cursor-pointer"
            >
              Size Guide
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenSizeGuide}
              aria-label="Open Size Guide"
              className="md:hidden h-10 px-2.5 border border-[#E4E4E0] hover:border-[#0B0B0C] flex items-center justify-center text-[#0B0B0C] transition-colors cursor-pointer"
            >
              <Ruler className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={searchOpen ? onCloseSearch : onOpenSearch}
              aria-label="Search catalog"
              className={`h-10 px-3 border flex items-center gap-2 text-xs uppercase tracking-[0.1em] font-semibold transition-colors cursor-pointer ${
                searchOpen
                  ? 'bg-[#0B0B0C] text-[#F8F8F6] border-[#0B0B0C]'
                  : 'border-[#E4E4E0] hover:border-[#0B0B0C] text-[#0B0B0C]'
              }`}
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label="Open Kit Bag"
              className="h-10 px-3.5 bg-[#0B0B0C] text-[#F8F8F6] hover:bg-[#1c1c1e] flex items-center gap-2.5 text-xs uppercase tracking-[0.1em] font-semibold transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Kit Bag</span>
              <span
                className={`font-mono text-[11px] font-bold px-1.5 py-0.5 leading-none ${
                  bagCount > 0
                    ? 'bg-[#C8FF00] text-[#0B0B0C]'
                    : 'bg-[#F8F8F6]/15 text-[#F8F8F6]'
                }`}
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E4E4E0] bg-[#F8F8F6]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3">
              <Search className="w-4 h-4 text-[#0B0B0C]/60 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  scrollToSection('authentic-section');
                }}
                placeholder="Search kits, retros, jackets, hoodies, boots, or codes..."
                className="w-full bg-transparent text-sm text-[#0B0B0C] placeholder:text-[#0B0B0C]/45 focus:outline-none font-mono"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="font-mono text-[11px] uppercase tracking-wider px-2 py-1 border border-[#E4E4E0] hover:border-[#0B0B0C] cursor-pointer"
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
