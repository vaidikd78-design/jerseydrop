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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#09090B] text-[#FAFAFA] border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA] block">
              JERSEYDROP // FIT MATRIX
            </span>
            <h2 className="font-editorial font-semibold text-xl uppercase tracking-tight">
              Size Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Size Guide"
            className="w-8 h-8 border border-white/10 hover:border-white/30 flex items-center justify-center text-[#A1A1AA] hover:text-[#FAFAFA] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Switcher Tabs */}
        <div className="grid grid-cols-2 border-b border-white/10">
          <button
            type="button"
            onClick={() => setTab('apparel')}
            className={`py-3 text-xs uppercase tracking-widest font-semibold border-r border-white/10 transition-colors cursor-pointer ${
              tab === 'apparel'
                ? 'bg-[#FAFAFA] text-[#09090B]'
                : 'bg-transparent text-[#A1A1AA] hover:text-[#FAFAFA]'
            }`}
          >
            Jerseys / Retros / Jackets
          </button>
          <button
            type="button"
            onClick={() => setTab('boots')}
            className={`py-3 text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer ${
              tab === 'boots'
                ? 'bg-[#FAFAFA] text-[#09090B]'
                : 'bg-transparent text-[#A1A1AA] hover:text-[#FAFAFA]'
            }`}
          >
            FG Boots (UK 7–10)
          </button>
        </div>

        {/* Table Content */}
        <div className="p-6">
          {tab === 'apparel' ? (
            <>
              <div className="overflow-x-auto border border-white/10">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/[0.04] text-[#A1A1AA] font-mono text-[11px] uppercase tracking-wider">
                      <th className="py-3 px-4">Size</th>
                      <th className="py-3 px-4">Chest (in)</th>
                      <th className="py-3 px-4">Length (cm)</th>
                      <th className="py-3 px-4">Drape</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 font-mono text-xs">
                    {SIZE_GUIDE_DATA.apparel.map((row) => (
                      <tr key={row.size} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-4 font-semibold text-[#FAFAFA]">
                          {row.size}
                        </td>
                        <td className="py-3 px-4 text-[#A1A1AA]">{row.chest}</td>
                        <td className="py-3 px-4 text-[#A1A1AA]">{row.length}</td>
                        <td className="py-3 px-4 text-[#A1A1AA]">
                          {row.fitNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#A1A1AA] leading-relaxed">
                Player-spec match kits run slightly slimmer through the torso.
                Size up one for a relaxed streetwear drape.
              </p>
            </>
          ) : (
            <>
              <div className="overflow-x-auto border border-white/10">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/[0.04] text-[#A1A1AA] font-mono text-[11px] uppercase tracking-wider">
                      <th className="py-3 px-4">UK Size</th>
                      <th className="py-3 px-4">EU Size</th>
                      <th className="py-3 px-4">Foot Length (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 font-mono text-xs">
                    {SIZE_GUIDE_DATA.boots.map((row) => (
                      <tr key={row.uk} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-4 font-semibold text-[#FAFAFA]">
                          {row.uk}
                        </td>
                        <td className="py-3 px-4 text-[#A1A1AA]">{row.eu}</td>
                        <td className="py-3 px-4 text-[#A1A1AA]">{row.cm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#A1A1AA] leading-relaxed">
                Measure heel-to-toe against a wall wearing match socks. Speed
                boots feature a snug anatomical last.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
