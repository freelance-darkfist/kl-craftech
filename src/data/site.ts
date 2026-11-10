export const company = {
  name: 'KL Craftech',
  legalName: 'KL Craftech',
  tagline: 'You Imagine It. We Build It.',
  positioning: 'Fastest Growing Kraft Paper Bag Manufacturer in India',
  shortPositioning: 'Fastest Growing Paper Bag Manufacturer in India',
  description:
    'KL Craftech manufactures premium kraft paper bags in Mumbai — twisted handle, flat handle, V-bottom and fully custom printed bags — with 200,000+ bags of in-house capacity per shift and PAN India delivery.',
  url: 'https://klcraftech.com',
  contactPerson: 'Mr. Leeman Ullah',
  contactRole: 'Managing Partner',
  phone: '+91-9004512052',
  phoneHref: '+919004512052',
  whatsappHref: '919004512052',
  email: 'leemanullah@klcraftech.com',
  city: 'Mumbai',
  region: 'Maharashtra',
  addressLine: 'Andheri (East)',
  postalCode: '400059',
  country: 'India',
  countryCode: 'IN',
  hours: 'Mon – Sat · 9:30 am to 7:00 pm IST',
  mapQuery: 'Andheri East, Mumbai, Maharashtra 400059',
} as const

export const stats = [
  {
    value: '200,000+',
    label: 'Bags produced per shift',
    detail: 'Across our Mumbai facility',
  },
  {
    value: '5+',
    label: 'Bag variants in-house',
    detail: 'Twisted, flat, V-bottom, no-handle, custom',
  },
  {
    value: '48 hr',
    label: 'Sample turnaround',
    detail: 'For all enterprise enquiries',
  },
  {
    value: '100%',
    label: 'Eco-certified materials',
    detail: 'Plastic-ban compliant, every bag',
  },
] as const

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

export const sizeChart = [
  {
    size: 'Small',
    dimensions: '20 × 10 × 25 cm',
    gsm: '80 – 100',
    load: '1 – 2 kg',
    handles: 'Twisted / Flat',
  },
  {
    size: 'Medium',
    dimensions: '25 × 12 × 30 cm',
    gsm: '100 – 120',
    load: '3 – 4 kg',
    handles: 'All types',
  },
  {
    size: 'Large',
    dimensions: '30 × 14 × 38 cm',
    gsm: '110 – 130',
    load: '4 – 6 kg',
    handles: 'All types',
  },
  {
    size: 'Extra Large',
    dimensions: '40 × 15 × 45 cm',
    gsm: '120 – 150',
    load: '5 – 10 kg',
    handles: 'Twisted / Flat',
  },
  {
    size: 'Custom',
    dimensions: 'Any dimension',
    gsm: '80 – 160',
    load: 'As specified',
    handles: 'All types',
  },
] as const

export const gsmGuide = [
  {
    gsm: '80 – 90',
    strength: 'Standard',
    application: 'Snacks, pharma and small gifts',
  },
  {
    gsm: '100 – 110',
    strength: 'Medium',
    application: 'Retail, food service and grocery',
  },
  {
    gsm: '120 – 130',
    strength: 'Heavy',
    application: 'Clothing, footwear and groceries',
  },
  {
    gsm: '140 – 160',
    strength: 'Extra heavy',
    application: 'E-commerce, bulk and large bags',
  },
] as const

export const valueProps = [
  {
    icon: 'leaf',
    title: 'Eco compliant',
    body: 'Biodegradable, compostable and fully plastic-ban compliant — without compromising on strength.',
  },
  {
    icon: 'shield',
    title: 'Strong by design',
    body: 'Burst-factor tested to IS/ISO standards and engineered for loads of up to 10 kg.',
  },
  {
    icon: 'sparkles',
    title: 'Premium perception',
    body: 'Natural kraft signals quality and sustainability to every customer who walks out with your bag.',
  },
  {
    icon: 'trending',
    title: 'Cost-effective at scale',
    body: '200,000+ bags per shift of in-house capacity powers genuinely competitive enterprise pricing.',
  },
  {
    icon: 'megaphone',
    title: 'Free brand impressions',
    body: 'Customers reuse your bags, so your logo keeps travelling long after the sale is closed.',
  },
  {
    icon: 'badge',
    title: 'Trusted by top brands',
    body: 'Q-commerce, retail, pharma and QSR chains across India run on our kraft bags every day.',
  },
] as const

export const capabilities = [
  {
    title: 'Production scale',
    body: '200,000+ bags per shift with consistent, batch-to-batch quality control.',
  },
  {
    title: 'Raw materials',
    body: 'Virgin and recycled kraft paper, 50–200 GSM, with food-safe PE and PLA lining produced in-house.',
  },
  {
    title: 'Printing methods',
    body: 'Flexographic four colour, offset photo quality, digital CMYK and Pantone colour matching.',
  },
  {
    title: 'Surface finishing',
    body: 'Matte and gloss lamination, UV spot varnish and hot foil stamping in gold, silver and rose gold.',
  },
  {
    title: 'Handle formats',
    body: 'Twisted rope, flat ribbon, loop and handle-free — every format produced in house.',
  },
  {
    title: 'Quality testing',
    body: 'Every batch tested for weight capacity, burst factor and print quality to IS/ISO standards.',
  },
] as const

export const machinery = [
  {
    name: 'V-bottom bag machine',
    model: 'Prakash SPBM2C360',
    body: 'Runs twisted, flat and V-bottom formats on a single high-speed line.',
  },
  {
    name: 'Flexographic printing',
    model: 'Four-colour in-house press',
    body: 'Sharp, vibrant brand graphics at enterprise volumes with Pantone matching.',
  },
  {
    name: 'Quality control & assembly',
    model: 'Nanjing high-speed line',
    body: 'Multi-layer production with consistent output and minimal waste.',
  },
] as const

export const sectors = [
  {
    title: 'E-commerce & quick commerce',
    brands: 'Flipkart · BigBasket · Swiggy Instamart · Zepto · Blinkit',
    body: 'High-volume custom-printed kraft bags for last-mile delivery, with load-tested construction and batch-to-batch consistency.',
    highlights: [
      'Volume pricing from 10,000 units',
      'Dedicated account manager',
      'Batch-to-batch consistency',
    ],
  },
  {
    title: 'Retail & supermarket chains',
    brands: 'Fashion · Footwear · Electronics · Grocery · Lifestyle',
    body: 'Custom-printed twisted and flat handle bags across multi-size programmes, with seasonal design changes and full Pantone matching.',
    highlights: [
      'Full-colour custom printing',
      'Multi-size programmes',
      'Seasonal design changes',
    ],
  },
  {
    title: 'QSR & food service',
    brands: 'Quick service · Bakeries · Cafés · Cloud kitchens',
    body: 'Food-safe kraft bags engineered for takeaway operations, with high-speed loading design built for high-footfall counters.',
    highlights: [
      'Food-safe PE or PLA lining',
      'High-throughput design',
      'Grease-resistant options',
    ],
  },
  {
    title: 'Corporate gifting & events',
    brands: 'FMCG · Pharma · Banks · Corporates · NGOs',
    body: 'Premium custom-printed bags for product launches, gifting and events, with hot foil stamping and soft-touch lamination.',
    highlights: [
      '48-hour sampling',
      'All premium finishes',
      'Dedicated partner support',
    ],
  },
] as const

export const orderSteps = [
  {
    step: '01',
    title: 'Enquire',
    body: 'Share your bag type, size, quantity and branding requirements with our team.',
  },
  {
    step: '02',
    title: 'Quotation',
    body: 'Receive a detailed, itemised quote within 24 hours of your enquiry.',
  },
  {
    step: '03',
    title: 'Sampling',
    body: 'Approve a physical mock-up or sample before full production begins.',
  },
  {
    step: '04',
    title: 'Production',
    body: 'Your bags are manufactured and QC-checked at our Mumbai facility.',
  },
  {
    step: '05',
    title: 'Delivery',
    body: 'PAN India delivery straight to your door. On time, every time.',
  },
] as const

export const qualityCommitment = [
  {
    title: 'Weight capacity',
    body: 'Load-bearing tests verify structural integrity for every order batch.',
  },
  {
    title: 'Burst factor',
    body: 'Paper tensile and burst strength tested to IS/ISO standards.',
  },
  {
    title: 'Print quality',
    body: 'Colour accuracy, adhesion and surface durability checks on every run.',
  },
] as const

export const certifications = [
  'Indian Standard (BIS) compliant',
  'Food-safe materials available',
  'Water-based inks as standard',
  'Plastic ban fully compliant',
  'Export quality compliant',
] as const

export const faqs = [
  {
    question:
      'What is the minimum order quantity for custom printed kraft paper bags?',
    answer:
      'MOQ starts at 5,000 units per design for twisted handle, flat handle and V-bottom bags, and 1,000 units for handle-free bags. Larger programmes can be split across sizes as long as the total order meets the minimum.',
  },
  {
    question: 'How long does production and delivery take?',
    answer:
      'Standard lead time is 7 to 14 days from sample approval, and enterprise clients receive a physical sample within 48 hours of enquiry. PAN India delivery is handled directly from our Mumbai facility.',
  },
  {
    question: 'Which paper weights do you manufacture in?',
    answer:
      'We work from 80 GSM to 160 GSM kraft paper. 80–90 GSM suits snacks and pharma, 100–110 GSM covers retail and grocery, 120–130 GSM handles clothing and heavier grocery loads, and 140–160 GSM is specified for e-commerce and bulk bags.',
  },
  {
    question: 'Can you match our exact brand colours?',
    answer:
      'Yes. We offer flexographic four-colour, offset photo-quality and digital CMYK printing, with Pantone colour matching for exact brand accuracy, plus matte, gloss, UV spot and hot foil finishes.',
  },
  {
    question: 'Are the bags food safe and plastic ban compliant?',
    answer:
      'Food-safe PE and PLA linings are produced in house and every bag is fully plastic-ban compliant. We print with water-based inks by default and test each batch to IS/ISO standards.',
  },
  {
    question: 'Do you supply outside Mumbai?',
    answer:
      'Yes — we deliver PAN India, from single-city retail rollouts to multi-location e-commerce and QSR programmes covering 1,000 to 1,000,000 units.',
  },
] as const

export const customisation = [
  {
    title: 'Paper & material',
    items: [
      'Virgin or recycled kraft paper',
      'GSM options: 80 / 90 / 100 / 110 / 120 / 130 / 150 / 160',
      'Food-safe PE or PLA inner lining',
      'Natural brown or white kraft base',
    ],
  },
  {
    title: 'Printing methods',
    items: [
      'Flexographic four colour for large runs',
      'Offset photo quality for premium brands',
      'Digital CMYK full colour, low MOQ',
      'Pantone colour matching available',
    ],
  },
  {
    title: 'Surface finishing',
    items: [
      'Matte lamination — soft anti-glare finish',
      'Gloss lamination — vibrant high-impact shine',
      'UV spot varnish — highlight key design elements',
      'Hot foil stamping — gold, silver, rose gold',
    ],
  },
  {
    title: 'Handle & structure',
    items: [
      'Rope — standard and heavy-duty gauge',
      'Flat ribbon — space-saving, promotional use',
      'Loop handles — upscale boutique feel',
      'No handle — maximum speed at fulfilment centres',
    ],
  },
] as const

export const brandQualities = [
  'Retail & fashion',
  'Grocery & supermarket',
  'Quick commerce',
  'QSR & food delivery',
  'Pharmacy',
  'Gifting & events',
  'Apparel & footwear',
  'E-commerce',
] as const
