import {
  Accessibility,
  BadgeCheck,
  BedDouble,
  Bus,
  CalendarCheck,
  CarFront,
  CheckCircle2,
  Clock3,
  Compass,
  HeartHandshake,
  HelpCircle,
  Hotel,
  Languages,
  MapPinned,
  MessageCircle,
  PhoneCall,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export const APP_LINKS = {
  android: "#play-store-coming-soon",
  ios: "#app-store-coming-soon",
  whatsapp: "https://wa.me/919999999999?text=Namaste%2C%20I%20want%20to%20plan%20a%20pilgrimage%20with%20Devotional%20Travel.",
  apiEndpoint: "https://api.devotionaltravel.example/leads",
};

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Sahayak", href: "#sahayak" },
  { label: "Destinations", href: "#destinations" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#lead" },
];

export const trustBadges = [
  { label: "Verified Sahayak", icon: BadgeCheck },
  { label: "Secure Booking", icon: ShieldCheck },
  { label: "24x7 Support", icon: PhoneCall },
];

export const features = [
  {
    title: "Spiritual Tour Packages",
    description: "Curated yatras with temple timings, rituals, stays, and city transfers planned end to end.",
    icon: Sparkles,
  },
  {
    title: "Personal Sahayak Assistance",
    description: "A trusted helper stays with travelers throughout the journey for guidance and local coordination.",
    icon: HeartHandshake,
  },
  {
    title: "Elder-Friendly Trips",
    description: "Paced itineraries, wheelchair help, lift-access stays, and extra support for senior citizens.",
    icon: Accessibility,
  },
  {
    title: "Hotel + Transport Included",
    description: "Comfortable hotels, airport pickups, cabs, and local transfers bundled into transparent packages.",
    icon: Hotel,
  },
  {
    title: "Multi-city Pilgrimage Tours",
    description: "Combine Varanasi, Ayodhya, Prayagraj, Haridwar, and more with route-optimized plans.",
    icon: Route,
  },
  {
    title: "Live Trip Support",
    description: "Reach our team during the journey for emergency coordination, updates, and quick help.",
    icon: MessageCircle,
  },
];

export const sahayakSteps = [
  {
    title: "Book Package",
    description: "Choose a devotional travel plan or request a custom pilgrimage itinerary.",
    icon: CalendarCheck,
  },
  {
    title: "Select Sahayak",
    description: "Pick a verified Sahayak based on language, experience, and assistance needs.",
    icon: Users,
  },
  {
    title: "Travel Stress Free",
    description: "Your Sahayak stays with you throughout the journey, from check-ins to temple visits.",
    icon: Compass,
  },
];

export const destinations = [
  {
    name: "Varanasi",
    description: "Ganga aarti, Kashi Vishwanath darshan, boat ride, and heritage lanes with local support.",
    price: "₹8,999",
    duration: "3D / 2N",
    image:
      "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Kedarnath",
    description: "Helipad or trek coordination, temple darshan planning, oxygen-aware pacing, and stays.",
    price: "₹18,499",
    duration: "5D / 4N",
    image:
      "https://images.unsplash.com/photo-1626014303757-6366ef55c4ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Ayodhya",
    description: "Ram Mandir darshan, Hanuman Garhi, Saryu aarti, and smooth local transfers.",
    price: "₹7,499",
    duration: "2D / 1N",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Vaishno Devi",
    description: "Katra stay, yatra slip assistance, pony or battery car coordination, and darshan planning.",
    price: "₹12,999",
    duration: "4D / 3N",
    image:
      "https://images.unsplash.com/photo-1609948543911-7f01ff385be5?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Prayagraj",
    description: "Triveni Sangam snan, temple route support, akhara visits, and festival-ready itineraries.",
    price: "₹6,999",
    duration: "2D / 1N",
    image:
      "https://images.unsplash.com/photo-1605292356183-a77d0a9c9d1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Haridwar",
    description: "Har Ki Pauri aarti, Rishikesh add-on, local guidance, and easy senior-friendly transfers.",
    price: "₹9,499",
    duration: "3D / 2N",
    image:
      "https://images.unsplash.com/photo-1612438214708-f428a707dd4e?auto=format&fit=crop&w=900&q=80",
  },
];

export const reasons = [
  { title: "Verified guides", icon: BadgeCheck },
  { title: "Transparent pricing", icon: CheckCircle2 },
  { title: "Emergency support", icon: PhoneCall },
  { title: "Comfortable stays", icon: BedDouble },
  { title: "Custom packages", icon: MapPinned },
  { title: "Senior citizen friendly", icon: Accessibility },
];

export const appHighlights = [
  { label: "Darshan schedule reminders", icon: Clock3 },
  { label: "Hotel and cab vouchers", icon: Hotel },
  { label: "Sahayak contact in one tap", icon: PhoneCall },
  { label: "Live itinerary updates", icon: Bus },
];

export const testimonials = [
  {
    name: "Meera Sharma",
    location: "Delhi to Varanasi",
    review:
      "My parents wanted Kashi darshan but were worried about walking and local coordination. Our Sahayak handled everything with patience.",
    rating: 5,
  },
  {
    name: "Raghav Menon",
    location: "Kedarnath Yatra",
    review:
      "The itinerary was practical, the stay was clean, and the team kept checking in during the trek. It felt organized without feeling rushed.",
    rating: 5,
  },
  {
    name: "Anita Desai",
    location: "Ayodhya family trip",
    review:
      "We had children and grandparents together. The Sahayak helped with language, queues, check-ins, and local food recommendations.",
    rating: 5,
  },
];

export const faqs = [
  {
    question: "What is a Sahayak?",
    answer:
      "A Sahayak is a trusted personal guide and helper who travels with you and assists with navigation, temple visits, elderly care, local coordination, language support, and hotel check-ins.",
  },
  {
    question: "Is the Sahayak verified?",
    answer:
      "Yes. Every Sahayak goes through identity checks, experience screening, destination training, and service quality review before assignment.",
  },
  {
    question: "Are trips senior citizen friendly?",
    answer:
      "Yes. We design slower-paced plans, accessible stays, shorter walking routes, and extra assistance for elderly travelers wherever possible.",
  },
  {
    question: "Can I customize a package?",
    answer:
      "Yes. You can customize destinations, hotels, transport type, darshan preferences, meal needs, and Sahayak support level.",
  },
  {
    question: "Is transport included?",
    answer:
      "Most packages include local transfers and intercity transport. The package details clearly show what is included before booking.",
  },
];

export const footerLinks = [
  { label: "Packages", href: "#destinations" },
  { label: "Sahayak Service", href: "#sahayak" },
  { label: "FAQ", href: "#faq" },
  { label: "Book a Call", href: "#lead" },
  { label: "Privacy Policy", href: "#privacy-policy" },
  { label: "Terms and Conditions", href: "#terms-and-conditions" },
];

export const contactInfo = [
  { label: "+91 99999 99999", icon: PhoneCall },
  { label: "care@devotionaltravel.example", icon: HelpCircle },
  { label: "Pan-India pilgrimage support", icon: CarFront },
  { label: "Hindi, English and regional language help", icon: Languages },
];

export const legalPages = {
  "privacy-policy": {
    eyebrow: "Legal",
    title: "Privacy Policy",
    updated: "May 26, 2026",
    description:
      "This Privacy Policy explains how Devotional Travel collects, uses, protects, and shares information when users explore packages, request callbacks, book journeys, or use Sahayak assistance.",
    sections: [
      {
        title: "Information we collect",
        body: [
          "We may collect contact details such as name, phone number, email address, preferred destination, travel dates, Sahayak preference, and messages submitted through lead forms.",
          "When a booking is made, we may collect travel-related details such as passenger count, hotel preferences, accessibility needs, language preferences, emergency contact information, and trip coordination notes.",
          "We may collect basic device, browser, and usage information to improve website performance, security, app installation flows, and customer support.",
        ],
      },
      {
        title: "How we use information",
        body: [
          "We use submitted information to respond to enquiries, prepare pilgrimage package options, coordinate Sahayak availability, arrange hotels and transport, and provide trip support.",
          "We may use contact details to send booking updates, reminders, itinerary changes, payment confirmations, and service messages related to a requested or booked journey.",
          "We may use aggregated, non-identifying insights to improve packages, customer experience, accessibility support, and website performance.",
        ],
      },
      {
        title: "Sharing and service partners",
        body: [
          "We share only the information necessary with trusted hotels, transport providers, Sahayaks, local coordinators, payment providers, and support teams to deliver the requested service.",
          "We do not sell personal information. We may disclose information if required by law, to protect users, or to prevent fraud and misuse of our services.",
        ],
      },
      {
        title: "Data security and retention",
        body: [
          "We use reasonable administrative, technical, and operational safeguards to protect personal information against unauthorized access, misuse, or disclosure.",
          "We retain information only as long as needed for enquiries, bookings, legal compliance, dispute resolution, accounting, service quality, and customer support.",
        ],
      },
      {
        title: "Your choices",
        body: [
          "You may request correction, deletion, or access to your personal information by contacting us at care@devotionaltravel.example.",
          "You may opt out of promotional communications, but we may still send important service messages for active enquiries or bookings.",
        ],
      },
      {
        title: "Contact",
        body: [
          "For privacy questions, data requests, or concerns, contact Devotional Travel at care@devotionaltravel.example or +91 99999 99999.",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    eyebrow: "Legal",
    title: "Terms and Conditions",
    updated: "May 26, 2026",
    description:
      "These Terms and Conditions describe the rules for using Devotional Travel, requesting packages, booking pilgrimage services, and using Sahayak assistance.",
    sections: [
      {
        title: "Use of services",
        body: [
          "Devotional Travel provides information, lead collection, package planning, booking assistance, and coordination for spiritual and religious travel across India.",
          "By using the website, submitting a form, requesting a call, or booking a package, you agree to provide accurate information and use the service lawfully.",
        ],
      },
      {
        title: "Packages and pricing",
        body: [
          "Package prices shown on the website are indicative starting prices and may vary by date, hotel category, transport type, passenger count, destination conditions, and customization.",
          "Final inclusions, exclusions, cancellation rules, payment schedule, and taxes will be shared before booking confirmation.",
        ],
      },
      {
        title: "Sahayak service",
        body: [
          "A Sahayak is a verified personal guide/helper who assists travelers with navigation, temple visits, check-ins, local coordination, language support, and elderly assistance during the journey.",
          "Sahayak support is intended for travel coordination and general assistance. It does not replace medical, legal, security, or emergency services.",
        ],
      },
      {
        title: "Traveler responsibilities",
        body: [
          "Travelers are responsible for valid identification, health readiness, punctuality, respectful conduct at religious sites, and following local laws, temple rules, safety instructions, and transport schedules.",
          "Senior citizens and travelers with medical conditions should consult a qualified healthcare professional before travel and carry required medicines, prescriptions, and emergency contacts.",
        ],
      },
      {
        title: "Changes, cancellations, and availability",
        body: [
          "Travel services depend on hotel availability, weather, road conditions, temple schedules, government rules, crowd management, and other operational factors.",
          "We may suggest alternate routes, stays, timings, or assistance plans when conditions change. Cancellation and refund terms depend on the confirmed package and supplier policies.",
        ],
      },
      {
        title: "Limitation of liability",
        body: [
          "Devotional Travel is not liable for delays, closures, weather disruptions, government restrictions, third-party supplier failures, personal belongings, health incidents, or circumstances beyond reasonable control.",
          "Our responsibility is limited to reasonable coordination of confirmed services as described in the booking communication.",
        ],
      },
      {
        title: "Contact",
        body: [
          "For service questions, booking concerns, or legal notices, contact Devotional Travel at care@devotionaltravel.example or +91 99999 99999.",
        ],
      },
    ],
  },
};
