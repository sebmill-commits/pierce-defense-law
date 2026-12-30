// Pierce Defense Law - Site Constants
// Sebastian Miller, Trial Attorney

export const SITE_CONFIG = {
  name: "Pierce Defense Law",
  tagline: "Straight talk. Fast action. Trial-tested defense.",
  phone: "(253) 317-2295",
  phoneRaw: "+12533172295",
  email: "sebastian@piercedefense.com",
  address: {
    street: "9009 S 19th St, BLDG F",
    city: "Tacoma",
    state: "WA",
    zip: "98466",
  },
  wsbaNumber: "50261",
  attorneyName: "Sebastian Miller",
  attorneyTitle: "Trial Attorney",
  caseCount: "500+",
  hours: {
    weekday: "8:00 AM - 6:00 PM",
    weekend: "By Appointment",
    dui: "24/7 Emergency Line",
  },
  social: {
    google: "https://g.page/pierce-defense-law",
    facebook: "https://facebook.com/piercedefenselaw",
    linkedin: "https://linkedin.com/in/sebastianmiller",
  },
};

// Brand voice: clear, calm, confident, direct
// Theme: Fighting the State - experience on both sides
export const BRAND = {
  pillars: [
    {
      title: "Public Defender Experience",
      description: "I started as a public defender, trying DUIs to property crimes. I know how to fight for people against the system.",
    },
    {
      title: "Proven Trial Record",
      description: "I have acquittals on several jury trials. Prosecutors know I'm not afraid to take cases all the way.",
    },
    {
      title: "Knows the System",
      description: "I've worked for the State of Washington. I understand how they build cases and where they have weaknesses.",
    },
  ],
  taglines: [
    "Don't face the State alone. Get someone who knows how to fight back.",
    "I've worked on both sides of the system. Now I use that experience to fight for you.",
    "Former public defender with acquittals on several jury trials.",
  ],
};

// Court pricing database - derived from Rivercrest Court Database
export const COURT_PRICING: Record<
  string,
  { base: number; complexity: "low" | "medium" | "high" }
> = {
  // Pierce County Courts
  "Pierce County District Court": { base: 199, complexity: "medium" },
  "Tacoma Municipal Court": { base: 179, complexity: "medium" },
  "Lakewood Municipal Court": { base: 189, complexity: "medium" },
  "Puyallup Municipal Court": { base: 189, complexity: "medium" },
  "Federal Way Municipal Court": { base: 199, complexity: "medium" },
  "University Place Municipal Court": { base: 179, complexity: "low" },
  "Bonney Lake Municipal Court": { base: 179, complexity: "low" },
  "Fife Municipal Court": { base: 179, complexity: "low" },
  "Milton Municipal Court": { base: 179, complexity: "low" },
  "Orting Municipal Court": { base: 179, complexity: "low" },
  "Sumner Municipal Court": { base: 179, complexity: "low" },
  "Steilacoom Municipal Court": { base: 179, complexity: "low" },

  // King County (overflow cases)
  "King County District Court": { base: 199, complexity: "medium" },
  "Seattle Municipal Court": { base: 219, complexity: "high" },
  "Auburn Municipal Court": { base: 189, complexity: "medium" },
  "Kent Municipal Court": { base: 189, complexity: "medium" },
  "Renton Municipal Court": { base: 189, complexity: "medium" },

  // Thurston County
  "Thurston County District Court": { base: 199, complexity: "medium" },
  "Olympia Municipal Court": { base: 189, complexity: "medium" },
  "Lacey Municipal Court": { base: 179, complexity: "low" },

  // Default
  default: { base: 199, complexity: "medium" },
};

// Violation type modifiers
export const VIOLATION_MODIFIERS: Record<string, number> = {
  "Speeding 1-10 over": 0,
  "Speeding 11-15 over": 0,
  "Speeding 16-20 over": 25,
  "Speeding 21+ over": 50,
  "Speeding in school zone": 50,
  "Speeding in construction zone": 50,
  "HOV violation": 0,
  "Red light camera": -25,
  "Cell phone violation": 0,
  "Seatbelt violation": 0,
  "Insurance violation": 50,
  "Negligent driving": 100,
  "CDL violation": 150,
  default: 0,
};

// Calculate price based on court and violation
export function calculatePrice(
  courtName: string,
  violationType?: string
): {
  basePrice: number;
  violationModifier: number;
  totalPrice: number;
  complexity: "low" | "medium" | "high";
} {
  const court = COURT_PRICING[courtName] || COURT_PRICING["default"];
  const violationMod =
    VIOLATION_MODIFIERS[violationType || ""] || VIOLATION_MODIFIERS["default"];

  return {
    basePrice: court.base,
    violationModifier: violationMod,
    totalPrice: court.base + violationMod,
    complexity: court.complexity,
  };
}

// Services offered
export const SERVICES = [
  {
    id: "dui",
    title: "DUI Defense",
    description:
      "DUI charges move fast. I challenge the stop, the tests, and the evidence. Early action matters.",
    icon: "Shield",
    href: "/dui-defense",
    priceRange: "Free Consultation",
  },
  {
    id: "speeding",
    title: "Speeding Tickets",
    description:
      "Points add up. Insurance goes up. I fight to keep tickets off your record.",
    icon: "Gauge",
    href: "/traffic-tickets",
    priceRange: "$149 - $249",
  },
  {
    id: "infractions",
    title: "Traffic Infractions",
    description:
      "Red light cameras. Stop signs. HOV violations. Even small tickets deserve a real defense.",
    icon: "FileWarning",
    href: "/traffic-tickets",
    priceRange: "$149 - $199",
  },
  {
    id: "reckless",
    title: "Reckless Driving",
    description:
      "Criminal charges require aggressive defense. I work to reduce or dismiss.",
    icon: "AlertTriangle",
    href: "/traffic-tickets",
    priceRange: "Free Consultation",
  },
];

// Money-back guarantee (Sebastian, 2026-12-29): dismissal, or a full refund
// of the attorney fee. The agreement (docs/representation-agreement-source.html
// section 3A) carries the binding terms - keep this copy in step with it.
export const GUARANTEE = {
  headline: "Dismissed, or your money back",
  short:
    "If your ticket is not dismissed, I refund the full fee you paid.",
  terms: [
    "Applies to civil traffic infractions you hire the firm for through this website.",
    "If the court does not dismiss the infraction, the firm refunds the full attorney fee you paid.",
    "Court fines and penalties are set by the court and stay your responsibility.",
    "Criminal charges, including DUI, are not covered.",
    "Full terms are in the representation agreement you receive at signup.",
  ],
  agreementHref: "/documents/representation-agreement.pdf",
};

// Court landing pages at /traffic-tickets/<slug>. `court` must be a key of
// COURT_PRICING so the fee shown matches what the intake form charges.
export const COURT_PAGES: {
  slug: string;
  court: string;
  place: string;
}[] = [
  {
    slug: "tacoma-municipal-court",
    court: "Tacoma Municipal Court",
    place: "Tacoma",
  },
  {
    slug: "pierce-county-district-court",
    court: "Pierce County District Court",
    place: "Pierce County",
  },
  {
    slug: "lakewood-municipal-court",
    court: "Lakewood Municipal Court",
    place: "Lakewood",
  },
  {
    slug: "puyallup-municipal-court",
    court: "Puyallup Municipal Court",
    place: "Puyallup",
  },
  {
    slug: "federal-way-municipal-court",
    court: "Federal Way Municipal Court",
    place: "Federal Way",
  },
];
