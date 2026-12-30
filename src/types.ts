export type PageId = 'home' | 'menu' | 'gallery' | 'about' | 'contact';

export type MenuCategory =
  | 'Starters'
  | 'Goan & Indian Mains'
  | 'Tandoor & Breads'
  | 'Rice & Biryanis'
  | 'Seafood'
  | 'Chinese'
  | 'Beverages';

export type DietaryType = 'veg' | 'non-veg' | 'seafood';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  dietary: DietaryType;
  featured?: boolean;
  note?: string;
  image?: string;
}

export type GalleryCategory = 'Dining' | 'Dishes' | 'Exterior' | 'Family Gatherings';

export interface GalleryPhoto {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  src: string;
  alt: string;
  featuredSpan?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  localNote: string;
  rating: number;
  dateLabel: string;
  dishMention: string;
  comment: string;
}

export interface OwnerProfile {
  name: string;
  role: string;
  sinceLabel: string;
  quote: string;
  story: string[];
  photoUrl: string | null;
  photoPlaceholderLabel: string;
}

export interface ClosingNotice {
  enabled: boolean;
  title: string;
  message: string;
}

export interface SiteContentState {
  owner: OwnerProfile;
  closingNotice: ClosingNotice;
  menuPrices: Record<string, number>;
}
