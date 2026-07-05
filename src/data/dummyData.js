// Centralized dummy data for the site. Swap with real API/CMS data later.

export const menuCategories = ['Espresso', 'Filter', 'Cold Brew', 'Pastry']

export const menuItems = [
  {
    id: 'm01',
    category: 'Espresso',
    name: 'Classic Espresso',
    desc: 'Double shot, dark cocoa notes, syrupy body.',
    price: 3.5,
    tags: ['strong'],
  },
  {
    id: 'm02',
    category: 'Espresso',
    name: 'Oak Cortado',
    desc: 'Equal parts espresso and steamed milk, house blend.',
    price: 4.25,
    tags: ['signature'],
  },
  {
    id: 'm03',
    category: 'Espresso',
    name: 'Maple Cardamom Latte',
    desc: 'Espresso, house maple-cardamom syrup, oat milk option.',
    price: 5.25,
    tags: ['seasonal'],
  },
  {
    id: 'm04',
    category: 'Espresso',
    name: 'Piccolo',
    desc: 'A single ristretto shot cut with velvety micro-foam.',
    price: 3.75,
    tags: [],
  },
  {
    id: 'm05',
    category: 'Filter',
    name: 'Ethiopia Guji V60',
    desc: 'Jasmine, stone fruit, bright citrus finish.',
    price: 5.0,
    tags: ['single-origin'],
  },
  {
    id: 'm06',
    category: 'Filter',
    name: 'Colombia Huila Batch',
    desc: 'Caramel, red apple, balanced acidity.',
    price: 3.75,
    tags: [],
  },
  {
    id: 'm07',
    category: 'Filter',
    name: 'Sumatra Chemex',
    desc: 'Earthy, cedar, low acidity, full body.',
    price: 5.25,
    tags: ['single-origin'],
  },
  {
    id: 'm08',
    category: 'Cold Brew',
    name: 'Ember Cold Brew',
    desc: 'Steeped 18 hours, dark chocolate, smooth finish.',
    price: 4.75,
    tags: ['signature'],
  },
  {
    id: 'm09',
    category: 'Cold Brew',
    name: 'Nitro Oat Float',
    desc: 'Nitro cold brew, oat cream, cascading foam.',
    price: 5.75,
    tags: ['fan favorite'],
  },
  {
    id: 'm10',
    category: 'Cold Brew',
    name: 'Citrus Tonic Brew',
    desc: 'Cold brew, house tonic, orange peel.',
    price: 5.5,
    tags: ['seasonal'],
  },
  {
    id: 'm11',
    category: 'Pastry',
    name: 'Brown Butter Croissant',
    desc: 'Laminated daily, brown butter glaze.',
    price: 4.0,
    tags: [],
  },
  {
    id: 'm12',
    category: 'Pastry',
    name: 'Cardamom Bun',
    desc: 'Swedish-style, pearl sugar, fresh cardamom.',
    price: 3.5,
    tags: ['fan favorite'],
  },
]

export const galleryImages = [
  { id: 'g01', src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=900&auto=format&fit=crop', alt: 'Latte art in a ceramic cup', tall: true },
  { id: 'g02', src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=900&auto=format&fit=crop', alt: 'Espresso machine portafilter' },
  { id: 'g03', src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=900&auto=format&fit=crop', alt: 'Coffee beans close up' },
  { id: 'g04', src: 'https://images.unsplash.com/photo-1442550528053-c431ecb55509?q=80&w=900&auto=format&fit=crop', alt: 'Cafe interior seating', tall: true },
  { id: 'g05', src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop', alt: 'Pour over brewing' },
  { id: 'g06', src: 'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?q=80&w=900&auto=format&fit=crop', alt: 'Cup of coffee on wooden table' },
  { id: 'g07', src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=900&auto=format&fit=crop', alt: 'Barista pulling espresso shot', tall: true },
  { id: 'g08', src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=900&auto=format&fit=crop', alt: 'Cozy coffee shop corner' },
  { id: 'g09', src: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=900&auto=format&fit=crop', alt: 'Fresh pastries on display' },
]

export const blogPosts = [
  {
    id: 'b01',
    title: 'What "Single-Origin" Actually Tells You',
    excerpt: 'Origin on a bag is a starting point, not the whole story. Here is what actually shapes the cup.',
    date: '2026-05-12',
    readTime: '5 min',
    category: 'Brewing',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'b02',
    title: 'Dialing In Your Home Espresso Grind',
    excerpt: 'Three adjustments that fix ninety percent of sour or bitter shots at home.',
    date: '2026-04-28',
    readTime: '7 min',
    category: 'Guides',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'b03',
    title: 'Inside Our Spring Roast Curve',
    excerpt: 'Why we shortened our development time for this season\u2019s Ethiopia lot.',
    date: '2026-04-10',
    readTime: '4 min',
    category: 'Roasting',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'b04',
    title: 'Meet the Farm: Finca La Esperanza',
    excerpt: 'A look at the Huila smallholding behind our best-selling filter coffee.',
    date: '2026-03-22',
    readTime: '6 min',
    category: 'Sourcing',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'b05',
    title: 'Oat, Soy, or Whole: Milk and Espresso',
    excerpt: 'How fat content and protein structure change the way milk steams and tastes.',
    date: '2026-03-05',
    readTime: '5 min',
    category: 'Brewing',
    image: 'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'b06',
    title: 'A Short History of the Cortado',
    excerpt: 'Tracing the drink from Spanish bars to specialty menus everywhere.',
    date: '2026-02-18',
    readTime: '4 min',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=800&auto=format&fit=crop',
  },
]

export const testimonials = [
  {
    id: 't01',
    name: 'Priya N.',
    role: 'Regular, weekday mornings',
    quote: 'The Guji filter changed what I thought coffee could taste like. Staff remember my order, which never stops feeling nice.',
  },
  {
    id: 't02',
    name: 'Marcus T.',
    role: 'Local designer',
    quote: 'Quiet enough to work, warm enough to linger. The cardamom bun alone is worth the trip.',
  },
  {
    id: 't03',
    name: 'Elena R.',
    role: 'Home barista',
    quote: 'I buy my beans here specifically because they tell me the roast date and actually explain the flavor notes.',
  },
]

export const teamMembers = [
  {
    id: 'p01',
    name: 'Daniel Osei',
    role: 'Founder & Head Roaster',
    bio: '12 years roasting, previously Q-grader for two importers.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'p02',
    name: 'Maya Chen',
    role: 'Head of Cafe Operations',
    bio: 'Trains every barista on our bar standards and latte art.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'p03',
    name: 'Sam Okafor',
    role: 'Green Buyer',
    bio: 'Manages direct-trade relationships across three countries.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
  },
]

export const stats = [
  { id: 's1', label: 'Years roasting', value: '12' },
  { id: 's2', label: 'Origin farms', value: '18' },
  { id: 's3', label: 'Cups served / week', value: '4,200' },
  { id: 's4', label: 'Avg. roast batch', value: '25kg' },
]

export const faqs = [
  {
    id: 'f1',
    q: 'Do you offer wholesale beans?',
    a: 'Yes — we supply roasted beans to about 30 local cafes and offices. Reach out through the contact form for pricing and minimums.',
  },
  {
    id: 'f2',
    q: 'Can I book the cafe for a private event?',
    a: 'The back room seats up to 20 and is available for private bookings on weekday evenings.',
  },
  {
    id: 'f3',
    q: 'Do you have oat and almond milk?',
    a: 'Yes, oat, almond, and soy are all available at no extra charge.',
  },
  {
    id: 'f4',
    q: 'Is there parking nearby?',
    a: 'Metered street parking is available on Ashgrove Lane, plus a public lot two minutes away on Kiln Street.',
  },
]

export const locationInfo = {
  address: '48 Kiln Street, Riverside District',
  phone: '(555) 214-7788',
  email: 'hello@emberandoak.coffee',
  hours: [
    { day: 'Monday – Friday', time: '7:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '8:00 AM – 6:00 PM' },
    { day: 'Sunday', time: '8:00 AM – 3:00 PM' },
  ],
}
