import { useEffect, useMemo, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import {
  PRODUCTS,
  type FilterTab,
  type Product,
  type SortOption,
} from './data/catalog';
import { calculateBagSummary, type CartItem } from './utils/cart';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection, type StoreTier } from './components/CatalogSection';
import { LookbookAndCraft } from './components/LookbookAndCraft';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { KitBagDrawer } from './components/KitBagDrawer';
import { SizeGuideModal } from './components/SizeGuideModal';

const STORAGE_KEY = 'jerseydrop_kit_bag_v1';

function isHoodieProduct(product: Product): boolean {
  if (product.category !== 'jackets') return false;
  return /hoodie|pullover|sweatshirt/i.test(
    `${product.title} ${product.description}`
  );
}

function matchesSearch(product: Product, query: string): boolean {
  if (!query) return true;
  return (
    product.title.toLowerCase().includes(query) ||
    product.code.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query) ||
    product.description.toLowerCase().includes(query)
  );
}

function sortList(list: Product[], sortBy: SortOption): Product[] {
  if (sortBy === 'price-asc') {
    return [...list].sort((a, b) => a.price - b.price);
  }
  if (sortBy === 'price-desc') {
    return [...list].sort((a, b) => b.price - a.price);
  }
  return [...list].sort(
    (a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured))
  );
}

export function App() {
  const [activeTier, setActiveTier] = useState<StoreTier>('authentic');
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeGuideTab, setSizeGuideTab] = useState<'apparel' | 'boots'>('apparel');

  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as CartItem[];
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage errors
    }
  }, [bagItems]);

  const bagSummary = useMemo(() => calculateBagSummary(bagItems), [bagItems]);

  const authenticProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((product) => {
      if (product.tier === 'NORMAL' || product.tier === 'DUPES') return false;

      if (activeTab === 'hoodies') {
        if (!isHoodieProduct(product)) return false;
      } else if (activeTab === 'jackets') {
        if (product.category !== 'jackets' || isHoodieProduct(product)) {
          return false;
        }
      } else if (activeTab !== 'all' && product.category !== activeTab) {
        return false;
      }

      return matchesSearch(product, query);
    });
    return sortList(filtered, sortBy);
  }, [activeTab, sortBy, searchQuery]);

  const dupesProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter(
      (product) => product.tier === 'DUPES' && matchesSearch(product, query)
    );
    return sortList(filtered, sortBy);
  }, [sortBy, searchQuery]);

  const normalProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter(
      (product) => product.tier === 'NORMAL' && matchesSearch(product, query)
    );
    return sortList(filtered, sortBy);
  }, [sortBy, searchQuery]);

  const handleAddToBag = (product: Product, size: string) => {
    setBagItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + 1,
        };
        return updated;
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setBagOpen(true);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setBagItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    );
  };

  const handleOpenSizeGuide = (tab: 'apparel' | 'boots' = 'apparel') => {
    setSizeGuideTab(tab);
    setSizeGuideOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070D19] text-[#F8FAFC]">
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenSizeGuide={() => handleOpenSizeGuide('apparel')}
        onOpenBag={() => setBagOpen(true)}
        bagCount={bagSummary.itemCount}
        searchOpen={searchOpen}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCloseSearch={() => setSearchOpen(false)}
      />

      <main className="flex-1">
        <Hero onSelectProduct={setQuickViewProduct} />
        <CatalogSection
          activeTier={activeTier}
          onSelectTier={setActiveTier}
          authenticProducts={authenticProducts}
          dupesProducts={dupesProducts}
          normalProducts={normalProducts}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectProduct={setQuickViewProduct}
        />
        <LookbookAndCraft
          onOpenSizeGuide={() => handleOpenSizeGuide('apparel')}
        />
      </main>

      <Footer onOpenSizeGuide={() => handleOpenSizeGuide('apparel')} />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={handleAddToBag}
        onOpenSizeGuide={(tab) => handleOpenSizeGuide(tab)}
      />

      <KitBagDrawer
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
      />

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        initialTab={sizeGuideTab}
        onClose={() => setSizeGuideOpen(false)}
      />
      <Analytics />
    </div>
  );
}

export default App;
