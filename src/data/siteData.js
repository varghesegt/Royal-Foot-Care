export const SITE_INFO = {
  brandName: 'Royal Foot Care',
  tagline: 'Best Foot Reflexology, Foot Massage & Luxury Pedicure Spa in Trichy',
  city: 'Tiruchirappalli (Trichy)',
  locality: 'Melapudur',
  addressLine1: 'Ground Floor, Door No 6/I, Ramesh Building',
  addressLine2: 'Melapudur, Tiruchirappalli, Tamil Nadu 620001',
  fullAddress:
    'Ground Floor, Door No 6/I, Ramesh Building, Melapudur, Tiruchirappalli, Tamil Nadu 620001',
  phoneDisplay: '+91 79047 47979',
  phoneHref: 'tel:+917904747979',
  whatsappNumber: '917904747979',
  email: 'mathew.roby96@gmail.com',
  hours: 'Open Daily: 10:30 AM – 9:00 PM',
  googleRating: '4.9',
  happyClients: '500+',
  googleReviewsUrl: 'https://g.co/kgs/TWJ3ie1',
  mapsUrl: 'https://maps.app.goo.gl/NSAcE1awUeWmkajb8',
  facebookUrl: 'https://www.facebook.com/share/15bjPn8vtY/',
  siteUrl: 'https://royalfootcare.in/',
};

export function getWhatsAppUrl(message) {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const ROUTE_SEO_CONFIG = {
  '/': {
    id: 'home',
    title: 'Royal Foot Care | Best Foot Reflexology, Foot Massage & Pedicure Spa in Trichy',
    description:
      'Visit Royal Foot Care in Melapudur, Trichy for certified foot reflexology, therapeutic heel pain & stress relief massage, and luxury pedicures. Rated 4.9/5 by 500+ clients. Open daily 10:30 AM–9:00 PM.',
    canonical: 'https://royalfootcare.in/',
    breadcrumbName: 'Home',
  },
  '/about': {
    id: 'about',
    title: 'About Royal Foot Care | Certified Reflexology & Women-Friendly Spa in Trichy',
    description:
      'Discover Royal Foot Care in Melapudur, Tiruchirappalli — certified female and male therapists, sanitized equipment, cold-pressed herbal oils, and 4.9★ rated reflexology care.',
    canonical: 'https://royalfootcare.in/about',
    breadcrumbName: 'About Us',
  },
  '/services': {
    id: 'services',
    title: 'Foot Reflexology, Pain Relief Massage & Pedicure Services in Trichy | Royal Foot Care',
    description:
      'Explore 6 specialized therapies in Trichy: Deep Relaxation Reflexology, Stress & Tension Relief, Heel Pain & Mobility Support, Luxury Botanical Pedicure, Women’s Hormonal Balance & Men’s Vital Energy Massage.',
    canonical: 'https://royalfootcare.in/services',
    breadcrumbName: 'Services',
  },
  '/benefits': {
    id: 'benefits',
    title: 'Benefits of Foot Reflexology for Pain, Sleep & Stress | Royal Foot Care Trichy',
    description:
      'Learn how targeted foot reflexology in Trichy relieves heel & plantar pain, improves blood circulation, lowers stress cortisol, and promotes deeper sleep naturally.',
    canonical: 'https://royalfootcare.in/benefits',
    breadcrumbName: 'Benefits',
  },
  '/pricing': {
    id: 'pricing',
    title: 'Foot Reflexology & Pedicure Price List in Trichy (From ₹700) | Royal Foot Care',
    description:
      'Transparent pricing at Royal Foot Care, Melapudur, Trichy: Pedicures from ₹700, Foot Reflexology from ₹900, 90-min Combo ₹1,800, and Silver/Gold/Platinum wellness packages starting at ₹5,000.',
    canonical: 'https://royalfootcare.in/pricing',
    breadcrumbName: 'Pricing & Packages',
  },
  '/testimonials': {
    id: 'testimonials',
    title: '4.9★ Google Reviews & Client Testimonials | Royal Foot Care Trichy',
    description:
      'Read verified 5-star reviews from 500+ women and men who trust Royal Foot Care in Melapudur, Trichy for relaxing foot reflexology, heel pain relief, and hygienic pedicures.',
    canonical: 'https://royalfootcare.in/testimonials',
    breadcrumbName: 'Client Reviews',
  },
  '/faq': {
    id: 'faq',
    title: 'Foot Reflexology FAQs, Timings & Women Safety | Royal Foot Care Trichy',
    description:
      'Answers to common questions about women-friendly female therapists, foot reflexology prices in Trichy, Melapudur directions near Central Bus Stand, and walk-in availability.',
    canonical: 'https://royalfootcare.in/faq',
    breadcrumbName: 'FAQs',
  },
  '/contact': {
    id: 'contact',
    title: 'Book Appointment & Directions in Melapudur, Trichy | Royal Foot Care',
    description:
      'Book your foot reflexology or pedicure appointment at Royal Foot Care, Ground Floor 6/I Ramesh Building, Melapudur, Tiruchirappalli 620001. Call or WhatsApp +91 79047 47979.',
    canonical: 'https://royalfootcare.in/contact',
    breadcrumbName: 'Contact & Booking',
  },
};

export const HERO_SLIDES = [
  {
    src: '/img3.webp',
    width: 4518,
    height: 3015,
    eyebrow: 'Melapudur, Tiruchirappalli (Trichy) • Rated 4.9★ on Google',
    title: 'Best Foot Reflexology in Trichy',
    subtitle: 'Restore Balance. Relieve Pain. Reclaim Deep Calm.',
    description:
      'Authentic pressure-point foot reflexology by certified female and male therapists in a serene, hygienic, women-friendly studio in Melapudur, Trichy.',
    alt: 'Warm floral foot soak and reflexology care at Royal Foot Care in Melapudur, Trichy',
  },
  {
    src: '/img1.webp',
    width: 4031,
    height: 2687,
    eyebrow: 'Heel Pain, Arch Stiffness & Stress Relief • Cold-Pressed Oils',
    title: 'Therapeutic Foot Massage in Trichy',
    subtitle: 'Targeted Relief for Heels, Arches & Daily Fatigue.',
    description:
      'Release stubborn tension, ease plantar & heel discomfort, and boost natural blood circulation with restorative therapeutic foot massage.',
    alt: 'Therapist performing pressure-point therapeutic foot massage at Royal Foot Care Trichy',
  },
  {
    src: '/services/img2.webp',
    width: 6201,
    height: 4138,
    eyebrow: '100% Sanitized Tools • Private Suites for Women & Men',
    title: 'Luxury Pedicure Spa in Trichy',
    subtitle: 'Cleansing, Exfoliation & Silky Hydration.',
    description:
      'Pamper tired feet with warm floral botanical soaks, gentle exfoliation, cuticle care, and deeply nourishing organic moisturizers.',
    alt: 'Botanical floral water soak during a luxury pedicure spa at Royal Foot Care Trichy',
  },
];

export const TRUST_PILLARS = [
  {
    label: 'Certified Therapists',
    detail: 'Dedicated female & male specialists',
  },
  {
    label: '4.9★ Google Rating',
    detail: 'Trusted by 500+ Trichy clients',
  },
  {
    label: 'Hospital-Grade Hygiene',
    detail: 'Fresh linens & sanitized tools every session',
  },
  {
    label: 'Pure Botanical Oils',
    detail: 'Chemical-free herbal & aromatic blends',
  },
];

export const SERVICES_DATA = [
  {
    title: 'Deep Relaxation Therapy',
    category: 'Most Requested',
    duration: '45 – 60 min',
    idealFor: 'First-timers, seniors & deep sleep',
    description:
      'Gentle, rhythmic foot reflexology in Trichy that quiets the nervous system, melts away bodily fatigue, and restores healthy circulation.',
    image: '/services/img9.webp',
    width: 4271,
    height: 2851,
    alt: 'Deep relaxation foot reflexology therapy session in Melapudur, Trichy',
  },
  {
    title: 'Stress & Tension Relief',
    category: 'Executive Reset',
    duration: '30 – 60 min',
    idealFor: 'Working professionals & travelers',
    description:
      'Focused acupressure across cranial, neck, and spine reflex zones to dissolve mental overload, lower cortisol, and revive energy.',
    image: '/services/img6.webp',
    width: 1920,
    height: 1280,
    alt: 'Herbal infusion oils and warm spa towels prepared for stress relief foot massage',
  },
  {
    title: 'Pain & Mobility Support',
    category: 'Therapeutic Care',
    duration: '60 – 90 min',
    idealFor: 'Heel pain, plantar stiffness & elders',
    description:
      'Precision reflex-zone work for heel soreness, arch stiffness, and standing fatigue to help you walk comfortably every day.',
    image: '/img1.webp',
    width: 4031,
    height: 2687,
    alt: 'Targeted heel pain and mobility foot reflexology massage at Royal Foot Care Trichy',
  },
  {
    title: 'Luxury Botanical Pedicure',
    category: 'Foot Spa & Grooming',
    duration: '45 – 60 min',
    idealFor: 'Cracked heels, foot hygiene & pampering',
    description:
      'Warm floral soak, gentle mineral exfoliation, nail & cuticle care, and deep botanical hydration for noticeably softer, refreshed feet.',
    image: '/services/img2.webp',
    width: 6201,
    height: 4138,
    alt: 'Luxury botanical pedicure soak with fresh flowers in Tiruchirappalli',
  },
  {
    title: 'Hormonal Balance Therapy (Women)',
    category: 'Women-Friendly Care',
    duration: '60 min',
    idealFor: 'Cycle comfort, relaxation & calm',
    description:
      'Performed exclusively by trained women therapists in a private ladies-friendly setting to ease menstrual discomfort, fatigue, and stress.',
    image: '/services/img5.webp',
    width: 1920,
    height: 1280,
    alt: 'Gentle reflexology therapy tailored for women wellness in Trichy',
  },
  {
    title: 'Vital Energy Reflexology (Men)',
    category: 'Restorative Vitality',
    duration: '60 – 90 min',
    idealFor: 'Stamina, recovery & leg tension',
    description:
      'Invigorating lower-leg and sole reflexology crafted to accelerate recovery, relieve standing fatigue, and boost daily vitality.',
    image: '/services/img7.webp',
    width: 1920,
    height: 1280,
    alt: 'Candlelit aromatherapy and essential oils for vital energy foot reflexology',
  },
];

export const BENEFITS_DATA = [
  {
    title: 'Relieves Heel & Joint Pain',
    desc: 'Targets pressure points linked to plantar discomfort, arch fatigue, and lower-body stiffness.',
  },
  {
    title: 'Lowers Stress & Anxiety',
    desc: 'Calms overactive nerve pathways and lowers stress hormones for immediate mental tranquility.',
  },
  {
    title: 'Boosts Blood Circulation',
    desc: 'Stimulates peripheral blood flow and oxygen delivery to fatigued muscles and vital organs.',
  },
  {
    title: 'Supports Natural Detox',
    desc: 'Encourages healthy lymphatic drainage by activating key elimination reflex zones.',
  },
  {
    title: 'Deepens Sleep Quality',
    desc: 'Eases restlessness and primes your nervous system for uninterrupted, restorative sleep.',
  },
  {
    title: 'Elevates Mood & Energy',
    desc: 'Triggers natural endorphin release so you leave feeling noticeably lighter and recharged.',
  },
  {
    title: 'Strengthens Immunity',
    desc: 'Harmonizes spleen, thymus, and lymphatic reflex points that support natural resilience.',
  },
  {
    title: 'Clears Mental Fatigue',
    desc: 'Sharpens focus and relieves screen-time headaches via cranial and sinus reflex points.',
  },
  {
    title: 'Improves Mobility & Balance',
    desc: 'Loosens tight tendons, toes, and ankles to support effortless posture and daily movement.',
  },
];

export const INDIVIDUAL_PLANS = [
  {
    title: 'Express Foot Reflexology',
    duration: '30 min',
    price: '₹900',
    highlight: 'Quick Midday Reset',
    features: ['Targeted sole pressure points', 'Warm towel compression', 'Organic herbal oil'],
  },
  {
    title: 'Classic Foot Reflexology',
    duration: '45 min',
    price: '₹1,100',
    highlight: 'Ideal for Stress Relief',
    features: ['Full sole & arch therapy', 'Ankle & calf release', 'Aromatic essential oils'],
  },
  {
    title: 'Signature Foot Reflexology',
    duration: '60 min',
    price: '₹1,300',
    highlight: 'Most Popular Session',
    popular: true,
    features: ['Complete reflex-zone mapping', 'Deep knee-to-toe massage', 'Warm herbal compress'],
  },
  {
    title: 'Royal Reflexology Combo',
    duration: '90 min',
    price: '₹1,800',
    highlight: 'Complete Head-to-Toe Calm',
    features: ['60 min full reflexology', '30 min shoulder & neck release', 'Botanical foot soak'],
  },
  {
    title: 'Basic Hygiene Pedicure',
    duration: '45 min',
    price: '₹700',
    highlight: 'Clean & Refreshing Care',
    features: ['Warm soak & cleansing', 'Nail shaping & cuticle care', 'Light hydrating massage'],
  },
  {
    title: 'Moisturising Spa Pedicure',
    duration: '60 min',
    price: '₹900',
    highlight: 'Deep Heel Repair',
    features: ['Floral mineral soak', 'Exfoliating scrub & mask', 'Extended foot massage'],
  },
];

export const VALUE_PACKAGES = [
  {
    title: 'Silver',
    price: '₹5,000',
    duration: '5 Hours',
    validity: '2 Months',
    effectiveRate: '₹1,000 / hr',
    savings: 'Save up to ₹1,500',
    description: 'Ideal for monthly wellness maintenance and targeted recovery.',
  },
  {
    title: 'Gold',
    price: '₹10,000',
    duration: '12 Hours',
    validity: '4 Months',
    effectiveRate: '₹833 / hr',
    savings: 'Save up to ₹5,600',
    popular: true,
    description: 'Our best-value plan for regular stress relief or family sharing.',
  },
  {
    title: 'Platinum',
    price: '₹15,000',
    duration: '20 Hours',
    validity: '6 Months',
    effectiveRate: '₹750 / hr',
    savings: 'Save up to ₹11,000',
    description: 'Maximum savings for holistic chronic-pain care and VIP priority slots.',
  },
];

export const TESTIMONIALS_DATA = [
  {
    name: 'Nithya Durga',
    service: 'Women’s Wellness Session',
    feedback:
      'Absolutely loved the ambiance and therapy. It’s a safe and welcoming space for women with professional women staff. Felt very comfortable throughout the session!',
    rating: 5,
  },
  {
    name: 'Varghese G T',
    service: 'Signature Foot Reflexology',
    feedback:
      'Fantastic experience! The foot reflexology sessions here are incredibly relaxing and effective. Highly professional staff.',
    rating: 5,
  },
  {
    name: 'Abdullah Vijay',
    service: 'Reflexology Combo Package',
    feedback:
      'Best place for foot care and stress relief. Their combo packages are great value for money. Will definitely visit again.',
    rating: 5,
  },
  {
    name: 'Priya Nithyananda',
    service: 'Deep Relaxation Therapy',
    feedback:
      'This center is a hidden gem! The staff is extremely courteous and attentive. I felt deeply relaxed after my first session. Highly recommended for women.',
    rating: 5,
  },
  {
    name: 'Manikandan Baskaran',
    service: 'Pain & Mobility Support',
    feedback:
      'I had severe heel pain and was suggested reflexology. The results here have been beyond expectations. Clean, professional and result-oriented.',
    rating: 5,
  },
  {
    name: 'Prakash M',
    service: 'Vital Energy Reflexology',
    feedback:
      'One of the best reflexology centers in Trichy. The therapists are well-trained and respectful. I could feel the difference in energy flow after just one visit.',
    rating: 5,
  },
];

export const CONDITIONS_SUPPORTED = [
  {
    title: 'Heel, Arch & Standing Fatigue',
    detail:
      'Tailored for teachers, retail owners, doctors, and travelers experiencing sore heels or tired arches.',
  },
  {
    title: 'Work Stress, Migraines & Poor Sleep',
    detail:
      'Calming reflex-zone therapy that lowers nervous tension and helps restore deeper, restful sleep.',
  },
  {
    title: 'Women’s Cycle & Wellness Comfort',
    detail:
      'Private women-only sessions led by certified female therapists for hormonal balance and gentle relief.',
  },
  {
    title: 'Senior Citizen Mobility & Circulation',
    detail:
      'Safe, controlled-pressure lower-leg and foot massage to ease stiffness and support circulation.',
  },
];

export const TRICHY_AREAS_SERVED = [
  { area: 'Melapudur', note: 'Studio Location (Ground Floor, Ramesh Building)' },
  { area: 'Cantonment', note: '5 mins away' },
  { area: 'Central Bus Stand & Trichy Junction', note: '5–7 mins away' },
  { area: 'Thillai Nagar', note: '10 mins away' },
  { area: 'Woraiyur & Puthur', note: '10–12 mins away' },
  { area: 'Tennur & Anna Nagar', note: '10 mins away' },
  { area: 'KK Nagar & Airport Road', note: '12–15 mins away' },
  { area: 'Srirangam & Tiruvanaikoil', note: '18 mins away' },
];

export const FAQ_DATA = [
  {
    question: 'Is Royal Foot Care safe and comfortable for women in Trichy?',
    answer:
      'Yes. We maintain a calm, private, women-friendly environment with certified female therapists exclusively assigned for women guests, alongside trained male therapists for men.',
  },
  {
    question: 'How much does foot reflexology cost at Royal Foot Care?',
    answer:
      'Single foot reflexology sessions are ₹900 (30 min), ₹1,100 (45 min), ₹1,300 (60 min), and ₹1,800 (90 min Combo). Pedicures start at ₹700, and flexible multi-hour packages start at ₹5,000 (₹750–₹1,000/hr effective rate).',
  },
  {
    question: 'Where are you located in Trichy and what are your timings?',
    answer:
      'Visit us at Ground Floor, Door No 6/I, Ramesh Building, Melapudur, Tiruchirappalli, Tamil Nadu 620001 (about 5 minutes from Cantonment, Central Bus Stand, and Trichy Railway Junction). We are open every day from 10:30 AM to 9:00 PM.',
  },
  {
    question: 'Do I need a prior appointment before visiting?',
    answer:
      'Walk-ins are always welcome, though booking ahead via WhatsApp or calling +91 79047 47979 guarantees zero wait time and lets you reserve your preferred therapist and time slot.',
  },
  {
    question: 'Can foot reflexology help with heel pain, plantar soreness, or poor sleep?',
    answer:
      'Yes. Authentic reflexology stimulates nerve endings and improves local circulation, helping relieve plantar and heel tension, reduce stress cortisol, and promote deeper, more restful sleep.',
  },
  {
    question: 'What is included in your pedicure spa in Trichy?',
    answer:
      'Our Basic Pedicure (45 min, ₹700) covers warm soaking, gentle nail shaping, cuticle care, and hydrating massage. Our Moisturising Spa Pedicure (60 min, ₹900) adds a floral mineral soak, exfoliating scrub, nourishing foot mask, and extended foot massage.',
  },
  {
    question: 'Are your tools, foot tubs, and towels sanitized between clients?',
    answer:
      'Strictly yes. Every pedicure tub, reflexology tool, and therapy room is sanitized before each guest, and we use freshly laundered linens and single-use hygiene essentials.',
  },
  {
    question: 'Can seniors or first-time spa visitors try foot reflexology safely?',
    answer:
      'Yes. Our therapists customize finger and thumb pressure to your comfort level—making sessions gentle and deeply soothing for elderly guests and first-time visitors alike.',
  },
];
