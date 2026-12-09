import { ArrowUpRight, Ruler } from 'lucide-react';
import {
  LOOKBOOK_FRAMES,
  PRODUCTS,
  SIZE_GUIDE_DATA,
  type Product,
} from '../data/catalog';

interface LookbookAndCraftProps {
  onSelectProduct: (product: Product) => void;
  onOpenSizeGuide: () => void;
}

export function LookbookAndCraft({
  onSelectProduct,
  onOpenSizeGuide,
}: LookbookAndCraftProps) {
  return (
    <>
      {/* Editorial Lookbook Strip */}
      <section className="border-b border-[#E4E4E0] bg-[#F8F8F6]">
        <div className="max-w-[1440px] mx-auto">
          <div className="px-4 sm:px-6 lg:px-8 py-6 border-b border-[#E4E4E0] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0B0B0C]/60 block mb-1">
                EDITORIAL // ON THE PITCH &amp; STREET
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight">
                DELHI NCR LOOKBOOK
              </h2>
            </div>
            <span className="font-mono text-xs text-[#0B0B0C]/65">
              TAP ANY FRAME TO INSPECT SPEC
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-[#E4E4E0]">
            {LOOKBOOK_FRAMES.map((frame) => {
              const linkedProduct = PRODUCTS.find((p) => p.id === frame.productId);
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => linkedProduct && onSelectProduct(linkedProduct)}
                  className="group text-left border-r border-b lg:border-b-0 border-[#E4E4E0] bg-[#F8F8F6] hover:bg-[#EFEFEA] transition-colors cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141416] border-b border-[#E4E4E0]">
                    <img
                      src={frame.image}
                      alt={frame.caption}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-[#0B0B0C]/85 text-[#F8F8F6] font-mono text-[10px] uppercase tracking-wider px-2 py-0.5">
                      {frame.location}
                    </span>
                  </div>
                  <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0B0B0C]/55">
                      {frame.code}
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-[#0B0B0C] leading-snug">
                      {frame.caption}
                    </p>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider font-semibold text-[#0B0B0C] pt-1">
                      Inspect Kit <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Craft & Fit + Size Guide Trigger */}
      <section className="border-b border-[#E4E4E0] bg-[#F8F8F6]">
        <div className="max-w-[1440px] mx-auto">
          <div className="px-4 sm:px-6 lg:px-8 py-6 border-b border-[#E4E4E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0B0B0C]/60 block mb-1">
                SPECIFICATION // CONSTRUCTION &amp; SIZING
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight">
                CRAFT &amp; FIT NOTES
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="h-10 px-5 border border-[#0B0B0C] bg-[#0B0B0C] text-[#F8F8F6] hover:bg-[#C8FF00] hover:text-[#0B0B0C] font-mono text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Ruler className="w-4 h-4" />
              OPEN INTERACTIVE SIZE GUIDE
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E4E0]">
            {SIZE_GUIDE_DATA.craftNotes.map((note) => (
              <div key={note.code} className="p-6 sm:p-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B0B0C]/55 block mb-2">
                  {note.code}
                </span>
                <h3 className="font-display font-bold text-2xl uppercase tracking-tight mb-3">
                  {note.title}
                </h3>
                <p className="text-sm text-[#0B0B0C]/75 leading-relaxed">
                  {note.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
