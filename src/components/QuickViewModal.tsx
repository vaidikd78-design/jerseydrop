import { useEffect, useState } from 'react';
import { X, MessageCircle, ShoppingBag, Ruler } from 'lucide-react';
import { formatINR, STORE_CONFIG, type Product } from '../data/catalog';
import { buildSingleProductWhatsAppUrl } from '../utils/cart';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
  onOpenSizeGuide: (initialTab?: 'apparel' | 'boots') => void;
}

export function QuickViewModal({
  product,
  onClose,
  onAddToBag,
  onOpenSizeGuide,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] ?? product.sizes[0] ?? '');
      setActiveImageIdx(0);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeImage = product.images[activeImageIdx] ?? product.images[0];
  const sizeGuideCategory = product.category === 'boots' ? 'boots' : 'apparel';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#040811]/85 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#0B1324] text-[#F8FAFC] border border-white/15 grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Studio-Lit Gallery */}
        <div className="bg-gradient-to-b from-slate-800/50 to-slate-950 border-b md:border-b-0 md:border-r border-white/10 flex flex-col">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={activeImage}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="md:hidden absolute top-3 right-3 w-9 h-9 bg-[#070D19]/90 text-[#F8FAFC] border border-white/20 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 border-t border-white/10 bg-[#070D19]">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-square overflow-hidden border-r border-white/10 transition-opacity cursor-pointer ${
                    activeImageIdx === idx
                      ? 'ring-1 ring-inset ring-[#00E5FF] opacity-100'
                      : 'opacity-45 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} angle ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details & Actions */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00E5FF]">
                {product.category} // {product.code}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="hidden md:flex w-8 h-8 border border-white/15 hover:border-[#00E5FF] items-center justify-center text-slate-300 hover:text-[#00E5FF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="font-editorial font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#F8FAFC] mb-3">
              {product.title}
            </h2>

            <div className="flex flex-wrap items-baseline gap-3 mb-5">
              <span className="font-mono text-2xl font-bold text-[#F8FAFC]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-sm text-slate-400 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              {product.originalPrice && (
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E5FF] border border-[#00E5FF]/40 bg-[#00E5FF]/15 px-2 py-0.5">
                  {product.category === 'jackets' ? 'WINTER SPECIAL' : 'XMAS SALE'}
                </span>
              )}
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Technical Specs */}
            <div className="border-t border-b border-white/10 divide-y divide-white/10 mb-6">
              <div className="py-2.5 flex justify-between gap-4 text-xs">
                <span className="uppercase tracking-widest text-slate-400">
                  Fabric
                </span>
                <span className="text-right text-[#F8FAFC]">{product.fabric}</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4 text-xs">
                <span className="uppercase tracking-widest text-slate-400">
                  Fit
                </span>
                <span className="text-right text-[#F8FAFC]">{product.fit}</span>
              </div>
            </div>

            {/* Cyan-Bordered Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-widest text-slate-300">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={() => onOpenSizeGuide(sizeGuideCategory)}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#00E5FF] hover:underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  Size Guide
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#00E5FF]/15 text-[#00E5FF] border-[#00E5FF] font-bold'
                          : 'bg-[#0E172A] text-[#F8FAFC] border-white/15 hover:border-[#00E5FF]/50'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedSize);
                onClose();
              }}
              className="w-full h-12 bg-[#F8FAFC] text-[#070D19] hover:bg-slate-200 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              ADD TO BAG — {formatINR(product.price)}
            </button>

            <div className="flex flex-col gap-2">
              {STORE_CONFIG.whatsappDesks.map((desk, idx) => (
                <a
                  key={desk.id}
                  href={buildSingleProductWhatsAppUrl(
                    product,
                    selectedSize,
                    desk.number
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`h-11 px-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors ${
                    idx === 0
                      ? 'bg-[#00E5FF] text-[#070D19] hover:bg-[#47ECFF]'
                      : 'border border-white/20 text-[#F8FAFC] hover:border-[#00E5FF] hover:text-[#00E5FF]'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{desk.buttonLabel}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
