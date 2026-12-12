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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#09090B] text-[#FAFAFA] border border-white/10 grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Gallery */}
        <div className="bg-zinc-950 border-b md:border-b-0 md:border-r border-white/10 flex flex-col">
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
              className="md:hidden absolute top-3 right-3 w-9 h-9 bg-[#09090B]/90 text-[#FAFAFA] border border-white/20 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 border-t border-white/10 bg-[#09090B]">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-square overflow-hidden border-r border-white/10 transition-opacity cursor-pointer ${
                    activeImageIdx === idx
                      ? 'ring-1 ring-inset ring-[#FAFAFA] opacity-100'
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
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                {product.category} // {product.code}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="hidden md:flex w-8 h-8 border border-white/10 hover:border-white/30 items-center justify-center text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-[#FAFAFA] mb-3">
              {product.title}
            </h2>

            <div className="flex flex-wrap items-baseline gap-3 mb-5">
              <span className="font-mono text-xl font-semibold text-[#FAFAFA]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-sm text-[#A1A1AA]/60 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              {product.originalPrice && (
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5">
                  {product.category === 'jackets' ? 'WINTER SPECIAL' : 'XMAS SALE'}
                </span>
              )}
            </div>

            <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Technical Specs */}
            <div className="border-t border-b border-white/10 divide-y divide-white/10 mb-6">
              <div className="py-2.5 flex justify-between gap-4 text-xs">
                <span className="uppercase tracking-widest text-[#A1A1AA]">
                  Fabric
                </span>
                <span className="text-right text-[#FAFAFA]">{product.fabric}</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4 text-xs">
                <span className="uppercase tracking-widest text-[#A1A1AA]">
                  Fit
                </span>
                <span className="text-right text-[#FAFAFA]">{product.fit}</span>
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-widest text-[#A1A1AA]">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={() => onOpenSizeGuide(sizeGuideCategory)}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#A1A1AA] hover:text-[#FAFAFA] underline underline-offset-4 cursor-pointer"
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
                          ? 'bg-[#FAFAFA] text-[#09090B] border-[#FAFAFA] font-semibold'
                          : 'bg-transparent text-[#FAFAFA] border-white/15 hover:border-white/40'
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
              className="w-full h-12 bg-[#FAFAFA] text-[#09090B] hover:bg-zinc-200 text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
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
                  className={`h-11 px-4 text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors ${
                    idx === 0
                      ? 'bg-emerald-500 text-[#09090B] hover:bg-emerald-400'
                      : 'border border-white/15 text-[#FAFAFA] hover:border-white/40'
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
