export interface Review {
  name: string;
  rating: number;
  date: string;
  title: string;
  body: string;
}

export interface ProductVariant {
  type: 'Color' | 'Size' | 'Platform';
  options: string[];
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  format: string;
  quantity: string;
  servings: string;
  price: number;
  priceFormatted: string;
  images: string[];
  short: string;
  description: string;
  benefits: string[];
  features: string[];
  variants: ProductVariant[];
  specs: Spec[];
  inBox: string[];
  materials: string;
  dimensions: string;
  care: string;
  mostPopular?: boolean;
}

export const products: Product[] = [
  {
    slug: 'product-1',
    name: 'RGB Headset Hook',
    tagline: 'Under-desk aluminum headset mount with cable tidy',
    format: 'Headset Mount',
    quantity: '1 Hook + Clamp',
    servings: 'Universal fit',
    price: 24.90,
    priceFormatted: '$24.90',
    images: ['/product1.jpeg', '/product1-a.jpeg', '/product1-b.jpeg', '/product1-c.jpeg'],
    short: 'A sleek under-desk hook that clears your headset off the desk and keeps your battlestation tidy.',
    description:
      'Reclaim your desk surface. The RGB Headset Hook mounts discreetly under your desk edge to cradle any gaming or studio headset — no more cans cluttering your mousepad. Machined from solid aluminum with a soft-touch contact pad that protects your headband, it installs in seconds with the included 3M adhesive or screw-down clamp for thicker desks. A built-in cable channel routes your headset wire cleanly out of sight so your setup always looks battle-ready.',
    benefits: [
      'Frees up desk space for mouse sweeps and gear',
      'Solid aluminum build holds heavy gaming headsets',
      'Tool-light install: adhesive or clamp in seconds',
      'Integrated cable tidy keeps wires off the desk',
    ],
    features: [
      'CNC-machined aluminum mount',
      'Dual mount: 3M adhesive + screw clamp',
      'Soft-touch headband contact pad',
      'Built-in cable management channel',
    ],
    variants: [
      { type: 'Color', options: ['Black', 'White'] },
    ],
    specs: [
      { label: 'Material', value: 'CNC aluminum + soft-touch pad' },
      { label: 'Mounting', value: 'Adhesive + screw clamp' },
      { label: 'Fits', value: 'Most over-ear headsets' },
      { label: 'Extra', value: 'Cable-tidy channel' },
    ],
    inBox: ['1 RGB Headset Hook', '1 Screw clamp', '1 Adhesive pad'],
    materials: 'CNC-machined aluminum body with a soft-touch silicone headband contact pad. Industrial 3M VHB adhesive backing and a steel screw-down clamp for thicker desktops.',
    dimensions: 'Hook arm approx. 8 cm reach; clamp fits desk edges up to 4 cm thick.',
    care: 'Wipe the aluminum with a dry microfiber cloth. Avoid solvents on the soft-touch pad. Clean the desk surface before applying the adhesive for a strong bond.',
  },
  {
    slug: 'product-2',
    name: 'RGB Headset Stand + USB Hub',
    tagline: 'Weighted RGB headset stand with a built-in 3-port USB hub',
    format: 'Headset Stand',
    quantity: '1 Stand',
    servings: '3-port USB hub',
    price: 29.90,
    priceFormatted: '$29.90',
    images: ['/product2.jpeg', '/product2-a.jpeg', '/product2-b.jpeg', '/product2-c.jpeg'],
    short: 'The centerpiece of any battlestation — a glowing RGB headset stand that doubles as a 3-port USB hub.',
    description:
      'Give your headset the throne it deserves. The RGB Headset Stand anchors your desk with a heavy weighted base and a sculpted vertical post that cradles any over-ear headset. The illuminated RGB base cycles through vivid lighting modes with a single touch-control tap, syncing your gear to your setup’s vibe. Built into the base is a 3-port USB hub so you can plug in your mouse, controller or charging cable right where you need it — one cable to your PC powers it all.',
    benefits: [
      'Displays your headset like a centerpiece',
      'Touch-control RGB cycles vivid lighting modes',
      'Built-in 3-port USB hub for peripherals',
      'Heavy weighted base stays planted mid-game',
    ],
    features: [
      'RGB illuminated base, touch control',
      'Integrated 3-port USB hub',
      'Weighted anti-tip base',
      'Universal over-ear headset cradle',
    ],
    variants: [
      { type: 'Color', options: ['Black', 'White'] },
    ],
    specs: [
      { label: 'Lighting', value: 'RGB base, touch control' },
      { label: 'USB hub', value: '3 ports' },
      { label: 'Base', value: 'Weighted, anti-tip' },
      { label: 'Fits', value: 'All over-ear headsets' },
    ],
    inBox: ['1 RGB Headset Stand', '1 USB cable'],
    materials: 'ABS and aluminum post on a weighted base with a frosted RGB LED diffuser ring and an integrated 3-port USB 2.0 hub.',
    dimensions: 'Approx. 28 cm tall; weighted base approx. 11 cm diameter.',
    care: 'Wipe with a dry cloth. Do not submerge the base — it contains electronics. Unplug before cleaning around the USB ports.',
    mostPopular: true,
  },
  {
    slug: 'product-3',
    name: 'Dual Controller Charging Dock',
    tagline: 'Magnetic-contact dock that charges two controllers at once',
    format: 'Charging Dock',
    quantity: 'Charges 2 controllers',
    servings: 'LED charge indicators',
    price: 34.90,
    priceFormatted: '$34.90',
    images: ['/product3.jpeg', '/product3-a.jpeg', '/product3-b.jpeg', '/product3-c.jpeg'],
    short: 'Drop in two controllers and walk away — magnetic contacts charge both with clear LED status lights.',
    description:
      'Never hunt for a dead controller again. The Dual Controller Charging Dock juices up two controllers side by side using precise magnetic contact pads — just drop them on and they snap into place. Front-facing LED indicators glow red while charging and green when full, so a glance tells you who’s ready for the next round. The low-profile dock keeps your controllers displayed and battle-ready on the desk or under the TV, powered by a single USB-C cable. Choose the PlayStation or Xbox version to match your battery adapters.',
    benefits: [
      'Charges two controllers at the same time',
      'Magnetic contacts — just drop and charge',
      'LED indicators show charging vs full at a glance',
      'Keeps controllers displayed and ready to grab',
    ],
    features: [
      'Dual magnetic charging bays',
      'Red/green LED charge indicators',
      'Single USB-C power input',
      'Includes 2 rechargeable battery adapters',
    ],
    variants: [
      { type: 'Platform', options: ['PlayStation', 'Xbox'] },
    ],
    specs: [
      { label: 'Charges', value: '2 controllers' },
      { label: 'Contacts', value: 'Magnetic pads' },
      { label: 'Indicators', value: 'Red / green LED' },
      { label: 'Power', value: 'USB-C' },
    ],
    inBox: ['1 Dual Controller Charging Dock', '1 USB-C cable', '2 Battery adapters'],
    materials: 'ABS housing with gold-plated magnetic contact pins, front LED indicator lenses and a USB-C power input. Ships with two platform-matched rechargeable battery adapters.',
    dimensions: 'Low-profile dock approx. 14 × 9 cm; holds two standard controllers.',
    care: 'Wipe with a dry cloth. Keep the magnetic contacts clean and dry. Do not submerge — the dock contains electronics.',
  },
  {
    slug: 'product-4',
    name: 'RGB Gaming Desk Mat XXL',
    tagline: 'Oversized RGB-edge desk mat with 14 lighting modes',
    format: 'Desk Mat',
    quantity: '1 Desk Mat',
    servings: 'USB powered',
    price: 39.90,
    priceFormatted: '$39.90',
    images: ['/product4.jpeg', '/product4-a.jpeg', '/product4-b.jpeg', '/product4-c.jpeg'],
    short: 'A full-desk mat wrapped in a glowing RGB LED edge — 14 modes of light under a smooth micro-weave surface.',
    description:
      'Light up your entire battlestation. The RGB Gaming Desk Mat XXL stretches across your whole desk to give your keyboard and mouse one seamless, glide-smooth surface, framed by a built-in RGB LED edge with 14 selectable lighting modes. The water-resistant micro-weave top tracks mouse movement cleanly and wipes clean of spills, while the textured anti-slip rubber base grips your desk so it never shifts mid-clutch. Powered by a single USB cable, it’s the easiest way to tie your whole setup together.',
    benefits: [
      'RGB LED edge with 14 selectable modes',
      'Full-desk glide surface for keyboard and mouse',
      'Water-resistant micro-weave wipes clean',
      'Anti-slip rubber base stays put mid-game',
    ],
    features: [
      'Built-in RGB LED edge, 14 modes',
      'Water-resistant micro-weave top',
      'USB powered, in-line control',
      'Textured anti-slip rubber base',
    ],
    variants: [
      { type: 'Size', options: ['XL (31")', 'XXL (35")'] },
    ],
    specs: [
      { label: 'Lighting', value: 'RGB edge, 14 modes' },
      { label: 'Surface', value: 'Water-resistant micro-weave' },
      { label: 'Base', value: 'Anti-slip rubber' },
      { label: 'Power', value: 'USB' },
    ],
    inBox: ['1 RGB Gaming Desk Mat XXL', '1 USB cable'],
    materials: 'Water-resistant micro-weave cloth top over a foam core, framed by an RGB LED light strip, on a textured anti-slip natural rubber base. Powered by an in-line USB controller.',
    dimensions: 'XL approx. 80 × 30 cm (31"); XXL approx. 90 × 40 cm (35").',
    care: 'Wipe the surface with a damp cloth and mild soap; do not machine wash or submerge the LED edge. Unplug before cleaning. Air dry fully before powering on.',
  },
  {
    slug: 'product-5',
    name: 'RGB Monitor Light Bar',
    tagline: 'Screen-hung light bar with adjustable RGB backlight and dimmer',
    format: 'Monitor Light Bar',
    quantity: '1 Light Bar',
    servings: 'USB powered',
    price: 14.90,
    priceFormatted: '$14.90',
    images: ['/product5.jpeg', '/product5-a.jpeg', '/product5-b.jpeg', '/product5-c.jpeg'],
    short: 'A slim light bar that clamps over your monitor to light your desk and glow with RGB behind the screen — zero screen glare.',
    description:
      'End the late-night squint. The RGB Monitor Light Bar hangs over the top of your monitor on a weighted counterbalance clip and casts warm, even light across your keyboard and desk without throwing a single reflection onto the screen. A front-facing white light handles work and homework, while the rear-facing RGB glow washes the wall behind your monitor in color for that immersive battlestation depth. Adjust brightness and color temperature with the in-line touch control, all powered by a single USB cable straight from your PC or monitor hub.',
    benefits: [
      'Lights your desk with zero screen glare',
      'Rear RGB glow adds depth behind your monitor',
      'Touch dimmer and adjustable color temperature',
      'Counterbalance clip fits flat and curved monitors',
    ],
    features: [
      'Front white light + rear RGB backlight',
      'Weighted no-slip counterbalance clip',
      'In-line touch brightness and color control',
      'USB powered, single-cable setup',
    ],
    variants: [
      { type: 'Color', options: ['Black', 'White'] },
    ],
    specs: [
      { label: 'Lighting', value: 'White front + RGB rear' },
      { label: 'Control', value: 'Touch dimmer' },
      { label: 'Mount', value: 'Counterbalance clip' },
      { label: 'Power', value: 'USB' },
    ],
    inBox: ['1 RGB Monitor Light Bar', '1 USB cable'],
    materials: 'Aluminum light bar housing with a frosted LED diffuser, a front white LED array and a rear RGB LED strip, on a weighted ABS counterbalance clip with soft-touch contact pads.',
    dimensions: 'Bar approx. 40 cm long; clip fits monitor bezels up to 3 cm thick, flat or curved.',
    care: 'Wipe the bar and clip with a dry microfiber cloth. Do not submerge — it contains electronics. Unplug before cleaning.',
  },
  {
    slug: 'product-6',
    name: 'RGB Mouse Bungee',
    tagline: 'Weighted RGB mouse cable holder for drag-free wired aim',
    format: 'Mouse Bungee',
    quantity: '1 Bungee',
    servings: 'USB powered',
    price: 19.90,
    priceFormatted: '$19.90',
    images: ['/product6.jpeg', '/product6-a.jpeg', '/product6-b.jpeg', '/product6-c.jpeg'],
    short: 'A weighted RGB arm that lifts your wired mouse cable off the desk so every flick and swipe glides drag-free.',
    description:
      'Play like you’re wireless. The RGB Mouse Bungee holds your wired mouse cable up on a flexible spring arm so the wire never snags, drags or catches the edge of your desk mid-flick — you get the raw response of a wired sensor with the freedom of movement of wireless. The heavy weighted base stays planted no matter how hard you swipe, and a glowing RGB ring around the base ties it into your setup with a single touch-cycled lighting mode. It even doubles as a quick USB pass-through so you can plug in a receiver or charge on the side.',
    benefits: [
      'Lifts the cable for drag-free wired aim',
      'Heavy weighted base never slides mid-flick',
      'RGB base ring cycles vivid lighting modes',
      'USB pass-through for a receiver or charging',
    ],
    features: [
      'Flexible spring cable arm',
      'Weighted anti-slip base',
      'Touch-cycled RGB base ring',
      'Built-in USB pass-through port',
    ],
    variants: [
      { type: 'Color', options: ['Black', 'White'] },
    ],
    specs: [
      { label: 'Arm', value: 'Flexible spring' },
      { label: 'Base', value: 'Weighted, anti-slip' },
      { label: 'Lighting', value: 'RGB ring, touch control' },
      { label: 'Extra', value: 'USB pass-through' },
    ],
    inBox: ['1 RGB Mouse Bungee', '1 USB cable'],
    materials: 'ABS and aluminum base weighted for stability, with a silicone-tipped flexible spring cable arm, a frosted RGB LED diffuser ring and an integrated USB pass-through port.',
    dimensions: 'Approx. 8 cm tall; base approx. 8 cm diameter with a non-slip underside.',
    care: 'Wipe with a dry cloth. Do not submerge the base — it contains electronics. Unplug before cleaning around the USB port.',
  },
  {
    slug: 'product-7',
    name: 'RGB Cable Management Kit',
    tagline: 'Magnetic RGB cable clips and sleeves to tame your battlestation',
    format: 'Cable Management Kit',
    quantity: '18-piece kit',
    servings: 'Adhesive + magnetic',
    price: 24.90,
    priceFormatted: '$24.90',
    images: ['/product7.jpeg', '/product7-a.jpeg', '/product7-b.jpeg', '/product7-c.jpeg'],
    short: 'An 18-piece kit of magnetic clips and braided sleeves that routes every cable cleanly and glows with a subtle RGB accent.',
    description:
      'Turn cable chaos into a clean battlestation. The RGB Cable Management Kit bundles everything you need to route your rats-nest of wires: magnetic cable clips that snap to any steel desk leg or clip on with adhesive, flexible braided sleeves that bundle multiple cables into one tidy run, and reusable hook-and-loop straps to lock it all down. A set of translucent RGB-tinted clips picks up the glow from your setup’s lighting for a subtle color accent along every cable run. Everything is reusable, so you can re-route as your rig grows.',
    benefits: [
      'Everything to tidy a full desk in one kit',
      'Magnetic + adhesive clips route any cable',
      'Braided sleeves bundle messy runs into one',
      'Translucent RGB-tint clips glow with your setup',
    ],
    features: [
      'Magnetic and adhesive cable clips',
      'Flexible braided cable sleeves',
      'Reusable hook-and-loop straps',
      'Translucent RGB-accent clip set',
    ],
    variants: [
      { type: 'Color', options: ['Black', 'White'] },
    ],
    specs: [
      { label: 'Pieces', value: '18-piece kit' },
      { label: 'Clips', value: 'Magnetic + adhesive' },
      { label: 'Sleeves', value: 'Braided, flexible' },
      { label: 'Straps', value: 'Reusable hook-and-loop' },
    ],
    inBox: ['6 Magnetic cable clips', '4 Braided cable sleeves', '6 Hook-and-loop straps', '2 RGB-tint accent clips'],
    materials: 'ABS and silicone cable clips with neodymium magnets and 3M adhesive backing, PET braided expandable cable sleeves and reusable nylon hook-and-loop straps.',
    dimensions: 'Clips approx. 2.5 cm; sleeves approx. 50 cm each, expanding to hold multiple cables.',
    care: 'Wipe clips and sleeves with a dry cloth. Clean the desk surface before applying adhesive clips for a strong bond. Straps and sleeves are fully reusable.',
  },
  {
    slug: 'product-8',
    name: 'Adjustable Controller & Phone Stand',
    tagline: 'Aluminum RGB desk stand that holds two controllers and your phone',
    format: 'Desk Stand',
    quantity: '1 Stand',
    servings: 'Holds 2 controllers + phone',
    price: 29.90,
    priceFormatted: '$29.90',
    images: ['/product8.jpeg', '/product8-a.jpeg', '/product8-b.jpeg', '/product8-c.jpeg'],
    short: 'A weighted aluminum stand with RGB-lit cradles that displays two controllers and props up your phone between rounds.',
    description:
      'Give your controllers a home worthy of the setup. The Adjustable Controller & Phone Stand anchors your desk with a heavy weighted aluminum base and twin sculpted cradles that hold two controllers upright and ready to grab. A central adjustable slot props up your phone at the perfect angle for chat, streams or a second screen, and soft RGB accent lighting under each cradle glows to match your battlestation. Every contact point is lined with soft silicone so your controllers and phone rest scratch-free, and the anti-tip base keeps it all planted through the most intense sessions.',
    benefits: [
      'Displays two controllers upright and ready',
      'Adjustable slot props your phone at any angle',
      'Soft RGB accent glow matches your setup',
      'Weighted anti-tip base with scratch-free padding',
    ],
    features: [
      'Twin sculpted controller cradles',
      'Adjustable phone slot',
      'Soft RGB accent lighting',
      'Weighted aluminum anti-tip base',
    ],
    variants: [
      { type: 'Color', options: ['Black', 'White'] },
    ],
    specs: [
      { label: 'Holds', value: '2 controllers + phone' },
      { label: 'Phone slot', value: 'Adjustable angle' },
      { label: 'Lighting', value: 'RGB accent' },
      { label: 'Base', value: 'Weighted, anti-tip' },
    ],
    inBox: ['1 Adjustable Controller & Phone Stand', '1 USB cable'],
    materials: 'Aluminum and ABS frame on a weighted base, with silicone-lined controller cradles and phone slot, and a frosted RGB LED accent diffuser powered by USB.',
    dimensions: 'Approx. 16 cm wide × 12 cm tall; phone slot fits devices up to 12 mm thick with a case.',
    care: 'Wipe with a dry cloth. Do not submerge the base — it contains electronics. Unplug before cleaning around the USB port.',
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const STORE = {
  name: 'Magic Gaming Accessories',
  tagline: 'RGB Gaming Gear',
  domain: 'magicgamingaccessories.com',
  company: 'Eliopi LLC',
  address: '1975 E Ridge RD, Layton, UT 84040',
  phone: '+1 (435) 264-8967',
  phoneRaw: '+14352648967',
  email: 'admin@eliopi.com',
  returnAddress: '1175 Baker St, Costa Mesa, CA 92626, United States',
};
