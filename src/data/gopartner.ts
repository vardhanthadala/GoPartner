export type ServiceCategory =
  | "All"
  | "Social & Chill"
  | "Outings & Events"
  | "Care & Errands"
  | "Work & Brainstorm";

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  moodLabel: string;
  priceInr: number;
  comparePriceInr: number;
  durationLabel: string;
  durationHours: number;
  category: Exclude<ServiceCategory, "All">;
  imageUrl: string;
  accentBg: string;
  publicVenueRequired: boolean;
  popular?: boolean;
}

export type PartnerGender = "Girlfriend" | "Boyfriend";

export interface PartnerProfile {
  id: string;
  name: string;
  age: number;
  roleLabel: PartnerGender;
  city: string;
  area: string;
  rating: number;
  bookingsCount: number;
  vibeTags: string[];
  languages: string[];
  bio: string;
  promptQuestion: string;
  promptAnswer: string;
  imageUrl: string;
  avatarBg: string;
  initials: string;
  kycVerified: boolean;
  responseTime: string;
  serviceIds: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  handle: string;
  city: string;
  serviceUsed: string;
  quote: string;
  imageUrl: string;
  badgeColor: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CONSENT_POLICY_VERSION = "GP-CONSENT-v1.2-2026";

export const CLIENT_CONSENT_CLAUSES = [
  {
    id: "age_18_plus",
    label:
      "I confirm I am 18+ years old and entering this platonic booking voluntarily with valid ID.",
  },
  {
    id: "strictly_platonic",
    label:
      "I agree this meetup is 100% platonic companionship only — zero sexual, romantic-coercive, or illegal expectations.",
  },
  {
    id: "public_venue_only",
    label:
      "I will meet only at a verified public venue (cafe, mall, cinema, event, hospital, or transit hub) and respect personal boundaries.",
  },
  {
    id: "intermediary_indemnity",
    label:
      "I understand GoPartner is a technology marketplace intermediary (IT Act Sec. 79), not an employer, and I accept personal responsibility for my conduct and safety.",
  },
] as const;

export const PARTNER_CONSENT_CLAUSES = [
  {
    id: "partner_age_kyc",
    label:
      "I confirm I am 18+ years old and all government ID / KYC information submitted is authentic and mine.",
  },
  {
    id: "independent_contractor",
    label:
      "I join as an independent platonic companion on the GoPartner marketplace, not an employee or agent of GoPartner.",
  },
  {
    id: "platonic_code_of_conduct",
    label:
      "I commit to strictly platonic, respectful, sober, and safe conduct. I will never solicit or accept off-platform or non-platonic services.",
  },
  {
    id: "right_to_exit_sos",
    label:
      "I acknowledge my right to decline any booking or leave any meetup immediately via SOS if a boundary is crossed, and consent to OTP + timestamp logging.",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "movie-partner",
    title: "Movie Partner",
    tagline:
      "No solo Friday theater runs. Share popcorn, post-credit theories & zero spoilers.",
    moodLabel: "Cinema & Chill",
    priceInr: 1499,
    comparePriceInr: 4500,
    durationLabel: "3.5 hrs",
    durationHours: 3.5,
    category: "Outings & Events",
    imageUrl: "/images/srv-movie.jpg",
    accentBg: "bg-[#FFF2A6]",
    publicVenueRequired: true,
    popular: true,
  },
  {
    id: "coffee-partner",
    title: "Coffee Partner",
    tagline:
      "Iced matcha, pour-over banter, or quiet co-reading without dating-app small talk.",
    moodLabel: "Third-Wave Energy",
    priceInr: 549,
    comparePriceInr: 1500,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Social & Chill",
    imageUrl: "/images/srv-coffee.jpg",
    accentBg: "bg-[#C4F567]",
    publicVenueRequired: true,
    popular: true,
  },
  {
    id: "concert-partner",
    title: "Concert Partner",
    tagline:
      "Scream every lyric at golden hour with someone who actually matches the hype.",
    moodLabel: "Live Music",
    priceInr: 899,
    comparePriceInr: 2000,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Outings & Events",
    imageUrl: "/images/srv-concert.jpg",
    accentBg: "bg-[#FFE0D6]",
    publicVenueRequired: true,
    popular: true,
  },
  {
    id: "gaming-partner",
    title: "Gaming Partner (Physical)",
    tagline:
      "Bowling lanes, arcade high scores, snooker, pickleball, or competitive board games.",
    moodLabel: "Arcade & Turf",
    priceInr: 649,
    comparePriceInr: 1800,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Social & Chill",
    imageUrl: "/images/srv-gaming.jpg",
    accentBg: "bg-[#E6DFFF]",
    publicVenueRequired: true,
    popular: true,
  },
  {
    id: "hanging-out",
    title: "Hanging Out",
    tagline:
      "Evening park walks, bookstore browsing, or venting about life over street chai.",
    moodLabel: "Low-Key Hang",
    priceInr: 599,
    comparePriceInr: 1500,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Social & Chill",
    imageUrl: "/images/srv-hanging.jpg",
    accentBg: "bg-[#C4F567]",
    publicVenueRequired: true,
  },
  {
    id: "clubbing",
    title: "Clubbing",
    tagline:
      "Safe nightlife plus-one, dance-floor backup & curated group exit check-ins.",
    moodLabel: "After-Hours",
    priceInr: 1799,
    comparePriceInr: 4500,
    durationLabel: "3 hrs",
    durationHours: 3,
    category: "Outings & Events",
    imageUrl: "/images/srv-clubbing.jpg",
    accentBg: "bg-[#E6DFFF]",
    publicVenueRequired: true,
  },
  {
    id: "in-person-meeting",
    title: "In-Person Meeting",
    tagline:
      "Face-to-face catchup, real eye-contact conversation & zero awkward silences.",
    moodLabel: "Real Talk",
    priceInr: 699,
    comparePriceInr: 2000,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Social & Chill",
    imageUrl: "/images/srv-meeting.jpg",
    accentBg: "bg-[#E6DFFF]",
    publicVenueRequired: true,
  },
  {
    id: "cafe-food-partner",
    title: "Cafe & Food Partner",
    tagline:
      "Try that viral food street or new ramen bar without eating at a table for one.",
    moodLabel: "Food Crawl",
    priceInr: 699,
    comparePriceInr: 2000,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Social & Chill",
    imageUrl: "/images/srv-food.jpg",
    accentBg: "bg-[#FFE0D6]",
    publicVenueRequired: true,
  },
  {
    id: "shopping-buddy",
    title: "Shopping Buddy",
    tagline:
      "Unfiltered fit checks, thrift hunts, mall runs & zero-rush grocery hauls.",
    moodLabel: "Fit Check",
    priceInr: 699,
    comparePriceInr: 2000,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Care & Errands",
    imageUrl: "/images/srv-shopping.jpg",
    accentBg: "bg-[#FFF2A6]",
    publicVenueRequired: true,
  },
  {
    id: "event-partner",
    title: "Event Partner",
    tagline:
      "Effortless plus-one for college fests, weddings, pop-ups & gallery openings.",
    moodLabel: "Plus-One",
    priceInr: 799,
    comparePriceInr: 2000,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Outings & Events",
    imageUrl: "/images/srv-event.jpg",
    accentBg: "bg-[#FFE0D6]",
    publicVenueRequired: true,
  },
  {
    id: "city-tour-partner",
    title: "City Tour Partner",
    tagline:
      "Just moved cities? Discover hidden lanes, indie spots & neighborhood stories.",
    moodLabel: "Local Lens",
    priceInr: 799,
    comparePriceInr: 2000,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Outings & Events",
    imageUrl: "/images/srv-citytour.jpg",
    accentBg: "bg-[#C4F567]",
    publicVenueRequired: true,
  },
  {
    id: "travel-partner",
    title: "Travel Partner",
    tagline:
      "Day trips, sunrise viewpoints, train journeys & shared curated playlists.",
    moodLabel: "Day Escape",
    priceInr: 799,
    comparePriceInr: 2500,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Outings & Events",
    imageUrl: "/images/srv-travel.jpg",
    accentBg: "bg-[#D6F4EB]",
    publicVenueRequired: true,
  },
  {
    id: "professional-networking",
    title: "Professional Networking Partner",
    tagline:
      "Startup pitch dry-runs, founder brainstorms, or conference mixer wingman.",
    moodLabel: "Build & Brainstorm",
    priceInr: 699,
    comparePriceInr: 1500,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Work & Brainstorm",
    imageUrl: "/images/srv-networking.jpg",
    accentBg: "bg-[#D6F4EB]",
    publicVenueRequired: true,
  },
  {
    id: "medical-support",
    title: "Medical Support",
    tagline:
      "Calm hospital queue company, diagnostic checkup backup & paperwork support.",
    moodLabel: "Care Backup",
    priceInr: 699,
    comparePriceInr: 2000,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Care & Errands",
    imageUrl: "/images/srv-medical.jpg",
    accentBg: "bg-[#D6F4EB]",
    publicVenueRequired: true,
  },
  {
    id: "elder-care",
    title: "Elder Care",
    tagline:
      "Patient, respectful companionship, walks & daily assistance for elders.",
    moodLabel: "Trusted Care",
    priceInr: 499,
    comparePriceInr: 1000,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Care & Errands",
    imageUrl: "/images/srv-elder.jpg",
    accentBg: "bg-[#D6F4EB]",
    publicVenueRequired: false,
  },
  {
    id: "domestic-help",
    title: "Domestic Help",
    tagline:
      "Light room reset, wardrobe declutter & productive body-doubling sprints.",
    moodLabel: "Space Reset",
    priceInr: 599,
    comparePriceInr: 2000,
    durationLabel: "1 hr",
    durationHours: 1,
    category: "Care & Errands",
    imageUrl: "/images/srv-domestic.jpg",
    accentBg: "bg-[#F2EEE5]",
    publicVenueRequired: false,
  },
];

export const PARTNERS: PartnerProfile[] = [
  {
    id: "ananya-blr",
    name: "Ananya Verma",
    age: 23,
    roleLabel: "Girlfriend",
    city: "Bengaluru",
    area: "Indiranagar",
    rating: 4.9,
    bookingsCount: 42,
    vibeTags: ["A24 Cinema", "Iced Matcha", "Fit Checks"],
    languages: ["English", "Hindi"],
    bio: "Product designer who loves indie films, third-wave coffee & honest shopping opinions. Always down for chill convos.",
    promptQuestion: "Ideal 1-hour hang?",
    promptAnswer: "Oat flat white on 100ft Rd + rating questionable street art.",
    imageUrl: "/images/partner-ananya.jpg",
    avatarBg: "bg-[#E6DFFF]",
    initials: "AV",
    kycVerified: true,
    responseTime: "~8 mins",
    serviceIds: [
      "movie-partner",
      "coffee-partner",
      "shopping-buddy",
      "hanging-out",
      "cafe-food-partner",
      "event-partner",
    ],
  },
  {
    id: "kabir-bom",
    name: "Kabir Malhotra",
    age: 24,
    roleLabel: "Boyfriend",
    city: "Mumbai",
    area: "Bandra West",
    rating: 4.9,
    bookingsCount: 38,
    vibeTags: ["Live Gigs", "Bowling", "Pitch Prep"],
    languages: ["English", "Hindi", "Punjabi"],
    bio: "Music junkie & weekend runner. Great at concert hype energy, arcade nights, or helping you rehearse a founder pitch.",
    promptQuestion: "Green flag on a hang?",
    promptAnswer: "Showing up on time and knowing the best late-night momo spot.",
    imageUrl: "/images/partner-kabir.jpg",
    avatarBg: "bg-[#C4F567]",
    initials: "KM",
    kycVerified: true,
    responseTime: "~5 mins",
    serviceIds: [
      "concert-partner",
      "gaming-partner",
      "clubbing",
      "professional-networking",
      "coffee-partner",
      "city-tour-partner",
    ],
  },
  {
    id: "meera-del",
    name: "Meera Nair",
    age: 25,
    roleLabel: "Girlfriend",
    city: "Delhi NCR",
    area: "Hauz Khas",
    rating: 5.0,
    bookingsCount: 51,
    vibeTags: ["Bookstores", "Food Trails", "Care Backup"],
    languages: ["English", "Hindi", "Malayalam"],
    bio: "Calm, punctual & zero-judgment. From quiet bookstore hangs to hospital checkup support, I've got your back.",
    promptQuestion: "Go-to weekend vibe?",
    promptAnswer: "Indie bookstore browse followed by hot momos in HKV.",
    imageUrl: "/images/partner-meera.jpg",
    avatarBg: "bg-[#FFF2A6]",
    initials: "MN",
    kycVerified: true,
    responseTime: "~6 mins",
    serviceIds: [
      "city-tour-partner",
      "cafe-food-partner",
      "medical-support",
      "elder-care",
      "in-person-meeting",
      "travel-partner",
    ],
  },
  {
    id: "rohan-hyd",
    name: "Rohan Deshmukh",
    age: 26,
    roleLabel: "Boyfriend",
    city: "Hyderabad",
    area: "Jubilee Hills",
    rating: 4.8,
    bookingsCount: 29,
    vibeTags: ["Arcade & Pool", "IMAX Runs", "Errands"],
    languages: ["English", "Hindi", "Telugu"],
    bio: "Chill listener, competitive bowler. Big on retro arcades, biryani crawls, and making solo events feel effortless.",
    promptQuestion: "Unbeatable at?",
    promptAnswer: "Air hockey and picking the least-awkward movie seats.",
    imageUrl: "/images/partner-rohan.jpg",
    avatarBg: "bg-[#D6F4EB]",
    initials: "RD",
    kycVerified: true,
    responseTime: "~10 mins",
    serviceIds: [
      "movie-partner",
      "gaming-partner",
      "hanging-out",
      "cafe-food-partner",
      "domestic-help",
      "shopping-buddy",
    ],
  },
  {
    id: "tara-pun",
    name: "Tara Kapoor",
    age: 22,
    roleLabel: "Girlfriend",
    city: "Pune",
    area: "Koregaon Park",
    rating: 4.9,
    bookingsCount: 33,
    vibeTags: ["Flea Markets", "Fests", "Clubbing"],
    languages: ["English", "Hindi", "Marathi"],
    bio: "Literature grad & festival regular. Bring me as your plus-one to concerts, flea markets, or quiet Sunday book cafes.",
    promptQuestion: "Best plus-one moment?",
    promptAnswer: "Hyping up someone's first indie gallery showcase in KP.",
    imageUrl: "/images/partner-tara.jpg",
    avatarBg: "bg-[#FFE0D6]",
    initials: "TK",
    kycVerified: true,
    responseTime: "~7 mins",
    serviceIds: [
      "clubbing",
      "concert-partner",
      "event-partner",
      "coffee-partner",
      "hanging-out",
      "shopping-buddy",
    ],
  },
  {
    id: "aryan-blr",
    name: "Aryan Iyer",
    age: 25,
    roleLabel: "Boyfriend",
    city: "Bengaluru",
    area: "Koramangala",
    rating: 4.9,
    bookingsCount: 44,
    vibeTags: ["Pitch Decks", "Road Trips", "Coffee"],
    languages: ["English", "Hindi", "Tamil"],
    bio: "Freelance product strategist. Happy to brainstorm your side project, explore Nandi Hills, or accompany family errands.",
    promptQuestion: "What makes a good hang?",
    promptAnswer: "Great espresso, sharp banter, and zero phone-scrolling.",
    imageUrl: "/images/partner-aryan.jpg",
    avatarBg: "bg-[#E6DFFF]",
    initials: "AI",
    kycVerified: true,
    responseTime: "~6 mins",
    serviceIds: [
      "professional-networking",
      "travel-partner",
      "medical-support",
      "elder-care",
      "in-person-meeting",
      "city-tour-partner",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Siddharth R.",
    handle: "@sid_builds",
    city: "Bengaluru",
    serviceUsed: "Movie Partner · ₹1,499",
    quote:
      "Moved to BLR two weeks ago and didn't want to sit through a 3-hour IMAX run alone. Booked Ananya, met at Orion Mall, did the OTP check-in, and debated the ending over chai.",
    imageUrl: "/images/story-1.jpg",
    badgeColor: "bg-[#FFF2A6]",
  },
  {
    id: "t2",
    name: "Niharika S.",
    handle: "@niharika.png",
    city: "Mumbai",
    serviceUsed: "Concert Partner · ₹899",
    quote:
      "My group flaked an hour before the Bandra gig. Booked Kabir in 5 mins—dual digital consent + public meetup rule made me feel genuinely safe, and we sang every track.",
    imageUrl: "/images/story-2.jpg",
    badgeColor: "bg-[#C4F567]",
  },
  {
    id: "t3",
    name: "Devansh K.",
    handle: "@dev_k",
    city: "Delhi NCR",
    serviceUsed: "Coffee Partner · ₹549",
    quote:
      "Half the price of legacy platforms and zero creepy energy. Just real human company at a sunlit cafe while I practiced my startup demo.",
    imageUrl: "/images/story-3.jpg",
    badgeColor: "bg-[#E6DFFF]",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "f1",
    question: "Is GoPartner strictly platonic? Are there any hidden expectations?",
    answer:
      "100% strictly platonic. GoPartner exists for real-life social companionship—movies, coffee, concerts, gaming, errands, and networking. Any sexual solicitation, harassment, or off-platform coercion triggers an immediate permanent ban and law-enforcement cooperation.",
  },
  {
    id: "f2",
    question: "How does digital consent protect both the booked partner and me?",
    answer:
      "Before any booking activates, both client and partner pass 18+ KYC checks and sign a versioned Clickwrap Consent & Assumption of Risk agreement via OTP. We log timestamp, IP, accepted clauses, and enforce public-venue meetups plus Start/End OTP check-ins.",
  },
  {
    id: "f3",
    question: "Why are GoPartner prices 50–70% lower than similar sites?",
    answer:
      "Legacy platforms charge ₹2,000–₹4,500+ for basic hangs. We standardized student- and young-professional-friendly pricing starting at ₹499/hr with transparent escrow and zero inflated markups.",
  },
  {
    id: "f4",
    question: "Can guys book girlfriends and girls book boyfriends?",
    answer:
      "Yes. Use the preference selector to browse Girlfriend Partners, Boyfriend Partners, or Any Verified Partner. Both sides review the exact service, duration, and public venue before confirming mutual consent.",
  },
  {
    id: "f5",
    question: "What happens if someone feels uncomfortable mid-session?",
    answer:
      "Either person can end the hang immediately and hit the SOS / Incident Report desk. Our team freezes escrow payouts if needed and prioritizes physical safety above everything else.",
  },
  {
    id: "f6",
    question: "How do I become a verified partner and get paid?",
    answer:
      "Tap 'Become a Partner', choose the services you enjoy, complete 18+ Gov ID + selfie KYC, sign the Partner Code of Conduct, and link your UPI. Payouts release right after End OTP checkout.",
  },
];
