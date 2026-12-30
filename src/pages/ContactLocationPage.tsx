import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  AlertCircle,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantConfig';
import type { ClosingNotice } from '../types';
import { SatelliteMap } from '../components/SatelliteMap';

interface ContactLocationPageProps {
  closingNotice: ClosingNotice;
}

interface ReservationForm {
  name: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  guests: string;
  notes: string;
}

const TIME_SLOTS = [
  'Lunch · 12:00 PM',
  'Lunch · 1:00 PM',
  'Lunch · 2:00 PM',
  'Dinner · 6:30 PM',
  'Dinner · 7:30 PM',
  'Dinner · 8:30 PM',
  'Dinner · 9:30 PM',
];

function isMonday(dateString: string): boolean {
  if (!dateString) return false;
  const [y, m, d] = dateString.split('-').map(Number);
  if (!y || !m || !d) return false;
  const dt = new Date(y, m - 1, d);
  return dt.getDay() === 1;
}

export function ContactLocationPage({ closingNotice }: ContactLocationPageProps) {
  const [form, setForm] = useState<ReservationForm>({
    name: '',
    phone: '',
    email: '',
    date: '',
    timeSlot: 'Dinner · 7:30 PM',
    guests: '4',
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ReservationForm | null>(null);

  const selectedDateIsMonday = isMonday(form.date);

  const whatsappGeneralUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    RESTAURANT_INFO.whatsappDefaultMessage
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError('Please enter your name so our team knows who to expect.');
      return;
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address or leave the field blank.');
      return;
    }

    if (!form.date) {
      setError('Please choose a preferred dining date.');
      return;
    }

    if (isMonday(form.date)) {
      setError(
        'We are closed on Mondays. Please select any day from Tuesday to Sunday.'
      );
      return;
    }

    setSubmitted({ ...form });
  };

  const whatsappBookingUrl = submitted
    ? `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
        `Hello Jess Family Restaurant,\nI would like to confirm a table reservation:\nName: ${submitted.name}\nPhone: ${submitted.phone}\nDate: ${submitted.date}\nTime: ${submitted.timeSlot}\nGuests: ${submitted.guests}${
          submitted.notes ? `\nNotes: ${submitted.notes}` : ''
        }`
      )}`
    : whatsappGeneralUrl;

  return (
    <div>
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-16">
        <p className="text-xs font-semibold tracking-wider text-[#A97722] dark:text-[#DFB45E]">
          Contact &amp; Location
        </p>
        <div className="mt-2 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1
              className="font-display font-semibold tracking-tight text-[#153D30] dark:text-[#F4EFE4] leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
            >
              Visit Us in Verna or Reserve a Table
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#52574F] dark:text-[#B8B3A5] leading-relaxed">
              Use the extra zoomed-in satellite map below to spot our entrance behind the JCB showroom in Cortalim, or send your table inquiry directly to our team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={RESTAURANT_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] dark:hover:bg-[#266A54] text-[#FAF6EE] text-sm font-semibold whitespace-nowrap transition-colors"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-2 h-11 px-4 rounded-lg border border-[#CFC1A7] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] hover:border-[#153D30] dark:hover:border-[#DFB45E] text-[#1E211E] dark:text-[#F4EFE4] text-sm font-semibold whitespace-nowrap transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#153D30] dark:text-[#DFB45E]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-Width Extra Zoomed-In Satellite View Google Map */}
      <section aria-label="Full-width satellite map" className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto">
          <SatelliteMap
            heightClassName="h-[360px] sm:h-[440px] lg:h-[500px]"
            title="Full-width Satellite Map of Jess Family Restaurant at 15.366457, 73.9239858"
          />
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#52574F] dark:text-[#B8B3A5]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#A97722] dark:text-[#DFB45E]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.address}</span>
            </span>
            <span className="tabular-nums">
              Coordinates: {RESTAURANT_INFO.coordinates.lat}, {RESTAURANT_INFO.coordinates.lng} · Satellite Zoom 20×
            </span>
          </div>
        </div>
      </section>

      {/* Contact Details + Reservation Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Details & Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#153D30] dark:text-[#F4EFE4]">
                Location &amp; Direct Contact
              </h2>

              <dl className="mt-5 space-y-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#A97722] dark:text-[#DFB45E]">
                    Address
                  </dt>
                  <dd className="mt-1 text-[#1E211E] dark:text-[#F4EFE4] leading-relaxed">
                    {RESTAURANT_INFO.address}
                  </dd>
                </div>

                <div className="pt-4 border-t border-[#EFE7D8] dark:border-[#26302A]">
                  <dt className="text-xs font-semibold text-[#A97722] dark:text-[#DFB45E]">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] text-[#FAF6EE] text-xs font-semibold tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={whatsappGeneralUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#CFC1A7] dark:border-[#36423B] hover:border-[#153D30] dark:hover:border-[#DFB45E] text-[#1E211E] dark:text-[#F4EFE4] text-xs font-semibold"
                    >
                      <MessageCircle
                        className="w-3.5 h-3.5 text-[#1F6A47] dark:text-[#5FD09A]"
                        aria-hidden="true"
                      />
                      <span>WhatsApp</span>
                    </a>
                  </dd>
                </div>

                <div className="pt-4 border-t border-[#EFE7D8] dark:border-[#26302A]">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#A97722] dark:text-[#DFB45E]">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </dt>
                  <dd className="mt-2.5 space-y-2">
                    <div className="flex justify-between gap-4">
                      <span>Tuesday – Sunday (Lunch)</span>
                      <span className="font-medium tabular-nums">
                        {RESTAURANT_INFO.hours.lunch}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Tuesday – Sunday (Dinner)</span>
                      <span className="font-medium tabular-nums">
                        {RESTAURANT_INFO.hours.dinner}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 pt-2 border-t border-[#EFE7D8] dark:border-[#26302A]">
                      <span className="font-semibold text-[#8A3B24] dark:text-[#F29C79]">
                        Monday
                      </span>
                      <span className="font-semibold text-[#8A3B24] dark:text-[#F29C79]">
                        Closed
                      </span>
                    </div>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Explicit Monday Closure & Editable Notice Box */}
            <div className="rounded-xl border border-[#E6C7BA] dark:border-[#4D3028] bg-[#FCF3EF] dark:bg-[#241815] p-5">
              <p className="text-sm font-semibold text-[#8A3B24] dark:text-[#F29C79]">
                Monday Closure Reminder
              </p>
              <p className="mt-1.5 text-sm text-[#5A3429] dark:text-[#E0C2B7] leading-relaxed">
                Jess Family Restaurant remains closed every Monday. We reopen Tuesday at 11:30 AM for lunch.
              </p>
              {closingNotice.enabled && closingNotice.message && (
                <p className="mt-3 pt-3 border-t border-[#E6C7BA] dark:border-[#4D3028] text-xs text-[#5A3429] dark:text-[#E0C2B7] leading-relaxed">
                  <strong>{closingNotice.title}: </strong>
                  {closingNotice.message}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Reservation & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] p-6 sm:p-8">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#153D30] dark:text-[#F4EFE4]">
                Table Reservation &amp; Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-[#52574F] dark:text-[#B8B3A5]">
                Reserve a table for family dining, birthdays, or takeaway coordination.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#BFD6C9] dark:border-[#2C4B3B] bg-[#F2F8F4] dark:bg-[#16231C] p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#153D30] dark:text-[#6AD19E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#153D30] dark:text-[#F4EFE4]">
                        Inquiry Ready for {submitted.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#394A41] dark:text-[#C5D8CD] leading-relaxed">
                        Thank you! Your request for{' '}
                        <strong className="tabular-nums">{submitted.guests} guests</strong> on{' '}
                        <strong className="tabular-nums">{submitted.date}</strong> ({submitted.timeSlot}) has been prepared. Tap below to send it directly to us on WhatsApp or call {RESTAURANT_INFO.phoneDisplay}.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={whatsappBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] text-[#FAF6EE] text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex items-center h-11 px-4 rounded-lg border border-[#BFD6C9] dark:border-[#365445] text-sm font-medium text-[#153D30] dark:text-[#F4EFE4] cursor-pointer"
                    >
                      Make Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-lg border border-[#E6C7BA] dark:border-[#5C372D] bg-[#FCF3EF] dark:bg-[#241815] text-sm text-[#8A3B24] dark:text-[#F29C79]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Your name"
                        className="w-full h-11 px-3.5 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FAF6EE] dark:bg-[#141916] text-sm text-[#1E211E] dark:text-[#F4EFE4]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="e.g. 98220 00000"
                        className="w-full h-11 px-3.5 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FAF6EE] dark:bg-[#141916] text-sm text-[#1E211E] dark:text-[#F4EFE4] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1.5"
                      >
                        Date (Tue–Sun) *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                        className="w-full h-11 px-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FAF6EE] dark:bg-[#141916] text-sm text-[#1E211E] dark:text-[#F4EFE4] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1.5"
                      >
                        Preferred Slot
                      </label>
                      <select
                        id="res-time"
                        value={form.timeSlot}
                        onChange={(e) => setForm((p) => ({ ...p, timeSlot: e.target.value }))}
                        className="w-full h-11 px-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FAF6EE] dark:bg-[#141916] text-sm text-[#1E211E] dark:text-[#F4EFE4]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1.5"
                      >
                        Guests
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) => setForm((p) => ({ ...p, guests: e.target.value }))}
                        className="w-full h-11 px-3 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FAF6EE] dark:bg-[#141916] text-sm text-[#1E211E] dark:text-[#F4EFE4] tabular-nums"
                      >
                        {['1', '2', '3', '4', '5', '6', '8', '10+'].map((g) => (
                          <option key={g} value={g}>
                            {g} {g === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {selectedDateIsMonday && (
                    <p className="text-xs font-medium text-[#8A3B24] dark:text-[#F29C79]">
                      Note: The date you selected is a Monday. We are closed every Monday — please choose Tuesday to Sunday.
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1.5"
                    >
                      Email (optional)
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FAF6EE] dark:bg-[#141916] text-sm text-[#1E211E] dark:text-[#F4EFE4]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block text-xs font-semibold text-[#52574F] dark:text-[#B8B3A5] mb-1.5"
                    >
                      Special Requests or Inquiry Notes
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                      placeholder="High chair, birthday table, seafood inquiry, spice preference..."
                      className="w-full p-3.5 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FAF6EE] dark:bg-[#141916] text-sm text-[#1E211E] dark:text-[#F4EFE4]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] dark:hover:bg-[#266A54] text-[#FAF6EE] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Submit Reservation Request</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
