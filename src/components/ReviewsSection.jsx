import React from 'react';
import { Star, Quote } from 'lucide-react';
import { GUEST_REVIEWS } from '../data/restaurantData';

export default function ReviewsSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#181412] border-t border-[#C9A45C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.28em] text-[#C9A45C] font-semibold">
            Words From Our Guests
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EFE6]">
            Cherished Memories on The Mall
          </h2>
          <p className="mt-4 text-[#B8AFA6] text-base sm:text-lg">
            Decades of glowing evenings, sizzling platters, and warm Himachali hospitality shared
            by families, locals, and travelers alike.
          </p>
        </div>

        {/* Review Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {GUEST_REVIEWS.map((review) => (
            <article
              key={review.name}
              className="p-7 sm:p-8 rounded-3xl bg-[#211C19] border border-[#C9A45C]/20 hover:border-[#C9A45C]/45 transition-all duration-300 flex flex-col justify-between relative"
            >
              <Quote className="w-10 h-10 text-[#C9A45C]/15 absolute top-6 right-6" />

              <div>
                {/* 5 Gold Stars */}
                <div className="flex items-center gap-1 text-[#C9A45C]" aria-label="5 out of 5 stars">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#C9A45C]" />
                  ))}
                </div>

                <blockquote className="mt-4 text-[#F5EFE6]/90 text-base leading-relaxed italic font-serif">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-5 border-t border-[#C9A45C]/15 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-[#F5EFE6] text-sm">{review.name}</p>
                  <p className="text-xs text-[#B8AFA6]">{review.origin}</p>
                </div>
                <span className="text-[11px] px-3 py-1 rounded-full bg-[#181412] border border-[#C9A45C]/25 text-[#C9A45C] font-medium">
                  {review.visitType}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
