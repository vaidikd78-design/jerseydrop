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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040811]/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#0B1324] text-[#F8FAFC] border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00E5FF] block">
              JERSEYDROP // FIT MATRIX
            </span>
            <h2 className="font-editorial font-bold text-xl uppercase tracking-tight">
              Size Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Size Guide"
            className="w-8 h-8 border border-white/15 hover:border-[#00E5FF] flex items-center justify-center text-slate-300 hover:text-[#00E5FF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Switcher Tabs */}
        <div className="grid grid-cols-2 border-b border-white/10">
          <button
            type="button"
            onClick={() => setTab('apparel')}
            className={`py-3 text-xs uppercase tracking-widest font-bold border-r border-white/10 transition-colors cursor-pointer ${
              tab === 'apparel'
                ? 'bg-[#00E5FF] text-[#070D19]'
                : 'bg-[#0E172A] text-slate-300 hover:text-[#F8FAFC]'
            }`}
          >
            Jerseys / Retros / Jackets
          </button>
          <button
            type="button"
            onClick={() => setTab('boots')}
            className={`py-3 text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer ${
              tab === 'boots'
                ? 'bg-[#00E5FF] text-[#070D19]'
                : 'bg-[#0E172A] text-slate-300 hover:text-[#F8FAFC]'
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
                    <tr className="bg-[#0E172A] text-[#00E5FF] font-mono text-[11px] uppercase tracking-wider">
                      <th className="py-3 px-4">Size</th>
                      <th className="py-3 px-4">Chest (in)</th>
                      <th className="py-3 px-4">Length (cm)</th>
                      <th className="py-3 px-4">Drape</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 font-mono text-xs">
                    {SIZE_GUIDE_DATA.apparel.map((row) => (
                      <tr key={row.size} className="hover:bg-white/[0.03]">
                        <td className="py-3 px-4 font-bold text-[#F8FAFC]">
                          {row.size}
                        </td>
                        <td className="py-3 px-4 text-slate-300">{row.chest}</td>
                        <td className="py-3 px-4 text-slate-300">{row.length}</td>
                        <td className="py-3 px-4 text-slate-300">
                          {row.fitNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 font-mono text-[11px] text-slate-400 leading-relaxed">
                Player-spec match kits run slightly slimmer through the torso.
                Size up one for a relaxed streetwear drape.
              </p>
            </>
          ) : (
            <>
              <div className="overflow-x-auto border border-white/10">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0E172A] text-[#00E5FF] font-mono text-[11px] uppercase tracking-wider">
                      <th className="py-3 px-4">UK Size</th>
                      <th className="py-3 px-4">EU Size</th>
                      <th className="py-3 px-4">Foot Length (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 font-mono text-xs">
                    {SIZE_GUIDE_DATA.boots.map((row) => (
                      <tr key={row.uk} className="hover:bg-white/[0.03]">
                        <td className="py-3 px-4 font-bold text-[#F8FAFC]">
                          {row.uk}
                        </td>
                        <td className="py-3 px-4 text-slate-300">{row.eu}</td>
                        <td className="py-3 px-4 text-slate-300">{row.cm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 font-mono text-[11px] text-slate-400 leading-relaxed">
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
