import type {
  GalleryPhoto,
  MenuCategory,
  MenuItem,
  OwnerProfile,
  ReviewItem,
  ClosingNotice,
} from '../types';

/**
 * Editable restaurant details & constants.
 * Update prices, owner bio, or notices directly here or using the
 * "Edit Site Details" drawer accessible from the footer.
 */
export const RESTAURANT_INFO = {
  name: 'JESS FAMILY RESTAURANT',
  shortName: 'Jess Family',
  tagline: 'Coastal Goan flavours, warm family tables, freshly prepared every afternoon and evening in Verna.',
  address: 'Shop No 3, behind JCB showroom, Verna, Cortalim, Goa 403722',
  landmark: 'Behind JCB Showroom, Verna',
  locality: 'Verna, Cortalim, Goa',
  pincode: '403722',
  phoneDisplay: '075073 98949',
  phoneHref: 'tel:+917507398949',
  whatsappNumber: '917507398949',
  whatsappDefaultMessage:
    'Hello Jess Family Restaurant, I would like to inquire about a table / menu availability.',
  coordinates: {
    lat: 15.366457,
    lng: 73.9239858,
  },
  // Exact extra zoomed-in Satellite View Google Maps embed requested
  mapEmbedUrl:
    'https://maps.google.com/maps?q=15.366457,73.9239858&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=15.366457,73.9239858',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=JESS+FAMILY+RESTAURANT+15.366457,73.9239858',
  rating: {
    score: '4.3',
    outOf: '5',
    reviewCountLabel: '1.3K Google reviews',
    totalReviewsApprox: 1300,
    breakdown: [
      { stars: 5, percent: 62 },
      { stars: 4, percent: 21 },
      { stars: 3, percent: 10 },
      { stars: 2, percent: 4 },
      { stars: 1, percent: 3 },
    ],
  },
  hours: {
    days: 'Tuesday to Sunday',
    lunch: '11:30 AM – 3:30 PM',
    dinner: '6:00 PM – 11:00 PM',
    closedDay: 'Closed on Mondays',
    summaryShort: 'Tue–Sun · 11:30 AM–3:30 PM & 6:00 PM–11:00 PM',
  },
};

export const IMAGES = {
  heroDining: '/src/assets/images/hero_goan_dining_1798643968225.jpg',
  fishCurry: '/src/assets/images/dish_goan_fish_curry_1798643968705.jpg',
  tandooriPlatter: '/src/assets/images/dish_tandoori_platter_1798643969116.jpg',
  prawnsBiryani: '/src/assets/images/dish_prawns_biryani_1798643970823.jpg',
  seafoodPlatter: '/src/assets/images/dish_seafood_platter_1798643970739.jpg',
  exteriorGathering: '/src/assets/images/exterior_family_gathering_1798643971708.jpg',
};

export const DEFAULT_OWNER_PROFILE: OwnerProfile = {
  name: '[Owner Name — Editable Placeholder]',
  role: 'Founder & Host, Jess Family Restaurant',
  sinceLabel: '[Serving Verna Families Since — Year]',
  quote:
    'Every plate that leaves our kitchen is meant to be shared — cooked with local Goan masalas, fresh market catch, and the warmth of a family table.',
  story: [
    'Welcome to Jess Family Restaurant, tucked peacefully behind the JCB showroom in Verna. [Replace this paragraph with your family’s personal story — how you started, favorite family recipes passed down, and what makes hosting guests in Cortalim special.]',
    'Whether you are stopping by for a relaxed Tuesday lunch with colleagues, picking up biryani on a Friday night, or celebrating a Sunday birthday with three generations around one table, we are grateful to have you here.',
  ],
  photoUrl: null,
  photoPlaceholderLabel: 'Owner Portrait Placeholder',
};

export const DEFAULT_CLOSING_NOTICE: ClosingNotice = {
  enabled: true,
  title: 'Weekly Schedule & Editable Closing Notice',
  message:
    'Closed every Monday. [Placeholder: Update this notice anytime for festive holidays, monsoon maintenance, or private family events.]',
};

export const MENU_CATEGORIES: Array<'All' | MenuCategory> = [
  'All',
  'Starters',
  'Goan & Indian Mains',
  'Tandoor & Breads',
  'Rice & Biryanis',
  'Seafood',
  'Chinese',
  'Beverages',
];

/**
 * Editable Menu Catalog.
 * Note: Prices below are realistic placeholder estimates in INR (₹)
 * and can be customized anytime in code or via the Edit Details drawer.
 */
export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-1',
    name: 'Chicken Crispy',
    category: 'Starters',
    description: 'Strips of spiced chicken tossed crisp with garlic, spring onion, and house chili glaze.',
    price: 260,
    dietary: 'non-veg',
  },
  {
    id: 'st-2',
    name: 'Goan Chorizo Chilly Fry',
    category: 'Starters',
    description: 'Traditional tangy Goan pork sausage pan-tossed with sliced onions, green chilies, and curry leaves.',
    price: 310,
    dietary: 'non-veg',
  },
  {
    id: 'st-3',
    name: 'Paneer Tikka Dry',
    category: 'Starters',
    description: 'Cottage cheese cubes marinated in hung curd and roasted cumin, charred with bell peppers.',
    price: 240,
    dietary: 'veg',
  },
  {
    id: 'st-4',
    name: 'Crispy Corn Salt & Pepper',
    category: 'Starters',
    description: 'Golden sweet corn kernels tossed with crushed black pepper, ginger, and coriander.',
    price: 190,
    dietary: 'veg',
  },
  {
    id: 'st-5',
    name: 'Chicken Lollipop (6 pcs)',
    category: 'Starters',
    description: 'Crispy batter-fried winglets served hot with roasted garlic Schezwan dip.',
    price: 250,
    dietary: 'non-veg',
  },

  // Goan & Indian Mains
  {
    id: 'gm-1',
    name: 'Goan Fish Curry Rice',
    category: 'Goan & Indian Mains',
    description: 'Fresh local fish simmered in silky roasted coconut, kokum, and Kashmiri chili gravy with steamed rice.',
    price: 320,
    dietary: 'seafood',
    featured: true,
    note: 'House signature',
    image: IMAGES.fishCurry,
  },
  {
    id: 'gm-2',
    name: 'Chicken Xacuti',
    category: 'Goan & Indian Mains',
    description: 'Slow-cooked Goan curry with toasted coconut, poppy seeds, star anise, and aromatic roasted spices.',
    price: 290,
    dietary: 'non-veg',
  },
  {
    id: 'gm-3',
    name: 'Pork Vindaloo',
    category: 'Goan & Indian Mains',
    description: 'Classic tangy and mildly fiery Goan vinegar-garlic braise, balanced for family dining.',
    price: 320,
    dietary: 'non-veg',
  },
  {
    id: 'gm-4',
    name: 'Butter Chicken Masala',
    category: 'Goan & Indian Mains',
    description: 'Chargrilled chicken morsels folded into velvety tomato, butter, and kasuri methi gravy.',
    price: 310,
    dietary: 'non-veg',
  },
  {
    id: 'gm-5',
    name: 'Paneer Kadai',
    category: 'Goan & Indian Mains',
    description: 'Paneer simmered with pounded coriander seeds, onions, and crisp capsicum in tomato masala.',
    price: 260,
    dietary: 'veg',
  },
  {
    id: 'gm-6',
    name: 'Dal Tadka',
    category: 'Goan & Indian Mains',
    description: 'Comforting yellow lentils tempered with golden ghee, cumin, garlic, and whole red chilies.',
    price: 180,
    dietary: 'veg',
  },

  // Tandoor & Breads
  {
    id: 'tb-1',
    name: 'Jess Family Tandoori Platter',
    category: 'Tandoor & Breads',
    description: 'Sharing platter of chicken tikka, seekh kebab, charred peppers, mint chutney, and garlic naan.',
    price: 540,
    dietary: 'non-veg',
    featured: true,
    note: 'Great for families',
    image: IMAGES.tandooriPlatter,
  },
  {
    id: 'tb-2',
    name: 'Tandoori Chicken (Half / Full)',
    category: 'Tandoor & Breads',
    description: 'Overnight yogurt-spiced chicken roasted in our clay tandoor until smoky and tender.',
    price: 340,
    dietary: 'non-veg',
  },
  {
    id: 'tb-3',
    name: 'Butter Garlic Naan',
    category: 'Tandoor & Breads',
    description: 'Blistered tandoor-baked flatbread brushed generously with melted butter and chopped garlic.',
    price: 65,
    dietary: 'veg',
  },
  {
    id: 'tb-4',
    name: 'Tandoori Roti',
    category: 'Tandoor & Breads',
    description: 'Whole wheat flatbread baked crisp against the walls of the clay oven.',
    price: 35,
    dietary: 'veg',
  },
  {
    id: 'tb-5',
    name: 'Cheese Garlic Naan',
    category: 'Tandoor & Breads',
    description: 'Soft stuffed naan filled with melted cheddar and fragrant roasted garlic butter.',
    price: 95,
    dietary: 'veg',
  },

  // Rice & Biryanis
  {
    id: 'rb-1',
    name: 'Goan Prawns Dum Biryani',
    category: 'Rice & Biryanis',
    description: 'Fragrant saffron basmati layered with spiced prawns, crisp caramelized onions, mint, and raita.',
    price: 390,
    dietary: 'seafood',
    featured: true,
    note: 'Served in brass handi',
    image: IMAGES.prawnsBiryani,
  },
  {
    id: 'rb-2',
    name: 'Chicken Dum Biryani',
    category: 'Rice & Biryanis',
    description: 'Slow-steamed spiced chicken and long-grain basmati served with cooling cucumber raita.',
    price: 280,
    dietary: 'non-veg',
  },
  {
    id: 'rb-3',
    name: 'Veg Subz Biryani',
    category: 'Rice & Biryanis',
    description: 'Seasonal vegetables, saffron rice, and roasted cashews slow-cooked under gentle steam.',
    price: 230,
    dietary: 'veg',
  },
  {
    id: 'rb-4',
    name: 'Jeera Rice / Steamed Rice',
    category: 'Rice & Biryanis',
    description: 'Fluffy basmati rice lightly tossed with toasted cumin seeds and coriander.',
    price: 140,
    dietary: 'veg',
  },

  // Seafood
  {
    id: 'sf-1',
    name: 'Coastal Seafood Platter',
    category: 'Seafood',
    description: 'Butter garlic tiger prawns, golden calamari rings, and spiced pan-seared pomfret with lemon.',
    price: 780,
    dietary: 'seafood',
    featured: true,
    note: 'Seasonal catch',
    image: IMAGES.seafoodPlatter,
  },
  {
    id: 'sf-2',
    name: 'Kingfish Rava Fry',
    category: 'Seafood',
    description: 'Thick slices of fresh kingfish coated in Goan recado masala and crisp golden semolina.',
    price: 420,
    dietary: 'seafood',
    note: 'Market rate editable',
  },
  {
    id: 'sf-3',
    name: 'Butter Garlic Prawns',
    category: 'Seafood',
    description: 'Juicy sea prawns sautéed in herb butter, crushed garlic, lime juice, and black pepper.',
    price: 410,
    dietary: 'seafood',
  },
  {
    id: 'sf-4',
    name: 'Crispy Calamari (Squid)',
    category: 'Seafood',
    description: 'Tender squid rings flash-fried golden and served with tangy house tartar sauce.',
    price: 340,
    dietary: 'seafood',
  },
  {
    id: 'sf-5',
    name: 'Pomfret Masala Fry',
    category: 'Seafood',
    description: 'Whole fresh pomfret marinated in coastal spices and shallow-fried crisp with curry leaves.',
    price: 490,
    dietary: 'seafood',
    note: 'Market rate editable',
  },

  // Chinese
  {
    id: 'ch-1',
    name: 'Chicken Schezwan Fried Rice',
    category: 'Chinese',
    description: 'Wok-tossed basmati rice with smoky chili-garlic Schezwan sauce, egg, and chicken.',
    price: 230,
    dietary: 'non-veg',
  },
  {
    id: 'ch-2',
    name: 'Veg Hakka Noodles',
    category: 'Chinese',
    description: 'Hand-tossed noodles with julienned cabbage, carrots, peppers, and light soy glaze.',
    price: 185,
    dietary: 'veg',
  },
  {
    id: 'ch-3',
    name: 'Prawns Chilli Dry',
    category: 'Chinese',
    description: 'Battered prawns tossed in high-flame wok with green chilies, capsicum, and soy-garlic.',
    price: 360,
    dietary: 'seafood',
  },
  {
    id: 'ch-4',
    name: 'Gobi Manchurian',
    category: 'Chinese',
    description: 'Crisp cauliflower florets glazed in savory ginger, garlic, and spring onion gravy.',
    price: 195,
    dietary: 'veg',
  },
  {
    id: 'ch-5',
    name: 'Chicken Manchow Soup',
    category: 'Chinese',
    description: 'Warm peppery broth loaded with shredded chicken, vegetables, and crisp fried noodles.',
    price: 150,
    dietary: 'non-veg',
  },

  // Beverages
  {
    id: 'bv-1',
    name: 'Traditional Goan Sol Kadhi',
    category: 'Beverages',
    description: 'Chilled pink kokum and fresh coconut milk cooler lightly spiced with green chili and cilantro.',
    price: 90,
    dietary: 'veg',
  },
  {
    id: 'bv-2',
    name: 'Fresh Lime Soda (Sweet / Salt)',
    category: 'Beverages',
    description: 'Sparkling chilled limeade pressed fresh to order — refreshing alongside coastal spice.',
    price: 80,
    dietary: 'veg',
  },
  {
    id: 'bv-3',
    name: 'Classic Mango Lassi',
    category: 'Beverages',
    description: 'Thick chilled yogurt blended with ripe Alphonso mango pulp and a pinch of cardamom.',
    price: 130,
    dietary: 'veg',
  },
  {
    id: 'bv-4',
    name: 'Mint Cucumber Cooler',
    category: 'Beverages',
    description: 'Garden mint leaves muddled with crisp cucumber, lemon juice, and sparkling water.',
    price: 110,
    dietary: 'veg',
  },
  {
    id: 'bv-5',
    name: 'Masala Chai / Filter Coffee',
    category: 'Beverages',
    description: 'Freshly brewed aromatic spiced tea or strong South Indian style milk coffee.',
    price: 50,
    dietary: 'veg',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Evening Dining Room',
    category: 'Dining',
    caption: 'Warm brass lighting, deep green walls, and teak wood tables designed for unhurried family meals.',
    src: IMAGES.heroDining,
    alt: 'Warm evening dining room interior at Jess Family Restaurant with deep green walls and brass pendant lights',
    featuredSpan: true,
  },
  {
    id: 'gal-2',
    title: 'Goan Fish Curry & Kingfish Rava Fry',
    category: 'Dishes',
    caption: 'Fresh coconut-spiced fish curry served in terracotta beside steamed rice, crispy rava fry, and sol kadhi.',
    src: IMAGES.fishCurry,
    alt: 'Goan fish curry in a clay bowl served with rice, rava-fried kingfish, and sol kadhi',
  },
  {
    id: 'gal-3',
    title: 'Charcoal Tandoori Platter',
    category: 'Dishes',
    caption: 'Smoky chicken tikka skewers, seekh kebabs, mint chutney, and blistered butter garlic naan.',
    src: IMAGES.tandooriPlatter,
    alt: 'Tandoori platter with spiced skewers, butter garlic naan, mint chutney, and pickled onions',
  },
  {
    id: 'gal-4',
    title: 'Prawns Dum Biryani in Brass Handi',
    category: 'Dishes',
    caption: 'Saffron-layered basmati rice cooked with spiced coastal prawns, mint, and fried onions.',
    src: IMAGES.prawnsBiryani,
    alt: 'Goan prawns dum biryani in a hammered brass handi pot with cucumber raita',
  },
  {
    id: 'gal-5',
    title: 'Coastal Seafood Sharing Platter',
    category: 'Dishes',
    caption: 'Butter garlic tiger prawns, golden calamari rings, and spiced pan-seared pomfret for the whole table.',
    src: IMAGES.seafoodPlatter,
    alt: 'Coastal seafood platter featuring grilled pomfret, butter garlic prawns, and fried calamari',
  },
  {
    id: 'gal-6',
    title: 'Twilight Exterior & Family Evenings',
    category: 'Exterior',
    caption: 'Our welcoming doorway tucked behind JCB showroom in Verna, glowing warmly for dinner service.',
    src: IMAGES.exteriorGathering,
    alt: 'Twilight exterior of Jess Family Restaurant with green timber trim, palms, and families dining inside',
    featuredSpan: true,
  },
  {
    id: 'gal-7',
    title: 'Sunday Family Gatherings',
    category: 'Family Gatherings',
    caption: 'Generous sharing platters and calm seating make Sunday lunches a weekly tradition for local families.',
    src: IMAGES.heroDining,
    alt: 'Families sharing dinner together under warm pendant lights in the dining hall',
  },
];

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Rohan Fernandes',
    localNote: 'Local diner · Verna',
    rating: 5,
    dateLabel: 'Sample guest review',
    dishMention: 'Fish Curry & Kingfish Rava Fry',
    comment:
      'Consistent Goan taste every time we stop by after work in Verna. The rava-fried kingfish comes out crisp without being oily, and the staff always treats families warmly.',
  },
  {
    id: 'rev-2',
    author: 'Sneha Naik',
    localNote: 'Family dinner · Cortalim',
    rating: 4,
    dateLabel: 'Sample guest review',
    dishMention: 'Tandoori Platter & Prawns Biryani',
    comment:
      'Clean, comfortable seating for elders and kids alike. Easy to find once you turn behind the JCB showroom, and our weekend order of tandoori platter and biryani hit the spot.',
  },
  {
    id: 'rev-3',
    author: 'Vikram D’Souza',
    localNote: 'Regular guest · South Goa',
    rating: 5,
    dateLabel: 'Sample guest review',
    dishMention: 'Butter Garlic Prawns & Sol Kadhi',
    comment:
      'Honest portions and balanced spices. We like booking ahead for Sunday lunch — just remember they stay closed on Mondays! Great family atmosphere.',
  },
];

export const RESTAURANT_HIGHLIGHTS = [
  { label: 'Google Rating', value: '4.3 / 5', sub: 'From 1.3K reviews' },
  { label: 'Lunch Service', value: '11:30 AM – 3:30 PM', sub: 'Tuesday to Sunday' },
  { label: 'Dinner Service', value: '6:00 PM – 11:00 PM', sub: 'Closed on Mondays' },
  { label: 'Location', value: 'Behind JCB Showroom', sub: 'Verna, Cortalim, Goa' },
];
