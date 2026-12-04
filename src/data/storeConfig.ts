export interface ProductSizeOption {
  id: string;
  label: string;
  volume: string;
  priceInr: number;
  inStock: boolean;
}

export interface ProductIngredient {
  name: string;
  role: string;
  originNote: string;
}

export interface ProductHighlight {
  title: string;
  detail: string;
}

export interface ProductHowToStep {
  step: string;
  title: string;
  instruction: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  category: 'Hydration' | 'Cleanser & Mist' | 'Masks & Balms' | 'Sets';
  subtitle: string;
  sku: string;
  currency: 'INR';
  sizes: ProductSizeOption[];
  defaultPriceInr: number;
  maxQuantityPerOrder: number;
  shortSummary: string;
  description: string;
  gallery: {
    src: string;
    alt: string;
  }[];
  highlights: ProductHighlight[];
  cosmeticUses: string[];
  ingredientsConfig: {
    isDemoConfigurable: boolean;
    note: string;
    items: ProductIngredient[];
  };
  howToUse: ProductHowToStep[];
  faqs: FaqItem[];
}

export interface SampleReview {
  id: string;
  author: string;
  location: string;
  skinType: string;
  rating: number;
  title: string;
  quote: string;
  dateLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_CONFIG = {
  name: 'ALOE GLOW',
  tagline: 'Pure Nature. Pure Care. Pure Glow.',
  productionDomain: 'https://aloeglow.example',
  contactEmail: 'care@aloeglow.example',
  whatsappNumber: '919800000000', // Configurable demo WhatsApp number
  whatsappPrefill: 'Hello ALOE GLOW team, I have a question about your botanical skincare collection.',
  social: {
    instagram: 'https://instagram.com/aloeglow.example',
    facebook: 'https://facebook.com/aloeglow.example',
  },
  businessInfo: {
    studioName: 'ALOE GLOW Botanical Studio (Demo Location)',
    addressLine1: 'Suite 402, Botanical Arcade, Indiranagar',
    addressLine2: 'Bengaluru, Karnataka 560038, India',
    hours: 'Monday – Saturday, 10:00 AM – 6:30 PM IST',
    demoNotice:
      'Business contact details, pricing, and checkout shown on this site are configurable demonstration placeholders.',
  },
} as const;

export const MEDIA_ASSETS = {
  primaryJar: {
    src: '/src/assets/images/product_botanical_lifestyle_1796288821117.jpg',
    alt: 'ALOE GLOW Pure Aloe Vera Gel frosted forest-green glass jar on travertine stone beside fresh aloe leaves',
  },
  gelTexture: {
    src: '/src/assets/images/product_aloe_texture_1796288821557.jpg',
    alt: 'Macro view of clear, lightweight ALOE GLOW Pure Aloe Vera Gel texture beside frosted glass jar',
  },
  botanicalJar: {
    src: '/src/assets/images/hero_aloe_glow_jar_1796288823353.jpg',
    alt: 'Frosted sage glass jar of pure aloe vera gel paired with a freshly cut aloe vera leaf on cream travertine',
  },
  aloeLeaves: {
    src: '/src/assets/images/blog_aloe_leaf_guide_1796288823764.jpg',
    alt: 'Fresh green Aloe Vera leaves with natural water droplets on a cream stone surface',
  },
  slicedLeaf: {
    src: '/src/assets/images/blog_natural_ingredients_1796288823283.jpg',
    alt: 'Freshly sliced Aloe Vera leaf revealing clear translucent inner pulp on a stoneware dish',
  },
  routineFlatlay: {
    src: '/src/assets/images/blog_skincare_routine_1796288821815.jpg',
    alt: 'Minimalist skincare routine flatlay with aloe vera gel jar, wooden spatula, and linen cloth',
  },
  aloeMist: {
    src: '/src/assets/images/product_aloe_mist_1796289201598.jpg',
    alt: 'Frosted sage glass bottle of ALOE GLOW Soothing Aloe Hydrating Mist on cream travertine stone beside fresh aloe leaf',
  },
  aloeCleanser: {
    src: '/src/assets/images/product_aloe_cleanser_1796289203514.jpg',
    alt: 'Frosted forest-green glass pump bottle of ALOE GLOW Aloe & Green Tea Gentle Cleanser beside fresh aloe and botanical petals',
  },
  aloeSleepMask: {
    src: '/src/assets/images/product_aloe_sleep_mask_1796289205088.jpg',
    alt: 'Matte cream and sage glass jar of ALOE GLOW Overnight Aloe Recovery Mask with wooden spatula on linen',
  },
  aloeLipBalm: {
    src: '/src/assets/images/product_aloe_lip_balm_1796289204340.jpg',
    alt: 'Brushed cream-gold tin of ALOE GLOW Aloe & Jojoba Botanical Balm beside a sliced fresh aloe vera leaf',
  },
  aloeBundleSet: {
    src: '/src/assets/images/product_aloe_bundle_set_1796289204824.jpg',
    alt: 'ALOE GLOW Complete Botanical Trio Set featuring gel jar, hydrating mist, and gentle cleanser on travertine slab',
  },
} as const;

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'aloe-glow-pure-gel',
    slug: 'pure-aloe-vera-gel',
    name: 'ALOE GLOW Pure Aloe Vera Gel',
    shortTitle: 'Pure Aloe Vera Gel',
    category: 'Hydration',
    subtitle: 'Cooling Botanical Hydration for Face, Body & Hair',
    sku: 'AG-AVG-001',
    currency: 'INR',
    sizes: [
      {
        id: '100ml',
        label: '100 ml Jar',
        volume: '100 ml / 3.4 fl oz',
        priceInr: 499,
        inStock: true,
      },
      {
        id: '200ml',
        label: '200 ml Jar',
        volume: '200 ml / 6.8 fl oz',
        priceInr: 799,
        inStock: true,
      },
    ],
    defaultPriceInr: 499,
    maxQuantityPerOrder: 10,
    shortSummary: 'Weightless, fast-absorbing daily gel for calm face, body, and hair hydration.',
    description:
      'A clean, fast-absorbing botanical gel crafted to deliver weightless everyday hydration. Designed for sensitive, combination, oily, and dry skin routines alike, its silky water-gel texture cools on contact and leaves skin feeling soft, balanced, and refreshed without sticky residue.',
    gallery: [
      MEDIA_ASSETS.primaryJar,
      MEDIA_ASSETS.gelTexture,
      MEDIA_ASSETS.slicedLeaf,
      MEDIA_ASSETS.botanicalJar,
    ],
    highlights: [
      {
        title: 'Weightless Daily Moisture',
        detail: 'Water-light gel cushions skin with refreshing surface hydration and absorbs cleanly without heavy oils.',
      },
      {
        title: 'Instant Cooling Comfort',
        detail: 'Delivers a soothing, cooling sensation ideal after outdoor sun exposure, cleansing, or shaving.',
      },
      {
        title: 'Multi-Purpose Care',
        detail: 'Gentle enough for daily facial layering, targeted body hydration, and lightweight hair strand smoothing.',
      },
      {
        title: 'Clean Minimalist Formula',
        detail: 'Thoughtfully balanced without heavy artificial dyes or greasy waxes, suited for minimal skincare routines.',
      },
    ],
    cosmeticUses: [
      'Daily morning hydrating gel under moisturizer and broad-spectrum sunscreen',
      'Cooling evening sleeping mask layer on warm or travel-weary skin',
      'Soothing post-shave or post-waxing comfort gel for face and legs',
      'Lightweight frizz-taming leave-in gel smoothed over damp hair lengths',
    ],
    ingredientsConfig: {
      isDemoConfigurable: true,
      note: 'Configurable formulation template — replace with your verified INCI batch label prior to commercial launch.',
      items: [
        {
          name: 'Aloe Barbadensis Leaf Juice',
          role: 'Primary botanical humectant base',
          originNote: 'Configurable source percentage',
        },
        {
          name: 'Aqua (Purified Water)',
          role: 'Lightweight hydration carrier',
          originNote: 'Cosmetic grade',
        },
        {
          name: 'Vegetable Glycerin',
          role: 'Moisture-binding humectant',
          originNote: 'Plant-derived',
        },
        {
          name: 'Xanthan Gum',
          role: 'Natural-origin gel texture stabilizer',
          originNote: 'Soft-touch rheology',
        },
        {
          name: 'Citric Acid & Mild Cosmetic Preservative System',
          role: 'pH balance & formula freshness',
          originNote: 'Configurable per batch specification',
        },
      ],
    },
    howToUse: [
      {
        step: '01',
        title: 'Cleanse Gently',
        instruction: 'Wash your face or target area with a mild cleanser and pat skin lightly with a clean towel until damp.',
      },
      {
        step: '02',
        title: 'Apply a Thin Layer',
        instruction: 'Scoop a pea- to coin-sized amount of Pure Aloe Vera Gel using clean fingertips or a sanitized spatula.',
      },
      {
        step: '03',
        title: 'Press & Absorb',
        instruction: 'Smooth evenly across skin in upward strokes and let it absorb for 30–60 seconds before layering cream or SPF.',
      },
      {
        step: '04',
        title: 'Patch Test First',
        instruction: 'For first-time cosmetic use, apply a small amount on the inner forearm and wait 24 hours to check skin comfort.',
      },
    ],
    faqs: [
      {
        id: 'faq-prod-1',
        question: 'Should I apply moisturizer after Aloe Vera Gel?',
        answer:
          'If you have oily skin, the gel alone may feel sufficient in humid weather. For normal to dry skin, applying a cream or facial oil right after the gel helps seal in surface moisture.',
      },
      {
        id: 'faq-prod-2',
        question: 'How should I store the jar for best freshness?',
        answer:
          'Keep the lid tightly closed in a cool, dry place away from direct sunlight. Many skincare enthusiasts also store it in a clean refrigerator shelf for an extra-cool application feel.',
      },
      {
        id: 'faq-prod-3',
        question: 'Can I use this gel on my hair and scalp?',
        answer:
          'Yes, as a cosmetic styling or conditioning step, you can smooth a pea-sized amount through damp mid-lengths and ends to soften flyaways.',
      },
      {
        id: 'faq-prod-4',
        question: 'Are the listed ingredients and pricing final?',
        answer:
          'They are clearly marked as configurable demo specifications so brand owners can update exact INCI percentages, jar volumes, and INR pricing before live store launch.',
      },
    ],
  },
  {
    id: 'aloe-hydrating-mist',
    slug: 'soothing-aloe-hydrating-mist',
    name: 'ALOE GLOW Soothing Aloe Hydrating Mist',
    shortTitle: 'Aloe Hydrating Mist',
    category: 'Cleanser & Mist',
    subtitle: 'Ultra-Fine Botanical Toner & Midday Moisture Veil',
    sku: 'AG-AHM-002',
    currency: 'INR',
    sizes: [
      {
        id: '100ml',
        label: '100 ml Mist',
        volume: '100 ml / 3.4 fl oz',
        priceInr: 449,
        inStock: true,
      },
      {
        id: '200ml',
        label: '200 ml Mist',
        volume: '200 ml / 6.8 fl oz',
        priceInr: 699,
        inStock: true,
      },
    ],
    defaultPriceInr: 449,
    maxQuantityPerOrder: 10,
    shortSummary: 'Micro-fine cooling mist to prep damp skin before gel or refresh during warm days.',
    description:
      'A featherlight facial mist crafted to dampen and refresh skin in one micro-fine spritz. Ideal immediately after cleansing to prep skin for Pure Aloe Vera Gel, or throughout warm afternoons whenever indoor air conditioning leaves skin feeling dry.',
    gallery: [
      MEDIA_ASSETS.aloeMist,
      MEDIA_ASSETS.aloeLeaves,
      MEDIA_ASSETS.primaryJar,
      MEDIA_ASSETS.slicedLeaf,
    ],
    highlights: [
      {
        title: 'Micro-Fine Atomizer',
        detail: 'Delivers an even, cloud-soft veil that settles cleanly without disturbing sunscreen or light makeup.',
      },
      {
        title: 'Ideal Gel Prep Step',
        detail: 'Lightly misting skin before applying aloe vera gel helps humectants spread and absorb effortlessly.',
      },
      {
        title: 'Travel-Friendly Refresh',
        detail: 'Instantly cools warm cheeks and neck after commutes, flights, or outdoor walks.',
      },
      {
        title: 'Alcohol-Free Comfort',
        detail: 'Designed without drying denatured alcohol so skin feels supple rather than tight.',
      },
    ],
    cosmeticUses: [
      'Post-cleanse toning mist before smoothing Pure Aloe Vera Gel',
      'Midday cooling desk refresh in dry air-conditioned spaces',
      'Post-workout facial mist after rinsing with cool water',
    ],
    ingredientsConfig: {
      isDemoConfigurable: true,
      note: 'Configurable formulation template — replace with your verified INCI batch label prior to commercial launch.',
      items: [
        { name: 'Aqua (Purified Water)', role: 'Ultra-light mist carrier', originNote: 'Cosmetic grade' },
        { name: 'Aloe Barbadensis Leaf Juice', role: 'Botanical soothing humectant', originNote: 'Configurable source percentage' },
        { name: 'Propanediol', role: 'Plant-derived hydration booster', originNote: 'Skin-softening humectant' },
        { name: 'Mild Cosmetic Preservative System', role: 'Formula stability', originNote: 'Configurable per batch specification' },
      ],
    },
    howToUse: [
      { step: '01', title: 'Shake Lightly', instruction: 'Hold the frosted glass bottle 20 cm away from a clean face and close eyes gently.' },
      { step: '02', title: 'Mist Evenly', instruction: 'Spritz two to three times across face and neck after cleansing or midday.' },
      { step: '03', title: 'Layer Hydration', instruction: 'While skin is still dewy, press in Pure Aloe Vera Gel to lock in surface moisture.' },
      { step: '04', title: 'Patch Test First', instruction: 'Test on the inner forearm for 24 hours prior to initial facial application.' },
    ],
    faqs: [
      {
        id: 'faq-mist-1',
        question: 'Can I spray this over makeup or sunscreen?',
        answer: 'Yes, the fine nozzle disperses a light mist that refreshes the skin surface without heavy droplets.',
      },
      {
        id: 'faq-mist-2',
        question: 'Should I use it before or after Aloe Vera Gel?',
        answer: 'Using it right before your gel gives damp skin extra slip so the gel absorbs smoothly.',
      },
    ],
  },
  {
    id: 'aloe-botanical-cleanser',
    slug: 'aloe-green-tea-gentle-cleanser',
    name: 'ALOE GLOW Aloe & Green Tea Gentle Cleanser',
    shortTitle: 'Botanical Gentle Cleanser',
    category: 'Cleanser & Mist',
    subtitle: 'Non-Stripping Daily Botanical Gel Wash',
    sku: 'AG-AGC-003',
    currency: 'INR',
    sizes: [
      {
        id: '200ml',
        label: '200 ml Pump',
        volume: '200 ml / 6.7 fl oz',
        priceInr: 549,
        inStock: true,
      },
    ],
    defaultPriceInr: 549,
    maxQuantityPerOrder: 10,
    shortSummary: 'Low-foam botanical wash that removes daily buildup while leaving skin calm and supple.',
    description:
      'A silky, pH-balanced daily gel cleanser formulated with soothing aloe juice and gentle plant-derived surfactants. Rinses away urban dust, excess sebum, and light sunscreen cleanly while respecting your skin’s natural moisture comfort.',
    gallery: [
      MEDIA_ASSETS.aloeCleanser,
      MEDIA_ASSETS.aloeLeaves,
      MEDIA_ASSETS.routineFlatlay,
      MEDIA_ASSETS.aloeBundleSet,
    ],
    highlights: [
      {
        title: 'Soft Low-Foam Lather',
        detail: 'Mild coconut-derived cleansing agents lift impurities without squeaky tightness.',
      },
      {
        title: 'Aloe & Green Tea Pairing',
        detail: 'Botanical extracts support a fresh, comfortable rinse suited for morning and night.',
      },
      {
        title: 'Clean Rinsing Finish',
        detail: 'Leaves zero slippery film, preparing skin smoothly for mist and aloe hydration.',
      },
      {
        title: 'Hygienic Frosted Pump',
        detail: 'Dispenses a measured dose cleanly on your vanity shelf.',
      },
    ],
    cosmeticUses: [
      'Gentle morning wash to refresh overnight skin',
      'Evening cleanser to lift daily grime and light mineral sunscreen',
      'First step in a simple three-step botanical skincare routine',
    ],
    ingredientsConfig: {
      isDemoConfigurable: true,
      note: 'Configurable formulation template — replace with your verified INCI batch label prior to commercial launch.',
      items: [
        { name: 'Aqua & Aloe Barbadensis Leaf Juice', role: 'Soothing cleansing base', originNote: 'Configurable percentage' },
        { name: 'Coco-Glucoside', role: 'Mild plant-derived surfactant', originNote: 'Sulfate-free cleanser' },
        { name: 'Camellia Sinensis (Green Tea) Leaf Extract', role: 'Botanical antioxidant conditioning', originNote: 'Cosmetic extract' },
        { name: 'Vegetable Glycerin', role: 'Post-rinse moisture comfort', originNote: 'Plant-derived' },
      ],
    },
    howToUse: [
      { step: '01', title: 'Wet Skin', instruction: 'Splash face with lukewarm water before dispensing one pump into wet palms.' },
      { step: '02', title: 'Massage Gently', instruction: 'Work into a soft lather and massage in circular motions for 30 seconds.' },
      { step: '03', title: 'Rinse & Pat', instruction: 'Rinse thoroughly with cool or lukewarm water and pat gently with a clean towel.' },
      { step: '04', title: 'Follow Immediately', instruction: 'Apply Hydrating Mist or Pure Aloe Vera Gel while skin feels fresh.' },
    ],
    faqs: [
      {
        id: 'faq-clean-1',
        question: 'Does this cleanser contain harsh sulfates?',
        answer: 'No, the configurable template uses mild plant-derived glucosides designed for gentle everyday cleansing.',
      },
      {
        id: 'faq-clean-2',
        question: 'Is it suitable for twice-daily washing?',
        answer: 'Yes, it is formulated to be mild enough for both morning and evening cleansing routines.',
      },
    ],
  },
  {
    id: 'aloe-overnight-recovery-mask',
    slug: 'overnight-aloe-recovery-mask',
    name: 'ALOE GLOW Overnight Aloe Recovery Mask',
    shortTitle: 'Overnight Recovery Mask',
    category: 'Masks & Balms',
    subtitle: 'Cushioned Botanical Sleeping Gel-Cream',
    sku: 'AG-ORM-004',
    currency: 'INR',
    sizes: [
      {
        id: '50ml',
        label: '50 ml Jar',
        volume: '50 ml / 1.7 fl oz',
        priceInr: 649,
        inStock: true,
      },
      {
        id: '100ml',
        label: '100 ml Jar',
        volume: '100 ml / 3.4 fl oz',
        priceInr: 999,
        inStock: true,
      },
    ],
    defaultPriceInr: 649,
    maxQuantityPerOrder: 10,
    shortSummary: 'Richer evening sleeping mask that seals in hydration for soft morning skin.',
    description:
      'Crafted for nights when skin craves deeper cushion than a daytime gel alone, this velvety gel-cream mask wraps skin in breathable overnight moisture. Wake up to skin that feels plump, rested, and visibly smooth.',
    gallery: [
      MEDIA_ASSETS.aloeSleepMask,
      MEDIA_ASSETS.routineFlatlay,
      MEDIA_ASSETS.gelTexture,
      MEDIA_ASSETS.primaryJar,
    ],
    highlights: [
      {
        title: 'Pillow-Friendly Finish',
        detail: 'Melts in within minutes as a soft satin veil rather than transferring onto pillowcases.',
      },
      {
        title: 'Overnight Moisture Seal',
        detail: 'Combines hydrating aloe with plant squalane-style emollients for dry indoor nights.',
      },
      {
        title: 'Wooden Spatula Friendly',
        detail: 'Thick, pudding-like gel-cream texture scoops cleanly for evening self-care.',
      },
      {
        title: 'Calm Botanical Comfort',
        detail: 'Ideal two to three evenings per week or nightly during cooler winter months.',
      },
    ],
    cosmeticUses: [
      'Final overnight moisture seal 2–3 nights weekly',
      'Extra-comfort evening layer during dry weather or air travel',
      '15-minute intensive hydration mask rinsed or tissue-blotted before events',
    ],
    ingredientsConfig: {
      isDemoConfigurable: true,
      note: 'Configurable formulation template — replace with your verified INCI batch label prior to commercial launch.',
      items: [
        { name: 'Aloe Barbadensis Leaf Juice', role: 'Cooling hydration foundation', originNote: 'Configurable percentage' },
        { name: 'Plant-Derived Squalane', role: 'Weightless barrier emollient', originNote: 'Olive or sugarcane origin' },
        { name: 'Chamomilla Recutita (Chamomile) Extract', role: 'Evening skin comfort', originNote: 'Botanical extract' },
        { name: 'Sodium Hyaluronate', role: 'Surface moisture retention', originNote: 'Bio-fermented humectant' },
      ],
    },
    howToUse: [
      { step: '01', title: 'Complete Evening Cleanse', instruction: 'Wash away the day with Gentle Cleanser and apply a thin serum or mist.' },
      { step: '02', title: 'Scoop & Warm', instruction: 'Take a pearl-sized amount with a clean spatula and warm lightly between fingertips.' },
      { step: '03', title: 'Press Across Face', instruction: 'Smooth over cheeks, forehead, and neck as your final bedtime step.' },
      { step: '04', title: 'Rinse in Morning', instruction: 'Let it work overnight and rinse gently with cool water the next morning.' },
    ],
    faqs: [
      {
        id: 'faq-mask-1',
        question: 'How is this different from Pure Aloe Vera Gel?',
        answer:
          'Pure Aloe Vera Gel is an ultra-light water gel for daytime and multi-purpose care, while the Overnight Mask adds gentle botanical emollients to reduce overnight moisture loss.',
      },
    ],
  },
  {
    id: 'aloe-botanical-lip-balm',
    slug: 'aloe-jojoba-botanical-balm',
    name: 'ALOE GLOW Aloe & Jojoba Botanical Balm',
    shortTitle: 'Aloe Botanical Balm',
    category: 'Masks & Balms',
    subtitle: 'Nourishing Pocket Balm for Lips, Cuticles & Dry Patches',
    sku: 'AG-AJB-005',
    currency: 'INR',
    sizes: [
      {
        id: '15g',
        label: '15 g Tin',
        volume: '15 g / 0.5 oz',
        priceInr: 299,
        inStock: true,
      },
    ],
    defaultPriceInr: 299,
    maxQuantityPerOrder: 10,
    shortSummary: 'Silky botanical salve with aloe infusion and jojoba oil for soft lips and cuticles.',
    description:
      'A pocket-sized brushed tin filled with cushiony plant oils, botanical waxes, and soothing aloe extract. Smooths onto dry lips, wind-chapped knuckles, and nail cuticles with a natural satin sheen—never sticky or glossy-heavy.',
    gallery: [
      MEDIA_ASSETS.aloeLipBalm,
      MEDIA_ASSETS.slicedLeaf,
      MEDIA_ASSETS.aloeLeaves,
      MEDIA_ASSETS.primaryJar,
    ],
    highlights: [
      {
        title: 'Satin Non-Sticky Wear',
        detail: 'Glides cleanly onto lips with a soft natural finish suitable for everyday wear.',
      },
      {
        title: 'Multi-Zone Pocket Care',
        detail: 'Equally handy for dry cuticles, elbows, and brows on the go.',
      },
      {
        title: 'Jojoba & Shea Richness',
        detail: 'Plant lipids cushion dry skin texture against sun, wind, and indoor air.',
      },
    ],
    cosmeticUses: [
      'Everyday hydrating lip balm under matte lipstick or worn bare',
      'Overnight lip & cuticle conditioning salve',
      'Dry-knuckle and travel-bag skin comfort tin',
    ],
    ingredientsConfig: {
      isDemoConfigurable: true,
      note: 'Configurable formulation template — replace with your verified INCI batch label prior to commercial launch.',
      items: [
        { name: 'Simmondsia Chinensis (Jojoba) Seed Oil', role: 'Skin-compatible botanical lipid', originNote: 'Cold-pressed' },
        { name: 'Butyrospermum Parkii (Shea) Butter', role: 'Softening balm base', originNote: 'Unrefined/Refined grade' },
        { name: 'Aloe Barbadensis Leaf Extract', role: 'Botanical soothing infusion', originNote: 'Oil-infused extract' },
        { name: 'Candelilla Wax & Vitamin E', role: 'Plant wax structure & freshness', originNote: 'Vegan-friendly template' },
      ],
    },
    howToUse: [
      { step: '01', title: 'Warm with Finger', instruction: 'Swirl a clean fingertip lightly over the balm surface to soften.' },
      { step: '02', title: 'Apply to Lips', instruction: 'Press evenly across dry lips whenever extra comfort is needed.' },
      { step: '03', title: 'Target Dry Spots', instruction: 'Massage any extra balm onto nail cuticles or dry knuckles.' },
    ],
    faqs: [
      {
        id: 'faq-balm-1',
        question: 'Does the balm leave a glossy or shiny finish?',
        answer: 'It leaves a natural, soft satin sheen rather than a sticky mirror gloss.',
      },
    ],
  },
  {
    id: 'aloe-complete-ritual-trio',
    slug: 'complete-botanical-trio-set',
    name: 'ALOE GLOW Complete Botanical Trio Set',
    shortTitle: 'Botanical Trio Set',
    category: 'Sets',
    subtitle: '3-Step Daily Routine: Cleanser + Hydrating Mist + Pure Aloe Gel',
    sku: 'AG-SET-006',
    currency: 'INR',
    sizes: [
      {
        id: 'trio-standard',
        label: '3-Piece Full Size Set',
        volume: '200 ml Cleanser + 100 ml Mist + 100 ml Gel',
        priceInr: 1299,
        inStock: true,
      },
    ],
    defaultPriceInr: 1299,
    maxQuantityPerOrder: 5,
    shortSummary: 'Save on our full 3-step natural skincare routine in one curated botanical gift set.',
    description:
      'Everything you need for a calm, effective three-step daily ritual in one curated collection. Pairs our Aloe & Green Tea Gentle Cleanser (200 ml), Soothing Aloe Hydrating Mist (100 ml), and flagship Pure Aloe Vera Gel (100 ml) at configurable demo bundle savings.',
    gallery: [
      MEDIA_ASSETS.aloeBundleSet,
      MEDIA_ASSETS.primaryJar,
      MEDIA_ASSETS.aloeMist,
      MEDIA_ASSETS.aloeCleanser,
    ],
    highlights: [
      {
        title: 'Complete 3-Step Harmony',
        detail: 'Cleanse, mist, and hydrate in under two minutes every morning and evening.',
      },
      {
        title: 'Demo Bundle Value',
        detail: 'Configured at ₹1,299 INR compared to ₹1,497 individual demo pricing.',
      },
      {
        title: 'Gift-Ready Presentation',
        detail: 'Coordinated frosted forest-green and sage glass vessels look refined on any vanity.',
      },
    ],
    cosmeticUses: [
      'Complete minimalist skincare starter kit for all seasons',
      'Thoughtful botanical skincare gift set for birthdays and holidays',
      'Consistent morning and evening routine with zero clutter',
    ],
    ingredientsConfig: {
      isDemoConfigurable: true,
      note: 'Includes individual batch labels for Gentle Cleanser, Hydrating Mist, and Pure Aloe Vera Gel (configurable demo templates).',
      items: [
        { name: 'Step 1: Aloe & Green Tea Gentle Cleanser', role: '200 ml non-stripping wash', originNote: 'Included full size' },
        { name: 'Step 2: Soothing Aloe Hydrating Mist', role: '100 ml cooling prep mist', originNote: 'Included full size' },
        { name: 'Step 3: Pure Aloe Vera Gel', role: '100 ml daily hydrating gel', originNote: 'Included flagship size' },
      ],
    },
    howToUse: [
      { step: '01', title: 'Cleanse', instruction: 'Wash gently with Aloe & Green Tea Gentle Cleanser and rinse clean.' },
      { step: '02', title: 'Mist', instruction: 'Spritz Soothing Aloe Hydrating Mist across face and neck.' },
      { step: '03', title: 'Hydrate', instruction: 'Smooth Pure Aloe Vera Gel onto damp skin and finish mornings with SPF.' },
    ],
    faqs: [
      {
        id: 'faq-set-1',
        question: 'Are all three items in the Trio Set full-sized?',
        answer:
          'Yes, the set includes the 200 ml Gentle Cleanser, 100 ml Hydrating Mist, and 100 ml Pure Aloe Vera Gel.',
      },
    ],
  },
];

// Flagship default export preserved for backward compatibility
export const PRODUCT_CONFIG = CATALOG_PRODUCTS[0];

export function getProductBySlug(slug?: string): CatalogProduct {
  if (!slug) return CATALOG_PRODUCTS[0];
  return CATALOG_PRODUCTS.find((p) => p.slug === slug) ?? CATALOG_PRODUCTS[0];
}

export const HOME_WHY_CHOOSE = [
  {
    index: '01',
    title: 'Botanical Aloe Focus',
    description:
      'Every ALOE GLOW essential centers on clean, gentle aloe vera hydration—curated thoughtfully rather than overwhelming shelves.',
  },
  {
    index: '02',
    title: 'Sensory Gel Purity',
    description:
      'Crafted for a clear, cool, cushiony slip that melts into skin in seconds—leaving a satin-fresh finish rather than tackiness.',
  },
  {
    index: '03',
    title: 'Transparent & Honest Care',
    description:
      'No exaggerated miracle promises or cluttered claims. Just thoughtful cosmetic hydration designed to respect your skin barrier.',
  },
];

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    author: 'Ananya Sharma',
    location: 'Mumbai',
    skinType: 'Combination Skin',
    rating: 5,
    title: 'Lightest morning hydration layer',
    quote:
      'Sample Review: Absorbs right away in humid weather and sits smoothly under my daily sunscreen without pilling or feeling greasy.',
    dateLabel: 'Sample Entry · November 2026',
  },
  {
    id: 'rev-2',
    author: 'Rohan Mehta',
    location: 'Bengaluru',
    skinType: 'Sensitive Skin',
    rating: 5,
    title: 'Calm comfort after shaving',
    quote:
      'Sample Review: Keeping the jar in a cool cupboard gives an instant refreshing feel after shaving, with zero heavy fragrance sting.',
    dateLabel: 'Sample Entry · October 2026',
  },
  {
    id: 'rev-3',
    author: 'Meera Nair',
    location: 'Kochi',
    skinType: 'Dry & Sun-Exposed Skin',
    rating: 5,
    title: 'Staple on my vanity and for hair ends',
    quote:
      'Sample Review: I smooth a tiny touch over damp hair tips and use a generous layer on my cheeks after spending afternoons outdoors.',
    dateLabel: 'Sample Entry · October 2026',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'faq-home-1',
    question: 'Who is ALOE GLOW Pure Aloe Vera Gel suited for?',
    answer:
      'It is formulated as a gentle, lightweight cosmetic gel suitable for most skin types—including oily, combination, normal, and dry skin looking for non-greasy hydration. Always perform a 24-hour patch test on your inner forearm before first use.',
  },
  {
    id: 'faq-home-2',
    question: 'Can I pair the Pure Aloe Vera Gel with the Mist and Cleanser?',
    answer:
      'Yes. Cleansing with the Aloe & Green Tea Gentle Cleanser, misting with the Hydrating Mist, and sealing with Pure Aloe Vera Gel creates a cohesive 3-step routine.',
  },
  {
    id: 'faq-home-3',
    question: 'Does the gel feel sticky after drying?',
    answer:
      'No. When applied in a thin, even layer onto slightly damp skin, the gel absorbs quickly to leave a breathable, smooth finish without heavy residue.',
  },
  {
    id: 'faq-home-4',
    question: 'How does the demo store and checkout work?',
    answer:
      'This website demonstrates a complete botanical skincare e-commerce experience. Prices in INR, ingredient placeholders, and checkout orders are configurable demo workflows with no live payment gateway attached.',
  },
];

export const PRODUCT_FAQS: FaqItem[] = PRODUCT_CONFIG.faqs;

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
