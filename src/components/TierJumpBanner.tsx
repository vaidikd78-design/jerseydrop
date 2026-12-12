import { ArrowDownRight } from 'lucide-react';

interface TierCard {
  id: string;
  targetId: string;
  num: string;
  title: string;
  badge: string;
  isLive: boolean;
  subtitle: string;
}

const TIER_CARDS: TierCard[] = [
  {
    id: 'authentic',
    targetId: 'authentic-section',
    num: '01.',
    title: 'AUTHENTIC',
    badge: 'IN STOCK NOW',
    isLive: true,
    subtitle:
      'Matchday Jerseys (₹800), Jackets (From ₹2,299), Retros, Hoodies & Boots',
  },
  {
    id: 'dupes',
    targetId: 'dupes-section',
    num: '02.',
    title: 'DUPES',
    badge: 'COMING SOON',
    isLive: false,
    subtitle: 'Jerseys, Jackets, Hoodies & Boots',
  },
  {
    id: 'normal',
    targetId: 'normal-section',
    num: '03.',
    title: 'NORMAL',
    badge: 'COMING SOON',
    isLive: false,
    subtitle: 'Jerseys, Jackets, Hoodies & Boots',
  },
];

export function TierJumpBanner() {
  const scrollToSection = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label="Collection Tiers"
      className="border-b-2 border-[#0B0B0C] bg-[#F8F8F6]"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0B0B0C]">
        {TIER_CARDS.map((tier) => (
          <button
            key={tier.id}
            type="button"
            onClick={() => scrollToSection(tier.targetId)}
            className={`group text-left p-6 sm:p-8 transition-colors cursor-pointer flex flex-col justify-between gap-6 ${
              tier.isLive
                ? 'bg-[#F8F8F6] hover:bg-[#EFEFEA]'
                : 'bg-[#F2F2EE] hover:bg-[#E9E9E3]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 border border-[#0B0B0C] ${
                  tier.isLive
                    ? 'bg-[#C8FF00] text-[#0B0B0C]'
                    : 'bg-[#0B0B0C] text-[#F8F8F6]'
                }`}
              >
                {tier.badge}
              </span>
              <ArrowDownRight className="w-5 h-5 text-[#0B0B0C] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </div>

            <div>
              <h2 className="font-display-tight font-extrabold text-4xl sm:text-5xl text-[#0B0B0C] mb-2">
                <span className="font-mono text-2xl sm:text-3xl mr-2 text-[#0B0B0C]/60">
                  {tier.num}
                </span>
                {tier.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#0B0B0C]/75 leading-relaxed">
                {tier.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
