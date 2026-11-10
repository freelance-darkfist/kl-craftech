export type ProductCategory =
  'Retail' | 'Grocery' | 'Food Service' | 'E-commerce' | 'Gifting'

export type Product = {
  slug: string
  code: string
  name: string
  shortName: string
  tagline: string
  summary: string
  description: string
  image: string
  imageAlt: string
  idealFor: Array<string>
  categories: Array<ProductCategory>
  features: Array<string>
  moq: string
  leadTime: string
  bestFor: string
  seoTitle: string
  seoDescription: string
}

export const products: Array<Product> = [
  {
    slug: 'twisted-handle-kraft-paper-bags',
    code: '01',
    name: 'Twisted Handle Kraft Paper Bags',
    shortName: 'Twisted Handle',
    tagline: 'The international benchmark of premium retail packaging',
    summary:
      'Robust twisted rope handles with a freestanding gusseted base — the premium carry bag for retail, gifting and apparel.',
    description:
      'Robust twisted rope handles deliver an ergonomic grip while the natural kraft body ensures durability and a sophisticated, freestanding aesthetic. This is the format most global retail brands specify when they want a bag that carries weight comfortably and looks premium on the shelf.',
    image: '/images/twisted-handle-bag.jpg',
    imageAlt: 'Natural kraft paper bag with twisted rope handles',
    idealFor: ['Retail', 'Gifting', 'Food service', 'Apparel', 'E-commerce'],
    categories: ['Retail', 'Gifting', 'E-commerce'],
    features: [
      'Strong, ergonomic and comfortable rope grip',
      'Freestanding gusseted base for stable display and easy filling',
      'Natural brown or white kraft base options',
      '4-colour flexo up to full-colour digital printing on both sides',
      'Recyclable, reusable and biodegradable — plastic ban compliant',
      'From small boutique gift bags to large carry bags',
    ],
    moq: '5,000 units per design',
    leadTime: '7 – 14 days',
    bestFor:
      'Brands that need a durable, shelf-ready carry bag with premium perceived value.',
    seoTitle: 'Twisted Handle Kraft Paper Bags | Custom Printed | KL Craftech',
    seoDescription:
      'Premium twisted handle kraft paper bags manufactured in Mumbai with 200,000+ bags per shift capacity. Custom printing, 80–160 GSM, MOQ 5,000, PAN India delivery.',
  },
  {
    slug: 'flat-handle-kraft-paper-bags',
    code: '02',
    name: 'Flat Handle Kraft Paper Bags',
    shortName: 'Flat Handle',
    tagline: 'Clean, professional and built for high-volume checkout',
    summary:
      'Practical ribbon or die-cut handles, quick to deploy and easy to stack — the grocery and promotions workhorse.',
    description:
      'A clean, professional aesthetic with practical ribbon or die-cut handles. Easy to stack in large quantities and fast to deploy at checkout — perfect for grocery, food service and promotional environments where speed and storage efficiency matter.',
    image: '/images/flat-handle-bags.jpg',
    imageAlt:
      'Row of kraft paper bags with flat paper handles on a retail shelf',
    idealFor: ['Retail', 'Grocery', 'Food service', 'Events', 'Promotions'],
    categories: ['Retail', 'Grocery', 'Food Service'],
    features: [
      'Flat ribbon or die-cut handle, space-saving design',
      'Easy to stack — significantly lower storage requirements',
      'Smooth surface ideal for vibrant full-colour brand printing',
      'Available in kraft brown, white and custom colours',
      'Freestanding gusseted base for stable, upright positioning',
      'Recyclable and compostable, plastic regulation compliant',
    ],
    moq: '5,000 units per design',
    leadTime: '7 – 14 days',
    bestFor:
      'Supermarkets, grocery chains and promotional campaigns that need volume fast.',
    seoTitle:
      'Flat Handle Kraft Paper Bags | Bulk & Custom Printed | KL Craftech',
    seoDescription:
      'Flat handle kraft paper bags in kraft brown, white or custom colours. Space-saving stackable design, full-colour printing, MOQ 5,000, made in Mumbai and delivered PAN India.',
  },
  {
    slug: 'without-handle-kraft-paper-bags',
    code: '03',
    name: 'Without Handle Kraft Paper Bags',
    shortName: 'Without Handle',
    tagline: 'Maximum loading speed at the counter',
    summary:
      'The open-top, handle-free workhorse for QSR, pharmacy and quick commerce counters where seconds matter.',
    description:
      'The workhorse of food service and grocery packaging. The open-top freestanding design enables maximum loading speed — ideal for QSR chains, pharmacies, bakeries and quick-commerce hubs that measure every second at the counter.',
    image: '/images/food-paper-bag.jpg',
    imageAlt: 'Open-top kraft paper bag filled with bakery products',
    idealFor: ['Grocery', 'Food takeaway', 'Pharma', 'Quick commerce', 'QSR'],
    categories: ['Food Service', 'Grocery'],
    features: [
      'No-handle design for maximum loading speed at counters',
      'Fully freestanding and stable during high-speed loading',
      'Food-safe PE lining available for hot food applications',
      'Compostable options for eco-certified businesses',
      'Flat-pack shipping minimises logistics and storage costs',
      'Natural kraft, white kraft or fully branded variants',
    ],
    moq: '1,000 units per design',
    leadTime: '7 – 14 days',
    bestFor:
      'QSR chains, pharmacies, bakeries and dark stores with high order throughput.',
    seoTitle: 'Without Handle Kraft Paper Bags | Food Safe | KL Craftech',
    seoDescription:
      'Handle-free open-top kraft paper bags for QSR, pharmacy, bakery and quick commerce. Food-safe PE or PLA lining available. Lowest MOQ at 1,000 units, PAN India supply.',
  },
  {
    slug: 'v-bottom-kraft-paper-bags',
    code: '04',
    name: 'V-Bottom Kraft Paper Bags',
    shortName: 'V-Bottom',
    tagline: 'Extra volume for heavy and bulky loads',
    summary:
      'A V-fold square base that opens into a wide, stable rectangular bottom — superior standing ability and more room.',
    description:
      'A V-fold square base opens into a wide, stable rectangular bottom, delivering superior standing ability and extra volume for heavy or bulky products. The heavy-duty choice when a standard gusseted bag runs out of room or strength.',
    image: '/images/v-bottom-bag.jpg',
    imageAlt:
      'Close-up of a V-bottom kraft paper bag with a square folded base',
    idealFor: ['Grocery', 'QSR', 'Gifting', 'Bakery', 'Food delivery'],
    categories: ['Grocery', 'Gifting', 'Food Service'],
    features: [
      'V-fold base creates an extra-wide, stable rectangular bottom',
      'Wider interior than gusseted bags — more carrying volume',
      'Up to 6 kg standard load, 12 kg in the heavy-duty variant',
      'Premium finish options: matte, gloss and UV spot varnish',
      'Ideal for bulky groceries, gifts and food delivery orders',
      'Produced on dedicated Prakash SPBM2C360 lines',
    ],
    moq: '5,000 units per design',
    leadTime: '7 – 14 days',
    bestFor:
      'Bakery, grocery and food delivery orders that need volume plus strength.',
    seoTitle: 'V-Bottom Kraft Paper Bags | Heavy Duty | KL Craftech',
    seoDescription:
      'V-bottom kraft paper bags with a wide square base for heavy or bulky products. Up to 6 kg standard load, 12 kg heavy-duty variant. Custom printing and PAN India delivery.',
  },
  {
    slug: 'custom-printed-kraft-paper-bags',
    code: '05',
    name: 'Custom Printed Kraft Paper Bags',
    shortName: 'Custom Printed',
    tagline: 'Your brand at scale, on every single bag',
    summary:
      'Full-surface branding across every bag format — flexo, offset or digital CMYK with Pantone matching and premium finishes.',
    description:
      'Fully designed to your exact specifications — logo, colours and typography printed with precision across every single unit, and available on all bag formats. Free in-house design support and physical mock-ups mean you approve exactly what you get.',
    image: '/images/custom-printed-bag.jpg',
    imageAlt: 'Kraft paper bag printed with a large navy blue brand wordmark',
    idealFor: ['Brand launches', 'Retail', 'Gifting', 'Events', 'Corporate'],
    categories: ['Retail', 'Gifting', 'E-commerce'],
    features: [
      'Flexographic, offset or digital CMYK printing',
      'Pantone colour matching for exact brand accuracy',
      'Matte, gloss, UV spot and hot foil stamping finishes',
      'Both-side printing for maximum brand exposure',
      'Free in-house design support and physical mock-ups',
      'Available on all five bag formats and any custom size',
    ],
    moq: '5,000 units per design',
    leadTime: 'Sampling within 48 hours',
    bestFor: 'Brands that want packaging to work as a walking advertisement.',
    seoTitle: 'Custom Printed Kraft Paper Bags with Logo | KL Craftech',
    seoDescription:
      'Custom printed kraft paper bags with your logo in flexo, offset or digital CMYK. Pantone matching, hot foil stamping, free design support, 48-hour sampling, PAN India delivery.',
  },
]

export const getProduct = (slug: string) =>
  products.find((product) => product.slug === slug)

export const productCategories: Array<ProductCategory> = [
  'Retail',
  'Grocery',
  'Food Service',
  'E-commerce',
  'Gifting',
]
