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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B0B0C]/70 backdrop-blur-[2px] p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F8F8F6] border border-[#0B0B0C] grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Gallery */}
        <div className="bg-[#141416] border-b md:border-b-0 md:border-r border-[#E4E4E0] flex flex-col">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={activeImage}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {product.isNewDrop && (
              <span className="absolute top-3 left-3 bg-[#C8FF00] text-[#0B0B0C] font-mono text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 border border-[#0B0B0C]">
                NEW DROP
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="md:hidden absolute top-3 right-3 w-9 h-9 bg-[#F8F8F6] text-[#0B0B0C] border border-[#0B0B0C] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 border-t border-[#E4E4E0] bg-[#F8F8F6]">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-square overflow-hidden border-r border-[#E4E4E0] transition-opacity cursor-pointer ${
                    activeImageIdx === idx
                      ? 'ring-2 ring-inset ring-[#0B0B0C] opacity-100'
                      : 'opacity-55 hover:opacity-100'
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
        <div className="p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B0B0C]/60">
                {product.category} // {product.code}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="hidden md:flex w-8 h-8 border border-[#E4E4E0] hover:border-[#0B0B0C] items-center justify-center text-[#0B0B0C] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight leading-[0.95] text-[#0B0B0C] mb-3">
              {product.title}
            </h2>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-xl font-bold text-[#0B0B0C]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-sm text-[#0B0B0C]/45 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              {product.originalPrice ? (
                <span className="bg-[#C8FF00] text-[#0B0B0C] font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-[#0B0B0C]">
                  {product.category === 'jackets'
                    ? 'WINTER SPECIAL'
                    : 'XMAS SALE'}
                </span>
              ) : (
                product.accentNote && (
                  <span className="bg-[#C8FF00] text-[#0B0B0C] font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-[#0B0B0C]">
                    {product.accentNote}
                  </span>
                )
              )}
            </div>

            <p className="text-sm text-[#0B0B0C]/80 leading-relaxed mb-5">
              {product.description}
            </p>

            {/* Technical Specs */}
            <div className="border-t border-b border-[#E4E4E0] divide-y divide-[#E4E4E0] mb-5">
              <div className="py-2.5 flex justify-between gap-4 text-xs">
                <span className="font-mono uppercase tracking-wider text-[#0B0B0C]/55">
                  Fabric
                </span>
                <span className="text-right font-medium text-[#0B0B0C]">
                  {product.fabric}
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-4 text-xs">
                <span className="font-mono uppercase tracking-wider text-[#0B0B0C]/55">
                  Fit
                </span>
                <span className="text-right font-medium text-[#0B0B0C]">
                  {product.fit}
                </span>
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={() => onOpenSizeGuide(sizeGuideCategory)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#0B0B0C]/70 hover:text-[#0B0B0C] underline underline-offset-4 cursor-pointer"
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
                      className={`h-11 font-mono text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#0B0B0C] text-[#F8F8F6] border-[#0B0B0C]'
                          : 'bg-transparent text-[#0B0B0C] border-[#E4E4E0] hover:border-[#0B0B0C]'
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
              className="w-full h-12 bg-[#0B0B0C] text-[#F8F8F6] hover:bg-[#1c1c1e] font-display font-bold text-lg uppercase tracking-[0.08em] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              ADD TO KIT BAG — {formatINR(product.price)}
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
                  className={`h-11 px-3 border border-[#0B0B0C] font-mono text-[11px] font-bold uppercase tracking-[0.08em] flex items-center justify-center gap-2 transition-colors ${
                    idx === 0
                      ? 'bg-[#C8FF00] text-[#0B0B0C] hover:bg-[#d8ff4d]'
                      : 'bg-transparent text-[#0B0B0C] hover:bg-[#EFEFEA]'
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
