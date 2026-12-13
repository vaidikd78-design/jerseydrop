export type ProductCategory =
  | 'jerseys'
  | 'retros'
  | 'f1'
  | 'jackets'
  | 'hoodies'
  | 'boots';

export type ProductTier =
  | 'AUTHENTIC'
  | 'NORMAL'
  | 'DUPES'
  | 'JACKETS'
  | 'HOODIES'
  | 'BOOTS';

export type FilterTab = 'all' | 'jerseys' | 'long-sleeves' | 'retros' | 'f1';
export type NormalFilterTab = 'all' | 'jerseys' | 'retros';
export type BootsFilterTab = 'all' | 'trainer' | 'elite';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface Product {
  id: string;
  code: string;
  title: string;
  tier?: ProductTier;
  category: ProductCategory;
  bootGrade?: 'trainer' | 'elite';
  price: number;
  originalPrice?: number;
  isNewDrop: boolean;
  isFeatured?: boolean;
  images: string[];
  description: string;
  fabric: string;
  fit: string;
  sizes: string[];
  accentNote?: string;
}

export interface PriceIndexItem {
  category: ProductCategory;
  label: string;
  startingPrice: number;
  pricePrefix?: string;
  countLabel: string;
}

export interface LookbookFrame {
  id: string;
  code: string;
  caption: string;
  location: string;
  image: string;
  productId: string;
}

export const STORE_CONFIG = {
  brandName: 'JERSEYDROP',
  logoImage: '', // Optional: set to '/images/logo.png' if using a custom wordmark image
  heroImage: '/images/hero.jpg',
  tickerText:
    'XMAS SALE LIVE • AUTHENTIC JERSEYS ₹1,399 • F1 JERSEYS ₹2,200 • NORMAL ₹800 (RETROS ₹1,000) • DUPES ₹600 • JACKETS & HOODIES ₹2,550 • BOOTS FROM ₹4,000',
  whatsappNumber: '919211350050',
  whatsappDisplay: '+91 92113 50050',
  whatsappDesks: [
    {
      id: 'desk2',
      name: 'Desk 2',
      buttonLabel: 'WHATSAPP — DESK 2',
      number: '919211350050',
      display: '+91 92113 50050',
    },
    {
      id: 'vaidik',
      name: 'Vaidik',
      buttonLabel: 'WHATSAPP — VAIDIK',
      number: '919310367286',
      display: '+91 93103 67286',
    },
  ],
  instagramHandle: 'jersey.drop_admin',
  instagramUrl: 'https://instagram.com/jersey.drop_admin',
  deliveryNote: 'Faridabad & Delhi NCR dispatch. Pan-India tracked shipping.',
  combo: {
    category: 'jerseys' as ProductCategory,
    pairPrice: 0,
    label: 'XMAS SALE • MATCHDAY JERSEYS ₹800 FLAT',
  },
} as const;

export const HERO_COPY = {
  eyebrow: 'NEW SEASON & ARCHIVE DROPS',
  headline: 'MATCHDAY KITS. BUILT DIFFERENT.',
  subline:
    'Authentic jerseys at ₹1,399, F1 jerseys at ₹2,200, archive retros at ₹2,300, jackets & hoodies at ₹2,550 & boots from ₹4,000.',
  primaryCta: 'SHOP AUTHENTIC DROP',
} as const;

export const PRICE_INDEX_STRIP: PriceIndexItem[] = [
  {
    category: 'jerseys',
    label: 'Jerseys',
    startingPrice: 1399,
    pricePrefix: 'Flat',
    countLabel: '01 / MATCH KITS',
  },
  {
    category: 'retros',
    label: 'Retros',
    startingPrice: 2300,
    countLabel: '02 / ARCHIVE',
  },
  {
    category: 'jackets',
    label: 'Jackets',
    startingPrice: 2550,
    countLabel: '03 / OUTERWEAR',
  },
  {
    category: 'boots',
    label: 'Boots',
    startingPrice: 4000,
    countLabel: '04 / FG & TF',
  },
];

export const CATEGORY_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'jerseys', label: 'Matchday Jerseys · ₹1,399' },
  { id: 'long-sleeves', label: 'Long Sleeves · ₹1,700' },
  { id: 'retros', label: 'Authentic Retros · ₹2,300' },
  { id: 'f1', label: 'F1 Jerseys · ₹2,200' },
];

export const NORMAL_TABS: { id: NormalFilterTab; label: string }[] = [
  { id: 'all', label: 'All Normal' },
  { id: 'jerseys', label: 'Matchday Jerseys · ₹800' },
  { id: 'retros', label: 'Normal Retros · ₹1,000' },
];

export const BOOTS_TABS: { id: BootsFilterTab; label: string }[] = [
  { id: 'all', label: 'All Boots' },
  { id: 'trainer', label: 'Trainer Boots · ₹4,000' },
  { id: 'elite', label: 'Elite Boots · ₹4,500' },
];

export const SIZE_GUIDE_DATA = {
  apparel: [
    { size: 'S', chest: '36–38"', length: '70 cm', fitNote: 'Sharp tailored' },
    { size: 'M', chest: '38–40"', length: '72 cm', fitNote: 'Standard match' },
    { size: 'L', chest: '40–42"', length: '74 cm', fitNote: 'Relaxed street' },
    { size: 'XL', chest: '42–44"', length: '76 cm', fitNote: 'Boxy oversize' },
  ],
  boots: [
    { uk: 'UK 7', eu: 'EU 41', cm: '26.0 cm' },
    { uk: 'UK 8', eu: 'EU 42', cm: '27.0 cm' },
    { uk: 'UK 9', eu: 'EU 43', cm: '28.0 cm' },
    { uk: 'UK 10', eu: 'EU 44', cm: '29.0 cm' },
  ],
  craftNotes: [
    {
      code: '01 / FIT',
      title: 'PLAYER VS FAN FIT',
      body: 'Player-spec kits feature laser-cut ventilation and a sculpted athletic torso. Size up one for a relaxed streetwear drape; Fan-spec kits run true to chest.',
    },
    {
      code: '02 / CRESTS',
      title: 'STITCHED ARCHIVE CRESTS',
      body: 'All Retro editions carry high-density woven jacquard badges, raised embroidery, and heavyweight 240 GSM pique collars built to outlast seasons.',
    },
    {
      code: '03 / TRACTION',
      title: 'FG BOOT SOLEPLATES',
      body: 'Firm-Ground (FG) TPU split soleplates with chevron stud geometry engineered for natural grass and high-grade artificial turf pitches.',
    },
  ],
} as const;

export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'lb-01',
    code: 'LOOK 01 // CONNAUGHT PLACE',
    caption: 'Real Madrid Originals Cream & Royal Track Shell for city layering.',
    location: 'NEW DELHI',
    image: '/products/real-madrid-originals-jacket.jpeg',
    productId: 'real-madrid-originals-jacket',
  },
  {
    id: 'lb-02',
    code: 'LOOK 02 // HAUZ KHAS',
    caption: 'Barcelona 25/26 Home Long Sleeve Player Edition on matchday.',
    location: 'SOUTH DELHI',
    image: '/products/barcelona-2526-home-ls-player.jpeg',
    productId: 'barcelona-2526-home-ls-player',
  },
  {
    id: 'lb-03',
    code: 'LOOK 03 // GURGAON CYBER',
    caption: 'Man Utd 2008 Moscow Final Ronaldo #7 Long Sleeve Archive.',
    location: 'DELHI NCR',
    image: '/products/man-utd-2008-ronaldo-ls-front.jpeg',
    productId: 'man-utd-2008-ronaldo-ls-retro',
  },
  {
    id: 'lb-04',
    code: 'LOOK 04 // NIGHT PITCH',
    caption: 'Mercurial Vapor 16 Elite FG Volt/White for floodlit 7v7 sessions.',
    location: 'NOIDA TURF',
    image: '/products/vapor-16-volt-fg.jpeg',
    productId: 'vapor-16-volt-fg',
  },
];

export const PRODUCTS: Product[] = [
  {
    "id": "barcelona-2526-home-ls-player",
    "code": "JD-JRS-001",
    "title": "FC Barcelona 25/26 Home Long Sleeve Player",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/barcelona-2526-home-ls-player.jpeg"
    ],
    "description": "Player-spec long sleeve Blaugrana gradient stripes with royal sleeves, yellow Spotify cresting, and Ambilight sleeve hit.",
    "fabric": "165 GSM Engineered Dri-Fit ADV Jacquard",
    "fit": "Player Slim Fit (Size up for boxy street drape)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "uruguay-2026-away-ls-player",
    "code": "JD-JRS-002",
    "title": "Uruguay 2026 Away Long Sleeve Player",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/uruguay-2026-away-ls-player.jpeg"
    ],
    "description": "Midnight navy player-spec long sleeve with electric cobalt radial sun graphic and centered 4-star AUF crest.",
    "fabric": "165 GSM Textured Player-Version Knit",
    "fit": "Player Slim Fit (Size up for relaxed drape)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-2526-home-ss",
    "code": "JD-JRS-003",
    "title": "FC Barcelona 25/26 Home Short Sleeve",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/barcelona-2526-home-ss.jpeg"
    ],
    "description": "Classic Blaugrana vertical stripe matchday shirt with gold Swoosh, yellow Spotify chest badge, and breathable side gussets.",
    "fabric": "160 GSM Dri-Fit Micro-Mesh Polyester",
    "fit": "Standard Fan / Street Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-home-ls-player",
    "code": "JD-JRS-004",
    "title": "Man City Home Long Sleeve Player Edition",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/man-city-home-ls-player.jpeg"
    ],
    "description": "Sky-blue-to-ice-white diamond jacquard long sleeve featuring Ultraweave construction and crisp white CITY cuffs.",
    "fabric": "155 GSM Ultraweave Performance Jacquard",
    "fit": "Athletic Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ferrari-2025-team-jersey",
    "code": "JD-JRS-005",
    "title": "Scuderia Ferrari 2025 Team Jersey",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/ferrari-2025-team-jersey.jpeg"
    ],
    "description": "Rosso Corsa paddock jersey with crisp white side piping, official Scuderia shield, and full 2025 team sponsor lockups.",
    "fabric": "165 GSM DryCell Motorsport Knit",
    "fit": "Standard Street / Paddock Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-2008-ronaldo-ls-retro",
    "code": "JD-RET-006",
    "title": "Man Utd 2008 Moscow Final LS — Ronaldo #7",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/man-utd-2008-ronaldo-ls-front.jpeg",
      "/products/man-utd-2008-ronaldo-ls-back.jpeg"
    ],
    "description": "Luzhniki 2008 Champions League Final long sleeve with gold Moscow chest embroidery, AIG box logo, and Ronaldo #7 back print.",
    "fabric": "220 GSM Vintage NikeFIT Interlock",
    "fit": "Boxy 00s Archive Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "france-1998-zidane-retro",
    "code": "JD-RET-007",
    "title": "France 1998 World Cup Final — Zidane #10",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/france-1998-zidane-retro.jpeg"
    ],
    "description": "Iconic Stade de France 98 royal blue shirt with tri-color polo collar, red-and-white chest bands, and #10 front print.",
    "fabric": "235 GSM Heavyweight 90s Mesh Knit",
    "fit": "Relaxed 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-2018-ronaldo-ls-retro",
    "code": "JD-RET-008",
    "title": "Real Madrid 2017/18 UCL LS — Ronaldo #7",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/real-madrid-2018-ronaldo-ls-retro.jpeg"
    ],
    "description": "Crisp white long sleeve archive edition with sky-blue Ronaldo #7 typography and 12-time Champions League sleeve badges.",
    "fabric": "190 GSM Climacool Archive Poly",
    "fit": "Standard Match Archive Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2012-away-ls-retro",
    "code": "JD-RET-009",
    "title": "Portugal 2012 Euro Semi-Final LS Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/portugal-2012-away-ls-retro.jpeg"
    ],
    "description": "Clean white long sleeve featuring the signature green-and-red cross and Portugal vs Spain 27/06/2012 match detail.",
    "fabric": "195 GSM Dri-FIT Vintage Knit",
    "fit": "Tailored Classic Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "santos-2012-centenary-retro",
    "code": "JD-RET-010",
    "title": "Santos 2012/13 Home — Neymar Jr #11",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/santos-2012-centenary-retro.jpeg",
      "/products/jd-024-santos-12-13-home-neymar-jr-11.jpeg"
    ],
    "description": "Neymar-era Vila Belmiro centenary white shirt with 1912–2012 crown crest, Banco BMG front hit, and Netshoes sleeves.",
    "fabric": "200 GSM Dri-FIT Pique Knit",
    "fit": "Relaxed Classic Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-originals-jacket",
    "code": "JD-JKT-011",
    "title": "Real Madrid Originals Raglan Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/real-madrid-originals-jacket.jpeg"
    ],
    "description": "Cream heavyweight fleece body contrasted with royal blue 3-stripe raglan sleeves, Trefoil logo, and embroidered Madrid crest.",
    "fabric": "320 GSM Cotton-Poly Brushed Fleece",
    "fit": "Boxy Street Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "man-utd-2008-moscow-hoodie-black",
    "code": "JD-JKT-012",
    "title": "Man Utd 2008 Moscow Final Hoodie — Black",
    "category": "hoodies",
    "price": 2550,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/man-utd-2008-moscow-hoodie-black.jpeg"
    ],
    "description": "Stealth matte black pullover hoodie with gold Luzhniki 2008 Final embroidery, stitched club crest, and crisp AIG chest print.",
    "fabric": "360 GSM Heavyweight French Terry",
    "fit": "Oversized Boxy Street Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "HOODIES"
  },
  {
    "id": "man-utd-2008-moscow-hoodie-red",
    "code": "JD-JKT-013",
    "title": "Man Utd 2008 Moscow Final Hoodie — Red",
    "category": "hoodies",
    "price": 2550,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/man-utd-2008-moscow-hoodie-red.jpeg"
    ],
    "description": "Heritage devil-red pullover hoodie celebrating the 2008 Moscow Final with gold chest detailing and kangaroo pocket.",
    "fabric": "360 GSM Heavyweight French Terry",
    "fit": "Oversized Boxy Street Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "HOODIES"
  },
  {
    "id": "vapor-16-volt-fg",
    "code": "JD-BTS-014",
    "title": "Nike Mercurial Vapor 16 Elite FG — Volt/White",
    "category": "boots",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/vapor-16-volt-fg.jpeg"
    ],
    "description": "High-vis volt GripKnit speed boot with bold outlined Swoosh, low-cut Flyknit collar, and translucent chevron FG soleplate.",
    "fabric": "GripKnit Upper / Air-Zoom FG Plate",
    "fit": "Snug Speed Last (True to UK size)",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ],
    "tier": "BOOTS",
    "bootGrade": "elite"
  },
  {
    "id": "real-madrid-11-12-home-ls-ronaldo-7-015",
    "code": "JD-RET-015",
    "title": "Real Madrid 11/12 Home Long Sleeve — Ronaldo #7",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-015-real-madrid-11-12-home-ls-ronaldo-7.jpeg",
      "/products/jd-015-real-madrid-11-12-home-ls-ronaldo-7-2.jpeg"
    ],
    "description": "Iconic 2011/12 La Liga record-season white polo long-sleeve finished with metallic gold 3-stripes and Ronaldo #7 back print.",
    "fabric": "170 GSM Adidas Climacool Interlock",
    "fit": "Classic Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-14-15-home-ucl-final-messi-10-016",
    "code": "JD-RET-016",
    "title": "FC Barcelona 14/15 Home UCL Final — Messi #10",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-016-barcelona-14-15-home-ucl-final-messi-10.jpeg",
      "/products/jd-016-barcelona-14-15-home-ucl-final-messi-10-2.jpeg"
    ],
    "description": "Treble-winning 2015 Berlin UCL Final Blaugrana shirt detailed with Senyera collar insert, matchday chest print, and Messi #10 on the reverse.",
    "fabric": "165 GSM Nike Dri-Fit Mesh",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-2002-world-cup-home-9-017",
    "code": "JD-RET-017",
    "title": "Brazil 2002 World Cup Home — #9",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-017-brazil-2002-world-cup-home-9.jpeg"
    ],
    "description": "Canary yellow 2002 World Cup triumph shirt featuring forest green trim, four-star CBF crest, and central #9 numbering.",
    "fabric": "185 GSM NikeFit Poly Pique",
    "fit": "Boxy Early-2000s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-07-08-ucl-moscow-ls-duo-018",
    "code": "JD-RET-018",
    "title": "Man Utd 07/08 UCL Final Moscow Home & Away LS Duo",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-018-man-utd-07-08-ucl-moscow-ls-duo.jpeg"
    ],
    "description": "2007/08 Moscow Champions League Final red home and black away AIG long-sleeve pairing finished with UCL Starball patches.",
    "fabric": "180 GSM NikeFit Double-Knit Poly",
    "fit": "Relaxed 2000s Long Sleeve Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-16-17-away-ls-cardiff-ronaldo-7-019",
    "code": "JD-RET-019",
    "title": "Real Madrid 16/17 Away LS Cardiff Final — Ronaldo #7",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-019-real-madrid-16-17-away-ls-cardiff-ronaldo-7.jpeg",
      "/products/jd-019-real-madrid-16-17-away-ls-cardiff-ronaldo-7-2.jpeg"
    ],
    "description": "Cardiff 2017 Champions League Final purple Adizero long-sleeve stamped with CWC gold crest, match text, and Ronaldo #7.",
    "fabric": "145 GSM Adidas Adizero Lightweight Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "france-1998-world-cup-home-zidane-10-020",
    "code": "JD-RET-020",
    "title": "France 1998 World Cup Home — Zidane #10",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-020-france-1998-world-cup-home-zidane-10.jpeg"
    ],
    "description": "France's 1998 World Cup winning royal blue shirt with tricolour ribbed trim and shadowed Zidane #10 back print.",
    "fabric": "210 GSM Retro Poly Jacquard",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-2014-world-cup-final-away-10-021",
    "code": "JD-RET-021",
    "title": "Argentina 2014 World Cup Final Away — #10",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-021-argentina-2014-world-cup-final-away-10.jpeg"
    ],
    "description": "Rio 2014 World Cup Final navy-to-royal striped away shirt detailed with gold #10, matchday lettering, and Brazil 2014 sleeve patches.",
    "fabric": "160 GSM Adidas Climacool Interlock",
    "fit": "Regular Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-17-18-home-ls-ucl-022",
    "code": "JD-RET-022",
    "title": "Real Madrid 17/18 Home Long Sleeve UCL",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-022-real-madrid-17-18-home-ls-ucl.jpeg"
    ],
    "description": "Crisp white 2017/18 UCL long-sleeve accented with sky-teal Adidas shoulder stripes, diagonal tonal weave, and 12-titles sleeve badge.",
    "fabric": "165 GSM Adidas Climacool Textured Poly",
    "fit": "Classic Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-2007-ucl-final-athens-away-ls-023",
    "code": "JD-RET-023",
    "title": "AC Milan 2007 UCL Final Athens Away Long Sleeve",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-023-ac-milan-2007-ucl-final-athens-away-ls.jpeg"
    ],
    "description": "Athens 2007 Champions League Final white Formotion long-sleeve featuring curved Rossoneri piping, gold final embroidery, and UCL patches.",
    "fabric": "175 GSM Adidas Formotion Mesh",
    "fit": "Athletic Formotion Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-06-07-home-ls-ucl-025",
    "code": "JD-RET-025",
    "title": "AC Milan 06/07 Home Long Sleeve UCL — Kaká #22",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-025-ac-milan-06-07-home-ls-ucl.jpeg",
      "/products/jd-030-ac-milan-2007-ucl-retro-ls-kaka-22.jpeg"
    ],
    "description": "Classic 2006/07 Rossoneri black-and-red striped long-sleeve framed by gold piping, polo collar, bwin sponsor, and UCL badges.",
    "fabric": "175 GSM Adidas Climacool Interlock",
    "fit": "Relaxed 2000s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-2012-ucl-final-munich-home-026",
    "code": "JD-RET-026",
    "title": "Chelsea 2012 UCL Final Munich Home — Drogba #11",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-026-chelsea-2012-ucl-final-munich-home.jpeg",
      "/products/jd-028-chelsea-0608-home-retro-drogba-11.jpeg"
    ],
    "description": "2012 Munich UCL Final royal blue Chelsea shirt with tonal horizontal hoops, Samsung front print, and matchday chest detail.",
    "fabric": "165 GSM Adidas Climacool Jacquard",
    "fit": "Regular Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-2002-home-retro-ronaldo-9-027",
    "code": "JD-RET-027",
    "title": "Brazil 2002 World Cup Home Retro — Ronaldo #9",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-027-brazil-2002-home-retro-ronaldo-9.jpeg"
    ],
    "description": "Iconic canary yellow 2002 World Cup Brazil shirt featuring dark green shoulder piping and classic Ronaldo #9 back print.",
    "fabric": "210 GSM Retro Dri-Fit Mesh",
    "fit": "Boxy Early-2000s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-0708-away-ucl-retro-ls-029",
    "code": "JD-RET-029",
    "title": "Manchester United 07/08 Away UCL Retro LS",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-029-man-utd-0708-away-ucl-retro-ls.jpeg"
    ],
    "description": "Stealth black long-sleeve 2007/08 away shirt finished with red shoulder piping, boxed AIG front print, and UCL starball badge.",
    "fabric": "210 GSM Retro Dri-Fit Pique",
    "fit": "Relaxed Long-Sleeve Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-0708-home-ucl-retro-ls-ronaldo-7-031",
    "code": "JD-RET-031",
    "title": "Manchester United 07/08 Home UCL Retro LS — Ronaldo #7",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-031-man-utd-0708-home-ucl-retro-ls-ronaldo-7.jpeg"
    ],
    "description": "Moscow 2008 UCL-winning red long-sleeve featuring metallic champagne Ronaldo #7 back lettering, MUFC bar detail, and starball patch.",
    "fabric": "210 GSM Retro Dri-Fit Pique",
    "fit": "Relaxed Long-Sleeve Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-2627-away-player-ls-032",
    "code": "JD-JRS-032",
    "title": "AC Milan 26/27 Away Player LS",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-032-ac-milan-2627-away-player-ls.jpeg"
    ],
    "description": "Crisp white 26/27 away player long-sleeve patterned with tonal phoenix wings, gold 1899 laurel crest, and Rossoneri collar trim.",
    "fabric": "145 GSM PUMA ULTRAWEAVE",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-2627-third-player-ls-033",
    "code": "JD-JRS-033",
    "title": "FC Barcelona 26/27 Third Player LS",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-033-barcelona-2627-third-player-ls.jpeg"
    ],
    "description": "90s-inspired turquoise and frost-green split zigzag 26/27 third long-sleeve accented with navy collar trim and red-outlined Swoosh.",
    "fabric": "155 GSM Nike Dri-FIT ADV Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "juventus-2627-home-player-ls-034",
    "code": "JD-JRS-034",
    "title": "Juventus 26/27 Home Player LS",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-034-juventus-2627-home-player-ls.jpeg"
    ],
    "description": "Tailored black-and-white striped 26/27 player long-sleeve topped with a crisp white polo collar and metallic gold crest and Jeep print.",
    "fabric": "150 GSM CLIMACOOL+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-2627-home-player-ls-035",
    "code": "JD-JRS-035",
    "title": "Chelsea 26/27 Home Player LS",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-035-chelsea-2627-home-player-ls.jpeg"
    ],
    "description": "Bright blue 26/27 home player long-sleeve with an oversized tonal embossed club crest, single-button polo collar, and gold rampant lion.",
    "fabric": "155 GSM Nike Aero-FIT Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-2627-home-player-ls-037",
    "code": "JD-JRS-037",
    "title": "AC Milan 26/27 Home Player LS",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-037-ac-milan-2627-home-player-ls.jpeg"
    ],
    "description": "Classic wide red-and-black striped 26/27 San Siro player long-sleeve with ribbed Rossoneri crewneck and sleek black sleeves.",
    "fabric": "145 GSM PUMA ULTRAWEAVE",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-2627-home-player-ls-038",
    "code": "JD-JRS-038",
    "title": "Bayern Munich 26/27 Home Player LS",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/jd-038-bayern-munich-2627-home-player-ls.jpeg"
    ],
    "description": "Scarlet red 26/27 Bavarians player long-sleeve woven with tonal vertical pinstripes, five-star crest, and gold-edged white collar and cuffs.",
    "fabric": "150 GSM CLIMACOOL+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-2627-home-player-ls-039",
    "code": "JD-JRS-039",
    "title": "Inter Milan 26/27 Home Player LS",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-039-inter-milan-2627-home-player-ls.jpeg"
    ],
    "description": "Lyon-blue and black 26/27 Nerazzurri player long-sleeve featuring bespoke textured stripes, black polo collar, and gold two-star crest.",
    "fabric": "155 GSM Nike Aero-FIT Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-2627-home-player-ls-040",
    "code": "JD-JRS-040",
    "title": "Arsenal 26/27 Home Player LS",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-040-arsenal-2627-home-player-ls.jpeg"
    ],
    "description": "Emirates 20th-anniversary 26/27 Gunners player long-sleeve pairing a checkerboard red torso with white raglan sleeves and maroon geometric knit trim.",
    "fabric": "150 GSM CLIMACOOL+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-2627-away-player-ls-041",
    "code": "JD-JRS-041",
    "title": "Chelsea 26/27 Away Player LS",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-041-chelsea-2627-away-player-ls.jpeg"
    ],
    "description": "Stealth black 26/27 away player long-sleeve highlighted by gold laurel-wreath collar and cuff trims, tonal vertical knit, and standalone lion crest.",
    "fabric": "155 GSM Nike Aero-FIT Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-away-long-sleeve-042",
    "code": "JD-JRS-042",
    "title": "Bayern Munich 26/27 Away Long Sleeve",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-042-bayern-munich-26-27-away-long-sleeve.jpeg"
    ],
    "description": "Crisp white 26/27 Bayern Munich away long-sleeve featuring a tonal stepped jacquard, heritage Trefoil branding, and a navy fold-over collar with red trim.",
    "fabric": "165 GSM Climacool Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-26-27-home-long-sleeve-043",
    "code": "JD-JRS-043",
    "title": "Manchester United 26/27 Home Long Sleeve",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-043-man-utd-26-27-home-long-sleeve.jpeg"
    ],
    "description": "Classic scarlet 26/27 Manchester United home long-sleeve built with engineered checker mesh, a tipped polo collar, and clean white sleeve stripes.",
    "fabric": "160 GSM Climacool Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-26-27-home-long-sleeve-044",
    "code": "JD-JRS-044",
    "title": "Liverpool 26/27 Home Long Sleeve",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-044-liverpool-26-27-home-long-sleeve.jpeg"
    ],
    "description": "Deep active maroon 26/27 Liverpool home long-sleeve cut with 1989-90 inspired white shard graphics and breathable matchday mesh panels.",
    "fabric": "160 GSM Climacool Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-26-27-away-long-sleeve-045",
    "code": "JD-JRS-045",
    "title": "Manchester United 26/27 Away Long Sleeve",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-045-man-utd-26-27-away-long-sleeve.jpeg"
    ],
    "description": "Royal blue 26/27 Manchester United away long-sleeve pairing subtle tonal vertical weave, Trefoil cresting, and a red-and-white ribbed V-collar.",
    "fabric": "165 GSM Climacool Tonal Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-home-long-sleeve-046",
    "code": "JD-JRS-046",
    "title": "FC Barcelona 26/27 Home Long Sleeve",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-046-fc-barcelona-26-27-home-long-sleeve.jpeg"
    ],
    "description": "Multi-tonal Blaugrana 26/27 FC Barcelona home long-sleeve finished with Camp Nou-inspired textured stripes and gold Spotify chest branding.",
    "fabric": "165 GSM Dri-Fit ADV Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-pantera-negra-long-sleeve-047",
    "code": "JD-JRS-047",
    "title": "Portugal 2026 Pantera Negra Special Edition Long Sleeve",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-047-portugal-2026-pantera-negra-long-sleeve.jpeg"
    ],
    "description": "Stealth black Portugal 2026 Pantera Negra special-edition long-sleeve embossed with tonal historic shield crests, gold FPF details, and tricolor collar trim.",
    "fabric": "155 GSM Ultraweave Tonal Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-away-long-sleeve-048",
    "code": "JD-JRS-048",
    "title": "Portugal 2026 Away Long Sleeve",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-048-portugal-2026-away-long-sleeve.jpeg"
    ],
    "description": "Portugal 2026 World Cup away long-sleeve washed in lagoon green and white maritime wave graphics with a centered national crest.",
    "fabric": "155 GSM Ultraweave Performance Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-away-long-sleeve-049",
    "code": "JD-JRS-049",
    "title": "Arsenal 26/27 Away Long Sleeve",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-049-arsenal-26-27-away-long-sleeve.jpeg"
    ],
    "description": "Navy 26/27 Arsenal away long-sleeve flipping the iconic Bruised Banana zig-zag in tonal jacquard with yellow Trefoil and cannon hits.",
    "fabric": "165 GSM Climacool Textured Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-26-27-away-long-sleeve-054",
    "code": "JD-JRS-054",
    "title": "Manchester City 26/27 Away Long Sleeve",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-054-man-city-26-27-away-long-sleeve.jpeg"
    ],
    "description": "Black and flaxen yellow 26/27 Manchester City away long-sleeve patterned with tonal Manchester worker bees across the chest and sleeves.",
    "fabric": "155 GSM Ultraweave Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-25-26-away-kids-kit-055",
    "code": "JD-JRS-055",
    "title": "Manchester United 25/26 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-055-man-utd-25-26-away-kids-kit.jpeg"
    ],
    "description": "Two-piece 25/26 Manchester United away kids kit pairing a lilac snowflake-patterned white shirt with matching plum shorts.",
    "fabric": "150 GSM Aeroready Interlock",
    "fit": "Youth Regular Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-kidsuper-2025-kids-kit-056",
    "code": "JD-JRS-056",
    "title": "Manchester City x KidSuper 2025 Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-056-man-city-kidsuper-2025-kids-kit.jpeg"
    ],
    "description": "Two-piece Manchester City x KidSuper 2025 special-edition kids kit featuring Poznań celebration line art, a red-and-black sash, and black shorts.",
    "fabric": "150 GSM DryCell Interlock",
    "fit": "Youth Regular Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-2425-away-kit-set-057",
    "code": "JD-JRS-057",
    "title": "Manchester United 24/25 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-057-man-utd-2425-away-kit-set.jpeg"
    ],
    "description": "Midnight navy 24/25 away shirt and shorts set featuring an all-over tonal M monogram jacquard, knit polo collar, and royal blue mesh side panels.",
    "fabric": "160 GSM Adidas AEROREADY Interlock",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "italy-2024-home-kit-set-058",
    "code": "JD-JRS-058",
    "title": "Italy 2024 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-058-italy-2024-home-kit-set.jpeg"
    ],
    "description": "Azzurri Euro 2024 blue jersey and white shorts set detailed with tricolore shoulder stripes and breathable side gussets.",
    "fabric": "150 GSM Adidas HEAT.RDY Jacquard",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-2526-home-kit-set-059",
    "code": "JD-JRS-059",
    "title": "Chelsea 25/26 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-059-chelsea-2526-home-kit-set.jpeg"
    ],
    "description": "Royal blue 25/26 home kit set built with an architectural London tonal print, contrast navy split collar, and crisp red-white shorts trim.",
    "fabric": "165 GSM Nike Dri-FIT Knit",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-2425-away-kit-set-060",
    "code": "JD-JRS-060",
    "title": "Manchester City 24/25 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-060-man-city-2425-away-kit-set.jpeg"
    ],
    "description": "Tribute navy and volt-yellow striped away shirt and shorts set honouring the iconic 30 May 1999 Wembley comeback.",
    "fabric": "155 GSM Puma dryCELL Jacquard",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "england-2026-away-kit-set-061",
    "code": "JD-JRS-061",
    "title": "England 2026 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-061-england-2026-away-kit-set.jpeg"
    ],
    "description": "Crimson 2026 Three Lions away set featuring an all-over heritage graphic print, centered crest, and Happy and Glorious inner neck sign-off.",
    "fabric": "160 GSM Nike Dri-FIT Textured Knit",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-2526-home-kit-set-062",
    "code": "JD-JRS-062",
    "title": "FC Barcelona 25/26 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-062-barcelona-2526-home-kit-set.jpeg"
    ],
    "description": "Blaugrana 25/26 home kit set pairing gradient-blended garnet and cobalt stripes with gold Spotify branding and matching navy shorts.",
    "fabric": "165 GSM Nike Dri-FIT Mesh",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "germany-2026-home-kit-set-063",
    "code": "JD-JRS-063",
    "title": "Germany 2026 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-063-germany-2026-home-kit-set.jpeg"
    ],
    "description": "Crisp white 2026 Die Mannschaft home shirt and black shorts set anchored by an iconic black, red, and gold diamond chest chevron.",
    "fabric": "155 GSM Adidas Climacool+ Knit",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "psg-2526-home-kit-set-064",
    "code": "JD-JRS-064",
    "title": "PSG 25/26 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-064-psg-2526-home-kit-set.jpeg"
    ],
    "description": "Midnight navy 25/26 Parisian home set highlighted by a geometric Eiffel Tower lattice Hechter stripe down the centre.",
    "fabric": "165 GSM Nike Dri-FIT Jacquard",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "italy-2026-home-kit-set-065",
    "code": "JD-JRS-065",
    "title": "Italy 2026 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-065-italy-2026-home-kit-set.jpeg"
    ],
    "description": "Azzurri 2026 home kit set wrapped in an all-over tonal laurel leaf weave with metallic gold shoulder stripes and white shorts.",
    "fabric": "160 GSM Adidas Climacool Jacquard",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-2026-home-kit-set-066",
    "code": "JD-JRS-066",
    "title": "Spain 2026 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-066-spain-2026-home-kit-set.jpeg"
    ],
    "description": "La Roja 2026 home set combining yellow-pinstriped scarlet fabric with deep navy raglan sleeves and bold red-gold shoulder stripes.",
    "fabric": "160 GSM Adidas Climacool Interlock",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-2425-third-kit-set-067",
    "code": "JD-JRS-067",
    "title": "Inter Miami 24/25 Third Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-067-inter-miami-2425-third-kit-set.jpeg"
    ],
    "description": "Miami Vice archive-inspired aqua blue kit set finished with tonal pinstripes, crisp white wordmark, and bright orange side piping.",
    "fabric": "160 GSM Adidas AEROREADY Knit",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-2526-home-kit-set-068",
    "code": "JD-JRS-068",
    "title": "Liverpool 25/26 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-068-liverpool-2526-home-kit-set.jpeg"
    ],
    "description": "Classic Reds 25/26 home kit set marking Adidas' return with curved white chest piping, shoulder stripes, and matching red shorts.",
    "fabric": "160 GSM Adidas AEROREADY Interlock",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-2026-home-kit-set-069",
    "code": "JD-JRS-069",
    "title": "Brazil 2026 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-069-brazil-2026-home-kit-set.jpeg"
    ],
    "description": "Canarinho 2026 home shirt and royal blue shorts set accented with deep forest green cuffs, collar, and bright lime piping.",
    "fabric": "155 GSM Nike Dri-FIT Knit",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-2526-home-kit-set-070",
    "code": "JD-JRS-070",
    "title": "Arsenal 25/26 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-070-arsenal-2526-home-kit-set.jpeg"
    ],
    "description": "Gunners 25/26 home set pairing a gothic 'A' monogrammed scarlet torso with crisp white sleeves and red 3-stripe detailing.",
    "fabric": "160 GSM Adidas AEROREADY Jacquard",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-2425-home-kit-set-071",
    "code": "JD-JRS-071",
    "title": "Liverpool 24/25 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-071-liverpool-2425-home-kit-set.jpeg"
    ],
    "description": "24/25 Anfield home shirt and shorts set featuring a broken yellow YNWA pinstripe pattern and a retro-inspired fold-over V-collar.",
    "fabric": "165 GSM Nike Dri-FIT Interlock",
    "fit": "Youth Kit Set Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "italy-2024-away-kids-kit-072",
    "code": "JD-JRS-072",
    "title": "Italy 2024 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-072-italy-2024-away-kids-kit.jpeg"
    ],
    "description": "Crisp white Azzurri away set pairing tricolore shoulder stripes and side panels with cobalt match shorts.",
    "fabric": "155 GSM HEAT.RDY Engineered Mesh",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "italy-2026-away-trefoil-kids-kit-073",
    "code": "JD-JRS-073",
    "title": "Italy 2026 Away Trefoil Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-073-italy-2026-away-trefoil-kids-kit.jpeg"
    ],
    "description": "Herringbone-textured off-white Azzurri away kit featuring the Adidas Trefoil crest and navy-gold trim.",
    "fabric": "160 GSM Climacool Jacquard Knit",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-25-26-home-kids-kit-074",
    "code": "JD-JRS-074",
    "title": "AC Milan 25/26 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-074-ac-milan-25-26-home-kids-kit.jpeg"
    ],
    "description": "Rossoneri home set with sublimated flame accents across black vertical stripes and matching black shorts.",
    "fabric": "155 GSM dryCELL Recycled Interlock",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-2026-away-jordan-kids-kit-075",
    "code": "JD-JRS-075",
    "title": "Brazil 2026 Away Jordan Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-075-brazil-2026-away-jordan-kids-kit.jpeg"
    ],
    "description": "Midnight-navy Selecao away collaboration stamped with the yellow Jumpman logo and mint side panels.",
    "fabric": "160 GSM Dri-FIT ADV Engineered Knit",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-24-25-home-kids-kit-076",
    "code": "JD-JRS-076",
    "title": "Man Utd 24/25 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-076-man-utd-24-25-home-kids-kit.jpeg"
    ],
    "description": "Two-tone crimson and maroon Red Devils home kit paired with classic white side-paneled shorts.",
    "fabric": "155 GSM AEROREADY Interlock Polyester",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-home-kids-kit-077",
    "code": "JD-JRS-077",
    "title": "Portugal 2026 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-077-portugal-2026-home-kids-kit.jpeg"
    ],
    "description": "Maroon Selecao das Quinas kit swept with rhythmic ocean-wave lines and teal collar trim.",
    "fabric": "155 GSM dryCELL Lightweight Mesh",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-25-26-away-kids-kit-078",
    "code": "JD-JRS-078",
    "title": "Real Madrid 25/26 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-078-real-madrid-25-26-away-kids-kit.jpeg"
    ],
    "description": "Midnight-navy Bernabeu away kit finished with silver shoulder stripes and sharp volt-lime piping.",
    "fabric": "160 GSM AEROREADY Pinstripe Knit",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "england-2026-home-kids-kit-079",
    "code": "JD-JRS-079",
    "title": "England 2026 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-079-england-2026-home-kids-kit.jpeg"
    ],
    "description": "Clean white Three Lions home set framed by tricolore striped ribbing and curved crimson side panels.",
    "fabric": "155 GSM Dri-FIT Breathable Knit",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-25-26-away-mamba-kids-kit-080",
    "code": "JD-JRS-080",
    "title": "FC Barcelona 25/26 Away Mamba Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-080-barcelona-25-26-away-mamba-kids-kit.jpeg"
    ],
    "description": "Team-gold Blaugrana away edition featuring the Kobe Sheath emblem and Persian-violet accents.",
    "fabric": "160 GSM Dri-FIT Ribbed Jacquard",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-2008-moscow-retro-kids-kit-081",
    "code": "JD-RET-081",
    "title": "Man Utd 2008 UCL Final Retro Kids Kit",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-081-man-utd-2008-moscow-retro-kids-kit.jpeg"
    ],
    "description": "Throwback 2008 Moscow UCL Final red strip with commemorative chest print, AIG sponsor, and black shorts.",
    "fabric": "185 GSM Classic NikeFIT Polyester",
    "fit": "Youth Retro Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-25-26-home-kids-kit-082",
    "code": "JD-JRS-082",
    "title": "Man Utd 25/26 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-082-man-utd-25-26-home-kids-kit.jpeg"
    ],
    "description": "Old Trafford-inspired home strip with tonal patterned sleeves, black torso piping, and black shorts.",
    "fabric": "160 GSM AEROREADY Jacquard Polyester",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-home-kids-kit-083",
    "code": "JD-JRS-083",
    "title": "Real Madrid 26/27 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-083-real-madrid-26-27-home-kids-kit.jpeg"
    ],
    "description": "Crisp white Madridista home kit accented with deep maroon shoulder stripes and a dark navy RMCF collar.",
    "fabric": "160 GSM Climacool Smooth Interlock",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "netherlands-2026-away-kids-kit-084",
    "code": "JD-JRS-084",
    "title": "Netherlands 2026 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-084-netherlands-2026-away-kids-kit.jpeg"
    ],
    "description": "White Oranje away kit anchored by a gradient orange chest band and coral-trimmed match shorts.",
    "fabric": "155 GSM Dri-FIT Performance Mesh",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-50th-anniversary-kids-kit-085",
    "code": "JD-JRS-085",
    "title": "Argentina 50th Anniversary Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-085-argentina-50th-anniversary-kids-kit.jpeg"
    ],
    "description": "Heritage sky-blue and white Albiceleste stripes elevated with a gold Adidas Trefoil and laurel AFA crest.",
    "fabric": "165 GSM AEROREADY Heritage Interlock",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-dragon-special-kids-kit-086",
    "code": "JD-JRS-086",
    "title": "Man Utd Dragon Special Edition Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-086-man-utd-dragon-special-kids-kit.jpeg"
    ],
    "description": "Black and silver illustrated dragon special edition finished with metallic gold badges and scarlet stripes.",
    "fabric": "160 GSM Sublimated Performance Polyester",
    "fit": "Youth Regular Fit (Jersey + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-25-26-home-kit-set-087",
    "code": "JD-JRS-087",
    "title": "Manchester City 25/26 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-087-manchester-city-25-26-home-kit-set.jpeg"
    ],
    "description": "Sky blue Puma home shirt and white shorts set accented with the 25/26 season's crisp diagonal white sash and navy trim.",
    "fabric": "150 GSM Puma dryCELL Polyester Interlock",
    "fit": "Junior Standard Kit Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "belgium-2026-home-kit-set-088",
    "code": "JD-JRS-088",
    "title": "Belgium 2026 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-088-belgium-2026-home-kit-set.jpeg"
    ],
    "description": "Red Devils 2026 World Cup home shirt and black shorts pairing tonal flame-inspired graphics with bold yellow-and-black three-stripe trim.",
    "fabric": "155 GSM adidas Climacool Recycled Polyester",
    "fit": "Junior Standard Kit Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "germany-2026-away-kit-set-089",
    "code": "JD-JRS-089",
    "title": "Germany 2026 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-089-germany-2026-away-kit-set.jpeg"
    ],
    "description": "Collegiate navy 2026 away kit set elevated by the heritage adidas Trefoil, mint-aqua accents, and tonal chevron jacquard texture.",
    "fabric": "160 GSM adidas Climacool Jacquard Knit",
    "fit": "Junior Standard Kit Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-black-panther-special-edition-kit--090",
    "code": "JD-JRS-090",
    "title": "Portugal 2026 Black Panther Special Edition Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-090-portugal-2026-black-panther-special-edition-kit-.jpeg"
    ],
    "description": "Jet-black and gold Eusebio tribute kit set featuring tonal heritage shield crests and a folded polo collar trimmed in Portuguese tricolor.",
    "fabric": "160 GSM Puma RE:FIBRE dryCELL Jacquard",
    "fit": "Junior Polo Kit Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "france-2026-away-kit-set-091",
    "code": "JD-JRS-091",
    "title": "France 2026 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-091-france-2026-away-kit-set.jpeg"
    ],
    "description": "Oxidized-mint France 2026 away shirt and matching shorts finished with metallic bronze FFF branding and tricolor sleeve and hem piping.",
    "fabric": "155 GSM Nike Dri-FIT Engineered Mesh",
    "fit": "Junior Standard Kit Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "germany-2026-goalkeeper-kit-set-teal-092",
    "code": "JD-JRS-092",
    "title": "Germany 2026 Goalkeeper Kit Set — Teal",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-092-germany-2026-goalkeeper-kit-set-teal.jpeg"
    ],
    "description": "Aqua-teal Germany 2026 goalkeeper shirt and shorts set featuring dark petrol lower-panel graphics and crisp white shoulder stripes.",
    "fabric": "155 GSM adidas Climacool Performance Knit",
    "fit": "Junior Standard Kit Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2025-away-kit-set-093",
    "code": "JD-JRS-093",
    "title": "Portugal 2025 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-093-portugal-2025-away-kit-set.jpeg"
    ],
    "description": "Crisp white Portugal 2025 away shirt and shorts set animated by dynamic red-and-green halftone dot waves and obsidian collar trim.",
    "fabric": "150 GSM Puma dryCELL Polyester Mesh",
    "fit": "Junior Standard Kit Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-24-25-home-kit-set-094",
    "code": "JD-JRS-094",
    "title": "Manchester City 24/25 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-094-manchester-city-24-25-home-kit-set.jpeg"
    ],
    "description": "Classic sky blue Manchester City 24/25 home shirt and white shorts set stamped with Mancunian 0161 area-code trim on the collar and cuffs.",
    "fabric": "150 GSM Puma dryCELL Polyester Interlock",
    "fit": "Junior Standard Kit Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-third-kit-set-095",
    "code": "JD-JRS-095",
    "title": "FC Barcelona 25/26 Third Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-095-fc-barcelona-25-26-third-kit-set.jpeg"
    ],
    "description": "Bright mango-coral Barcelona 25/26 third shirt paired with midnight navy shorts in a Total 90-inspired central-crest shield layout.",
    "fabric": "155 GSM Nike Dri-FIT Performance Knit",
    "fit": "Junior Standard Kit Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-originals-track-jacket-red-096",
    "code": "JD-JKT-096",
    "title": "Manchester United Originals Track Jacket — Red",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-096-manchester-united-originals-track-jacket-red.jpeg",
      "/products/jd-096-manchester-united-originals-track-jacket-red-2.jpeg",
      "/products/jd-096-manchester-united-originals-track-jacket-red-3.jpeg"
    ],
    "description": "Heritage red adidas Originals Manchester United full-zip track jacket detailed with a white Trefoil, contrast black ribbing, and crisp three-stripe sleeves.",
    "fabric": "300 GSM Cotton-Poly Pique Track Tricot",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "fc-barcelona-spiderman-tornem-a-casa-pack-097",
    "code": "JD-JRS-097",
    "title": "FC Barcelona x Spider-Man Tornem a Casa Special Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-097-fc-barcelona-spiderman-tornem-a-casa-pack.jpeg"
    ],
    "description": "Dual-colourway FC Barcelona x Spider-Man \"Tornem a Casa\" special edition shirts pairing web-etched Blaugrana and Stealth Black Venom graphics.",
    "fabric": "160 GSM Nike Dri-FIT ADV Textured Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "india-1996-retro-odi-jersey-trefoil-098",
    "code": "JD-RET-098",
    "title": "India 1996 Retro ODI Jersey — Trefoil Edition",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-098-india-1996-retro-odi-jersey-trefoil.jpeg"
    ],
    "description": "Throwback royal blue India ODI cricket shirt reimagined with a centered adidas Trefoil, white V-neck collar, and sweeping tricolor shoulder blades.",
    "fabric": "210 GSM Retro Poly-Cotton Pique",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "india-25-26-test-jersey-apollo-tyres-099",
    "code": "JD-JRS-099",
    "title": "India 25/26 Test Match Jersey — Apollo Tyres",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-099-india-25-26-test-jersey-apollo-tyres.jpeg"
    ],
    "description": "Clean white India Test match cricket polo by adidas featuring blue three-stripes, geometric jacquard breathability, and Apollo Tyres front branding.",
    "fabric": "165 GSM adidas Engineered Jacquard Mesh",
    "fit": "Regular Athletic Polo Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-united-trefoil-track-jacket-100",
    "code": "JD-JKT-100",
    "title": "Manchester United Trefoil Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-100-man-united-trefoil-track-jacket.jpeg"
    ],
    "description": "Crimson Adidas Originals track top with contrast black rib collar, white shoulder three-stripes, and embroidered Manchester United crest.",
    "fabric": "280 GSM Cotton-Poly Tricot",
    "fit": "Relaxed Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "argentina-messi-sun-of-may-edition-101",
    "code": "JD-JRS-101",
    "title": "Argentina Messi Sun of May Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-101-argentina-messi-sun-of-may-edition.jpeg",
      "/products/jd-101-argentina-messi-sun-of-may-edition-2.jpeg"
    ],
    "description": "Sky blue Argentina special edition shirt pairing a radiating Sun of May graphic with a gold Messi emblem and three-star AFA crest.",
    "fabric": "160 GSM Climacool Interlock",
    "fit": "Standard Fan Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-trefoil-floral-edition-102",
    "code": "JD-JRS-102",
    "title": "Bayern Munich Trefoil Floral Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-102-bayern-munich-trefoil-floral-edition.jpeg"
    ],
    "description": "Black Bayern Munich special edition shirt covered in an expressive multicolor floral print with Adidas Trefoil and monochrome crest.",
    "fabric": "165 GSM Recycled Jacquard Poly",
    "fit": "Standard Fan Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-2006-07-home-retro-kit-set-103",
    "code": "JD-RET-103",
    "title": "AC Milan 2006/07 Home Retro Kit Set",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-103-ac-milan-2006-07-home-retro-kit-set.jpeg"
    ],
    "description": "Iconic 2006/07 AC Milan home shirt and matching shorts set in Rossoneri stripes with gold piping and classic bwin sponsor.",
    "fabric": "180 GSM ClimaCool Mesh Poly",
    "fit": "Classic 2000s Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-burgundy-climacool-kit-set-104",
    "code": "JD-JRS-104",
    "title": "Real Madrid Burgundy Climacool Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-104-real-madrid-burgundy-climacool-kit-set.jpeg"
    ],
    "description": "Deep burgundy Real Madrid shirt and shorts set featuring subtle tonal geometric knitting, cream V-neck collar, and Climacool hem badge.",
    "fabric": "160 GSM Climacool Jacquard",
    "fit": "Athletic Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-forest-green-trefoil-kit-set-105",
    "code": "JD-JRS-105",
    "title": "Real Madrid Forest Green Trefoil Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-105-real-madrid-forest-green-trefoil-kit-set.jpeg"
    ],
    "description": "Forest green Real Madrid shirt and shorts set pairing an all-over diamond jacquard weave with cream Adidas Trefoil detailing.",
    "fabric": "165 GSM Climacool Jacquard",
    "fit": "Athletic Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-heritage-script-polo-kit-set-106",
    "code": "JD-RET-106",
    "title": "FC Barcelona Heritage Script Polo Kit Set",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-106-fc-barcelona-heritage-script-polo-kit-set.jpeg"
    ],
    "description": "Heritage Blaugrana striped shirt and navy shorts set topped with a cream fold-over polo collar and embroidered cursive Barca script.",
    "fabric": "185 GSM Jacquard Pique Poly",
    "fit": "Boxy Heritage Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "aston-villa-26-27-home-long-sleeve-player-125",
    "code": "JD-JRS-125",
    "title": "Aston Villa 26/27 Home Long Sleeve Player",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-125-aston-villa-26-27-home-long-sleeve-player.jpeg"
    ],
    "description": "Claret home match shirt contrasted with sky-blue polo collar, Visit Rwanda chest print, and shoulder three-stripes.",
    "fabric": "160 GSM Adidas Climacool+ Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "india-25-26-test-cricket-long-sleeve-player-127",
    "code": "JD-JRS-127",
    "title": "India 25/26 Test Cricket Long Sleeve Player",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-127-india-25-26-test-cricket-long-sleeve-player.jpeg"
    ],
    "description": "Traditional Test whites upgraded with Adidas navy shoulder stripes, polo placket, and Apollo Tyres branding.",
    "fabric": "160 GSM Adidas Climacool+ Pique Mesh",
    "fit": "Athletic Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-home-ls-player-129",
    "code": "JD-JRS-129",
    "title": "Real Madrid 26/27 Home Long Sleeve Player",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-129-real-madrid-26-27-home-ls-player.jpeg"
    ],
    "description": "Real Madrid 26/27 long-sleeve player home shirt featuring forest green trim, burgundy sleeve stripes, and breathable jacquard knit.",
    "fabric": "165 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-kobe-mamba-ls-player-130",
    "code": "JD-JRS-130",
    "title": "FC Barcelona x Kobe Mamba LS Player",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-130-fc-barcelona-kobe-mamba-ls-player.jpeg"
    ],
    "description": "Black-to-violet snakeskin gradient long-sleeve Barcelona x Kobe player jersey finished with gold Mamba cresting and Spotify branding.",
    "fabric": "160 GSM Dri-Fit ADV Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-emerald-trefoil-ls-player-132",
    "code": "JD-JRS-132",
    "title": "Real Madrid Emerald Trefoil LS Player",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-132-real-madrid-emerald-trefoil-ls-player.jpeg"
    ],
    "description": "Deep emerald Real Madrid long-sleeve third shirt featuring the Adidas Trefoil, cream collar insert, and tonal geometric jacquard.",
    "fabric": "165 GSM Climacool Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-burgundy-ls-player-133",
    "code": "JD-JRS-133",
    "title": "Real Madrid 26/27 Burgundy Cream LS Player",
    "category": "jerseys",
    "price": 1700,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-133-real-madrid-26-27-burgundy-ls-player.jpeg"
    ],
    "description": "Burgundy Real Madrid 26/27 player long-sleeve shirt with cream ribbed collar, tonal checkered mesh, and monochromatic cresting.",
    "fabric": "165 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-united-originals-90s-chevron-track-jacket-134",
    "code": "JD-JKT-134",
    "title": "Manchester United Originals 90s Chevron Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-134-man-united-originals-90s-chevron-track-jacket.jpeg"
    ],
    "description": "Black and red Manchester United Adidas Originals zip-up track top accented with a 90s geometric chest chevron and Trefoil badge.",
    "fabric": "280 GSM Heavyweight Poly Tricot",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "arsenal-originals-red-navy-track-jacket-135",
    "code": "JD-JKT-135",
    "title": "Arsenal Originals Red Navy Cannon Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-135-arsenal-originals-red-navy-track-jacket.jpeg"
    ],
    "description": "Color-blocked red and navy Arsenal Originals anthem jacket featuring tonal embroidered Cannon and Trefoil badges.",
    "fabric": "280 GSM Heavyweight Poly Tricot",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-navy-amber-piping-track-jacket-136",
    "code": "JD-JKT-136",
    "title": "Real Madrid Navy Amber-Piping Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-136-real-madrid-navy-amber-piping-track-jacket.jpeg"
    ],
    "description": "Navy Real Madrid full-zip track jacket styled with crisp white shoulder stripes and vibrant amber seam piping.",
    "fabric": "260 GSM Doubleknit Track Tricot",
    "fit": "Athletic Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "ac-milan-puma-black-red-track-jacket-137",
    "code": "JD-JKT-137",
    "title": "AC Milan Puma Black Red Panel Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-137-ac-milan-puma-black-red-track-jacket.jpeg"
    ],
    "description": "Black AC Milan full-zip Puma track top detailed with sharp red side panels, white seam piping, and monochrome club crest.",
    "fabric": "260 GSM Brushed Poly Tricot",
    "fit": "Athletic Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "germany-dfb-white-tricolor-track-jacket-138",
    "code": "JD-JKT-138",
    "title": "Germany DFB White Tricolor Heritage Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-138-germany-dfb-white-tricolor-track-jacket.jpeg"
    ],
    "description": "Crisp white Germany DFB retro track jacket showcasing bold black, red, and gold shoulder stripes with classic cresting.",
    "fabric": "280 GSM Heavyweight Poly Tricot",
    "fit": "Relaxed Retro Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "arsenal-originals-blue-cannon-track-jacket-139",
    "code": "JD-JKT-139",
    "title": "Arsenal Originals Blue Cannon Firebird Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-139-arsenal-originals-blue-cannon-track-jacket.jpeg"
    ],
    "description": "Royal blue Arsenal Originals track top finished with red-and-white shoulder stripes, Trefoil patch, and heritage Cannon crest.",
    "fabric": "280 GSM Heavyweight Poly Tricot",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "borussia-dortmund-puma-black-yellow-track-jacket-140",
    "code": "JD-JKT-140",
    "title": "Borussia Dortmund Puma Black Yellow Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-140-borussia-dortmund-puma-black-yellow-track-jacket.jpeg"
    ],
    "description": "Black Borussia Dortmund Puma track jacket featuring high-contrast yellow side panels, white piping, and two-star BVB crest.",
    "fabric": "260 GSM Brushed Poly Tricot",
    "fit": "Athletic Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "man-city-puma-navy-sky-track-jacket-141",
    "code": "JD-JKT-141",
    "title": "Manchester City Puma Navy Sky Panel Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-141-man-city-puma-navy-sky-track-jacket.jpeg"
    ],
    "description": "Deep navy Manchester City Puma track jacket accented with sky blue side panels, white piping, and monochrome club badge.",
    "fabric": "260 GSM Brushed Poly Tricot",
    "fit": "Athletic Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "psg-jordan-crimson-white-track-jacket-142",
    "code": "JD-JKT-142",
    "title": "PSG x Jordan Crimson White Sleeve Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-142-psg-jordan-crimson-white-track-jacket.jpeg"
    ],
    "description": "Crimson Jordan x PSG full-zip track jacket contrasted with crisp white lower sleeves and tonal Paris Saint-Germain cresting.",
    "fabric": "270 GSM Doubleknit Poly Tricot",
    "fit": "Relaxed Jordan Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "chelsea-nike-black-blue-zip-track-jacket-143",
    "code": "JD-JKT-143",
    "title": "Chelsea Nike Black Blue-Zip Heritage Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-143-chelsea-nike-black-blue-zip-track-jacket.jpeg"
    ],
    "description": "Black Chelsea FC Nike track top featuring a royal blue center zip, asymmetric blue sleeve flash, and heritage circular CFC crest.",
    "fabric": "260 GSM Nike Dri-Fit Poly Knit",
    "fit": "Athletic Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-2526-anthem-jacket-navy-144",
    "code": "JD-JKT-144",
    "title": "Real Madrid 25/26 Anthem Jacket — Navy & Orange",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-144-real-madrid-2526-anthem-jacket-navy.jpeg"
    ],
    "description": "Real Madrid 25/26 anthem track jacket in deep navy with a sky-blue stand collar, orange shoulder three-stripes, and matching orange hem panels.",
    "fabric": "260 GSM Double-Knit Tricot Poly",
    "fit": "Athletic Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "man-utd-teamgeist-track-jacket-blue-145",
    "code": "JD-JKT-145",
    "title": "Man Utd Teamgeist Track Jacket — Royal Blue",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-145-man-utd-teamgeist-track-jacket-blue.jpeg"
    ],
    "description": "Manchester United heritage track top in royal blue accented with crisp white sleeve stripes, red piping along the chest seams, and a classic full-zip stand collar.",
    "fabric": "270 GSM Interlock Track Poly",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "arsenal-teamgeist-track-jacket-red-146",
    "code": "JD-JKT-146",
    "title": "Arsenal Teamgeist Track Jacket — Red & Yellow",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-146-arsenal-teamgeist-track-jacket-red.jpeg"
    ],
    "description": "Arsenal Teamgeist-inspired track jacket in club red with bold yellow sleeve stripes, curved seam piping, and an embroidered cannon crest.",
    "fabric": "270 GSM Interlock Track Poly",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "mexico-2025-originals-track-jacket-black-gold-147",
    "code": "JD-JKT-147",
    "title": "Mexico 2025 Originals Track Jacket — Black & Gold",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-147-mexico-2025-originals-track-jacket-black-gold.jpeg"
    ],
    "description": "Mexico 2025 Originals track jacket in jet black featuring gold Trefoil branding, the golden eagle crest, and intricate sunburst shoulder tape.",
    "fabric": "280 GSM Heavyweight Tricot",
    "fit": "Boxy Originals Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "liverpool-2526-zip-hoodie-black-148",
    "code": "JD-JKT-148",
    "title": "Liverpool 25/26 Zip Hoodie — Black & Red",
    "category": "hoodies",
    "price": 2550,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-148-liverpool-2526-zip-hoodie-black.jpeg"
    ],
    "description": "Liverpool 25/26 full-zip training hoodie in matte black finished with crimson Adidas three-stripes, Liverbird crest, and AXA chest print.",
    "fabric": "340 GSM Brushed Cotton-Poly Fleece",
    "fit": "Relaxed Street Hoodie Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "HOODIES"
  },
  {
    "id": "liverpool-2526-zip-hoodie-cream-149",
    "code": "JD-JKT-149",
    "title": "Liverpool 25/26 Zip Hoodie — Cream & Burgundy",
    "category": "hoodies",
    "price": 2550,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-149-liverpool-2526-zip-hoodie-cream.jpeg"
    ],
    "description": "Liverpool 25/26 full-zip training hoodie in clean off-white cream paired with deep burgundy three-stripes, Liverbird crest, and ribbed trims.",
    "fabric": "340 GSM Brushed Cotton-Poly Fleece",
    "fit": "Relaxed Street Hoodie Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "HOODIES"
  },
  {
    "id": "spain-originals-collar-track-jacket-cream-150",
    "code": "JD-JKT-150",
    "title": "Spain Originals Collar Track Jacket — Cream & Maroon",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-150-spain-originals-collar-track-jacket-cream.jpeg"
    ],
    "description": "Spain Adidas Originals collar track jacket in warm cream with a maroon fold-over polo collar, sleeve stripes, and vintage 1909 RFEF two-star crest.",
    "fabric": "290 GSM Heavy Pique-Tricot Blend",
    "fit": "Boxy Terrace Collar Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "ajax-2526-third-jersey-151",
    "code": "JD-JRS-151",
    "title": "Ajax 25/26 Third Jersey",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-151-ajax-2526-third-jersey.jpeg"
    ],
    "description": "Ajax 25/26 Third shirt in ecru cream with a knitted polo collar, slate-blue Ziggo front sponsor, and deep burgundy shoulder stripes.",
    "fabric": "160 GSM Aeroready Pique Jacquard",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-2526-third-jersey-152",
    "code": "JD-JRS-152",
    "title": "Liverpool 25/26 Third Jersey — EQT Green",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-152-liverpool-2526-third-jersey.jpeg"
    ],
    "description": "Liverpool 25/26 Third kit in retro EQT sea-green with tonal vertical pinstripes, white Adidas Trefoil branding, and the heritage shield crest.",
    "fabric": "155 GSM Aeroready Pinstripe Mesh",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-125th-anniversary-special-153",
    "code": "JD-JRS-153",
    "title": "Bayern Munich 125th Anniversary Special Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-153-bayern-munich-125th-anniversary-special.jpeg"
    ],
    "description": "FC Bayern Munich 125th Anniversary special edition shirt in crimson with tonal Bavarian crest jacquard and metallic gold Trefoil and 125-year crest detailing.",
    "fabric": "165 GSM Aeroready Embossed Jacquard",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-2526-kobe-mamba-special-154",
    "code": "JD-JRS-154",
    "title": "FC Barcelona 25/26 Kobe Mamba Special — Black & Blue",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-154-barcelona-2526-kobe-mamba-special.jpeg"
    ],
    "description": "FC Barcelona 25/26 Kobe Mamba special edition in black textured snakeskin weave paired with cobalt-blue Sheath logo, FCB crest, and side panels.",
    "fabric": "160 GSM Dri-Fit Embossed Mesh",
    "fit": "Athletic Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-2025-third-jersey-155",
    "code": "JD-JRS-155",
    "title": "Inter Miami 2025 Third Jersey — Sky Blue",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-155-inter-miami-2025-third-jersey.jpeg"
    ],
    "description": "Inter Miami 2025 Third shirt in sky blue with subtle tonal pinstripes, pink-and-white striped V-neck collar, and crisp white Trefoil and Royal Caribbean logos.",
    "fabric": "155 GSM Aeroready Pinstripe Interlock",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-2526-third-total-90-156",
    "code": "JD-JRS-156",
    "title": "FC Barcelona 25/26 Third Total 90 — Coral Orange",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-156-barcelona-2526-third-total-90.jpeg"
    ],
    "description": "FC Barcelona 25/26 Third kit reviving the iconic Total 90 template in bright coral-orange with dark navy collar wings, curved piping, and centered crest.",
    "fabric": "150 GSM Dri-Fit ADV Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-2526-home-jersey-157",
    "code": "JD-JRS-157",
    "title": "Chelsea 25/26 Home Jersey",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-157-chelsea-2526-home-jersey.jpeg"
    ],
    "description": "Chelsea 25/26 Home shirt in royal blue featuring an architectural tonal pinstripe print, white V-neck trim with red inner taping, and sponsorless front.",
    "fabric": "155 GSM Dri-Fit Jacquard Mesh",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-2526-third-total-90-158",
    "code": "JD-JRS-158",
    "title": "Chelsea 25/26 Third Total 90 — Black",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-158-chelsea-2526-third-total-90.jpeg"
    ],
    "description": "Chelsea 25/26 Third Total 90 shirt in stealth black with white collar wings, electric blue seam piping, and a centered retro CFC lion crest.",
    "fabric": "155 GSM Dri-Fit Engineered Knit",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-away-kobe-player-159",
    "code": "JD-JRS-159",
    "title": "FC Barcelona 25/26 Away Player — Kobe Mamba",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-159-fc-barcelona-25-26-away-kobe-player.jpeg"
    ],
    "description": "Team Gold Dri-FIT ADV player shirt from the Nike Mamba collaboration with Persian Violet trim and blacked-out Barca detailing.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-25-26-third-160",
    "code": "JD-JRS-160",
    "title": "Arsenal 25/26 Third",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-160-arsenal-25-26-third.jpeg"
    ],
    "description": "Crisp white Gunners third strip pairing a Highbury-inspired jacquard weave with maroon-and-gold polo collar accents and the retro cannon crest.",
    "fabric": "155 GSM AEROREADY Jacquard",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-25-26-third-player-161",
    "code": "JD-JRS-161",
    "title": "Real Madrid 25/26 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-161-real-madrid-25-26-third-player.jpeg"
    ],
    "description": "Two-tone cobalt and sky blue Madrid third player shirt featuring an all-over radial Bernabeu-inspired wave texture and crisp white three-stripes.",
    "fabric": "150 GSM HEAT.RDY Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-25-26-home-player-162",
    "code": "JD-JRS-162",
    "title": "AC Milan 25/26 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-162-ac-milan-25-26-home-player.jpeg"
    ],
    "description": "Rossoneri home player kit updated with tonal flame-infused black and red stripes on featherweight ULTRAWEAVE fabric.",
    "fabric": "140 GSM Puma ULTRAWEAVE Ripstop",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-originals-terrace-retro-yellow-pinstripe-163",
    "code": "JD-RET-163",
    "title": "Arsenal Originals Terrace Retro — Yellow Pinstripe",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-163-arsenal-originals-terrace-retro-yellow-pinstripe.jpeg"
    ],
    "description": "Adidas Originals terrace throwback in butter-yellow pinstripe knit topped with a burgundy V-neck collar, centered Trefoil, and vintage cannon.",
    "fabric": "210 GSM Vintage Pique Knit",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "psg-24-25-fourth-player-jordan-wings-164",
    "code": "JD-JRS-164",
    "title": "PSG 24/25 Fourth Player — Jordan Wings",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-164-psg-24-25-fourth-player-jordan-wings.jpeg"
    ],
    "description": "Midnight navy PSG fourth player edition stamped with bold white Jordan Wings across the shoulders over vertical Dri-FIT ADV jacquard.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-24-25-third-player-165",
    "code": "JD-JRS-165",
    "title": "Real Madrid 24/25 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-165-real-madrid-24-25-third-player.jpeg"
    ],
    "description": "Charcoal-black Real Madrid third player shirt pairing tonal RMCF monogram stripes with an Adidas Trefoil and contrast white crewneck.",
    "fabric": "150 GSM HEAT.RDY Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-25-26-third-player-166",
    "code": "JD-JRS-166",
    "title": "Bayern Munich 25/26 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-166-bayern-munich-25-26-third-player.jpeg"
    ],
    "description": "Munich third player shirt finished in deep charcoal-black with Bavarian green-and-red checkered trim, Trefoil branding, and vintage FCB monogram.",
    "fabric": "155 GSM HEAT.RDY Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-1990-92-away-retro-167",
    "code": "JD-RET-167",
    "title": "Manchester United 1990-92 Away Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-167-manchester-united-1990-92-away-retro.jpeg"
    ],
    "description": "Reissue of the iconic 1990-92 United away strip featuring all-over blue and black geometric snowflake checks with yellow seam piping.",
    "fabric": "220 GSM Retro Jacquard Poly",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-25-26-third-player-168",
    "code": "JD-JRS-168",
    "title": "Manchester United 25/26 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-168-manchester-united-25-26-third-player.jpeg"
    ],
    "description": "Stealth black United third player shirt nodding to mid-90s away classics with bright yellow-and-blue trim, shield crest, and Adidas Trefoil.",
    "fabric": "150 GSM HEAT.RDY Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-special-edition-player-white--169",
    "code": "JD-JRS-169",
    "title": "FC Barcelona 25/26 Special Edition Player — White & Gold",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-169-fc-barcelona-25-26-special-edition-player-white-.jpeg",
      "/products/jd-169-fc-barcelona-25-26-special-edition-player-white--2.jpeg"
    ],
    "description": "Clean white-and-gold Barcelona special edition player jersey featuring a centered club crest, metallic gold Swoosh, and navy collar cuffs.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-25-26-third-player-total-90-170",
    "code": "JD-JRS-170",
    "title": "Chelsea 25/26 Third Player — Total 90",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-170-chelsea-25-26-third-player-total-90.jpeg"
    ],
    "description": "Nike Total 90-inspired black Chelsea third player shirt accented with white fold-over collar wings, royal blue piping, and the retro CFC roundel.",
    "fabric": "165 GSM Dri-FIT ADV Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-special-edition-player-pastel-171",
    "code": "JD-JRS-171",
    "title": "FC Barcelona 25/26 Special Edition Player — Pastel Prism",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-171-fc-barcelona-25-26-special-edition-player-pastel.jpeg"
    ],
    "description": "Vibrant pastel prism Barcelona special edition player jersey blending sky blue, blush pink, and lime gradients with magenta piping and iridescent crest.",
    "fabric": "165 GSM Dri-FIT ADV Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-originals-terrace-retro-red-pi-172",
    "code": "JD-RET-172",
    "title": "Manchester United Originals Terrace Retro — Red Pinstripe",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-172-manchester-united-originals-terrace-retro-red-pi.jpeg"
    ],
    "description": "Adidas Originals United terrace throwback crafted in crisp red pinstripe knit with white three-stripes, V-neck trim, and heritage Herzogenaurach woven tag.",
    "fabric": "210 GSM Vintage Pique Knit",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-2526-special-pink-player-173",
    "code": "JD-JRS-173",
    "title": "Barcelona 25/26 Special Pink Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-173-barcelona-2526-special-pink-player.jpeg"
    ],
    "description": "Blush-pink and ivory geometric radial knit Barcelona player shirt finished with an ice-blue Swoosh and crimson Spotify centerpiece.",
    "fabric": "160 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-2526-home-player-174",
    "code": "JD-JRS-174",
    "title": "Man City 25/26 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-174-man-city-2526-home-player.jpeg"
    ],
    "description": "Sky-blue Manchester City home player kit cut with a crisp white diagonal sash, tonal lattice weave, and Etihad Airways branding.",
    "fabric": "145 GSM Puma Ultraweave Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-diner-menu-special-player-175",
    "code": "JD-JRS-175",
    "title": "Real Madrid Diner Menu Special Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-175-real-madrid-diner-menu-special-player.jpeg"
    ],
    "description": "All-over retro diner menu collage in deep green, cream, and crimson paired with gold shoulder stripes and black Emirates sponsor print.",
    "fabric": "165 GSM HEAT.RDY Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-2526-total90-blue-pink-player-176",
    "code": "JD-JRS-176",
    "title": "Barcelona 25/26 Total 90 Pastel Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-176-barcelona-2526-total90-blue-pink-player.jpeg"
    ],
    "description": "Pastel sky-blue and blush Total 90-inspired Barcelona player shirt featuring a \"90\" hem badge, magenta piping, and navy Spotify emblem.",
    "fabric": "160 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-2526-sash-sketch-player-177",
    "code": "JD-JRS-177",
    "title": "Man City 25/26 Sash Sketch Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-177-man-city-2526-sash-sketch-player.jpeg"
    ],
    "description": "Chalk-white Manchester City player edition detailed with tonal terrace sketch graphics and a bold black-and-red diagonal sash.",
    "fabric": "145 GSM Puma Ultraweave Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-2526-away-mamba-player-178",
    "code": "JD-JRS-178",
    "title": "Barcelona 25/26 Away Mamba Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-178-barcelona-2526-away-mamba-player.jpeg"
    ],
    "description": "Black snakeskin-jacquard Barcelona away player shirt uniting the Kobe sheath emblem with periwinkle blue Spotify trim and side panels.",
    "fabric": "160 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-originals-teal-pinstripe-retro-179",
    "code": "JD-RET-179",
    "title": "Liverpool Originals Teal Pinstripe Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-179-liverpool-originals-teal-pinstripe-retro.jpeg",
      "/products/jd-179-liverpool-originals-teal-pinstripe-retro-2.jpeg"
    ],
    "description": "90s-inspired teal Liverpool Originals terrace shirt trimmed with crisp white pinstripes, Trefoil branding, and a vintage shield crest.",
    "fabric": "210 GSM Heritage Tricot Pique",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "psg-2526-home-player-180",
    "code": "JD-JRS-180",
    "title": "PSG 25/26 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-180-psg-2526-home-player.jpeg"
    ],
    "description": "Midnight-navy PSG home player kit woven with an architectural lattice pattern around a red-and-white central Hechter stripe.",
    "fabric": "160 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-originals-red-pinstripe-retro-181",
    "code": "JD-RET-181",
    "title": "Man Utd Originals Red Pinstripe Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-181-man-utd-originals-red-pinstripe-retro.jpeg"
    ],
    "description": "Crimson Manchester United Originals throwback striped in fine white pinstripes with a contrast white v-collar and woven Trefoil crest.",
    "fabric": "210 GSM Heritage Tricot Pique",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "newcastle-2526-home-player-182",
    "code": "JD-JRS-182",
    "title": "Newcastle 25/26 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-182-newcastle-2526-home-player.jpeg"
    ],
    "description": "Serrated black-and-white Newcastle home player jersey accented with electric sky-blue piping, Sela front print, and Noon sleeve hit.",
    "fabric": "165 GSM HEAT.RDY Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ajax-2526-third-polo-player-183",
    "code": "JD-JRS-183",
    "title": "Ajax 25/26 Third Polo Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-183-ajax-2526-third-polo-player.jpeg"
    ],
    "description": "Ecru Ajax third player shirt with a button-up polo collar, burgundy shoulder stripes, slate-blue trim, and classic three-star crest.",
    "fabric": "170 GSM HEAT.RDY Textured Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "juventus-2526-home-player-184",
    "code": "JD-JRS-184",
    "title": "Juventus 25/26 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-184-juventus-2526-home-player.jpeg"
    ],
    "description": "Asymmetric black-and-white barcode-fade Juventus home player jersey punctuated by pastel pink stripes, crest, and side piping.",
    "fabric": "165 GSM HEAT.RDY Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-2526-third-coral-player-185",
    "code": "JD-JRS-185",
    "title": "Barcelona 25/26 Third Coral Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-185-barcelona-2526-third-coral-player.jpeg"
    ],
    "description": "Vibrant coral-orange Barcelona third player kit paying homage to the Total 90 era with dark navy piping and central crest lockup.",
    "fabric": "160 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-2526-away-player-186",
    "code": "JD-JRS-186",
    "title": "Liverpool 25/26 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-186-liverpool-2526-away-player.jpeg"
    ],
    "description": "Off-white Liverpool away player shirt styled with deep maroon three-stripes, shield Liverbird badge, and Standard Chartered print.",
    "fabric": "165 GSM HEAT.RDY Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-25-26-away-player-187",
    "code": "JD-JRS-187",
    "title": "AC Milan 25/26 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-187-ac-milan-25-26-away-player.jpeg"
    ],
    "description": "Crisp white Puma Ultraweave away shirt featuring the retro Diavoletto crest, black shoulder panels, and red-and-black sleeve trim.",
    "fabric": "145 GSM Puma Ultraweave Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-25-26-third-riptide-blue-188",
    "code": "JD-JRS-188",
    "title": "Inter Miami 25/26 Third — Riptide Blue",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-188-inter-miami-25-26-third-riptide-blue.jpeg"
    ],
    "description": "Coastal sky-blue Adidas Originals third shirt finished with pastel pink three-stripes, ribbed V-collar, and Trefoil cresting.",
    "fabric": "165 GSM Adidas Aeroready Pinstripe",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-25-26-special-black-gold-player-189",
    "code": "JD-JRS-189",
    "title": "Liverpool 25/26 Special Edition — Black & Gold Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-189-liverpool-25-26-special-black-gold-player.jpeg"
    ],
    "description": "Stealth black Adidas HEAT.RDY player shirt accented with metallic gold Liverbird branding and crimson seam piping.",
    "fabric": "150 GSM Adidas HEAT.RDY Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-25-26-third-highbury-white-190",
    "code": "JD-JRS-190",
    "title": "Arsenal 25/26 Third — Highbury White",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-190-arsenal-25-26-third-highbury-white.jpeg"
    ],
    "description": "Off-white Art Deco jacquard shirt inspired by Highbury's East Stand, paired with a maroon-and-gold polo collar and Trefoil cannon crest.",
    "fabric": "165 GSM Engineered Jacquard Knit",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-25-26-home-191",
    "code": "JD-JRS-191",
    "title": "Bayern Munich 25/26 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-191-bayern-munich-25-26-home.jpeg"
    ],
    "description": "Iconic Bavarian red home jersey featuring white soundwave vertical fade stripes forming a bold chest M motif.",
    "fabric": "160 GSM Adidas Performance Knit",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-25-26-away-lightning-navy-192",
    "code": "JD-JRS-192",
    "title": "Arsenal 25/26 Away — Lightning Navy",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-192-arsenal-25-26-away-lightning-navy.jpeg"
    ],
    "description": "Two-tone navy and royal blue shirt charged with an all-over lightning zigzag graphic and bright red shoulder stripes.",
    "fabric": "160 GSM Breathable Pique Knit",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-special-white-gold-player-193",
    "code": "JD-JRS-193",
    "title": "FC Barcelona 25/26 Special Edition — White & Gold Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-193-fc-barcelona-25-26-special-white-gold-player.jpeg"
    ],
    "description": "Clean white Nike Dri-FIT ADV player shirt elevated with a centered Blaugrana crest, navy trim, and metallic gold Spotify branding.",
    "fabric": "150 GSM Nike Dri-FIT ADV Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-125th-anniversary-special-player-194",
    "code": "JD-JRS-194",
    "title": "Bayern Munich 125th Anniversary Special Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-194-bayern-munich-125th-anniversary-special-player.jpeg"
    ],
    "description": "Deep burgundy 125-year commemorative HEAT.RDY shirt embossed with tonal Bavarian crests, gold Trefoil, and anniversary jock tag.",
    "fabric": "155 GSM Adidas HEAT.RDY Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-lfstlr-retro-purple-chevron-195",
    "code": "JD-RET-195",
    "title": "Real Madrid LFSTLR Retro — Purple Chevron",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-195-real-madrid-lfstlr-retro-purple-chevron.jpeg"
    ],
    "description": "90s-inspired Adidas Originals Lifestyler jersey drenched in hypnotic purple-and-white chevrons with a ribbed V-neck and Trefoil badge.",
    "fabric": "190 GSM Vintage Jacquard Mesh",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-25-26-away-player-onyx-196",
    "code": "JD-JRS-196",
    "title": "Manchester City 25/26 Away Player — Onyx Black",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-196-manchester-city-25-26-away-player-onyx.jpeg"
    ],
    "description": "Sleek all-black Puma Ultraweave away shirt styled with a sharp white-tipped polo collar and monochrome City crest.",
    "fabric": "145 GSM Puma Ultraweave Ripstop",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "psg-jordan-25-26-fourth-liquid-gold-marble-197",
    "code": "JD-JRS-197",
    "title": "PSG x Jordan 25/26 Fourth — Liquid Gold Marble",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-197-psg-jordan-25-26-fourth-liquid-gold-marble.jpeg"
    ],
    "description": "Charcoal-black Jordan Brand collaboration shirt swirled with molten gold marble graphics and monochrome Paris cresting.",
    "fabric": "155 GSM Nike Dri-FIT Engineered Mesh",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-24-25-cactus-jack-black-player-198",
    "code": "JD-JRS-198",
    "title": "FC Barcelona 24/25 Special — Cactus Jack Black Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-198-fc-barcelona-24-25-cactus-jack-black-player.jpeg"
    ],
    "description": "Travis Scott Cactus Jack El Clasico blackout player issue with red-and-blue side panels, gradient Swoosh, and custom graffiti chest print.",
    "fabric": "150 GSM Nike Dri-FIT ADV Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-25-26-home-199",
    "code": "JD-JRS-199",
    "title": "Arsenal 25/26 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-199-arsenal-25-26-home.jpeg"
    ],
    "description": "Classic red-and-white Gunners home shirt woven with an all-over gothic A monogram jacquard across the chest.",
    "fabric": "160 GSM Adidas Aeroready Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-25-26-home-200",
    "code": "JD-JRS-200",
    "title": "Real Madrid 25/26 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-200-real-madrid-25-26-home.jpeg"
    ],
    "description": "Crisp Bernabeu white home shirt framed with metallic silver mesh panels, gold seam piping, and dark obsidian stripes.",
    "fabric": "160 GSM Adidas Performance Mesh",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-home-player-201",
    "code": "JD-JRS-201",
    "title": "FC Barcelona 25/26 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-201-fc-barcelona-25-26-home-player.jpeg"
    ],
    "description": "Bold Blaugrana home player shirt reimagined with diagonal halftone gradient stripes and vibrant yellow Spotify detailing.",
    "fabric": "150 GSM Nike Dri-FIT ADV Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-25-26-third-player-202",
    "code": "JD-JRS-202",
    "title": "Chelsea 25/26 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-202-chelsea-25-26-third-player.jpeg"
    ],
    "description": "Black Total 90-inspired player jersey finished with a white fold-over collar, electric blue piping, and a centered vintage CFC crest.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "al-nassr-25-26-home-player-203",
    "code": "JD-JRS-203",
    "title": "Al Nassr 25/26 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-203-al-nassr-25-26-home-player.jpeg"
    ],
    "description": "Vibrant Riyadh yellow matchday shirt featuring tonal arabesque embossing, navy shoulder stripes, and curved Teamgeist-era piping.",
    "fabric": "160 GSM HEAT.RDY Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-special-edition-player-204",
    "code": "JD-JRS-204",
    "title": "FC Barcelona Special Edition Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-204-fc-barcelona-special-edition-player.jpeg"
    ],
    "description": "Blaugrana special edition shirt pairing a structured navy polo collar with a centered FCB crest, volt Swoosh, and tonal chest graphic.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-adidas-originals-diamond-retro-205",
    "code": "JD-RET-205",
    "title": "Bayern Munich Adidas Originals Diamond Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-205-bayern-munich-adidas-originals-diamond-retro.jpeg"
    ],
    "description": "All-over crimson and navy diamond jacquard throwback accented with the Adidas Originals Trefoil, FCB monogram, and striped V-neck collar.",
    "fabric": "210 GSM Retro Interlock Poly",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "tottenham-hotspur-25-26-away-player-206",
    "code": "JD-JRS-206",
    "title": "Tottenham Hotspur 25/26 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-206-tottenham-hotspur-25-26-away-player.jpeg"
    ],
    "description": "Stealth all-black away player kit built with subtle tonal grid weaving and crisp white Spurs crest and sponsor hits.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-ice-blue-special-edition-player-207",
    "code": "JD-JRS-207",
    "title": "FC Barcelona Ice Blue Special Edition Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-207-fc-barcelona-ice-blue-special-edition-player.jpeg"
    ],
    "description": "Ice-blue special edition player shirt detailed with pale lemon piping, an iridescent Swoosh, and a centered pastel Blaugrana crest.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-adidas-originals-purple-retro-208",
    "code": "JD-RET-208",
    "title": "Real Madrid Adidas Originals Purple Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-208-real-madrid-adidas-originals-purple-retro.jpeg"
    ],
    "description": "90s-inspired Real Madrid heritage jersey covered in bold purple geometric chevrons with Trefoil branding and a ribbed V-neck.",
    "fabric": "210 GSM Retro Interlock Poly",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-one-piece-luffy-special-edition-209",
    "code": "JD-JRS-209",
    "title": "FC Barcelona x One Piece Luffy Special Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-209-fc-barcelona-one-piece-luffy-special-edition.jpeg"
    ],
    "description": "Standout blue and crimson sunburst Blaugrana drop featuring a full-front Monkey D. Luffy One Piece graphic and player-grade knit.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-25-26-home-player-210",
    "code": "JD-JRS-210",
    "title": "Manchester United 25/26 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-210-manchester-united-25-26-home-player.jpeg"
    ],
    "description": "Old Trafford red home player shirt updated with tonal sleeve graphics, black curved piping, and monochrome striped V-neck trim.",
    "fabric": "160 GSM HEAT.RDY Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-home-player-211",
    "code": "JD-JRS-211",
    "title": "Portugal 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-211-portugal-2026-home-player.jpeg"
    ],
    "description": "Puma's crimson Portugal home player kit textured with tonal ocean-wave ribbing and deep teal collar and cuff accents.",
    "fabric": "145 GSM UltraWeave Ripstop Poly",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-adidas-originals-track-jacket-cream-212",
    "code": "JD-JKT-212",
    "title": "Spain Adidas Originals Track Jacket — Cream",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-212-spain-adidas-originals-track-jacket-cream.jpeg"
    ],
    "description": "Chalk-cream Beckenbauer-cut track top finished with a burgundy polo collar, Trefoil embroidery, and vintage RFEF crest.",
    "fabric": "300 GSM Cotton-Poly Pique Tricot",
    "fit": "Relaxed Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "portugal-2026-away-player-213",
    "code": "JD-JRS-213",
    "title": "Portugal 2026 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-213-portugal-2026-away-player.jpeg"
    ],
    "description": "Mint-and-white marbled away player shirt featuring a centered Portugal crest, dark green underarm gussets, and featherweight UltraWeave construction.",
    "fabric": "145 GSM UltraWeave Ripstop Poly",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "india-adidas-originals-90s-retro-214",
    "code": "JD-RET-214",
    "title": "India Adidas Originals 90s Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-214-india-adidas-originals-90s-retro.jpeg"
    ],
    "description": "Royal blue 90s-inspired Indian cricket throwback featuring sweeping tricolor shoulder stripes, a white V-neck, and centered Trefoil cresting.",
    "fabric": "210 GSM Retro Interlock Poly",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "india-test-match-home-player-dream11-215",
    "code": "JD-JRS-215",
    "title": "India Test Match Home Player — Dream11",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-215-india-test-match-home-player-dream11.jpeg"
    ],
    "description": "Crisp white Test match player shirt detailed with navy shoulder stripes, a buttoned polo collar, and breathable Climacool jacquard knit.",
    "fabric": "170 GSM Climacool Breathable Knit",
    "fit": "Athletic Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-black-gold-special-edition-player-216",
    "code": "JD-JRS-216",
    "title": "Portugal Black & Gold Special Edition Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-216-portugal-black-gold-special-edition-player.jpeg"
    ],
    "description": "Jet-black special edition Portugal player shirt elevated with metallic gold crests, tonal shield jacquard, and red-green striped polo trim.",
    "fabric": "145 GSM UltraWeave Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "india-25-26-odi-home-player-217",
    "code": "JD-JRS-217",
    "title": "India 25/26 ODI Home Player (Apollo Tyres)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-217-india-25-26-odi-home-player.jpeg"
    ],
    "description": "India's latest 2025/26 ODI player-edition shirt in tonal royal blue stripes with tricolor neck trim, orange mesh side panels, and Apollo Tyres front print.",
    "fabric": "160 GSM Climacool Mesh Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "india-25-26-test-polo-218",
    "code": "JD-JRS-218",
    "title": "India 25/26 Test Match Polo (Apollo Tyres)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-218-india-25-26-test-polo.jpeg"
    ],
    "description": "Crisp white 2025/26 India Test match polo featuring royal blue shoulder stripes, tipped fold-over collar, and bold purple Apollo Tyres chest branding.",
    "fabric": "175 GSM Breathable Honeycomb Knit",
    "fit": "Athletic Tailored Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-2014-world-cup-away-messi-10-225",
    "code": "JD-RET-225",
    "title": "Argentina 2014 World Cup Away — Messi #10",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-225-argentina-2014-world-cup-away-messi-10.jpeg"
    ],
    "description": "Argentina 2014 World Cup Brazil away shirt in deep navy and royal blue with gold trim, World Cup sleeve patches, and Messi #10 on the back.",
    "fabric": "165 GSM ClimaCool Engineered Poly",
    "fit": "Regular Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-10-11-home-ucl-messi-10-238",
    "code": "JD-RET-238",
    "title": "FC Barcelona 10/11 Home UCL — Messi #10",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-238-fc-barcelona-10-11-home-ucl-messi-10.jpeg"
    ],
    "description": "FC Barcelona 10/11 Wembley UCL era home jersey in classic Blaugrana stripes with yellow Unicef and Messi #10 printing.",
    "fabric": "160 GSM Nike Dri-Fit Poly",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-25-26-half-zip-tracksuit-239",
    "code": "JD-JKT-239",
    "title": "Inter Miami 25/26 Half-Zip Tracksuit",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-239-inter-miami-25-26-half-zip-tracksuit.jpeg"
    ],
    "description": "Inter Miami 25/26 black training tracksuit pairing a quarter-zip Polkadot-sponsored top with tapered 3-stripe track pants.",
    "fabric": "220 GSM Adidas Aeroready Pique",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "portugal-2025-puma-half-zip-tracksuit-240",
    "code": "JD-JKT-240",
    "title": "Portugal 2025 Puma Half-Zip Tracksuit",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-240-portugal-2025-puma-half-zip-tracksuit.jpeg"
    ],
    "description": "Portugal 2025 Puma training tracksuit in deep navy with crisp white contrast collar panels and gold FPF cresting.",
    "fabric": "220 GSM Puma dryCELL Knit",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "liverpool-24-25-strike-quarter-zip-tracksuit-whi-242",
    "code": "JD-JKT-242",
    "title": "Liverpool 24/25 Strike Quarter-Zip Tracksuit — White / Black",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-242-liverpool-24-25-strike-quarter-zip-tracksuit-whi.jpeg"
    ],
    "description": "Crisp white and black Liverpool Strike quarter-zip drill top paired with matching tapered training pants and bold red AXA detailing.",
    "fabric": "210 GSM Dri-Fit Stretch Knit",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "portugal-2025-puma-quarter-zip-tracksuit-white-n-243",
    "code": "JD-JKT-243",
    "title": "Portugal 2025 Puma Quarter-Zip Tracksuit — White / Navy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-243-portugal-2025-puma-quarter-zip-tracksuit-white-n.jpeg"
    ],
    "description": "Portugal's 2025 Puma quarter-zip drill top in crisp white with a navy stand collar, paired with navy and gold track bottoms.",
    "fabric": "215 GSM DryCELL Pique Knit",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "manchester-united-24-25-training-quarter-zip-tra-244",
    "code": "JD-JKT-244",
    "title": "Manchester United 24/25 Training Quarter-Zip Tracksuit — Black / Blue",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-244-manchester-united-24-25-training-quarter-zip-tra.jpeg"
    ],
    "description": "Stealth black Manchester United training quarter-zip set accented with electric blue side panels and bright yellow Three-Stripes hits.",
    "fabric": "210 GSM AEROREADY Interlock",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "flamengo-24-25-originals-quarter-zip-tracksuit-b-245",
    "code": "JD-JKT-245",
    "title": "Flamengo 24/25 Originals Quarter-Zip Tracksuit — Black / Red",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-245-flamengo-24-25-originals-quarter-zip-tracksuit-b.jpeg"
    ],
    "description": "Terrace-ready black Flamengo Originals quarter-zip set featuring centered Trefoil branding, red CRF monogram, and chevron sleeve stripes.",
    "fabric": "230 GSM Originals Tricot Poly",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "psg-24-25-strike-quarter-zip-tracksuit-navy-red-246",
    "code": "JD-JKT-246",
    "title": "PSG 24/25 Strike Quarter-Zip Tracksuit — Navy / Red",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-246-psg-24-25-strike-quarter-zip-tracksuit-navy-red.jpeg"
    ],
    "description": "Midnight navy PSG Strike drill tracksuit finished with vibrant red shoulder panels, Qatar Airways print, and tapered training pants.",
    "fabric": "210 GSM Dri-Fit Stretch Knit",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "bayern-munich-24-25-originals-quarter-zip-tracks-247",
    "code": "JD-JKT-247",
    "title": "Bayern Munich 24/25 Originals Quarter-Zip Tracksuit — Burgundy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-247-bayern-munich-24-25-originals-quarter-zip-tracks.jpeg"
    ],
    "description": "Deep burgundy Bayern Munich Originals quarter-zip set sporting the vintage club crest, white Trefoil, and full-length Three-Stripes.",
    "fabric": "235 GSM Originals Tricot Poly",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "psg-jordan-24-25-strike-quarter-zip-tracksuit-re-248",
    "code": "JD-JKT-248",
    "title": "PSG x Jordan 24/25 Strike Quarter-Zip Tracksuit — Red / Blue",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-248-psg-jordan-24-25-strike-quarter-zip-tracksuit-re.jpeg"
    ],
    "description": "Bold crimson PSG x Jordan Strike drill top with crisp white shoulders, matched with royal blue tapered pants stamped with PARIS lettering.",
    "fabric": "210 GSM Dri-Fit Stretch Knit",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "fc-barcelona-25-26-kobe-quarter-zip-tracksuit-bl-249",
    "code": "JD-JKT-249",
    "title": "FC Barcelona 25/26 Kobe Quarter-Zip Tracksuit — Black / Violet",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-249-fc-barcelona-25-26-kobe-quarter-zip-tracksuit-bl.jpeg"
    ],
    "description": "Limited-edition FC Barcelona x Kobe quarter-zip tracksuit in pitch black with Persian violet paneling and the iconic Mamba sheath logo.",
    "fabric": "215 GSM Dri-Fit Ribbed Knit",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-25-26-teamgeist-quarter-zip-tracksui-250",
    "code": "JD-JKT-250",
    "title": "Real Madrid 25/26 Teamgeist Quarter-Zip Tracksuit — Navy / Lime",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-250-real-madrid-25-26-teamgeist-quarter-zip-tracksui.jpeg"
    ],
    "description": "2006 Teamgeist-inspired Real Madrid quarter-zip set in deep navy with curved white side panels and sharp volt-lime piping.",
    "fabric": "225 GSM Interlock Poly Knit",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-24-25-training-quarter-zip-tracksuit-251",
    "code": "JD-JKT-251",
    "title": "Real Madrid 24/25 Training Quarter-Zip Tracksuit — Mint / Navy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-251-real-madrid-24-25-training-quarter-zip-tracksuit.jpeg"
    ],
    "description": "Fresh pulse-mint Real Madrid training quarter-zip top with navy sleeves and Emirates sponsor, paired with dark navy tapered pants.",
    "fabric": "210 GSM AEROREADY Interlock",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "arsenal-24-25-training-quarter-zip-tracksuit-aqu-252",
    "code": "JD-JKT-252",
    "title": "Arsenal 24/25 Training Quarter-Zip Tracksuit — Aqua / Navy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-252-arsenal-24-25-training-quarter-zip-tracksuit-aqu.jpeg"
    ],
    "description": "Cool aqua and midnight navy Arsenal training quarter-zip set featuring monochrome cannon cresting and sky-blue Three-Stripes trim.",
    "fabric": "210 GSM AEROREADY Interlock",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "bayern-munich-24-25-training-quarter-zip-tracksu-253",
    "code": "JD-JKT-253",
    "title": "Bayern Munich 24/25 Training Quarter-Zip Tracksuit — Olive / Red",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-253-bayern-munich-24-25-training-quarter-zip-tracksu.jpeg"
    ],
    "description": "Tactical olive-green and black Bayern Munich training quarter-zip set punctuated with vivid red cresting and shoulder stripes.",
    "fabric": "210 GSM AEROREADY Interlock",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-25-26-originals-quarter-zip-tracksui-254",
    "code": "JD-JKT-254",
    "title": "Real Madrid 25/26 Originals Quarter-Zip Tracksuit — Cream / Purple",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-254-real-madrid-25-26-originals-quarter-zip-tracksui.jpeg"
    ],
    "description": "Heritage cream Real Madrid Originals quarter-zip top with violet Trefoil and collar accents, paired with royal purple track pants.",
    "fabric": "235 GSM Originals Tricot Poly",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-25-26-originals-quarter-zip-tracksui-255",
    "code": "JD-JKT-255",
    "title": "Real Madrid 25/26 Originals Quarter-Zip Tracksuit — Sky Blue / Purple",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-255-real-madrid-25-26-originals-quarter-zip-tracksui.jpeg"
    ],
    "description": "Vibrant sky-blue Real Madrid Originals quarter-zip set with a deep purple collar, Trefoil branding, and matching purple track bottoms.",
    "fabric": "235 GSM Originals Tricot Poly",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "inter-milan-24-25-strike-quarter-zip-tracksuit-w-256",
    "code": "JD-JKT-256",
    "title": "Inter Milan 24/25 Strike Quarter-Zip Tracksuit — White / Navy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-256-inter-milan-24-25-strike-quarter-zip-tracksuit-w.jpeg"
    ],
    "description": "Clean white and navy Inter Milan Strike quarter-zip tracksuit featuring monochrome IM cresting, Qatar Airways print, and tapered pants.",
    "fabric": "210 GSM Dri-Fit Stretch Knit",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "ajax-originals-burgundy-quarter-zip-tracksuit-257",
    "code": "JD-JKT-257",
    "title": "Ajax Terrace Icons Quarter-Zip Tracksuit — Burgundy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-257-ajax-originals-burgundy-quarter-zip-tracksuit.jpeg"
    ],
    "description": "Deep burgundy Adidas Originals quarter-zip tracksuit featuring the Amsterdam triple-X crest, Trefoil branding, and crisp white-and-black three-stripe taping.",
    "fabric": "240 GSM Poly-Tricot Track Knit",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "arsenal-originals-red-navy-quarter-zip-tracksuit-258",
    "code": "JD-JKT-258",
    "title": "Arsenal Terrace Icons Quarter-Zip Tracksuit — Red / Navy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-258-arsenal-originals-red-navy-quarter-zip-tracksuit.jpeg"
    ],
    "description": "Two-tone Arsenal Originals quarter-zip set pairing a heritage red top and navy collar with matching tapered navy track bottoms and a vintage shield crest.",
    "fabric": "240 GSM Poly-Tricot Track Knit",
    "fit": "Athletic Tapered Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "fc-barcelona-nike-navy-magenta-drill-tracksuit-259",
    "code": "JD-JKT-259",
    "title": "FC Barcelona 25/26 Strike Drill Tracksuit — Navy / Magenta",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-259-fc-barcelona-nike-navy-magenta-drill-tracksuit.jpeg"
    ],
    "description": "Midnight navy Nike Strike drill tracksuit highlighted by vibrant magenta shoulder panels, tapered leg trim, and volt yellow Spotify branding.",
    "fabric": "210 GSM Dri-FIT Stretch Poly Knit",
    "fit": "Slim Training Drill Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "manchester-united-26-27-third-player-260",
    "code": "JD-JRS-260",
    "title": "Manchester United 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-260-manchester-united-26-27-third-player.jpeg"
    ],
    "description": "Ivory Manchester United 26/27 third authentic jersey woven with tonal Lancashire roses, centered maroon cresting, and dark green shoulder stripes.",
    "fabric": "160 GSM CLIMACOOL+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-special-edition-pink-player-261",
    "code": "JD-JRS-261",
    "title": "FC Barcelona 25/26 Special Edition Pink Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-261-fc-barcelona-25-26-special-edition-pink-player.jpeg"
    ],
    "description": "Blush pink Barcelona special edition player jersey stamped with all-over tonal FCB crest embossing and deep navy collar, cuff, and side panels.",
    "fabric": "165 GSM Dri-FIT ADV Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-kobe-26-27-away-player-262",
    "code": "JD-JRS-262",
    "title": "FC Barcelona x Kobe 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-262-fc-barcelona-kobe-26-27-away-player.jpeg"
    ],
    "description": "Black-to-purple gradient Barcelona x Kobe Bryant 26/27 away player shirt finished with the Kobe Sheath emblem, iridescent crest, and gold Spotify mark.",
    "fabric": "155 GSM Aero-FIT Textured Weave",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-26-27-third-player-263",
    "code": "JD-JRS-263",
    "title": "Inter Miami 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-263-inter-miami-26-27-third-player.jpeg"
    ],
    "description": "Crisp white Inter Miami 26/27 third authentic jersey featuring a geometric canopy jacquard, tricolor Trefoil badge, mint-and-pink stripes, and Messi hem monogram.",
    "fabric": "160 GSM CLIMACOOL+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-emirates-cream-sleeve-quarter-zip-264",
    "code": "JD-JKT-264",
    "title": "Arsenal Emirates Quarter-Zip Fleece — Red / Cream",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-264-arsenal-emirates-cream-sleeve-quarter-zip.jpeg",
      "/products/jd-264-arsenal-emirates-cream-sleeve-quarter-zip-2.jpeg",
      "/products/jd-264-arsenal-emirates-cream-sleeve-quarter-zip-3.jpeg",
      "/products/jd-264-arsenal-emirates-cream-sleeve-quarter-zip-4.jpeg"
    ],
    "description": "Heavyweight crimson Arsenal quarter-zip fleece with contrast cream raglan sleeves, tonal red three-stripes, embroidered crest, and Emirates chest print.",
    "fabric": "320 GSM Cotton-Poly French Terry Fleece",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "matchday-scarves-milan-argentina-france-spain-en-265",
    "code": "JD-JKT-265",
    "title": "Matchday Terrace Scarves — Milan / Argentina / France / Spain / England",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-265-matchday-scarves-milan-argentina-france-spain-en.jpeg"
    ],
    "description": "Double-fringed matchday supporter scarves featuring bold club and national crests for AC Milan, Argentina, France, Spain, and England.",
    "fabric": "100% Soft-Spun Jacquard Acrylic Knit",
    "fit": "One Size (140cm x 17cm Terrace Cut)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "matchday-scarves-city-brazil-chelsea-germany-bar-266",
    "code": "JD-JKT-266",
    "title": "Matchday Terrace Scarves — Man City / Brazil / Chelsea / Germany / Barca",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-266-matchday-scarves-city-brazil-chelsea-germany-bar.jpeg"
    ],
    "description": "Fringed woven supporter scarves showcasing classic colourways and crests for Manchester City, Brazil, Chelsea, Germany, and FC Barcelona.",
    "fabric": "100% Soft-Spun Jacquard Acrylic Knit",
    "fit": "One Size (140cm x 17cm Terrace Cut)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "matchday-scarves-portugal-barca-arsenal-united-l-267",
    "code": "JD-JKT-267",
    "title": "Matchday Terrace Scarves — Portugal / Barca / Arsenal / Man Utd / Liverpool / Madrid",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-267-matchday-scarves-portugal-barca-arsenal-united-l.jpeg"
    ],
    "description": "Fringed terrace matchday scarves spanning Portugal, FC Barcelona, Arsenal, Manchester United, Liverpool, and Real Madrid.",
    "fabric": "100% Soft-Spun Jacquard Acrylic Knit",
    "fit": "One Size (140cm x 17cm Terrace Cut)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "ac-milan-26-27-away-player-268",
    "code": "JD-JRS-268",
    "title": "AC Milan 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-268-ac-milan-26-27-away-player.jpeg"
    ],
    "description": "Pristine white AC Milan 26/27 away player jersey etched with tonal phoenix-wing graphics, gold Puma branding, and Greek inner-collar lettering honoring Athens.",
    "fabric": "145 GSM Puma ULTRAWEAVE Stretch Ripstop",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "aston-villa-26-27-home-player-269",
    "code": "JD-JRS-269",
    "title": "Aston Villa 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-269-aston-villa-26-27-home-player.jpeg"
    ],
    "description": "Claret match-issue player shirt featuring sky blue polo collar trim, wide shoulder 3-stripes, and engineered Climacool+ mesh zones.",
    "fabric": "160 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-away-player-270",
    "code": "JD-JRS-270",
    "title": "Bayern Munich 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-270-bayern-munich-26-27-away-player.jpeg"
    ],
    "description": "Crisp white Bayern away player shirt pairing the retro Adidas Trefoil with a navy-and-red polo collar and breathable Climacool+ weave.",
    "fabric": "160 GSM Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-kobe-edition-player-271",
    "code": "JD-JRS-271",
    "title": "FC Barcelona 26/27 Kobe Edition Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-271-fc-barcelona-26-27-kobe-edition-player.jpeg"
    ],
    "description": "Black-to-purple gradient Barca x Kobe Bryant player jersey detailed with snakeskin-textured sleeves, gold Sheath cresting, and Aero-Fit construction.",
    "fabric": "155 GSM Aero-Fit Jacquard Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-emerald-third-player-272",
    "code": "JD-JRS-272",
    "title": "Real Madrid 26/27 Emerald Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-272-real-madrid-26-27-emerald-third-player.jpeg"
    ],
    "description": "Deep emerald green Real Madrid third player shirt finished with an all-over tonal RMCF jacquard pattern, white Trefoil, and monochrome crest.",
    "fabric": "160 GSM Climacool+ Monogram Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "psg-26-27-home-player-273",
    "code": "JD-JRS-273",
    "title": "PSG 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-273-psg-26-27-home-player.jpeg"
    ],
    "description": "Royal blue Parisian home player shirt anchored by the classic centered red-and-white Hechter stripe and Aero-Fit ventilation panels.",
    "fabric": "155 GSM Aero-Fit Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-26-27-home-player-274",
    "code": "JD-JRS-274",
    "title": "Inter Milan 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-274-inter-milan-26-27-home-player.jpeg"
    ],
    "description": "Nerazzurri home player jersey pairing sawtooth black-and-blue stripes with a crisp black polo collar and bright yellow cresting.",
    "fabric": "155 GSM Aero-Fit Jacquard Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-home-player-275",
    "code": "JD-JRS-275",
    "title": "FC Barcelona 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-275-fc-barcelona-26-27-home-player.jpeg"
    ],
    "description": "Classic Blaugrana home player kit updated with tonal micro-gradient stripes, yellow crest accents, and lightweight Aero-Fit mesh.",
    "fabric": "155 GSM Aero-Fit Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-heritage-monogram-player-276",
    "code": "JD-JRS-276",
    "title": "Real Madrid 26/27 Heritage Monogram Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-276-real-madrid-26-27-heritage-monogram-player.jpeg"
    ],
    "description": "Stealth white-out Real Madrid heritage player shirt featuring an all-over embossed monogram weave, Trefoil badge, and classic black MCF crest.",
    "fabric": "160 GSM Climacool+ Embossed Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-2026-away-champions-edition-player-277",
    "code": "JD-JRS-277",
    "title": "Spain 2026 Away Champions Edition Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-277-spain-2026-away-champions-edition-player.jpeg"
    ],
    "description": "Ornate white Spain away player shirt accented with burgundy-and-gold trim, Adidas Trefoil branding, and a centered gold 2026 Champions patch.",
    "fabric": "160 GSM Climacool+ Scrollwork Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-26-27-third-player-278",
    "code": "JD-JRS-278",
    "title": "Chelsea 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-278-chelsea-26-27-third-player.jpeg"
    ],
    "description": "Pitch-black Chelsea third player shirt highlighted by electric yellow laurel-patterned trim and a retro standalone lion crest.",
    "fabric": "155 GSM Aero-Fit Pinstripe Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-aqua-third-player-279",
    "code": "JD-JRS-279",
    "title": "FC Barcelona 26/27 Aqua Split Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-279-fc-barcelona-26-27-aqua-third-player.jpeg"
    ],
    "description": "Two-tone aqua and teal Barca third player jersey split down the middle by a jagged seam and finished with navy trim and red piping.",
    "fabric": "155 GSM Aero-Fit Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "team-india-2026-player-jersey-280",
    "code": "JD-JRS-280",
    "title": "Team India 2026 Player Jersey",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-280-team-india-2026-player-jersey.jpeg"
    ],
    "description": "Official Team India player shirt combining royal blue tonal stripes, saffron perforated side panels, and a tricolour V-neck collar.",
    "fabric": "160 GSM Climacool+ Perforated Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-25-26-pl-champions-edition-281",
    "code": "JD-JRS-281",
    "title": "Arsenal 25/26 PL Champions Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-281-arsenal-25-26-pl-champions-edition.jpeg"
    ],
    "description": "Highbury-inspired maroon commemorative shirt detailed with white shoulder panels, gold-trimmed collar, and a gold Premier League Champions 25/26 cannon print.",
    "fabric": "175 GSM Art-Deco Jacquard Knit",
    "fit": "Athletic Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-2026-away-player-282",
    "code": "JD-JRS-282",
    "title": "Inter Miami 2026 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-282-inter-miami-2026-away-player.jpeg"
    ],
    "description": "Jet-black Inter Miami away player polo built with a tonal checkerboard knit, dark grey shoulder stripes, and pastel pink cresting.",
    "fabric": "160 GSM Climacool+ Checker Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-26-27-home-player-283",
    "code": "JD-JRS-283",
    "title": "AC Milan 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-283-ac-milan-26-27-home-player.jpeg"
    ],
    "description": "Rossoneri home player shirt crafted in featherlight Ultraweave fabric with bold red-and-black stripes and solid black sleeves.",
    "fabric": "145 GSM Ultraweave Thermoadapt Ripstop",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "norway-2026-third-whiteout-player-284",
    "code": "JD-JRS-284",
    "title": "Norway 2026 Third Whiteout Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-284-norway-2026-third-whiteout-player.jpeg"
    ],
    "description": "All-white Norway 2026 third match jersey finished with a metallic platinum Swoosh and monochrome crest.",
    "fabric": "150 GSM Nike Aero-FIT Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "norway-2026-away-blackout-player-285",
    "code": "JD-JRS-285",
    "title": "Norway 2026 Away Blackout Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-285-norway-2026-away-blackout-player.jpeg"
    ],
    "description": "Stealth all-black Norway 2026 away match jersey featuring tonal Viking-inspired knit patterning and blackout crest.",
    "fabric": "150 GSM Nike Aero-FIT Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-away-player-286",
    "code": "JD-JRS-286",
    "title": "Manchester United 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-286-manchester-united-26-27-away-player.jpeg"
    ],
    "description": "Royal blue Manchester United 26/27 away match shirt accented with red and white trim and the heritage Adidas Trefoil.",
    "fabric": "160 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-26-27-third-player-287",
    "code": "JD-JRS-287",
    "title": "Liverpool 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-287-liverpool-26-27-third-player.jpeg"
    ],
    "description": "Midnight black Liverpool 26/27 third match jersey layered with Kop-inspired burgundy geometric graphics and silver accents.",
    "fabric": "160 GSM Adidas Climacool+ Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-2026-third-player-288",
    "code": "JD-JRS-288",
    "title": "Inter Miami 2026 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-288-inter-miami-2026-third-player.jpeg"
    ],
    "description": "Off-white Inter Miami 2026 third match shirt featuring tonal geometric jacquard, pink-and-teal stripes, and the Adidas Trefoil.",
    "fabric": "160 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "juventus-26-27-away-player-289",
    "code": "JD-JRS-289",
    "title": "Juventus 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-289-juventus-26-27-away-player.jpeg"
    ],
    "description": "True pink Juventus 26/27 away match jersey honoring the club's 1898 roots with a zebra crest and Adidas Trefoil.",
    "fabric": "160 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "al-nassr-26-27-away-player-290",
    "code": "JD-JRS-290",
    "title": "Al Nassr 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-290-al-nassr-26-27-away-player.jpeg"
    ],
    "description": "Deep navy Al Nassr 26/27 away match shirt detailed with pale yellow stripes, KAFD sponsor, and the Adidas Trefoil.",
    "fabric": "160 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-2026-home-player-291",
    "code": "JD-JRS-291",
    "title": "Spain 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-291-spain-2026-home-player.jpeg"
    ],
    "description": "Vivid red Spain 2026 home match jersey finished with dark navy sleeves, yellow pinstripes, and flag-inspired shoulder stripes.",
    "fabric": "160 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-26-27-third-player-292",
    "code": "JD-JRS-292",
    "title": "AC Milan 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-292-ac-milan-26-27-third-player.jpeg"
    ],
    "description": "Dark charcoal AC Milan 26/27 third match shirt contrasted with glowing red collar trim, cuffs, and monochrome crest.",
    "fabric": "145 GSM Puma Ultraweave",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-26-27-away-player-293",
    "code": "JD-JRS-293",
    "title": "Inter Milan 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-293-inter-milan-26-27-away-player.jpeg"
    ],
    "description": "Crisp white Inter Milan 26/27 away match jersey styled with blue pinstripes and a heritage IM monogram crest.",
    "fabric": "155 GSM Nike Dri-FIT ADV Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-26-27-third-player-294",
    "code": "JD-JRS-294",
    "title": "Inter Milan 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-294-inter-milan-26-27-third-player.jpeg"
    ],
    "description": "Iron-ore grey Inter Milan 26/27 third match shirt anchored by a black chest band, electric blue stripe, and yellow logos.",
    "fabric": "155 GSM Nike Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-2026-home-player-295",
    "code": "JD-JRS-295",
    "title": "Argentina 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-295-argentina-2026-home-player.jpeg"
    ],
    "description": "Three-star Argentina 2026 home match jersey updated with multi-tone sky-blue gradient stripes and metallic gold AFA cresting.",
    "fabric": "160 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-third-player-296",
    "code": "JD-JRS-296",
    "title": "Manchester United 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-296-manchester-united-26-27-third-player.jpeg"
    ],
    "description": "Ivory Manchester United 26/27 third match shirt woven with tonal Lancashire roses and vertically stacked maroon cresting.",
    "fabric": "160 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-away-player-297",
    "code": "JD-JRS-297",
    "title": "Manchester City 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-297-manchester-city-26-27-away-player.jpeg"
    ],
    "description": "Matte black Manchester City 26/27 away match jersey embossed with tonal worker bees and trimmed in metallic gold.",
    "fabric": "145 GSM Puma Ultraweave",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "juventus-26-27-home-player-298",
    "code": "JD-JRS-298",
    "title": "Juventus 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-298-juventus-26-27-home-player.jpeg"
    ],
    "description": "Classic black-and-white striped Juventus 26/27 home match shirt elevated with a white fold-over polo collar and gold branding.",
    "fabric": "160 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-away-player-299",
    "code": "JD-JRS-299",
    "title": "Real Madrid 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-299-real-madrid-26-27-away-player.jpeg"
    ],
    "description": "Burgundy player-issue away shirt featuring tonal geometric jacquard graphics, cream shoulder stripes, and crisp white collar trim.",
    "fabric": "165 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-home-player-300",
    "code": "JD-JRS-300",
    "title": "Manchester City 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-300-manchester-city-26-27-home-player.jpeg"
    ],
    "description": "Sky-blue-to-ice-white gradient home shirt with contrast mesh side panels and heat-applied authentic club detailing.",
    "fabric": "160 GSM Ultraweave Performance Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-away-player-301",
    "code": "JD-JRS-301",
    "title": "Manchester City 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-301-manchester-city-26-27-away-player.jpeg"
    ],
    "description": "Crisp white away match shirt bisected by a split navy and sky-blue central stripe with breathable diamond side gussets.",
    "fabric": "160 GSM Ultraweave Performance Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-26-27-home-player-302",
    "code": "JD-JRS-302",
    "title": "Liverpool 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-302-liverpool-26-27-home-player.jpeg"
    ],
    "description": "Deep crimson player-issue shirt wrapped in angular white shard graphics with classic three-stripe shoulder taping.",
    "fabric": "165 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-retro-half-zip-polo-10-303",
    "code": "JD-RET-303",
    "title": "Real Madrid Retro Half-Zip Polo #10",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-303-real-madrid-retro-half-zip-polo-10.jpeg"
    ],
    "description": "Throwback black-and-white vertical panel polo cut with a silver quarter-zip placket, tipped collar, and bold #10 chest numeral.",
    "fabric": "220 GSM Vintage Pique Knit",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-kobe-retro-half-zip-polo-10-304",
    "code": "JD-RET-304",
    "title": "FC Barcelona x Kobe Retro Half-Zip Polo #10",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-304-barcelona-kobe-retro-half-zip-polo-10.jpeg"
    ],
    "description": "Purple-and-black color-blocked heritage polo pairing a quarter-zip collar with Mamba sheath embroidery and stitched #10 numbering.",
    "fabric": "220 GSM Vintage Pique Knit",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-home-kit-305",
    "code": "JD-JRS-305",
    "title": "Manchester City 26/27 Home Kit (Jersey & Shorts)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-305-manchester-city-26-27-home-kit.jpeg"
    ],
    "description": "Complete sky-blue fade home jersey and crisp white shorts kit built for matchday comfort and terrace styling.",
    "fabric": "175 GSM DryCell Interlock Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-away-kit-306",
    "code": "JD-JRS-306",
    "title": "Real Madrid 26/27 Away Kit (Jersey & Shorts)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-306-real-madrid-26-27-away-kit.jpeg"
    ],
    "description": "Two-piece burgundy diamond-jacquard away jersey and matching three-stripe shorts set finished with crisp white trim.",
    "fabric": "175 GSM Climacool Interlock Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-kobe-mamba-third-kit-307",
    "code": "JD-JRS-307",
    "title": "FC Barcelona x Kobe 26/27 Third Kit (Jersey & Shorts)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-307-fc-barcelona-kobe-mamba-third-kit.jpeg"
    ],
    "description": "Black-to-violet snakeskin gradient Mamba edition jersey and purple shorts accented with metallic gold crest and Spotify hits.",
    "fabric": "170 GSM Dri-Fit Textured Jacquard",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-home-kit-308",
    "code": "JD-JRS-308",
    "title": "Real Madrid 26/27 Home Kit (Jersey & Shorts)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-308-real-madrid-26-27-home-kit.jpeg"
    ],
    "description": "Clean white home kit pairing deep forest-green collar trim with burgundy shoulder stripes and matching piped shorts.",
    "fabric": "175 GSM Climacool Interlock Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-26-27-away-polo-kit-309",
    "code": "JD-JRS-309",
    "title": "Inter Miami 26/27 Away Polo Kit (Jersey & Shorts)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-309-inter-miami-26-27-away-polo-kit.jpeg"
    ],
    "description": "Stealth all-black two-button polo jersey and tonal-striped shorts highlighted by pastel pink crest and sponsor detailing.",
    "fabric": "175 GSM Climacool Interlock Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-home-kit-310",
    "code": "JD-JRS-310",
    "title": "Bayern Munich 26/27 Home Kit (Jersey & Shorts)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-310-bayern-munich-26-27-home-kit.jpeg"
    ],
    "description": "Traditional crimson tonal-pinstripe home jersey and matching shorts elevated with subtle gold collar and cuff piping.",
    "fabric": "170 GSM Climacool+ Pinstripe Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-third-trefoil-kit-311",
    "code": "JD-JRS-311",
    "title": "Arsenal 26/27 Third Trefoil Kit (Jersey & Shorts)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-311-arsenal-26-27-third-trefoil-kit.jpeg"
    ],
    "description": "Midnight-navy Trefoil third jersey and shorts set featuring geometric wave jacquard, yellow cannon crest, and red-gold collar trim.",
    "fabric": "175 GSM Climacool Textured Jacquard",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-third-trefoil-kit-312",
    "code": "JD-JRS-312",
    "title": "Bayern Munich 26/27 Third Trefoil Kit (Jersey & Shorts)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-312-bayern-munich-26-27-third-trefoil-kit.jpeg"
    ],
    "description": "Heritage-inspired white Trefoil polo jersey and navy shorts finished with tricolour navy-white-red shoulder stripes.",
    "fabric": "175 GSM Climacool+ Pique Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-away-kit-313",
    "code": "JD-JRS-313",
    "title": "Manchester United 26/27 Away Kit (Jersey & Shorts)",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-313-manchester-united-26-27-away-kit.jpeg"
    ],
    "description": "Cream Lancashire rose-jacquard jersey with centered burgundy devil crest and matching deep-maroon three-stripe shorts.",
    "fabric": "175 GSM Climacool Rose Jacquard",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-26-27-away-kit-set-314",
    "code": "JD-JRS-314",
    "title": "Chelsea 26/27 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-314-chelsea-26-27-away-kit-set.jpeg"
    ],
    "description": "Chelsea's 26/27 away kit set pairs a stealth black base with a standalone yellow lion crest, feathered chevron trim, and matching shorts.",
    "fabric": "155 GSM Dri-FIT Engineered Knit",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-home-kit-set-315",
    "code": "JD-JRS-315",
    "title": "FC Barcelona 26/27 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-315-fc-barcelona-26-27-home-kit-set.jpeg"
    ],
    "description": "Barca's 26/27 home kit set reimagines classic Blaugrana stripes in six gradient tones with Mineral Yellow branding and matching navy shorts.",
    "fabric": "155 GSM Dri-FIT Jacquard",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-away-kit-set-316",
    "code": "JD-JRS-316",
    "title": "Manchester United 26/27 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-316-manchester-united-26-27-away-kit-set.jpeg"
    ],
    "description": "United's 26/27 away kit set brings royal blue wavy pinstripes, red-and-white trim, and the Adidas Trefoil crest with matching shorts.",
    "fabric": "150 GSM Climacool Engineered Jacquard",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-third-kit-set-317",
    "code": "JD-JRS-317",
    "title": "Manchester City 26/27 Third Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-317-manchester-city-26-27-third-kit-set.jpeg"
    ],
    "description": "City's 26/27 third kit set from the Puma A.I. Creator drop pairs a crisp white shirt and split blue gradient sash with navy shorts.",
    "fabric": "155 GSM dryCELL RE:FIBRE Knit",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-third-kit-set-318",
    "code": "JD-JRS-318",
    "title": "Arsenal 26/27 Third Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-318-arsenal-26-27-third-kit-set.jpeg"
    ],
    "description": "Arsenal's 26/27 third kit set pairs a tonal cream lightning jacquard shirt with navy cannon branding, burgundy trim, and matching shorts.",
    "fabric": "155 GSM Climacool Jacquard",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-home-kit-set-319",
    "code": "JD-JRS-319",
    "title": "Manchester United 26/27 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-319-manchester-united-26-27-home-kit-set.jpeg"
    ],
    "description": "United's 26/27 home kit set pairs a heritage-inspired red polo-collar shirt with crisp black-and-white trim and matching black shorts.",
    "fabric": "150 GSM Climacool Pique",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-26-27-away-kit-set-320",
    "code": "JD-JRS-320",
    "title": "Liverpool 26/27 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-320-liverpool-26-27-away-kit-set.jpeg"
    ],
    "description": "Liverpool's 26/27 away kit set layers tonal Anfield ticket jacquards onto an ivory-white base with red Trefoil branding and matching shorts.",
    "fabric": "155 GSM Climacool Engineered Jacquard",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-away-kit-set-321",
    "code": "JD-JRS-321",
    "title": "Arsenal 26/27 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-321-arsenal-26-27-away-kit-set.jpeg"
    ],
    "description": "Arsenal's 26/27 away kit set flips the classic Bruised Banana motif onto deep navy with yellow Trefoil and cannon hits plus matching shorts.",
    "fabric": "155 GSM Climacool Jacquard",
    "fit": "Athletic Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-125th-anniversary-script-edition-322",
    "code": "JD-JRS-322",
    "title": "FC Barcelona 125th Anniversary — Script Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-322-fc-barcelona-125th-anniversary-script-edition.jpeg"
    ],
    "description": "FC Barcelona's 125th Anniversary special edition jersey pairs an all-over maroon botanical navy print with centered yellow Barça script.",
    "fabric": "150 GSM Sublimated Interlock Poly",
    "fit": "Relaxed Fan Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-26-27-third-323",
    "code": "JD-JRS-323",
    "title": "AC Milan 26/27 Third",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-323-ac-milan-26-27-third.jpeg"
    ],
    "description": "AC Milan's 26/27 third shirt contrasts a flat black base against UV-reactive fluorescent coral-orange and yellow collar trim with centered cresting.",
    "fabric": "155 GSM dryCELL Engineered Mesh",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-home-324",
    "code": "JD-JRS-324",
    "title": "FC Barcelona 26/27 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-324-fc-barcelona-26-27-home.jpeg"
    ],
    "description": "Barca's 26/27 home jersey blends six gradient Blaugrana stripe tones with Mineral Yellow Swoosh and Spotify detailing.",
    "fabric": "155 GSM Dri-FIT Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-away-325",
    "code": "JD-JRS-325",
    "title": "Bayern Munich 26/27 Away",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-325-bayern-munich-26-27-away.jpeg"
    ],
    "description": "Bayern's 26/27 away shirt pairs a crisp white polo silhouette with navy-and-red 3-stripes, the Trefoil mark, and the classic 1966 e.V. crest.",
    "fabric": "155 GSM Climacool Pique",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-third-player-burgundy-327",
    "code": "JD-JRS-327",
    "title": "Real Madrid 26/27 Third Player — Burgundy",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-327-real-madrid-26-27-third-player-burgundy.jpeg"
    ],
    "description": "Real Madrid's 26/27 burgundy third player shirt pairs breathable Climacool+ mesh with cream-white shoulder stripes and heat-applied crests.",
    "fabric": "145 GSM Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "borussia-dortmund-26-27-away-328",
    "code": "JD-JRS-328",
    "title": "Borussia Dortmund 26/27 Away",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-328-borussia-dortmund-26-27-away.jpeg"
    ],
    "description": "Dortmund's 26/27 away shirt pairs a dark anthracite tonal geometric weave with a buttoned collar, yellow BVB crest, and Vodafone sponsor print.",
    "fabric": "155 GSM dryCELL Engineered Knit",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-third-kit-set-329",
    "code": "JD-JRS-329",
    "title": "Arsenal 26/27 Third Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-329-arsenal-26-27-third-kit-set.jpeg"
    ],
    "description": "Sunburst yellow third shirt paired with matching navy shorts, finished with standalone cannon crests, burgundy collar trim, and tonal diagonal lightning jacquard.",
    "fabric": "165 GSM Climacool Jacquard Knit",
    "fit": "Athletic Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-14-15-dragon-ls-retro-331",
    "code": "JD-RET-331",
    "title": "Real Madrid 14/15 Third LS Retro — Yohji Dragon",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-331-real-madrid-14-15-dragon-ls-retro.jpeg"
    ],
    "description": "Yohji Yamamoto's black-and-white mandarin collar long sleeve showcasing the dual dragon chest graphic and tonal crest.",
    "fabric": "175 GSM Climacool Satin-Sheen Poly",
    "fit": "Tailored Retro Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-16-17-away-retro-332",
    "code": "JD-RET-332",
    "title": "Real Madrid 16/17 Away Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-332-real-madrid-16-17-away-retro.jpeg"
    ],
    "description": "Iconic Cardiff final purple away shirt trimmed with crisp white crew ribbing, sleeve cuffs, and tonal monochrome cresting.",
    "fabric": "170 GSM Climacool Pique Knit",
    "fit": "Standard Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "mexico-1998-home-aztec-retro-333",
    "code": "JD-RET-333",
    "title": "Mexico 1998 Home Retro — Aztec Sun Stone",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-333-mexico-1998-home-aztec-retro.jpeg"
    ],
    "description": "France 98 cult classic engineered with the sublimated Aztec Sun Stone motif, tricolor collar trim, and Aba Sport heritage branding.",
    "fabric": "210 GSM Sublimated Retro Pique",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "england-2006-home-retro-334",
    "code": "JD-RET-334",
    "title": "England 2006 Home Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-334-england-2006-home-retro.jpeg"
    ],
    "description": "2006 Germany tournament home shirt defined by the asymmetrical red St. George's stripe, Umbro piping, and breathable mesh side panels.",
    "fabric": "185 GSM Breathable Mesh-Panel Poly",
    "fit": "Relaxed 00s Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-1986-away-retro-335",
    "code": "JD-RET-335",
    "title": "Argentina 1986 Away Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-335-argentina-1986-away-retro.jpeg"
    ],
    "description": "Aztec stadium icon in royal blue tonal stripes with white V-neck ribbing, Le Coq Sportif crest, and vintage AFA shield.",
    "fabric": "200 GSM Vintage Gloss Tricot",
    "fit": "Boxy 80s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "mercedes-f1-2026-driver-jersey-black-336",
    "code": "JD-JRS-336",
    "title": "Mercedes-AMG Petronas F1 2026 Driver Jersey — Black",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-336-mercedes-f1-2026-driver-jersey-black.jpeg"
    ],
    "description": "Full-sponsor black driver jersey built with a 3D hexagon jacquard weave, Petronas teal V-neck trim, and Climacool paddock detailing.",
    "fabric": "160 GSM Climacool Hexagon Jacquard",
    "fit": "Slim Paddock Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mercedes-f1-2026-team-jersey-white-337",
    "code": "JD-JRS-337",
    "title": "Mercedes-AMG Petronas F1 2026 Team Jersey — White",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-337-mercedes-f1-2026-team-jersey-white.jpeg"
    ],
    "description": "Clean white pit-wall tee featuring tonal geometric hexagon jacquard, black shoulder stripes, and centered Petronas and CrowdStrike lockups.",
    "fabric": "165 GSM Performance Jacquard Poly",
    "fit": "Athletic Paddock Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mercedes-f1-2026-team-jersey-black-338",
    "code": "JD-JRS-338",
    "title": "Mercedes-AMG Petronas F1 2026 Team Jersey — Black",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-338-mercedes-f1-2026-team-jersey-black.jpeg"
    ],
    "description": "Stealth black edition combining tonal hexagon jacquard texture, mint collar accents, and bold centered Petronas team branding.",
    "fabric": "165 GSM Performance Jacquard Poly",
    "fit": "Athletic Paddock Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "cadillac-f1-2026-polo-black-339",
    "code": "JD-JRS-339",
    "title": "Cadillac F1 2026 Team Polo — Black",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-339-cadillac-f1-2026-polo-black.jpeg"
    ],
    "description": "Debut-season black paddock polo stamped with Cadillac Formula 1 Team cresting across the back and Tommy Hilfiger tipped collar trims.",
    "fabric": "210 GSM Stretch Tech Pique",
    "fit": "Regular Paddock Polo Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "cadillac-f1-2026-polo-white-340",
    "code": "JD-JRS-340",
    "title": "Cadillac F1 2026 Team Polo — White",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-340-cadillac-f1-2026-polo-white.jpeg"
    ],
    "description": "Crisp white Tommy Hilfiger paddock polo accented with tricolor sleeve tipping and high-contrast Cadillac F1 back branding.",
    "fabric": "210 GSM Stretch Tech Pique",
    "fit": "Regular Paddock Polo Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mclaren-f1-2026-papaya-camo-tee-341",
    "code": "JD-JRS-341",
    "title": "McLaren F1 2026 Papaya Camo Team Tee",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-341-mclaren-f1-2026-papaya-camo-tee.jpeg"
    ],
    "description": "Bold black-and-papaya geometric camo tee celebrating Bruce McLaren's 1963 legacy alongside full 2026 sponsor lockups.",
    "fabric": "160 GSM Puma DryCELL Interlock",
    "fit": "Athletic Crew Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mclaren-mastercard-f1-2026-polo-342",
    "code": "JD-JRS-342",
    "title": "McLaren Mastercard F1 2026 Team Polo",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-342-mclaren-mastercard-f1-2026-polo.jpeg"
    ],
    "description": "Two-tone papaya and black collared team polo finished with McLaren Mastercard back branding and full sleeve sponsor array.",
    "fabric": "195 GSM Stretch DryCELL Pique",
    "fit": "Regular Paddock Polo Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "Long Sleeve Authentic — ₹1,700",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ferrari-2026-f1-team-tee-343",
    "code": "JD-JRS-343",
    "title": "Scuderia Ferrari 2026 F1 Team Tee",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-343-ferrari-2026-f1-team-tee.jpeg"
    ],
    "description": "Rosso Corsa paddock shirt detailed with crisp white shoulder blocks, Scuderia cresting, and prominent HP back branding.",
    "fabric": "165 GSM Puma DryCELL Poly",
    "fit": "Athletic Paddock Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mclaren-mastercard-f1-2026-1000-gp-edition-tee-344",
    "code": "JD-JRS-344",
    "title": "McLaren Mastercard F1 2026 1000 GP Edition Tee",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-344-mclaren-mastercard-f1-2026-1000-gp-edition-tee.jpeg"
    ],
    "description": "Puma's 2026 McLaren Mastercard Formula 1 Team commemorative tee featuring an angular papaya-and-black 1000 GP geometric graphic across the back.",
    "fabric": "165 GSM Puma DryCell Poly Knit",
    "fit": "Athletic Motorsport Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "scuderia-ferrari-2026-team-zip-polo-345",
    "code": "JD-JRS-345",
    "title": "Scuderia Ferrari 2026 Team Zip Polo",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-345-scuderia-ferrari-2026-team-zip-polo.jpeg",
      "/products/jd-345-scuderia-ferrari-2026-team-zip-polo-2.jpeg"
    ],
    "description": "Official 2026 Puma Scuderia Ferrari paddock polo in Rosso Corsa with crisp white shoulder panels, a concealed quarter-zip placket, and full team sponsor lockups.",
    "fabric": "180 GSM Puma DryCell Pique Knit",
    "fit": "Tailored Paddock Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mercedes-amg-petronas-f1-2026-team-polo-white-346",
    "code": "JD-JRS-346",
    "title": "Mercedes-AMG Petronas F1 2026 Team Polo — White",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-346-mercedes-amg-petronas-f1-2026-team-polo-white.jpeg",
      "/products/jd-346-mercedes-amg-petronas-f1-2026-team-polo-white-2.jpeg"
    ],
    "description": "Clean white Adidas Motorsport polo for the 2026 Mercedes-AMG Petronas F1 garage, finished with black shoulder Three-Stripes and Petronas, Ineos, and CrowdStrike branding.",
    "fabric": "175 GSM Adidas Aeroready Poly Pique",
    "fit": "Regular Motorsport Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "oracle-red-bull-racing-2026-team-polo-347",
    "code": "JD-JRS-347",
    "title": "Oracle Red Bull Racing 2026 Team Polo",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-347-oracle-red-bull-racing-2026-team-polo.jpeg",
      "/products/jd-347-oracle-red-bull-racing-2026-team-polo-2.jpeg"
    ],
    "description": "Castore's 2026 Oracle Red Bull Racing Aertek polo pairing a tonal blue digital-camo front and Ford Racing crest with a deep navy back and Mobil 1 lockup.",
    "fabric": "170 GSM Castore Aertek Performance Knit",
    "fit": "Athletic Paddock Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "scuderia-ferrari-2026-special-edition-gradient-t-348",
    "code": "JD-JRS-348",
    "title": "Scuderia Ferrari 2026 Special Edition Gradient Tee",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-348-scuderia-ferrari-2026-special-edition-gradient-t.jpeg",
      "/products/jd-348-scuderia-ferrari-2026-special-edition-gradient-t-2.jpeg"
    ],
    "description": "Special edition Puma Scuderia Ferrari crew-neck tee in deep violet fading into a radiant red-and-cream sunburst with HP, Shell, IBM, and UniCredit badges.",
    "fabric": "165 GSM Puma DryCell Poly Mesh",
    "fit": "Athletic Motorsport Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "tgr-haas-f1-team-2026-team-tee-349",
    "code": "JD-JRS-349",
    "title": "TGR Haas F1 Team 2026 Team Tee",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-349-tgr-haas-f1-team-2026-team-tee.jpeg",
      "/products/jd-349-tgr-haas-f1-team-2026-team-tee-2.jpeg"
    ],
    "description": "Castore Aertek crew-neck shirt for the 2026 TGR Haas F1 Team in stealth black with red shoulder panels, chevron sleeve cuffs, and Toyota Gazoo Racing back branding.",
    "fabric": "165 GSM Castore Aertek Breathable Knit",
    "fit": "Athletic Motorsport Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "scuderia-ferrari-2026-team-tee-350",
    "code": "JD-JRS-350",
    "title": "Scuderia Ferrari 2026 Team Tee",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-350-scuderia-ferrari-2026-team-tee.jpeg"
    ],
    "description": "Classic Puma Scuderia Ferrari 2026 crew-neck team shirt in Rosso Corsa with a crisp white upper chest bar and full partner sponsor grid.",
    "fabric": "165 GSM Puma DryCell Poly Knit",
    "fit": "Athletic Motorsport Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mclaren-mastercard-f1-2026-team-polo-351",
    "code": "JD-JRS-351",
    "title": "McLaren Mastercard F1 2026 Team Polo",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-351-mclaren-mastercard-f1-2026-team-polo.jpeg"
    ],
    "description": "Signature papaya-and-anthracite Puma polo for McLaren Mastercard Formula 1 Team featuring a black chest yoke, Cisco collar hits, and OKX and Dell Technologies branding.",
    "fabric": "180 GSM Puma DryCell Pique Knit",
    "fit": "Regular Paddock Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mercedes-amg-petronas-f1-2026-team-polo-black-352",
    "code": "JD-JRS-352",
    "title": "Mercedes-AMG Petronas F1 2026 Team Polo — Black",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-352-mercedes-amg-petronas-f1-2026-team-polo-black.jpeg"
    ],
    "description": "Stealth black Adidas Motorsport polo for the 2026 Mercedes-AMG Petronas F1 squad accented with white shoulder Three-Stripes and full sponsor stack.",
    "fabric": "175 GSM Adidas Aeroready Poly Pique",
    "fit": "Regular Motorsport Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "cadillac-f1-team-2026-tommy-hilfiger-polo-353",
    "code": "JD-JRS-353",
    "title": "Cadillac Formula 1 Team 2026 Tommy Hilfiger Polo",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-353-cadillac-f1-team-2026-tommy-hilfiger-polo.jpeg"
    ],
    "description": "Inaugural 2026 Cadillac Formula 1 Team x Tommy Hilfiger Performance polo in crisp white with signature red, black, and white racing-stripe tipping on the collar, cuffs, and flanks.",
    "fabric": "180 GSM Tommy Hilfiger Performance Poly Pique",
    "fit": "Tailored Motorsport Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mercedes-amg-petronas-f1-2026-team-polo-black-354",
    "code": "JD-JRS-354",
    "title": "Mercedes-AMG Petronas F1 2026 Team Polo — Black",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-354-mercedes-amg-petronas-f1-2026-team-polo-black.jpeg"
    ],
    "description": "Official black Adidas teamwear polo featuring crisp white shoulder stripes and stacked Mercedes-AMG Petronas and CrowdStrike paddock branding across the back.",
    "fabric": "175 GSM Aeroready Pique Knit",
    "fit": "Athletic Paddock Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mercedes-amg-petronas-f1-2026-team-jersey-white-355",
    "code": "JD-JRS-355",
    "title": "Mercedes-AMG Petronas F1 2026 Team Jersey — White",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-355-mercedes-amg-petronas-f1-2026-team-jersey-white.jpeg"
    ],
    "description": "Authentic white Climacool F1 team jersey built with an engineered geometric jacquard weave, mint-teal collar trim, and full paddock sponsor lockup.",
    "fabric": "155 GSM Climacool Geometric Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "cadillac-f1-2026-tommy-hilfiger-team-polo-black-356",
    "code": "JD-JRS-356",
    "title": "Cadillac F1 2026 Tommy Hilfiger Team Polo — Black",
    "category": "f1",
    "price": 2200,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-356-cadillac-f1-2026-tommy-hilfiger-team-polo-black.jpeg"
    ],
    "description": "Sleek black Cadillac Formula 1 Team performance polo by Tommy Hilfiger accented with signature red, white, and black tipping along the collar, cuffs, and side seams.",
    "fabric": "180 GSM Performance Interlock Pique",
    "fit": "Tailored Polo Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-cf-2026-away-polo-kit-set-black-357",
    "code": "JD-JRS-357",
    "title": "Inter Miami CF 2026 Away Polo Kit Set — Black",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-357-inter-miami-cf-2026-away-polo-kit-set-black.jpeg"
    ],
    "description": "Stealth black Inter Miami CF Climacool polo jersey and matching shorts set highlighted by tonal three-stripes and pastel pink club crests.",
    "fabric": "165 GSM Climacool Interlock Poly",
    "fit": "Athletic Match Set Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-trefoil-kit-set-blue-358",
    "code": "JD-JRS-358",
    "title": "Manchester United 26/27 Trefoil Kit Set — Blue",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-358-manchester-united-26-27-trefoil-kit-set-blue.jpeg"
    ],
    "description": "Vibrant royal blue Manchester United kit set pairing an Adidas Trefoil V-neck shirt and matching shorts with red shoulder stripes and tonal woven stripes.",
    "fabric": "165 GSM Climacool Textured Jacquard",
    "fit": "Athletic Match Set Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-home-kit-set-359",
    "code": "JD-JRS-359",
    "title": "FC Barcelona 26/27 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-359-fc-barcelona-26-27-home-kit-set.jpeg"
    ],
    "description": "FC Barcelona 26/27 Home kit set in classic Blaugrana stripes with yellow Spotify and Swoosh detailing, Aero-Fit engineering, and navy match shorts.",
    "fabric": "160 GSM Nike Aero-Fit Engineered Mesh",
    "fit": "Athletic Match Set Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-eusebio-special-edition-polo-black-360",
    "code": "JD-JRS-360",
    "title": "Portugal 2026 Eusebio Special Edition Polo — Black",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-360-portugal-2026-eusebio-special-edition-polo-black.jpeg"
    ],
    "description": "Limited-edition black Portugal Ultraweave jersey honoring Eusébio with tonal FPF crest jacquard, tricolour flag collar and cuff trim, and a numbered hem patch.",
    "fabric": "145 GSM Puma Ultraweave Re:Fibre Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-trefoil-polo-kit-set-white-361",
    "code": "JD-JRS-361",
    "title": "Bayern Munich 26/27 Trefoil Polo Kit Set — White",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-361-bayern-munich-26-27-trefoil-polo-kit-set-white.jpeg"
    ],
    "description": "Clean white FC Bayern Munich polo jersey and navy shorts set featuring an Adidas Trefoil crest, red-and-navy shoulder stripes, and Climacool construction.",
    "fabric": "170 GSM Climacool Pique Knit",
    "fit": "Athletic Match Set Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-24-25-away-player-black-362",
    "code": "JD-JRS-362",
    "title": "FC Barcelona 24/25 Away Player — Black",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-362-fc-barcelona-24-25-away-player-black.jpeg"
    ],
    "description": "All-black FC Barcelona 24/25 Away player jersey featuring intricate tonal jacquard patterning, Futura Nike wordmark, and monochrome grey crest accents.",
    "fabric": "155 GSM Dri-Fit ADV Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2006-world-cup-away-retro-17-363",
    "code": "JD-RET-363",
    "title": "Portugal 2006 World Cup Away Retro — #17",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-363-portugal-2006-world-cup-away-retro-17.jpeg"
    ],
    "description": "Throwback 2006 Germany World Cup Portugal away shirt in black Sphere Dry fabric with gold raglan stitch piping and classic #17 chest numbering.",
    "fabric": "195 GSM Vintage Sphere Dry Mesh",
    "fit": "Classic 2000s Relaxed Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-third-player-aqua-364",
    "code": "JD-JRS-364",
    "title": "FC Barcelona 26/27 Third Player — Aqua",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-364-fc-barcelona-26-27-third-player-aqua.jpeg"
    ],
    "description": "Two-tone aqua and mint FC Barcelona player jersey split by a jagged central seam, finished with navy collar trim, red seam piping, and Dri-Fit ADV weave.",
    "fabric": "155 GSM Dri-Fit ADV Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-2006-world-cup-home-retro-11-365",
    "code": "JD-RET-365",
    "title": "Argentina 2006 World Cup Home Retro — #11",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-365-argentina-2006-world-cup-home-retro-11.jpeg"
    ],
    "description": "Iconic 2006 World Cup Argentina Teamgeist home retro shirt featuring sky-blue and white stripes, gold piping, Germany 2006 sleeve patch, and #11 print.",
    "fabric": "200 GSM Climacool Teamgeist Pique",
    "fit": "Classic 2000s Relaxed Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "al-nassr-26-27-home-player-yellow-366",
    "code": "JD-JRS-366",
    "title": "Al-Nassr 26/27 Home Player — Yellow",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-366-al-nassr-26-27-home-player-yellow.jpeg"
    ],
    "description": "Golden yellow Al-Nassr Climacool+ home jersey detailed with a diamond jacquard body, Humain chest sponsor, and ornate navy-and-gold collar and cuff motifs.",
    "fabric": "155 GSM Climacool+ Diamond Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-cf-2026-trefoil-jersey-white-367",
    "code": "JD-JRS-367",
    "title": "Inter Miami CF 2026 Trefoil Jersey — White",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-367-inter-miami-cf-2026-trefoil-jersey-white.jpeg"
    ],
    "description": "Crisp white Inter Miami CF Climacool jersey styled with pink, black, and teal shoulder stripes, a tri-colour Trefoil logo, and bold pink Royal Caribbean cresting.",
    "fabric": "160 GSM Climacool Micro-Perforated Poly",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-kobe-bryant-special-edition-purple--368",
    "code": "JD-JRS-368",
    "title": "FC Barcelona x Kobe Bryant Special Edition — Purple Black",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-368-fc-barcelona-kobe-bryant-special-edition-purple-.jpeg"
    ],
    "description": "Special-edition FC Barcelona x Kobe Bryant jersey blending a black-to-purple halftone dot gradient with gold Mamba Sheath branding, gold piping, and UCL sleeve patch.",
    "fabric": "160 GSM Dri-Fit Performance Knit",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-away-player-369",
    "code": "JD-JRS-369",
    "title": "Real Madrid 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-369-real-madrid-26-27-away-player.jpeg"
    ],
    "description": "Deep forest-green away shirt with a tonal geometric monogram jacquard, crisp white Trefoil branding, and UCL sleeve details.",
    "fabric": "165 GSM Climacool Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "usa-2026-world-cup-home-player-370",
    "code": "JD-JRS-370",
    "title": "USA 2026 World Cup Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-370-usa-2026-world-cup-home-player.jpeg"
    ],
    "description": "Undulating red-and-white star-spangled stripes anchored by navy side panels and a bold V-neck collar for the 2026 home campaign.",
    "fabric": "160 GSM Dri-Fit ADV Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-away-kobe-player-371",
    "code": "JD-JRS-371",
    "title": "FC Barcelona 26/27 Away Kobe Edition Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-371-fc-barcelona-26-27-away-kobe-player.jpeg"
    ],
    "description": "Black-to-purple gradient away edition with metallic gold Kobe Sheath branding, tonal snakeskin texture, and iridescent crest.",
    "fabric": "155 GSM Aero-Fit Performance Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "croatia-2026-world-cup-away-player-372",
    "code": "JD-JRS-372",
    "title": "Croatia 2026 World Cup Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-372-croatia-2026-world-cup-away-player.jpeg"
    ],
    "description": "Two-tone royal and navy checker away kit with a solid central panel, crimson piping, and centered HNS crest.",
    "fabric": "160 GSM Dri-Fit ADV Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-eusebio-special-edition-player-373",
    "code": "JD-JRS-373",
    "title": "Portugal Eusebio Special Edition Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-373-portugal-eusebio-special-edition-player.jpeg"
    ],
    "description": "Stealth black-and-gold tribute to Eusebio featuring tonal FPF shield jacquard and tricolour striped polo trim.",
    "fabric": "145 GSM Puma Ultraweave Ripstop",
    "fit": "Athletic Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "netherlands-2026-world-cup-home-player-374",
    "code": "JD-JRS-374",
    "title": "Netherlands 2026 World Cup Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-374-netherlands-2026-world-cup-home-player.jpeg"
    ],
    "description": "Vibrant Dutch orange home shirt with subtle vertical knit texture, black trim, and a centered KNVB lion crest.",
    "fabric": "160 GSM Dri-Fit ADV Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-world-cup-home-player-375",
    "code": "JD-JRS-375",
    "title": "Portugal 2026 World Cup Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-375-portugal-2026-world-cup-home-player.jpeg"
    ],
    "description": "Crimson home jersey etched with Atlantic wave lines and contrasted by sea-teal V-neck and cuff trim.",
    "fabric": "145 GSM Puma Ultraweave Ripstop",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "germany-2026-world-cup-home-player-376",
    "code": "JD-JRS-376",
    "title": "Germany 2026 World Cup Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-376-germany-2026-world-cup-home-player.jpeg"
    ],
    "description": "Crisp white 2026 home shirt reviving the iconic black, red, and gold chest chevron across breathable jacquard mesh.",
    "fabric": "165 GSM Climacool Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "belgium-2026-world-cup-home-player-377",
    "code": "JD-JRS-377",
    "title": "Belgium 2026 World Cup Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-377-belgium-2026-world-cup-home-player.jpeg"
    ],
    "description": "Fiery Red Devils home shirt patterned with tonal flames and finished with bold yellow 3-stripes and black collar trim.",
    "fabric": "165 GSM Climacool Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "italy-2026-world-cup-home-player-378",
    "code": "JD-JRS-378",
    "title": "Italy 2026 World Cup Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-378-italy-2026-world-cup-home-player.jpeg"
    ],
    "description": "Azzurri blue home kit woven with an all-over tonal laurel leaf motif, antique gold 3-stripes, and a navy V-neck.",
    "fabric": "165 GSM Climacool Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mexico-de-oro-special-edition-player-379",
    "code": "JD-JRS-379",
    "title": "Mexico de Oro Special Edition Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-379-mexico-de-oro-special-edition-player.jpeg"
    ],
    "description": "Black-and-gold Mexico de Oro edition pairing tonal Aztec geometric squares with centered Trefoil and eagle branding.",
    "fabric": "160 GSM Adidas HEAT.RDY Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-2026-world-cup-away-player-380",
    "code": "JD-JRS-380",
    "title": "Argentina 2026 World Cup Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-380-argentina-2026-world-cup-away-player.jpeg"
    ],
    "description": "Obsidian away shirt swept in electric-blue baroque flourishes with a white Trefoil and centered 2022 World Champions badge.",
    "fabric": "165 GSM Climacool Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-2026-world-cup-away-jordan-player-381",
    "code": "JD-JRS-381",
    "title": "Brazil 2026 World Cup Away Jordan Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-381-brazil-2026-world-cup-away-jordan-player.jpeg"
    ],
    "description": "Midnight-navy and royal-blue glitch away jersey uniting the CBF crest with a yellow Jumpman and mint side panels.",
    "fabric": "160 GSM Dri-Fit ADV Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "germany-2026-world-cup-away-player-382",
    "code": "JD-JRS-382",
    "title": "Germany 2026 World Cup Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-382-germany-2026-world-cup-away-player.jpeg"
    ],
    "description": "Deep navy away shirt patterned with tonal chevrons and accented by ice-mint 3-stripes, trim, and a white Trefoil.",
    "fabric": "165 GSM Climacool Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "france-2026-world-cup-home-player-383",
    "code": "JD-JRS-383",
    "title": "France 2026 World Cup Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-383-france-2026-world-cup-home-player.jpeg"
    ],
    "description": "Game Royal blue home kit featuring diagonal graphic stripes, a crisp white polo collar, and copper Statue of Liberty detailing.",
    "fabric": "160 GSM Dri-Fit ADV Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "turkey-24-25-home-player-384",
    "code": "JD-JRS-384",
    "title": "Turkey 24/25 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-384-turkey-24-25-home-player.jpeg"
    ],
    "description": "Euro 2024 player-spec white shirt featuring Turkey's signature crimson chest sash and central flag crest.",
    "fabric": "160 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-24-25-home-player-385",
    "code": "JD-JRS-385",
    "title": "Brazil 24/25 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-385-brazil-24-25-home-player.jpeg"
    ],
    "description": "Copa America 2024 Selecao home shirt crafted in embossed yellow jacquard with coastal teal trim.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-away-player-386",
    "code": "JD-JRS-386",
    "title": "Portugal 2026 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-386-portugal-2026-away-player.jpeg"
    ],
    "description": "Puma's Atlantic-inspired Portugal away shirt with marbled aqua wave graphics and central crest alignment.",
    "fabric": "145 GSM Ultraweave Ripstop",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mexico-2025-de-oro-authentic-387",
    "code": "JD-JRS-387",
    "title": "Mexico 2025 De Oro Authentic",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-387-mexico-2025-de-oro-authentic.jpeg"
    ],
    "description": "Black and gold Mexico Gold Cup authentic edition topped with an Adidas Trefoil and tonal geometric jacquard.",
    "fabric": "160 GSM HEAT.RDY Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-united-04-06-home-retro-388",
    "code": "JD-RET-388",
    "title": "Man United 04/06 Home Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-388-man-united-04-06-home-retro.jpeg"
    ],
    "description": "Mid-2000s Total 90-era Old Trafford home shirt with central crest, white shoulder panels, and Vodafone print.",
    "fabric": "185 GSM Vintage NikeFIT Mesh",
    "fit": "Classic 2000s Relaxed Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-16-17-home-ls-389",
    "code": "JD-RET-389",
    "title": "Real Madrid 16/17 Home Long Sleeve",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-389-real-madrid-16-17-home-ls.jpeg"
    ],
    "description": "La Duodecima-season long-sleeve Real Madrid home shirt with classic polo collar and navy side-stripe paneling.",
    "fabric": "175 GSM Climacool Pique",
    "fit": "Regular Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-17-18-home-ucl-ls-390",
    "code": "JD-RET-390",
    "title": "Real Madrid 17/18 Home UCL Long Sleeve",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-390-real-madrid-17-18-home-ucl-ls.jpeg"
    ],
    "description": "Three-peat era Real Madrid long-sleeve home kit accented in sky blue with full UCL 12-star sleeve badges.",
    "fabric": "170 GSM Climacool Jacquard",
    "fit": "Regular Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-14-15-home-ls-391",
    "code": "JD-RET-391",
    "title": "Real Madrid 14/15 Home Long Sleeve",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-391-real-madrid-14-15-home-ls.jpeg"
    ],
    "description": "Buttoned mandarin-collar Real Madrid long-sleeve home classic finished with black shoulder stripes and pink side piping.",
    "fabric": "175 GSM Climacool Knit",
    "fit": "Regular Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-16-17-away-cardiff-ls-392",
    "code": "JD-RET-392",
    "title": "Real Madrid 16/17 Away Cardiff Final LS",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-392-real-madrid-16-17-away-cardiff-ls.jpeg"
    ],
    "description": "Iconic purple Cardiff 2017 UCL Final long-sleeve player issue featuring matchday chest lettering and trophy patches.",
    "fabric": "145 GSM Adizero Lightweight Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-13-14-home-ls-393",
    "code": "JD-RET-393",
    "title": "Real Madrid 13/14 Home Long Sleeve",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-393-real-madrid-13-14-home-ls.jpeg"
    ],
    "description": "La Decima-season long-sleeve Real Madrid home shirt trimmed with signature orange collar and side-seam piping.",
    "fabric": "175 GSM Climacool Polyester",
    "fit": "Regular Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-14-15-away-pink-ls-394",
    "code": "JD-RET-394",
    "title": "Real Madrid 14/15 Away Pink Long Sleeve",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-394-real-madrid-14-15-away-pink-ls.jpeg"
    ],
    "description": "Cult-favorite vivid pink Real Madrid away long-sleeve with henley collar, tonal crest, and crisp white three-stripes.",
    "fabric": "175 GSM Climacool Knit",
    "fit": "Regular Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-12-13-home-ls-395",
    "code": "JD-RET-395",
    "title": "Real Madrid 12/13 Home Long Sleeve",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-395-real-madrid-12-13-home-ls.jpeg"
    ],
    "description": "Jose Mourinho-era long-sleeve home kit defined by tonal vertical pinstripes, navy-teal V-neck trim, and Bwin print.",
    "fabric": "180 GSM Climacool Pinstripe",
    "fit": "Regular Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-17-18-away-ls-396",
    "code": "JD-RET-396",
    "title": "Real Madrid 17/18 Away Long Sleeve",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-396-real-madrid-17-18-away-ls.jpeg"
    ],
    "description": "Stealth black 17/18 away long-sleeve highlighted by electric turquoise cuffs, crest, and side three-stripes.",
    "fabric": "170 GSM Climacool Knit",
    "fit": "Regular Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-16-17-gk-black-ls-397",
    "code": "JD-RET-397",
    "title": "Real Madrid 16/17 GK Black Long Sleeve",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-397-real-madrid-16-17-gk-black-ls.jpeg"
    ],
    "description": "Keylor Navas-era black long-sleeve goalkeeper shirt with slate sleeve stripes and UCL 11-trophy sleeve patches.",
    "fabric": "175 GSM Climacool Mesh",
    "fit": "Regular Goalkeeper Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-united-09-10-home-retro-398",
    "code": "JD-RET-398",
    "title": "Man United 09/10 Home Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-398-man-united-09-10-home-retro.jpeg"
    ],
    "description": "Rooney-era 09/10 Manchester United home shirt featuring the signature black chest chevron and classic AIG box print.",
    "fabric": "180 GSM NikeFIT Pique",
    "fit": "Classic 2000s Relaxed Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2004-euro-home-retro-ronaldo-17-399",
    "code": "JD-RET-399",
    "title": "Portugal 2004 Euro Home Retro — Ronaldo #17",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-399-portugal-2004-euro-home-retro-ronaldo-17.jpeg"
    ],
    "description": "Iconic Nike Total 90 Portugal Euro 2004 home shirt featuring tonal cross jacquard, green collar trim, and Ronaldo's #17 crest circle.",
    "fabric": "170 GSM Nike Sphere Dry Mesh",
    "fit": "Relaxed Early-2000s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-08-09-third-ls-retro-400",
    "code": "JD-RET-400",
    "title": "Manchester United 08/09 Third LS Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-400-manchester-united-08-09-third-ls-retro.jpeg"
    ],
    "description": "Royal blue 40th-anniversary 1968 tribute long-sleeve with AIG front sponsor and UCL starball sleeve badge.",
    "fabric": "175 GSM Nike Dri-Fit Interlock",
    "fit": "Classic 2000s Long-Sleeve Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-14-15-away-pink-retro-401",
    "code": "JD-RET-401",
    "title": "Real Madrid 14/15 Away Pink Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-401-real-madrid-14-15-away-pink-retro.jpeg"
    ],
    "description": "Bold magenta Real Madrid 2014/15 away shirt with henley collar, tonal diagonal stripes, and crisp white three-stripe trim.",
    "fabric": "160 GSM Adidas Climacool Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-1998-away-retro-stussy-edition-402",
    "code": "JD-RET-402",
    "title": "Japan 1998 Away Retro — Stussy Edition",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-402-japan-1998-away-retro-stussy-edition.jpeg"
    ],
    "description": "Classic Asics 1998 World Cup flame-sleeve Japan away polo reworked with bold black Stussy chest script.",
    "fabric": "210 GSM Glossy Vintage Poly Pique",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-06-07-home-ls-retro-403",
    "code": "JD-RET-403",
    "title": "Real Madrid 06/07 Home LS Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-403-real-madrid-06-07-home-ls-retro.jpeg"
    ],
    "description": "Teamgeist-era Real Madrid 2006/07 long-sleeve home shirt with BenQ Siemens sponsor and FIFA Best Club crest.",
    "fabric": "180 GSM Adidas Formotion Mesh",
    "fit": "Classic 2000s Long-Sleeve Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-euro-2016-final-ls-retro-7-404",
    "code": "JD-RET-404",
    "title": "Portugal Euro 2016 Final LS Retro — #7",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-404-portugal-euro-2016-final-ls-retro-7.jpeg"
    ],
    "description": "Paris 2016 championship final match-detail Portugal long-sleeve in crimson and maroon with Ronaldo's #7 front print.",
    "fabric": "165 GSM Nike Dri-Fit Knit",
    "fit": "Athletic Long-Sleeve Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "sporting-cp-02-03-home-retro-405",
    "code": "JD-RET-405",
    "title": "Sporting CP 02/03 Home Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-405-sporting-cp-02-03-home-retro.jpeg"
    ],
    "description": "Reebok green-and-white hooped Sporting Portugal home shirt from Cristiano Ronaldo's breakthrough 2002/03 campaign.",
    "fabric": "195 GSM Vintage Poly Interlock",
    "fit": "Relaxed Early-2000s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-14-15-third-yohji-dragon-ls-retro-406",
    "code": "JD-RET-406",
    "title": "Real Madrid 14/15 Third Yohji Dragon LS Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-406-real-madrid-14-15-third-yohji-dragon-ls-retro.jpeg"
    ],
    "description": "Yohji Yamamoto-designed Real Madrid 2014/15 long-sleeve third shirt featuring the tonal dragon motif and white mandarin collar.",
    "fabric": "165 GSM Adidas Climacool Poly",
    "fit": "Tailored Long-Sleeve Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-euro-2012-away-ls-retro-7-407",
    "code": "JD-RET-407",
    "title": "Portugal Euro 2012 Away LS Retro — #7",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-407-portugal-euro-2012-away-ls-retro-7.jpeg"
    ],
    "description": "White Euro 2012 semi-final match-detail Portugal away long-sleeve featuring the green-and-red cross and #7 front print.",
    "fabric": "170 GSM Nike Dri-Fit Poly",
    "fit": "Athletic Long-Sleeve Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-06-07-home-retro-408",
    "code": "JD-RET-408",
    "title": "Manchester United 06/07 Home Retro",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-408-manchester-united-06-07-home-retro.jpeg"
    ],
    "description": "Title-winning 2006/07 Manchester United home shirt with gold piping, white V-neck trim, and shield-backed crest.",
    "fabric": "175 GSM Nike Sphere Dry Poly",
    "fit": "Relaxed 2000s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-dragon-concept-special-kit-set-409",
    "code": "JD-JRS-409",
    "title": "Real Madrid Dragon Concept Special Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-409-real-madrid-dragon-concept-special-kit-set.jpeg"
    ],
    "description": "Special-edition white and pink Real Madrid polo jersey and black shorts set anchored by an ice-blue dragon graphic.",
    "fabric": "160 GSM Breathable Micro-Mesh",
    "fit": "Regular Streetwear Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-25-26-away-kit-set-410",
    "code": "JD-JRS-410",
    "title": "Chelsea 25/26 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-410-chelsea-25-26-away-kit-set.jpeg"
    ],
    "description": "1974-inspired cream Chelsea 2025/26 away shirt and shorts set accented with central military-green and red pinstripes.",
    "fabric": "155 GSM Nike Dri-Fit Jacquard",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-anime-vegeta-concept-kit-set-411",
    "code": "JD-JRS-411",
    "title": "Japan Anime Vegeta Concept Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-411-japan-anime-vegeta-concept-kit-set.jpeg"
    ],
    "description": "All-over black-and-white manga panel Japan concept jersey and shorts set featuring full-color Super Saiyan Vegeta artwork.",
    "fabric": "160 GSM Sublimated Aero-Mesh",
    "fit": "Regular Streetwear Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-home-kit-set-412",
    "code": "JD-JRS-412",
    "title": "Manchester City 26/27 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-412-manchester-city-26-27-home-kit-set.jpeg"
    ],
    "description": "Sky-to-icy-blue gradient Manchester City 2026/27 Puma home jersey and white shorts set with crisp white crew trim.",
    "fabric": "150 GSM Puma DryCELL Ultraweave",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-home-kit-set-413",
    "code": "JD-JRS-413",
    "title": "Real Madrid 26/27 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-413-real-madrid-26-27-home-kit-set.jpeg"
    ],
    "description": "Real Madrid 2026/27 home jersey and shorts set pairing classic white with dark emerald jacquard trim and bold pink three-stripes.",
    "fabric": "155 GSM Adidas Climacool Jacquard",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-away-kobe-mamba-414",
    "code": "JD-JRS-414",
    "title": "FC Barcelona 25/26 Away — Kobe Mamba",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-414-fc-barcelona-25-26-away-kobe-mamba.jpeg"
    ],
    "description": "Team Gold FC Barcelona 25/26 away kit set featuring the Kobe Bryant sheath logo, cobalt-and-black collar trim, and matching shorts.",
    "fabric": "165 GSM Dri-Fit Engineered Knit",
    "fit": "Player Slim Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "italy-2026-home-azzurri-laurel-415",
    "code": "JD-JRS-415",
    "title": "Italy 2026 Home — Azzurri Laurel",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-415-italy-2026-home-azzurri-laurel.jpeg"
    ],
    "description": "2026 Azzurri home kit set in royal blue with tonal laurel-leaf graphics, gold 3-stripes, and crisp white matchday shorts.",
    "fabric": "160 GSM Climacool Jacquard",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-away-aurora-ivy-trefoil-416",
    "code": "JD-JRS-416",
    "title": "Real Madrid 26/27 Away — Aurora Ivy Trefoil",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-416-real-madrid-26-27-away-aurora-ivy-trefoil.jpeg"
    ],
    "description": "Deep ivy-green Real Madrid 26/27 away kit set pairing a tonal geometric jacquard weave with the heritage Adidas Trefoil and notched V-neck.",
    "fabric": "165 GSM Aeroready Jacquard",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-26-27-home-geometric-red-417",
    "code": "JD-JRS-417",
    "title": "Liverpool 26/27 Home — Geometric Red",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-417-liverpool-26-27-home-geometric-red.jpeg"
    ],
    "description": "Liverpool 26/27 home kit set in deep red with early-90s-inspired white shatter graphics, white 3-stripes, and matching shorts.",
    "fabric": "160 GSM Aeroready Interlock",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-25-26-third-highbury-polo-418",
    "code": "JD-JRS-418",
    "title": "Arsenal 25/26 Third — Highbury Polo",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-418-arsenal-25-26-third-highbury-polo.jpeg"
    ],
    "description": "Crisp white Arsenal 25/26 third kit set detailed with a maroon-and-gold striped polo collar, standalone cannon crest, and Adidas Trefoil.",
    "fabric": "170 GSM Aeroready Jacquard",
    "fit": "Tailored Terrace Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-26-27-home-heritage-lion-polo-419",
    "code": "JD-JRS-419",
    "title": "Chelsea 26/27 Home — Heritage Lion Polo",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-419-chelsea-26-27-home-heritage-lion-polo.jpeg"
    ],
    "description": "Royal blue Chelsea 26/27 home kit set featuring a polo collar, vibrant yellow piping, retro rampant lion crest, and embossed tonal badge.",
    "fabric": "165 GSM Dri-Fit Jacquard",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-away-kobe-shadow-420",
    "code": "JD-JRS-420",
    "title": "FC Barcelona 26/27 Away — Kobe Shadow",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-420-fc-barcelona-26-27-away-kobe-shadow.jpeg"
    ],
    "description": "Black-and-purple FC Barcelona 26/27 Kobe away kit set with subtle snakeskin texture, Kobe sheath branding, and matching trim shorts.",
    "fabric": "165 GSM Dri-Fit Engineered Knit",
    "fit": "Player Slim Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-25-26-away-midnight-volt-421",
    "code": "JD-JRS-421",
    "title": "Real Madrid 25/26 Away — Midnight Volt",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-421-real-madrid-25-26-away-midnight-volt.jpeg"
    ],
    "description": "Dark navy Real Madrid 25/26 away kit set accented with micro-pinstripes, sharp volt piping, and matching striped match shorts.",
    "fabric": "160 GSM Aeroready Mesh",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "juventus-26-27-home-gold-heritage-polo-422",
    "code": "JD-JRS-422",
    "title": "Juventus 26/27 Home — Gold Heritage Polo",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-422-juventus-26-27-home-gold-heritage-polo.jpeg"
    ],
    "description": "Classic Bianconeri striped Juventus 26/27 home kit set elevated with a white polo collar, gold-trimmed Jeep sponsor, and white shorts.",
    "fabric": "170 GSM Aeroready Jacquard",
    "fit": "Tailored Terrace Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-away-bruised-navy-trefoil-423",
    "code": "JD-JRS-423",
    "title": "Arsenal 26/27 Away — Bruised Navy Trefoil",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-423-arsenal-26-27-away-bruised-navy-trefoil.jpeg"
    ],
    "description": "Arsenal 26/27 away kit set reimagining the 90s geometric chevron graphic in deep navy, yellow, and red with the Adidas Trefoil.",
    "fabric": "165 GSM Aeroready Jacquard",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-26-27-away-heritage-shield-trefoil-424",
    "code": "JD-JRS-424",
    "title": "Liverpool 26/27 Away — Heritage Shield Trefoil",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-424-liverpool-26-27-away-heritage-shield-trefoil.jpeg"
    ],
    "description": "White Liverpool 26/27 away kit set nodding to the mid-80s with a retro shield crest, crimson Adidas Trefoil, and striped V-neck.",
    "fabric": "160 GSM Climacool Jacquard",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-26-27-home-milano-zig-zag-425",
    "code": "JD-JRS-425",
    "title": "Inter Milan 26/27 Home — Milano Zig-Zag",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-425-inter-milan-26-27-home-milano-zig-zag.jpeg"
    ],
    "description": "Inter Milan 26/27 home kit set blending scissor-cut jagged blue stripes, a black polo collar, and bright yellow crest and Betsson branding.",
    "fabric": "165 GSM Dri-Fit Engineered Knit",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-home-emirates-xx-426",
    "code": "JD-JRS-426",
    "title": "Arsenal 26/27 Home — Emirates XX",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-426-arsenal-26-27-home-emirates-xx.jpeg"
    ],
    "description": "Arsenal 26/27 home kit set celebrating 20 years at the Emirates with architectural checkered collar trim, red body, and white shorts.",
    "fabric": "160 GSM Climacool Interlock",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-home-atlantic-wave-427",
    "code": "JD-JRS-427",
    "title": "Portugal 2026 Home — Atlantic Wave",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-427-portugal-2026-home-atlantic-wave.jpeg"
    ],
    "description": "Portugal 2026 home kit set in Club Red featuring satin ocean-wave stripes, teal collar trim, and matching FPF crest shorts.",
    "fabric": "155 GSM dryCELL Ultraweave",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-22-23-away-black-gold-cannon-428",
    "code": "JD-JRS-428",
    "title": "Arsenal 22/23 Away — Black & Gold Cannon",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-428-arsenal-22-23-away-black-gold-cannon.jpeg"
    ],
    "description": "Stealth black Arsenal 22/23 away kit set patterned with tonal AFC geometric lettering and finished with metallic gold cannon and Emirates prints.",
    "fabric": "160 GSM Aeroready Interlock",
    "fit": "Athletic Standard Fit (Shirt + Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-25-26-black-yellow-kit-429",
    "code": "JD-JRS-429",
    "title": "Chelsea Black & Yellow Match Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-429-chelsea-25-26-black-yellow-kit.jpeg"
    ],
    "description": "Stealth black Chelsea match kit lit up with electric yellow lion crest, curved side piping, and chevron-trimmed collar and cuffs.",
    "fabric": "160 GSM Dri-Fit Mesh Polyester",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-25-26-charcoal-polo-kit-430",
    "code": "JD-JRS-430",
    "title": "Inter Miami Charcoal Polo Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-430-inter-miami-25-26-charcoal-polo-kit.jpeg"
    ],
    "description": "Charcoal Inter Miami polo kit finished with tonal shoulder three-stripes and pastel pink crest and Royal Caribbean detailing.",
    "fabric": "170 GSM Climacool Pique Polyester",
    "fit": "Relaxed Pitch-to-Street Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-united-26-27-home-kit-431",
    "code": "JD-JRS-431",
    "title": "Man United 26/27 Home Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-431-man-united-26-27-home-kit.jpeg"
    ],
    "description": "Classic crimson Manchester United home kit anchored by a striped fold-over polo collar and paired with black three-stripe shorts.",
    "fabric": "165 GSM Climacool Engineered Jacquard",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-trefoil-away-kit-432",
    "code": "JD-JRS-432",
    "title": "Bayern Munich Trefoil Away Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-432-bayern-munich-trefoil-away-kit.jpeg"
    ],
    "description": "Crisp white Bayern Munich Trefoil kit accented by navy and crimson shoulder stripes, polo V-neck, and matching navy shorts.",
    "fabric": "170 GSM Climacool Interlock Knit",
    "fit": "Heritage Athletic Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-25-26-home-kit-433",
    "code": "JD-JRS-433",
    "title": "AC Milan 25/26 Home Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-433-ac-milan-25-26-home-kit.jpeg"
    ],
    "description": "Bold Rossoneri vertical stripes with red-and-black ringer collar, gold-star crest, and matching black shorts.",
    "fabric": "160 GSM DryCELL Jacquard Mesh",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "psg-hechter-home-kit-434",
    "code": "JD-JRS-434",
    "title": "PSG Classic Hechter Home Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-434-psg-hechter-home-kit.jpeg"
    ],
    "description": "Royal blue PSG Hechter kit featuring a centered red-and-white vertical band, central crest, and sharp red side piping.",
    "fabric": "160 GSM Dri-Fit Engineered Knit",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "psg-25-26-away-gradient-kit-435",
    "code": "JD-JRS-435",
    "title": "PSG 25/26 Away Gradient Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-435-psg-25-26-away-gradient-kit.jpeg"
    ],
    "description": "Clean white PSG away kit sliced by a red-to-blue pinstripe gradient band and framed with navy collar and cuff trim.",
    "fabric": "160 GSM Dri-Fit Performance Poly",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-home-kit-436",
    "code": "JD-JRS-436",
    "title": "FC Barcelona 25/26 Home Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-436-fc-barcelona-25-26-home-kit.jpeg"
    ],
    "description": "Blaugrana vertical stripes infused with diagonal tonal fades and finished with high-contrast yellow Swoosh and Spotify branding.",
    "fabric": "165 GSM Dri-Fit ADV Jacquard",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-worker-bee-edition-kit-437",
    "code": "JD-JRS-437",
    "title": "Man City Worker Bee Edition Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-437-man-city-worker-bee-edition-kit.jpeg"
    ],
    "description": "Anthracite Manchester City edition stamped with a tonal worker-bee motif and charged with bright yellow trim and crest.",
    "fabric": "160 GSM DryCELL Jacquard Polyester",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-emerald-trefoil-kit-438",
    "code": "JD-JRS-438",
    "title": "Arsenal Emerald Trefoil Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-438-arsenal-emerald-trefoil-kit.jpeg"
    ],
    "description": "Emerald tonal-leaf Arsenal Trefoil kit paired with crisp white raglan sleeves, single-button collar, and white cannon shorts.",
    "fabric": "170 GSM Climacool Woven Jacquard",
    "fit": "Heritage Athletic Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-pinstripe-away-kit-439",
    "code": "JD-JRS-439",
    "title": "Inter Milan Pinstripe Away Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-439-inter-milan-pinstripe-away-kit.jpeg"
    ],
    "description": "Sharp white Inter Milan away kit detailed with fine royal blue pinstripes, two-star crest, and matching pinstriped shorts.",
    "fabric": "160 GSM Dri-Fit Micro-Mesh",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-yellow-blue-away-kit-440",
    "code": "JD-JRS-440",
    "title": "Arsenal Yellow & Blue Away Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-440-arsenal-yellow-blue-away-kit.jpeg"
    ],
    "description": "Vibrant yellow Arsenal away kit patterned with tonal diagonal chevrons, navy-and-red ringer trim, and royal blue shorts.",
    "fabric": "165 GSM Climacool Performance Knit",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "borussia-dortmund-25-26-blackout-kit-441",
    "code": "JD-JRS-441",
    "title": "Borussia Dortmund 25/26 Blackout Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-441-borussia-dortmund-25-26-blackout-kit.jpeg"
    ],
    "description": "Blackout Borussia Dortmund kit cut with tonal geometric shards, white collar trim, yellow crest, and classic Vodafone front hit.",
    "fabric": "160 GSM DryCELL RE:FIBRE Polyester",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-united-25-26-third-kit-442",
    "code": "JD-JRS-442",
    "title": "Man United 25/26 Third Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-442-man-united-25-26-third-kit.jpeg"
    ],
    "description": "Throwback-inspired Man United 25/26 third kit in black tonal devil stripes with bold yellow and blue Trefoil detailing.",
    "fabric": "165 GSM Jacquard Performance Poly",
    "fit": "Athletic Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-blm-special-edition-kit-443",
    "code": "JD-JRS-443",
    "title": "Real Madrid BLM Special Edition Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-443-real-madrid-blm-special-edition-kit.jpeg"
    ],
    "description": "Statement Real Madrid Trefoil polo kit covered in monochrome protest collage art and centered raised-fist graphic.",
    "fabric": "170 GSM Sublimated Interlock Poly",
    "fit": "Relaxed Streetwear Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-great-wave-concept-kit-set-444",
    "code": "JD-JRS-444",
    "title": "Japan Great Wave Concept Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-444-japan-great-wave-concept-kit-set.jpeg"
    ],
    "description": "All-over blue Great Wave graphic kit with Yatagarasu crest, red shoulder stripes, and matching black shorts.",
    "fabric": "155 GSM Sublimated Interlock Poly",
    "fit": "Standard Matchday Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-25-26-away-kit-set-445",
    "code": "JD-JRS-445",
    "title": "Arsenal 25/26 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-445-arsenal-25-26-away-kit-set.jpeg"
    ],
    "description": "Navy and royal blue lightning-bolt away jersey paired with crimson-striped matching shorts.",
    "fabric": "160 GSM Aeroready Jacquard Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-home-kit-set-446",
    "code": "JD-JRS-446",
    "title": "Bayern Munich 26/27 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-446-bayern-munich-26-27-home-kit-set.jpeg"
    ],
    "description": "Classic Bavarian crimson tonal-stripe home shirt finished with crisp white-and-gold trim and matching shorts.",
    "fabric": "160 GSM Climacool Pique Knit",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-home-kit-set-447",
    "code": "JD-JRS-447",
    "title": "FC Barcelona 25/26 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-447-fc-barcelona-25-26-home-kit-set.jpeg"
    ],
    "description": "Blaugrana vertical stripes with halftone gradient transitions, yellow Swoosh and Spotify emblem, and matching shorts.",
    "fabric": "165 GSM Dri-Fit Engineered Mesh",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-2026-away-kit-set-448",
    "code": "JD-JRS-448",
    "title": "Spain 2026 Away Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-448-spain-2026-away-kit-set.jpeg"
    ],
    "description": "Clean white Trefoil away shirt accented with maroon-and-gold collar trim, paired with burgundy three-stripe shorts.",
    "fabric": "160 GSM Climacool Jacquard Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ajax-25-26-third-kit-set-449",
    "code": "JD-JRS-449",
    "title": "Ajax 25/26 Third Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-449-ajax-25-26-third-kit-set.jpeg"
    ],
    "description": "Stealth black and vibrant yellow Trefoil kit featuring tonal Amsterdam map graphics, retro crest, and matching shorts.",
    "fabric": "160 GSM Aeroready Textured Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-black-gold-special-kit-set-450",
    "code": "JD-JRS-450",
    "title": "Portugal 2026 Black & Gold Special Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-450-portugal-2026-black-gold-special-kit-set.jpeg"
    ],
    "description": "Black jacquard polo jersey embossed with tonal FPF shields, gold accents, flag-trimmed cuffs, and matching shorts.",
    "fabric": "170 GSM DryCELL Embossed Jacquard",
    "fit": "Relaxed Polo Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-home-player-451",
    "code": "JD-JRS-451",
    "title": "FC Barcelona 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-451-fc-barcelona-26-27-home-player.jpeg"
    ],
    "description": "Multi-tonal blaugrana vertical stripes in Aero-Fit knit with dark navy V-neck collar and gold sponsor hits.",
    "fabric": "150 GSM Aero-Fit Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-25-26-home-kit-set-452",
    "code": "JD-JRS-452",
    "title": "Manchester United 25/26 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-452-manchester-united-25-26-home-kit-set.jpeg"
    ],
    "description": "Iconic Old Trafford red home shirt with textured sleeve graphics, Snapdragon sponsor, and black three-stripe shorts.",
    "fabric": "160 GSM Aeroready Interlock Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-crimson-brushstroke-kit-set-453",
    "code": "JD-JRS-453",
    "title": "FC Barcelona Crimson Brushstroke Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-453-fc-barcelona-crimson-brushstroke-kit-set.jpeg"
    ],
    "description": "Bold crimson-and-navy brushstroke graphic shirt with centered crest, yellow Barca script, and navy shorts.",
    "fabric": "155 GSM Sublimated Mesh Poly",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-messi-sunburst-special-edition-454",
    "code": "JD-JRS-454",
    "title": "Argentina Messi Sunburst Special Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-454-argentina-messi-sunburst-special-edition.jpeg",
      "/products/jd-454-argentina-messi-sunburst-special-edition-2.jpeg"
    ],
    "description": "Sky blue Argentina special edition featuring a central white sunburst stripe, gold Messi insignia, and black-gold trim.",
    "fabric": "155 GSM Aeroready Perforated Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-originals-retro-track-jacket-455",
    "code": "JD-JKT-455",
    "title": "Spain Originals Retro Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-455-spain-originals-retro-track-jacket.jpeg"
    ],
    "description": "Heritage adidas Originals full-zip track tops in cream and maroon with contrast fold-over collars and 1909 RFEF crests.",
    "fabric": "280 GSM Cotton-Poly Tricot Fleece",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-originals-track-jacket-white-black-456",
    "code": "JD-JKT-456",
    "title": "Real Madrid Originals Track Jacket — White & Black",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-456-real-madrid-originals-track-jacket-white-black.jpeg",
      "/products/jd-456-real-madrid-originals-track-jacket-white-black-2.jpeg"
    ],
    "description": "Crisp white Real Madrid Originals zip-up track jacket with black raglan three-stripe sleeves and embroidered Trefoil.",
    "fabric": "290 GSM Heavyweight Pique Tricot",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-originals-1902-track-jacket-white-457",
    "code": "JD-JKT-457",
    "title": "Real Madrid Originals 1902 Track Jacket — White",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-457-real-madrid-originals-1902-track-jacket-white.jpeg",
      "/products/jd-457-real-madrid-originals-1902-track-jacket-white-2.jpeg",
      "/products/jd-457-real-madrid-originals-1902-track-jacket-white-3.jpeg"
    ],
    "description": "Crisp white Adidas Originals track top with contrast black raglan sleeves, tonal 3-stripes, and bold Real Madrid 1902 back print.",
    "fabric": "300 GSM Cotton-Poly Pique Fleece",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "spain-originals-1909-track-jacket-burgundy-cream-458",
    "code": "JD-JKT-458",
    "title": "Spain Originals 1909 Track Jacket — Burgundy & Cream",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-458-spain-originals-1909-track-jacket-burgundy-cream.jpeg",
      "/products/jd-458-spain-originals-1909-track-jacket-burgundy-cream-2.jpeg",
      "/products/jd-458-spain-originals-1909-track-jacket-burgundy-cream-3.jpeg"
    ],
    "description": "Heritage Adidas Originals zip-up featuring a fold-over polo collar, two-star RFEF 1909 crest, and classic 3-stripe sleeve taping.",
    "fabric": "280 GSM Tricot Doubleknit",
    "fit": "Regular Retro Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "mexico-originals-heritage-track-jacket-off-white-459",
    "code": "JD-JKT-459",
    "title": "Mexico Originals Heritage Track Jacket — Off-White",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-459-mexico-originals-heritage-track-jacket-off-white.jpeg",
      "/products/jd-459-mexico-originals-heritage-track-jacket-off-white-2.jpeg",
      "/products/jd-459-mexico-originals-heritage-track-jacket-off-white-3.jpeg",
      "/products/jd-459-mexico-originals-heritage-track-jacket-off-white-4.jpeg",
      "/products/jd-459-mexico-originals-heritage-track-jacket-off-white-5.jpeg",
      "/products/jd-459-mexico-originals-heritage-track-jacket-off-white-6.jpeg",
      "/products/jd-459-mexico-originals-heritage-track-jacket-off-white-7.jpeg"
    ],
    "description": "Clean off-white Adidas Originals track jacket finished with a dark green and red collar, sleeve taping, and classic embroidered Mexico crest.",
    "fabric": "300 GSM Brushed Cotton-Poly Fleece",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "manchester-united-2008-moscow-final-hoodie-black-460",
    "code": "JD-JKT-460",
    "title": "Manchester United 2008 Moscow Final Hoodie — Black",
    "category": "hoodies",
    "price": 2550,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-460-manchester-united-2008-moscow-final-hoodie-black.jpeg"
    ],
    "description": "Heavyweight black pullover hoodie commemorating the 2008 Champions League Final in Moscow with gold matchday embroidery and classic AIG chest print.",
    "fabric": "380 GSM Heavyweight Loopback Cotton",
    "fit": "Boxy Streetwear Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "HOODIES"
  },
  {
    "id": "portugal-2025-puma-heritage-track-jacket-crimson-461",
    "code": "JD-JKT-461",
    "title": "Portugal 2025 Puma Heritage Track Jacket — Crimson",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-461-portugal-2025-puma-heritage-track-jacket-crimson.jpeg"
    ],
    "description": "Deep crimson Puma full-zip track top accented with forest teal collar and cuffs alongside the woven FPF crest.",
    "fabric": "290 GSM French Terry Cotton-Blend",
    "fit": "Regular Athletic Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "portugal-2025-puma-anthem-track-jacket-462",
    "code": "JD-JKT-462",
    "title": "Portugal 2025 Puma Anthem Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-462-portugal-2025-puma-anthem-track-jacket.jpeg",
      "/products/jd-462-portugal-2025-puma-anthem-track-jacket-2.jpeg"
    ],
    "description": "Deep burgundy Puma anthem track jacket finished with a contrast teal stand collar, matching ribbed cuffs, and embroidered FPF Portugal crest.",
    "fabric": "300 GSM Cotton-Poly Tricot",
    "fit": "Regular Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "manchester-united-2008-ucl-moscow-final-hoodie-463",
    "code": "JD-JKT-463",
    "title": "Manchester United 2008 UCL Moscow Final Hoodie",
    "category": "hoodies",
    "price": 2550,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-463-manchester-united-2008-ucl-moscow-final-hoodie.jpeg"
    ],
    "description": "Red heavyweight fleece hoodie paying tribute to Manchester United's 2008 Champions League triumph with Luzhniki Moscow matchday text and iconic AIG chest box.",
    "fabric": "380 GSM Heavyweight Brushed Fleece",
    "fit": "Relaxed Streetwear Hoodie Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "HOODIES"
  },
  {
    "id": "spain-originals-track-jacket-pedri-20-464",
    "code": "JD-JKT-464",
    "title": "Spain Originals Track Jacket — Pedri #20",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-464-spain-originals-track-jacket-pedri-20.jpeg",
      "/products/jd-464-spain-originals-track-jacket-pedri-20-2.jpeg",
      "/products/jd-464-spain-originals-track-jacket-pedri-20-3.jpeg",
      "/products/jd-464-spain-originals-track-jacket-pedri-20-4.jpeg"
    ],
    "description": "Cream Adidas Originals collared track top with maroon twin sleeve stripes, embroidered 1909 RFEF crest, front chest 20, and Pedri #20 back print.",
    "fabric": "310 GSM Interlock Cotton-Poly",
    "fit": "Relaxed Retro Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-ucl-7-track-jacket-black-466",
    "code": "JD-JKT-466",
    "title": "Real Madrid UCL #7 Track Jacket — Black",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-466-real-madrid-ucl-7-track-jacket-black.jpeg",
      "/products/jd-466-real-madrid-ucl-7-track-jacket-black-2.jpeg",
      "/products/jd-466-real-madrid-ucl-7-track-jacket-black-3.jpeg",
      "/products/jd-466-real-madrid-ucl-7-track-jacket-black-4.jpeg"
    ],
    "description": "Jet-black stand-collar track jacket featuring crisp white sleeve stripes, monochrome Real Madrid crest, and embroidered UEFA Champions League #7 chest insignia.",
    "fabric": "300 GSM Cotton-Poly Track Knit",
    "fit": "Regular Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "spain-originals-track-jacket-lamine-yamal-19-467",
    "code": "JD-JKT-467",
    "title": "Spain Originals Track Jacket — Lamine Yamal #19",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-467-spain-originals-track-jacket-lamine-yamal-19.jpeg"
    ],
    "description": "Cream Adidas Originals track jacket with maroon collar and sleeve piping, finished on the back with bold maroon Lamine Yamal #19 lettering.",
    "fabric": "310 GSM Interlock Cotton-Poly",
    "fit": "Relaxed Retro Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "spain-originals-terrace-track-jacket-cream-468",
    "code": "JD-JKT-468",
    "title": "Spain Originals Terrace Track Jacket — Cream",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-468-spain-originals-terrace-track-jacket-cream.jpeg",
      "/products/jd-468-spain-originals-terrace-track-jacket-cream-2.jpeg"
    ],
    "description": "Cream Adidas Originals Spain terrace track jacket featuring a contrast burgundy polo collar, two-star 1909 RFEF crest, and classic trefoil embroidery.",
    "fabric": "340 GSM Heavy Cotton-Poly Fleece",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "portugal-25-26-puma-7-anthem-jacket-black-gold-469",
    "code": "JD-JKT-469",
    "title": "Portugal 25/26 Puma #7 Anthem Jacket — Black / Gold",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-469-portugal-25-26-puma-7-anthem-jacket-black-gold.jpeg",
      "/products/jd-469-portugal-25-26-puma-7-anthem-jacket-black-gold-2.jpeg",
      "/products/jd-469-portugal-25-26-puma-7-anthem-jacket-black-gold-3.jpeg",
      "/products/jd-469-portugal-25-26-puma-7-anthem-jacket-black-gold-4.jpeg"
    ],
    "description": "Jet-black Portugal 2025/26 Puma full-zip track jacket finished with metallic gold FPF embroidery and a bold crest-stamped #7 graphic across the back.",
    "fabric": "320 GSM Cotton-Blend Interlock",
    "fit": "Regular Athletic Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "real-madrid-ucl-7-zip-track-jacket-black-470",
    "code": "JD-JKT-470",
    "title": "Real Madrid UCL #7 Zip Track Jacket — Black",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-470-real-madrid-ucl-7-zip-track-jacket-black.jpeg"
    ],
    "description": "Black Real Madrid anthem zip jacket detailed with crisp white shoulder stripes, monochrome club crest, and UEFA Champions League #7 chest embroidery.",
    "fabric": "300 GSM Cotton-Poly Tricot",
    "fit": "Standard Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "spain-originals-woven-track-top-white-471",
    "code": "JD-JKT-471",
    "title": "Spain Originals Woven Track Top — White",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-471-spain-originals-woven-track-top-white.jpeg"
    ],
    "description": "Lightweight white Spain Originals zip track top accented with a burgundy stand collar, raglan three-stripe sleeves, and one-star RFEF crest.",
    "fabric": "180 GSM Crinkle Ripstop Nylon",
    "fit": "Relaxed Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "liverpool-25-26-adidas-travel-zip-hoodie-cream-472",
    "code": "JD-JKT-472",
    "title": "Liverpool 25/26 Adidas Travel Zip Hoodie — Cream",
    "category": "hoodies",
    "price": 2550,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-472-liverpool-25-26-adidas-travel-zip-hoodie-cream.jpeg",
      "/products/jd-472-liverpool-25-26-adidas-travel-zip-hoodie-cream-2.jpeg",
      "/products/jd-472-liverpool-25-26-adidas-travel-zip-hoodie-cream-3.jpeg"
    ],
    "description": "Off-white Liverpool 25/26 Adidas full-zip travel hoodie featuring crimson three-stripe shoulders and embroidered Liverbird AXA training branding.",
    "fabric": "360 GSM Brushed Cotton Fleece",
    "fit": "Relaxed Streetwear Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "HOODIES"
  },
  {
    "id": "liverpool-25-26-adidas-travel-zip-hoodie-black-473",
    "code": "JD-JKT-473",
    "title": "Liverpool 25/26 Adidas Travel Zip Hoodie — Black",
    "category": "hoodies",
    "price": 2550,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-473-liverpool-25-26-adidas-travel-zip-hoodie-black.jpeg"
    ],
    "description": "Stealth black Liverpool 25/26 Adidas full-zip travel hoodie popped with vibrant red Liverbird AXA embroidery and signature shoulder stripes.",
    "fabric": "360 GSM Brushed Cotton Fleece",
    "fit": "Relaxed Streetwear Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "HOODIES"
  },
  {
    "id": "portugal-25-26-puma-anthem-track-jacket-burgundy-474",
    "code": "JD-JKT-474",
    "title": "Portugal 25/26 Puma Anthem Track Jacket — Burgundy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-474-portugal-25-26-puma-anthem-track-jacket-burgundy.jpeg",
      "/products/jd-474-portugal-25-26-puma-anthem-track-jacket-burgundy-2.jpeg",
      "/products/jd-474-portugal-25-26-puma-anthem-track-jacket-burgundy-3.jpeg"
    ],
    "description": "Rich burgundy Portugal 25/26 Puma full-zip track jacket trimmed with forest-teal collar accents and an authentic embroidered FPF crest.",
    "fabric": "310 GSM Cotton-Poly French Terry",
    "fit": "Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "manchester-united-lunar-new-year-dragon-bomber-j-475",
    "code": "JD-JKT-475",
    "title": "Manchester United Lunar New Year Dragon Bomber Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-475-manchester-united-lunar-new-year-dragon-bomber-j.jpeg"
    ],
    "description": "Scarlet snap-front bomber jacket featuring gold United cresting, embroidered dragon sleeve patches, and tonal neck calligraphy.",
    "fabric": "310 GSM Satin-Twill Nylon with Mesh Lining",
    "fit": "Relaxed Bomber Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "portugal-2026-anthem-track-jacket-burgundy-teal-476",
    "code": "JD-JKT-476",
    "title": "Portugal 2026 Anthem Track Jacket — Burgundy & Teal",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-476-portugal-2026-anthem-track-jacket-burgundy-teal.jpeg"
    ],
    "description": "Rich burgundy full-zip anthem jacket finished with forest teal ribbed cuffs, structured collar, and tonal Puma cat branding.",
    "fabric": "290 GSM Brushed Poly-Cotton Tricot",
    "fit": "Standard Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "fc-barcelona-colorblock-windbreaker-jacket-blaug-477",
    "code": "JD-JKT-477",
    "title": "FC Barcelona Colorblock Track Jacket — Blaugrana",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-477-fc-barcelona-colorblock-windbreaker-jacket-blaug.jpeg"
    ],
    "description": "Blaugrana color-blocked full-zip windbreaker pairing royal blue and midnight navy panels with bold crimson sleeve inserts.",
    "fabric": "260 GSM Matte Ripstop Nylon",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "chelsea-25-26-london-cfc-anthem-jacket-green-478",
    "code": "JD-JKT-478",
    "title": "Chelsea 25/26 'London CFC' Anthem Jacket — Forest Green",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-478-chelsea-25-26-london-cfc-anthem-jacket-green.jpeg"
    ],
    "description": "Forest green zip-up anthem jacket covered in tonal 'LONDON CFC' typographic jacquard with a woven Chelsea lion badge.",
    "fabric": "280 GSM Woven Jacquard Poly-Nylon",
    "fit": "Standard Athletic Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "germany-1994-retro-woven-track-jacket-white-479",
    "code": "JD-JKT-479",
    "title": "Germany 1994 Retro Woven Track Jacket — White",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-479-germany-1994-retro-woven-track-jacket-white.jpeg"
    ],
    "description": "Crisp white retro Germany track top anchored by classic black, red, and gold sleeve chevrons and vintage DFB cresting.",
    "fabric": "220 GSM Crinkle Woven Nylon",
    "fit": "Boxy 90s Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "germany-2026-away-player-navy-mint-480",
    "code": "JD-JRS-480",
    "title": "Germany 2026 Away Player — Navy & Mint",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-480-germany-2026-away-player-navy-mint.jpeg"
    ],
    "description": "Deep navy Germany 2026 Away player shirt accented by ice-mint V-neck trim, Adidas Trefoil, and tonal chevron weave.",
    "fabric": "155 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-away-player-ocean-wave-481",
    "code": "JD-JRS-481",
    "title": "Portugal 2026 Away Player — Ocean Wave",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-481-portugal-2026-away-player-ocean-wave.jpeg"
    ],
    "description": "Ocean-wave graphic Portugal 2026 Away player jersey featuring a central FPF crest, burgundy Puma logo, and deep teal gussets.",
    "fabric": "145 GSM Puma Ultraweave Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-2026-jordan-away-player-midnight-blue-482",
    "code": "JD-JRS-482",
    "title": "Brazil 2026 Jordan Away Player — Midnight Blue",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-482-brazil-2026-jordan-away-player-midnight-blue.jpeg"
    ],
    "description": "Midnight and royal blue jagged-stripe Brasil 2026 Away player kit finished with a yellow Jumpman and mint side panels.",
    "fabric": "150 GSM Dri-FIT ADV Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-2026-away-player-black-sky-483",
    "code": "JD-JRS-483",
    "title": "Argentina 2026 Away Player — Black & Sky",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-483-argentina-2026-away-player-black-sky.jpeg"
    ],
    "description": "Charcoal-black Argentina 2026 Away player shirt swirled with electric sky filigree, Adidas Trefoil, and the FIFA Champions badge.",
    "fabric": "155 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "mexico-2025-mexico-de-oro-player-black-gold-484",
    "code": "JD-JRS-484",
    "title": "Mexico 2025 'México de Oro' Player — Black & Gold",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-484-mexico-2025-mexico-de-oro-player-black-gold.jpeg"
    ],
    "description": "Black and metallic gold 'México de Oro' player shirt showcasing centered Trefoil and eagle crests with Aztec-patterned cuffs.",
    "fabric": "155 GSM HEAT.RDY Jacquard Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "germany-2026-home-player-485",
    "code": "JD-JRS-485",
    "title": "Germany 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-485-germany-2026-home-player.jpeg"
    ],
    "description": "Crisp white Germany 2026 Home player shirt bringing back the iconic black-red-gold chest chevron over breathable mesh panels.",
    "fabric": "155 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "italy-2026-home-player-azzurri-laurel-486",
    "code": "JD-JRS-486",
    "title": "Italy 2026 Home Player — Azzurri Laurel",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-486-italy-2026-home-player-azzurri-laurel.jpeg"
    ],
    "description": "Azzurri blue Italy 2026 Home player jersey woven with an all-over tonal laurel leaf motif and champagne gold Adidas trim.",
    "fabric": "155 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-eusebio-1966-special-edition-player-bla-487",
    "code": "JD-JRS-487",
    "title": "Portugal Eusébio 1966 Special Edition Player — Black & Gold",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-487-portugal-eusebio-1966-special-edition-player-bla.jpeg"
    ],
    "description": "Triple-black Eusébio 1966 tribute player shirt detailed with tonal shield jacquard, gold cresting, and tricolor-striped polo collar.",
    "fabric": "145 GSM Puma Ultraweave Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "usa-2026-away-player-midnight-stars-488",
    "code": "JD-JRS-488",
    "title": "USA 2026 Away Player — Midnight Stars",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-488-usa-2026-away-player-midnight-stars.jpeg"
    ],
    "description": "Dark slate navy USA 2026 Away player shirt covered in tonal star mesh with a monochrome crest and crimson seam piping.",
    "fabric": "150 GSM Dri-FIT ADV Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "norway-2026-away-player-blackout-489",
    "code": "JD-JRS-489",
    "title": "Norway 2026 Away Player — Blackout",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-489-norway-2026-away-player-blackout.jpeg"
    ],
    "description": "Stealth blackout Norway 2026 Away player shirt crafted with vertical Aero-Fit rib texture and tonal matte rubberized cresting.",
    "fabric": "150 GSM Nike Aero-Fit Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "france-2026-home-player-490",
    "code": "JD-JRS-490",
    "title": "France 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-490-france-2026-home-player.jpeg",
      "/products/jd-490-france-2026-home-player-2.jpeg"
    ],
    "description": "Les Bleus' 2026 World Cup home shirt in diagonal navy-and-cobalt stripes with a crisp white polo collar and copper Swoosh.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "belgium-2026-home-player-491",
    "code": "JD-JRS-491",
    "title": "Belgium 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-491-belgium-2026-home-player.jpeg"
    ],
    "description": "Crimson matchday Belgium home shirt featuring tonal flame jacquard graphics, bold yellow shoulder stripes, and black trim.",
    "fabric": "160 GSM Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "turkey-2026-home-player-492",
    "code": "JD-JRS-492",
    "title": "Turkey 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-492-turkey-2026-home-player.jpeg"
    ],
    "description": "Crisp white Turkey 2026 home player shirt anchored by a marbled crimson chest band and centered crescent-star crest.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-home-player-493",
    "code": "JD-JRS-493",
    "title": "Portugal 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-493-portugal-2026-home-player.jpeg"
    ],
    "description": "Puma's Portugal 2026 authentic home kit in wave-striped crimson with Atlantic teal V-neck collar and cuff accents.",
    "fabric": "145 GSM Ultraweave Ripstop Knit",
    "fit": "Player Athletic Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "netherlands-2026-home-player-494",
    "code": "JD-JRS-494",
    "title": "Netherlands 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-494-netherlands-2026-home-player.jpeg"
    ],
    "description": "Vibrant Oranje 2026 player-issue shirt finished with black contrast collar trim, side panels, and centered KNVB crest.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "croatia-2026-away-player-495",
    "code": "JD-JRS-495",
    "title": "Croatia 2026 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-495-croatia-2026-away-player.jpeg"
    ],
    "description": "Two-tone royal and navy Croatian checkerboard away kit accented with red shoulder piping and centered HNS crest.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "uruguay-2026-away-player-496",
    "code": "JD-JRS-496",
    "title": "Uruguay 2026 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-496-uruguay-2026-away-player.jpeg"
    ],
    "description": "Deep slate Uruguay 2026 away player shirt lit up by radiant sky-blue sunburst graphics and a four-star AUF crest.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-2026-home-player-497",
    "code": "JD-JRS-497",
    "title": "Brazil 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-497-brazil-2026-home-player.jpeg"
    ],
    "description": "Canary yellow Selecao 2026 matchday shirt woven with geometric tonal jacquard and deep emerald-teal collar trim.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "usa-2026-home-player-498",
    "code": "JD-JRS-498",
    "title": "USA 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-498-usa-2026-home-player.jpeg"
    ],
    "description": "Bold undulating red-and-white stripes across the USA 2026 host-nation home shirt with navy collar and sleeve panels.",
    "fabric": "165 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-home-fan-499",
    "code": "JD-JRS-499",
    "title": "Portugal 2026 Home Fan",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-499-portugal-2026-home-fan.jpeg"
    ],
    "description": "Stadium-issue Portugal 2026 home jersey in crimson wave stripes with teal trim and an embroidered FPF crest.",
    "fabric": "175 GSM dryCELL Recycled Interlock",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-2026-home-fan-500",
    "code": "JD-JRS-500",
    "title": "Brazil 2026 Home Fan",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-500-brazil-2026-home-fan.jpeg"
    ],
    "description": "Fan-edition Brazil 2026 canary yellow home shirt with stitched five-star CBF crest and teal side-panel accents.",
    "fabric": "175 GSM Dri-FIT Breathable Knit",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-2026-home-player-501",
    "code": "JD-JRS-501",
    "title": "Argentina 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-501-argentina-2026-home-player.jpeg"
    ],
    "description": "Albiceleste 2026 home player kit blending gradient sky-blue stripes with gold World Champions badge and three-star AFA crest.",
    "fabric": "160 GSM Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-2026-home-fan-502",
    "code": "JD-JRS-502",
    "title": "Spain 2026 Home Fan",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-502-spain-2026-home-fan.jpeg"
    ],
    "description": "La Roja's 2026 home fan jersey pairing yellow pinstriped scarlet with navy raglan sleeves and flag-toned shoulder stripes.",
    "fabric": "170 GSM Climacool Recycled Interlock",
    "fit": "Standard Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "germany-2026-home-player-503",
    "code": "JD-JRS-503",
    "title": "Germany 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-503-germany-2026-home-player.jpeg"
    ],
    "description": "DFB 2026 World Cup player shirt reimagining classic tricolor chevrons across crisp white engineered jacquard mesh.",
    "fabric": "160 GSM Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-2026-away-player-504",
    "code": "JD-JRS-504",
    "title": "Argentina 2026 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-504-argentina-2026-away-player.jpeg"
    ],
    "description": "Black and electric-blue baroque swirl artwork meets the Adidas Trefoil and gold 2022 World Champions badge on Argentina's 2026 Away Player shirt.",
    "fabric": "155 GSM Climacool Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-pantera-negra-player-505",
    "code": "JD-JRS-505",
    "title": "Portugal 2026 Pantera Negra Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-505-portugal-2026-pantera-negra-player.jpeg"
    ],
    "description": "Stealth black jacquard woven with tonal Portuguese shields, metallic gold cresting, and tricolor collar trim honors Eusébio on Portugal's Pantera Negra edition.",
    "fabric": "145 GSM Ultraweave Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-away-506",
    "code": "JD-JRS-506",
    "title": "Portugal 2026 Away",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-506-portugal-2026-away.jpeg"
    ],
    "description": "Oceanic teal-and-white wave graphics frame a centered FPF crest and burgundy Puma cat on Portugal's 2026 Away shirt.",
    "fabric": "160 GSM DryCELL Interlock",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "england-2026-away-507",
    "code": "JD-JRS-507",
    "title": "England 2026 Away",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-507-england-2026-away.jpeg"
    ],
    "description": "Crimson all-over tonal ENG typography, navy side piping, and centered Three Lions cresting define England's 2026 Away kit.",
    "fabric": "160 GSM Dri-FIT Engineered Knit",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "brazil-2026-jordan-away-508",
    "code": "JD-JRS-508",
    "title": "Brazil 2026 Jordan Away",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-508-brazil-2026-jordan-away.jpeg"
    ],
    "description": "Midnight navy and cobalt brush strokes pair with a yellow Jumpman and mint side panels on Brazil's 2026 Jordan Away shirt.",
    "fabric": "160 GSM Dri-FIT Knit",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-kobe-mamba-away-509",
    "code": "JD-JRS-509",
    "title": "FC Barcelona 26/27 Kobe Mamba Away",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-509-fc-barcelona-26-27-kobe-mamba-away.jpeg"
    ],
    "description": "Charcoal ribbed mesh fades into deep violet with iridescent Kobe Sheath and Barça crests alongside a gold Spotify hit.",
    "fabric": "165 GSM Dri-FIT Ribbed Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "germany-2026-away-player-510",
    "code": "JD-JRS-510",
    "title": "Germany 2026 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-510-germany-2026-away-player.jpeg"
    ],
    "description": "Deep slate chevron knit accented by ice-blue diamond motifs, Trefoil branding, and four-star DFB badge marks Germany's 2026 Away Player kit.",
    "fabric": "155 GSM Climacool Chevron Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-away-player-511",
    "code": "JD-JRS-511",
    "title": "Manchester City 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-511-manchester-city-26-27-away-player.jpeg"
    ],
    "description": "Crisp white Ultraweave construction splits down the center with a sky-to-navy gradient stripe on Manchester City's 26/27 Away Player shirt.",
    "fabric": "145 GSM Ultraweave Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-26-27-home-512",
    "code": "JD-JRS-512",
    "title": "AC Milan 26/27 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-512-ac-milan-26-27-home.jpeg"
    ],
    "description": "Bold Rossoneri crimson and black vertical stripes return with clean striped rib trim on AC Milan's 26/27 Home kit.",
    "fabric": "160 GSM DryCELL Jacquard",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-26-27-home-player-513",
    "code": "JD-JRS-513",
    "title": "Chelsea 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-513-chelsea-26-27-home-player.jpeg"
    ],
    "description": "Royal blue Dri-FIT ADV jacquard embossed with a monumental tonal crest pairs with a sharp polo collar and yellow lion badge for Chelsea's 26/27 Home Player shirt.",
    "fabric": "155 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-home-player-514",
    "code": "JD-JRS-514",
    "title": "Real Madrid 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-514-real-madrid-26-27-home-player.jpeg"
    ],
    "description": "Pure white Climacool player mesh meets maroon shoulder stripes and forest-green collar trim on Real Madrid's 26/27 Home Player shirt.",
    "fabric": "155 GSM Climacool Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-26-27-away-player-515",
    "code": "JD-JRS-515",
    "title": "Chelsea 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-515-chelsea-26-27-away-player.jpeg"
    ],
    "description": "White tonal jacquard cut with crimson pinstripes, retro shield cresting, and a centered gold World Champions badge defines Chelsea's 26/27 Away Player shirt.",
    "fabric": "155 GSM Dri-FIT ADV Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-home-player-516",
    "code": "JD-JRS-516",
    "title": "Arsenal 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-516-arsenal-26-27-home-player.jpeg"
    ],
    "description": "Classic red body and white raglan sleeves get elevated with deep burgundy knit collar detailing on Arsenal's 26/27 Home Player shirt.",
    "fabric": "155 GSM Climacool Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-away-player-517",
    "code": "JD-JRS-517",
    "title": "Manchester United 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-517-manchester-united-26-27-away-player.jpeg"
    ],
    "description": "Off-white diamond-knit mesh with centered maroon devil cresting and black shoulder stripes headlines Manchester United's 26/27 Away Player kit.",
    "fabric": "155 GSM Climacool Jacquard Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "borussia-dortmund-26-27-home-518",
    "code": "JD-JRS-518",
    "title": "Borussia Dortmund 26/27 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-518-borussia-dortmund-26-27-home.jpeg"
    ],
    "description": "Signature cyber yellow meets crisp black-and-white striped rib trims and Vodafone chest branding on Borussia Dortmund's 26/27 Home shirt.",
    "fabric": "160 GSM DryCELL Pique",
    "fit": "Standard Match Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-away-player-519",
    "code": "JD-JRS-519",
    "title": "Real Madrid 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-519-real-madrid-26-27-away-player.jpeg"
    ],
    "description": "Deep forest green jacquard shirt pairing the heritage Adidas Trefoil with a tonal monochrome crest and cream trim.",
    "fabric": "160 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-away-player-520",
    "code": "JD-JRS-520",
    "title": "Manchester City 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-520-manchester-city-26-27-away-player.jpeg"
    ],
    "description": "Matte black and gold away shirt embossed with Manchester worker bees and bold yellow side panels.",
    "fabric": "155 GSM Ultraweave Embossed Poly",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-home-player-521",
    "code": "JD-JRS-521",
    "title": "Manchester United 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-521-manchester-united-26-27-home-player.jpeg"
    ],
    "description": "Heritage 1970s-inspired red home shirt featuring a crisp white-and-black polo collar and 3D engineered mesh.",
    "fabric": "160 GSM Climacool+ 3D Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-bayern-munich-26-27-away-player-522",
    "code": "JD-JRS-522",
    "title": "FC Bayern Munich 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-522-fc-bayern-munich-26-27-away-player.jpeg"
    ],
    "description": "Crisp white away jersey crowned with a navy-and-red polo collar, Trefoil branding, and tonal geometric jacquard.",
    "fabric": "160 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-26-27-away-player-523",
    "code": "JD-JRS-523",
    "title": "AC Milan 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-523-ac-milan-26-27-away-player.jpeg"
    ],
    "description": "European-night white away shirt featuring a golden laurel-wreathed crest, phoenix-wing weave, and Rossoneri trim.",
    "fabric": "155 GSM Ultraweave Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-home-player-524",
    "code": "JD-JRS-524",
    "title": "Manchester City 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-524-manchester-city-26-27-home-player.jpeg"
    ],
    "description": "Sky-blue gradient home shirt finished with crisp white trim and a metallic monochrome club crest.",
    "fabric": "155 GSM Ultraweave Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-third-player-525",
    "code": "JD-JRS-525",
    "title": "Arsenal 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-525-arsenal-26-27-third-player.jpeg"
    ],
    "description": "Cream-gold third shirt accented with burgundy-navy trim, classic cannon crest, and subtle tonal lightning weave.",
    "fabric": "160 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-third-player-526",
    "code": "JD-JRS-526",
    "title": "Real Madrid 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-526-real-madrid-26-27-third-player.jpeg"
    ],
    "description": "Rich burgundy third jersey framed with cream V-neck collar, shoulder stripes, and heat-applied monochrome crest.",
    "fabric": "160 GSM Climacool+ 3D Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-bayern-munich-26-27-home-player-527",
    "code": "JD-JRS-527",
    "title": "FC Bayern Munich 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-527-fc-bayern-munich-26-27-home-player.jpeg"
    ],
    "description": "Scarlet home jersey with subtle tonal vertical stripes, gold-piped white V-neck trim, and engineered matchday mesh.",
    "fabric": "160 GSM Climacool+ 3D Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-away-player-528",
    "code": "JD-JRS-528",
    "title": "Manchester United 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-528-manchester-united-26-27-away-player.jpeg"
    ],
    "description": "Late-80s inspired royal blue away shirt with tonal diagonal waves, red-and-white trim, and retro Trefoil logo.",
    "fabric": "160 GSM Climacool+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-25-26-away-kids-kit-529",
    "code": "JD-JRS-529",
    "title": "Chelsea 25/26 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-529-chelsea-25-26-away-kids-kit.jpeg"
    ],
    "description": "Two-piece youth away shirt and shorts set in warm off-white featuring 1970s-inspired red and forest green pinstripes.",
    "fabric": "145 GSM Dri-Fit Pique Knit",
    "fit": "Youth Standard Fit (Sizes 22–28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-home-player-530",
    "code": "JD-JRS-530",
    "title": "FC Barcelona 25/26 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-530-fc-barcelona-25-26-home-player.jpeg"
    ],
    "description": "Blaugrana home shirt updated with diagonal gradient stripe transitions, yellow Spotify branding, and engineered matchday knit.",
    "fabric": "165 GSM Dri-Fit ADV Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "psg-24-25-fourth-jordan-wings-kids-kit-531",
    "code": "JD-JRS-531",
    "title": "PSG 24/25 Fourth Jordan Wings Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-531-psg-24-25-fourth-jordan-wings-kids-kit.jpeg"
    ],
    "description": "Two-piece navy youth matchday kit highlighted by bold white Jordan Wings across the shoulders and matching shorts.",
    "fabric": "145 GSM Dri-Fit Interlock",
    "fit": "Youth Standard Fit (Sizes 22–28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-25-26-home-kids-kit-532",
    "code": "JD-JRS-532",
    "title": "Manchester City 25/26 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-532-manchester-city-25-26-home-kids-kit.jpeg"
    ],
    "description": "Youth two-piece sky-blue home kit featuring the signature white diagonal sash paired with matching white shorts.",
    "fabric": "145 GSM dryCELL Recycled Poly",
    "fit": "Youth Standard Fit (Sizes 24–28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-one-piece-luffy-edition-kids-kit-533",
    "code": "JD-JRS-533",
    "title": "Japan x One Piece Luffy Edition Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-533-japan-one-piece-luffy-edition-kids-kit.jpeg"
    ],
    "description": "Two-piece youth special-edition Japan kit starring a full-front Monkey D. Luffy graphic over a monochrome anime collage.",
    "fabric": "145 GSM Aeroready Sublimated Poly",
    "fit": "Youth Slim Fit (Sizes 16–28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-away-mamba-kids-kit-534",
    "code": "JD-JRS-534",
    "title": "FC Barcelona 25/26 Away Mamba Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-534-fc-barcelona-25-26-away-mamba-kids-kit.jpeg"
    ],
    "description": "Sand-gold FC Barcelona 25/26 Mamba Edition kids jersey and black shorts set with black-and-blue trim and Kobe sheath branding.",
    "fabric": "155 GSM Dri-Fit Breathable Mesh",
    "fit": "Youth Standard Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-2025-third-kids-kit-535",
    "code": "JD-JRS-535",
    "title": "Inter Miami 2025 Third Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-535-inter-miami-2025-third-kids-kit.jpeg"
    ],
    "description": "Sky-blue Inter Miami 2025 Third kids kit featuring pink-and-white v-neck ribbing, Trefoil cresting, and matching striped shorts.",
    "fabric": "150 GSM AeroReady Interlock",
    "fit": "Youth Standard Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-pink-dragon-special-kids-kit-536",
    "code": "JD-JRS-536",
    "title": "Real Madrid Pink Dragon Special Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-536-real-madrid-pink-dragon-special-kids-kit.jpeg"
    ],
    "description": "All-over pink and obsidian dragon artwork across a crisp white Real Madrid special edition kids jersey paired with black three-stripe shorts.",
    "fabric": "150 GSM AeroReady Sublimated Poly",
    "fit": "Youth Slim Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-25-26-home-kids-kit-537",
    "code": "JD-JRS-537",
    "title": "Liverpool 25/26 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-537-liverpool-25-26-home-kids-kit.jpeg"
    ],
    "description": "Classic crimson Liverpool 25/26 Home kids shirt and shorts set accented with crisp white shoulder stripes and curved piping.",
    "fabric": "155 GSM AeroReady Jacquard",
    "fit": "Youth Standard Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-tokyo-heritage-special-kids-kit-538",
    "code": "JD-JRS-538",
    "title": "Japan Tokyo Heritage Special Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-538-japan-tokyo-heritage-special-kids-kit.jpeg"
    ],
    "description": "Cream-and-crimson Japan Tokyo Heritage special edition kids kit printed with vintage transit and city street illustrations.",
    "fabric": "150 GSM Sublimated Performance Poly",
    "fit": "Youth Slim Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-red-white-radial-kids-kit-539",
    "code": "JD-JRS-539",
    "title": "FC Barcelona 25/26 Red-White Radial Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-539-fc-barcelona-25-26-red-white-radial-kids-kit.jpeg"
    ],
    "description": "Bold red-and-white radial graphic FC Barcelona 25/26 special edition kids shirt with yellow crest accents and black shorts.",
    "fabric": "155 GSM Nike Breathe Mesh",
    "fit": "Youth Standard Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "cristiano-ronaldo-career-mashup-kids-kit-540",
    "code": "JD-JRS-540",
    "title": "Cristiano Ronaldo Career Mashup Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-540-cristiano-ronaldo-career-mashup-kids-kit.jpeg"
    ],
    "description": "Patchwork tribute kids kit blending Real Madrid, Juventus, Al-Nassr, Manchester United, and Portugal panels with white shorts.",
    "fabric": "150 GSM Sublimated Performance Poly",
    "fit": "Youth Slim Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-25-26-away-kids-kit-541",
    "code": "JD-JRS-541",
    "title": "AC Milan 25/26 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-541-ac-milan-25-26-away-kids-kit.jpeg"
    ],
    "description": "Crisp white AC Milan 25/26 Away kids kit topped with the throwback Diavoletto crest, black-and-red sleeve panels, and matching shorts.",
    "fabric": "155 GSM Re:Fibre DryCell Mesh",
    "fit": "Youth Standard Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "al-nassr-25-26-away-70-years-kids-kit-542",
    "code": "JD-JRS-542",
    "title": "Al-Nassr 25/26 Away 70 Years Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-542-al-nassr-25-26-away-70-years-kids-kit.jpeg"
    ],
    "description": "White Al-Nassr 25/26 Away 70 Years of Glory kids kit finished with a buttoned navy polo collar and gold shoulder stripes.",
    "fabric": "155 GSM AeroReady Pique Poly",
    "fit": "Youth Standard Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "juventus-25-26-home-kids-kit-543",
    "code": "JD-JRS-543",
    "title": "Juventus 25/26 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-543-juventus-25-26-home-kids-kit.jpeg"
    ],
    "description": "Fresh Juventus 25/26 Home kids shirt pairing faded black-and-white stripes with pastel pink cresting and black shorts.",
    "fabric": "155 GSM AeroReady Jacquard",
    "fit": "Youth Slim Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-fire-ice-warrior-special-kids-kit-544",
    "code": "JD-JRS-544",
    "title": "Japan Fire & Ice Warrior Special Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-544-japan-fire-ice-warrior-special-kids-kit.jpeg"
    ],
    "description": "Dark anime-inspired Japan kids kit featuring a dual fire-and-ice warrior graphic across the chest with black shorts.",
    "fabric": "150 GSM Sublimated Performance Poly",
    "fit": "Youth Slim Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-25-26-third-total-90-kids-kit-545",
    "code": "JD-JRS-545",
    "title": "FC Barcelona 25/26 Third Total 90 Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-545-fc-barcelona-25-26-third-total-90-kids-kit.jpeg"
    ],
    "description": "Vibrant mango-coral FC Barcelona 25/26 Third kids kit bringing back classic Total 90 piping and deep navy shorts.",
    "fabric": "155 GSM Dri-Fit Interlock",
    "fit": "Youth Standard Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-125th-anniversary-retro-kids-kit-546",
    "code": "JD-RET-546",
    "title": "FC Barcelona 125th Anniversary Retro Kids Kit",
    "category": "retros",
    "price": 2300,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-546-fc-barcelona-125th-anniversary-retro-kids-kit.jpeg"
    ],
    "description": "FC Barcelona 125th Anniversary heritage kids polo kit in deep garnet and navy stripes with tonal crest embossing and script embroidery.",
    "fabric": "180 GSM Heritage Jacquard Poly",
    "fit": "Youth Retro Collar Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "tottenham-hotspur-25-26-away-kids-kit-547",
    "code": "JD-JRS-547",
    "title": "Tottenham Hotspur 25/26 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-547-tottenham-hotspur-25-26-away-kids-kit.jpeg"
    ],
    "description": "Stealth all-black Tottenham Hotspur 25/26 Away kids kit woven with subtle tonal grid checks and crisp white club branding.",
    "fabric": "155 GSM Dri-Fit Jacquard",
    "fit": "Youth Standard Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-dragon-ball-goku-ssj3-kids-kit-548",
    "code": "JD-JRS-548",
    "title": "Japan Dragon Ball Goku SSJ3 Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-548-japan-dragon-ball-goku-ssj3-kids-kit.jpeg"
    ],
    "description": "Royal-blue Japan x Dragon Ball special edition kids kit showcasing Super Saiyan 3 Goku, Shenron, and yellow V-neck trim.",
    "fabric": "150 GSM Sublimated Performance Poly",
    "fit": "Youth Slim Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-25-26-away-kids-kit-549",
    "code": "JD-JRS-549",
    "title": "Arsenal 25/26 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-549-arsenal-25-26-away-kids-kit.jpeg"
    ],
    "description": "Arsenal 25/26 navy and electric-blue lightning-pattern away shirt paired with matching navy shorts and crimson Adidas 3-stripes.",
    "fabric": "160 GSM AeroReady Breathable Poly Knit",
    "fit": "Youth Athletic Kit Fit (Sizes 24-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-25-26-home-kids-kit-550",
    "code": "JD-JRS-550",
    "title": "Real Madrid 25/26 Home Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-550-real-madrid-25-26-home-kids-kit.jpeg"
    ],
    "description": "Clean white Real Madrid 25/26 home shirt accented with gold-yellow piping and grey side panels, paired with matching shorts.",
    "fabric": "160 GSM AeroReady Mesh Interlock",
    "fit": "Youth Athletic Kit Fit (Sizes 20-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-24-25-away-kids-kit-551",
    "code": "JD-JRS-551",
    "title": "FC Barcelona 24/25 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-551-fc-barcelona-24-25-away-kids-kit.jpeg"
    ],
    "description": "Midnight-black FC Barcelona 24/25 away kit featuring centered metallic crest, crimson Spotify logo, and Blaugrana side stripes.",
    "fabric": "155 GSM Dri-Fit Micro-Mesh Poly",
    "fit": "Youth Athletic Kit Fit (Sizes 16-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "sporting-cp-02-03-home-retro-kids-kit-552",
    "code": "JD-RET-552",
    "title": "Sporting CP 02/03 Home Retro Kids Kit",
    "category": "retros",
    "price": 2300,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-552-sporting-cp-02-03-home-retro-kids-kit.jpeg"
    ],
    "description": "Iconic early-2000s Sporting Portugal green-and-white hooped Reebok throw-back shirt with PT chest sponsor and black shorts.",
    "fabric": "180 GSM Classic Jacquard Poly Pique",
    "fit": "Youth Classic Terrace Fit (Sizes 16-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-pink-special-edition-kids-kit-553",
    "code": "JD-JRS-553",
    "title": "FC Barcelona Pink Special Edition Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-553-fc-barcelona-pink-special-edition-kids-kit.jpeg"
    ],
    "description": "Pastel-pink and sky-blue gradient Barcelona special edition shirt with geometric center lines, navy Spotify crest, and matching shorts.",
    "fabric": "160 GSM Dri-Fit Engineered Mesh",
    "fit": "Youth Athletic Kit Fit (Sizes 24-26)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-naruto-sasuke-special-edition-kids-kit-554",
    "code": "JD-JRS-554",
    "title": "Japan x Naruto & Sasuke Special Edition Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-554-japan-naruto-sasuke-special-edition-kids-kit.jpeg"
    ],
    "description": "Crisp white Japan JFA anime concept polo featuring split Naruto & Sasuke ink artwork, kimono sleeve prints, and black shorts.",
    "fabric": "165 GSM Sublimated Poly Interlock",
    "fit": "Youth Relaxed Kit Fit (Sizes 16-30)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-dragon-ball-sakura-kids-kit-555",
    "code": "JD-JRS-555",
    "title": "Japan x Dragon Ball Sakura Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-555-japan-dragon-ball-sakura-kids-kit.jpeg"
    ],
    "description": "White Japan JFA Dragon Ball concept kit blooming with pink cherry-blossom sleeves, young Goku center print, and 3-stripe shorts.",
    "fabric": "160 GSM AeroReady Sublimated Poly",
    "fit": "Youth Athletic Kit Fit (Sizes 16-30)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-25-26-away-kids-kit-556",
    "code": "JD-JRS-556",
    "title": "Manchester United 25/26 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-556-manchester-united-25-26-away-kids-kit.jpeg"
    ],
    "description": "White and tonal-lavender Manchester United 25/26 away shirt with navy devil crest, Snapdragon sponsor, and dark navy shorts.",
    "fabric": "160 GSM AeroReady Jacquard Knit",
    "fit": "Youth Athletic Kit Fit (Sizes 16-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-white-pink-dragon-kids-kit-557",
    "code": "JD-JRS-557",
    "title": "Real Madrid White & Pink Dragon Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-557-real-madrid-white-pink-dragon-kids-kit.jpeg"
    ],
    "description": "Real Madrid special edition polo kit wrapped in subtle silver-and-pink dragon artwork with a pink knit collar and matching shorts.",
    "fabric": "165 GSM AeroReady Pique Poly",
    "fit": "Youth Athletic Kit Fit (Sizes 22-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-25-26-third-kids-kit-558",
    "code": "JD-JRS-558",
    "title": "Manchester United 25/26 Third Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-558-manchester-united-25-26-third-kids-kit.jpeg"
    ],
    "description": "Black-and-gold Manchester United 25/26 third kit crowned with the Adidas Trefoil, shield crest, blue collar trim, and matching shorts.",
    "fabric": "165 GSM AeroReady Tonal Jacquard",
    "fit": "Youth Athletic Kit Fit (Sizes 24-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-black-red-special-edition-kids-kit-559",
    "code": "JD-JRS-559",
    "title": "FC Barcelona Black & Red Special Edition Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-559-fc-barcelona-black-red-special-edition-kids-kit.jpeg"
    ],
    "description": "Stealth black-and-crimson Barcelona special edition kit with gold Swoosh and Spotify detailing over breathable mesh side panels.",
    "fabric": "160 GSM Dri-Fit Engineered Mesh",
    "fit": "Youth Athletic Kit Fit (Sizes 22-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "france-navy-splatter-special-edition-kids-kit-560",
    "code": "JD-JRS-560",
    "title": "France Navy Splatter Special Edition Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-560-france-navy-splatter-special-edition-kids-kit.jpeg"
    ],
    "description": "Deep-navy France FFF concept kit with electric-blue and red paint-splatter print, crisp white polo collar, and coral crest.",
    "fabric": "160 GSM Dri-Fit Sublimated Knit",
    "fit": "Youth Athletic Kit Fit (Sizes 20-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-white-navy-dragon-kids-kit-561",
    "code": "JD-JRS-561",
    "title": "Real Madrid White & Navy Dragon Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-561-real-madrid-white-navy-dragon-kids-kit.jpeg"
    ],
    "description": "White Real Madrid dragon edition polo kit detailed with cobalt-navy dragon graphics, gold cuff trim, and black 3-stripe shorts.",
    "fabric": "165 GSM Sublimated Poly Interlock",
    "fit": "Youth Athletic Kit Fit (Sizes 16-30)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-dragon-ball-manga-goku-kids-kit-562",
    "code": "JD-JRS-562",
    "title": "Japan x Dragon Ball Manga Goku Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-562-japan-dragon-ball-manga-goku-kids-kit.jpeg"
    ],
    "description": "All-over black-and-white Dragon Ball manga panel Japan JFA kit featuring full-color Goku front artwork and black shorts.",
    "fabric": "165 GSM Sublimated Poly Knit",
    "fit": "Youth Relaxed Kit Fit (Sizes 16-30)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-25-26-away-kids-kit-563",
    "code": "JD-JRS-563",
    "title": "Manchester City 25/26 Away Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-563-manchester-city-25-26-away-kids-kit.jpeg"
    ],
    "description": "All-black Manchester City 25/26 away kit finished with a white-tipped polo collar, monochrome crest, and matching black shorts.",
    "fabric": "155 GSM Ultraweave Recycled Poly",
    "fit": "Youth Athletic Kit Fit (Sizes 16-28)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-dragon-special-kids-kit-564",
    "code": "JD-JRS-564",
    "title": "Real Madrid Dragon Special Edition Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-564-real-madrid-dragon-special-kids-kit.jpeg"
    ],
    "description": "All-black Real Madrid dragon-print polo kit with crisp white collar trim and matching crest shorts.",
    "fabric": "155 GSM AeroReady Poly Mesh",
    "fit": "Junior Athletic Fit (Shirt & Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "japan-goku-manga-special-kids-kit-565",
    "code": "JD-JRS-565",
    "title": "Japan Goku Manga Special Edition Kids Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-565-japan-goku-manga-special-kids-kit.jpeg"
    ],
    "description": "Monochrome manga-panel Japan JFA jersey spotlighting Goku front-and-center with black match shorts.",
    "fabric": "155 GSM Breathable Interlock Poly",
    "fit": "Junior Athletic Fit (Shirt & Shorts Set)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-25-26-away-566",
    "code": "JD-JRS-566",
    "title": "Manchester United 25/26 Away",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-566-manchester-united-25-26-away.jpeg"
    ],
    "description": "Crisp white away shirt layered with lilac geometric chevron graphics and deep plum devil-crest detailing.",
    "fabric": "165 GSM AeroReady Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-25-26-away-567",
    "code": "JD-JRS-567",
    "title": "Inter Miami 25/26 Away",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-567-inter-miami-25-26-away.jpeg"
    ],
    "description": "Stealth charcoal and jet-black split away shirt popped with Inter Miami's signature pastel pink crest and sponsor.",
    "fabric": "165 GSM AeroReady Knit",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-25-26-home-play-edition-568",
    "code": "JD-JRS-568",
    "title": "FC Barcelona 25/26 Home — Play Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-568-barcelona-25-26-home-play-edition.jpeg"
    ],
    "description": "Limited El Clasico Blaugrana home shirt stamped with Ed Sheeran's yellow Play emblem across classic stripes.",
    "fabric": "160 GSM Dri-FIT Recycled Poly",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-25-26-home-569",
    "code": "JD-JRS-569",
    "title": "Manchester City 25/26 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-569-manchester-city-25-26-home.jpeg"
    ],
    "description": "Sky-blue City home kit sliced by an archival white diagonal sash and finished with navy Etihad branding.",
    "fabric": "160 GSM Ultraweave Poly Mesh",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-25-26-third-570",
    "code": "JD-JRS-570",
    "title": "Real Madrid 25/26 Third",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-570-real-madrid-25-26-third.jpeg"
    ],
    "description": "Cobalt blue third shirt featuring tonal diagonal jacquard stripes, white ribbed trim, and the Adidas Trefoil.",
    "fabric": "170 GSM AeroReady Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-25-26-home-571",
    "code": "JD-JRS-571",
    "title": "Inter Miami 25/26 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-571-inter-miami-25-26-home.jpeg"
    ],
    "description": "Two-tone bubblegum and blush pink vertical stripes framed by bold black Three-Stripes and Miami cresting.",
    "fabric": "165 GSM AeroReady Mesh",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-25-26-home-572",
    "code": "JD-JRS-572",
    "title": "Real Madrid 25/26 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-572-real-madrid-25-26-home.jpeg"
    ],
    "description": "Clean white Bernabeu home kit accented with grey mesh side panels and razor-thin gold piping.",
    "fabric": "165 GSM AeroReady Poly",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-25-26-home-573",
    "code": "JD-JRS-573",
    "title": "FC Barcelona 25/26 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-573-barcelona-25-26-home.jpeg"
    ],
    "description": "Gradient-faded Blaugrana stripes paired with high-contrast yellow Spotify and Swoosh hits.",
    "fabric": "160 GSM Dri-FIT Recycled Poly",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-25-26-home-574",
    "code": "JD-JRS-574",
    "title": "Manchester United 25/26 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-574-manchester-united-25-26-home.jpeg"
    ],
    "description": "Classic crimson home shirt detailed with subtle tonal sleeve graphics and black-and-white piped V-collar trim.",
    "fabric": "165 GSM AeroReady Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-25-26-home-575",
    "code": "JD-JRS-575",
    "title": "Inter Milan 25/26 Home",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-575-inter-milan-25-26-home.jpeg"
    ],
    "description": "Sculpted Nerazzurri black-and-blue stripes accented with electric cyan Swoosh and two-star Inter badge.",
    "fabric": "160 GSM Dri-FIT Poly Knit",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-24-25-nike-windrunner-jacket-576",
    "code": "JD-JKT-576",
    "title": "Liverpool 24/25 Nike Windrunner Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-576-liverpool-24-25-nike-windrunner-jacket.jpeg"
    ],
    "description": "Color-blocked black and sail Nike Windrunner anthem jacket anchored by crimson ribbed trim and embroidered LFC cresting.",
    "fabric": "210 GSM Crinkle Woven Nylon / Mesh Lining",
    "fit": "Relaxed Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "liverpool-25-26-adidas-cream-anthem-jacket-577",
    "code": "JD-JKT-577",
    "title": "Liverpool 25/26 Adidas Anthem Jacket — Cream",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-577-liverpool-25-26-adidas-cream-anthem-jacket.jpeg"
    ],
    "description": "Ecru cream Adidas zip anthem jacket contrasted with black underarm panels and crisp crimson Liverbird embroidery.",
    "fabric": "240 GSM Woven Poly Twill",
    "fit": "Regular Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "argentina-originals-retro-track-jacket-578",
    "code": "JD-JKT-578",
    "title": "Argentina Originals Retro Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-578-argentina-originals-retro-track-jacket.jpeg"
    ],
    "description": "Navy and sky-blue retro chevron windbreaker finished with gold Adidas Originals collar embroidery and AFA crest.",
    "fabric": "220 GSM Ripstop Nylon / Mesh Lining",
    "fit": "Boxy 90s Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "manchester-united-cny-red-bomber-jacket-579",
    "code": "JD-JKT-579",
    "title": "Manchester United CNY Red Snap Bomber",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-579-manchester-united-cny-red-bomber-jacket.jpeg"
    ],
    "description": "Scarlet Manchester United Chinese New Year snap-front bomber jacket finished with metallic gold crest detailing and ornate sleeve embroidery.",
    "fabric": "260 GSM Woven Poly Twill",
    "fit": "Relaxed Bomber Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "manchester-united-stone-roses-track-top-580",
    "code": "JD-JKT-580",
    "title": "Man Utd x Stone Roses Originals Track Top",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-580-manchester-united-stone-roses-track-top.jpeg"
    ],
    "description": "Manchester United x The Stone Roses Adidas Originals track top pairing a crisp black shell with the iconic splatter-paint chevron yoke.",
    "fabric": "240 GSM Tricot Poly",
    "fit": "Relaxed Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "barcelona-cactus-jack-brown-anthem-jacket-581",
    "code": "JD-JKT-581",
    "title": "FC Barcelona x Cactus Jack Anthem Jacket — Espresso",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-581-barcelona-cactus-jack-brown-anthem-jacket.jpeg"
    ],
    "description": "Travis Scott Cactus Jack x FC Barcelona espresso woven anthem jacket with tonal crest embroidery, Blaugrana sleeve stripes, and faded back artwork.",
    "fabric": "210 GSM Crinkle Woven Nylon",
    "fit": "Oversized Boxy Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "barcelona-grey-script-windbreaker-jacket-582",
    "code": "JD-JKT-582",
    "title": "FC Barcelona All-Over Script Windbreaker — Grey",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-582-barcelona-grey-script-windbreaker-jacket.jpeg"
    ],
    "description": "All-over FC Barcelona graffiti script zip windbreaker in cool stone grey with bold yellow typography and a crimson Swoosh.",
    "fabric": "145 GSM Lightweight Ripstop Nylon",
    "fit": "Relaxed Street Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "brazil-1998-retro-nike-track-jacket-yellow-583",
    "code": "JD-JKT-583",
    "title": "Brazil 1998 Retro Track Jacket — Yellow",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-583-brazil-1998-retro-nike-track-jacket-yellow.jpeg",
      "/products/jd-583-brazil-1998-retro-nike-track-jacket-yellow-2.jpeg"
    ],
    "description": "Brazil 1998 World Cup-era yellow full-zip track jacket featuring deep Seleção green ribbed trims, white sleeve taping, and bold Brasil back lettering.",
    "fabric": "220 GSM Dri-Fit Woven Poly",
    "fit": "Boxy 90s Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "barcelona-1899-navy-red-snap-jacket-584",
    "code": "JD-JKT-584",
    "title": "FC Barcelona 1899 Heritage Snap Jacket — Navy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-584-barcelona-1899-navy-red-snap-jacket.jpeg"
    ],
    "description": "Midnight navy FC Barcelona 1899 heritage snap-front jacket accented with crimson shoulder blocking and crisp white founding-year embroidery.",
    "fabric": "250 GSM Matte Woven Poly",
    "fit": "Relaxed Coach Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "germany-retro-originals-black-track-jacket-585",
    "code": "JD-JKT-585",
    "title": "Germany Adidas Originals Track Jacket — Black",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-585-germany-retro-originals-black-track-jacket.jpeg"
    ],
    "description": "Black Germany Adidas Originals retro track jacket trimmed with bold red-and-gold national sleeve bands and crisp white Trefoil branding.",
    "fabric": "240 GSM Adidas Tricot",
    "fit": "Classic Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "mexico-2024-adidas-anthem-track-jacket-black-586",
    "code": "JD-JKT-586",
    "title": "Mexico 24/25 Anthem Track Jacket — Black/Mint",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-586-mexico-2024-adidas-anthem-track-jacket-black.jpeg"
    ],
    "description": "Mexico 2024 black-and-jade Adidas anthem track jacket featuring tonal mint crest detailing, curved chest panelling, and zip pockets.",
    "fabric": "220 GSM Recycled Ripstop Poly",
    "fit": "Athletic Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "chelsea-24-25-london-cfc-green-anthem-jacket-587",
    "code": "JD-JKT-587",
    "title": "Chelsea 24/25 Anthem Jacket — Forest Green \"London CFC\"",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-587-chelsea-24-25-london-cfc-green-anthem-jacket.jpeg",
      "/products/jd-587-chelsea-24-25-london-cfc-green-anthem-jacket-2.jpeg"
    ],
    "description": "Chelsea 24/25 forest green Nike Dri-FIT anthem jacket covered in monumental tonal London CFC typography with a classic rampant lion crest.",
    "fabric": "190 GSM Dri-Fit Woven Nylon",
    "fit": "Relaxed Street Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "argentina-originals-woven-track-jacket-navy-588",
    "code": "JD-JKT-588",
    "title": "Argentina Originals Woven Track Jacket — Navy/Sky",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-588-argentina-originals-woven-track-jacket-navy.jpeg"
    ],
    "description": "Argentina Adidas Originals woven shell jacket in deep navy, sky blue, and white chevron blocks finished with a golden AFA crest.",
    "fabric": "180 GSM Crinkle Woven Polyamide",
    "fit": "Oversized 90s Shell Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "manchester-united-94-95-umbro-sharp-track-jacket-589",
    "code": "JD-JKT-589",
    "title": "Man Utd 94/95 Retro Umbro Track Jacket — Sharp",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-589-manchester-united-94-95-umbro-sharp-track-jacket.jpeg",
      "/products/jd-589-manchester-united-94-95-umbro-sharp-track-jacket-2.jpeg"
    ],
    "description": "Manchester United 1994/95 Umbro retro track jacket in black and crimson with signature repeating Umbro waist taping and Sharp collar detail.",
    "fabric": "230 GSM Vintage Nylon Shell",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "ac-milan-2006-home-adidas-track-jacket-bwin-590",
    "code": "JD-JKT-590",
    "title": "AC Milan 2006/07 Retro Track Jacket — bwin",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-590-ac-milan-2006-home-adidas-track-jacket-bwin.jpeg"
    ],
    "description": "AC Milan 2006/07 Teamgeist-era Adidas track jacket in Rossoneri red and black with curved contour pinstripes and classic bwin sponsor print.",
    "fabric": "235 GSM Brushed Tricot Poly",
    "fit": "Classic Athletic Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "liverpool-nike-cream-anthem-jacket-591",
    "code": "JD-JKT-591",
    "title": "Liverpool 24/25 Nike Cream Anthem Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-591-liverpool-nike-cream-anthem-jacket.jpeg"
    ],
    "description": "Cream Nike Dri-FIT Liverpool anthem track jacket framed with bold black sleeve panels and bright red ribbed collar, cuffs, and hem.",
    "fabric": "180 GSM Woven Dri-FIT Nylon / Mesh Lining",
    "fit": "Relaxed Anthem Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "argentina-adidas-originals-woven-track-jacket-na-592",
    "code": "JD-JKT-592",
    "title": "Argentina Adidas Originals Woven Track Jacket — Navy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-592-argentina-adidas-originals-woven-track-jacket-na.jpeg",
      "/products/jd-592-argentina-adidas-originals-woven-track-jacket-na-2.jpeg",
      "/products/jd-592-argentina-adidas-originals-woven-track-jacket-na-3.jpeg"
    ],
    "description": "Adidas Originals Argentina woven track jacket in deep navy with sky-blue angled chest and back stripes, white shoulder blocks, and gold AFA cresting.",
    "fabric": "190 GSM Crinkle Ripstop Nylon / Mesh Lining",
    "fit": "Oversized 90s Originals Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "barcelona-cactus-jack-brown-bomber-jacket-593",
    "code": "JD-JKT-593",
    "title": "FC Barcelona x Cactus Jack Track Bomber — Brown",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-593-barcelona-cactus-jack-brown-bomber-jacket.jpeg"
    ],
    "description": "Limited FC Barcelona x Travis Scott Cactus Jack brown satin bomber jacket featuring tonal embroidered Barça chest script, Blaugrana sleeve stripes, and Cactus Jack pocket hits.",
    "fabric": "240 GSM Heavy Satin Twill / Mesh Lining",
    "fit": "Boxy Streetwear Bomber Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "man-united-stone-roses-splatter-track-jacket-594",
    "code": "JD-JKT-594",
    "title": "Man United x Stone Roses Splatter Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-594-man-united-stone-roses-splatter-track-jacket.jpeg"
    ],
    "description": "Adidas Originals Manchester United x The Stone Roses black track top highlighted by an iconic blue-and-white paint-splatter chevron yoke and 'I Wanna Be Adored' crest.",
    "fabric": "195 GSM Woven Polyamide / Mesh Lining",
    "fit": "Relaxed Originals Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "arsenal-90s-nike-retro-track-jacket-red-navy-595",
    "code": "JD-JKT-595",
    "title": "Arsenal 90s Retro Nike Track Jacket — Red/Navy",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-595-arsenal-90s-nike-retro-track-jacket-red-navy.jpeg"
    ],
    "description": "Classic red and navy Nike Arsenal retro windbreaker jacket finished with raglan shoulder paneling, Futura chest logo, and heritage Gunners crest.",
    "fabric": "175 GSM Matte Crinkle Nylon",
    "fit": "Boxy 90s Terrace Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "barcelona-nou-camp-1899-cream-anthem-jacket-596",
    "code": "JD-JKT-596",
    "title": "FC Barcelona Nou Camp 1899 Cream Track Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-596-barcelona-nou-camp-1899-cream-anthem-jacket.jpeg"
    ],
    "description": "Cream Nike FC Barcelona heritage anthem jacket accented with Catalan-striped rib trim, geometric navy-and-red sleeve blocking, and a Nou Camp 1899 arm patch.",
    "fabric": "185 GSM Woven Poly Shell / Mesh Lining",
    "fit": "Relaxed Terrace Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "liverpool-25-26-adidas-cream-track-jacket-597",
    "code": "JD-JKT-597",
    "title": "Liverpool 25/26 Adidas Cream Anthem Jacket",
    "category": "jackets",
    "price": 2550,
    "originalPrice": 3499,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-597-liverpool-25-26-adidas-cream-track-jacket.jpeg"
    ],
    "description": "Adidas Liverpool 25/26 cream woven anthem jacket detailed with crimson shoulder 3-stripes, black underarm gussets, and crisp red L.F.C. and AXA branding.",
    "fabric": "180 GSM Lightweight Woven Ripstop",
    "fit": "Athletic Track Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "tier": "JACKETS"
  },
  {
    "id": "man-united-26-27-home-kit-set-598",
    "code": "JD-JRS-598",
    "title": "Man United 26/27 Home Kit Set — Red/Black",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-598-man-united-26-27-home-kit-set.jpeg"
    ],
    "description": "Manchester United 26/27 Adidas Climacool home full kit pairing the red black-and-white-tipped polo shirt with matching black 3-stripe shorts.",
    "fabric": "155 GSM Climacool Interlock Mesh",
    "fit": "Standard Stadium Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-charcoal-volt-kit-set-599",
    "code": "JD-JRS-599",
    "title": "Chelsea Charcoal & Volt Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-599-chelsea-charcoal-volt-kit-set.jpeg"
    ],
    "description": "Chelsea dark charcoal and volt Nike jersey-and-shorts kit set with lightning-patterned collar and cuffs, neon side piping, and Lion-only crest.",
    "fabric": "155 GSM Dri-FIT Engineered Knit",
    "fit": "Standard Stadium Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "india-2026-adidas-player-version-jersey-600",
    "code": "JD-JRS-600",
    "title": "India 2026 Adidas T20 Player Version Jersey",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-600-india-2026-adidas-player-version-jersey.jpeg"
    ],
    "description": "Team India Adidas Climacool+ player-version cricket shirt in striped royal blue with perforated saffron side panels, tricolor V-neck, and two-star BCCI crest.",
    "fabric": "145 GSM Climacool+ Jacquard Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-trefoil-white-kit-set-601",
    "code": "JD-JRS-601",
    "title": "Bayern Munich 26/27 Trefoil White Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-601-bayern-munich-26-27-trefoil-white-kit-set.jpeg"
    ],
    "description": "FC Bayern Munich 26/27 Adidas Originals white-and-navy kit set uniting the Trefoil fold-over polo shirt with classic tri-stripe navy shorts.",
    "fabric": "160 GSM Climacool Pique Knit",
    "fit": "Standard Stadium Kit Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-2026-black-player-version-jersey-602",
    "code": "JD-JRS-602",
    "title": "Inter Miami 2026 Black & Pink Player Version",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-602-inter-miami-2026-black-player-version-jersey.jpeg"
    ],
    "description": "Inter Miami 2026 Adidas Climacool+ player-version polo jersey in stealth black with engineered chest jacquard and signature blush-pink cresting.",
    "fabric": "145 GSM Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-26-27-teal-split-player-version-603",
    "code": "JD-JRS-603",
    "title": "FC Barcelona 26/27 Teal Split Player Version",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-603-barcelona-26-27-teal-split-player-version.jpeg"
    ],
    "description": "FC Barcelona 26/27 Nike Aero-Fit player-version shirt split vertically in dual-tone teal and aqua with a sawtooth center seam and navy Spotify cresting.",
    "fabric": "140 GSM Nike Aero-Fit Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-26-27-home-player-604",
    "code": "JD-JRS-604",
    "title": "AC Milan 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-604-ac-milan-26-27-home-player.jpeg"
    ],
    "description": "Heritage wide Rossoneri stripes paired with sleek black sleeves, red cuff trim, and 'From Milan to the World' inner collar detailing on Puma's featherweight match chassis.",
    "fabric": "145 GSM Puma ULTRAWEAVE Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-25-26-pl-champions-special-edition-605",
    "code": "JD-JRS-605",
    "title": "Arsenal 25/26 PL Champions Special Edition",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-605-arsenal-25-26-pl-champions-special-edition.jpeg"
    ],
    "description": "Commemorative Highbury-inspired burgundy jacquard edition finished with crisp white shoulder panels, gold cannon crest, and Premier League Champions 25/26 chest print.",
    "fabric": "170 GSM Adidas Engineered Jacquard",
    "fit": "Relaxed Heritage Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "juventus-26-27-away-player-606",
    "code": "JD-JRS-606",
    "title": "Juventus 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-606-juventus-26-27-away-player.jpeg"
    ],
    "description": "A nod to Juve's 1898 roots in soft tonal-zebra pink jacquard, stamped with the retro Adidas Trefoil, heritage horse crest, and sharp black collar-and-cuff contrast.",
    "fabric": "155 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-away-player-607",
    "code": "JD-JRS-607",
    "title": "Manchester United 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-607-manchester-united-26-27-away-player.jpeg"
    ],
    "description": "Inspired by the 1988 classic in bold royal blue with tonal River Irwell wave stripes, crimson shoulder 3-stripes, and the retro Adidas Trefoil.",
    "fabric": "155 GSM Adidas Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "norway-2026-away-blackout-player-608",
    "code": "JD-JRS-608",
    "title": "Norway 2026 Away Blackout Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-608-norway-2026-away-blackout-player.jpeg"
    ],
    "description": "Stealth blackout Nordic away match shirt featuring tonal murdered-out cresting, raised vertical knit texture, and :NORGE: inner neck callout.",
    "fabric": "150 GSM Nike Aero-FIT Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-2026-away-player-609",
    "code": "JD-JRS-609",
    "title": "Spain 2026 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-609-spain-2026-away-player.jpeg"
    ],
    "description": "Off-white manuscript-inspired jacquard trimmed in deep burgundy and gold, bringing the vintage Adidas Trefoil back to La Roja's World Cup stage.",
    "fabric": "155 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "norway-2026-third-whiteout-player-610",
    "code": "JD-JRS-610",
    "title": "Norway 2026 Third Whiteout Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-610-norway-2026-third-whiteout-player.jpeg"
    ],
    "description": "Crisp white-and-platinum Viking alternate match shirt built with tonal silver cresting, breathable vertical knit texture, and :NORGE: neck tape.",
    "fabric": "150 GSM Nike Aero-FIT Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-2026-third-cenit-player-611",
    "code": "JD-JRS-611",
    "title": "Inter Miami 2026 Third Cenit Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-611-inter-miami-2026-third-cenit-player.jpeg"
    ],
    "description": "The 'Cénit' third kit pairs a geometric stadium-canopy white jacquard base with vibrant Bliss Pink and Easy Mint Trefoil and 3-stripe accents.",
    "fabric": "155 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-whiteout-monogram-player-612",
    "code": "JD-JRS-612",
    "title": "Real Madrid 26/27 Whiteout Monogram Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-612-real-madrid-26-27-whiteout-monogram-player.jpeg"
    ],
    "description": "Stealth whiteout drop embossed in an all-over MCF monogram, accented with tonal white Trefoil and Emirates branding against a sharp black 1902 heritage crest.",
    "fabric": "160 GSM Adidas Embossed Monogram Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "al-nassr-26-27-away-player-613",
    "code": "JD-JRS-613",
    "title": "Al-Nassr 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-613-al-nassr-26-27-away-player.jpeg"
    ],
    "description": "Deep Riyadh night-sky navy tonal-striped jersey lit up with pale yellow Trefoil branding, circular club crest, and crisp KAFD chest print.",
    "fabric": "155 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-26-27-away-player-614",
    "code": "JD-JRS-614",
    "title": "Inter Milan 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-614-inter-milan-26-27-away-player.jpeg"
    ],
    "description": "Americana baseball-inspired white away shirt lined with crisp navy pinstripes and a historic enlarged IM monogram crest beneath two stars.",
    "fabric": "150 GSM Nike Aero-FIT Engineered Knit",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-2026-home-player-615",
    "code": "JD-JRS-615",
    "title": "Spain 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-615-spain-2026-home-player.jpeg"
    ],
    "description": "Vivid La Roja red match shirt with angled pinstripe detailing, deep navy sleeves, and yellow-red-yellow Adidas 3-stripes built for 2026 tournament heat.",
    "fabric": "155 GSM Adidas Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "argentina-2026-home-player-616",
    "code": "JD-JRS-616",
    "title": "Argentina 2026 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-616-argentina-2026-home-player.jpeg"
    ],
    "description": "Three-tone gradient sky-blue Albiceleste stripes honouring three world titles, finished with dark navy 3-stripes and gold AFA federation details.",
    "fabric": "155 GSM Adidas Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-26-27-third-player-617",
    "code": "JD-JRS-617",
    "title": "AC Milan 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-617-ac-milan-26-27-third-player.jpeg"
    ],
    "description": "Dark charcoal-black third shirt electrified by centered glowing-red Rossoneri cresting, collar trim, and ultra-lightweight match-grade construction.",
    "fabric": "145 GSM Puma ULTRAWEAVE Micro-Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-26-27-third-player-618",
    "code": "JD-JRS-618",
    "title": "Liverpool 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-618-liverpool-26-27-third-player.jpeg"
    ],
    "description": "Anfield European-nights black third kit layered with fractured burgundy block graphics and sharp metallic silver Liver Bird and 3-stripe detailing.",
    "fabric": "155 GSM Adidas Climacool+ Engineered Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-26-27-away-player-619",
    "code": "JD-JRS-619",
    "title": "Chelsea 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-619-chelsea-26-27-away-player.jpeg"
    ],
    "description": "Black player-spec away kit with Midwest Gold lion crest, laurel-trimmed V-neck collar, and Aero-FIT jacquard venting.",
    "fabric": "165 GSM Nike Aero-FIT Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-26-27-third-player-620",
    "code": "JD-JRS-620",
    "title": "Inter Milan 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-620-inter-milan-26-27-third-player.jpeg"
    ],
    "description": "Iron grey tonal-jacquard third shirt with black chest band, electric blue stripe, and yellow two-star cresting.",
    "fabric": "165 GSM Nike Aero-FIT Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-away-player-621",
    "code": "JD-JRS-621",
    "title": "Real Madrid 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-621-real-madrid-26-27-away-player.jpeg"
    ],
    "description": "Aurora Ivy dark green away kit featuring the Adidas Trefoil, tonal RMCF monogram knit, and ivory Emirates branding.",
    "fabric": "165 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-third-player-622",
    "code": "JD-JRS-622",
    "title": "Real Madrid 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-622-real-madrid-26-27-third-player.jpeg"
    ],
    "description": "Wild Pink player-spec third shirt with subtle geometric engineered mesh, ivory V-neck trim, and Climacool+ finish.",
    "fabric": "165 GSM Adidas Climacool+ Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-26-27-away-player-623",
    "code": "JD-JRS-623",
    "title": "Manchester City 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-623-man-city-26-27-away-player.jpeg"
    ],
    "description": "Black away match shirt patterned with tonal Manchester worker bees and high-contrast pale yellow collar, cuffs, and cresting.",
    "fabric": "150 GSM Puma Ultraweave",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-utd-26-27-third-player-624",
    "code": "JD-JRS-624",
    "title": "Manchester United 26/27 Third Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-624-man-utd-26-27-third-player.jpeg"
    ],
    "description": "Ivory third kit accented with maroon collar trim, dark green stripes, tonal Lancashire rose knit, and centered devil crest.",
    "fabric": "165 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "juventus-26-27-home-player-625",
    "code": "JD-JRS-625",
    "title": "Juventus 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-625-juventus-26-27-home-player.jpeg"
    ],
    "description": "Classic Bianconeri vertical stripes elevated with a crisp white fold-over polo collar and metallic gold J-crest and Jeep trim.",
    "fabric": "165 GSM Adidas Climacool+ Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-26-27-home-player-626",
    "code": "JD-JRS-626",
    "title": "FC Barcelona 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-626-barcelona-26-27-home-player.jpeg"
    ],
    "description": "Modern Blaugrana match shirt with faceted red-and-blue stripes, mineral yellow Spotify emblem, and engineered Aero-FIT knit.",
    "fabric": "165 GSM Nike Aero-FIT Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "barcelona-kobe-26-27-away-player-627",
    "code": "JD-JRS-627",
    "title": "FC Barcelona x Kobe 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-627-barcelona-kobe-26-27-away-player.jpeg"
    ],
    "description": "Mamba Mentality black-to-purple gradient away kit with snakeskin sleeves, gold Kobe sheath logo, and Spotify cresting.",
    "fabric": "165 GSM Nike Aero-FIT Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "psg-26-27-home-player-628",
    "code": "JD-JRS-628",
    "title": "PSG 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-628-psg-26-27-home-player.jpeg"
    ],
    "description": "Royal blue Paris Saint-Germain home shirt with classic red-and-white Hechter stripe, centered crest, and Fiers de nos couleurs neck hit.",
    "fabric": "165 GSM Nike Aero-FIT Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-26-27-home-player-629",
    "code": "JD-JRS-629",
    "title": "Manchester City 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-629-man-city-26-27-home-player.jpeg"
    ],
    "description": "Sky-to-ice blue gradient home match jersey finished with white ribbing, monochrome crest, and Ultraweave ventilation panels.",
    "fabric": "150 GSM Puma Ultraweave",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-26-27-home-player-630",
    "code": "JD-JRS-630",
    "title": "Liverpool 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-630-liverpool-26-27-home-player.jpeg"
    ],
    "description": "Active Maroon Adidas home kit covered in an 89-91-inspired white geometric shard graphic with clean chest framing and white Three Stripes.",
    "fabric": "165 GSM Adidas Climacool+ Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "aston-villa-26-27-home-player-631",
    "code": "JD-JRS-631",
    "title": "Aston Villa 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-631-aston-villa-26-27-home-player.jpeg"
    ],
    "description": "Heritage claret player-spec home kit featuring a sky blue tipped polo collar, matching cuffs, and 3D body-mapped Climacool+ mesh.",
    "fabric": "165 GSM Adidas Climacool+ Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-26-27-away-player-632",
    "code": "JD-JRS-632",
    "title": "AC Milan 26/27 Away Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-632-ac-milan-26-27-away-player.jpeg"
    ],
    "description": "Crisp white away match kit woven with tonal phoenix-wing waves, rossoneri collar trim, and gold Puma and laurel-wreath cresting.",
    "fabric": "150 GSM Puma Ultraweave",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-milan-26-27-home-player-633",
    "code": "JD-JRS-633",
    "title": "Inter Milan 26/27 Home Player",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-633-inter-milan-26-27-home-player.jpeg"
    ],
    "description": "Black and Lyon blue vertical stripes with jagged tailor-cut edges, black fold-over polo collar, and Tour Yellow Nike and two-star cresting.",
    "fabric": "165 GSM Nike Aero-FIT Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-26-27-third-ai-creator-player-634",
    "code": "JD-JRS-634",
    "title": "Manchester City 26/27 Third Player — AI Creator",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-634-man-city-26-27-third-ai-creator-player.jpeg"
    ],
    "description": "The fan-designed 26/27 Third Player shirt by PUMA, splitting a crisp white ULTRAWEAVE base with a two-tone navy and sky-blue central gradient stripe.",
    "fabric": "145 GSM PUMA ULTRAWEAVE Mesh",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "borussia-dortmund-26-27-home-kit-set-635",
    "code": "JD-JRS-635",
    "title": "Borussia Dortmund 26/27 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-635-borussia-dortmund-26-27-home-kit-set.jpeg"
    ],
    "description": "Dortmund's 26/27 Home jersey and matching black shorts set, pairing a geometric tonal yellow weave with crisp black-and-white ringer trim.",
    "fabric": "170 GSM PUMA RE:FIBRE dryCELL Interlock",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-away-trefoil-player-636",
    "code": "JD-JRS-636",
    "title": "Bayern Munich 26/27 Away Player — Trefoil",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-636-bayern-munich-26-27-away-trefoil-player.jpeg"
    ],
    "description": "Bayern's heritage-heavy 26/27 Away Player shirt pairs a navy polo collar, tricolor shoulder stripes, and the classic 1966 crest with the adidas Trefoil.",
    "fabric": "165 GSM CLIMACOOL+ Engineered Jacquard",
    "fit": "Player Slim Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "inter-miami-2026-away-polo-kit-set-637",
    "code": "JD-JRS-637",
    "title": "Inter Miami 2026 Away Polo Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-637-inter-miami-2026-away-polo-kit-set.jpeg"
    ],
    "description": "Inter Miami's 2026 Away polo jersey and shorts set pairs stealth black fabric with Miami Bliss pink branding and tonal three-stripe detailing.",
    "fabric": "175 GSM CLIMACOOL Pique Knit",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-26-27-home-kit-set-638",
    "code": "JD-JRS-638",
    "title": "Manchester City 26/27 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-638-man-city-26-27-home-kit-set.jpeg"
    ],
    "description": "Manchester City's 26/27 Home kit set features a full sky-blue-to-white vertical gradient fade with a monochrome crest and crisp white shorts.",
    "fabric": "170 GSM PUMA dryCELL Pique",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-pantera-negra-special-kit-set-639",
    "code": "JD-JRS-639",
    "title": "Portugal 2026 Pantera Negra Special Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-639-portugal-2026-pantera-negra-special-kit-set.jpeg"
    ],
    "description": "PUMA's 2026 Eusebio 'Pantera Negra' tribute kit set wraps a jet-black polo silhouette in tonal vintage shield crests with gold and Portuguese flag trim.",
    "fabric": "175 GSM PUMA dryCELL Jacquard",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-third-maroon-kit-set-640",
    "code": "JD-JRS-640",
    "title": "Real Madrid 26/27 Third Kit Set — Burgundy",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-640-real-madrid-26-27-third-maroon-kit-set.jpeg"
    ],
    "description": "Real Madrid's 26/27 Third kit set pairs a deep burgundy geometric pixel pattern with clean white adidas stripes and matching maroon shorts.",
    "fabric": "170 GSM CLIMACOOL Recycled Polyester",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "chelsea-26-27-away-black-yellow-kit-set-641",
    "code": "JD-JRS-641",
    "title": "Chelsea 26/27 Away Kit Set — Black Gold",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-641-chelsea-26-27-away-black-yellow-kit-set.jpeg"
    ],
    "description": "Chelsea's 26/27 Away kit set channels 90s Italian flair on black ribbed fabric with geometric yellow trim and a standalone gold lion crest.",
    "fabric": "170 GSM Nike Dri-FIT Ribbed Mesh",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-united-26-27-third-rose-kit-set-642",
    "code": "JD-JRS-642",
    "title": "Manchester United 26/27 Third Kit Set — Ivory Rose",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-642-man-united-26-27-third-rose-kit-set.jpeg"
    ],
    "description": "Manchester United's 26/27 Third kit set weaves tonal Lancashire roses across an ivory base with centered maroon crests and matching shorts.",
    "fabric": "170 GSM CLIMACOOL Jacquard Knit",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-home-kit-set-643",
    "code": "JD-JRS-643",
    "title": "Bayern Munich 26/27 Home Kit Set",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-643-bayern-munich-26-27-home-kit-set.jpeg"
    ],
    "description": "Bayern's 26/27 Home kit set pairs tonal red vertical pinstripes with championship gold collar and cuff trim plus matching red shorts.",
    "fabric": "170 GSM CLIMACOOL Interlock Knit",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-away-trefoil-kit-set-644",
    "code": "JD-JRS-644",
    "title": "Arsenal 26/27 Away Kit Set — Navy Trefoil",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-644-arsenal-26-27-away-trefoil-kit-set.jpeg"
    ],
    "description": "Arsenal's 26/27 Away kit set flips the classic Bruised Banana zig-zag onto Collegiate Navy with yellow adidas Trefoil and cannon branding.",
    "fabric": "170 GSM CLIMACOOL Patterned Jacquard",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-city-26-27-third-ai-creator-kit-set-645",
    "code": "JD-JRS-645",
    "title": "Manchester City 26/27 Third Kit Set — AI Creator",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": false,
    "isFeatured": false,
    "images": [
      "/products/jd-645-man-city-26-27-third-ai-creator-kit-set.jpeg"
    ],
    "description": "The fan-version kit set of Manchester City's 26/27 AI Creator Third shirt, pairing the white and two-tone blue stripe with navy shorts.",
    "fabric": "170 GSM PUMA dryCELL Polyester",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-away-green-trefoil-kit-set-646",
    "code": "JD-JRS-646",
    "title": "Real Madrid 26/27 Away Kit Set — Pine Trefoil",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-646-real-madrid-26-27-away-green-trefoil-kit-set.jpeg"
    ],
    "description": "Real Madrid's 26/27 Away kit set pairs an all-over tonal RMCF monogram in dark pine green with crisp white Trefoil branding and matching shorts.",
    "fabric": "170 GSM CLIMACOOL Monogram Jacquard",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "liverpool-26-27-away-white-trefoil-kit-set-647",
    "code": "JD-JRS-647",
    "title": "Liverpool 26/27 Away Kit Set — White Trefoil",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-647-liverpool-26-27-away-white-trefoil-kit-set.jpeg"
    ],
    "description": "Liverpool's 26/27 Away kit set brings back adidas Originals heritage in crisp white with crimson Trefoil branding, grey trim, and matching shorts.",
    "fabric": "170 GSM CLIMACOOL Embossed Jacquard",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "man-united-26-27-away-blue-trefoil-kit-set-648",
    "code": "JD-JRS-648",
    "title": "Manchester United 26/27 Away Kit Set — Blue Trefoil",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-648-man-united-26-27-away-blue-trefoil-kit-set.jpeg"
    ],
    "description": "Manchester United's 26/27 Away kit set revives late-80s royal blue with wavy tonal stripes, red-and-white trim, and the adidas Trefoil.",
    "fabric": "170 GSM CLIMACOOL Wavy Jacquard",
    "fit": "Regular Kit Set Fit (Shirt & Shorts)",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "arsenal-26-27-third-kit-649",
    "code": "JD-JRS-649",
    "title": "Arsenal 26/27 Third Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-649-arsenal-26-27-third-kit.jpeg"
    ],
    "description": "Pale yellow tonal-lightning jersey paired with navy shorts, trimmed in burgundy and finished with the retro cannon crest.",
    "fabric": "155 GSM Climacool Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "bayern-munich-26-27-away-kit-650",
    "code": "JD-JRS-650",
    "title": "Bayern Munich 26/27 Away Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-650-bayern-munich-26-27-away-kit.jpeg"
    ],
    "description": "Crisp white Trefoil away kit with a navy-and-red tipped polo collar, historic e.V. crest, and matching navy shorts.",
    "fabric": "155 GSM Climacool Pique",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-united-26-27-home-kit-651",
    "code": "JD-JRS-651",
    "title": "Manchester United 26/27 Home Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-651-manchester-united-26-27-home-kit.jpeg"
    ],
    "description": "70s-inspired red home shirt with a tipped fold-over polo collar, white three-stripes, and matching black shorts.",
    "fabric": "155 GSM Climacool Interlock",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "fc-barcelona-26-27-home-kit-652",
    "code": "JD-JRS-652",
    "title": "FC Barcelona 26/27 Home Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-652-fc-barcelona-26-27-home-kit.jpeg"
    ],
    "description": "Multi-tone Blaugrana vertical stripes paired with mineral-yellow Swoosh and Spotify branding plus matching navy shorts.",
    "fabric": "160 GSM Dri-Fit Poly Knit",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "ac-milan-26-27-home-kit-653",
    "code": "JD-JRS-653",
    "title": "AC Milan 26/27 Home Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-653-ac-milan-26-27-home-kit.jpeg"
    ],
    "description": "Bold Rossoneri vertical red-and-black stripes with solid black sleeves and matching black shorts.",
    "fabric": "150 GSM dryCELL RE:FIBRE Mesh",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "portugal-2026-home-kit-654",
    "code": "JD-JRS-654",
    "title": "Portugal 2026 Home Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-654-portugal-2026-home-kit.jpeg"
    ],
    "description": "Crimson ocean-wave home shirt accented with a teal V-collar and cuffs, paired with matching teal shorts.",
    "fabric": "150 GSM dryCELL Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "real-madrid-26-27-home-kit-655",
    "code": "JD-JRS-655",
    "title": "Real Madrid 26/27 Home Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-655-real-madrid-26-27-home-kit.jpeg"
    ],
    "description": "Classic white home kit breaking tradition with magenta shoulder stripes, dark green trim, and matching white shorts.",
    "fabric": "155 GSM Climacool Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "spain-2026-away-kit-656",
    "code": "JD-JRS-656",
    "title": "Spain 2026 Away Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-656-spain-2026-away-kit.jpeg"
    ],
    "description": "Off-white damask-jacquard Trefoil away shirt finished with a maroon-and-gold ribbed collar and maroon shorts.",
    "fabric": "160 GSM Climacool Damask Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "manchester-city-26-27-away-kit-657",
    "code": "JD-JRS-657",
    "title": "Manchester City 26/27 Away Kit",
    "category": "jerseys",
    "price": 1399,
    "originalPrice": 2699,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/jd-657-manchester-city-26-27-away-kit.jpeg"
    ],
    "description": "Jet-black shirt covered in tonal Manchester worker bees with pale-yellow trim and matching black shorts.",
    "fabric": "150 GSM dryCELL RE:FIBRE Jacquard",
    "fit": "Regular Stadium Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "accentNote": "XMAS SALE — Flat ₹1,399",
    "tier": "AUTHENTIC"
  },
  {
    "id": "normal-ac-milan-home-pulisic-11",
    "code": "JD-NRM-001",
    "title": "AC Milan Home Jersey (Pulisic #11) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/normal/normal-01-ac-milan-home-pulisic-11.jpeg"
    ],
    "description": "Classic Rossoneri red-and-black stripes with Emirates Fly Better chest print and Pulisic #11 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-bayern-munich-home-musiala-10",
    "code": "JD-NRM-002",
    "title": "FC Bayern Munich Home Jersey (Musiala #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/normal/normal-02-bayern-munich-home-musiala-10.jpeg"
    ],
    "description": "Tonal red pinstripe Bayern home shirt with white shoulder stripes, T-Mobile chest logo, and Musiala #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-real-madrid-home-valverde-8",
    "code": "JD-NRM-003",
    "title": "Real Madrid Home Jersey (Valverde #8) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/normal/normal-03-real-madrid-home-valverde-8.jpeg"
    ],
    "description": "Crisp white Madrid home jersey with navy collar, crimson shoulder stripes, and Valverde #8 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-spain-home-cubarsi-22",
    "code": "JD-NRM-004",
    "title": "Spain Home Jersey (Cubarsi #22) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/normal/normal-04-spain-home-cubarsi-22.jpeg"
    ],
    "description": "La Roja crimson home shirt with navy sleeves, gold shoulder stripes, and Cubarsi #22 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-sporting-cp-special-ronaldo-28",
    "code": "JD-NRM-005",
    "title": "Sporting CP Special Edition Jersey (C. Ronaldo #28) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/normal/normal-05-sporting-cp-special-ronaldo-28.jpeg"
    ],
    "description": "Charcoal-and-gold Sporting tribute shirt featuring CR7 chest mark and C. Ronaldo #28 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-germany-2018-home-kroos-8",
    "code": "JD-NRM-006",
    "title": "Germany 2018 Home Jersey (Kroos #8) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/normal/normal-06-germany-2018-home-kroos-8.jpeg"
    ],
    "description": "Iconic white Die Mannschaft shirt with stepped black chest graphic and Kroos #8 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-germany-2026-home",
    "code": "JD-NRM-007",
    "title": "Germany 2026 Home Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/normal/normal-07-germany-2026-home.jpeg",
      "/products/normal/normal-07-germany-2026-home-2.jpeg"
    ],
    "description": "White Germany home shirt featuring the bold black, red, and gold diamond chest chevron.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-brazil-2026-away-neymar-10",
    "code": "JD-NRM-008",
    "title": "Brazil 2026 Away Jordan Jersey (Neymar Jr #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/normal/normal-08-brazil-2026-away-neymar-10.jpeg"
    ],
    "description": "Black and cobalt blue wave-pattern Selecao away shirt with gold Jumpman and Neymar Jr #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-argentina-2026-away-messi-10",
    "code": "JD-NRM-009",
    "title": "Argentina 2026 Away Jersey (Messi #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-09-argentina-2026-away-messi-10.jpeg"
    ],
    "description": "Midnight navy Argentina away shirt with electric blue baroque swirl artwork and Messi #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-england-away-bellingham-10",
    "code": "JD-NRM-010",
    "title": "England Away Jersey (Bellingham #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-10-england-away-bellingham-10.jpeg"
    ],
    "description": "Crimson Three Lions away shirt with navy crew collar, centered crest, and Bellingham #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-portugal-2026-away-ronaldo-7",
    "code": "JD-NRM-011",
    "title": "Portugal 2026 Away Jersey (Ronaldo #7) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-11-portugal-2026-away-ronaldo-7.jpeg"
    ],
    "description": "Ice-aqua abstract wave Portugal away shirt with centered crest and crimson Ronaldo #7 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-real-madrid-2017-away-blue-ronaldo-7",
    "code": "JD-NRM-012",
    "title": "Real Madrid 2016/17 Away Blue Jersey (Ronaldo #7) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-12-real-madrid-2017-away-blue-ronaldo-7.jpeg"
    ],
    "description": "Cobalt blue Madrid away shirt with tonal navy geometric blocks, Fly Emirates, and Ronaldo #7 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-argentina-2026-home-messi-10",
    "code": "JD-NRM-013",
    "title": "Argentina 2026 Home Jersey (Messi #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-13-argentina-2026-home-messi-10.jpeg"
    ],
    "description": "Sky-blue gradient vertical stripes with World Champions badge and Messi #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-argentina-special-sun-home-messi-10",
    "code": "JD-NRM-014",
    "title": "Argentina Special Sun Home Jersey (Messi #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-14-argentina-special-sun-home-messi-10.jpeg"
    ],
    "description": "Sky-blue Argentina shirt with central white Sol de Mayo stripe, gold cresting, and Messi #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-brazil-2026-gk-ederson-23",
    "code": "JD-NRM-015",
    "title": "Brazil 2026 Goalkeeper Jordan Jersey (Ederson #23) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-15-brazil-2026-gk-ederson-23.jpeg"
    ],
    "description": "Vibrant magenta-to-violet wave goalkeeper kit with Jumpman logo and Ederson #23 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-chelsea-2016-away-white-hazard-10",
    "code": "JD-NRM-016",
    "title": "Chelsea 2016/17 Away White Jersey (Hazard #10) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-16-chelsea-2016-away-white-hazard-10.jpeg"
    ],
    "description": "Crisp white Blues away shirt with navy trim, Yokohama Tyres print, and Hazard #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-brazil-2026-away-yellow-trim-neymar-10",
    "code": "JD-NRM-017",
    "title": "Brazil 2026 Away Jordan Jersey (Yellow Trim, Neymar Jr #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-17-brazil-2026-away-yellow-trim-neymar-10.jpeg"
    ],
    "description": "Cobalt-and-black wave Brazil away shirt accented with yellow/aqua sleeve trim and Neymar Jr #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-barcelona-2018-home-messi-10",
    "code": "JD-NRM-018",
    "title": "FC Barcelona 2017/18 Home Jersey (Messi #10) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-18-barcelona-2018-home-messi-10.jpeg"
    ],
    "description": "Blaugrana tapered vertical stripes with Rakuten chest print and Messi #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-man-utd-2425-away-fernandes-8",
    "code": "JD-NRM-019",
    "title": "Manchester United 2024/25 Away Jersey (B. Fernandes #8) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-19-man-utd-2425-away-fernandes-8.jpeg"
    ],
    "description": "Royal blue United away shirt with tonal wave pattern, Snapdragon print, and B. Fernandes #8 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-santos-2012-home-neymar-11",
    "code": "JD-NRM-020",
    "title": "Santos FC 2012 Home Jersey (Neymar Jr #11) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-20-santos-2012-home-neymar-11.jpeg"
    ],
    "description": "Classic white Santos shirt with Banco BMG front logo and Neymar Jr #11 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-ac-milan-2014-away-kaka-22",
    "code": "JD-NRM-021",
    "title": "AC Milan 2013/14 Away Jersey (Kaka #22) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-21-ac-milan-2014-away-kaka-22.jpeg"
    ],
    "description": "White Milan away shirt with red-and-black chest band, Fly Emirates, and Kaka' #22 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-germany-euro-2024-away-kroos-8",
    "code": "JD-NRM-022",
    "title": "Germany Euro 2024 Away Jersey (Kroos #8) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-22-germany-euro-2024-away-kroos-8.jpeg"
    ],
    "description": "Pink-to-purple gradient geometric DFB away shirt with Kroos #8 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-chelsea-2012-ucl-home-drogba-11",
    "code": "JD-NRM-023",
    "title": "Chelsea 2011/12 UCL Home Jersey (Drogba #11) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-23-chelsea-2012-ucl-home-drogba-11.jpeg"
    ],
    "description": "Royal blue tonal-hoop Chelsea shirt with Samsung sponsor and Drogba #11 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-juventus-2019-home-ronaldo-7",
    "code": "JD-NRM-024",
    "title": "Juventus 2019/20 Home Jersey (Ronaldo #7) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-24-juventus-2019-home-ronaldo-7.jpeg"
    ],
    "description": "Split white-and-black Juve home shirt with pink center stripe, Jeep print, and Ronaldo #7 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-portugal-2004-away-t90-ronaldo-17",
    "code": "JD-NRM-025",
    "title": "Portugal 2004 Away Total 90 Jersey (C. Ronaldo #17) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-25-portugal-2004-away-t90-ronaldo-17.jpeg"
    ],
    "description": "White-and-gold monogram Total 90 Portugal away shirt with C. Ronaldo #17 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-real-madrid-2009-home-ronaldo-9",
    "code": "JD-NRM-026",
    "title": "Real Madrid 2009/10 Home Jersey (Ronaldo #9) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-26-real-madrid-2009-home-ronaldo-9.jpeg"
    ],
    "description": "White Bernabeu home shirt with gold piping, Bwin chest print, and Ronaldo #9 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-barcelona-2425-away-mint-pedri-8",
    "code": "JD-NRM-027",
    "title": "FC Barcelona 2024/25 Away Mint Jersey (Pedri #8) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-27-barcelona-2425-away-mint-pedri-8.jpeg"
    ],
    "description": "Mint-aqua Barca away shirt with navy/red side panels, Spotify cresting, and Pedri #8 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-liverpool-2526-home-salah-11",
    "code": "JD-NRM-028",
    "title": "Liverpool 2025/26 Home Jersey (M. Salah #11) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-28-liverpool-2526-home-salah-11.jpeg"
    ],
    "description": "Crimson Liverpool home shirt with white piping, Standard Chartered print, and M. Salah #11 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-arsenal-2526-third-gold-saka-7",
    "code": "JD-NRM-029",
    "title": "Arsenal 2025/26 Third Gold Jersey (Saka #7) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-29-arsenal-2526-third-gold-saka-7.jpeg"
    ],
    "description": "Gold diagonal-wave Gunners third shirt with maroon trim and Saka #7 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-chelsea-2013-away-sash-hazard-17",
    "code": "JD-NRM-030",
    "title": "Chelsea 2012/13 Away White Sash Jersey (Hazard #17) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-30-chelsea-2013-away-sash-hazard-17.jpeg"
    ],
    "description": "White Chelsea away shirt with diagonal sky-blue sash, Samsung print, and Hazard #17 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-santos-2012-away-striped-neymar-11",
    "code": "JD-NRM-031",
    "title": "Santos FC 2012 Away Striped Jersey (Neymar Jr #11) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-31-santos-2012-away-striped-neymar-11.jpeg"
    ],
    "description": "Black-and-white vertical striped Santos shirt with Banco BMG and Neymar Jr #11 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-uruguay-2026-away-valverde-15",
    "code": "JD-NRM-032",
    "title": "Uruguay 2026 Away Jersey (F. Valverde #15) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-32-uruguay-2026-away-valverde-15.jpeg"
    ],
    "description": "Black Uruguay away shirt with cobalt radial sun graphic, centered AUF crest, and F. Valverde #15 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-psg-2425-home-dembele-10",
    "code": "JD-NRM-033",
    "title": "PSG 2024/25 Home Jersey (O. Dembélé #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/normal-33-psg-2425-home-dembele-10.jpeg"
    ],
    "description": "Royal blue Paris home shirt with classic red-and-white Hechter center stripe and O. Dembélé #10 back print.",
    "fabric": "155 GSM Breathable Everyday Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "dupes-portugal-2026-away-ronaldo-7",
    "code": "JD-DUP-001",
    "title": "Portugal 2026 Away Ice-Aqua Jersey (Ronaldo #7) — Dupe Edition",
    "tier": "DUPES",
    "category": "jerseys",
    "price": 600,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.49.jpeg",
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.48.jpeg"
    ],
    "description": "Ice-aqua abstract wave Portugal away shirt with centered crest, teal side panels, and Ronaldo #7 back print.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "dupes-real-madrid-2012-gold-polo-ronaldo-7",
    "code": "JD-DUP-002",
    "title": "Real Madrid 2011/12 Home Gold Polo (Ronaldo #7) — Dupe Edition",
    "tier": "DUPES",
    "category": "jerseys",
    "price": 600,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.50 (2).jpeg",
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.50 (1).jpeg"
    ],
    "description": "Iconic white Madrid polo-collar kit with gold 3-stripes, Bwin chest print, and gold Ronaldo #7 back print.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "dupes-japan-zoro-anime-white",
    "code": "JD-DUP-003",
    "title": "Japan Special Edition Zoro Anime White Jersey — Dupe Edition",
    "tier": "DUPES",
    "category": "jerseys",
    "price": 600,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.50.jpeg"
    ],
    "description": "White Japan graphic shirt with burgundy sleeve pattern and bold monochrome Zoro sword-art illustration.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "dupes-japan-black-ink-dragon-white",
    "code": "JD-DUP-004",
    "title": "Japan Special Edition Black Ink Dragon Jersey — Dupe Edition",
    "tier": "DUPES",
    "category": "jerseys",
    "price": 600,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.52 (1).jpeg"
    ],
    "description": "Crisp white Japan jersey featuring black shoulder stripes and sumi-e ink dragon artwork.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "dupes-japan-blue-dragon-white",
    "code": "JD-DUP-005",
    "title": "Japan Special Edition Blue Dragon White Jersey — Dupe Edition",
    "tier": "DUPES",
    "category": "jerseys",
    "price": 600,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.52.jpeg",
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.51.jpeg"
    ],
    "description": "White-and-slate Japan graphic shirt featuring a cobalt blue dragon print across the front and sleeves.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "dupes-real-madrid-2526-home-mbappe-10",
    "code": "JD-DUP-006",
    "title": "Real Madrid 2025/26 Home Jersey (Mbappé #10) — Dupe Edition",
    "tier": "DUPES",
    "category": "jerseys",
    "price": 600,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.54.jpeg",
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.53.jpeg"
    ],
    "description": "White Madrid home shirt with navy collar, crimson shoulder stripes, Emirates Fly Better, and Mbappé #10 back print.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "dupes-real-madrid-black-dragon-polo",
    "code": "JD-DUP-007",
    "title": "Real Madrid Special Edition Black Dragon Polo — Dupe Edition",
    "tier": "DUPES",
    "category": "jerseys",
    "price": 600,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.55 (2).jpeg",
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.54 (1).jpeg"
    ],
    "description": "Black polo-collar Madrid jersey with contrast white collar, tonal dragon jacquard, and white sleeve dragon artwork.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "dupes-real-madrid-2627-away-green-mbappe-10",
    "code": "JD-DUP-008",
    "title": "Real Madrid 2026/27 Away Forest Green Jersey (Mbappé #10) — Dupe Edition",
    "tier": "DUPES",
    "category": "jerseys",
    "price": 600,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.55 (1).jpeg",
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.55.jpeg"
    ],
    "description": "Forest green geometric-knit Madrid away shirt with crisp white trim and Mbappé #10 back print.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "dupes-ac-milan-2007-athens-ls-maldini-3",
    "code": "JD-DUP-009",
    "title": "AC Milan 2007 Athens Final Long Sleeve (Maldini #3) — Dupe Edition",
    "tier": "DUPES",
    "category": "jerseys",
    "price": 600,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.56 (1).jpeg",
      "/products/Dupes/WhatsApp Image 2026-12-12 at 21.50.56.jpeg"
    ],
    "description": "White 2007 Champions League Final long sleeve with gold Athens chest embroidery, Bwin print, and Maldini #3 back print.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-japan-2026-special-striped-trefoil",
    "code": "JD-NRM-034",
    "title": "Japan 2026 Special Striped Trefoil Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.12 (1).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.10.jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-real-madrid-2526-third-green",
    "code": "JD-NRM-035",
    "title": "Real Madrid 25/26 Third Forest Green Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.13.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.11 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-chelsea-2526-home-collar",
    "code": "JD-NRM-036",
    "title": "Chelsea 25/26 Home Collar Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.11 (2).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.14.jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-juventus-2526-home-jeep",
    "code": "JD-NRM-037",
    "title": "Juventus 25/26 Home Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.11.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.12.jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-barcelona-2425-away-mint",
    "code": "JD-NRM-038",
    "title": "FC Barcelona 24/25 Mint Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.12 (2).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.18 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-juventus-pink-heritage-jeep",
    "code": "JD-NRM-039",
    "title": "Juventus Pink Heritage Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.22.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.13 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-bayern-munich-2526-home",
    "code": "JD-NRM-040",
    "title": "FC Bayern Munich 25/26 Home Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.13 (2).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.19 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-liverpool-2526-away-white",
    "code": "JD-NRM-041",
    "title": "Liverpool 25/26 Away White Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.19.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.15 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-liverpool-2526-third-black",
    "code": "JD-NRM-042",
    "title": "Liverpool 25/26 Third Black/Purple Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.15.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.19 (2).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-inter-milan-2526-home",
    "code": "JD-NRM-043",
    "title": "Inter Milan 25/26 Home Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.17.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.23 (2).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-ac-milan-2526-away-white",
    "code": "JD-NRM-044",
    "title": "AC Milan 25/26 Away White Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.18 (2).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.23 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-barcelona-2526-home",
    "code": "JD-NRM-045",
    "title": "FC Barcelona 25/26 Home Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.18.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.20.jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-inter-miami-2526-away-white",
    "code": "JD-NRM-046",
    "title": "Inter Miami 25/26 Away White Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.21.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.23.jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-barcelona-2526-kobe-black",
    "code": "JD-NRM-047",
    "title": "FC Barcelona 25/26 Kobe Black Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.24 (1).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.24.jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-bayern-munich-2425-oktoberfest-kane-9",
    "code": "JD-NRM-048",
    "title": "FC Bayern Munich 24/25 Geometric Jersey (Kane #9) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.24 (2).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.22.25.jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-santos-2025-home-neymar-10",
    "code": "JD-NRM-049",
    "title": "Santos FC 2025 Home Jersey (Neymar Jr #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.04 (1).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.04.jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-real-madrid-2526-green-ls-bellingham-5",
    "code": "JD-NRM-050",
    "title": "Real Madrid 25/26 Forest Green Long Sleeve (Bellingham #5) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.05.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.06.jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-argentina-2026-home-ls-messi-10",
    "code": "JD-NRM-051",
    "title": "Argentina 2026 Home Long Sleeve (Messi #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.06 (1).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.06 (2).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-psg-jordan-2018-black-ls-neymar-10",
    "code": "JD-NRM-052",
    "title": "PSG x Jordan 2018/19 Black Long Sleeve (Neymar Jr #10) — Normal Retro",
    "tier": "NORMAL",
    "category": "retros",
    "price": 1000,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.07 (1).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.07.jpeg"
    ],
    "description": "Classic archive retro kit in Normal Edition with crisp cresting and breathable match polyester.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-real-madrid-2526-burgundy-mbappe-10",
    "code": "JD-NRM-053",
    "title": "Real Madrid 25/26 Burgundy Jersey (Mbappé #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.09.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.08 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-barcelona-2526-teal-split-fermin-7",
    "code": "JD-NRM-054",
    "title": "FC Barcelona 25/26 Teal Split Jersey (Fermín #7) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.08 (2).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.08 (3).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-barcelona-2526-teal-split-raphinha-11",
    "code": "JD-NRM-055",
    "title": "FC Barcelona 25/26 Teal Split Jersey (Raphinha #11) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.08 (2).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.09 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-al-nassr-2526-white-ls-ronaldo-7",
    "code": "JD-NRM-056",
    "title": "Al-Nassr 25/26 White/Gold Long Sleeve (Ronaldo #7) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.10.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.09 (2).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-arsenal-2526-maroon-polo",
    "code": "JD-NRM-057",
    "title": "Arsenal 25/26 Maroon Polo Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.10 (2).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.10 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-argentina-2026-away-black-messi-10",
    "code": "JD-NRM-058",
    "title": "Argentina 2026 Away Black Jersey (Messi #10) — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.11 (2).jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.11 (3).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "normal-liverpool-2526-away-axa-white",
    "code": "JD-NRM-059",
    "title": "Liverpool 25/26 Away White Polo Jersey — Normal Edition",
    "tier": "NORMAL",
    "category": "jerseys",
    "price": 800,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.11.jpeg",
      "/products/normal/WhatsApp Image 2026-12-13 at 11.29.11 (1).jpeg"
    ],
    "description": "Current-season matchday jersey in Normal Edition with breathable polyester knit and clean cresting.",
    "fabric": "150 GSM Lightweight Match Polyester",
    "fit": "Standard Regular Fit",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-tf-pink-white",
    "code": "JD-BOT-002",
    "title": "Nike Mercurial Vapor 16 Pro TF — Pink/White",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.33 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.34.jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-tf-volt-white",
    "code": "JD-BOT-003",
    "title": "Adidas F50 League TF — Volt/White",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.35 (1).jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-phantom-gx-2-tf-blue-white",
    "code": "JD-BOT-004",
    "title": "Nike Phantom GX 2 Academy TF — Blue/White/Pink",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.35.jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-15-tf-orange",
    "code": "JD-BOT-005",
    "title": "Nike Mercurial Vapor 15 TF — Total Orange",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.36.jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-phantom-gx-2-tf-pink-white",
    "code": "JD-BOT-006",
    "title": "Nike Phantom GX 2 TF — Hyper Pink/White",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.37.jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-tf-crimson",
    "code": "JD-BOT-007",
    "title": "Nike Mercurial Vapor 16 TF — Crimson/Silver",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.38 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.38.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.39.jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-tf-mint-green",
    "code": "JD-BOT-008",
    "title": "Adidas F50 League TF — Mint/Green",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.40 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.40.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.42.jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-tf-solar-yellow-pink",
    "code": "JD-BOT-009",
    "title": "Adidas F50 League TF — Solar Yellow/Pink",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.42 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.43.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.41.jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-tf-glacier-blue",
    "code": "JD-BOT-010",
    "title": "Nike Mercurial Vapor TF — Glacier Blue/Pink",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.44 (1).jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-tf-lilac-white",
    "code": "JD-BOT-011",
    "title": "Nike Mercurial Vapor TF — Lilac/White",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.44.jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-tf-volt-white",
    "code": "JD-BOT-012",
    "title": "Nike Mercurial Vapor TF — Volt/White",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.45.jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-15-tf-crimson-black",
    "code": "JD-BOT-013",
    "title": "Nike Mercurial Vapor 15 TF — Crimson/Black",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.46 (1).jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-tf-hyper-pink",
    "code": "JD-BOT-014",
    "title": "Nike Mercurial Vapor 16 TF — Hyper Pink",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.46.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.46 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.46 (3).jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-tf-solar-yellow-black",
    "code": "JD-BOT-015",
    "title": "Adidas F50 League TF — Solar Yellow/Black",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.51 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.51 (2).jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-phantom-gx-2-tf-cream-black",
    "code": "JD-BOT-016",
    "title": "Nike Phantom GX 2 TF — Cream/Black/Volt",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "trainer",
    "price": 4000,
    "isNewDrop": true,
    "isFeatured": false,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.52 (1).jpeg"
    ],
    "description": "Low-cut turf/trainer football boot engineered with multi-directional rubber studs for 7v7 cages and artificial grass.",
    "fabric": "Engineered Mesh/Synthetic + TF Rubber Outsole",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-phantom-gx-2-elite-fg-glacier-blue",
    "code": "JD-BOT-017",
    "title": "Nike Phantom GX 2 Elite FG — Glacier Blue",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.05.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.06 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.06.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-white-orange",
    "code": "JD-BOT-018",
    "title": "Nike Mercurial Vapor 16 Elite FG — White/Orange",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.07 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.10.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.11 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.12.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-purple",
    "code": "JD-BOT-019",
    "title": "Nike Mercurial Vapor 16 Elite FG — Purple/White",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.07 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.09.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.13.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-volt-pink",
    "code": "JD-BOT-020",
    "title": "Nike Mercurial Vapor 16 Elite FG — Volt/Pink",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.07.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-white-pink",
    "code": "JD-BOT-021",
    "title": "Nike Mercurial Vapor 16 Elite FG — White/Pink",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.08.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.58 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.59 (3).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-volt-black",
    "code": "JD-BOT-022",
    "title": "Nike Mercurial Vapor 16 Elite FG — Volt/Black",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.10 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.11.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.53.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-kobe-elite-fg-charcoal",
    "code": "JD-BOT-023",
    "title": "Nike Mercurial Vapor 16 x Kobe Elite FG — Charcoal/White",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.13 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.13 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.15.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-24-ft-elite-fg-white-gold",
    "code": "JD-BOT-024",
    "title": "Adidas Predator 24 Fold-Over Tongue Elite FG — White/Gold",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.15 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-black-ice",
    "code": "JD-BOT-025",
    "title": "Nike Mercurial Vapor 16 Elite FG — Black/Ice Blue",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.17.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.16.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-elite-fg-ice-blue-purple",
    "code": "JD-BOT-026",
    "title": "Adidas F50 Elite FG — Ice Blue/Purple",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.19.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.20.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.27 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-25-elite-fg-lucid-pink",
    "code": "JD-BOT-027",
    "title": "Adidas Predator 25 Elite FG — Lucid Pink/Black",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.21 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.21.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.23.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-elite-laceless-fg-black-flame",
    "code": "JD-BOT-028",
    "title": "Adidas F50 Elite Laceless FG — Black/Flame",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.29 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.29.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.23 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-25-ft-elite-fg-white-pink",
    "code": "JD-BOT-029",
    "title": "Adidas Predator 25 Fold-Over Tongue Elite FG — White/Pink/Black",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.23 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.27 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.28.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-24-ft-elite-fg-black-white-red",
    "code": "JD-BOT-030",
    "title": "Adidas Predator 24 Fold-Over Tongue Elite FG — Black/White/Red",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.25 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-elite-fg-pink-purple-orange",
    "code": "JD-BOT-031",
    "title": "Adidas F50 Elite FG — Pink/Purple/Orange",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.26.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.25.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.29 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-24-elite-fg-white-sky",
    "code": "JD-BOT-032",
    "title": "Adidas Predator 24 Elite FG — White/Sky Blue",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.27.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-phantom-gx-2-elite-fg-white-multicolor",
    "code": "JD-BOT-033",
    "title": "Nike Phantom GX 2 Elite FG — White/Multicolor Knit",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.47 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.48.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.49 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.49.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-white-pink-grad",
    "code": "JD-BOT-034",
    "title": "Nike Mercurial Vapor 16 Elite FG — White/Pink Gradient",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.47.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-crimson-gold",
    "code": "JD-BOT-035",
    "title": "Nike Mercurial Vapor 16 Elite FG — Crimson/Gold",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.50 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.50.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.51.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-sky-orange",
    "code": "JD-BOT-036",
    "title": "Nike Mercurial Vapor 16 Elite FG — Sky Blue/Orange",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.56.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.54 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.08.57 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-25-laceless-elite-fg-white-pink",
    "code": "JD-BOT-037",
    "title": "Adidas Predator 25 Laceless Elite FG — White/Pink/Blue",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.48.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-25-elite-fg-ice-blue-silver",
    "code": "JD-BOT-038",
    "title": "Adidas Predator 25 Elite FG — Ice Blue/Silver",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.50 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-25-elite-fg-black-white-red",
    "code": "JD-BOT-039",
    "title": "Adidas Predator 25 Elite FG — Black/White/Red",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.50.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-25-elite-fg-royal-blue-flame",
    "code": "JD-BOT-040",
    "title": "Adidas Predator 25 Elite FG — Royal Blue/Flame",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.52 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.59 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.58.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-25-elite-fg-coral-pink",
    "code": "JD-BOT-041",
    "title": "Adidas Predator 25 Elite FG — Coral Pink/Black",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.53 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.53 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.55 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-elite-fg-blush-pink",
    "code": "JD-BOT-042",
    "title": "Adidas F50 Elite FG — Blush Pink/White",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.56 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.45 (3).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.45.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-elite-fg-white-solar-orange",
    "code": "JD-BOT-043",
    "title": "Adidas F50 Elite FG — White/Solar Orange",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.57.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-24-ft-elite-fg-white-black-red",
    "code": "JD-BOT-044",
    "title": "Adidas Predator 24 Fold-Over Tongue Elite FG — White/Black/Red",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.59.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.19.58 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mizuno-morelia-neo-4-beta-white-gold",
    "code": "JD-BOT-045",
    "title": "Mizuno Morelia Neo IV Beta Elite FG — White/Gold/Neon",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.00.jpeg",
      "/products/Boots/boots.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mizuno-morelia-neo-4-elite-fg-black-neon",
    "code": "JD-BOT-046",
    "title": "Mizuno Morelia Neo IV Elite FG — Black/Neon",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.37.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.36.jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.37 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mizuno-morelia-neo-4-elite-fg-navy-green",
    "code": "JD-BOT-047",
    "title": "Mizuno Morelia Neo IV Elite FG — Navy/Green",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.38 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.37 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.38 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mizuno-morelia-neo-4-elite-fg-ice-coral",
    "code": "JD-BOT-048",
    "title": "Mizuno Morelia Neo IV Elite FG — Ice Blue/Coral",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.40 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.39 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.39 (2).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-tiempo-legend-10-elite-fg-white-gold",
    "code": "JD-BOT-049",
    "title": "Nike Tiempo Legend 10 Elite FG — White/Metallic Gold",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.40 (3).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.41 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.41 (2).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mizuno-morelia-neo-4-elite-fg-white-crimson",
    "code": "JD-BOT-050",
    "title": "Mizuno Morelia Neo IV Elite FG — White/Crimson",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.40.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-phantom-gx-2-elite-fg-crimson-black",
    "code": "JD-BOT-051",
    "title": "Nike Phantom GX 2 Elite FG — Crimson/Black",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.42 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.42 (3).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.43.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-hyper-pink",
    "code": "JD-BOT-052",
    "title": "Nike Mercurial Vapor 16 Elite FG — Hyper Pink/Black",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.44 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.43 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.44 (2).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-predator-25-elite-fg-mint-white",
    "code": "JD-BOT-053",
    "title": "Adidas Predator 25 Elite FG — Mint/White",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.45 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.45 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.46 (1).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-mercurial-vapor-16-elite-fg-emerald-gold",
    "code": "JD-BOT-054",
    "title": "Nike Mercurial Vapor 16 Elite FG — Emerald Green/Gold",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.46 (2).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.47 (1).jpeg",
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.47.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-elite-laceless-fg-neon-purple",
    "code": "JD-BOT-055",
    "title": "Adidas F50 Elite Laceless FG — Neon Green/Purple",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.52 (2).jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  },
  {
    "id": "boot-adidas-f50-elite-fg-sky-neon",
    "code": "JD-BOT-056",
    "title": "Adidas F50 Elite FG — Sky Blue/Neon",
    "tier": "BOOTS",
    "category": "boots",
    "bootGrade": "elite",
    "price": 4500,
    "isNewDrop": true,
    "isFeatured": true,
    "images": [
      "/products/Boots/WhatsApp Image 2026-12-13 at 19.20.53.jpeg"
    ],
    "description": "Pro-spec Firm-Ground (FG) football boot with responsive soleplate traction and micro-textured upper.",
    "fabric": "Textured Synthetic Knit + FG TPU Soleplate",
    "fit": "True to UK Boot Size",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ]
  }
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
