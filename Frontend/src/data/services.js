import {
  FaPlane,
  FaHotel,
  FaGift,
  FaExchangeAlt,
  FaBan,
  FaChair,
  FaSuitcase,
  FaRoute,
  FaUmbrellaBeach,
} from 'react-icons/fa'

export const SERVICES = [
  {
    id: 'flights',
    title: 'Flight Booking',
    tagline: 'Exclusive fares and flexible routes to destinations worldwide.',
    description:
      'Our specialists search unpublished fares and airline partnerships to find the best routes at the lowest prices — often beating what you see online.',
    features: [
      'Access to exclusive unpublished fares',
      'Multi-city and complex routing handled for you',
      'Business & first-class deals at economy prices',
      '24/7 support before, during, and after your flight',
    ],
    icon: FaPlane,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=900&q=80',
  },
  {
    id: 'hotels',
    title: 'Hotel Booking',
    tagline: 'Handpicked stays from boutique hotels to luxury resorts.',
    description:
      'We curate accommodations that match your style and budget — from city-center business hotels to secluded beachfront resorts.',
    features: [
      'Personally vetted hotel recommendations',
      'Member rates and exclusive perks',
      'Free upgrades when available',
      'Flexible cancellation options',
    ],
    icon: FaHotel,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80',
  },
  {
    id: 'rewards',
    title: 'Reward Travel',
    tagline: 'Maximize your points and miles for premium travel experiences.',
    description:
      'Turn idle points into unforgettable trips. Our experts know every loyalty program and find redemptions that deliver maximum value.',
    features: [
      'Points & miles valuation and strategy',
      'Business-class redemptions on a budget',
      'Transfer partner optimization',
      'End-to-end redemption booking',
    ],
    icon: FaGift,
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=900&q=80',
  },
  {
    id: 'changes',
    title: 'Flight Changes',
    tagline: 'Quick rebooking and itinerary adjustments with expert support.',
    description:
      'Plans change — we handle the complexity. Our team navigates airline policies to rebook your flights with minimal hassle and cost.',
    features: [
      'Same-day change assistance',
      'Airline policy navigation on your behalf',
      'Alternative routing when flights cancel',
      'Credit and voucher management',
    ],
    icon: FaExchangeAlt,
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900&q=80',
  },
  {
    id: 'cancellation',
    title: 'Cancellation',
    tagline: 'Hassle-free cancellations with guidance on refunds and credits.',
    description:
      'Need to cancel? We manage the entire process, fight for refunds where possible, and ensure you receive every credit you are owed.',
    features: [
      'Full cancellation handling',
      'Refund and credit recovery',
      'Travel insurance claim support',
      'Future travel credit tracking',
    ],
    icon: FaBan,
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&q=80',
  },
  {
    id: 'seats',
    title: 'Seat Selection',
    tagline: 'Secure the best seats for comfort on every journey.',
    description:
      'From extra legroom to window seats and family seating together — we secure the seats that matter most for your comfort.',
    features: [
      'Preferred seat assignments',
      'Extra legroom and exit row booking',
      'Family and group seating together',
      'Last-minute seat change assistance',
    ],
    icon: FaChair,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900&q=80',
  },
  {
    id: 'baggage',
    title: 'Baggage',
    tagline: 'Extra baggage allowances and priority handling arranged for you.',
    description:
      'Avoid surprise fees at the airport. We arrange extra baggage allowances, sports equipment transport, and priority handling in advance.',
    features: [
      'Pre-paid excess baggage booking',
      'Sports and oversized equipment transport',
      'Priority baggage handling',
      'Lost luggage claim assistance',
    ],
    icon: FaSuitcase,
    image: 'https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=900&q=80',
  },
  {
    id: 'planning',
    title: 'Trip Planning',
    tagline: 'Custom itineraries crafted by experienced travel specialists.',
    description:
      'Tell us your dream trip and we build a complete itinerary — flights, hotels, transfers, activities, and local recommendations included.',
    features: [
      'Fully customized day-by-day itineraries',
      'Local experience recommendations',
      'Ground transfers and logistics',
      'Real-time itinerary adjustments',
    ],
    icon: FaRoute,
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900&q=80',
  },
  {
    id: 'packages',
    title: 'Vacation Packages',
    tagline: 'All-inclusive packages combining flights, hotels, and experiences.',
    description:
      'One call, one price, everything included. Our vacation packages bundle the best flights, stays, and experiences into seamless getaways.',
    features: [
      'Flight + hotel bundle savings',
      'Honeymoon and group packages',
      'All-inclusive resort bookings',
      'Guided tours and excursions add-ons',
    ],
    icon: FaUmbrellaBeach,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80',
  },
]

export const WHY_US = [
  { id: 'support', title: '24/7 Support', description: 'Round-the-clock assistance whenever you need it, wherever you are.' },
  { id: 'agents', title: 'Expert Agents', description: 'Certified travel specialists with years of industry experience.' },
  { id: 'fast', title: 'Fast Booking', description: 'Streamlined booking process — confirmed in minutes, not hours.' },
  { id: 'secure', title: 'Secure Payment', description: 'Bank-grade encryption and trusted payment partners.' },
  { id: 'deals', title: 'Best Deals', description: 'Access to unpublished fares and exclusive partner rates.' },
  { id: 'satisfaction', title: 'Customer Satisfaction', description: '98% success rate with thousands of happy travelers worldwide.' },
]

export const STATS = [
  { value: 10000, suffix: '+', label: 'Happy Customers' },
  { value: 98, suffix: '%', label: 'Success Rate' },
  { value: 50, suffix: '+', label: 'Airline Partners' },
  { value: 24, suffix: '/7', label: 'Expert Support' },
]

export const STEPS = [
  { step: 1, title: 'Contact', description: 'Reach out via phone, form, or chat with your travel needs.' },
  { step: 2, title: 'Discuss', description: 'Our specialist learns your preferences, budget, and timeline.' },
  { step: 3, title: 'Options', description: 'Receive curated flight and package options tailored to you.' },
  { step: 4, title: 'Confirm', description: 'Review, approve, and secure your booking with confidence.' },
  { step: 5, title: 'Travel', description: 'Enjoy your journey with 24/7 support every step of the way.' },
]
