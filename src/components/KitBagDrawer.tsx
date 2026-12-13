import { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Instagram,
  Check,
} from 'lucide-react';
import { STORE_CONFIG, formatINR } from '../data/catalog';
import {
  buildWhatsAppOrderUrl,
  calculateBagSummary,
  formatOrderMessage,
  type CartItem,
} from '../utils/cart';

interface KitBagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
}

export function KitBagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
}: KitBagDrawerProps) {
  const [igCopied, setIgCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const summary = calculateBagSummary(items);
  const orderMessage = formatOrderMessage(items, summary);

  const handleInstagramOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setIgCopied(true);
      setTimeout(() => setIgCopied(false), 3500);
    } catch {
      // Fallback if clipboard is restricted
    }
    window.open(STORE_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#040811]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#0B1324] text-[#F8FAFC] border-l border-white/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-bold uppercase tracking-widest">
              KIT BAG ({summary.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Bag"
            className="w-8 h-8 border border-white/15 hover:border-[#00E5FF] flex items-center justify-center text-slate-300 hover:text-[#00E5FF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto divide-y divide-white/10">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <p className="font-editorial text-xl font-semibold mb-2">
                Your bag is empty
              </p>
              <p className="text-xs text-slate-300 max-w-xs mb-6 leading-relaxed">
                Add Authentic jerseys (₹1,399), F1 (₹2,200), Retros (₹2,300),
                Normal (₹800 / ₹1,000), Dupes (₹600), Jackets &amp; Hoodies
                (₹2,550), or Boots (from ₹4,000).
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-[#00E5FF] text-[#070D19] text-xs uppercase tracking-widest font-bold cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="p-5 flex gap-4"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.title}
                  className="w-20 h-24 object-cover border border-white/10 bg-[#0E172A] shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#F8FAFC] leading-snug truncate">
                        {item.product.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.title}`}
                        className="text-slate-400 hover:text-[#00E5FF] p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="font-mono text-[11px] text-[#00E5FF] uppercase mt-1">
                      Size: {item.size}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <div className="inline-flex items-center border border-white/15 bg-[#0E172A]">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQty(item.product.id, item.size, -1)
                        }
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQty(item.product.id, item.size, 1)
                        }
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-mono text-sm font-bold text-[#F8FAFC]">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary & Direct Checkout */}
        {items.length > 0 && (
          <div className="border-t border-white/15 bg-[#070D19] p-6 space-y-4">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span>SUBTOTAL</span>
                <span>{formatINR(summary.subtotal)}</span>
              </div>

              <div className="flex justify-between text-base font-bold text-[#F8FAFC] pt-2 border-t border-white/10">
                <span>TOTAL</span>
                <span className="text-[#00E5FF]">{formatINR(summary.total)}</span>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest pt-1">
                {STORE_CONFIG.deliveryNote}
              </p>
            </div>

            {igCopied && (
              <div className="bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[#00E5FF] px-3 py-2 font-mono text-[11px] flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  Order copied! Paste in @{STORE_CONFIG.instagramHandle} DM.
                </span>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex flex-col gap-2">
                {STORE_CONFIG.whatsappDesks.map((desk, idx) => (
                  <a
                    key={desk.id}
                    href={buildWhatsAppOrderUrl(orderMessage, desk.number)}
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

              <button
                type="button"
                onClick={handleInstagramOrder}
                className="w-full h-11 border border-white/15 text-slate-300 hover:text-[#F8FAFC] hover:border-white/40 text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
                ORDER VIA INSTAGRAM DM
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
