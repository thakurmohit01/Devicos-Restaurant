import React, { useState } from 'react';
import { Clock, MapPin, UtensilsCrossed, Sparkles, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=85';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#0F0D0C]"
    >
      {/* Background Photo + Warm Atmospheric Overlays */}
      <div className="absolute inset-0 z-0">
        {!imgError ? (
          <img
            src={HERO_IMAGE}
            alt="Warm moody interior ambiance of Devicos Restaurant & D Lounge Bar on Mall Road, Shimla"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center scale-105"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,_rgba(201,164,92,0.18),_#181412_55%,_#0F0D0C_100%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0D0C]/85 via-[#0F0D0C]/70 to-[#0F0D0C]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_10%,_#0F0D0C_95%)] opacity-75" />
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24 my-auto text-center">
        {/* Heritage Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C9A45C]/40 bg-[#181412]/80 backdrop-blur-sm mb-7">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A45C]" />
          <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C9A45C] font-medium">
            Est. 1970 • Mall Road, Shimla
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5EFE6] leading-[1.12]">
          Fifty Years of Heritage Dining{' '}
          <span className="block sm:inline italic font-normal text-[#C9A45C]">
            &amp; Spirited Evenings
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-[#B8AFA6] leading-relaxed font-light">
          Step off Shimla&apos;s historic Mall Road into warm split-level elegance. Savor time-honored
          North Indian &amp; Mughlai classics, smoking cast-iron sizzlers, global comfort dishes, and
          handcrafted cocktails at <span className="text-[#F5EFE6] font-medium">D Lounge Bar</span>.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#booking"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#C9A45C] hover:bg-[#DDBB77] text-[#0F0D0C] font-semibold text-base px-8 py-4 rounded-full shadow-gold transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>Reserve a Table</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#C9A45C]/45 hover:border-[#C9A45C] bg-[#181412]/70 hover:bg-[#211C19] text-[#F5EFE6] font-medium text-base px-8 py-4 rounded-full backdrop-blur-sm transition-all duration-300"
          >
            <span>Explore Menu</span>
          </a>
        </div>
      </div>

      {/* Bottom Info Strip */}
      <div className="relative z-10 border-t border-[#C9A45C]/20 bg-[#181412]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-[#C9A45C]/15">
            <div className="flex items-center gap-3.5 pt-1 md:pt-0">
              <div className="p-2.5 rounded-xl bg-[#211C19] border border-[#C9A45C]/25 text-[#C9A45C] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A45C] font-semibold">
                  Daily Hours
                </p>
                <p className="text-sm text-[#F5EFE6] font-medium">10:30 AM – 10:30 PM (All Days)</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:pl-6">
              <div className="p-2.5 rounded-xl bg-[#211C19] border border-[#C9A45C]/25 text-[#C9A45C] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A45C] font-semibold">
                  Iconic Location
                </p>
                <p className="text-sm text-[#F5EFE6] font-medium">
                  5, Mall Road (Near Vijaya Bank), Shimla
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:pl-6">
              <div className="p-2.5 rounded-xl bg-[#211C19] border border-[#C9A45C]/25 text-[#C9A45C] shrink-0">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A45C] font-semibold">
                  Dining &amp; Spirits
                </p>
                <p className="text-sm text-[#F5EFE6] font-medium">
                  Multi-Cuisine Kitchen + Full D Lounge Bar
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
