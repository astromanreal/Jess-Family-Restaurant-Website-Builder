import { useMemo, useState } from 'react';
import { MessageCircle, Pencil, Phone, Search } from 'lucide-react';
import {
  INITIAL_MENU_ITEMS,
  MENU_CATEGORIES,
  RESTAURANT_INFO,
} from '../data/restaurantConfig';
import type { DietaryType, MenuCategory } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface MenuPageProps {
  menuPrices: Record<string, number>;
  onOpenEditor: () => void;
}

const DIETARY_LABELS: Record<DietaryType, { label: string; colorClass: string }> = {
  veg: {
    label: 'Veg',
    colorClass: 'text-[#1F6A47] dark:text-[#6AD19E]',
  },
  'non-veg': {
    label: 'Non-Veg',
    colorClass: 'text-[#8A3B24] dark:text-[#F29C79]',
  },
  seafood: {
    label: 'Seafood',
    colorClass: 'text-[#1D5B79] dark:text-[#7EC4E8]',
  },
};

export function MenuPage({ menuPrices, onOpenEditor }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [selectedDietary, setSelectedDietary] = useState<'all' | DietaryType>('all');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return INITIAL_MENU_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchDiet = selectedDietary === 'all' || item.dietary === selectedDietary;
      const matchQuery =
        !trimmed ||
        item.name.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed);
      return matchCat && matchDiet && matchQuery;
    });
  }, [selectedCategory, selectedDietary, query]);

  const groupedCategories = useMemo(() => {
    const map = new Map<MenuCategory, typeof INITIAL_MENU_ITEMS>();
    for (const item of filteredItems) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [filteredItems]);

  const whatsappMenuUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Jess Family Restaurant, I would like to confirm today’s menu prices and place an inquiry.'
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD5C2] dark:border-[#2D3731]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#A97722] dark:text-[#DFB45E]">
            Dining &amp; Takeaway Menu
          </p>
          <h1
            className="mt-2 font-display font-semibold tracking-tight text-[#153D30] dark:text-[#F4EFE4] leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            Goan Classics, Tandoor &amp; Family Plates
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#52574F] dark:text-[#B8B3A5] leading-relaxed">
            Explore seven kitchen sections prepared fresh Tuesday through Sunday. All prices listed in ₹ are clearly editable placeholders so you can adjust seasonal seafood rates or specials anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#153D30] dark:border-[#DFB45E] text-[#153D30] dark:text-[#DFB45E] hover:bg-[#153D30] hover:text-[#FAF6EE] dark:hover:bg-[#DFB45E] dark:hover:text-[#141916] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit Prices (₹)</span>
          </button>
          <a
            href={whatsappMenuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] dark:hover:bg-[#266A54] text-[#FAF6EE] text-xs font-semibold whitespace-nowrap transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Filter Bar */}
      <section aria-label="Menu filters" className="py-6 space-y-4 border-b border-[#DFD5C2] dark:border-[#2D3731]">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap items-center gap-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`h-10 px-4 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[#153D30] text-[#FAF6EE] border-[#153D30] dark:bg-[#1E5442] dark:border-[#1E5442] dark:text-[#F4EFE4]'
                    : 'bg-[#FFFFFF] text-[#52574F] border-[#DFD5C2] hover:border-[#153D30] hover:text-[#153D30] dark:bg-[#191F1B] dark:text-[#B8B3A5] dark:border-[#2D3731] dark:hover:border-[#DFB45E] dark:hover:text-[#F4EFE4]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search & Dietary Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#52574F] dark:text-[#B8B3A5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes (e.g., kingfish, naan, biryani)..."
              aria-label="Search menu dishes"
              className="w-full h-10 pl-10 pr-4 rounded-lg border border-[#D4C7AE] dark:border-[#36423B] bg-[#FFFFFF] dark:bg-[#191F1B] text-sm text-[#1E211E] dark:text-[#F4EFE4] placeholder:text-[#7B7D75] dark:placeholder:text-[#8E8A7E]"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EFE7D8] dark:bg-[#1A211D] self-start sm:self-auto">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'veg', label: 'Veg' },
                { id: 'non-veg', label: 'Non-Veg' },
                { id: 'seafood', label: 'Seafood' },
              ] as Array<{ id: 'all' | DietaryType; label: string }>
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedDietary(option.id)}
                className={`h-8 px-3 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedDietary === option.id
                    ? 'bg-[#FFFFFF] text-[#153D30] shadow-xs dark:bg-[#2A352E] dark:text-[#F4EFE4]'
                    : 'text-[#52574F] dark:text-[#B8B3A5] hover:text-[#1E211E] dark:hover:text-[#F4EFE4]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <div className="py-10 space-y-12">
        {groupedCategories.length === 0 ? (
          <div className="rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] p-12 text-center">
            <p className="font-display text-xl text-[#153D30] dark:text-[#F4EFE4]">
              No dishes matched your filter
            </p>
            <p className="mt-2 text-sm text-[#52574F] dark:text-[#B8B3A5]">
              Try clearing your search or selecting another category tab.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedDietary('all');
                setQuery('');
              }}
              className="mt-5 h-10 px-5 rounded-lg bg-[#153D30] text-[#FAF6EE] dark:bg-[#1E5442] text-xs font-semibold cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          groupedCategories.map(([categoryName, items]) => (
            <section key={categoryName} aria-labelledby={`menu-sec-${categoryName}`}>
              <div className="flex items-baseline justify-between gap-4 mb-6 pb-3 border-b border-[#DFD5C2] dark:border-[#2D3731]">
                <h2
                  id={`menu-sec-${categoryName}`}
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#153D30] dark:text-[#F4EFE4]"
                >
                  {categoryName}
                </h2>
                <span className="text-xs text-[#52574F] dark:text-[#B8B3A5] tabular-nums">
                  {items.length} {items.length === 1 ? 'dish' : 'dishes'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {items.map((item) => {
                  const price = menuPrices[item.id] ?? item.price;
                  const diet = DIETARY_LABELS[item.dietary];
                  return (
                    <article
                      key={item.id}
                      className="flex gap-4 rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#FFFFFF] dark:bg-[#191F1B] p-4 sm:p-5"
                    >
                      {item.image && (
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden shrink-0">
                          <ResilientImage
                            src={item.image}
                            alt={item.name}
                            fallbackTitle={item.name}
                            containerClassName="w-full h-full"
                          />
                        </div>
                      )}

                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display text-lg font-semibold text-[#1E211E] dark:text-[#F4EFE4] leading-snug">
                            {item.name}
                          </h3>
                          <span className="font-semibold text-base text-[#153D30] dark:text-[#DFB45E] tabular-nums shrink-0">
                            ₹{price}
                          </span>
                        </div>

                        <p className="mt-1.5 text-sm text-[#52574F] dark:text-[#B8B3A5] leading-relaxed">
                          {item.description}
                        </p>

                        <div className="mt-auto pt-3 flex flex-wrap items-center gap-2 text-xs">
                          <span className={`font-semibold ${diet.colorClass}`}>{diet.label}</span>
                          {item.note && (
                            <>
                              <span aria-hidden="true" className="text-[#C8BFA8] dark:text-[#3A4640]">
                                ·
                              </span>
                              <span className="text-[#52574F] dark:text-[#B8B3A5]">{item.note}</span>
                            </>
                          )}
                          <span aria-hidden="true" className="text-[#C8BFA8] dark:text-[#3A4640]">
                            ·
                          </span>
                          <span className="text-[#7B7D75] dark:text-[#8E8A7E]">
                            Editable price
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Bottom Takeaway CTA */}
      <section className="mt-6 rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#F2EBDD]/80 dark:bg-[#191F1B] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#153D30] dark:text-[#F4EFE4]">
            Planning a family takeaway or group order?
          </h2>
          <p className="mt-1 text-sm text-[#52574F] dark:text-[#B8B3A5]">
            Fresh seafood prices can vary by daily catch. Call or message us directly for today’s availability.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#153D30] hover:bg-[#0E2C22] dark:bg-[#1E5442] dark:hover:bg-[#266A54] text-[#FAF6EE] text-sm font-semibold whitespace-nowrap transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{RESTAURANT_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
