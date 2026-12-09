import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SIZE_GUIDE_DATA } from '../data/catalog';

interface SizeGuideModalProps {
  isOpen: boolean;
  initialTab?: 'apparel' | 'boots';
  onClose: () => void;
}

export function SizeGuideModal({
  isOpen,
  initialTab = 'apparel',
  onClose,
}: SizeGuideModalProps) {
  const [tab, setTab] = useState<'apparel' | 'boots'>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Size Guide"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0C]/70 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#F8F8F6] border border-[#0B0B0C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E4E4E0] flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0B0B0C]/55 block">
              JERSEYDROP // FIT MATRIX
            </span>
            <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight">
              SIZE GUIDE
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Size Guide"
            className="w-9 h-9 border border-[#E4E4E0] hover:border-[#0B0B0C] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Switcher Tabs */}
        <div className="grid grid-cols-2 border-b border-[#E4E4E0]">
          <button
            type="button"
            onClick={() => setTab('apparel')}
            className={`py-3 font-mono text-xs uppercase tracking-[0.12em] font-bold border-r border-[#E4E4E0] transition-colors cursor-pointer ${
              tab === 'apparel'
                ? 'bg-[#0B0B0C] text-[#F8F8F6]'
                : 'bg-transparent text-[#0B0B0C] hover:bg-[#EFEFEA]'
            }`}
          >
            Jerseys / Retros / Jackets
          </button>
          <button
            type="button"
            onClick={() => setTab('boots')}
            className={`py-3 font-mono text-xs uppercase tracking-[0.12em] font-bold transition-colors cursor-pointer ${
              tab === 'boots'
                ? 'bg-[#0B0B0C] text-[#F8F8F6]'
                : 'bg-transparent text-[#0B0B0C] hover:bg-[#EFEFEA]'
            }`}
          >
            FG Football Boots (UK 7–10)
          </button>
        </div>

        {/* Table Content */}
        <div className="p-6">
          {tab === 'apparel' ? (
            <>
              <div className="overflow-x-auto border border-[#E4E4E0]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0B0B0C] text-[#F8F8F6] font-mono text-[11px] uppercase tracking-wider">
                      <th className="py-3 px-4">Size</th>
                      <th className="py-3 px-4">Chest (in)</th>
                      <th className="py-3 px-4">Length (cm)</th>
                      <th className="py-3 px-4">Drape</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E4E0] font-mono text-xs">
                    {SIZE_GUIDE_DATA.apparel.map((row) => (
                      <tr key={row.size} className="hover:bg-[#EFEFEA]">
                        <td className="py-3 px-4 font-bold">{row.size}</td>
                        <td className="py-3 px-4">{row.chest}</td>
                        <td className="py-3 px-4">{row.length}</td>
                        <td className="py-3 px-4 text-[#0B0B0C]/70">
                          {row.fitNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#0B0B0C]/65 leading-relaxed">
                TIP: Player-spec match kits run slightly slimmer through the torso.
                If you prefer an oversized streetwear drape, take one size up.
              </p>
            </>
          ) : (
            <>
              <div className="overflow-x-auto border border-[#E4E4E0]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0B0B0C] text-[#F8F8F6] font-mono text-[11px] uppercase tracking-wider">
                      <th className="py-3 px-4">UK Size</th>
                      <th className="py-3 px-4">EU Size</th>
                      <th className="py-3 px-4">Foot Length (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E4E0] font-mono text-xs">
                    {SIZE_GUIDE_DATA.boots.map((row) => (
                      <tr key={row.uk} className="hover:bg-[#EFEFEA]">
                        <td className="py-3 px-4 font-bold">{row.uk}</td>
                        <td className="py-3 px-4">{row.eu}</td>
                        <td className="py-3 px-4">{row.cm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#0B0B0C]/65 leading-relaxed">
                TIP: Measure heel-to-toe against a wall wearing match socks. Speed
                boots feature a snug anatomical last.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
