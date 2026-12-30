import { MapPin, MessageCircle, Navigation, Pencil, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantConfig';
import type { ClosingNotice, PageId } from '../types';
import { SatelliteMap } from './SatelliteMap';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenEditor: () => void;
  closingNotice: ClosingNotice;
}

export function Footer({ activePage, onNavigate, onOpenEditor, closingNotice }: FooterProps) {
  const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    RESTAURANT_INFO.whatsappDefaultMessage
  )}`;

  const showFooterMap = activePage !== 'contact';

  return (
    <footer className="border-t border-[#DFD5C2] dark:border-[#2D3731] bg-[#F2EBDD]/70 dark:bg-[#151A17] text-[#1E211E] dark:text-[#F4EFE4] transition-colors duration-200">
      {/* Persistent Satellite View Location Strip on every non-Contact page (Contact page has its own full-width map) */}
      {showFooterMap && (
        <section
          aria-label="Restaurant location and satellite map"
          className="border-b border-[#DFD5C2] dark:border-[#2D3731]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#A97722] dark:text-[#DFB45E]">
                    Find Us in Verna · Satellite View
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#153D30] dark:text-[#F4EFE4]">
                    Behind JCB Showroom, Cortalim
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#52574F] dark:text-[#B8B3A5]">
                    {RESTAURANT_INFO.address}
                  </p>

                  <div className="mt-5 pt-5 border-t border-[#DFD5C2] dark:border-[#2D3731] space-y-2 text-sm">
                    <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                      <span className="font-medium text-[#1E211E] dark:text-[#F4EFE4]">
                        {RESTAURANT_INFO.hours.days}
                      </span>
                      <span className="tabular-nums text-[#52574F] dark:text-[#B8B3A5]">
                        {RESTAURANT_INFO.hours.lunch}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                      <span className="text-[#52574F] dark:text-[#B8B3A5]">Evening Dinner</span>
                      <span className="tabular-nums text-[#52574F] dark:text-[#B8B3A5]">
                        {RESTAURANT_INFO.hours.dinner}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                      <span className="font-semibold text-[#8A3B24] dark:text-[#F29C79]">
                        Monday
                      </span>
                      <span className="font-medium text-[#8A3B24] dark:text-[#F29C79]">
                        Closed
                      </span>
                    </div>
                  </div>

                  {closingNotice.enabled && closingNotice.message && (
                    <p className="mt-4 text-xs leading-relaxed text-[#52574F] dark:text-[#B8B3A5]">
                      <strong className="text-[#1E211E] dark:text-[#F4EFE4]">Notice: </strong>
                      {closingNotice.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={RESTAURANT_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] dark:hover:bg-[#266A54] text-[#FAF6EE] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg border border-[#CFC1A7] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] hover:border-[#153D30] dark:hover:border-[#DFB45E] text-[#1E211E] dark:text-[#F4EFE4] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#153D30] dark:text-[#DFB45E]" aria-hidden="true" />
                    <span>{RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg border border-[#CFC1A7] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] hover:border-[#153D30] dark:hover:border-[#DFB45E] text-[#1E211E] dark:text-[#F4EFE4] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-[#1F6A47] dark:text-[#5FD09A]"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col">
                <SatelliteMap
                  heightClassName="h-[290px] sm:h-[340px] lg:h-full lg:min-h-[340px]"
                  className="flex-1"
                />
                <p className="mt-2.5 flex items-center justify-between gap-4 text-xs text-[#52574F] dark:text-[#B8B3A5]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#A97722] dark:text-[#DFB45E]" aria-hidden="true" />
                    <span className="tabular-nums">
                      {RESTAURANT_INFO.coordinates.lat}, {RESTAURANT_INFO.coordinates.lng}
                    </span>
                  </span>
                  <span>Satellite Zoom 20×</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Quiet Footer Bottom */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-xl font-semibold text-[#153D30] dark:text-[#F4EFE4]"
            >
              {RESTAURANT_INFO.name}
            </a>
            <p className="mt-2 text-sm text-[#52574F] dark:text-[#B8B3A5] max-w-sm leading-relaxed">
              {RESTAURANT_INFO.address}
            </p>
            <p className="mt-2 text-xs text-[#52574F] dark:text-[#B8B3A5] tabular-nums">
              Rated {RESTAURANT_INFO.rating.score}/{RESTAURANT_INFO.rating.outOf} ·{' '}
              {RESTAURANT_INFO.rating.reviewCountLabel} · {RESTAURANT_INFO.hours.closedDay}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {(['home', 'menu', 'gallery', 'about', 'contact'] as PageId[]).map((page) => (
              <a
                key={page}
                href={`#${page}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(page);
                }}
                className="capitalize text-[#52574F] dark:text-[#B8B3A5] hover:text-[#153D30] dark:hover:text-[#DFB45E] transition-colors whitespace-nowrap"
              >
                {page === 'gallery' ? 'Gallery & Owner' : page === 'about' ? 'About & Reviews' : page}
              </a>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col md:items-end gap-3 text-sm">
            <div className="flex items-center gap-4">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="text-[#153D30] dark:text-[#DFB45E] hover:underline font-medium tabular-nums"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-[#C8BFA8] dark:text-[#3A4640]">
                ·
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#153D30] dark:text-[#DFB45E] hover:underline font-medium"
              >
                WhatsApp
              </a>
            </div>
            <button
              type="button"
              onClick={onOpenEditor}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52574F] dark:text-[#B8B3A5] hover:text-[#153D30] dark:hover:text-[#DFB45E] underline underline-offset-4 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Edit Prices, Owner &amp; Notice</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#DFD5C2] dark:border-[#2D3731] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs text-[#52574F] dark:text-[#B8B3A5]">
          <span>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. Verna, Cortalim, Goa.
          </span>
          <span>Menu prices, owner bio &amp; closing notices are editable placeholders.</span>
        </div>
      </div>
    </footer>
  );
}
