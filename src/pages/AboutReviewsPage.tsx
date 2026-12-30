import { ExternalLink, Star } from 'lucide-react';
import { IMAGES, RESTAURANT_INFO, SAMPLE_REVIEWS } from '../data/restaurantConfig';
import { ResilientImage } from '../components/ResilientImage';
import type { PageId } from '../types';

interface AboutReviewsPageProps {
  onNavigate: (page: PageId) => void;
}

const PILLARS = [
  {
    index: '01',
    title: 'Fresh Coastal Ingredients',
    description:
      'From local kingfish and pomfret to roasted coconut and kokum, our kitchen builds every Goan curry and fry around fresh market produce.',
  },
  {
    index: '02',
    title: 'Wide Family Menu',
    description:
      'One table can enjoy Goan fish curry rice, smoky tandoori breads, aromatic biryanis, and classic Indo-Chinese favourites together.',
  },
  {
    index: '03',
    title: 'Relaxed Neighbourhood Setting',
    description:
      'Tucked quietly behind the JCB showroom in Verna, we welcome weekday office lunches, weekend family celebrations, and quick takeaways.',
  },
  {
    index: '04',
    title: 'Consistent Care & Warmth',
    description:
      'Balanced spice levels, generous sharing portions, and attentive hospitality keep guests across Cortalim and South Goa coming back.',
  },
];

export function AboutReviewsPage({ onNavigate }: AboutReviewsPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16 lg:space-y-20">
      {/* Story Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-wider text-[#A97722] dark:text-[#DFB45E]">
            About &amp; Reviews
          </p>
          <h1
            className="mt-2 font-display font-semibold tracking-tight text-[#153D30] dark:text-[#F4EFE4] leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            A Trusted Table Behind JCB Showroom in Verna
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#52574F] dark:text-[#B8B3A5] leading-relaxed">
            Jess Family Restaurant was built around a straightforward promise: serve honest, flavourful Goan, Indian, Seafood, Tandoor, and Chinese meals in a comfortable dining room where every generation feels at home.
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#52574F] dark:text-[#B8B3A5] leading-relaxed">
            Located at Shop No 3, behind JCB showroom, Verna, Cortalim, Goa 403722, we serve lunch from 11:30 AM to 3:30 PM and dinner from 6:00 PM to 11:00 PM, Tuesday through Sunday. We close every Monday so our kitchen team can rest and reset for the week ahead.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={RESTAURANT_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] dark:hover:bg-[#266A54] text-[#FAF6EE] text-sm font-semibold whitespace-nowrap transition-colors"
            >
              <span>Write a Review on Google Maps</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[#CFC1A7] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] hover:border-[#153D30] dark:hover:border-[#DFB45E] text-[#1E211E] dark:text-[#F4EFE4] text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>Plan Your Visit</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[320px] rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] overflow-hidden">
            <ResilientImage
              src={IMAGES.exteriorGathering}
              alt="Twilight exterior of Jess Family Restaurant in Verna, Goa"
              fallbackTitle="Jess Family Restaurant Exterior"
              containerClassName="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Editorial Pillars */}
      <section aria-labelledby="pillars-heading" className="border-t border-[#DFD5C2] dark:border-[#2D3731] pt-14">
        <h2
          id="pillars-heading"
          className="font-display text-2xl sm:text-3xl font-semibold text-[#153D30] dark:text-[#F4EFE4]"
        >
          What Guests Appreciate Most
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] p-6"
            >
              <p className="text-xs font-semibold text-[#A97722] dark:text-[#DFB45E] tabular-nums">
                {pillar.index}.
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#1E211E] dark:text-[#F4EFE4]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-[#52574F] dark:text-[#B8B3A5] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Google Rating Summary & Reviews */}
      <section
        aria-labelledby="rating-summary-heading"
        className="rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#F2EBDD]/70 dark:bg-[#151A17] p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 text-center lg:text-left">
            <p className="text-xs font-semibold tracking-wider text-[#A97722] dark:text-[#DFB45E]">
              Google Maps Rating
            </p>
            <h2
              id="rating-summary-heading"
              className="mt-2 font-display text-5xl sm:text-6xl font-semibold text-[#153D30] dark:text-[#F4EFE4] tabular-nums"
            >
              {RESTAURANT_INFO.rating.score}
              <span className="text-2xl text-[#52574F] dark:text-[#B8B3A5] font-normal">
                {' '}/ {RESTAURANT_INFO.rating.outOf}
              </span>
            </h2>
            <div
              className="mt-3 flex items-center justify-center lg:justify-start gap-1"
              aria-label="4.3 out of 5 stars"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${
                    star <= 4
                      ? 'fill-[#C99A3B] text-[#C99A3B]'
                      : 'fill-[#C99A3B]/40 text-[#C99A3B]'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="mt-2 text-sm text-[#52574F] dark:text-[#B8B3A5] tabular-nums">
              Based on {RESTAURANT_INFO.rating.reviewCountLabel}
            </p>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            {RESTAURANT_INFO.rating.breakdown.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-sm">
                <span className="w-12 text-right font-medium text-[#1E211E] dark:text-[#F4EFE4] tabular-nums">
                  {row.stars} star
                </span>
                <div className="flex-1 h-2.5 rounded-full bg-[#DFD5C2] dark:bg-[#2A342E] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#153D30] dark:bg-[#DFB45E]"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-10 text-xs text-[#52574F] dark:text-[#B8B3A5] tabular-nums">
                  {row.percent}%
                </span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col items-stretch lg:items-end gap-3">
            <p className="text-xs text-[#52574F] dark:text-[#B8B3A5] lg:text-right leading-relaxed">
              Visited us recently? Sharing a short note helps other Verna &amp; Goa families discover us.
            </p>
            <a
              href={RESTAURANT_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] dark:hover:bg-[#266A54] text-[#FAF6EE] text-sm font-semibold whitespace-nowrap transition-colors"
            >
              <span>Write a Review</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Sample Reviews */}
      <section aria-labelledby="sample-reviews-heading">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2
            id="sample-reviews-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#153D30] dark:text-[#F4EFE4]"
          >
            Sample Guest Reviews
          </h2>
          <span className="text-xs text-[#52574F] dark:text-[#B8B3A5]">
            Representative guest feedback
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5">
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
              <p className="mt-4 text-sm text-[#1E211E] dark:text-[#F4EFE4] leading-relaxed flex-1">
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
