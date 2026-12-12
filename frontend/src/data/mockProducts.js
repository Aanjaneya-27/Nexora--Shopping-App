export const CATEGORIES = [
  { id: 'all', label: 'Top Offers', slug: 'all', icon: 'Tag', badgeBg: 'bg-promo-tint', iconColor: 'text-light-primary-dark' },
  { id: 'Mobiles', label: 'Mobiles', slug: 'Mobiles', icon: 'Smartphone', badgeBg: 'bg-blue-tint', iconColor: 'text-light-primary-dark' },
  { id: 'Electronics', label: 'Electronics', slug: 'Electronics', icon: 'Laptop', badgeBg: 'bg-light-surface-container-low', iconColor: 'text-light-primary-dark' },
  { id: 'Fashion', label: 'Fashion', slug: 'Fashion', icon: 'Shirt', badgeBg: 'bg-light-surface-container-low', iconColor: 'text-light-primary-dark' },
  { id: 'Appliances', label: 'Appliances', slug: 'Appliances', icon: 'Refrigerator', badgeBg: 'bg-light-surface-container-low', iconColor: 'text-light-primary-dark' },
  { id: 'Home', label: 'Home & Furniture', slug: 'Home', icon: 'Armchair', badgeBg: 'bg-light-surface-container-low', iconColor: 'text-light-primary-dark' },
  { id: 'Beauty', label: 'Beauty', slug: 'Beauty', icon: 'Sparkles', badgeBg: 'bg-light-surface-container-low', iconColor: 'text-light-primary-dark' },
  { id: 'Grocery', label: 'Grocery', slug: 'Grocery', icon: 'ShoppingBasket', badgeBg: 'bg-success-tint', iconColor: 'text-emerald-text' },
];

export const HERO_SLIDES = [
  {
    id: 'festive-electronics',
    eyebrow: 'Big Billion Festive Sale • Live Now',
    title: 'Up to 60% Off Flagship Electronics',
    subtitle: 'Instant 10% HDFC Bank discount, no-cost EMI, and free next-day delivery on top smartphones, laptops & audio.',
    ctaText: 'Shop Festive Deals',
    ctaLink: '/products?category=Electronics',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'fashion-drop',
    eyebrow: 'End of Season • Fashion Carnival',
    title: 'Flat 50–70% Off Sneakers, Denim & Jackets',
    subtitle: 'Fresh street, ethnic & athletic drops with easy 10-day returns and zero delivery charges across India.',
    ctaText: 'Explore Fashion',
    ctaLink: '/products?category=Fashion',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'smartphone-mania',
    eyebrow: '5G Smartphone Mania',
    title: 'Flagship 5G Phones Starting ₹19,999*',
    subtitle: 'Extra exchange bonus up to ₹8,000 on Pixel 9, Galaxy S24, OnePlus 12R & iPhone 15.',
    ctaText: 'Shop 5G Mobiles',
    ctaLink: '/products?category=Mobiles',
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'smart-appliances',
    eyebrow: 'Super Saver Days • TVs & Appliances',
    title: 'Upgrade Your Home & Kitchen Today',
    subtitle: '4K Smart TVs, Dual Inverter ACs, Front Load Washers & Dyson vacuums with zero-down EMI.',
    ctaText: 'View Appliances',
    ctaLink: '/products?category=Appliances',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80',
  },
];

export const MID_PROMO_BANNERS = [
  {
    id: 'promo-mobiles',
    tag: 'MIN. 25% OFF',
    title: '5G Flagship Smartphones',
    subtitle: 'Pixel 9 Pro, Galaxy S24 & iPhone 15',
    cta: 'Shop Mobiles',
    to: '/products?category=Mobiles',
    bgClass: 'from-[#312E81] to-[#4F46E5]',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'promo-electronics',
    tag: 'UP TO 60% OFF',
    title: 'Laptops, Audio & Monitors',
    subtitle: 'Sony XM5, ROG Strix, iPad Air & More',
    cta: 'Shop Electronics',
    to: '/products?category=Electronics',
    bgClass: 'from-[#0F172A] to-[#334155]',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'promo-fashion',
    tag: 'UNDER ₹2,499',
    title: 'Men & Women Style Edit',
    subtitle: 'Sneakers, Denim, Watches & Jackets',
    cta: 'Shop Fashion',
    to: '/products?category=Fashion',
    bgClass: 'from-[#9F1239] to-[#E11D48]',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
  },
];

const DEFAULT_BANK_OFFERS = [
  'Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.',
  'Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.',
  'Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).',
  'No Cost EMI: Starting at ₹1,999/month across major credit & debit cards.',
];

export const MOCK_PRODUCTS = [
  {
    "id": "mob-pixel-9-pro",
    "title": "Pixel 9 Pro 5G (Obsidian, 256 GB)",
    "shortTitle": "Pixel 9 Pro 5G (256 GB)",
    "brand": "Pixel",
    "category": "Mobiles",
    "price": 24999,
    "mrp": 29999,
    "discountPercent": 17,
    "rating": 4.6,
    "ratingsCount": 12480,
    "reviewsCount": 1840,
    "seller": "SuperComNet",
    "inStock": true,
    "isNew": true,
    "badge": "Bestseller",
    "popularity": 99,
    "images": [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Obsidian",
        "hex": "#1F242D",
        "image": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80"
      },
      {
        "name": "Cobalt Blue",
        "hex": "#2874F0",
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "name": "Porcelain Silver",
        "hex": "#E5E7EB",
        "image": "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB",
      "512 GB"
    ],
    "highlights": [
      "12 GB RAM | 256 GB ROM",
      "16.0 cm (6.3 inch) Super Actua LTPO Display",
      "50MP + 48MP + 48MP Pro Triple Camera",
      "4700 mAh Battery | Tensor G4 Chipset"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "In The Box",
        "value": "Handset, USB-C to USB-C Cable (1m), Quick Switch Adapter, SIM Tool"
      },
      {
        "label": "Model Number",
        "value": "GEC77-256-OB",
        "mono": true
      },
      {
        "label": "Display Size",
        "value": "16.0 cm (6.3 inch) LTPO OLED, 120Hz"
      },
      {
        "label": "Processor",
        "value": "Google Tensor G4 + Titan M2 Security"
      },
      {
        "label": "Operating System",
        "value": "Android 15 (7 Years OS Updates)"
      }
    ]
  },
  {
    "id": "mob-galaxy-s24",
    "title": "Samsung Galaxy S24 5G (Cobalt Violet, 256 GB)",
    "shortTitle": "Galaxy S24 5G (256 GB)",
    "brand": "Samsung",
    "category": "Mobiles",
    "price": 41999,
    "mrp": 64999,
    "discountPercent": 35,
    "rating": 4.5,
    "ratingsCount": 9140,
    "reviewsCount": 1210,
    "seller": "BTPLD Retail",
    "inStock": true,
    "isNew": true,
    "badge": "Top Deal",
    "popularity": 95,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/3.webp"
    ],
    "colors": [
      {
        "name": "Cobalt Blue",
        "hex": "#2874F0",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/1.webp"
      },
      {
        "name": "Onyx Black",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/2.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB"
    ],
    "highlights": [
      "8 GB RAM | 256 GB ROM",
      "15.75 cm (6.2 inch) Dynamic AMOLED 2X Display",
      "50MP + 12MP + 10MP Pro-Grade Camera",
      "4000 mAh Battery | Galaxy AI Features"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "In The Box",
        "value": "Handset, Data Cable (Type-C to C), Ejection Pin"
      },
      {
        "label": "Model Number",
        "value": "SM-S921BZKQINS",
        "mono": true
      },
      {
        "label": "Display Type",
        "value": "Dynamic AMOLED 2X, 2600 nits peak"
      },
      {
        "label": "Processor",
        "value": "Deca-Core Flagship 4nm Chip"
      },
      {
        "label": "Water Resistance",
        "value": "IP68 Armor Aluminum Frame"
      }
    ]
  },
  {
    "id": "mob-iphone-15",
    "title": "Apple iPhone 15 (Blue, 128 GB)",
    "shortTitle": "Apple iPhone 15 (128 GB)",
    "brand": "Apple",
    "category": "Mobiles",
    "price": 58999,
    "mrp": 79900,
    "discountPercent": 26,
    "rating": 4.8,
    "ratingsCount": 48210,
    "reviewsCount": 4320,
    "seller": "Treasure Haul Online",
    "inStock": true,
    "isNew": false,
    "badge": "Bestseller",
    "popularity": 98,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/3.webp"
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#93C5FD",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp"
      },
      {
        "name": "Black",
        "hex": "#1F2937",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/2.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB",
      "512 GB"
    ],
    "highlights": [
      "128 GB ROM | Dynamic Island",
      "15.49 cm (6.1 inch) Super Retina XDR Display",
      "48MP + 12MP | 12MP Front Camera",
      "A16 Bionic Chip, 6 Core Processor"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "In The Box",
        "value": "iPhone, USB-C Charge Cable (1m), Documentation"
      },
      {
        "label": "Model Number",
        "value": "MTP43HN/A",
        "mono": true
      },
      {
        "label": "Display",
        "value": "Super Retina XDR OLED, Ceramic Shield"
      },
      {
        "label": "Processor",
        "value": "A16 Bionic 6-Core"
      },
      {
        "label": "Warranty",
        "value": "1 Year Apple India Warranty"
      }
    ]
  },
  {
    "id": "mob-oneplus-12r",
    "title": "OnePlus 12R 5G (Iron Gray, 256 GB)",
    "shortTitle": "OnePlus 12R 5G (256 GB)",
    "brand": "OnePlus",
    "category": "Mobiles",
    "price": 36999,
    "mrp": 45999,
    "discountPercent": 20,
    "rating": 4.5,
    "ratingsCount": 7450,
    "reviewsCount": 980,
    "seller": "TrueComRetail",
    "inStock": true,
    "isNew": true,
    "popularity": 90,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/3.webp"
    ],
    "colors": [
      {
        "name": "Iron Gray",
        "hex": "#4B5563",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/1.webp"
      },
      {
        "name": "Cool Blue",
        "hex": "#60A5FA",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/2.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB"
    ],
    "highlights": [
      "16 GB RAM | 256 GB ROM",
      "17.22 cm (6.78 inch) 120Hz ProXDR AMOLED",
      "5500 mAh Battery | 100W SUPERVOOC",
      "Snapdragon 8 Gen 2 Mobile Platform"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "In The Box",
        "value": "Handset, 100W Charger, Type-C Cable, Case"
      },
      {
        "label": "Model Number",
        "value": "CPH2585-IN",
        "mono": true
      },
      {
        "label": "Battery",
        "value": "5500 mAh with 100W Fast Charging"
      },
      {
        "label": "Processor",
        "value": "Qualcomm Snapdragon 8 Gen 2"
      }
    ]
  },
  {
    "id": "mob-nothing-2a",
    "title": "Nothing Phone (2a) 5G (Milk White, 128 GB)",
    "shortTitle": "Nothing Phone (2a) 5G",
    "brand": "Nothing",
    "category": "Mobiles",
    "price": 21499,
    "mrp": 27999,
    "discountPercent": 23,
    "rating": 4.4,
    "ratingsCount": 15620,
    "reviewsCount": 2140,
    "seller": "SuperComNet",
    "inStock": true,
    "isNew": true,
    "badge": "Trending",
    "popularity": 92,
    "images": [
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Milk White",
        "hex": "#F3F4F6",
        "image": "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80"
      },
      {
        "name": "Obsidian Black",
        "hex": "#111827",
        "image": "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB"
    ],
    "highlights": [
      "8 GB RAM | 128 GB ROM",
      "17.02 cm (6.7 inch) Flexible AMOLED 120Hz",
      "50MP (OIS) + 50MP Dual Rear Camera",
      "Glyph Interface | Dimensity 7200 Pro"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "In The Box",
        "value": "Nothing Phone (2a), USB-C Cable, Safety Guide"
      },
      {
        "label": "Model Number",
        "value": "A142-WHT-128",
        "mono": true
      },
      {
        "label": "Processor",
        "value": "MediaTek Dimensity 7200 Pro 4nm"
      },
      {
        "label": "OS",
        "value": "Nothing OS 2.6 based on Android 14"
      }
    ]
  },
  {
    "id": "mob-redmi-note-13-pro",
    "title": "REDMI Note 13 Pro+ 5G (Fusion Purple, 256 GB)",
    "shortTitle": "REDMI Note 13 Pro+ 5G",
    "brand": "Redmi",
    "category": "Mobiles",
    "price": 27999,
    "mrp": 34999,
    "discountPercent": 20,
    "rating": 4.4,
    "ratingsCount": 18420,
    "reviewsCount": 2310,
    "seller": "SuperComNet",
    "inStock": true,
    "isNew": true,
    "badge": "Hot Deal",
    "popularity": 91,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/3.webp"
    ],
    "colors": [
      {
        "name": "Fusion Purple",
        "hex": "#9333EA",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/1.webp"
      },
      {
        "name": "Fusion Black",
        "hex": "#1F2937",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/2.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "256 GB",
      "512 GB"
    ],
    "highlights": [
      "8 GB RAM | 256 GB ROM",
      "200MP Ultra-High Res OIS Camera",
      "1.5K Curved AMOLED | Gorilla Glass Victus",
      "5000 mAh | 120W HyperCharge in 19 mins"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "MZB0F7WIN",
        "mono": true
      },
      {
        "label": "Processor",
        "value": "Dimensity 7200-Ultra 5G"
      },
      {
        "label": "Water Resistance",
        "value": "IP68 Dust & Water Resistant"
      }
    ]
  },
  {
    "id": "mob-motorola-edge-50",
    "title": "Motorola Edge 50 Pro 5G (Luxe Lavender, 256 GB)",
    "shortTitle": "Motorola Edge 50 Pro 5G",
    "brand": "Motorola",
    "category": "Mobiles",
    "price": 29999,
    "mrp": 36999,
    "discountPercent": 19,
    "rating": 4.5,
    "ratingsCount": 11290,
    "reviewsCount": 1520,
    "seller": "BTPLD Retail",
    "inStock": true,
    "isNew": true,
    "popularity": 89,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/3.webp"
    ],
    "colors": [
      {
        "name": "Luxe Lavender",
        "hex": "#A78BFA",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/1.webp"
      },
      {
        "name": "Black Beauty",
        "hex": "#111827",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/2.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "256 GB"
    ],
    "highlights": [
      "12 GB RAM | 256 GB ROM",
      "Pantone Validated 144Hz pOLED Curved Display",
      "50MP AI Pro Camera + 10MP 3x Telephoto",
      "125W TurboPower + 50W Wireless Charging"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "PB1H0008IN",
        "mono": true
      },
      {
        "label": "Processor",
        "value": "Snapdragon 7 Gen 3"
      },
      {
        "label": "Protection",
        "value": "IP68 Underwater Protection"
      }
    ]
  },
  {
    "id": "mob-realme-narzo-70",
    "title": "realme Narzo 70 Pro 5G (Glass Green, 128 GB)",
    "shortTitle": "realme Narzo 70 Pro 5G",
    "brand": "realme",
    "category": "Mobiles",
    "price": 17999,
    "mrp": 24999,
    "discountPercent": 28,
    "rating": 4.3,
    "ratingsCount": 14200,
    "reviewsCount": 1840,
    "seller": "SuperComNet",
    "inStock": true,
    "isNew": false,
    "popularity": 86,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/3.webp"
    ],
    "colors": [
      {
        "name": "Glass Green",
        "hex": "#10B981",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB"
    ],
    "highlights": [
      "8 GB RAM | 128 GB ROM",
      "Sony IMX890 OIS Flagship Sensor",
      "Horizon Glass Design + Air Gestures",
      "5000 mAh Battery | 67W SuperVOOC"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "RMX3868",
        "mono": true
      },
      {
        "label": "Display",
        "value": "6.67 inch 120Hz AMOLED 2000 nits"
      }
    ]
  },
  {
    "id": "mob-iqoo-neo-9",
    "title": "iQOO Neo 9 Pro 5G (Fiery Red, 256 GB)",
    "shortTitle": "iQOO Neo 9 Pro 5G",
    "brand": "iQOO",
    "category": "Mobiles",
    "price": 34999,
    "mrp": 41999,
    "discountPercent": 17,
    "rating": 4.6,
    "ratingsCount": 8340,
    "reviewsCount": 1190,
    "seller": "TrueComRetail",
    "inStock": true,
    "isNew": true,
    "popularity": 88,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/3.webp"
    ],
    "colors": [
      {
        "name": "Fiery Red",
        "hex": "#DC2626",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB"
    ],
    "highlights": [
      "12 GB RAM | 256 GB ROM",
      "Snapdragon 8 Gen 2 + Supercomputing Chip Q1",
      "144Hz LTPO AMOLED Gaming Display",
      "5160 mAh | 120W FlashCharge"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "I2304-RED",
        "mono": true
      },
      {
        "label": "Processor",
        "value": "Snapdragon 8 Gen 2 (1.7M+ AnTuTu)"
      }
    ]
  },
  {
    "id": "elec-sony-xm5",
    "title": "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    "shortTitle": "Sony WH-1000XM5",
    "brand": "Sony",
    "category": "Electronics",
    "price": 21990,
    "mrp": 34990,
    "discountPercent": 37,
    "rating": 4.7,
    "ratingsCount": 8912,
    "reviewsCount": 1120,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": false,
    "badge": "Bestseller",
    "popularity": 96,
    "images": [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Midnight Black",
        "hex": "#18181B",
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
      },
      {
        "name": "Platinum Silver",
        "hex": "#D1D5DB",
        "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Edition",
    "variants": [
      "Standard ANC",
      "Studio Bundle"
    ],
    "highlights": [
      "Industry-Leading Noise Cancellation (8 Mics)",
      "Up to 30 Hours Battery Life + Quick Charge",
      "Multipoint Bluetooth 5.2 Connectivity",
      "Ultra-lightweight Soft Fit Leather Earcups"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "WH1000XM5/B",
        "mono": true
      },
      {
        "label": "Driver Unit",
        "value": "30 mm Precision Carbon Fiber"
      },
      {
        "label": "Battery Life",
        "value": "30 hrs (NC On), 40 hrs (NC Off)"
      },
      {
        "label": "Connectivity",
        "value": "Bluetooth 5.2, 3.5mm Aux, USB-C"
      }
    ]
  },
  {
    "id": "elec-slimbook-14",
    "title": "SlimBook Air 14 M3 Laptop (16 GB/512 GB SSD, Starlight)",
    "shortTitle": "SlimBook Air 14 M3",
    "brand": "Apple",
    "category": "Electronics",
    "price": 64990,
    "mrp": 84990,
    "discountPercent": 24,
    "rating": 4.8,
    "ratingsCount": 1920,
    "reviewsCount": 340,
    "seller": "Treasure Haul Online",
    "inStock": true,
    "isNew": true,
    "badge": "Top Rated",
    "popularity": 94,
    "images": [
      "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/1.webp",
      "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/2.webp",
      "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/3.webp"
    ],
    "colors": [
      {
        "name": "Starlight Silver",
        "hex": "#E5E7EB",
        "image": "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/1.webp"
      },
      {
        "name": "Space Gray",
        "hex": "#4B5563",
        "image": "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/2.webp"
      }
    ],
    "variantLabel": "RAM / SSD",
    "variants": [
      "16 GB / 512 GB",
      "24 GB / 1 TB"
    ],
    "highlights": [
      "14 inch Liquid Retina IPS Display",
      "16 GB Unified Memory | 512 GB NVMe SSD",
      "Up to 18 Hours All-Day Battery Life",
      "Backlit Magic Keyboard & Touch ID"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "MBA14-512-SL",
        "mono": true
      },
      {
        "label": "Processor",
        "value": "8-Core Neural Engine Processor"
      },
      {
        "label": "Weight",
        "value": "1.24 kg Ultra-Thin Aluminum"
      },
      {
        "label": "Ports",
        "value": "2x Thunderbolt 4, MagSafe, 3.5mm Jack"
      }
    ]
  },
  {
    "id": "elec-apex-watch",
    "title": "Apex Watch Ultra AMOLED Smartwatch (Titanium Orange)",
    "shortTitle": "Apex Watch Ultra",
    "brand": "Noise",
    "category": "Electronics",
    "price": 14499,
    "mrp": 22999,
    "discountPercent": 37,
    "rating": 4.5,
    "ratingsCount": 3410,
    "reviewsCount": 512,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": true,
    "popularity": 87,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Titanium Black",
        "hex": "#27272A",
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
      },
      {
        "name": "Alpine Orange",
        "hex": "#FB641B",
        "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Case Size",
    "variants": [
      "44 mm",
      "49 mm"
    ],
    "highlights": [
      "1.96 inch Always-On AMOLED Display (1000 nits)",
      "Dual-Band GPS + Bluetooth Calling",
      "14-Day Battery Life & 5ATM Waterproof",
      "24x7 SpO2, ECG & Sleep Stage Tracking"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "APX-ULT-49",
        "mono": true
      },
      {
        "label": "Case Material",
        "value": "Grade 5 Brushed Titanium"
      },
      {
        "label": "Water Resistance",
        "value": "5ATM / IP68"
      },
      {
        "label": "Battery",
        "value": "Up to 14 Days Typical Use"
      }
    ]
  },
  {
    "id": "elec-sonicpods-2",
    "title": "SonicPods Pro 2 Active Noise Cancelling Earbuds",
    "shortTitle": "SonicPods Pro 2",
    "brand": "boAt",
    "category": "Electronics",
    "price": 2499,
    "mrp": 5999,
    "discountPercent": 58,
    "rating": 4.4,
    "ratingsCount": 19340,
    "reviewsCount": 2890,
    "seller": "SuperComNet",
    "inStock": true,
    "isNew": false,
    "badge": "58% Off",
    "popularity": 93,
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/2.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/3.webp"
    ],
    "colors": [
      {
        "name": "Pearl White",
        "hex": "#F9FAFB",
        "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp"
      },
      {
        "name": "Carbon Black",
        "hex": "#1F2937",
        "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/2.webp"
      }
    ],
    "variantLabel": "Edition",
    "variants": [
      "Standard",
      "Wireless Charging Case"
    ],
    "highlights": [
      "46dB Hybrid Active Noise Cancellation",
      "50 Hours Total Playback with Case",
      "Quad-Mic ENx Clear Voice Calling",
      "40ms Ultra-Low Latency Gaming Mode"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "SN-PRO2-ANC",
        "mono": true
      },
      {
        "label": "Bluetooth",
        "value": "v5.3 Instant Wake & Pair"
      },
      {
        "label": "Fast Charge",
        "value": "10 mins = 180 mins playback"
      }
    ]
  },
  {
    "id": "elec-canon-eos",
    "title": "Canon EOS R50 Mirrorless Camera with 18-45mm Lens",
    "shortTitle": "Canon EOS R50 Camera",
    "brand": "Canon",
    "category": "Electronics",
    "price": 54990,
    "mrp": 75995,
    "discountPercent": 28,
    "rating": 4.7,
    "ratingsCount": 1120,
    "reviewsCount": 195,
    "seller": "CamWorld India",
    "inStock": true,
    "isNew": false,
    "popularity": 82,
    "images": [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Classic Black",
        "hex": "#18181B",
        "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Kit",
    "variants": [
      "Body + 18-45mm",
      "Dual Lens Kit"
    ],
    "highlights": [
      "24.2 MP APS-C CMOS Sensor + DIGIC X",
      "4K 30p Uncropped Video Recording",
      "Dual Pixel CMOS AF II with Subject Tracking",
      "Vari-Angle Touch LCD for Vlogging"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "EOS-R50-1845",
        "mono": true
      },
      {
        "label": "Sensor",
        "value": "24.2 Megapixel APS-C"
      },
      {
        "label": "ISO Range",
        "value": "100–32,000 (Expandable to 51,200)"
      }
    ]
  },
  {
    "id": "elec-rog-strix-g16",
    "title": "ASUS ROG Strix G16 Intel Core i7 13th Gen RTX 4060 Gaming Laptop",
    "shortTitle": "ASUS ROG Strix G16 RTX 4060",
    "brand": "ASUS",
    "category": "Electronics",
    "price": 89990,
    "mrp": 135990,
    "discountPercent": 34,
    "rating": 4.8,
    "ratingsCount": 2840,
    "reviewsCount": 412,
    "seller": "IWQN Electronics",
    "inStock": true,
    "isNew": true,
    "badge": "Gaming Beast",
    "popularity": 92,
    "images": [
      "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/1.webp",
      "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/2.webp",
      "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/3.webp"
    ],
    "colors": [
      {
        "name": "Eclipse Gray",
        "hex": "#1F2937",
        "image": "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/1.webp"
      }
    ],
    "variantLabel": "GPU / Storage",
    "variants": [
      "RTX 4050 / 512 GB",
      "RTX 4060 / 1 TB"
    ],
    "highlights": [
      "16 GB DDR5 | 1 TB Gen4 NVMe SSD",
      "NVIDIA GeForce RTX 4060 8GB GDDR6 (140W TGP)",
      "16 inch FHD+ 165Hz ROG Nebula Display",
      "Per-Key RGB Keyboard + Tri-Fan Cooling"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "G614JV-N3474WS",
        "mono": true
      },
      {
        "label": "Processor",
        "value": "Intel Core i7-13650HX"
      },
      {
        "label": "Graphics",
        "value": "8GB NVIDIA GeForce RTX 4060"
      }
    ]
  },
  {
    "id": "elec-ipad-air-m2",
    "title": "Apple iPad Air M2 (11 inch, Wi-Fi, 128 GB, Space Grey)",
    "shortTitle": "Apple iPad Air M2 (11\")",
    "brand": "Apple",
    "category": "Electronics",
    "price": 54900,
    "mrp": 59900,
    "discountPercent": 8,
    "rating": 4.8,
    "ratingsCount": 4120,
    "reviewsCount": 530,
    "seller": "Treasure Haul Online",
    "inStock": true,
    "isNew": true,
    "popularity": 89,
    "images": [
      "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/1.webp",
      "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/2.webp",
      "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/3.webp"
    ],
    "colors": [
      {
        "name": "Space Grey",
        "hex": "#4B5563",
        "image": "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/1.webp"
      },
      {
        "name": "Blue",
        "hex": "#60A5FA",
        "image": "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/2.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB"
    ],
    "highlights": [
      "Apple M2 Chip with 8-Core CPU & 9-Core GPU",
      "11 inch Liquid Retina Display with P3 Wide Color",
      "12MP Landscape Ultra Wide Front Camera",
      "Supports Apple Pencil Pro & Magic Keyboard"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "MUWC3HN/A",
        "mono": true
      },
      {
        "label": "Chipset",
        "value": "Apple M2 SoC"
      },
      {
        "label": "Battery",
        "value": "Up to 10 Hours Surfing Wi-Fi"
      }
    ]
  },
  {
    "id": "elec-jbl-flip-6",
    "title": "JBL Flip 6 Wireless Portable Bluetooth Speaker (IP67 Waterproof)",
    "shortTitle": "JBL Flip 6 Speaker",
    "brand": "JBL",
    "category": "Electronics",
    "price": 8999,
    "mrp": 13999,
    "discountPercent": 36,
    "rating": 4.6,
    "ratingsCount": 16890,
    "reviewsCount": 2150,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": false,
    "popularity": 91,
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp"
    ],
    "colors": [
      {
        "name": "Squad Black",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/1.webp"
      },
      {
        "name": "Ocean Blue",
        "hex": "#2563EB",
        "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp"
      }
    ],
    "variantLabel": "Power",
    "variants": [
      "30W RMS Stereo"
    ],
    "highlights": [
      "30W JBL Original Pro Sound + Dual Passive Radiators",
      "12 Hours of Playtime on Single Charge",
      "IP67 Waterproof & Dustproof Design",
      "PartyBoost Multi-Speaker Pairing"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "JBLFLIP6BLK",
        "mono": true
      },
      {
        "label": "Output Power",
        "value": "20W Woofer + 10W Tweeter"
      }
    ]
  },
  {
    "id": "elec-samsung-odyssey-monitor",
    "title": "Samsung Odyssey G5 27 inch QHD 165Hz Curved Gaming Monitor",
    "shortTitle": "Samsung 27\" 165Hz Monitor",
    "brand": "Samsung",
    "category": "Electronics",
    "price": 19499,
    "mrp": 31999,
    "discountPercent": 39,
    "rating": 4.5,
    "ratingsCount": 3420,
    "reviewsCount": 490,
    "seller": "IWQN Electronics",
    "inStock": true,
    "isNew": false,
    "popularity": 85,
    "images": [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Matte Black",
        "hex": "#18181B",
        "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "27 inch QHD",
      "32 inch QHD"
    ],
    "highlights": [
      "2560 x 1440 QHD Resolution | 1000R Curvature",
      "165Hz Refresh Rate & 1ms MPRT Response Time",
      "AMD FreeSync Premium + HDR10 Support"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "LC27G55TQWWXXL",
        "mono": true
      },
      {
        "label": "Panel Type",
        "value": "VA Curved 1000R"
      }
    ]
  },
  {
    "id": "elec-logitech-mx-master",
    "title": "Logitech MX Master 3S Wireless Performance Mouse (8000 DPI)",
    "shortTitle": "Logitech MX Master 3S",
    "brand": "Logitech",
    "category": "Electronics",
    "price": 8495,
    "mrp": 10995,
    "discountPercent": 23,
    "rating": 4.8,
    "ratingsCount": 6210,
    "reviewsCount": 840,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": false,
    "popularity": 88,
    "images": [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Graphite",
        "hex": "#374151",
        "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80"
      },
      {
        "name": "Pale Grey",
        "hex": "#E5E7EB",
        "image": "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Edition",
    "variants": [
      "Multi-OS",
      "Mac Edition"
    ],
    "highlights": [
      "MagSpeed Electromagnetic Scroll (1000 lines/sec)",
      "Quiet Clicks + 8000 DPI Track-on-Glass Sensor",
      "Connects up to 3 Devices via Bluetooth / Logi Bolt",
      "70 Days Battery on Full USB-C Charge"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "910-006561",
        "mono": true
      },
      {
        "label": "Sensor",
        "value": "Darkfield High Precision 8000 DPI"
      }
    ]
  },
  {
    "id": "fash-aerostride-shoes",
    "title": "AeroStride Mesh Running Sneakers for Men (Crimson Red)",
    "shortTitle": "AeroStride Running Shoes",
    "brand": "Puma",
    "category": "Fashion",
    "price": 1899,
    "mrp": 4599,
    "discountPercent": 59,
    "rating": 4.3,
    "ratingsCount": 5112,
    "reviewsCount": 640,
    "seller": "FootwearHub",
    "inStock": true,
    "isNew": true,
    "badge": "59% Off",
    "popularity": 91,
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/3.webp"
    ],
    "colors": [
      {
        "name": "Crimson Red",
        "hex": "#DC2626",
        "image": "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp"
      },
      {
        "name": "Cloud White",
        "hex": "#F3F4F6",
        "image": "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/2.webp"
      }
    ],
    "variantLabel": "UK Size",
    "variants": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ],
    "highlights": [
      "Breathable Engineered Knit Mesh Upper",
      "High-Rebound EVA Cushion Midsole",
      "Anti-Slip Carbon Rubber Outsole",
      "10-Day Easy Size Exchange & Return"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Outer Material",
        "value": "Breathable 3D Knit Mesh"
      },
      {
        "label": "Sole Material",
        "value": "EVA + High-Abrasion Rubber"
      },
      {
        "label": "Occasion",
        "value": "Running, Gym & Everyday Casual"
      }
    ]
  },
  {
    "id": "fash-urbancraft-jacket",
    "title": "UrbanCraft Tailored Bomber Jacket (Midnight Black)",
    "shortTitle": "UrbanCraft Bomber Jacket",
    "brand": "HRX",
    "category": "Fashion",
    "price": 2199,
    "mrp": 4999,
    "discountPercent": 56,
    "rating": 4.5,
    "ratingsCount": 2340,
    "reviewsCount": 410,
    "seller": "StyleVault India",
    "inStock": true,
    "isNew": true,
    "badge": "Trending",
    "popularity": 85,
    "images": [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Midnight Leather",
        "hex": "#1F2937",
        "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
      },
      {
        "name": "Olive Green",
        "hex": "#3F6212",
        "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "highlights": [
      "Water-Repellent Windproof Twill Shell",
      "Soft Quilted Thermal Inner Lining",
      "Ribbed Cuffs & Metal YKK Zipper",
      "2 Side Welt Pockets + 1 Inner Pocket"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Fabric",
        "value": "100% Polyester Matte Shell"
      },
      {
        "label": "Fit",
        "value": "Regular Tailored Fit"
      },
      {
        "label": "Wash Care",
        "value": "Gentle Machine Wash Cold"
      }
    ]
  },
  {
    "id": "fash-courtlite-trainers",
    "title": "CourtLite Low-Top Classic Sneakers for Men",
    "shortTitle": "CourtLite Low-Top Trainers",
    "brand": "Nike",
    "category": "Fashion",
    "price": 1499,
    "mrp": 2999,
    "discountPercent": 50,
    "rating": 4.2,
    "ratingsCount": 3890,
    "reviewsCount": 510,
    "seller": "FootwearHub",
    "inStock": true,
    "isNew": false,
    "popularity": 84,
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/3.webp"
    ],
    "colors": [
      {
        "name": "Tan Suede",
        "hex": "#D97706",
        "image": "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp"
      },
      {
        "name": "Jet Black",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/2.webp"
      }
    ],
    "variantLabel": "UK Size",
    "variants": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9"
    ],
    "highlights": [
      "Supple Synthetic Leather Upper",
      "Memory Foam Comfort Insole",
      "Vulcanized Cupsole Construction"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Upper",
        "value": "Vegan Synthetic Leather"
      },
      {
        "label": "Closure",
        "value": "Lace-Up"
      }
    ]
  },
  {
    "id": "fash-linen-shirt",
    "title": "Allen Solly Pure Cotton Linen Casual Shirt (Sky Blue)",
    "shortTitle": "Linen Blend Casual Shirt",
    "brand": "Allen Solly",
    "category": "Fashion",
    "price": 1299,
    "mrp": 2499,
    "discountPercent": 48,
    "rating": 4.4,
    "ratingsCount": 4210,
    "reviewsCount": 590,
    "seller": "StyleVault India",
    "inStock": true,
    "isNew": false,
    "popularity": 81,
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/3.webp"
    ],
    "colors": [
      {
        "name": "Sky Blue",
        "hex": "#60A5FA",
        "image": "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp"
      },
      {
        "name": "Crisp White",
        "hex": "#F9FAFB",
        "image": "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/2.webp"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "highlights": [
      "70% Cotton, 30% European Flax Linen",
      "Breathable All-Weather Summer Weave",
      "Pre-washed for Zero Shrinkage"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Fabric",
        "value": "Cotton Linen Blend"
      },
      {
        "label": "Collar",
        "value": "Spread Collar"
      },
      {
        "label": "Sleeve",
        "value": "Full Sleeve with Roll-Up Tab"
      }
    ]
  },
  {
    "id": "fash-levis-jeans",
    "title": "Levi's 511 Slim Fit Stretch Men Blue Jeans",
    "shortTitle": "Levi's 511 Slim Fit Jeans",
    "brand": "Levi's",
    "category": "Fashion",
    "price": 1799,
    "mrp": 3599,
    "discountPercent": 50,
    "rating": 4.5,
    "ratingsCount": 14890,
    "reviewsCount": 1920,
    "seller": "StyleVault India",
    "inStock": true,
    "isNew": false,
    "badge": "Bestseller",
    "popularity": 92,
    "images": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Indigo Wash",
        "hex": "#1E3A8A",
        "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "name": "Charcoal Fade",
        "hex": "#374151",
        "image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Waist Size",
    "variants": [
      "30",
      "32",
      "34",
      "36"
    ],
    "highlights": [
      "98% Cotton, 2% Elastane Comfort Stretch",
      "Modern Slim Fit Sits Below Waist",
      "Classic 5-Pocket Styling with Zip Fly"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Fit",
        "value": "511 Slim Fit"
      },
      {
        "label": "Distress",
        "value": "Clean Look Light Fade"
      }
    ]
  },
  {
    "id": "fash-titan-watch",
    "title": "Titan Neo Splash Blue Dial Stainless Steel Analog Watch for Men",
    "shortTitle": "Titan Neo Analog Watch",
    "brand": "Titan",
    "category": "Fashion",
    "price": 3495,
    "mrp": 5995,
    "discountPercent": 42,
    "rating": 4.6,
    "ratingsCount": 8310,
    "reviewsCount": 1120,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": true,
    "popularity": 89,
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/3.webp"
    ],
    "colors": [
      {
        "name": "Silver Steel",
        "hex": "#9CA3AF",
        "image": "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/1.webp"
      },
      {
        "name": "Chrono Black",
        "hex": "#1F2937",
        "image": "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/2.webp"
      }
    ],
    "variantLabel": "Dial Size",
    "variants": [
      "42 mm"
    ],
    "highlights": [
      "Quartz Precision Movement with Date Window",
      "50m Water Resistance + Scratch-Resistant Mineral Glass",
      "24 Months Titan Pan-India Warranty"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "NN1805SM02",
        "mono": true
      },
      {
        "label": "Strap Material",
        "value": "316L Stainless Steel"
      }
    ]
  },
  {
    "id": "fash-roadster-hoodie",
    "title": "Roadster Heavyweight Cotton Oversized Fleece Hoodie (Forest Green)",
    "shortTitle": "Roadster Oversized Hoodie",
    "brand": "Roadster",
    "category": "Fashion",
    "price": 999,
    "mrp": 2299,
    "discountPercent": 57,
    "rating": 4.3,
    "ratingsCount": 9120,
    "reviewsCount": 1140,
    "seller": "StyleVault India",
    "inStock": true,
    "isNew": true,
    "badge": "Under ₹999",
    "popularity": 90,
    "images": [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Slate Black",
        "hex": "#1F2937",
        "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80"
      },
      {
        "name": "Heather Grey",
        "hex": "#9CA3AF",
        "image": "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "highlights": [
      "320 GSM Bio-Washed 100% Cotton Fleece",
      "Drop-Shoulder Streetwear Oversized Fit",
      "Kangaroo Pocket + Double-Lined Hood"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Fabric",
        "value": "320 GSM Cotton Fleece"
      },
      {
        "label": "Pattern",
        "value": "Solid Minimalist"
      }
    ]
  },
  {
    "id": "fash-lavie-tote",
    "title": "Lavie Women Structured Vegan Leather Tote Handbag (Tan)",
    "shortTitle": "Lavie Structured Tote Bag",
    "brand": "Lavie",
    "category": "Fashion",
    "price": 1599,
    "mrp": 3999,
    "discountPercent": 60,
    "rating": 4.4,
    "ratingsCount": 6540,
    "reviewsCount": 810,
    "seller": "StyleVault India",
    "inStock": true,
    "isNew": false,
    "badge": "60% Off",
    "popularity": 86,
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/3.webp"
    ],
    "colors": [
      {
        "name": "Warm Tan",
        "hex": "#B45309",
        "image": "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/1.webp"
      },
      {
        "name": "Classic Black",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/2.webp"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "Medium (Fits 14\" Laptop)"
    ],
    "highlights": [
      "Pebbled Cruelty-Free Vegan Leather",
      "3 Spacious Zip Compartments + Inner Organizer",
      "Detachable Adjustable Crossbody Strap"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Dimensions",
        "value": "38 cm x 28 cm x 13 cm"
      },
      {
        "label": "Material",
        "value": "Premium Textured PU Leather"
      }
    ]
  },
  {
    "id": "fash-rayban-aviator",
    "title": "Ray-Ban Polarized Classic Aviator Sunglasses (UV400)",
    "shortTitle": "Ray-Ban Aviator Sunglasses",
    "brand": "Ray-Ban",
    "category": "Fashion",
    "price": 5490,
    "mrp": 8990,
    "discountPercent": 39,
    "rating": 4.7,
    "ratingsCount": 4180,
    "reviewsCount": 520,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": false,
    "popularity": 85,
    "images": [
      "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/2.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/3.webp"
    ],
    "colors": [
      {
        "name": "Gold / G-15 Green",
        "hex": "#CA8A04",
        "image": "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp"
      },
      {
        "name": "Matte Black",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/2.webp"
      }
    ],
    "variantLabel": "Lens Width",
    "variants": [
      "58 mm Medium",
      "62 mm Large"
    ],
    "highlights": [
      "100% UV400 Protection + Anti-Glare Polarized Glass",
      "Iconic Lightweight Metal Frame",
      "Includes Authentic Leather Case & Cleaning Cloth"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "RB3025-001/58",
        "mono": true
      },
      {
        "label": "Frame Material",
        "value": "Stainless Steel Alloy"
      }
    ]
  },
  {
    "id": "fash-ethnic-kurta",
    "title": "Manyavar Festive Silk Blend Kurta & Churidar Set (Royal Maroon)",
    "shortTitle": "Festive Silk Kurta Set",
    "brand": "Manyavar",
    "category": "Fashion",
    "price": 2499,
    "mrp": 4999,
    "discountPercent": 50,
    "rating": 4.5,
    "ratingsCount": 3120,
    "reviewsCount": 410,
    "seller": "StyleVault India",
    "inStock": true,
    "isNew": true,
    "popularity": 83,
    "images": [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Royal Maroon",
        "hex": "#881337",
        "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "highlights": [
      "Jacquard Woven Art Silk with Mandarin Collar",
      "Includes Matching Soft Cotton Pyjama",
      "Ideal for Weddings, Diwali & Festive Celebrations"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Fabric",
        "value": "Jacquard Silk Blend"
      },
      {
        "label": "Wash Care",
        "value": "Dry Clean Recommended"
      }
    ]
  },
  {
    "id": "app-lg-oled-tv",
    "title": "LG 55 inch 4K Ultra HD Smart WebOS LED TV (55UR7500)",
    "shortTitle": "LG 55\" 4K Smart TV",
    "brand": "LG",
    "category": "Appliances",
    "price": 42990,
    "mrp": 71990,
    "discountPercent": 40,
    "rating": 4.6,
    "ratingsCount": 6420,
    "reviewsCount": 890,
    "seller": "IWQN Appliances",
    "inStock": true,
    "isNew": true,
    "badge": "40% Off",
    "popularity": 92,
    "images": [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Ceramic Black",
        "hex": "#18181B",
        "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Screen Size",
    "variants": [
      "43 inch",
      "55 inch",
      "65 inch"
    ],
    "highlights": [
      "Resolution: Ultra HD (4K) 3840 x 2160 Pixels",
      "α5 AI Processor 4K Gen6 with HDR10 Pro",
      "20W AI Sound Pro Virtual Surround 5.1",
      "Supported Apps: Netflix, Prime Video, Disney+ Hotstar"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "55UR7500PSC",
        "mono": true
      },
      {
        "label": "Refresh Rate",
        "value": "60 Hz Native"
      },
      {
        "label": "HDMI / USB",
        "value": "3 HDMI, 2 USB"
      },
      {
        "label": "Warranty",
        "value": "2 Years Comprehensive LG India"
      }
    ]
  },
  {
    "id": "app-samsung-washer",
    "title": "Samsung 8 kg 5 Star EcoBubble Front Load Washing Machine",
    "shortTitle": "Samsung 8kg Front Load Washer",
    "brand": "Samsung",
    "category": "Appliances",
    "price": 32990,
    "mrp": 48900,
    "discountPercent": 33,
    "rating": 4.5,
    "ratingsCount": 3820,
    "reviewsCount": 510,
    "seller": "IWQN Appliances",
    "inStock": true,
    "isNew": false,
    "popularity": 86,
    "images": [
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Inox Grey",
        "hex": "#6B7280",
        "image": "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Capacity",
    "variants": [
      "7 kg",
      "8 kg",
      "9 kg"
    ],
    "highlights": [
      "Fully-Automatic Front Load with Hygiene Steam",
      "1400 RPM Spin Speed for Faster Drying",
      "Digital Inverter Technology (20-Year Motor Warranty)",
      "AI Control with SmartThings Wi-Fi App"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "WW80T504DAN1TL",
        "mono": true
      },
      {
        "label": "Energy Rating",
        "value": "5 Star BEE Rated"
      },
      {
        "label": "Motor Warranty",
        "value": "20 Years on Digital Inverter Motor"
      }
    ]
  },
  {
    "id": "app-espresso-maker",
    "title": "Philips Barista Brew Semi-Automatic Espresso Coffee Machine",
    "shortTitle": "Philips Espresso Machine",
    "brand": "Philips",
    "category": "Appliances",
    "price": 11999,
    "mrp": 18995,
    "discountPercent": 37,
    "rating": 4.4,
    "ratingsCount": 1640,
    "reviewsCount": 280,
    "seller": "HomeNeeds Official",
    "inStock": true,
    "isNew": false,
    "popularity": 79,
    "images": [
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Brushed Steel",
        "hex": "#9CA3AF",
        "image": "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Pack",
    "variants": [
      "15-Bar Standard",
      "With Milk Frother"
    ],
    "highlights": [
      "15-Bar Italian Pressure Pump for Rich Crema",
      "Integrated Stainless Steel Steam Wand",
      "1.5L Removable Transparent Water Tank"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "PH-ESP-15B",
        "mono": true
      },
      {
        "label": "Power",
        "value": "1450 W Thermoblock Heating"
      }
    ]
  },
  {
    "id": "app-lg-split-ac",
    "title": "LG 2026 AI Dual Inverter 1.5 Ton 5 Star Split AC with VIRAAT Mode",
    "shortTitle": "LG 1.5T 5-Star Split AC",
    "brand": "LG",
    "category": "Appliances",
    "price": 44490,
    "mrp": 78990,
    "discountPercent": 44,
    "rating": 4.6,
    "ratingsCount": 7890,
    "reviewsCount": 1030,
    "seller": "IWQN Appliances",
    "inStock": true,
    "isNew": true,
    "popularity": 90,
    "images": [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Pearl White",
        "hex": "#F9FAFB",
        "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Tonnage",
    "variants": [
      "1.0 Ton",
      "1.5 Ton",
      "2.0 Ton"
    ],
    "highlights": [
      "6-in-1 Convertible Cooling (40% to 110% Capacity)",
      "100% Copper Condenser with Ocean Black Fin",
      "Cools Even at 55°C Ambient Temperature"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "TS-Q19YNZE",
        "mono": true
      },
      {
        "label": "Compressor Warranty",
        "value": "10 Years with Gas Charging"
      }
    ]
  },
  {
    "id": "app-dyson-vacuum",
    "title": "Dyson V12 Detect Slim Cord-Free Vacuum Cleaner (HEPA Filtration)",
    "shortTitle": "Dyson V12 Cord-Free Vacuum",
    "brand": "Dyson",
    "category": "Appliances",
    "price": 45900,
    "mrp": 58900,
    "discountPercent": 22,
    "rating": 4.8,
    "ratingsCount": 1940,
    "reviewsCount": 310,
    "seller": "Dyson Official",
    "inStock": true,
    "isNew": true,
    "popularity": 84,
    "images": [
      "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Yellow / Iron",
        "hex": "#EAB308",
        "image": "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Model",
    "variants": [
      "V12 Detect Slim"
    ],
    "highlights": [
      "Illuminated Cleaner Head Reveals Microscopic Dust",
      "150 Air Watts Powerful Suction • 60 Mins Runtime",
      "Piezo Sensor Automatically Adjusts Suction Power"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "DY-V12-ABS",
        "mono": true
      },
      {
        "label": "Weight",
        "value": "2.2 kg Ultra-Lightweight"
      }
    ]
  },
  {
    "id": "home-ergo-chair",
    "title": "Wakefit Featherlite Ergonomic Mesh Office Chair (Black)",
    "shortTitle": "Ergonomic Mesh Office Chair",
    "brand": "Wakefit",
    "category": "Home",
    "price": 8999,
    "mrp": 15999,
    "discountPercent": 44,
    "rating": 4.5,
    "ratingsCount": 4920,
    "reviewsCount": 730,
    "seller": "Wakefit Direct",
    "inStock": true,
    "isNew": false,
    "popularity": 88,
    "images": [
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/3.webp"
    ],
    "colors": [
      {
        "name": "Charcoal Black",
        "hex": "#1F2937",
        "image": "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp"
      }
    ],
    "variantLabel": "Backrest",
    "variants": [
      "Mid Back",
      "High Back + Headrest"
    ],
    "highlights": [
      "Dynamic Lumbar Support & Breathable Korean Mesh",
      "Multi-Lock Synchro Tilt Mechanism",
      "Class-4 BIFMA Certified Gas Lift",
      "3 Years Manufacturer Warranty"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Frame Material",
        "value": "Glass-Filled Nylon + Chrome Base"
      },
      {
        "label": "Weight Capacity",
        "value": "120 kg Tested"
      }
    ]
  },
  {
    "id": "home-nordic-sofa",
    "title": "HomeTown Nordic 3-Seater Velvet Lounge Sofa (Emerald)",
    "shortTitle": "Nordic 3-Seater Sofa",
    "brand": "Wakefit",
    "category": "Home",
    "price": 22999,
    "mrp": 39999,
    "discountPercent": 43,
    "rating": 4.3,
    "ratingsCount": 1410,
    "reviewsCount": 220,
    "seller": "HomeTown Official",
    "inStock": true,
    "isNew": true,
    "popularity": 80,
    "images": [
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/3.webp"
    ],
    "colors": [
      {
        "name": "Forest Emerald",
        "hex": "#065F46",
        "image": "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp"
      },
      {
        "name": "Slate Grey",
        "hex": "#64748B",
        "image": "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/2.webp"
      }
    ],
    "variantLabel": "Seating",
    "variants": [
      "2 Seater",
      "3 Seater"
    ],
    "highlights": [
      "Solid Acacia Wood Frame with 40-Density Foam",
      "Anti-Stain Premium Velvet Upholstery",
      "Free Carpenter Installation Included"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Dimensions",
        "value": "205 x 85 x 82 cm"
      },
      {
        "label": "Warranty",
        "value": "36 Months Structural Warranty"
      }
    ]
  },
  {
    "id": "home-study-lamp",
    "title": "Philips Hue Smart Desk Lamp with Touch Dimmer",
    "shortTitle": "Smart LED Desk Lamp",
    "brand": "Philips",
    "category": "Home",
    "price": 1899,
    "mrp": 3499,
    "discountPercent": 46,
    "rating": 4.5,
    "ratingsCount": 3120,
    "reviewsCount": 410,
    "seller": "HomeNeeds Official",
    "inStock": true,
    "isNew": false,
    "popularity": 77,
    "images": [
      "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Matte Black",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp"
      }
    ],
    "variantLabel": "Color Temp",
    "variants": [
      "3000K-6500K Tunable"
    ],
    "highlights": [
      "EyeComfort Flicker-Free LED Diffuser",
      "3 Color Modes + Stepless Touch Dimming",
      "USB-C Powered with 180° Foldable Arm"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Wattage",
        "value": "12W Energy Saving LED"
      },
      {
        "label": "CRI",
        "value": "> 90 True Color Rendering"
      }
    ]
  },
  {
    "id": "home-wakefit-mattress",
    "title": "Wakefit Orthopedic Memory Foam Queen Mattress (6 inch, Grey)",
    "shortTitle": "Wakefit Queen Mattress (6\")",
    "brand": "Wakefit",
    "category": "Home",
    "price": 9499,
    "mrp": 15499,
    "discountPercent": 39,
    "rating": 4.6,
    "ratingsCount": 29400,
    "reviewsCount": 3820,
    "seller": "Wakefit Direct",
    "inStock": true,
    "isNew": false,
    "badge": "Bestseller",
    "popularity": 93,
    "images": [
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/3.webp"
    ],
    "colors": [
      {
        "name": "Space Grey Knit",
        "hex": "#6B7280",
        "image": "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "Single (72x36)",
      "Queen (78x60)",
      "King (78x72)"
    ],
    "highlights": [
      "7-Zone Pressure Distribution Memory Foam",
      "Removable & Machine-Washable Breathable Cover",
      "10 Years Manufacturer Warranty + 100-Night Trial"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Thickness",
        "value": "6 Inches Medium-Firm"
      },
      {
        "label": "Warranty",
        "value": "10 Years Wakefit Warranty"
      }
    ]
  },
  {
    "id": "beauty-vitamin-c-serum",
    "title": "Minimalist 16% Vitamin C + Ferulic Acid Glow Serum (30 ml)",
    "shortTitle": "16% Vitamin C Glow Serum",
    "brand": "Minimalist",
    "category": "Beauty",
    "price": 599,
    "mrp": 799,
    "discountPercent": 25,
    "rating": 4.6,
    "ratingsCount": 24510,
    "reviewsCount": 3890,
    "seller": "SuperComNet",
    "inStock": true,
    "isNew": true,
    "popularity": 95,
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Amber Glass 30ml",
        "hex": "#92400E",
        "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Pack Size",
    "variants": [
      "30 ml",
      "50 ml"
    ],
    "highlights": [
      "L-Ascorbic Acid + Vitamin E + Ferulic Acid",
      "Fades Dark Spots & Boosts Collagen",
      "Fragrance-Free, Non-Comedogenic Formula"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Skin Type",
        "value": "All Skin Types (Dermatologist Tested)"
      },
      {
        "label": "Shelf Life",
        "value": "18 Months from Mfg"
      }
    ]
  },
  {
    "id": "beauty-noir-perfume",
    "title": "Bella Vita Luxury Oud & Bergamot Eau De Parfum (100 ml)",
    "shortTitle": "Luxury Oud Eau De Parfum",
    "brand": "Bella Vita",
    "category": "Beauty",
    "price": 899,
    "mrp": 1499,
    "discountPercent": 40,
    "rating": 4.4,
    "ratingsCount": 11230,
    "reviewsCount": 1420,
    "seller": "BeautyHub India",
    "inStock": true,
    "isNew": false,
    "popularity": 83,
    "images": [
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/3.webp"
    ],
    "colors": [
      {
        "name": "Oud Gold",
        "hex": "#B45309",
        "image": "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp"
      }
    ],
    "variantLabel": "Volume",
    "variants": [
      "50 ml",
      "100 ml"
    ],
    "highlights": [
      "Long-Lasting 12-Hour EDP Concentration",
      "Top Notes: Calabrian Bergamot & Cardamom",
      "IFRA-Certified Safe Essential Oils"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Fragrance Type",
        "value": "Eau de Parfum (EDP)"
      },
      {
        "label": "Ideal For",
        "value": "Unisex Evening & Festive Wear"
      }
    ]
  },
  {
    "id": "beauty-philips-trimmer",
    "title": "Philips OneBlade Hybrid Beard Trimmer & Shaver (QP1424/10)",
    "shortTitle": "Philips OneBlade Trimmer",
    "brand": "Philips",
    "category": "Beauty",
    "price": 1499,
    "mrp": 2199,
    "discountPercent": 32,
    "rating": 4.5,
    "ratingsCount": 18940,
    "reviewsCount": 2410,
    "seller": "SuperComNet",
    "inStock": true,
    "isNew": true,
    "popularity": 89,
    "images": [
      "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Lime / Charcoal",
        "hex": "#84CC16",
        "image": "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Kit",
    "variants": [
      "With 2 Stubble Combs",
      "Pro + Extra Blade"
    ],
    "highlights": [
      "Trim, Edge & Shave Any Length of Hair",
      "Dual-Sided Blade + Skin-Friendly Glide Coating",
      "100% Waterproof Wet & Dry Usage"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "QP1424/10",
        "mono": true
      },
      {
        "label": "Warranty",
        "value": "2 Years Philips India"
      }
    ]
  },
  {
    "id": "beauty-sunscreen-spf50",
    "title": "Minimalist Invisible SPF 50 PA++++ Matte Sunscreen (50 g)",
    "shortTitle": "SPF 50 PA++++ Sunscreen",
    "brand": "Minimalist",
    "category": "Beauty",
    "price": 399,
    "mrp": 499,
    "discountPercent": 20,
    "rating": 4.6,
    "ratingsCount": 15210,
    "reviewsCount": 1890,
    "seller": "BeautyHub India",
    "inStock": true,
    "isNew": false,
    "popularity": 87,
    "images": [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "50g Tube",
        "hex": "#F3F4F6",
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Pack",
    "variants": [
      "50 g",
      "100 g Combo"
    ],
    "highlights": [
      "Zero White Cast Lightweight Gel Texture",
      "4 Effective UV Filters + Vitamin A, B3, E",
      "Sweat & Water Resistant Broad Spectrum"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "SPF Rating",
        "value": "SPF 50 PA++++ In-Vivo Tested"
      }
    ]
  },
  {
    "id": "groc-almonds-1kg",
    "title": "Happilo 100% Natural Premium California Almonds (1 kg)",
    "shortTitle": "California Almonds (1 kg)",
    "brand": "Happilo",
    "category": "Grocery",
    "price": 799,
    "mrp": 1295,
    "discountPercent": 38,
    "rating": 4.7,
    "ratingsCount": 38400,
    "reviewsCount": 4120,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": false,
    "badge": "Supermart",
    "popularity": 94,
    "images": [
      "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "Resealable Pouch",
        "hex": "#D97706",
        "image": "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "variantLabel": "Weight",
    "variants": [
      "500 g",
      "1 kg",
      "2 kg Saver"
    ],
    "highlights": [
      "Handpicked Nonpareil Grade California Almonds",
      "Rich in Protein, Vitamin E & Dietary Fiber",
      "Vacuum-Sealed Zipper Pouch for Crunch"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Quantity",
        "value": "1 kg Net Weight"
      },
      {
        "label": "Dietary Preference",
        "value": "100% Vegan, Gluten-Free"
      }
    ]
  },
  {
    "id": "groc-basmati-5kg",
    "title": "India Gate Classic Extra Long Aged Basmati Rice (5 kg)",
    "shortTitle": "India Gate Basmati Rice (5 kg)",
    "brand": "India Gate",
    "category": "Grocery",
    "price": 749,
    "mrp": 1090,
    "discountPercent": 31,
    "rating": 4.6,
    "ratingsCount": 22190,
    "reviewsCount": 2450,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": false,
    "popularity": 89,
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/rice/1.webp"
    ],
    "colors": [
      {
        "name": "Aged 2 Years",
        "hex": "#FDE68A",
        "image": "https://cdn.dummyjson.com/product-images/groceries/rice/1.webp"
      }
    ],
    "variantLabel": "Pack Size",
    "variants": [
      "1 kg",
      "5 kg",
      "10 kg"
    ],
    "highlights": [
      "2-Year Aged Extra Long Slender Grains",
      "Non-Sticky Fluffy Texture for Biryani & Pulao",
      "Hygienically Packed & Lab Tested"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Net Weight",
        "value": "5 kg Pack"
      },
      {
        "label": "Grain Length",
        "value": "Extra Long (Up to 24mm cooked)"
      }
    ]
  },
  {
    "id": "groc-olive-oil-1l",
    "title": "Borges Extra Virgin Olive Oil Imported Cold Pressed (1 L)",
    "shortTitle": "Borges Extra Virgin Olive Oil",
    "brand": "Borges",
    "category": "Grocery",
    "price": 1049,
    "mrp": 1650,
    "discountPercent": 36,
    "rating": 4.7,
    "ratingsCount": 16320,
    "reviewsCount": 1840,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": false,
    "popularity": 85,
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp"
    ],
    "colors": [
      {
        "name": "1L Glass Bottle",
        "hex": "#15803D",
        "image": "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp"
      }
    ],
    "variantLabel": "Pack",
    "variants": [
      "500 ml",
      "1 Litre",
      "2 Litre Tin"
    ],
    "highlights": [
      "First Cold Pressed Spanish Olives",
      "Rich in Heart-Healthy Monounsaturated Fats",
      "Zero Cholesterol & Zero Trans Fat"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Origin",
        "value": "Imported from Spain"
      },
      {
        "label": "Shelf Life",
        "value": "24 Months"
      }
    ]
  },
  {
    "id": "mob-vivo-x100",
    "title": "vivo X100 Pro 5G ZEISS APO Telephoto (Asteroid Black, 512 GB)",
    "shortTitle": "vivo X100 Pro 5G (512 GB)",
    "brand": "vivo",
    "category": "Mobiles",
    "price": 74999,
    "mrp": 96999,
    "discountPercent": 23,
    "rating": 4.7,
    "ratingsCount": 4120,
    "reviewsCount": 640,
    "seller": "SuperComNet",
    "inStock": true,
    "isNew": true,
    "badge": "ZEISS Pro",
    "popularity": 92,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/3.webp"
    ],
    "colors": [
      {
        "name": "Asteroid Black",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "256 GB",
      "512 GB"
    ],
    "highlights": [
      "16 GB RAM | 512 GB UFS 4.0 ROM",
      "50MP 1-inch Main + 50MP ZEISS APO Floating Telephoto",
      "Dimensity 9300 Flagship SoC + V3 Imaging Chip",
      "5400 mAh Battery | 100W FlashCharge"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "V2324-IND",
        "mono": true
      },
      {
        "label": "Display",
        "value": "6.78 inch 120Hz LTPO AMOLED 3000 nits"
      }
    ]
  },
  {
    "id": "mob-poco-x6-pro",
    "title": "POCO X6 Pro 5G (Racing Grey, 256 GB) (12 GB RAM)",
    "shortTitle": "POCO X6 Pro 5G (256 GB)",
    "brand": "POCO",
    "category": "Mobiles",
    "price": 23999,
    "mrp": 30999,
    "discountPercent": 23,
    "rating": 4.5,
    "ratingsCount": 21450,
    "reviewsCount": 2980,
    "seller": "BTPLD Retail",
    "inStock": true,
    "isNew": true,
    "badge": "Value King",
    "popularity": 93,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/realme-x/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-x/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-x/3.webp"
    ],
    "colors": [
      {
        "name": "Racing Grey",
        "hex": "#4B5563",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/realme-x/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "256 GB",
      "512 GB"
    ],
    "highlights": [
      "12 GB LPDDR5X RAM | 256 GB UFS 4.0",
      "Dimensity 8300-Ultra (1.46M AnTuTu Score)",
      "6.67 inch 1.5K CrystalRes Flow AMOLED 120Hz",
      "64MP OIS Triple Camera | 67W Turbo Charge"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "2311DRK48I",
        "mono": true
      },
      {
        "label": "OS",
        "value": "Xiaomi HyperOS Out of the Box"
      }
    ]
  },
  {
    "id": "mob-pixel-8a",
    "title": "Google Pixel 8a 5G (Bay Blue, 128 GB) with Google AI",
    "shortTitle": "Google Pixel 8a 5G",
    "brand": "Pixel",
    "category": "Mobiles",
    "price": 34999,
    "mrp": 52999,
    "discountPercent": 34,
    "rating": 4.5,
    "ratingsCount": 6810,
    "reviewsCount": 890,
    "seller": "SuperComNet",
    "inStock": true,
    "isNew": false,
    "popularity": 88,
    "images": [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Bay Blue",
        "hex": "#38BDF8",
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB"
    ],
    "highlights": [
      "8 GB RAM | 128 GB ROM",
      "64MP + 13MP Best Take & Magic Editor Camera",
      "6.1 inch 120Hz Actua OLED Display",
      "Tensor G3 Chipset | IP67 Water Resistant"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "G6GPR-BAY",
        "mono": true
      },
      {
        "label": "Updates",
        "value": "7 Years Pixel Feature Drops"
      }
    ]
  },
  {
    "id": "elec-marshall-emberton",
    "title": "Marshall Emberton II 20W Portable Bluetooth Speaker (Cream)",
    "shortTitle": "Marshall Emberton II Speaker",
    "brand": "Marshall",
    "category": "Electronics",
    "price": 14999,
    "mrp": 19999,
    "discountPercent": 25,
    "rating": 4.8,
    "ratingsCount": 4180,
    "reviewsCount": 620,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": true,
    "badge": "Iconic Audio",
    "popularity": 91,
    "images": [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Black & Brass",
        "hex": "#18181B",
        "image": "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Finish",
    "variants": [
      "Black & Brass",
      "Cream"
    ],
    "highlights": [
      "360° True Stereophonic Signature Marshall Sound",
      "30+ Hours of Portable Playtime",
      "IP67 Dust & Waterproof Rugged Silicone Sleeve"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "1006234-MAR",
        "mono": true
      },
      {
        "label": "Bluetooth",
        "value": "v5.1 Stack Mode Enabled"
      }
    ]
  },
  {
    "id": "elec-keychron-k2",
    "title": "Keychron K2 Pro QMK/VIA Wireless Mechanical Keyboard (Hot-Swappable)",
    "shortTitle": "Keychron K2 Pro Mechanical",
    "brand": "Keychron",
    "category": "Electronics",
    "price": 8999,
    "mrp": 11999,
    "discountPercent": 25,
    "rating": 4.7,
    "ratingsCount": 2760,
    "reviewsCount": 410,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": true,
    "popularity": 88,
    "images": [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Carbon Aluminum",
        "hex": "#374151",
        "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Switch Type",
    "variants": [
      "K Pro Red",
      "K Pro Brown",
      "Banana Tactile"
    ],
    "highlights": [
      "75% Compact Layout with Aluminum Frame",
      "Double-Shot PBT Keycaps + Per-Key RGB Backlight",
      "Bluetooth 5.1 Multi-Device + Wired USB-C"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "K2P-H1-IN",
        "mono": true
      },
      {
        "label": "Compatibility",
        "value": "macOS, Windows & Linux"
      }
    ]
  },
  {
    "id": "elec-gopro-hero12",
    "title": "GoPro HERO12 Black 5.3K60 Ultra HD Waterproof Action Camera",
    "shortTitle": "GoPro HERO12 Black",
    "brand": "GoPro",
    "category": "Electronics",
    "price": 36990,
    "mrp": 45000,
    "discountPercent": 18,
    "rating": 4.7,
    "ratingsCount": 3190,
    "reviewsCount": 490,
    "seller": "CamWorld India",
    "inStock": true,
    "isNew": false,
    "popularity": 87,
    "images": [
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=85",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Matte Black",
        "hex": "#18181B",
        "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Bundle",
    "variants": [
      "Standard Kit",
      "Creator Edition"
    ],
    "highlights": [
      "5.3K60 + 4K120 HDR Video & 27MP RAW Photos",
      "Emmy Award-Winning HyperSmooth 6.0 Stabilization",
      "Waterproof up to 33ft (10m) Without Housing"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "CHDHX-121-RW",
        "mono": true
      },
      {
        "label": "Battery",
        "value": "1720 mAh Enduro Cold-Weather Battery"
      }
    ]
  },
  {
    "id": "elec-dell-xps13",
    "title": "Dell XPS 13 OLED Intel Core Ultra 7 (16 GB/1 TB SSD, Platinum)",
    "shortTitle": "Dell XPS 13 OLED Ultra 7",
    "brand": "Dell",
    "category": "Electronics",
    "price": 124990,
    "mrp": 159990,
    "discountPercent": 22,
    "rating": 4.8,
    "ratingsCount": 1120,
    "reviewsCount": 185,
    "seller": "IWQN Electronics",
    "inStock": true,
    "isNew": true,
    "popularity": 86,
    "images": [
      "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/1.webp",
      "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/2.webp",
      "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/3.webp"
    ],
    "colors": [
      {
        "name": "Platinum Silver",
        "hex": "#D1D5DB",
        "image": "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "512 GB SSD",
      "1 TB SSD"
    ],
    "highlights": [
      "13.4 inch 3K InfinityEdge OLED Touch Display",
      "CNC Machined Aluminum & Gorilla Glass 3 Palm Rest",
      "1.17 kg Featherlight Ultrabook • 18 Hrs Battery"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "XPS9340-U7-1TB",
        "mono": true
      },
      {
        "label": "Processor",
        "value": "Intel Core Ultra 7 155H"
      }
    ]
  },
  {
    "id": "fash-fossil-chrono",
    "title": "Fossil Neutra Chronograph Genuine Brown Leather Men Watch",
    "shortTitle": "Fossil Neutra Chrono Watch",
    "brand": "Fossil",
    "category": "Fashion",
    "price": 7495,
    "mrp": 12495,
    "discountPercent": 40,
    "rating": 4.6,
    "ratingsCount": 5410,
    "reviewsCount": 710,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": true,
    "badge": "40% Off",
    "popularity": 89,
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/3.webp"
    ],
    "colors": [
      {
        "name": "Luggage Brown",
        "hex": "#78350F",
        "image": "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp"
      }
    ],
    "variantLabel": "Dial Size",
    "variants": [
      "44 mm"
    ],
    "highlights": [
      "Quartz Chronograph Movement with 3 Sub-Dials",
      "Supple Eco-Leather Interchangeable Strap",
      "50m Water Resistant + 2 Years Fossil Warranty"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "FS5380",
        "mono": true
      },
      {
        "label": "Case Thickness",
        "value": "12 mm Satin Stainless Steel"
      }
    ]
  },
  {
    "id": "fash-timberland-boots",
    "title": "Woodland Classic Rugged Nubuck Leather Outdoor Boots (Wheat)",
    "shortTitle": "Classic Nubuck Leather Boots",
    "brand": "Woodland",
    "category": "Fashion",
    "price": 3899,
    "mrp": 6995,
    "discountPercent": 44,
    "rating": 4.5,
    "ratingsCount": 7820,
    "reviewsCount": 940,
    "seller": "FootwearHub",
    "inStock": true,
    "isNew": false,
    "popularity": 87,
    "images": [
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Wheat Tan",
        "hex": "#D97706",
        "image": "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "UK Size",
    "variants": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ],
    "highlights": [
      "Genuine Seam-Sealed Waterproof Nubuck Leather",
      "Padded Collar & Anti-Fatigue Footbed",
      "Deep-Lugged Traction Rubber Outsole"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Outer Material",
        "value": "100% Genuine Nubuck Leather"
      },
      {
        "label": "Ankle Height",
        "value": "6-Inch Mid Ankle"
      }
    ]
  },
  {
    "id": "fash-adidas-ultraboost",
    "title": "Adidas Ultraboost Light Performance Running Shoes (Multi-Accent)",
    "shortTitle": "Adidas Ultraboost Light",
    "brand": "Adidas",
    "category": "Fashion",
    "price": 9499,
    "mrp": 18999,
    "discountPercent": 50,
    "rating": 4.7,
    "ratingsCount": 4320,
    "reviewsCount": 580,
    "seller": "FootwearHub",
    "inStock": true,
    "isNew": true,
    "badge": "50% Off",
    "popularity": 91,
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/3.webp"
    ],
    "colors": [
      {
        "name": "Pastel Multi",
        "hex": "#F472B6",
        "image": "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/1.webp"
      }
    ],
    "variantLabel": "UK Size",
    "variants": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9"
    ],
    "highlights": [
      "30% Lighter Boost Midsole for Epic Energy Return",
      "Primeknit+ Forged Adaptive Mesh Upper",
      "Continental Rubber Wet-Grip Outsole"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Midsole Drop",
        "value": "10 mm Performance Drop"
      },
      {
        "label": "Surface",
        "value": "Road & Track Running"
      }
    ]
  },
  {
    "id": "fash-aldo-crossbody",
    "title": "ALDO Quilted Chain Crossbody Shoulder Bag (Blush Rose)",
    "shortTitle": "ALDO Quilted Crossbody Bag",
    "brand": "ALDO",
    "category": "Fashion",
    "price": 2799,
    "mrp": 5999,
    "discountPercent": 53,
    "rating": 4.6,
    "ratingsCount": 3120,
    "reviewsCount": 410,
    "seller": "StyleVault India",
    "inStock": true,
    "isNew": true,
    "popularity": 85,
    "images": [
      "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/3.webp"
    ],
    "colors": [
      {
        "name": "Blush Pink",
        "hex": "#F9A8D4",
        "image": "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/1.webp"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "One Size"
    ],
    "highlights": [
      "Diamond-Quilted Vegan Leather Finish",
      "Polished Gold-Tone Chain Strap & Turn-Lock",
      "Interior Card Slots & Zippered Pocket"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Dimensions",
        "value": "24 cm x 16 cm x 7 cm"
      }
    ]
  },
  {
    "id": "app-samsung-fridge",
    "title": "Samsung 653L Frost-Free Convertible 5-in-1 Side-by-Side Refrigerator",
    "shortTitle": "Samsung 653L Side-by-Side Fridge",
    "brand": "Samsung",
    "category": "Appliances",
    "price": 76990,
    "mrp": 113000,
    "discountPercent": 32,
    "rating": 4.7,
    "ratingsCount": 2840,
    "reviewsCount": 410,
    "seller": "IWQN Appliances",
    "inStock": true,
    "isNew": true,
    "badge": "Convertible",
    "popularity": 89,
    "images": [
      "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Refined Inox",
        "hex": "#6B7280",
        "image": "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Capacity",
    "variants": [
      "653 Litres"
    ],
    "highlights": [
      "Twin Cooling Plus + Wi-Fi SmartThings AI Energy Mode",
      "Convert Freezer to Fridge in Seconds (5 Modes)",
      "20 Years Digital Inverter Compressor Warranty"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "RS76CG8003S9HL",
        "mono": true
      },
      {
        "label": "Energy Rating",
        "value": "3 Star BEE Rated"
      }
    ]
  },
  {
    "id": "app-kitchenaid-mixer",
    "title": "KitchenAid Artisan 4.8L Heavy-Duty Stand Mixer (Empire Red)",
    "shortTitle": "KitchenAid Artisan Mixer",
    "brand": "KitchenAid",
    "category": "Appliances",
    "price": 38990,
    "mrp": 49990,
    "discountPercent": 22,
    "rating": 4.9,
    "ratingsCount": 1520,
    "reviewsCount": 290,
    "seller": "HomeNeeds Official",
    "inStock": true,
    "isNew": false,
    "badge": "4.9 ★ Top Rated",
    "popularity": 85,
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/1.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/2.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/3.webp"
    ],
    "colors": [
      {
        "name": "Empire Red",
        "hex": "#DC2626",
        "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/1.webp"
      }
    ],
    "variantLabel": "Bowl Size",
    "variants": [
      "4.8 Litre Stainless Bowl"
    ],
    "highlights": [
      "Full Die-Cast Metal Construction (10 Speeds)",
      "59-Point Planetary Mixing Action",
      "Includes Wire Whip, Dough Hook & Flat Beater"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "5KSM150PSEER",
        "mono": true
      },
      {
        "label": "Warranty",
        "value": "5 Years Motor Warranty"
      }
    ]
  },
  {
    "id": "app-philips-airfryer",
    "title": "Philips Digital Air Fryer XXL 6.2L with Rapid Air Technology",
    "shortTitle": "Philips Digital Air Fryer 6.2L",
    "brand": "Philips",
    "category": "Appliances",
    "price": 9499,
    "mrp": 15995,
    "discountPercent": 41,
    "rating": 4.6,
    "ratingsCount": 14200,
    "reviewsCount": 1890,
    "seller": "HomeNeeds Official",
    "inStock": true,
    "isNew": true,
    "popularity": 92,
    "images": [
      "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Gloss Black",
        "hex": "#18181B",
        "image": "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Capacity",
    "variants": [
      "4.1 Litre",
      "6.2 Litre XXL"
    ],
    "highlights": [
      "Up to 90% Less Fat with Starfish Rapid Air Flow",
      "Touchscreen with 7 One-Touch Cooking Presets",
      "Dishwasher-Safe QuickClean Non-Stick Basket"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "HD9270/90",
        "mono": true
      },
      {
        "label": "Power",
        "value": "2000 W Fast Pre-Heat"
      }
    ]
  },
  {
    "id": "app-dyson-purifier",
    "title": "Dyson Purifier Cool Formaldehyde TP09 HEPA H13 Air Purifier",
    "shortTitle": "Dyson TP09 HEPA Purifier",
    "brand": "Dyson",
    "category": "Appliances",
    "price": 49900,
    "mrp": 56900,
    "discountPercent": 12,
    "rating": 4.7,
    "ratingsCount": 1120,
    "reviewsCount": 180,
    "seller": "Dyson Official",
    "inStock": true,
    "isNew": false,
    "popularity": 82,
    "images": [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "White / Gold",
        "hex": "#FDE68A",
        "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Coverage",
    "variants": [
      "Up to 600 sq. ft."
    ],
    "highlights": [
      "Captures 99.95% of Ultrafine Particles (0.1 Microns)",
      "Solid-State Formaldehyde Sensor + Catalytic Filter",
      "350° Oscillation & Night Quiet Mode"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "TP09-WHT-GLD",
        "mono": true
      },
      {
        "label": "App Control",
        "value": "MyDyson Wi-Fi + Alexa / Siri"
      }
    ]
  },
  {
    "id": "home-ceramic-dinnerware",
    "title": "Ellementry Handcrafted Matte Stoneware Dinner Set (16 Pieces)",
    "shortTitle": "Handcrafted Ceramic Dinner Set",
    "brand": "Ellementry",
    "category": "Home",
    "price": 3499,
    "mrp": 5999,
    "discountPercent": 42,
    "rating": 4.6,
    "ratingsCount": 2340,
    "reviewsCount": 340,
    "seller": "HomeNeeds Official",
    "inStock": true,
    "isNew": true,
    "popularity": 84,
    "images": [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Oatmeal Speckle",
        "hex": "#E5E7EB",
        "image": "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Set Size",
    "variants": [
      "12 Pieces",
      "16 Pieces",
      "24 Pieces"
    ],
    "highlights": [
      "4 Dinner Plates, 4 Side Plates, 4 Soup Bowls, 4 Mugs",
      "Microwave, Oven & Dishwasher Safe Glazed Ceramic",
      "100% Lead-Free & Food-Safe Artisan Finish"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Material",
        "value": "High-Fired Glazed Stoneware"
      }
    ]
  },
  {
    "id": "home-cotton-throw",
    "title": "Jaipur Living Handwoven Organic Waffle Cotton Throw Blanket",
    "shortTitle": "Handwoven Waffle Throw",
    "brand": "Jaipur Living",
    "category": "Home",
    "price": 1299,
    "mrp": 2499,
    "discountPercent": 48,
    "rating": 4.5,
    "ratingsCount": 3820,
    "reviewsCount": 490,
    "seller": "HomeTown Official",
    "inStock": true,
    "isNew": false,
    "popularity": 81,
    "images": [
      "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Sage Mist",
        "hex": "#86EFAC",
        "image": "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Dimensions",
    "variants": [
      "150 x 200 cm"
    ],
    "highlights": [
      "100% Combed Organic Indian Cotton",
      "Breathable All-Season Honeycomb Weave",
      "Hand-Knotted Tassel Borders"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Care",
        "value": "Machine Wash Gentle Cycle"
      }
    ]
  },
  {
    "id": "home-oak-desk",
    "title": "Urban Ladder Minimalist Solid Oak & Steel Work-From-Home Desk",
    "shortTitle": "Solid Oak Study & Work Desk",
    "brand": "Urban Ladder",
    "category": "Home",
    "price": 11999,
    "mrp": 19999,
    "discountPercent": 40,
    "rating": 4.6,
    "ratingsCount": 2140,
    "reviewsCount": 310,
    "seller": "HomeTown Official",
    "inStock": true,
    "isNew": true,
    "popularity": 86,
    "images": [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Natural Oak",
        "hex": "#D97706",
        "image": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Width",
    "variants": [
      "120 cm",
      "140 cm"
    ],
    "highlights": [
      "Scratch-Resistant Solid Oak Veneer Tabletop",
      "Powder-Coated Matte Steel A-Frame Legs",
      "Built-In Cable Management Grommet"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Dimensions",
        "value": "120 x 60 x 75 cm"
      }
    ]
  },
  {
    "id": "home-monstera-planter",
    "title": "Ugaoo Air-Purifying Indoor Monstera Plant in Ceramic Planter",
    "shortTitle": "Indoor Plant & Ceramic Pot",
    "brand": "Ugaoo",
    "category": "Home",
    "price": 799,
    "mrp": 1399,
    "discountPercent": 43,
    "rating": 4.5,
    "ratingsCount": 6410,
    "reviewsCount": 820,
    "seller": "HomeNeeds Official",
    "inStock": true,
    "isNew": false,
    "popularity": 83,
    "images": [
      "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/1.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/1.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/2.webp"
    ],
    "colors": [
      {
        "name": "Ivory Ceramic",
        "hex": "#F9FAFB",
        "image": "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/1.webp"
      }
    ],
    "variantLabel": "Pot Size",
    "variants": [
      "5 inch Tabletop",
      "7 inch Floor"
    ],
    "highlights": [
      "Naturally Filters Indoor Air & Brightens Desks",
      "Low Maintenance — Water Twice a Week",
      "Includes Nutrient-Rich Coco Peat Potting Mix"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Light Needs",
        "value": "Indirect Bright Room Light"
      }
    ]
  },
  {
    "id": "beauty-hydrating-cream",
    "title": "Clinique Moisture Surge 100H Auto-Replenishing Hydrator Gel (50 ml)",
    "shortTitle": "Moisture Surge 100H Gel",
    "brand": "Clinique",
    "category": "Beauty",
    "price": 2650,
    "mrp": 3150,
    "discountPercent": 16,
    "rating": 4.8,
    "ratingsCount": 5420,
    "reviewsCount": 740,
    "seller": "BeautyHub India",
    "inStock": true,
    "isNew": true,
    "badge": "Bestseller",
    "popularity": 90,
    "images": [
      "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp",
      "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/2.webp"
    ],
    "colors": [
      {
        "name": "50ml Jar",
        "hex": "#FDA4AF",
        "image": "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "30 ml",
      "50 ml",
      "75 ml"
    ],
    "highlights": [
      "Aloe Bio-Ferment + Hyaluronic Acid Complex",
      "100 Hours of Non-Stop Oil-Free Hydration",
      "100% Fragrance-Free & Allergy Tested"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Skin Type",
        "value": "Dry, Combination & Sensitive Skin"
      }
    ]
  },
  {
    "id": "beauty-makeup-kit",
    "title": "Maybelline New York Everyday Glam Essential Makeup Combo (5 Pcs)",
    "shortTitle": "Maybelline Glam Makeup Kit",
    "brand": "Maybelline",
    "category": "Beauty",
    "price": 1499,
    "mrp": 2595,
    "discountPercent": 42,
    "rating": 4.5,
    "ratingsCount": 9120,
    "reviewsCount": 1180,
    "seller": "BeautyHub India",
    "inStock": true,
    "isNew": false,
    "popularity": 88,
    "images": [
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
      "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"
    ],
    "colors": [
      {
        "name": "Warm Nude Edit",
        "hex": "#D97706",
        "image": "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp"
      }
    ],
    "variantLabel": "Shade",
    "variants": [
      "Fair / Ivory",
      "Medium / Warm",
      "Tan / Deep"
    ],
    "highlights": [
      "Includes Fit Me Foundation, Colossal Kajal & Vinyl Ink",
      "16-Hour Transfer-Proof Matte Wear",
      "Dermatologist & Ophthalmologist Tested"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Items Included",
        "value": "5 Full-Size Makeup Essentials"
      }
    ]
  },
  {
    "id": "beauty-eyeshadow-palette",
    "title": "Lakmé Absolute 12-Shade Velvet Matte & Shimmer Eyeshadow Palette",
    "shortTitle": "12-Shade Velvet Eye Palette",
    "brand": "Lakmé",
    "category": "Beauty",
    "price": 899,
    "mrp": 1550,
    "discountPercent": 42,
    "rating": 4.4,
    "ratingsCount": 7340,
    "reviewsCount": 910,
    "seller": "BeautyHub India",
    "inStock": true,
    "isNew": true,
    "popularity": 84,
    "images": [
      "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp"
    ],
    "colors": [
      {
        "name": "Rose & Bronze",
        "hex": "#BE123C",
        "image": "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp"
      }
    ],
    "variantLabel": "Edition",
    "variants": [
      "Rose Gold",
      "Smokey Evening"
    ],
    "highlights": [
      "Richly Pigmented One-Stroke Blendable Formula",
      "7 Butter Mattes + 5 Metallic Foil Shimmers",
      "Built-In Full-Size Vanity Mirror"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Net Weight",
        "value": "18 g"
      }
    ]
  },
  {
    "id": "beauty-forest-mist",
    "title": "Forest Essentials Ayurvedic Nargis & Sandalwood Body Mist (130 ml)",
    "shortTitle": "Nargis & Sandalwood Body Mist",
    "brand": "Forest Essentials",
    "category": "Beauty",
    "price": 1995,
    "mrp": 2495,
    "discountPercent": 20,
    "rating": 4.7,
    "ratingsCount": 3120,
    "reviewsCount": 410,
    "seller": "BeautyHub India",
    "inStock": true,
    "isNew": false,
    "popularity": 82,
    "images": [
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/3.webp"
    ],
    "colors": [
      {
        "name": "130ml Glass Spray",
        "hex": "#B45309",
        "image": "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp"
      }
    ],
    "variantLabel": "Volume",
    "variants": [
      "130 ml"
    ],
    "highlights": [
      "Steam-Distilled Pure Floral Waters & Essential Oils",
      "Alcohol-Free Hydrating Skin Mist",
      "Crafted with Traditional Ayurvedic Recipes"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Key Ingredients",
        "value": "Kashmiri Nargis, Mysore Sandalwood"
      }
    ]
  },
  {
    "id": "groc-lavazza-coffee",
    "title": "Lavazza Crema e Aroma Italian Espresso Whole Coffee Beans (1 kg)",
    "shortTitle": "Lavazza Espresso Beans (1 kg)",
    "brand": "Lavazza",
    "category": "Grocery",
    "price": 1399,
    "mrp": 1950,
    "discountPercent": 28,
    "rating": 4.7,
    "ratingsCount": 8420,
    "reviewsCount": 1090,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": true,
    "badge": "Imported",
    "popularity": 89,
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/1.webp"
    ],
    "colors": [
      {
        "name": "Medium Roast 1kg",
        "hex": "#451A03",
        "image": "https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/1.webp"
      }
    ],
    "variantLabel": "Roast",
    "variants": [
      "500 g",
      "1 kg Whole Bean"
    ],
    "highlights": [
      "Balanced Blend of Arabica & Robusta Beans",
      "Rich Velvety Crema for Espresso & Cappuccino",
      "Aroma-Lock Valve Freshness Pack"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Roast Intensity",
        "value": "8 / 10 Medium Roast"
      }
    ]
  },
  {
    "id": "groc-kashmiri-honey",
    "title": "Organic India Raw Unprocessed Kashmiri Acacia Forest Honey (500 g)",
    "shortTitle": "Raw Kashmiri Forest Honey",
    "brand": "Organic India",
    "category": "Grocery",
    "price": 449,
    "mrp": 650,
    "discountPercent": 31,
    "rating": 4.6,
    "ratingsCount": 14120,
    "reviewsCount": 1840,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": false,
    "popularity": 88,
    "images": [
      "https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp"
    ],
    "colors": [
      {
        "name": "500g Glass Jar",
        "hex": "#D97706",
        "image": "https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp"
      }
    ],
    "variantLabel": "Weight",
    "variants": [
      "500 g",
      "1 kg Jar"
    ],
    "highlights": [
      "100% Pure NMR-Tested Honey — Zero Added Sugar",
      "Harvested from High-Altitude Himalayan Flora",
      "Rich in Natural Enzymes & Antioxidants"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Certification",
        "value": "FSSAI & USDA Organic Certified"
      }
    ]
  },
  {
    "id": "groc-matcha-tea",
    "title": "Vahdam Ceremonial Grade Japanese Matcha Green Tea Powder (100 g)",
    "shortTitle": "Vahdam Matcha Green Tea",
    "brand": "Vahdam",
    "category": "Grocery",
    "price": 899,
    "mrp": 1399,
    "discountPercent": 36,
    "rating": 4.5,
    "ratingsCount": 4120,
    "reviewsCount": 510,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": true,
    "popularity": 82,
    "images": [
      "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "100g Air-Tight Tin",
        "hex": "#15803D",
        "image": "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Pack",
    "variants": [
      "50 g Tin",
      "100 g Tin"
    ],
    "highlights": [
      "Shade-Grown First Harvest Stone-Ground Leaves",
      "Smooth Umami Taste for Lattes & Iced Matcha",
      "High L-Theanine & Antioxidant Catechins"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Origin",
        "value": "Shizuoka Prefecture, Japan"
      }
    ]
  },
  {
    "id": "groc-lindt-chocolate",
    "title": "Lindt Excellence 70% Cocoa Swiss Dark Chocolate Combo (3 × 100 g)",
    "shortTitle": "Lindt 70% Dark Chocolate Pack",
    "brand": "Lindt",
    "category": "Grocery",
    "price": 949,
    "mrp": 1350,
    "discountPercent": 30,
    "rating": 4.8,
    "ratingsCount": 11200,
    "reviewsCount": 1410,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": false,
    "popularity": 90,
    "images": [
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "70% Cocoa Pack of 3",
        "hex": "#451A03",
        "image": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Cocoa %",
    "variants": [
      "70% Dark (3 Bars)",
      "85% Extra Dark (3 Bars)"
    ],
    "highlights": [
      "Crafted by Swiss Master Chocolatiers Since 1845",
      "Thin Refined Bars for Full Cocoa Aroma",
      "Cold-Packed for Melt-Free Delivery"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Origin",
        "value": "Imported from Switzerland"
      }
    ]
  },
  {
    "id": "mob-iphone-15-pro-max",
    "title": "Apple iPhone 15 Pro Max (Natural Titanium, 256 GB)",
    "shortTitle": "iPhone 15 Pro Max (256 GB)",
    "brand": "Apple",
    "category": "Mobiles",
    "price": 134900,
    "mrp": 159900,
    "discountPercent": 16,
    "rating": 4.9,
    "ratingsCount": 18420,
    "reviewsCount": 2410,
    "seller": "Treasure Haul Online",
    "inStock": true,
    "isNew": true,
    "badge": "Flagship",
    "popularity": 98,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/3.webp"
    ],
    "colors": [
      {
        "name": "Natural Titanium",
        "hex": "#9CA3AF",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "256 GB",
      "512 GB",
      "1 TB"
    ],
    "highlights": [
      "Aerospace-Grade Titanium Design + Action Button",
      "17.02 cm (6.7 inch) Super Retina XDR 120Hz ProMotion",
      "48MP Main | 5x Telephoto Optical Zoom",
      "A17 Pro 3nm Chipset with Hardware Ray Tracing"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "MU773HN/A",
        "mono": true
      },
      {
        "label": "Processor",
        "value": "A17 Pro 6-Core GPU"
      }
    ]
  },
  {
    "id": "mob-galaxy-z-flip5",
    "title": "Samsung Galaxy Z Flip5 5G (Mint, 256 GB) (8 GB RAM)",
    "shortTitle": "Galaxy Z Flip5 5G (Mint)",
    "brand": "Samsung",
    "category": "Mobiles",
    "price": 69999,
    "mrp": 99999,
    "discountPercent": 30,
    "rating": 4.6,
    "ratingsCount": 5410,
    "reviewsCount": 720,
    "seller": "BTPLD Retail",
    "inStock": true,
    "isNew": true,
    "badge": "Foldable",
    "popularity": 90,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/3.webp"
    ],
    "colors": [
      {
        "name": "Mint",
        "hex": "#6EE7B7",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "256 GB",
      "512 GB"
    ],
    "highlights": [
      "3.4 inch Flex Window Cover Screen",
      "Snapdragon 8 Gen 2 for Galaxy",
      "FlexCam Hands-Free Selfies at Any Angle"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "SM-F731BLGAINS",
        "mono": true
      },
      {
        "label": "Water Resistance",
        "value": "IPX8 Foldable Armor Aluminum"
      }
    ]
  },
  {
    "id": "mob-oneplus-nord-ce4",
    "title": "OnePlus Nord CE 4 5G (Dark Chrome, 128 GB) (8 GB RAM)",
    "shortTitle": "OnePlus Nord CE 4 5G",
    "brand": "OnePlus",
    "category": "Mobiles",
    "price": 22999,
    "mrp": 26999,
    "discountPercent": 15,
    "rating": 4.4,
    "ratingsCount": 16210,
    "reviewsCount": 2140,
    "seller": "TrueComRetail",
    "inStock": true,
    "isNew": false,
    "popularity": 89,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/3.webp"
    ],
    "colors": [
      {
        "name": "Dark Chrome",
        "hex": "#374151",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB",
      "256 GB"
    ],
    "highlights": [
      "Snapdragon 7 Gen 3 | 100W SUPERVOOC Charging",
      "5500 mAh All-Day Battery",
      "50MP Sony LYT-600 OIS Camera"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "CPH2613",
        "mono": true
      }
    ]
  },
  {
    "id": "mob-xiaomi-14",
    "title": "Xiaomi 14 5G Leica Summilux Optics (Jade Green, 512 GB)",
    "shortTitle": "Xiaomi 14 5G Leica (512 GB)",
    "brand": "Redmi",
    "category": "Mobiles",
    "price": 59999,
    "mrp": 79999,
    "discountPercent": 25,
    "rating": 4.7,
    "ratingsCount": 3890,
    "reviewsCount": 510,
    "seller": "SuperComNet",
    "inStock": false,
    "isNew": true,
    "badge": "Leica Lens",
    "popularity": 87,
    "images": [
      "https://cdn.dummyjson.com/product-images/smartphones/realme-c35/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-c35/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/realme-c35/3.webp"
    ],
    "colors": [
      {
        "name": "Jade Green",
        "hex": "#059669",
        "image": "https://cdn.dummyjson.com/product-images/smartphones/realme-c35/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "512 GB"
    ],
    "highlights": [
      "12 GB RAM | 512 GB UFS 4.0 Storage",
      "Leica 50MP Triple Pro Camera System",
      "Snapdragon 8 Gen 3 | 90W HyperCharge"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "23127PN0CG",
        "mono": true
      }
    ]
  },
  {
    "id": "elec-bose-qc-ultra",
    "title": "Bose QuietComfort Ultra Spatial Audio Wireless ANC Headphones",
    "shortTitle": "Bose QuietComfort Ultra",
    "brand": "Bose",
    "category": "Electronics",
    "price": 29900,
    "mrp": 35900,
    "discountPercent": 17,
    "rating": 4.8,
    "ratingsCount": 3120,
    "reviewsCount": 440,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": true,
    "badge": "Spatial ANC",
    "popularity": 92,
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Sandstone White",
        "hex": "#E5E7EB",
        "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp"
      }
    ],
    "variantLabel": "Edition",
    "variants": [
      "Standard ANC"
    ],
    "highlights": [
      "Breakthrough Bose Immersive Spatial Audio",
      "World-Class CustomTune Noise Cancellation",
      "24 Hours Battery Life with Plush Leather Cushions"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "QC-ULT-8800",
        "mono": true
      }
    ]
  },
  {
    "id": "elec-apple-watch-s10",
    "title": "Apple Watch Series 10 GPS 46mm Jet Black Aluminium Case",
    "shortTitle": "Apple Watch Series 10 (46mm)",
    "brand": "Apple",
    "category": "Electronics",
    "price": 44900,
    "mrp": 49900,
    "discountPercent": 10,
    "rating": 4.9,
    "ratingsCount": 4820,
    "reviewsCount": 610,
    "seller": "Treasure Haul Online",
    "inStock": true,
    "isNew": true,
    "badge": "New Release",
    "popularity": 95,
    "images": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/2.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/3.webp"
    ],
    "colors": [
      {
        "name": "Jet Black",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp"
      }
    ],
    "variantLabel": "Case Size",
    "variants": [
      "42 mm",
      "46 mm"
    ],
    "highlights": [
      "Thinnest Apple Watch with Largest Wide-Angle OLED",
      "ECG, Sleep Apnea Alerts & Depth Gauge",
      "80% Fast Charge in 30 Minutes"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "MWWP3HN/A",
        "mono": true
      }
    ]
  },
  {
    "id": "elec-galaxy-tab-s9fe",
    "title": "Samsung Galaxy Tab S9 FE 10.9 inch Wi-Fi Tablet with S Pen (128 GB)",
    "shortTitle": "Samsung Galaxy Tab S9 FE",
    "brand": "Samsung",
    "category": "Electronics",
    "price": 29999,
    "mrp": 44999,
    "discountPercent": 33,
    "rating": 4.6,
    "ratingsCount": 6120,
    "reviewsCount": 790,
    "seller": "IWQN Electronics",
    "inStock": true,
    "isNew": false,
    "popularity": 88,
    "images": [
      "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/1.webp",
      "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/2.webp",
      "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/3.webp"
    ],
    "colors": [
      {
        "name": "Mint",
        "hex": "#6EE7B7",
        "image": "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/1.webp"
      }
    ],
    "variantLabel": "Storage",
    "variants": [
      "128 GB Wi-Fi",
      "256 GB 5G"
    ],
    "highlights": [
      "In-Box IP68 S Pen for Note-Taking & Sketching",
      "90Hz Vision Booster WUXGA+ Display",
      "8000 mAh Battery with Dual AKG Dolby Speakers"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "SM-X510NLGAINS",
        "mono": true
      }
    ]
  },
  {
    "id": "elec-logitech-gprox",
    "title": "Logitech G PRO X SUPERLIGHT 2 Wireless 32K DPI Esports Mouse",
    "shortTitle": "Logitech G PRO X Superlight 2",
    "brand": "Logitech",
    "category": "Electronics",
    "price": 12495,
    "mrp": 16995,
    "discountPercent": 26,
    "rating": 4.8,
    "ratingsCount": 2140,
    "reviewsCount": 310,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": true,
    "popularity": 86,
    "images": [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Matte Black",
        "hex": "#18181B",
        "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Color",
    "variants": [
      "Black",
      "White"
    ],
    "highlights": [
      "60g Ultra-Lightweight Pro Esports Chassis",
      "HERO 2 32,000 DPI Sensor + 4000Hz Polling",
      "LIGHTFORCE Hybrid Optical-Mechanical Switches"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "910-006628",
        "mono": true
      }
    ]
  },
  {
    "id": "fash-puma-rsx",
    "title": "PUMA RS-X Efekt Turbo Retro Chunky Sneakers (White & Indigo)",
    "shortTitle": "PUMA RS-X Efekt Sneakers",
    "brand": "Puma",
    "category": "Fashion",
    "price": 4499,
    "mrp": 9999,
    "discountPercent": 55,
    "rating": 4.5,
    "ratingsCount": 3920,
    "reviewsCount": 480,
    "seller": "FootwearHub",
    "inStock": true,
    "isNew": true,
    "badge": "55% Off",
    "popularity": 90,
    "images": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/3.webp"
    ],
    "colors": [
      {
        "name": "Chalk / Indigo",
        "hex": "#312E81",
        "image": "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp"
      }
    ],
    "variantLabel": "UK Size",
    "variants": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ],
    "highlights": [
      "Running System Cushioning Midsole Technology",
      "Suede & Ripstop Mesh Layered Upper",
      "Sculpted Chunky Streetwear Outsole"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Closure",
        "value": "Lace-Up"
      }
    ]
  },
  {
    "id": "fash-zara-blazer",
    "title": "Raymond Tailored Linen Blend Single-Breasted Men Blazer (Navy)",
    "shortTitle": "Tailored Linen Men Blazer",
    "brand": "Raymond",
    "category": "Fashion",
    "price": 4999,
    "mrp": 9999,
    "discountPercent": 50,
    "rating": 4.6,
    "ratingsCount": 2140,
    "reviewsCount": 290,
    "seller": "StyleVault India",
    "inStock": true,
    "isNew": true,
    "popularity": 85,
    "images": [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Midnight Navy",
        "hex": "#1E3A8A",
        "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "38",
      "40",
      "42",
      "44"
    ],
    "highlights": [
      "Breathable Linen-Wool Tailored Blend",
      "Notch Lapel with Dual Back Vents",
      "Includes Protective Garment Travel Bag"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Fit",
        "value": "Slim Tailored"
      }
    ]
  },
  {
    "id": "fash-tommy-wallet",
    "title": "Tommy Hilfiger Genuine Leather RFID Wallet & Belt Gift Combo",
    "shortTitle": "Tommy Leather Wallet & Belt",
    "brand": "Tommy Hilfiger",
    "category": "Fashion",
    "price": 1999,
    "mrp": 3999,
    "discountPercent": 50,
    "rating": 4.5,
    "ratingsCount": 6810,
    "reviewsCount": 840,
    "seller": "StyleVault India",
    "inStock": true,
    "isNew": false,
    "badge": "Gift Box",
    "popularity": 88,
    "images": [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Espresso Brown",
        "hex": "#451A03",
        "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Belt Size",
    "variants": [
      "32",
      "34",
      "36",
      "38"
    ],
    "highlights": [
      "100% Full-Grain Soft Drum-Dyed Leather",
      "Built-In RFID Protection Layer in Wallet",
      "Reversible Black/Brown Buckle Belt Included"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Card Slots",
        "value": "6 Card Slots + 2 Cash Compartments"
      }
    ]
  },
  {
    "id": "fash-rayban-wayfarer",
    "title": "Ray-Ban Original Wayfarer Classic Acetate Sunglasses (Matte Black)",
    "shortTitle": "Ray-Ban Wayfarer Classic",
    "brand": "Ray-Ban",
    "category": "Fashion",
    "price": 6290,
    "mrp": 9890,
    "discountPercent": 36,
    "rating": 4.7,
    "ratingsCount": 3420,
    "reviewsCount": 410,
    "seller": "RetailNet",
    "inStock": true,
    "isNew": false,
    "popularity": 84,
    "images": [
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/2.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/3.webp"
    ],
    "colors": [
      {
        "name": "Matte Black",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp"
      }
    ],
    "variantLabel": "Frame Size",
    "variants": [
      "50 mm Standard",
      "54 mm Large"
    ],
    "highlights": [
      "Iconic Handcrafted Italian Acetate Frame",
      "Crystal Green UV400 Protective Lenses"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "RB2140F-901S",
        "mono": true
      }
    ]
  },
  {
    "id": "app-sony-bravia-65",
    "title": "Sony Bravia 65 inch 4K Ultra HD Smart Google TV (KD-65X74L)",
    "shortTitle": "Sony Bravia 65\" 4K Google TV",
    "brand": "Sony",
    "category": "Appliances",
    "price": 72990,
    "mrp": 139900,
    "discountPercent": 48,
    "rating": 4.8,
    "ratingsCount": 5120,
    "reviewsCount": 740,
    "seller": "IWQN Appliances",
    "inStock": true,
    "isNew": true,
    "badge": "48% Off",
    "popularity": 94,
    "images": [
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Brushed Black",
        "hex": "#18181B",
        "image": "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Screen Size",
    "variants": [
      "55 inch",
      "65 inch"
    ],
    "highlights": [
      "X1 4K Processor + Live Color & Motionflow XR",
      "20W Open Baffle Dolby Audio Speakers",
      "Google TV with Voice Search & Apple AirPlay"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "KD-65X74L",
        "mono": true
      }
    ]
  },
  {
    "id": "app-bosch-washer",
    "title": "Bosch 9 kg 5 Star Serie 6 AI ActiveWater+ Front Load Washer",
    "shortTitle": "Bosch 9kg Serie 6 Washer",
    "brand": "Bosch",
    "category": "Appliances",
    "price": 38990,
    "mrp": 58990,
    "discountPercent": 34,
    "rating": 4.7,
    "ratingsCount": 3120,
    "reviewsCount": 460,
    "seller": "IWQN Appliances",
    "inStock": true,
    "isNew": false,
    "popularity": 87,
    "images": [
      "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Silver Inox",
        "hex": "#9CA3AF",
        "image": "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Capacity",
    "variants": [
      "8 kg",
      "9 kg"
    ],
    "highlights": [
      "EcoSilence Drive Brushless Motor (12-Year Warranty)",
      "Anti-Wrinkle Steam + SpeedPerfect 65% Faster",
      "In-Built Heater for 99.9% Germ Elimination"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "WGA1420TIN",
        "mono": true
      }
    ]
  },
  {
    "id": "app-delonghi-coffee",
    "title": "De'Longhi Dedica Arte Italian Espresso & Cappuccino Maker",
    "shortTitle": "De'Longhi Dedica Espresso",
    "brand": "De'Longhi",
    "category": "Appliances",
    "price": 21990,
    "mrp": 29990,
    "discountPercent": 27,
    "rating": 4.7,
    "ratingsCount": 1840,
    "reviewsCount": 290,
    "seller": "HomeNeeds Official",
    "inStock": true,
    "isNew": true,
    "popularity": 85,
    "images": [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Metal Silver",
        "hex": "#D1D5DB",
        "image": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Edition",
    "variants": [
      "Stainless Steel"
    ],
    "highlights": [
      "Slim 15cm Footprint Full Stainless Body",
      "My LatteArt Steam Wand for Silky Microfoam",
      "15-Bar Professional Pressure + Metal Tamper"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "EC885.M",
        "mono": true
      }
    ]
  },
  {
    "id": "app-faber-chimney",
    "title": "Faber Prestige 4-Zone Built-In Electric Glass Cooktop & Hob",
    "shortTitle": "Faber Electric Glass Cooktop",
    "brand": "Faber",
    "category": "Appliances",
    "price": 13490,
    "mrp": 26990,
    "discountPercent": 50,
    "rating": 4.4,
    "ratingsCount": 8420,
    "reviewsCount": 1120,
    "seller": "HomeNeeds Official",
    "inStock": false,
    "isNew": false,
    "popularity": 84,
    "images": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/1.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/2.webp"
    ],
    "colors": [
      {
        "name": "Black Glass",
        "hex": "#18181B",
        "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/1.webp"
      }
    ],
    "variantLabel": "Width",
    "variants": [
      "60 cm (2-4 Burner)",
      "90 cm (4-5 Burner)"
    ],
    "highlights": [
      "Filterless Thermal Autoclean Technology",
      "Touch + Motion Gesture Control Panel",
      "12 Years Motor Warranty"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "HOOD-CREST-60",
        "mono": true
      }
    ]
  },
  {
    "id": "home-fabindia-bedsheet",
    "title": "FabIndia 300 TC Pure Cotton King Size Bedsheet with 2 Pillow Covers",
    "shortTitle": "300 TC Cotton King Bedsheet",
    "brand": "FabIndia",
    "category": "Home",
    "price": 1699,
    "mrp": 3299,
    "discountPercent": 48,
    "rating": 4.5,
    "ratingsCount": 7420,
    "reviewsCount": 910,
    "seller": "HomeTown Official",
    "inStock": true,
    "isNew": true,
    "popularity": 87,
    "images": [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Ivory Linen",
        "hex": "#F3F4F6",
        "image": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Size",
    "variants": [
      "Queen",
      "King (108×108 in)"
    ],
    "highlights": [
      "100% Long-Staple Combed Cotton Sateen",
      "Ultra-Soft 300 Thread Count Breathable Weave"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Package Contents",
        "value": "1 King Bedsheet + 2 Pillow Covers"
      }
    ]
  },
  {
    "id": "home-ceramic-mugs",
    "title": "Chumbak Handcrafted Artisan Ceramic Coffee Mug Set (Set of 4)",
    "shortTitle": "Artisan Ceramic Mug Set (4)",
    "brand": "Chumbak",
    "category": "Home",
    "price": 899,
    "mrp": 1695,
    "discountPercent": 47,
    "rating": 4.6,
    "ratingsCount": 4120,
    "reviewsCount": 540,
    "seller": "HomeNeeds Official",
    "inStock": true,
    "isNew": false,
    "popularity": 84,
    "images": [
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Warm Clay",
        "hex": "#D97706",
        "image": "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Capacity",
    "variants": [
      "320 ml × 4 Mugs"
    ],
    "highlights": [
      "Lead-Free Speckled Glaze Microwave-Safe Ceramic",
      "Gift-Ready Sturdy Box Packaging"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Material",
        "value": "Stoneware Ceramic"
      }
    ]
  },
  {
    "id": "home-sleepycat-pillows",
    "title": "SleepyCat Ultima Cooling Memory Foam Pillow Pair (Set of 2)",
    "shortTitle": "Cooling Memory Foam Pillows",
    "brand": "Wakefit",
    "category": "Home",
    "price": 2199,
    "mrp": 3998,
    "discountPercent": 45,
    "rating": 4.5,
    "ratingsCount": 9120,
    "reviewsCount": 1210,
    "seller": "Wakefit Direct",
    "inStock": true,
    "isNew": true,
    "popularity": 88,
    "images": [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Cloud White",
        "hex": "#F9FAFB",
        "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Pack",
    "variants": [
      "Set of 2 Pillows"
    ],
    "highlights": [
      "CertiPUR-US Certified Cooling Gel Memory Foam",
      "Washable Bamboo-Spun Breathable Outer Cover"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Dimensions",
        "value": "27 × 17 × 5 inches"
      }
    ]
  },
  {
    "id": "home-accent-armchair",
    "title": "HomeTown Mid-Century Velvet Accent Lounge Armchair (Mustard)",
    "shortTitle": "Mid-Century Velvet Armchair",
    "brand": "Urban Ladder",
    "category": "Home",
    "price": 10999,
    "mrp": 19999,
    "discountPercent": 45,
    "rating": 4.6,
    "ratingsCount": 1840,
    "reviewsCount": 240,
    "seller": "HomeTown Official",
    "inStock": true,
    "isNew": true,
    "popularity": 82,
    "images": [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Warm Mustard",
        "hex": "#EAB308",
        "image": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Finish",
    "variants": [
      "Teak Legs"
    ],
    "highlights": [
      "Solid Teakwood Turned Legs + Plush Velvet Shell",
      "Ergonomic Curved Backrest for Living Rooms"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Max Load",
        "value": "130 kg"
      }
    ]
  },
  {
    "id": "beauty-estee-serum",
    "title": "Estée Lauder Advanced Night Repair Synchronized Multi-Recovery (30 ml)",
    "shortTitle": "Advanced Night Repair Serum",
    "brand": "Estée Lauder",
    "category": "Beauty",
    "price": 5400,
    "mrp": 6500,
    "discountPercent": 17,
    "rating": 4.9,
    "ratingsCount": 3820,
    "reviewsCount": 540,
    "seller": "BeautyHub India",
    "inStock": true,
    "isNew": true,
    "badge": "Luxury",
    "popularity": 91,
    "images": [
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "30ml Dropper",
        "hex": "#78350F",
        "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Volume",
    "variants": [
      "30 ml",
      "50 ml"
    ],
    "highlights": [
      "72-Hour Hydration + Rapid Skin Renewal Overnight",
      "Visibly Reduces Fine Lines & Boosts Radiance"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Skin Type",
        "value": "All Skin Types"
      }
    ]
  },
  {
    "id": "beauty-dyson-hairdryer",
    "title": "Dyson Supersonic Hair Dryer with 5 Magnetic Styling Attachments",
    "shortTitle": "Dyson Supersonic Hair Dryer",
    "brand": "Dyson",
    "category": "Beauty",
    "price": 34900,
    "mrp": 36900,
    "discountPercent": 5,
    "rating": 4.8,
    "ratingsCount": 4120,
    "reviewsCount": 620,
    "seller": "Dyson Official",
    "inStock": true,
    "isNew": false,
    "popularity": 90,
    "images": [
      "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "Iron / Fuchsia",
        "hex": "#DB2777",
        "image": "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Kit",
    "variants": [
      "5 Attachments"
    ],
    "highlights": [
      "Intelligent Heat Control Prevents Extreme Heat Damage",
      "V9 Digital Motor for Ultra-Fast Drying"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Model Number",
        "value": "HD15-FUC",
        "mono": true
      }
    ]
  },
  {
    "id": "beauty-niacinamide",
    "title": "Minimalist 10% Niacinamide + Zinc Pore-Minimizing Face Serum (30 ml)",
    "shortTitle": "10% Niacinamide Face Serum",
    "brand": "Minimalist",
    "category": "Beauty",
    "price": 569,
    "mrp": 599,
    "discountPercent": 5,
    "rating": 4.6,
    "ratingsCount": 31420,
    "reviewsCount": 4210,
    "seller": "BeautyHub India",
    "inStock": true,
    "isNew": false,
    "popularity": 94,
    "images": [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "30ml Bottle",
        "hex": "#F9FAFB",
        "image": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Volume",
    "variants": [
      "30 ml"
    ],
    "highlights": [
      "Balances Excess Sebum & Clears Blemish Marks",
      "Strengthens Skin Barrier with Matmarine"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Concern",
        "value": "Acne Marks & Open Pores"
      }
    ]
  },
  {
    "id": "beauty-versace-eros",
    "title": "Versace Eros Flame Eau De Parfum for Men (100 ml)",
    "shortTitle": "Versace Eros EDP (100 ml)",
    "brand": "Versace",
    "category": "Beauty",
    "price": 6850,
    "mrp": 8900,
    "discountPercent": 23,
    "rating": 4.7,
    "ratingsCount": 2410,
    "reviewsCount": 310,
    "seller": "BeautyHub India",
    "inStock": true,
    "isNew": true,
    "popularity": 85,
    "images": [
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/3.webp"
    ],
    "colors": [
      {
        "name": "100ml EDP",
        "hex": "#DC2626",
        "image": "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp"
      }
    ],
    "variantLabel": "Volume",
    "variants": [
      "50 ml",
      "100 ml"
    ],
    "highlights": [
      "Woody Spicy Notes with Madagascan Pepper & Vanilla",
      "Imported 100% Authentic Seal Pack"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Origin",
        "value": "Made in Italy"
      }
    ]
  },
  {
    "id": "groc-pistachios-500g",
    "title": "Happilo Premium Roasted & Salted California Pistachios (500 g)",
    "shortTitle": "Roasted California Pistachios",
    "brand": "Happilo",
    "category": "Grocery",
    "price": 649,
    "mrp": 995,
    "discountPercent": 35,
    "rating": 4.7,
    "ratingsCount": 19400,
    "reviewsCount": 2310,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": true,
    "popularity": 91,
    "images": [
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "500g Zipper Pack",
        "hex": "#16A34A",
        "image": "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Weight",
    "variants": [
      "250 g",
      "500 g",
      "1 kg"
    ],
    "highlights": [
      "Naturally Opened Lightly Salted Jumbo Pista",
      "Zero Cholesterol & High Plant Protein"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Shelf Life",
        "value": "9 Months"
      }
    ]
  },
  {
    "id": "groc-sona-masoori",
    "title": "India Gate Daily Delight Aged Sona Masoori Rice (10 kg Saver Pack)",
    "shortTitle": "Sona Masoori Rice (10 kg)",
    "brand": "India Gate",
    "category": "Grocery",
    "price": 699,
    "mrp": 950,
    "discountPercent": 26,
    "rating": 4.5,
    "ratingsCount": 15210,
    "reviewsCount": 1620,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": false,
    "popularity": 86,
    "images": [
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "10kg Family Bag",
        "hex": "#FDE68A",
        "image": "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Pack",
    "variants": [
      "5 kg",
      "10 kg"
    ],
    "highlights": [
      "Lightweight, Easy-to-Digest Everyday South Indian Rice",
      "Clean Sortex-Processed Zero-Dust Grains"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Net Weight",
        "value": "10 kg"
      }
    ]
  },
  {
    "id": "groc-twinings-earlgrey",
    "title": "Twinings London Classic Earl Grey Black Tea Bags (50 Count Box)",
    "shortTitle": "Twinings Earl Grey Tea (50)",
    "brand": "Twinings",
    "category": "Grocery",
    "price": 499,
    "mrp": 650,
    "discountPercent": 23,
    "rating": 4.7,
    "ratingsCount": 8420,
    "reviewsCount": 980,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": false,
    "popularity": 84,
    "images": [
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "50 Tea Bags",
        "hex": "#1F2937",
        "image": "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Pack",
    "variants": [
      "25 Bags",
      "50 Bags"
    ],
    "highlights": [
      "Fine Black Tea Scented with Zesty Bergamot Citrus",
      "Individually Wrapped Foil Envelopes for Aroma"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Caffeine",
        "value": "Natural Black Tea"
      }
    ]
  },
  {
    "id": "groc-bluetokai-coffee",
    "title": "Blue Tokai Attikan Estate Medium-Dark Roast Ground Coffee (500 g)",
    "shortTitle": "Blue Tokai Attikan Coffee",
    "brand": "Blue Tokai",
    "category": "Grocery",
    "price": 780,
    "mrp": 980,
    "discountPercent": 20,
    "rating": 4.8,
    "ratingsCount": 11340,
    "reviewsCount": 1520,
    "seller": "Nexora Grocery",
    "inStock": true,
    "isNew": true,
    "badge": "100% Arabica",
    "popularity": 92,
    "images": [
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85"
    ],
    "colors": [
      {
        "name": "500g Fresh Pack",
        "hex": "#451A03",
        "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85"
      }
    ],
    "variantLabel": "Grind Type",
    "variants": [
      "Channi / French Press",
      "Home Espresso",
      "Whole Beans"
    ],
    "highlights": [
      "Single-Estate 100% Specialty Arabica from Chikmagalur",
      "Tasting Notes: Dark Chocolate, Fig & Roasted Almond"
    ],
    "bankOffers": [
      "Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions, up to ₹2,500.",
      "Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.",
      "Special Price: Get extra ₹1,500 off (price inclusive of cashback/coupon).",
      "No Cost EMI: Starting at ₹1,999/month across major credit & debit cards."
    ],
    "specs": [
      {
        "label": "Roast Level",
        "value": "Medium Dark"
      }
    ]
  }
];
