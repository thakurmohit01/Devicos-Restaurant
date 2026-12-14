import React from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Footprints,
  MessageCircle,
  Instagram,
  Facebook,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';

export default function ContactFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0F0D0C] border-t border-[#C9A45C]/20 pb-20 lg:pb-0">
      {/* Main Contact & Map Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.28em] text-[#C9A45C] font-semibold">
                Visit Us in Shimla
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#F5EFE6]">
                Find Us on Mall Road
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#B8AFA6]">
                Centrally situated near Vijaya Bank on The Mall—steps away from Shimla&apos;s iconic
                promenade landmarks.
              </p>

              {/* Contact Cards */}
              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#181412] border border-[#C9A45C]/15">
                  <MapPin className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[#C9A45C] font-semibold">
                      Address
                    </h3>
                    <p className="mt-1 text-sm text-[#F5EFE6] leading-relaxed">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#181412] border border-[#C9A45C]/15">
                  <Phone className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[#C9A45C] font-semibold">
                      Reservations &amp; Inquiries
                    </h3>
                    <p className="text-sm text-[#F5EFE6]">
                      Mobile / WhatsApp:{' '}
                      <a
                        href={`tel:${BUSINESS_INFO.mobileDial}`}
                        className="text-[#C9A45C] hover:underline font-medium"
                      >
                        {BUSINESS_INFO.mobileDisplay}
                      </a>
                    </p>
                    <p className="text-sm text-[#F5EFE6]">
                      Landline:{' '}
                      <a
                        href={`tel:${BUSINESS_INFO.landlineDial}`}
                        className="text-[#C9A45C] hover:underline font-medium"
                      >
                        {BUSINESS_INFO.landlineDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#181412] border border-[#C9A45C]/15">
                  <Clock className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[#C9A45C] font-semibold">
                      Opening Hours
                    </h3>
                    <p className="mt-1 text-sm text-[#F5EFE6]">{BUSINESS_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pedestrian Access Note */}
            <div className="p-5 rounded-2xl bg-[#211C19] border border-[#C9A45C]/35">
              <div className="flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-[#C9A45C]/15 text-[#C9A45C] shrink-0">
                  <Footprints className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#C9A45C]">
                    Mall Road Visitor Access Note
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#F5EFE6]/90 leading-relaxed">
                    {BUSINESS_INFO.visitorNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Embedded Google Map */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] rounded-3xl overflow-hidden border border-[#C9A45C]/25 bg-[#181412] shadow-card">
              <iframe
                title="Google Map Location of Devicos Restaurant & D Lounge Bar, Mall Road, Shimla"
                src="https://maps.google.com/maps?q=Devicos%20Restaurant%20%26%20D%20Lounge%20Bar%2C%205%20Mall%20Road%2C%20Shimla%2C%20Himachal%20Pradesh%20171001&t=&z=17&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter contrast-105"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-[#B8AFA6]">
              <span>Landmark: Opposite / Near Vijaya Bank, The Mall, Shimla 171001</span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Devicos+Restaurant+%26+D+Lounge+Bar+Mall+Road+Shimla"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C9A45C] hover:text-[#DDBB77] font-medium"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Brand & Copyright Bar */}
      <div className="border-t border-[#C9A45C]/15 bg-[#181412]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-serif text-xl font-bold tracking-[0.2em] text-[#F5EFE6]">
              DEVICOS <span className="text-xs font-sans tracking-[0.22em] text-[#C9A45C] uppercase ml-1">Est. 1970</span>
            </p>
            <p className="mt-1 text-xs text-[#B8AFA6]">
              &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#B8AFA6]">
            <a href="#story" className="hover:text-[#C9A45C] transition-colors">
              Our Story
            </a>
            <a href="#dining-bar" className="hover:text-[#C9A45C] transition-colors">
              Dining &amp; Bar
            </a>
            <a href="#menu" className="hover:text-[#C9A45C] transition-colors">
              Menu
            </a>
            <a href="#events" className="hover:text-[#C9A45C] transition-colors">
              Private Events
            </a>
            <a href="#booking" className="hover:text-[#C9A45C] transition-colors">
              Book a Table
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Devicos on WhatsApp"
              className="p-2.5 rounded-full bg-[#211C19] border border-[#C9A45C]/25 text-[#F5EFE6] hover:text-[#C9A45C] hover:border-[#C9A45C] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/explore/locations/258845059/devicos-restaurant-bar-shimla/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Devicos on Instagram"
              className="p-2.5 rounded-full bg-[#211C19] border border-[#C9A45C]/25 text-[#F5EFE6] hover:text-[#C9A45C] hover:border-[#C9A45C] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/search/top?q=devicos%20shimla"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Devicos on Facebook"
              className="p-2.5 rounded-full bg-[#211C19] border border-[#C9A45C]/25 text-[#F5EFE6] hover:text-[#C9A45C] hover:border-[#C9A45C] transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Floating Mobile Click-to-Call & WhatsApp Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#181412]/95 backdrop-blur-md border-t border-[#C9A45C]/30 px-3 py-2.5 shadow-2xl">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={`tel:${BUSINESS_INFO.mobileDial}`}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#211C19] border border-[#C9A45C]/40 text-[#F5EFE6] font-semibold text-xs active:scale-95 transition-transform"
          >
            <Phone className="w-3.5 h-3.5 text-[#C9A45C]" />
            <span>Call Now</span>
          </a>
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello Devicos Restaurant & D Lounge Bar, I would like to inquire about table availability.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-semibold text-xs active:scale-95 transition-transform"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
