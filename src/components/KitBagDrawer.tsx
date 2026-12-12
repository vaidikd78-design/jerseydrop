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
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#09090B] text-[#FAFAFA] border-l border-white/10 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest">
              BAG ({summary.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Bag"
            className="w-8 h-8 border border-white/10 hover:border-white/30 flex items-center justify-center text-[#A1A1AA] hover:text-[#FAFAFA] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto divide-y divide-white/10">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <p className="font-editorial text-xl font-medium mb-2">
                Your bag is empty
              </p>
              <p className="text-xs text-[#A1A1AA] max-w-xs mb-6 leading-relaxed">
                Add matchday jerseys (₹800), jackets (from ₹2,299), archive
                retros, hoodies, or FG boots.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-[#FAFAFA] text-[#09090B] text-xs uppercase tracking-widest font-semibold cursor-pointer"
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
                  className="w-20 h-24 object-cover border border-white/10 bg-zinc-900 shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium text-[#FAFAFA] leading-snug truncate">
                        {item.product.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.title}`}
                        className="text-[#A1A1AA] hover:text-[#FAFAFA] p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="font-mono text-[11px] text-[#A1A1AA] uppercase mt-1">
                      Size: {item.size}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <div className="inline-flex items-center border border-white/15">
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

                    <span className="font-mono text-sm font-medium">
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
          <div className="border-t border-white/10 bg-[#09090B] p-6 space-y-4">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#A1A1AA]">
                <span>SUBTOTAL</span>
                <span>{formatINR(summary.subtotal)}</span>
              </div>

              <div className="flex justify-between text-base font-semibold text-[#FAFAFA] pt-2 border-t border-white/10">
                <span>TOTAL</span>
                <span>{formatINR(summary.total)}</span>
              </div>
              <p className="text-[10px] text-[#A1A1AA] uppercase tracking-widest pt-1">
                {STORE_CONFIG.deliveryNote}
              </p>
            </div>

            {igCopied && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-2 font-mono text-[11px] flex items-center gap-2">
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

              <button
                type="button"
                onClick={handleInstagramOrder}
                className="w-full h-11 border border-white/15 text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-white/40 text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
