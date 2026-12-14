import React from 'react';
import { Flame, Martini, CheckCircle2, ArrowUpRight } from 'lucide-react';
import SafeImage from './SafeImage';

const SHOWCASE_CARDS = [
  {
    id: 'multi-cuisine',
    subtitle: 'Culinary Craftsmanship',
    title: 'Multi-Cuisine Fine Dining',
    icon: Flame,
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Rich North Indian Mughlai curries, tandoori kebabs, and fresh naan at Devicos Shimla',
    description:
      'From slow-simmered Mughlai gravies and charcoal-kissed tandoori kebabs to smoking cast-iron sizzlers, wok-tossed Chinese favorites, and baked Continental comfort food—our kitchen cooks for every craving at the table.',
    highlights: [
      'Overnight slow-simmered Dal Makhani & rich Mughlai curries',
      'Signature cast-iron Veg & Chicken Sizzlers served piping hot',
      'Wok-seared Indo-Chinese platters, Continental bakes & quick bites',
      'Dedicated vegetarian, Jain-friendly & vegan preparations available',
    ],
    ctaLabel: 'Browse Dining Menu',
    ctaHref: '#menu',
  },
  {
    id: 'd-lounge-bar',
    subtitle: 'Spirited Mountain Evenings',
    title: 'D Lounge Bar',
    icon: Martini,
    image:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Handcrafted spiced cocktail in moody golden lighting at D Lounge Bar Shimla',
    description:
      'As dusk settles over Shimla’s deodar hills and Mall Road lanterns glow, step into D Lounge Bar—our cozy, dimly lit retreat designed for unhurried conversations, warm ambiance, and expertly balanced pours.',
    highlights: [
      'Handcrafted house cocktails & Himachal-inspired spiced infusions',
      'Curated Indian & imported red, white, and rosé wines',
      'Single malts, premium spirits, chilled draught & bottled beers',
      'Zero-proof artisanal mocktails paired with smoky bar platters',
    ],
    ctaLabel: 'Book Lounge Seating',
    ctaHref: '#booking',
  },
];

export default function DiningAndBar() {
  return (
    <section id="dining-bar" className="py-20 sm:py-28 bg-[#181412] border-y border-[#C9A45C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.28em] text-[#C9A45C] font-semibold">
            Two Distinct Experiences • One Iconic Roof
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EFE6]">
            Fine Dining &amp; D Lounge Bar
          </h2>
          <p className="mt-4 text-[#B8AFA6] text-base sm:text-lg">
            Designed with split-level charm so families can dine in relaxed comfort while evening
            revelers unwind in our intimate lounge bar sanctuary.
          </p>
        </div>

        {/* Two Showcase Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {SHOWCASE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className="group rounded-3xl overflow-hidden bg-[#211C19] border border-[#C9A45C]/20 hover:border-[#C9A45C]/50 shadow-card flex flex-col transition-all duration-300"
              >
                <div className="relative h-64 sm:h-72">
                  <SafeImage
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-full w-full"
                    overlayClassName="bg-gradient-to-t from-[#211C19] via-[#0F0D0C]/35 to-transparent"
                  />
                  <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F0D0C]/85 backdrop-blur-md border border-[#C9A45C]/35 text-xs uppercase tracking-[0.18em] text-[#C9A45C] font-medium">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{card.subtitle}</span>
                  </div>
                </div>

                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5EFE6] group-hover:text-[#C9A45C] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[#B8AFA6] text-sm sm:text-base leading-relaxed">
                      {card.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {card.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-[#F5EFE6]/90">
                          <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#C9A45C]/15">
                    <a
                      href={card.ctaHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#C9A45C] hover:text-[#DDBB77] transition-colors"
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
