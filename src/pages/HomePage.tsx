import { ArrowRight, MessageCircle, Phone, Star, UserRound, Pencil } from 'lucide-react';
import {
  INITIAL_MENU_ITEMS,
  IMAGES,
  RESTAURANT_HIGHLIGHTS,
  RESTAURANT_INFO,
  SAMPLE_REVIEWS,
} from '../data/restaurantConfig';
import type { ClosingNotice, OwnerProfile, PageId } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  owner: OwnerProfile;
  closingNotice: ClosingNotice;
  menuPrices: Record<string, number>;
  onOpenEditor: () => void;
}

export function HomePage({
  onNavigate,
  owner,
  closingNotice,
  menuPrices,
  onOpenEditor,
}: HomePageProps) {
  const featuredItems = INITIAL_MENU_ITEMS.filter((item) => item.featured);
  const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    RESTAURANT_INFO.whatsappDefaultMessage
  )}`;

  return (
    <div>
      {/* Editable Closing Notice Strip (subtle, slim, non-cluttered) */}
      {closingNotice.enabled && closingNotice.message && (
        <div className="bg-[#153D30] dark:bg-[#192822] text-[#FAF6EE] border-b border-[#0E2C22] dark:border-[#2D3D35]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <p className="leading-snug">
              <strong className="font-semibold text-[#E7C278]">Notice: </strong>
              <span className="text-[#F4EFE4]/90">{closingNotice.message}</span>
            </p>
            <button
              type="button"
              onClick={onOpenEditor}
              className="text-xs font-medium text-[#E7C278] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Edit notice
            </button>
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#14231D]">
        <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex items-end">
          <img
            src={IMAGES.heroDining}
            alt="Warm evening dining room inside Jess Family Restaurant in Verna, Goa"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Measured dark scrim guaranteeing high contrast across the image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D1612]/95 via-[#0D1612]/65 to-[#0D1612]/25"
          />

          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pb-16 lg:pb-20">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#E7C278] tracking-wide">
                Verna, Cortalim, Goa · Behind JCB Showroom
              </p>

              <h1
                className="mt-3 font-display font-semibold text-[#FAF6EE] leading-[1.08] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 4.6vw, 3.85rem)' }}
              >
                Warm Goan hospitality, made for every family table.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#EAE2D2] leading-relaxed max-w-xl">
                {RESTAURANT_INFO.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#C99A3B] hover:bg-[#B8882B] text-[#141916] font-semibold text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-lg bg-[#153D30]/90 hover:bg-[#153D30] border border-[#E7C278]/40 text-[#FAF6EE] font-semibold text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Reserve a Table</span>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#EAE2D2]">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#E7C278] transition-colors font-medium tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E7C278]" aria-hidden="true" />
                  <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-[#EAE2D2]/40">
                  ·
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#E7C278] transition-colors font-medium"
                >
                  <MessageCircle className="w-4 h-4 text-[#7EE2B2]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip (full-width row right below hero) */}
      <section
        aria-label="Restaurant highlights"
        className="border-b border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#161C18] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DFD5C2] dark:divide-[#2D3731]">
            {RESTAURANT_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="text-xs font-medium text-[#52574F] dark:text-[#B8B3A5]">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#153D30] dark:text-[#F4EFE4] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-[#A97722] dark:text-[#DFB45E] font-medium">
                  {item.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A97722] dark:text-[#DFB45E]">
              From Our Kitchen
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#153D30] dark:text-[#F4EFE4]">
              Family Favourites &amp; Coastal Classics
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#153D30] dark:text-[#DFB45E] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {featuredItems.map((item) => {
            const currentPrice = menuPrices[item.id] ?? item.price;
            return (
              <article
                key={item.id}
                className="group flex flex-col rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={item.image || IMAGES.fishCurry}
                    alt={item.name}
                    fallbackTitle={item.name}
                    containerClassName="w-full h-full"
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-[#52574F] dark:text-[#B8B3A5]">
                    {item.category}
                    {item.note ? ` · ${item.note}` : ''}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#1E211E] dark:text-[#F4EFE4] leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#52574F] dark:text-[#B8B3A5] leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-[#EFE7D8] dark:border-[#26302A]">
                    <span className="font-semibold text-base text-[#153D30] dark:text-[#DFB45E] tabular-nums">
                      ₹{currentPrice}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('menu')}
                      className="text-xs font-medium text-[#52574F] dark:text-[#B8B3A5] hover:text-[#153D30] dark:hover:text-[#F4EFE4] cursor-pointer"
                    >
                      See category →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-[#52574F] dark:text-[#B8B3A5]">
          Displayed prices are editable placeholder estimates in ₹. Use “Edit Prices, Owner &amp; Notice” in the footer to update anytime.
        </p>
      </section>

      {/* Owner Welcome Card with Photo Placeholder */}
      <section className="border-y border-[#DFD5C2] dark:border-[#2D3731] bg-[#F2EBDD]/60 dark:bg-[#151A17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Owner Photo / Placeholder */}
            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] rounded-xl border border-[#D4C7AE] dark:border-[#2D3731] bg-[#E8DEC9] dark:bg-[#1D2520] overflow-hidden flex flex-col items-center justify-center relative">
                {owner.photoUrl ? (
                  <img
                    src={owner.photoUrl}
                    alt={owner.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-8 flex flex-col items-center justify-center gap-3">
                    <div className="w-20 h-20 rounded-full border border-[#C6B79A] dark:border-[#39463E] bg-[#FAF6EE] dark:bg-[#141916] flex items-center justify-center">
                      <UserRound
                        className="w-9 h-9 text-[#153D30] dark:text-[#DFB45E]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-display text-lg font-medium text-[#153D30] dark:text-[#F4EFE4]">
                      {owner.photoPlaceholderLabel}
                    </p>
                    <p className="text-xs text-[#52574F] dark:text-[#B8B3A5] max-w-xs leading-relaxed">
                      Upload a warm portrait of the owner or family team to personalize your welcome card.
                    </p>
                    <button
                      type="button"
                      onClick={onOpenEditor}
                      className="mt-2 inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#153D30]/30 dark:border-[#DFB45E]/40 bg-[#FAF6EE] dark:bg-[#141916] text-xs font-semibold text-[#153D30] dark:text-[#DFB45E] hover:bg-[#FFFFFF] dark:hover:bg-[#1D2520] cursor-pointer transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload Photo &amp; Edit Bio</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Welcome Copy */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#A97722] dark:text-[#DFB45E]">
                A Note From Our Family
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#153D30] dark:text-[#F4EFE4]">
                Welcome to Jess Family Restaurant
              </h2>
              <blockquote className="mt-5 font-display text-xl sm:text-2xl leading-relaxed text-[#1E211E] dark:text-[#F4EFE4]">
                “{owner.quote}”
              </blockquote>
              <div className="mt-6 pt-5 border-t border-[#DFD5C2] dark:border-[#2D3731] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#1E211E] dark:text-[#F4EFE4]">
                    {owner.name}
                  </p>
                  <p className="text-xs text-[#52574F] dark:text-[#B8B3A5] mt-0.5">
                    {owner.role} · {owner.sinceLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#153D30] dark:border-[#DFB45E] text-[#153D30] dark:text-[#DFB45E] hover:bg-[#153D30] hover:text-[#FAF6EE] dark:hover:bg-[#DFB45E] dark:hover:text-[#141916] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Read Owner Story &amp; Gallery</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A97722] dark:text-[#DFB45E]">
              Guest Voices · {RESTAURANT_INFO.rating.score}/5 from {RESTAURANT_INFO.rating.reviewCountLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#153D30] dark:text-[#F4EFE4]">
              Loved by Families Across Verna &amp; Cortalim
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#153D30] dark:text-[#DFB45E] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>More Reviews &amp; Story</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < review.rating
                          ? 'fill-[#C99A3B] text-[#C99A3B]'
                          : 'text-[#D4C7AE] dark:text-[#3A4640]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs text-[#52574F] dark:text-[#B8B3A5]">
                  {review.dateLabel}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#1E211E] dark:text-[#F4EFE4] flex-1">
                “{review.comment}”
              </p>

              <div className="mt-5 pt-4 border-t border-[#EFE7D8] dark:border-[#26302A]">
                <p className="text-sm font-semibold text-[#153D30] dark:text-[#DFB45E]">
                  {review.author}
                </p>
                <p className="text-xs text-[#52574F] dark:text-[#B8B3A5] mt-0.5">
                  {review.localNote} · {review.dishMention}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
