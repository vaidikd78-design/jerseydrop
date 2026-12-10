import { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Instagram,
  Check,
  Tag,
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
      aria-label="Kit Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0B0C]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#F8F8F6] border-l border-[#0B0B0C] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E4E4E0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight">
              KIT BAG
            </h2>
            <span className="font-mono text-xs bg-[#0B0B0C] text-[#F8F8F6] px-2 py-0.5">
              {summary.itemCount}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Kit Bag"
            className="w-9 h-9 border border-[#E4E4E0] hover:border-[#0B0B0C] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Automatic Combo Status Strip */}
        {items.length > 0 && (
          <div
            className={`px-5 py-2.5 border-b border-[#E4E4E0] flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider ${
              summary.comboDiscount > 0
                ? 'bg-[#C8FF00] text-[#0B0B0C] font-bold'
                : 'bg-[#0B0B0C] text-[#F8F8F6]'
            }`}
          >
            <Tag className="w-3.5 h-3.5 shrink-0" />
            {summary.comboDiscount > 0 ? (
              <span>
                {summary.comboPairs}x 2-JERSEY COMBO APPLIED — SAVING{' '}
                {formatINR(summary.comboDiscount)}
              </span>
            ) : summary.jerseyCount === 1 ? (
              <span>ADD 1 MORE JERSEY TO UNLOCK 2 FOR ₹4,699</span>
            ) : (
              <span>BUY ANY 2 JERSEYS FOR ₹4,699 (AUTO-APPLIED)</span>
            )}
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#E4E4E0]">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <p className="font-display font-bold text-2xl uppercase tracking-tight mb-2">
                YOUR KIT BAG IS EMPTY
              </p>
              <p className="text-xs text-[#0B0B0C]/65 max-w-xs mb-6 leading-relaxed">
                Add matchday jerseys, archive retros, jackets, or FG boots. Any 2
                jerseys automatically bundle for ₹4,699.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-[#0B0B0C] text-[#F8F8F6] font-mono text-xs uppercase tracking-[0.12em] font-semibold cursor-pointer"
              >
                Browse Drops
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="p-4 sm:p-5 flex gap-4"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.title}
                  className="w-20 h-24 object-cover border border-[#E4E4E0] bg-[#141416] shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-bold text-lg uppercase leading-tight truncate">
                        {item.product.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.title}`}
                        className="text-[#0B0B0C]/45 hover:text-[#0B0B0C] p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="font-mono text-[11px] text-[#0B0B0C]/60 uppercase mt-0.5">
                      Size: {item.size} • {item.product.code}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <div className="inline-flex items-center border border-[#E4E4E0]">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQty(item.product.id, item.size, -1)
                        }
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-[#E4E4E0]/50 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQty(item.product.id, item.size, 1)
                        }
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-[#E4E4E0]/50 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-mono text-sm font-semibold">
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
          <div className="border-t border-[#0B0B0C] bg-[#F8F8F6] p-5 space-y-4">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#0B0B0C]/70">
                <span>SUBTOTAL</span>
                <span>{formatINR(summary.subtotal)}</span>
              </div>

              {summary.comboDiscount > 0 && (
                <div className="flex justify-between text-[#0B0B0C] font-bold bg-[#C8FF00]/60 px-2 py-1">
                  <span>2-JERSEY COMBO ({summary.comboPairs}x)</span>
                  <span>-{formatINR(summary.comboDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-base font-bold pt-2 border-t border-[#E4E4E0]">
                <span>TOTAL</span>
                <span>{formatINR(summary.total)}</span>
              </div>
              <p className="text-[10px] text-[#0B0B0C]/55 uppercase tracking-wider pt-0.5">
                {STORE_CONFIG.deliveryNote}
              </p>
            </div>

            {igCopied && (
              <div className="bg-[#0B0B0C] text-[#C8FF00] px-3 py-2 font-mono text-[11px] flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  Order copied to clipboard! Paste in @{STORE_CONFIG.instagramHandle} DM.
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
                    className={`h-11 px-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] flex items-center justify-center gap-2 transition-colors ${
                      idx === 0
                        ? 'bg-[#0B0B0C] text-[#F8F8F6] hover:bg-[#1c1c1e]'
                        : 'border border-[#0B0B0C] bg-[#F8F8F6] text-[#0B0B0C] hover:bg-[#C8FF00]'
                    }`}
                  >
                    <MessageCircle
                      className={`w-4 h-4 shrink-0 ${
                        idx === 0 ? 'text-[#C8FF00]' : 'text-[#0B0B0C]'
                      }`}
                    />
                    <span>{desk.buttonLabel}</span>
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={handleInstagramOrder}
                className="w-full h-11 border border-[#0B0B0C] text-[#0B0B0C] hover:bg-[#C8FF00] font-mono text-xs font-bold uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
