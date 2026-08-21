export const initialCategories = [
  {
    id: 'cat-clothing',
    name: 'Clothing & Apparel',
    slug: 'clothing',
    description: 'Bespoke Eastern & Western luxury apparel crafted with premium fabric and timeless cuts.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
    count: 28,
    subcategories: ['Gents Kurta & Suits', 'Ladies Pret & Silk', 'Outerwear', 'Formal Accessories']
  },
  {
    id: 'cat-watches',
    name: 'Luxury Watches',
    slug: 'watches',
    description: 'Precision horology, automatic movements, sapphire dials and handcrafted leather chronographs.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop',
    count: 19,
    subcategories: ['Automatic Chronographs', 'Minimalist Dress Watches', 'Ceramic Timepieces', 'Straps']
  },
  {
    id: 'cat-accessories',
    name: 'Mobile & Tech Accessories',
    slug: 'mobile-accessories',
    description: 'High-performance GaN rapid chargers, wireless earbuds, magnetic power banks and leather sleeves.',
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?q=80&w=800&auto=format&fit=crop',
    count: 34,
    subcategories: ['Wireless Audio', 'GaN Fast Chargers', 'MagSafe Accessories', 'Shockproof Cases']
  },
  {
    id: 'cat-herbal',
    name: 'Herbal & Organic Wellness',
    slug: 'herbal-products',
    description: 'Pure Himalayan organic extracts, cold-pressed black seed oils, saffron elixirs and herbal remedies.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=800&auto=format&fit=crop',
    count: 22,
    subcategories: ['Pure Himalayan Shilajit', 'Saffron & Honey Elixirs', 'Organic Hair Oils', 'Herbal Teas']
  }
];

export const initialProducts = [
  {
    id: 'prod-watch-01',
    name: 'Aethelgard Chronograph Royal Sapphire',
    slug: 'aethelgard-chronograph-royal-sapphire',
    category: 'watches',
    categoryName: 'Luxury Watches',
    subcategory: 'Automatic Chronographs',
    price: 18500,
    originalPrice: 24000,
    discountPercent: 23,
    rating: 4.9,
    reviewCount: 84,
    stock: 14,
    gender: 'Unisex',
    featured: true,
    badge: 'Best Seller',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Crafted with genuine Japanese Miyota automatic movement, scratch-resistant sapphire crystal and Italian top-grain calfskin leather strap.',
    description: 'The Aethelgard Royal Sapphire represents the pinnacle of accessible luxury horology. Encased in 316L medical-grade stainless steel with hand-brushed chamfers and polished bezels, this timepiece is water-resistant up to 50 meters and features luminous Super-LumiNova markers for night visibility.',
    specifications: {
      'Movement': 'Miyota Automatic (42-Hour Reserve)',
      'Case Diameter': '41 mm',
      'Glass': 'Double-Domed AR Sapphire Crystal',
      'Water Resistance': '5 ATM / 50M',
      'Strap Material': 'Italian Full-Grain Leather (Quick Release)',
      'Warranty': '2 Years Official International Warranty'
    },
    inStock: true
  },
  {
    id: 'prod-watch-02',
    name: 'Vanguard Obsidian Skeleton Automatic',
    slug: 'vanguard-obsidian-skeleton-automatic',
    category: 'watches',
    categoryName: 'Luxury Watches',
    subcategory: 'Automatic Chronographs',
    price: 26500,
    originalPrice: 32000,
    discountPercent: 17,
    rating: 5.0,
    reviewCount: 42,
    stock: 8,
    gender: 'Gents',
    featured: true,
    badge: 'Limited Edition',
    images: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Open-worked skeleton dial exposing high-frequency gear trains with custom matte black PVD coating.',
    description: 'An architectural masterpiece for the wrist. The Vanguard Obsidian features exposed mechanical gears visible through anti-reflective sapphire crystal front and exhibition caseback.',
    specifications: {
      'Movement': 'Custom Skeleton Automatic Calibre 8N24',
      'Case Diameter': '42.5 mm',
      'Glass': 'Triple-Coated Sapphire',
      'Water Resistance': '10 ATM / 100M',
      'Strap': 'Solid Link Stainless Steel with Butterfly Clasp',
      'Warranty': '3 Years Warranty'
    },
    inStock: true
  },
  {
    id: 'prod-cloth-01',
    name: 'Imperial Raw Silk Embroidered Kurta Set',
    slug: 'imperial-raw-silk-embroidered-kurta-set',
    category: 'clothing',
    categoryName: 'Clothing & Apparel',
    subcategory: 'Gents Kurta & Suits',
    price: 9800,
    originalPrice: 12500,
    discountPercent: 22,
    rating: 4.8,
    reviewCount: 112,
    stock: 25,
    gender: 'Gents',
    featured: true,
    badge: 'Trending',
    images: [
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Pure handwoven raw silk kurta paired with tailored raw silk trousers, featuring intricate tilla embroidery along collar and cuffs.',
    description: 'A signature celebratory ensemble designed for high-profile gatherings and weddings. Hand-selected breathable raw silk that offers comfortable structure and a subtle natural sheen.',
    specifications: {
      'Fabric': '100% Handloom Raw Silk',
      'Embroidery': 'Subtle Antique Gold Tilla Threadwork',
      'Fit': 'Tailored Slim Fit',
      'Care': 'Dry Clean Only',
      'Included': 'Kurta + Matching Silk Trouser'
    },
    inStock: true
  },
  {
    id: 'prod-cloth-02',
    name: 'Noor-e-Kashmir Pure Pashmina Stole & Pret Gown',
    slug: 'noor-e-kashmir-pure-pashmina-stole-pret-gown',
    category: 'clothing',
    categoryName: 'Clothing & Apparel',
    subcategory: 'Ladies Pret & Silk',
    price: 14500,
    originalPrice: 18000,
    discountPercent: 19,
    rating: 4.9,
    reviewCount: 67,
    stock: 12,
    gender: 'Ladies',
    featured: true,
    badge: 'Exclusive',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Authentic pure Pashmina hand-spun shawl paired with an emerald green structured pure silk flared gown.',
    description: 'Handcrafted by generational artisans in the Northern valleys, this set combines delicate hand-needle sozni embroidery with flowing heavy silk silhouette.',
    specifications: {
      'Shawl Fabric': '100% Grade-A Pure Pashmina Wool',
      'Gown Fabric': 'Pure Mulberry Silk 80g',
      'Craft': 'Traditional Kashmiri Sozni Needlework',
      'Care': 'Specialist Dry Clean'
    },
    inStock: true
  },
  {
    id: 'prod-acc-01',
    name: 'AuraSound Pro ANC Wireless Earbuds with Spatial Audio',
    slug: 'aurasound-pro-anc-wireless-earbuds',
    category: 'mobile-accessories',
    categoryName: 'Mobile & Tech Accessories',
    subcategory: 'Wireless Audio',
    price: 6800,
    originalPrice: 9500,
    discountPercent: 28,
    rating: 4.8,
    reviewCount: 156,
    stock: 45,
    gender: 'Unisex',
    featured: true,
    badge: 'Hot Deal',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Hybrid 42dB Active Noise Cancellation with dual beryllium diaphragm drivers and 36-hour total battery life.',
    description: 'Immerse yourself in concert-hall acoustic clarity. AuraSound Pro features low-latency gaming mode (38ms), quad-mic ENC for crystal-clear phone calls, and IPX7 water resistance.',
    specifications: {
      'Driver Size': '12mm Custom Beryllium Diaphragm',
      'Noise Cancellation': 'Hybrid ANC (-42dB) + Transparency Mode',
      'Battery Life': '8.5 Hours (Earbuds) / 36 Hours (Case)',
      'Charging': 'USB-C Fast Charge + Qi Wireless',
      'Bluetooth': 'v5.3 with AAC / LDAC HD Audio',
      'Warranty': '1 Year Full Replacement'
    },
    inStock: true
  },
  {
    id: 'prod-acc-02',
    name: 'HyperCharge 100W GaN 4-Port Rapid Desktop Station',
    slug: 'hypercharge-100w-gan-4-port-rapid-charger',
    category: 'mobile-accessories',
    categoryName: 'Mobile & Tech Accessories',
    subcategory: 'GaN Fast Chargers',
    price: 5200,
    originalPrice: 6500,
    discountPercent: 20,
    rating: 4.9,
    reviewCount: 89,
    stock: 30,
    gender: 'Unisex',
    featured: false,
    badge: 'Must Have',
    images: [
      'https://images.unsplash.com/photo-1622445262464-84b1456045b6?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Gallium Nitride (GaN III) fast-charging block capable of charging MacBook Pro, iPad, iPhone, and Android simultaneously.',
    description: 'Compact, powerful, and cool-running. Delivers intelligent power allocation across 3x USB-C PD 3.0 ports and 1x USB-A QC 4.0 port with surge protection.',
    specifications: {
      'Max Power Output': '100W Power Delivery',
      'Ports': '3x USB-C + 1x USB-A',
      'Technology': 'Navitas GaNFast III Chipset',
      'Protection': 'Over-current, over-voltage, temperature monitoring',
      'Compatibility': 'Laptops, Tablets, Phones, Drones'
    },
    inStock: true
  },
  {
    id: 'prod-herb-01',
    name: 'Gilgit Himalayan Gold Shilajit Resin (50g Pure Grade)',
    slug: 'gilgit-himalayan-gold-shilajit-resin-50g',
    category: 'herbal-products',
    categoryName: 'Herbal & Organic Wellness',
    subcategory: 'Pure Himalayan Shilajit',
    price: 4500,
    originalPrice: 6000,
    discountPercent: 25,
    rating: 4.9,
    reviewCount: 230,
    stock: 55,
    gender: 'Unisex',
    featured: true,
    badge: '100% Organic',
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: '100% pure mountain-harvested Shilajit resin containing over 85+ bioavailable trace minerals and 70% fulvic acid.',
    description: 'Sourced from the pristine elevations of Skardu and Hunza at 18,000+ feet altitude. Purified traditionally using sun-dried herbal filtration with zero heavy metals or artificial additives. Lab-certified purity.',
    specifications: {
      'Origin': 'Skardu, Karakoram Range, Pakistan',
      'Fulvic Acid': '72.4% Verified Lab Content',
      'Net Weight': '50 Grams in UV-Protected Violet Glass',
      'Dosage Spoon': 'Pure Stainless Steel Measuring Spoon Included',
      'Shelf Life': '3 Years'
    },
    inStock: true
  },
  {
    id: 'prod-herb-02',
    name: 'Kashmiri Organic Saffron & Raw Sidr Honey Elixir',
    slug: 'kashmiri-organic-saffron-sidr-honey-elixir',
    category: 'herbal-products',
    categoryName: 'Herbal & Organic Wellness',
    subcategory: 'Saffron & Honey Elixirs',
    price: 3800,
    originalPrice: 4800,
    discountPercent: 21,
    rating: 4.8,
    reviewCount: 94,
    stock: 28,
    gender: 'Unisex',
    featured: false,
    badge: 'Lab Tested',
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Super-Negin Grade 1 Kashmiri Saffron steeped in unpasteurized wild Sidr Honey from Karak berry blossoms.',
    description: 'An ancient restorative powerhouse. Sidr Honey is celebrated worldwide for its high antibacterial and enzyme profile, combined with the mood-lifting and antioxidant qualities of pure Saffron.',
    specifications: {
      'Honey Source': 'Wild Sidr (Ziziphus) from Potohar & Karak Valleys',
      'Saffron Grade': 'Kashmiri Super Negin (Crocin > 240)',
      'Purity': '100% Raw, Unheated, Unfiltered',
      'Volume': '400g'
    },
    inStock: true
  },
  {
    id: 'prod-watch-03',
    name: 'Monaco Vintage Heritage Tachymeter Dial',
    slug: 'monaco-vintage-heritage-tachymeter-dial',
    category: 'watches',
    categoryName: 'Luxury Watches',
    subcategory: 'Minimalist Dress Watches',
    price: 15900,
    originalPrice: 19500,
    discountPercent: 18,
    rating: 4.7,
    reviewCount: 38,
    stock: 19,
    gender: 'Gents',
    featured: false,
    badge: 'Classic',
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Retro panda dial chronograph with sunburst sub-dials and handmade suede leather strap.',
    description: 'Inspired by 1960s motorsport timekeepers. Featuring high-precision quartz split-second chronograph with sweeping mechanical reset.',
    specifications: {
      'Movement': 'Seiko VK64 Meca-Quartz Hybrid',
      'Case Diameter': '39.5 mm',
      'Thickness': '11.8 mm',
      'Glass': 'Domed K1 Mineral with Anti-Reflective Coating'
    },
    inStock: true
  },
  {
    id: 'prod-cloth-03',
    name: 'Executive Italian Wool Prince of Wales Blazer',
    slug: 'executive-italian-wool-prince-of-wales-blazer',
    category: 'clothing',
    categoryName: 'Clothing & Apparel',
    subcategory: 'Outerwear',
    price: 18900,
    originalPrice: 24500,
    discountPercent: 23,
    rating: 4.9,
    reviewCount: 51,
    stock: 11,
    gender: 'Gents',
    featured: false,
    badge: 'Premium Wool',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Super 120s Italian virgin wool tailored blazer with half-canvas interior construction and horn buttons.',
    description: 'Designed for the modern executive. Uncompromising drape, natural stretch, and lightweight breathability suitable for all-season corporate styling.',
    specifications: {
      'Fabric': '100% Super 120s Virgin Wool (Biella, Italy)',
      'Lining': 'Bemberg Cupro Breathable Lining',
      'Lapel': 'Notch Lapel 3.25"',
      'Vents': 'Dual Side Vents'
    },
    inStock: true
  },
  {
    id: 'prod-acc-03',
    name: 'MagVault 10000mAh Ultra-Slim MagSafe Power Bank',
    slug: 'magvault-10000mah-ultra-slim-magsafe-powerbank',
    category: 'mobile-accessories',
    categoryName: 'Mobile & Tech Accessories',
    subcategory: 'MagSafe Accessories',
    price: 4200,
    originalPrice: 5500,
    discountPercent: 24,
    rating: 4.8,
    reviewCount: 77,
    stock: 35,
    gender: 'Unisex',
    featured: false,
    badge: 'Travel Pick',
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Aviation-grade aluminum body with 15W wireless magnetic locking and 22.5W bidirectional fast charging.',
    description: 'Snap on and power up effortlessly. Strong N52 neodymium magnets hold tight to iPhone 12/13/14/15/16 series and Qi-compatible devices.',
    specifications: {
      'Capacity': '10,000 mAh High-Density Lithium Polymer',
      'Wireless Output': '15W Fast Magnetic Wireless',
      'Wired Output': '22.5W USB-C PD / QC 3.0',
      'Thickness': 'Only 13.5 mm'
    },
    inStock: true
  },
  {
    id: 'prod-herb-03',
    name: 'Organic Cold-Pressed Kalonji (Black Seed) Oil (250ml)',
    slug: 'organic-cold-pressed-kalonji-black-seed-oil',
    category: 'herbal-products',
    categoryName: 'Herbal & Organic Wellness',
    subcategory: 'Organic Hair Oils',
    price: 1850,
    originalPrice: 2300,
    discountPercent: 20,
    rating: 4.9,
    reviewCount: 310,
    stock: 90,
    gender: 'Unisex',
    featured: false,
    badge: 'Extra Virgin',
    images: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=800&auto=format&fit=crop'
    ],
    shortDesc: 'Single-origin Ethiopian Nigella Sativa seeds cold pressed once to retain maximum Thymoquinone (TQ) content.',
    description: 'Renowned as the remedy for everything except death. Rich in essential omega fatty acids, antioxidants, and immune-modulating nutrients.',
    specifications: {
      'Seeds': '100% Nigella Sativa (Black Cumin)',
      'Thymoquinone': 'Min 2.4% Active TQ content',
      'Extraction': 'First Cold Expeller Press (No Solvents)',
      'Bottle': 'Dark Amber Glass with Dripper'
    },
    inStock: true
  }
];
