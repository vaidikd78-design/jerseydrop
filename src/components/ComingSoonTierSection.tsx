import { MessageCircle } from 'lucide-react';

interface ComingSoonTierSectionProps {
  variant: 'dupes' | 'normal';
}

const CATEGORIES = [
  'Jerseys — Coming Soon',
  'Jackets — Coming Soon',
  'Hoodies — Coming Soon',
  'Boots — Coming Soon',
];

export function ComingSoonTierSection({ variant }: ComingSoonTierSectionProps) {
  const isDupes = variant === 'dupes';

  const sectionId = isDupes ? 'dupes-section' : 'normal-section';
  const tierNum = isDupes ? '02 // TIER TWO' : '03 // TIER THREE';
  const heading = isDupes ? 'DUPES' : 'NORMAL';
  const subtitle = isDupes
    ? 'High-grade Dupe editions are currently being sourced for matchday & street rotation.'
    : 'Everyday budget-friendly Normal editions for daily training and casual wear are dropping soon.';
  const cardCopy = isDupes
    ? 'High-grade Dupe editions are currently being sourced. Request early access when stock lands.'
    : 'Everyday budget-friendly Normal editions for daily training and casual wear are dropping soon.';
  const whatsappUrl = isDupes
    ? 'https://wa.me/919211350050?text=Hi%20JERSEYDROP%2C%20notify%20me%20when%20DUPES%20drop!'
    : 'https://wa.me/919211350050?text=Hi%20JERSEYDROP%2C%20notify%20me%20when%20NORMAL%20editions%20drop!';

  return (
    <section
      id={sectionId}
      className={`border-t-2 border-[#0B0B0C] border-b border-[#E4E4E0] ${
        isDupes
          ? 'bg-[#EFEFEA] text-[#0B0B0C]'
          : 'bg-[#0B0B0C] text-[#F8F8F6]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Massive Section Header + Coming Soon Banner */}
        <div
          className={`pb-8 mb-8 border-b flex flex-col lg:flex-row lg:items-end justify-between gap-6 ${
            isDupes ? 'border-[#0B0B0C]/20' : 'border-[#F8F8F6]/20'
          }`}
        >
          <div>
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.16em] block mb-2 ${
                isDupes ? 'text-[#0B0B0C]/60' : 'text-[#C8FF00]'
              }`}
            >
              {tierNum}
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="font-display-tight font-extrabold text-5xl sm:text-7xl">
                {heading}
              </h2>
              <span
                className={`font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.16em] px-4 py-2 border ${
                  isDupes
                    ? 'bg-[#0B0B0C] text-[#C8FF00] border-[#0B0B0C]'
                    : 'bg-[#C8FF00] text-[#0B0B0C] border-[#C8FF00]'
                }`}
              >
                COMING SOON
              </span>
            </div>
            <p
              className={`mt-3 text-sm sm:text-base max-w-2xl ${
                isDupes ? 'text-[#0B0B0C]/75' : 'text-[#F8F8F6]/75'
              }`}
            >
              {subtitle}
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`h-12 px-6 font-mono text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2.5 border transition-colors self-start lg:self-auto ${
              isDupes
                ? 'bg-[#0B0B0C] text-[#F8F8F6] border-[#0B0B0C] hover:bg-[#C8FF00] hover:text-[#0B0B0C]'
                : 'bg-[#C8FF00] text-[#0B0B0C] border-[#C8FF00] hover:bg-[#F8F8F6]'
            }`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            Notify Me on WhatsApp (Desk 2)
          </a>
        </div>

        {/* 4-Card Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border ${
            isDupes ? 'border-[#0B0B0C]' : 'border-[#F8F8F6]/25'
          }`}
        >
          {CATEGORIES.map((categoryTitle, idx) => (
            <div
              key={categoryTitle}
              className={`p-6 flex flex-col justify-between gap-6 border-b sm:border-b-0 sm:border-r last:border-r-0 ${
                idx < 2 ? 'sm:border-b lg:border-b-0' : ''
              } ${
                isDupes
                  ? 'border-[#0B0B0C]/20 bg-[#F8F8F6]'
                  : 'border-[#F8F8F6]/15 bg-[#141416]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                      isDupes ? 'text-[#0B0B0C]/55' : 'text-[#F8F8F6]/55'
                    }`}
                  >
                    0{idx + 1} // {heading}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 ${
                      isDupes
                        ? 'bg-[#0B0B0C] text-[#F8F8F6]'
                        : 'bg-[#F8F8F6]/15 text-[#C8FF00]'
                    }`}
                  >
                    COMING SOON
                  </span>
                </div>

                <div
                  className={`py-8 px-4 border mb-5 text-center ${
                    isDupes
                      ? 'border-[#E4E4E0] bg-[#EFEFEA]'
                      : 'border-[#F8F8F6]/15 bg-[#0B0B0C]'
                  }`}
                >
                  <div className="font-display-tight font-extrabold text-3xl tracking-tight">
                    COMING SOON
                  </div>
                </div>

                <h3 className="font-display font-bold text-2xl uppercase tracking-tight mb-2">
                  {categoryTitle}
                </h3>
                <p
                  className={`text-xs leading-relaxed ${
                    isDupes ? 'text-[#0B0B0C]/70' : 'text-[#F8F8F6]/70'
                  }`}
                >
                  {cardCopy}
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`h-10 px-4 font-mono text-[11px] font-bold uppercase tracking-[0.1em] border flex items-center justify-center gap-2 transition-colors ${
                  isDupes
                    ? 'border-[#0B0B0C] text-[#0B0B0C] hover:bg-[#C8FF00]'
                    : 'border-[#F8F8F6]/40 text-[#F8F8F6] hover:bg-[#C8FF00] hover:text-[#0B0B0C] hover:border-[#C8FF00]'
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                Request on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
