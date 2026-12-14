import React, { useState, useEffect } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Loader2,
  MessageCircle,
  RotateCcw,
  AlertCircle,
  PhoneCall,
  Info,
} from 'lucide-react';
import {
  BOOKING_TIME_SLOTS,
  BUSINESS_INFO,
  GUEST_COUNT_OPTIONS,
  OCCASION_OPTIONS,
  SEATING_PREFERENCES,
} from '../data/restaurantData';

/**
 * Fallback Google Apps Script Web App URL.
 * Prefer setting VITE_GOOGLE_SCRIPT_URL in your .env file (see GOOGLE_SHEETS_SETUP.md).
 */
const GOOGLE_SCRIPT_URL = '';

function getLocalTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function generateBookingRef() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `DEV-${code}`;
}

function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function BookingForm({ selectedOccasion }) {
  const todayISO = getLocalTodayISO();

  const initialFormState = {
    name: '',
    phone: '',
    email: '',
    date: todayISO,
    time: '7:30 PM',
    guests: '2 Guests',
    seating: 'Main Dining Hall',
    occasion: 'Casual Dining',
    specialRequests: '',
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Sync occasion when user clicks "Plan This Event" in EventsSection
  useEffect(() => {
    const occasionVal =
      typeof selectedOccasion === 'object' ? selectedOccasion?.value : selectedOccasion;
    if (occasionVal && OCCASION_OPTIONS.includes(occasionVal)) {
      setConfirmedBooking(null);
      setFormData((prev) => ({
        ...prev,
        occasion: occasionVal,
      }));
    }
  }, [selectedOccasion]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      // Allow digits only up to 10 digits for clean +91 input
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
      if (errors.phone) {
        setErrors((prev) => ({ ...prev, phone: '' }));
      }
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.date) {
      nextErrors.date = 'Please select a reservation date.';
    } else if (formData.date < todayISO) {
      nextErrors.date = 'Reservation date cannot be in the past.';
    }

    if (!formData.time) {
      nextErrors.time = 'Please select a preferred time.';
    }

    if (!formData.guests) {
      nextErrors.guests = 'Please select number of guests.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const bookingRef = generateBookingRef();
    const payload = {
      timestamp: new Date().toISOString(),
      bookingRef,
      name: formData.name.trim(),
      phone: `+91-${formData.phone}`,
      email: formData.email.trim() || 'Not provided',
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      seating: formData.seating,
      occasion: formData.occasion,
      specialRequests: formData.specialRequests.trim() || 'None',
    };

    const scriptEndpoint = (
      import.meta.env.VITE_GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL
    ).trim();

    try {
      if (scriptEndpoint) {
        try {
          // Using text/plain;charset=utf-8 avoids CORS preflight rejection on Google Apps Script Web Apps
          const response = await fetch(scriptEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify(payload),
          });

          if (!response.ok && response.type !== 'opaque') {
            throw new Error(`Server responded with status ${response.status}`);
          }
        } catch (corsOrNetworkErr) {
          // Fallback to no-cors mode if browser blocks Apps Script redirect headers
          await fetch(scriptEndpoint, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify(payload),
          });
        }
      } else {
        // Graceful preview delay when VITE_GOOGLE_SCRIPT_URL is not yet configured
        await new Promise((resolve) => setTimeout(resolve, 650));
      }

      setConfirmedBooking({
        ...payload,
        sheetConnected: Boolean(scriptEndpoint),
      });
    } catch (err) {
      setSubmitError(
        'We could not reach the reservation server at this moment. Please try again or call/WhatsApp us directly at +91-9816285000.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setSubmitError('');
    setErrors({});
    setFormData(initialFormState);
  };

  const buildWhatsAppUrl = (booking) => {
    const lines = [
      `Hello Devicos Restaurant & D Lounge Bar,`,
      `I would like to confirm my table reservation:`,
      ``,
      `*Booking Ref:* ${booking.bookingRef}`,
      `*Name:* ${booking.name}`,
      `*Date:* ${formatReadableDate(booking.date)} (${booking.date})`,
      `*Time:* ${booking.time}`,
      `*Guests:* ${booking.guests}`,
      `*Seating:* ${booking.seating}`,
      `*Occasion:* ${booking.occasion}`,
    ];

    if (booking.specialRequests && booking.specialRequests !== 'None') {
      lines.push(`*Notes:* ${booking.specialRequests}`);
    }

    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const isLargeGroup = formData.guests === '12+ Guests (Large Group / Event)';

  return (
    <section id="booking" className="py-20 sm:py-28 bg-[#0F0D0C] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.28em] text-[#C9A45C] font-semibold">
            Table Reservations • Mall Road, Shimla
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EFE6]">
            Reserve Your Table
          </h2>
          <p className="mt-3 text-[#B8AFA6] text-base">
            Book your table for lunch, evening sizzlers, or cocktails at D Lounge Bar. Open daily
            from 10:30 AM to 10:30 PM.
          </p>
        </div>

        {/* Form or Confirmation Card */}
        <div className="mt-12 rounded-3xl bg-[#181412] border border-[#C9A45C]/25 shadow-card p-6 sm:p-10">
          {confirmedBooking ? (
            <div className="py-2">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <span className="mt-4 text-xs uppercase tracking-[0.25em] text-[#C9A45C] font-semibold">
                  Reservation Request Received
                </span>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#F5EFE6]">
                  We Look Forward to Hosting You
                </h3>
                <p className="mt-2 text-sm text-[#B8AFA6] max-w-md">
                  Your reservation details have been logged. Please keep your booking reference handy
                  or send a quick one-tap WhatsApp confirmation to our Mall Road desk.
                </p>

                {/* Booking Reference Pill */}
                <div className="mt-6 px-6 py-3 rounded-2xl bg-[#211C19] border border-[#C9A45C]/45">
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[#B8AFA6]">
                    Booking Reference
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-[#C9A45C]">
                    {confirmedBooking.bookingRef}
                  </span>
                </div>
              </div>

              {/* Submitted Details Grid */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#120F0E] border border-[#C9A45C]/15 rounded-2xl p-5 sm:p-6 text-sm">
                <div>
                  <span className="text-xs text-[#B8AFA6] block">Guest Name</span>
                  <span className="font-medium text-[#F5EFE6]">{confirmedBooking.name}</span>
                </div>
                <div>
                  <span className="text-xs text-[#B8AFA6] block">Mobile Number</span>
                  <span className="font-medium text-[#F5EFE6]">{confirmedBooking.phone}</span>
                </div>
                <div>
                  <span className="text-xs text-[#B8AFA6] block">Date &amp; Preferred Time</span>
                  <span className="font-medium text-[#F5EFE6]">
                    {formatReadableDate(confirmedBooking.date)} at {confirmedBooking.time}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#B8AFA6] block">Party Size</span>
                  <span className="font-medium text-[#F5EFE6]">{confirmedBooking.guests}</span>
                </div>
                <div>
                  <span className="text-xs text-[#B8AFA6] block">Seating Preference</span>
                  <span className="font-medium text-[#F5EFE6]">{confirmedBooking.seating}</span>
                </div>
                <div>
                  <span className="text-xs text-[#B8AFA6] block">Occasion</span>
                  <span className="font-medium text-[#F5EFE6]">{confirmedBooking.occasion}</span>
                </div>
                {confirmedBooking.email !== 'Not provided' && (
                  <div className="sm:col-span-2">
                    <span className="text-xs text-[#B8AFA6] block">Email Address</span>
                    <span className="font-medium text-[#F5EFE6]">{confirmedBooking.email}</span>
                  </div>
                )}
                {confirmedBooking.specialRequests !== 'None' && (
                  <div className="sm:col-span-2">
                    <span className="text-xs text-[#B8AFA6] block">
                      Special Requests / Dietary Notes
                    </span>
                    <span className="font-medium text-[#F5EFE6]">
                      {confirmedBooking.specialRequests}
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={buildWhatsAppUrl(confirmedBooking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#C9A45C]/40 hover:border-[#C9A45C] bg-[#211C19] text-[#F5EFE6] font-medium text-sm transition-colors"
                >
                  <RotateCcw className="w-4 h-4 text-[#C9A45C]" />
                  <span>Make Another Reservation</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {submitError && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-sm">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs uppercase tracking-[0.16em] text-[#B8AFA6] font-semibold mb-2"
                  >
                    Full Name <span className="text-[#C9A45C]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rajeshwar Verma"
                    className="input-luxury"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                </div>

                {/* Mobile Number (+91 prefix) */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs uppercase tracking-[0.16em] text-[#B8AFA6] font-semibold mb-2"
                  >
                    Mobile Number <span className="text-[#C9A45C]">*</span>
                  </label>
                  <div className="flex rounded-xl overflow-hidden border border-[#C9A45C]/25 focus-within:border-[#C9A45C] focus-within:ring-1 focus-within:ring-[#C9A45C]/50 bg-[#120F0E] transition-colors">
                    <span className="inline-flex items-center px-3.5 bg-[#211C19] text-[#C9A45C] text-sm font-semibold border-r border-[#C9A45C]/20 select-none">
                      +91
                    </span>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      autoComplete="tel-national"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="98162 85000"
                      className="w-full bg-transparent px-4 py-3 text-[#F5EFE6] placeholder-[#B8AFA6]/50 focus:outline-none"
                    />
                  </div>
                  {errors.phone && <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>}
                </div>

                {/* Email Address (Optional) */}
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs uppercase tracking-[0.16em] text-[#B8AFA6] font-semibold mb-2"
                  >
                    Email Address <span className="text-[#B8AFA6]/60 normal-case">(Optional)</span>
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="input-luxury"
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                </div>

                {/* Reservation Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs uppercase tracking-[0.16em] text-[#B8AFA6] font-semibold mb-2"
                  >
                    Reservation Date <span className="text-[#C9A45C]">*</span>
                  </label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    required
                    min={todayISO}
                    value={formData.date}
                    onChange={handleChange}
                    className="input-luxury"
                  />
                  {errors.date && <p className="mt-1.5 text-xs text-rose-400">{errors.date}</p>}
                </div>

                {/* Preferred Time */}
                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-xs uppercase tracking-[0.16em] text-[#B8AFA6] font-semibold mb-2"
                  >
                    Preferred Time <span className="text-[#C9A45C]">*</span>
                  </label>
                  <select
                    id="booking-time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="input-luxury"
                  >
                    {BOOKING_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot} className="bg-[#181412] text-[#F5EFE6]">
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.time && <p className="mt-1.5 text-xs text-rose-400">{errors.time}</p>}
                </div>

                {/* Number of Guests */}
                <div>
                  <label
                    htmlFor="booking-guests"
                    className="block text-xs uppercase tracking-[0.16em] text-[#B8AFA6] font-semibold mb-2"
                  >
                    Number of Guests <span className="text-[#C9A45C]">*</span>
                  </label>
                  <select
                    id="booking-guests"
                    name="guests"
                    required
                    value={formData.guests}
                    onChange={handleChange}
                    className="input-luxury"
                  >
                    {GUEST_COUNT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#181412] text-[#F5EFE6]">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {isLargeGroup && (
                    <p className="mt-2 flex items-start gap-1.5 text-xs text-[#C9A45C] bg-[#C9A45C]/10 border border-[#C9A45C]/25 rounded-lg px-3 py-2">
                      <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>
                        For groups of 12+ guests, our hospitality team will call you shortly to
                        confirm tailored split-level or lounge group seating.
                      </span>
                    </p>
                  )}
                </div>

                {/* Seating Preference */}
                <div>
                  <label
                    htmlFor="booking-seating"
                    className="block text-xs uppercase tracking-[0.16em] text-[#B8AFA6] font-semibold mb-2"
                  >
                    Seating Preference
                  </label>
                  <select
                    id="booking-seating"
                    name="seating"
                    value={formData.seating}
                    onChange={handleChange}
                    className="input-luxury"
                  >
                    {SEATING_PREFERENCES.map((pref) => (
                      <option key={pref} value={pref} className="bg-[#181412] text-[#F5EFE6]">
                        {pref}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Occasion */}
                <div>
                  <label
                    htmlFor="booking-occasion"
                    className="block text-xs uppercase tracking-[0.16em] text-[#B8AFA6] font-semibold mb-2"
                  >
                    Occasion
                  </label>
                  <select
                    id="booking-occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className="input-luxury"
                  >
                    {OCCASION_OPTIONS.map((occ) => (
                      <option key={occ} value={occ} className="bg-[#181412] text-[#F5EFE6]">
                        {occ}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Special Requests / Dietary Notes */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="booking-requests"
                    className="block text-xs uppercase tracking-[0.16em] text-[#B8AFA6] font-semibold mb-2"
                  >
                    Special Requests / Dietary Notes{' '}
                    <span className="text-[#B8AFA6]/60 normal-case">(Optional)</span>
                  </label>
                  <textarea
                    id="booking-requests"
                    name="specialRequests"
                    rows={3}
                    value={formData.specialRequests}
                    onChange={handleChange}
                    placeholder="Let us know if you need a high chair, wheelchair-accessible table, vegan/Jain preparation, or a birthday cake arrangement..."
                    className="input-luxury resize-none"
                  />
                </div>
              </div>

              {/* Submit Bar */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#C9A45C]/15">
                <p className="text-xs text-[#B8AFA6] flex items-center gap-2">
                  <PhoneCall className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                  <span>
                    Prefer booking by phone? Call{' '}
                    <a
                      href={`tel:${BUSINESS_INFO.mobileDial}`}
                      className="text-[#C9A45C] hover:underline font-medium"
                    >
                      {BUSINESS_INFO.mobileDisplay}
                    </a>
                  </span>
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#C9A45C] hover:bg-[#DDBB77] disabled:opacity-60 disabled:cursor-not-allowed text-[#0F0D0C] font-semibold text-base px-8 py-4 rounded-full shadow-gold transition-all duration-300"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Confirming Reservation...</span>
                    </>
                  ) : (
                    <>
                      <CalendarCheck className="w-5 h-5" />
                      <span>Complete Reservation</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
