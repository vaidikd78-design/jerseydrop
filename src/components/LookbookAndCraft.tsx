import { Ruler } from 'lucide-react';
import { SIZE_GUIDE_DATA } from '../data/catalog';

interface LookbookAndCraftProps {
  onOpenSizeGuide: () => void;
}

export function LookbookAndCraft({ onOpenSizeGuide }: LookbookAndCraftProps) {
  return (
    <section className="border-b border-white/10 bg-[#09090B] text-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] mb-2">
              SPECIFICATION // CONSTRUCTION &amp; SIZING
            </p>
            <h2 className="font-editorial font-semibold text-3xl sm:text-4xl tracking-[-0.02em]">
              CRAFT &amp; FIT NOTES
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="h-10 px-5 border border-white/15 hover:border-white/40 text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Ruler className="w-4 h-4" />
            Size Guide
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SIZE_GUIDE_DATA.craftNotes.map((note) => (
            <div key={note.code} className="space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA] block">
                {note.code}
              </span>
              <h3 className="text-base font-semibold tracking-tight text-[#FAFAFA]">
                {note.title}
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {note.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
