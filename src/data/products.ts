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
    name: 'Voltgrid RGB Headset Stand + USB Hub',
    tagline: 'Weighted RGB headset stand with a built-in 3-port USB hub',
    format: 'Headset Stand',
    quantity: '1 Stand',
    servings: '3-port USB hub',
    price: 29.90,
    priceFormatted: '$29.90',
    images: ['/product2.jpeg', '/product2-a.jpeg', '/product2-b.jpeg', '/product2-c.jpeg'],
    short: 'The centerpiece of any battlestation — a glowing RGB headset stand that doubles as a 3-port USB hub.',
    description:
      'Give your headset the throne it deserves. The Voltgrid RGB Headset Stand anchors your desk with a heavy weighted base and a sculpted vertical post that cradles any over-ear headset. The illuminated RGB base cycles through vivid lighting modes with a single touch-control tap, syncing your gear to your setup’s vibe. Built into the base is a 3-port USB hub so you can plug in your mouse, controller or charging cable right where you need it — one cable to your PC powers it all.',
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
    inBox: ['1 Voltgrid RGB Headset Stand', '1 USB cable'],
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
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const STORE = {
  name: 'Voltgrid',
  tagline: 'Gaming Accessories',
  domain: 'magicgamingaccessories.com',
  company: 'Eliopi LLC',
  address: '1975 E Ridge RD, Layton, UT 84040',
  phone: '+1 (435) 264-8967',
  phoneRaw: '+14352648967',
  email: 'admin@eliopi.com',
  returnAddress: '200 Continental Drive, Newark, DE 19713, United States',
};
