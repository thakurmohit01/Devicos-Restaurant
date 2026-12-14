export const BUSINESS_INFO = {
  name: 'Devicos Restaurant & D Lounge Bar',
  shortName: 'DEVICOS',
  tagline: 'Est. 1970',
  established: 1970,
  address: '5, Mall Road (near Vijaya Bank), The Mall, Shimla, Himachal Pradesh 171001',
  shortAddress: '5, Mall Road (near Vijaya Bank), Shimla',
  hours: 'Open Daily, 10:30 AM – 10:30 PM',
  mobileDisplay: '+91-9816285000',
  mobileDial: '+919816285000',
  whatsappNumber: '919816285000',
  landlineDisplay: '0177 280 7910',
  landlineDial: '+911772807910',
  visitorNote:
    'Mall Road is a pedestrian-only heritage zone. Guests arriving by vehicle can park near Cart Road and take the HPTDC Shimla Lift directly up to The Mall, or enjoy a scenic 3-minute stroll down from The Ridge.',
};

export const MENU_CATEGORIES = [
  'Starters & Tandoor',
  'North Indian & Mughlai',
  'Chinese & Sizzlers',
  'Continental & Bites',
  'D Lounge Bar',
  'Desserts',
];

export const MENU_ITEMS = [
  // Starters & Tandoor
  {
    id: 'st-1',
    category: 'Starters & Tandoor',
    name: 'Paneer Tikka Shashlik',
    description: 'Cottage cheese cubes marinated in hung curd & Kashmiri spices, char-grilled with peppers and onions.',
    price: 395,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'st-2',
    category: 'Starters & Tandoor',
    name: 'Dahi Ke Kebab',
    description: 'Melt-in-mouth spiced hung yogurt patties with cardamom & toasted cashews, served with mint chutney.',
    price: 375,
    isVeg: true,
  },
  {
    id: 'st-3',
    category: 'Starters & Tandoor',
    name: 'Bharwan Tandoori Khumb',
    description: 'Button mushrooms stuffed with herbed cheese, garlic, and crushed black pepper, roasted in the clay oven.',
    price: 385,
    isVeg: true,
  },
  {
    id: 'st-4',
    category: 'Starters & Tandoor',
    name: 'Murg Malai Tikka',
    description: 'Succulent boneless chicken marinated overnight in cream, royal cumin, and white pepper, skewered in tandoor.',
    price: 475,
    isVeg: false,
    badge: "Chef's Signature",
  },
  {
    id: 'st-5',
    category: 'Starters & Tandoor',
    name: 'Tandoori Murg (Half / Full)',
    description: 'Classic smoky clay-oven roasted spring chicken steeped in traditional mustard oil and robust spiced yogurt.',
    price: 495,
    isVeg: false,
  },
  {
    id: 'st-6',
    category: 'Starters & Tandoor',
    name: 'Mutton Seekh Gilafi',
    description: 'Minced lamb skewers coated with finely diced bell peppers, fresh coriander, and aromatic garam masala.',
    price: 545,
    isVeg: false,
  },

  // North Indian & Mughlai
  {
    id: 'ni-1',
    category: 'North Indian & Mughlai',
    name: 'Dal Makhani Devicos Heritage',
    description: 'Whole black lentils slow-simmered overnight over charcoal embers, finished with white butter and cream.',
    price: 385,
    isVeg: true,
    badge: 'Since 1970',
  },
  {
    id: 'ni-2',
    category: 'North Indian & Mughlai',
    name: 'Paneer Lababdar',
    description: 'Soft cottage cheese simmered in a velvety tomato-cashew gravy tempered with kasturi methi.',
    price: 425,
    isVeg: true,
  },
  {
    id: 'ni-3',
    category: 'North Indian & Mughlai',
    name: 'Subz Nizami Handi (Vegan Option)',
    description: 'Seasonal hill vegetables tossed in rich roasted onion-spice masala; available dairy-free on request.',
    price: 375,
    isVeg: true,
  },
  {
    id: 'ni-4',
    category: 'North Indian & Mughlai',
    name: 'Old Delhi Butter Chicken',
    description: 'Tandoor-charred chicken tikka simmered in a rich, mildly sweet satin makhani sauce.',
    price: 525,
    isVeg: false,
    badge: 'Guest Favorite',
  },
  {
    id: 'ni-5',
    category: 'North Indian & Mughlai',
    name: 'Rogan Josh Kashmiri',
    description: 'Tender pieces of lamb braised slowly with ratan jot, fennel, dry ginger, and aromatic whole spices.',
    price: 585,
    isVeg: false,
  },
  {
    id: 'ni-6',
    category: 'North Indian & Mughlai',
    name: 'Assorted Tandoori Bread Basket',
    description: 'Freshly baked Garlic Naan, Butter Naan, Laccha Paratha, and Tandoori Roti straight from the tandoor.',
    price: 265,
    isVeg: true,
  },

  // Chinese & Sizzlers
  {
    id: 'cs-1',
    category: 'Chinese & Sizzlers',
    name: 'Devicos Classic Veg Sizzler',
    description: 'Grilled cottage cheese steak, herb rice, sautéed mountain veggies, fries, and peppery brown sauce on a smoking cast-iron plate.',
    price: 565,
    isVeg: true,
    badge: 'Mall Road Icon',
  },
  {
    id: 'cs-2',
    category: 'Chinese & Sizzlers',
    name: 'Crispy Chilli Honey Lotus Stem',
    description: 'Wok-tossed crunchy lotus stem glazed with toasted sesame seeds, dry red chillies, and wildflower honey.',
    price: 395,
    isVeg: true,
  },
  {
    id: 'cs-3',
    category: 'Chinese & Sizzlers',
    name: 'Hakka Noodles & Manchurian Bowl',
    description: 'Wok-seared julienne vegetable noodles paired with classic Indo-Chinese garlic soy vegetable dumplings.',
    price: 365,
    isVeg: true,
  },
  {
    id: 'cs-4',
    category: 'Chinese & Sizzlers',
    name: 'Smoky Pepper Chicken Sizzler',
    description: 'Char-grilled chicken breast, black pepper jus, buttered vegetables, golden wedges, and garlic fried rice.',
    price: 645,
    isVeg: false,
    badge: 'Bestseller',
  },
  {
    id: 'cs-5',
    category: 'Chinese & Sizzlers',
    name: 'Kung Pao Chicken',
    description: 'Diced chicken wok-tossed with roasted peanuts, bell peppers, Sichuan peppercorns, and dark soy glaze.',
    price: 465,
    isVeg: false,
  },
  {
    id: 'cs-6',
    category: 'Chinese & Sizzlers',
    name: 'Lamb in Hot Garlic Sauce',
    description: 'Sliced tender lamb stir-fried with burnt garlic, scallions, and fiery chilli bean sauce.',
    price: 565,
    isVeg: false,
  },

  // Continental & Bites
  {
    id: 'cb-1',
    category: 'Continental & Bites',
    name: 'Baked Vegetable Au Gratin',
    description: 'Garden vegetables folded in creamy nutmeg béchamel, topped with mature cheddar and baked golden.',
    price: 435,
    isVeg: true,
  },
  {
    id: 'cb-2',
    category: 'Continental & Bites',
    name: 'Penne Arrabbiata / Alfredo',
    description: 'Choice of slow-cooked spicy San Marzano tomato basil sauce or rich parmesan garlic cream sauce with garlic bread.',
    price: 415,
    isVeg: true,
  },
  {
    id: 'cb-3',
    category: 'Continental & Bites',
    name: 'Mall Road Club Sandwich & Fries',
    description: 'Triple-decker toasted sandwich layered with spiced grilled veggies, coleslaw, cheese slice, and crisp fries.',
    price: 325,
    isVeg: true,
  },
  {
    id: 'cb-4',
    category: 'Continental & Bites',
    name: 'Herb-Crusted Grilled Chicken Stroganoff',
    description: 'Pan-seared chicken strips in creamy mushroom paprika sauce served alongside buttered parsley rice.',
    price: 535,
    isVeg: false,
  },
  {
    id: 'cb-5',
    category: 'Continental & Bites',
    name: 'Classic Crumbed Fish & Chips',
    description: 'Golden panko-fried fillets served with house tartar dip, malt vinegar, and seasoned potato wedges.',
    price: 545,
    isVeg: false,
  },
  {
    id: 'cb-6',
    category: 'Continental & Bites',
    name: 'Loaded Lounge Nachos Grande',
    description: 'Crisp corn tortillas topped with warm queso, jalapenos, pico de gallo, refried beans, and sour cream.',
    price: 365,
    isVeg: true,
  },

  // D Lounge Bar
  {
    id: 'bar-1',
    category: 'D Lounge Bar',
    name: 'Shimla Spiced Old Fashioned',
    description: 'Aged bourbon infused with Himalayan cinnamon & clove bitters, demerara sugar, and expressed orange peel.',
    price: 525,
    isVeg: true,
    badge: 'House Signature',
  },
  {
    id: 'bar-2',
    category: 'D Lounge Bar',
    name: 'Himachal Orchard Mulled Sangria',
    description: 'Robust red wine steeped with crisp Kinnaur apples, citrus zest, star anise, and brandy—served chilled or warm.',
    price: 495,
    isVeg: true,
    badge: 'Evening Favorite',
  },
  {
    id: 'bar-3',
    category: 'D Lounge Bar',
    name: 'Deodar Mist Gin Smash',
    description: 'Botanical craft gin shaken with muddled basil, elderflower tonic, cucumber ribbon, and lime.',
    price: 485,
    isVeg: true,
  },
  {
    id: 'bar-4',
    category: 'D Lounge Bar',
    name: 'Curated Indian & Imported Wines (By Glass)',
    description: 'Handpicked Cabernet Shiraz, Sauvignon Blanc, and crisp Rosé selections poured at cellar temperature.',
    price: 450,
    isVeg: true,
  },
  {
    id: 'bar-5',
    category: 'D Lounge Bar',
    name: 'Chilled Draught & Craft Beers',
    description: 'Selection of refreshing premium lagers, wheat beers, and domestic favorites served in frosted mugs.',
    price: 295,
    isVeg: true,
  },
  {
    id: 'bar-6',
    category: 'D Lounge Bar',
    name: 'Spiced Apple & Ginger Sparkler (Zero Proof)',
    description: 'Fresh Shimla apple press, fiery ginger reduction, mint, and sparkling soda—crafted alcohol-free.',
    price: 265,
    isVeg: true,
  },

  // Desserts
  {
    id: 'ds-1',
    category: 'Desserts',
    name: 'Sizzling Walnut Brownie with Vanilla Bean',
    description: 'Warm dark chocolate Himachal-walnut brownie served on a hot platter with vanilla ice cream & fudge pour.',
    price: 325,
    isVeg: true,
    badge: 'Must Try',
  },
  {
    id: 'ds-2',
    category: 'Desserts',
    name: 'Hot Gulab Jamun (2 Pcs)',
    description: 'Soft khoya dumplings steeped in saffron-cardamom sugar syrup, served piping hot on chilly Shimla evenings.',
    price: 195,
    isVeg: true,
  },
  {
    id: 'ds-3',
    category: 'Desserts',
    name: 'Kesar Pista Matka Kulfi',
    description: 'Traditional slow-reduced creamy kulfi infused with Kashmir saffron strands and roasted pistachios.',
    price: 235,
    isVeg: true,
  },
  {
    id: 'ds-4',
    category: 'Desserts',
    name: 'Warm Apple Crumble Tart',
    description: 'Cinnamon-spiced local apples baked under a buttery oat streusel crust, finished with warm custard.',
    price: 295,
    isVeg: true,
  },
];

export const EVENTS_LIST = [
  {
    title: 'Birthday Parties',
    occasionValue: 'Birthday Party',
    tag: 'Milestone Celebrations',
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
    description:
      'Celebrate another year in our warm split-level dining lounge with custom cake table arrangements, sizzling sharing platters, and upbeat evening music right on Mall Road.',
  },
  {
    title: 'Anniversaries',
    occasionValue: 'Anniversary',
    tag: 'Intimate Evenings',
    image:
      'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=80',
    description:
      'Toast to your journey together over ambient golden lighting, tucked-away corner booths, signature cocktails, and timeless Mughlai and Continental courses.',
  },
  {
    title: 'Kitty Parties',
    occasionValue: 'Kitty Party',
    tag: 'Daytime Gatherings',
    image:
      'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=900&q=80',
    description:
      'Host effortless afternoon get-togethers with customizable starter packages, refreshing mocktails, attentive table service, and comfortable group seating.',
  },
  {
    title: 'Holiday & Themed Parties',
    occasionValue: 'Holiday / Themed Party',
    tag: 'Festive Nights',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80',
    description:
      'From winter carnival evenings and Christmas dinners to New Year countdowns on The Mall, D Lounge Bar brings Shimla’s festive spirit alive with curated pours and lively energy.',
  },
  {
    title: 'Corporate Meetings',
    occasionValue: 'Corporate Meeting',
    tag: 'Executive Hospitality',
    image:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
    description:
      'Impress visiting clients and colleagues with polished multi-cuisine luncheons, quiet split-level table zones, seamless billing, and post-meeting lounge drinks.',
  },
  {
    title: 'Wine Pairing Dinners',
    occasionValue: 'Wine Pairing Dinner',
    tag: 'Curated Tasting',
    image:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80',
    description:
      'Savor an elevated evening where handpicked reds and whites are thoughtfully paired alongside char-grilled tandoori kebabs, herb-crusted mains, and artisanal desserts.',
  },
];

export const GUEST_REVIEWS = [
  {
    name: 'Vikramaditya Mehta',
    origin: 'Chandigarh',
    visitType: 'Family Dinner • Main Dining Hall',
    rating: 5,
    quote:
      'Walking into Devicos after an evening stroll on chilly Mall Road feels timeless. Their smoking veg & chicken sizzlers and Dal Makhani have kept the exact same soul and generous portions we loved years ago.',
  },
  {
    name: 'Ananya & Rohan Kapoor',
    origin: 'New Delhi',
    visitType: 'Anniversary Evening • D Lounge Bar',
    rating: 5,
    quote:
      'We tucked into the upper split-level lounge corner for cocktails and tandoori starters. Moody lighting, crisp Old Fashioneds, melt-in-mouth Malai Tikka, and genuinely warm staff who never rush you.',
  },
  {
    name: 'Dr. Harpreet Singh Gill',
    origin: 'Shimla Local',
    visitType: 'Group Gathering • Split-Level Seating',
    rating: 5,
    quote:
      'A true Mall Road institution since 1970. Very few places balance a classy lounge bar vibe while remaining completely welcoming for multi-generational families—with wheelchair convenience and prompt service.',
  },
  {
    name: 'Meera Sundaram',
    origin: 'Bengaluru',
    visitType: 'Holiday Lunch • Mall Road',
    rating: 5,
    quote:
      'Right near the HPTDC lift exit on The Mall! Loved how clearly the staff accommodated our vegan and vegetarian preferences without compromising on rich North Indian and Indo-Chinese flavors.',
  },
];

export const BOOKING_TIME_SLOTS = [
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
];

export const GUEST_COUNT_OPTIONS = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '7 Guests',
  '8 Guests',
  '9 Guests',
  '10 Guests',
  '11 Guests',
  '12 Guests',
  '12+ Guests (Large Group / Event)',
];

export const SEATING_PREFERENCES = [
  'Main Dining Hall',
  'D Lounge Bar',
  'Split-Level / Cozy Corner',
  'No Preference',
];

export const OCCASION_OPTIONS = [
  'Casual Dining',
  'Birthday Party',
  'Anniversary',
  'Kitty Party',
  'Corporate Meeting',
  'Wine Pairing Dinner',
  'Holiday / Themed Party',
];
