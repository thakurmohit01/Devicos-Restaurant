import React from 'react';
import { Layers, Wine, Accessibility, Leaf, CreditCard, Award } from 'lucide-react';
import SafeImage from './SafeImage';

const AMENITIES = [
  {
    icon: Layers,
    title: 'Split-Level Seating',
    detail: 'Distinct dining tiers offering cozy booths & lively vantage points.',
  },
  {
    icon: Wine,
    title: 'Full D Lounge Bar',
    detail: 'Dedicated evening lounge pouring signature cocktails, wines & draughts.',
  },
  {
    icon: Accessibility,
    title: 'Family & Wheelchair Friendly',
    detail: 'High chairs for little ones plus wheelchair-accessible seating & restrooms.',
  },
  {
    icon: Leaf,
    title: 'Veg & Vegan Options',
    detail: 'Extensive vegetarian repertoire and customizable dairy-free vegan dishes.',
  },
];

export default function OurStory() {
  return (
    <section id="story" className="py-20 sm:py-28 bg-[#0F0D0C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Visual Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#C9A45C]/25 shadow-card group">
              <SafeImage
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85"
                alt="Dimly lit warm heritage dining interior at Devicos Shimla"
                className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]"
                overlayClassName="bg-gradient-to-t from-[#0F0D0C]/85 via-[#0F0D0C]/20 to-transparent"
              />

              {/* Heritage Overlay Plaque */}
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto bg-[#181412]/95 backdrop-blur-md border border-[#C9A45C]/35 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A45C]/15 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-bold text-[#F5EFE6]">55+ Years</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#C9A45C]">
                      On Shimla&apos;s Mall Road Since 1970
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Payment & Hospitality Pill */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#181412] border border-[#C9A45C]/15 text-xs text-[#B8AFA6]">
              <span className="inline-flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#C9A45C]" />
                Cards, UPI &amp; Contactless NFC Payments Accepted
              </span>
              <span className="text-[#C9A45C] font-medium">Near HPTDC Lift &amp; The Ridge</span>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.28em] text-[#C9A45C] font-semibold">
              Our Heritage • Since 1970
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EFE6] leading-tight">
              A Timeless Culinary Landmark in the Queen of Hills
            </h2>

            <div className="mt-6 space-y-4 text-[#B8AFA6] text-base leading-relaxed">
              <p>
                Since opening our doors at <strong className="text-[#F5EFE6] font-medium">5, Mall Road</strong> in 1970,{' '}
                <strong className="text-[#F5EFE6] font-medium">Devicos Restaurant &amp; D Lounge Bar</strong> has
                welcomed generations of Shimla residents, honeymooners, writers, and mountain travelers
                seeking warmth from the crisp Himalayan air.
              </p>
              <p>
                What began over five decades ago as a cherished Mall Road dining room has evolved into
                an intimate, dimly lit upscale sanctuary—where timeless old-world hospitality meets
                contemporary split-level architecture and a dedicated evening lounge bar.
              </p>
              <p>
                Whether you are gathering with family over smoky tandoori platters and sizzling cast-iron
                specialties after an afternoon walk from The Ridge, or unwinding over spiced cocktails
                at <span className="text-[#C9A45C] font-medium">D Lounge Bar</span>, every table is set
                with unhurried grace.
              </p>
            </div>

            {/* 4 Key Amenities Grid */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AMENITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#181412] border border-[#C9A45C]/15 hover:border-[#C9A45C]/40 transition-colors"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-[#211C19] text-[#C9A45C] border border-[#C9A45C]/20 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-base font-semibold text-[#F5EFE6]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#B8AFA6] leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
