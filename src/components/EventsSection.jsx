import React from 'react';
import { CalendarHeart, ArrowRight } from 'lucide-react';
import { EVENTS_LIST } from '../data/restaurantData';
import SafeImage from './SafeImage';

export default function EventsSection({ onSelectOccasion }) {
  const handlePlanEvent = (occasionValue) => {
    if (onSelectOccasion) {
      onSelectOccasion(occasionValue);
    }
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="events" className="py-20 sm:py-28 bg-[#181412] border-y border-[#C9A45C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.28em] text-[#C9A45C] font-semibold">
            Bespoke Gatherings on Mall Road
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EFE6]">
            Private Events &amp; Celebrations
          </h2>
          <p className="mt-4 text-[#B8AFA6] text-base sm:text-lg">
            From intimate candlelit anniversaries to spirited group parties in our split-level dining
            hall and D Lounge Bar, our hospitality team tailors menus and seating around your occasion.
          </p>
        </div>

        {/* 6 Event Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {EVENTS_LIST.map((event) => (
            <article
              key={event.title}
              className="group rounded-3xl overflow-hidden bg-[#211C19] border border-[#C9A45C]/20 hover:border-[#C9A45C]/50 shadow-card flex flex-col transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-52">
                <SafeImage
                  src={event.image}
                  alt={`${event.title} at Devicos Restaurant & D Lounge Bar`}
                  className="h-full w-full"
                  overlayClassName="bg-gradient-to-t from-[#211C19] via-[#0F0D0C]/30 to-transparent"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F0D0C]/85 backdrop-blur-md border border-[#C9A45C]/35 text-[11px] uppercase tracking-[0.16em] text-[#C9A45C] font-medium">
                  <CalendarHeart className="w-3 h-3" />
                  {event.tag}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#F5EFE6] group-hover:text-[#C9A45C] transition-colors">
                    {event.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#B8AFA6] leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#C9A45C]/15">
                  <button
                    type="button"
                    onClick={() => handlePlanEvent(event.occasionValue)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#181412] hover:bg-[#C9A45C] text-[#C9A45C] hover:text-[#0F0D0C] border border-[#C9A45C]/35 hover:border-[#C9A45C] text-sm font-semibold transition-all duration-200"
                  >
                    <span>Plan This Event</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
