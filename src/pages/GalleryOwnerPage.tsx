import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pencil, UserRound, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/restaurantConfig';
import type { GalleryCategory, OwnerProfile } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface GalleryOwnerPageProps {
  owner: OwnerProfile;
  onOpenEditor: () => void;
}

const GALLERY_FILTERS: Array<'All' | GalleryCategory> = [
  'All',
  'Dining',
  'Dishes',
  'Exterior',
  'Family Gatherings',
];

export function GalleryOwnerPage({ owner, onOpenEditor }: GalleryOwnerPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const currentLightboxPhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16 lg:space-y-20">
      {/* Dedicated Owner Story Section */}
      <section aria-labelledby="owner-story-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DFD5C2] dark:border-[#2D3731]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A97722] dark:text-[#DFB45E]">
              Gallery &amp; Owner
            </p>
            <h1
              id="owner-story-heading"
              className="mt-2 font-display font-semibold tracking-tight text-[#153D30] dark:text-[#F4EFE4] leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
            >
              Our People, Our Space &amp; Table Memories
            </h1>
          </div>
          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#153D30] dark:border-[#DFB45E] text-[#153D30] dark:text-[#DFB45E] hover:bg-[#153D30] hover:text-[#FAF6EE] dark:hover:bg-[#DFB45E] dark:hover:text-[#141916] text-xs font-semibold whitespace-nowrap self-start sm:self-auto transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit Owner Story</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[340px] rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#E8DEC9] dark:bg-[#1A211D] overflow-hidden flex flex-col items-center justify-center">
              {owner.photoUrl ? (
                <img
                  src={owner.photoUrl}
                  alt={owner.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-8 text-center flex flex-col items-center justify-center gap-3">
                  <div className="w-24 h-24 rounded-full border border-[#C6B79A] dark:border-[#39463E] bg-[#FAF6EE] dark:bg-[#141916] flex items-center justify-center">
                    <UserRound
                      className="w-11 h-11 text-[#153D30] dark:text-[#DFB45E]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-display text-xl font-medium text-[#153D30] dark:text-[#F4EFE4]">
                    {owner.photoPlaceholderLabel}
                  </p>
                  <p className="text-xs text-[#52574F] dark:text-[#B8B3A5] max-w-xs leading-relaxed">
                    Add a portrait of the owner or family team via the editor panel to display it here and on the Home page.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenEditor}
                    className="mt-2 h-10 px-4 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] text-[#FAF6EE] text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Upload Owner Photo
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#A97722] dark:text-[#DFB45E]">
              {owner.sinceLabel}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#153D30] dark:text-[#F4EFE4]">
              {owner.name}
            </h2>
            <p className="text-sm text-[#52574F] dark:text-[#B8B3A5] mt-1">{owner.role}</p>

            <blockquote className="mt-6 font-display text-xl leading-relaxed text-[#1E211E] dark:text-[#F4EFE4] pb-6 border-b border-[#DFD5C2] dark:border-[#2D3731]">
              “{owner.quote}”
            </blockquote>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-[#52574F] dark:text-[#B8B3A5] leading-relaxed">
              {owner.story.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Photo Grid */}
      <section aria-labelledby="gallery-grid-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DFD5C2] dark:border-[#2D3731]">
          <div>
            <h2
              id="gallery-grid-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#153D30] dark:text-[#F4EFE4]"
            >
              Photo Gallery
            </h2>
            <p className="mt-1 text-sm text-[#52574F] dark:text-[#B8B3A5]">
              Click any photo to view it full-screen. Use left and right arrow keys to browse.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_FILTERS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`h-9 px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#153D30] text-[#FAF6EE] border-[#153D30] dark:bg-[#1E5442] dark:border-[#1E5442] dark:text-[#F4EFE4]'
                      : 'bg-[#FFFFFF] text-[#52574F] border-[#DFD5C2] hover:border-[#153D30] dark:bg-[#191F1B] dark:text-[#B8B3A5] dark:border-[#2D3731] dark:hover:border-[#DFB45E]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className={`group text-left rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] overflow-hidden cursor-pointer focus-visible:ring-2 focus-visible:ring-[#A97722] transition-transform duration-200 hover:-translate-y-0.5 ${
                photo.featuredSpan && selectedCategory === 'All' ? 'sm:col-span-2' : ''
              }`}
            >
              <div
                className={`w-full overflow-hidden ${
                  photo.featuredSpan && selectedCategory === 'All'
                    ? 'aspect-[16/9]'
                    : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  containerClassName="w-full h-full"
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#A97722] dark:text-[#DFB45E] font-medium">
                    {photo.category}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-[#1E211E] dark:text-[#F4EFE4]">
                    {photo.title}
                  </h3>
                </div>
                <span className="text-xs text-[#52574F] dark:text-[#B8B3A5] shrink-0 mt-1">
                  View →
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {currentLightboxPhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={currentLightboxPhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex items-center justify-between gap-4 text-[#FAF6EE] max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs sm:text-sm text-[#D8D0C0] tabular-nums">
              {currentLightboxPhoto.category} · {lightboxIndex + 1} / {visiblePhotos.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-[#FAF6EE] cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex-1 flex items-center justify-center gap-3 sm:gap-6 my-4 max-w-6xl w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {visiblePhotos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length)
                }
                aria-label="Previous photo"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF6EE] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>
            )}

            <img
              src={currentLightboxPhoto.src}
              alt={currentLightboxPhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
            />

            {visiblePhotos.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                aria-label="Next photo"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF6EE] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="max-w-3xl w-full mx-auto text-center text-[#FAF6EE]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold">
              {currentLightboxPhoto.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#D8D0C0] leading-relaxed">
              {currentLightboxPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
