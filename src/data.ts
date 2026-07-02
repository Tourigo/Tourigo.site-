import { TourPackage, VisaService, BlogArticle, HotelProperty } from "./types";

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "tour-1",
    title: "Bali Private Villa & Culture Getaway",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    price: "PKR 285,000",
    duration: "7 Days / 6 Nights",
    location: "Ubud & Seminyak, Bali",
    description: "Experience the absolute best of Bali with private pool villa stays, customized temple tours, and a private tour guide.",
    rating: 4.9,
    highlights: ["Private Pool Villa", "Personal Chauffeured Car", "Traditional Spa Treatment", "Uluwatu Temple Sunset Tour"]
  },
  {
    id: "tour-2",
    title: "Scenic Swiss Alps & Lakes Express",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    price: "PKR 640,000",
    duration: "9 Days / 8 Nights",
    location: "Zermatt, Interlaken & Zurich",
    description: "Traverse the majestic snowcapped peaks of Switzerland on the glacier express with luxury boutique hotels.",
    rating: 5.0,
    highlights: ["Glacier Express Premium Tickets", "5-Star Boutique Chalet stays", "Jungfraujoch Mountain Excursion", "Private Zurich City Tour"]
  },
  {
    id: "tour-3",
    title: "Majestic Ottoman & Cappadocia Explorer",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80",
    price: "PKR 345,000",
    duration: "8 Days / 7 Nights",
    location: "Istanbul & Cappadocia",
    description: "Unravel ancient Ottoman secrets and witness Cappadocia's magical fairy chimneys from a private hot air balloon.",
    rating: 4.8,
    highlights: ["Bosphorus Luxury Dinner Cruise", "Cave Suite Hotel in Cappadocia", "Sunrise Hot Air Balloon Flight", "Guided Hagia Sophia Tour"]
  }
];

export const VISA_SERVICES: VisaService[] = [
  {
    country: "Schengen Europe",
    price: "PKR 45,000",
    processingTime: "15-20 Days",
    requirements: [
      "Original passport with 6 months validity",
      "Bank statement of last 6 months (maintained balance)",
      "NTN & tax return documents (last 2 years)",
      "Travel insurance of EUR 30,000",
      "Employment letter or chamber membership certificate"
    ],
    description: "Hassle-free Schengen visa processing for France, Germany, Italy, Switzerland, and Spain with full file preparation and slot booking.",
    image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=800&q=80",
    popular: true
  },
  {
    country: "United Kingdom",
    price: "PKR 55,000",
    processingTime: "21-28 Days",
    requirements: [
      "Valid passport & computerized CNIC",
      "Last 6 months verified bank statements",
      "Salary slips & employment contract (if applicable)",
      "Detailed travel itinerary and hotel booking"
    ],
    description: "Expert consultancy for UK tourist and business visitor visas, customized document checklist, and comprehensive file auditing.",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80"
  },
  {
    country: "United States (B1/B2)",
    price: "PKR 75,000",
    processingTime: "Varies (Slot dependent)",
    requirements: [
      "Online DS-160 application confirmation",
      "Premium interview coaching and mock prep",
      "Strong financial ties and tax returns",
      "Passport with previous travel history"
    ],
    description: "Premium visa assistance for USA, specialized interview preparation sessions, online profile generation, and swift fee submission.",
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80"
  },
  {
    country: "United Arab Emirates",
    price: "PKR 38,000",
    processingTime: "3-5 Days",
    requirements: [
      "Clear passport scanned copy",
      "CNIC scanned copy (front & back)",
      "White background digital photograph"
    ],
    description: "Fast-tracked UAE tourist visas (30 or 60 days) with guaranteed 99% approval rating and minimal documentation.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80"
  }
];

export const HOTEL_PROPERTIES: HotelProperty[] = [
  {
    name: "Fairmont Makkah Clock Royal Tower",
    location: "Makkah, Saudi Arabia",
    rating: 4.9,
    price: "PKR 75,000 / night",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    description: "Located closest to the Masjid Al Haram, offering spectacular views of the Kaaba and unmatched luxury stays.",
    amenities: ["Kaaba View Rooms", "Direct Lift access to Haram", "24/7 Butler Service", "Fine Dining Restaurants"]
  },
  {
    name: "The Oberoi Madinah",
    location: "Madinah, Saudi Arabia",
    rating: 5.0,
    price: "PKR 68,000 / night",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
    description: "Renowned for its unparalleled level of hospitality and exceptionally close proximity to the Prophet's Mosque.",
    amenities: ["Al-Masjid an-Nabawi Access", "Elite VIP Lounge", "Sartorial Concierge", "Wellness Spa Center"]
  },
  {
    name: "Burj Al Arab Jumeirah",
    location: "Dubai, UAE",
    rating: 4.9,
    price: "PKR 350,000 / night",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    description: "The world's only 7-star hotel offering magnificent duplex suites, personal hosts, and world-class culinary art.",
    amenities: ["Duplex Sea-View Suites", "Private Beach Access", "Rolls-Royce Chauffeur", "Underwater Restaurant"]
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "blog-1",
    title: "The Ultimate Guide to a Seamless Luxury Umrah Journey",
    excerpt: "Preparing for Umrah requires careful spiritual and physical alignment. Here is our exclusive guide to luxury stays, transport, and expert rituals guidance.",
    date: "June 24, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    category: "Umrah"
  },
  {
    id: "blog-2",
    title: "Schengen Visa Made Easy: Expert Document Checklist",
    excerpt: "Unlocking 27 European countries with a single visa. Learn how our premium visa advisory constructs a bulletproof dossier for a flawless approval rate.",
    date: "May 18, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
    category: "Visa Advisory"
  }
];
