// Static building content (mirrors the backend seed). Rates are display copy
// here; the backend quote is the source of truth for money, and every booking
// is created by the housing team from an application (instant booking left
// the site on 2026-09-08).
//
// Portfolio since 2026-09-08 (CEO request):
//   Mansfield (NYC)  - short-term building, ONE room type (Shared Suite),
//                      priced per night under a month and per month from 30
//                      nights, with lower monthly rates from 3 and 5 months.
//   Seton (NYC)      - multi-month only, 4 months (120 nights) or longer,
//                      weekly rates unchanged.
//   Capitol (Austin) - new, multi-month, 3 months (90 nights) or longer,
//                      weekly all-inclusive rates, Texas + City of Austin
//                      hotel tax (17%) instead of the NYC bands. Three room
//                      types since 2026-09-10: Sunroom $180, Deluxe $210,
//                      Loft $240 (the 09-08 $650/$900 figures were wrong).
//                      2026-11-27: Loft corrected to $795 (organizer).
//   Stratford        - retired.
//   The 46 (NYC)     - added 2026-10-29: 80 private-bath rooms at 129 W 46th
//                      St, run by a sister operation with its own backend.
//                      Room types here; the real rooms (number, floor, rate,
//                      status, photos) come live from its explorer feed
//                      (lib/the46.ts). Stays from 4 weeks.

export type BuildingSlug = "mansfield" | "seton" | "the-46" | "capitol" | "stayhw";
export type City = "New York" | "Austin" | "Los Angeles";
export type TaxProfile = "nyc" | "austin" | "stayhw";

// Mirrors buildings.public_min_nights in the backend; keep in sync.
export const PUBLIC_MIN_NIGHTS: Record<BuildingSlug, number> = {
  mansfield: 7,
  seton: 120,
  "the-46": 28,
  capitol: 90,
  stayhw: 1, // The live unit calendar supplies the actual arrival-date rules.
};

// The Mansfield schedule, mirrors MONTHLY_PRICING in the backend's pricing.ts.
export const MANSFIELD_PRICING = {
  nightlyCents: 15000,
  tiers: [
    { minNights: 30, monthlyCents: 360000, label: "1 to 2 months" },
    { minNights: 90, monthlyCents: 320000, label: "3 to 4 months" },
    { minNights: 150, monthlyCents: 280000, label: "5 months or longer" },
  ],
} as const;

export interface BuildingContent {
  slug: BuildingSlug;
  name: string;
  city: City;
  address: string;
  neighborhood: string;
  taxProfile: TaxProfile;
  // "from $150" + "per night" / "from $525" + "per week"
  fromAmountCents: number;
  fromUnit: "night" | "week";
  rateLabel?: string; // Dynamic properties must not advertise a fixed rate.
  tagline: string;
  style: string;
  bathroom: string;
  roomsLabel: string;
  roomTypeShort: string;
  bathroomShort: string;
  minStay: string;
  minStayShort: string;
  commute: string;
  commuteShort: string;
  description: string;
  included: string[];
  photos: { src: string; alt: string; pos?: string }[];
  cover: string;
  coverAlt: string;
}

export const BUILDINGS: Record<BuildingSlug, BuildingContent> = {
  stayhw: {
    slug: "stayhw",
    name: "StayHW",
    city: "Los Angeles",
    address: "1751 N Las Palmas Avenue",
    neighborhood: "Hollywood",
    taxProfile: "stayhw",
    fromAmountCents: 0,
    fromUnit: "night",
    rateLabel: "Rates by date",
    tagline: "Furnished condos in the heart of Hollywood",
    style: "Entire condos, including combined units for larger groups",
    bathroom: "Private bathrooms; layout varies by unit",
    roomsLabel: "Hollywood condos",
    roomTypeShort: "Entire condo",
    bathroomShort: "Private bathrooms",
    minStay: "Choose a unit and dates to see its stay requirements",
    minStayShort: "Varies by unit",
    commute: "Stay in Hollywood, close to the Walk of Fame, TCL Chinese Theatre and Hollywood Bowl. Program arrangements are confirmed separately by the housing team.",
    commuteShort: "Hollywood, Los Angeles",
    description: "StayHW offers furnished condos in central Hollywood with private living space, equipped kitchens, high-speed Wi-Fi and parking. Choose an individual condo or a combined listing for a larger group. Nightly prices and calendar information are supplied by StayHW; the housing team confirms the unit and final price before payment.",
    included: ["Entire furnished condo", "Equipped kitchen", "High-speed Wi-Fi", "Linens and towels", "Parking included; check the selected unit"],
    photos: [],
    cover: "https://stayhw.com/wp-content/uploads/2026/05/bb10d9d2-9f1f-4daa-8b47-9a76afb53bbc-1170x800.jpeg",
    coverAlt: "StayHW furnished condo in Hollywood",
  },
  mansfield: {
    slug: "mansfield",
    name: "Mansfield",
    city: "New York",
    address: "12 West 44th Street",
    neighborhood: "Midtown Manhattan",
    taxProfile: "nyc",
    fromAmountCents: 15000,
    fromUnit: "night",
    tagline: "Short-term lodging, heart of Midtown",
    style: "Private room, shared bathroom with one neighbour",
    bathroom: "Bathroom shared with one adjacent room",
    roomsLabel: "Short-term lodging",
    roomTypeShort: "Private room",
    bathroomShort: "Shared with one room",
    minStay: "From one week; nightly under a month, monthly from 30 nights",
    minStayShort: "One week",
    commute: "Programming takes place at both Seton and Mansfield, so many sessions happen right in the building. Seton is under a mile away, about a 15-minute walk.",
    commuteShort: "On site",
    description:
      "The Mansfield is the short-term building: a historic boutique hotel on West 44th Street with private rooms for stays from one week upwards. Every room has a queen bed, study desk and nightstand, and locks like any hotel room; the bathroom is shared with the one room next door. Under a month you pay per night; from 30 nights you pay per month, and the monthly rate drops from three and again from five months. Programming takes place at both Seton and Mansfield, and Times Square and Grand Central are a five-minute walk.",
    included: [
      "Private room, queen bed, study desk",
      "Bathroom shared with one adjacent room",
      "All utilities",
      "Furniture and furnishings",
      "High-speed Wi-Fi",
      "Fitness center, lounge and shared kitchen",
    ],
    photos: [
      { src: "/images/mansfield/1.webp", alt: "Mansfield guest room with queen bed, desk and floor lamp" },
      { src: "/images/mansfield/2.webp", alt: "Mansfield room with bay windows, mini-fridge and microwave" },
      { src: "/images/mansfield/3.webp", alt: "Mansfield guest room with wall-mounted TV and bathroom" },
      { src: "/images/mansfield/4.webp", alt: "Mansfield wood-paneled lounge with fireplace and TV" },
      { src: "/images/mansfield/5.webp", alt: "Mansfield shared kitchen and dining area" },
      { src: "/images/mansfield/6.webp", alt: "Mansfield lobby with ornate ceiling and front desk" },
      { src: "/images/mansfield/7.webp", alt: "The Mansfield facade on West 44th Street" },
    ],
    cover: "/images/mansfield/7.webp",
    coverAlt: "The Mansfield facade on West 44th Street",
  },
  seton: {
    slug: "seton",
    name: "Seton",
    city: "New York",
    address: "144 East 40th Street",
    neighborhood: "Murray Hill, Manhattan",
    taxProfile: "nyc",
    fromAmountCents: 52500,
    fromUnit: "week",
    tagline: "Hotel-style room, program on site",
    style: "Hotel-style room (studio layout)",
    bathroom: "Private en-suite bathroom, inside the room",
    roomsLabel: "Hotel-style rooms",
    roomTypeShort: "Hotel-style studio",
    bathroomShort: "En-suite bathroom",
    minStay: "Multi-month stays only (4 months or longer)",
    minStayShort: "Four months",
    commute: "Programming takes place at both Seton and Mansfield. Sessions at Seton happen in your building; Mansfield is about a 15-minute walk.",
    commuteShort: "On site",
    description:
      "Each guest has a private, hotel-style room, similar to a small studio apartment, with a private en-suite bathroom inside the room. The residency's activities and presentations take place at Seton and Mansfield. Seton is multi-month lodging: stays start at four months. For a shorter stay, ask about the Mansfield.",
    included: [
      "Hotel-style room (studio layout)",
      "Private en-suite bathroom inside the room",
      "All utilities",
      "Furniture and furnishings",
      "High-speed Wi-Fi",
      "On-site program venue",
    ],
    photos: [
      { src: "/images/seton/2.webp", alt: "Seton guest room with iron bed and diamond-pattern wall" },
      { src: "/images/seton/4.webp", alt: "Seton guest room with queen bed and private en-suite bathroom" },
      { src: "/images/seton/3.webp", alt: "Seton lounge with teal armchairs and chandelier" },
      { src: "/images/seton/5.webp", alt: "Seton lobby with marble wall and pendant lights" },
      { src: "/images/seton/6.webp", alt: "Seton courtyard with brick walls and shade sails" },
      { src: "/images/seton/1.webp", alt: "Seton Hotel entrance on East 40th Street" },
      { src: "/images/seton/7.webp", alt: "Seton building exterior at dusk, lit blue" },
    ],
    cover: "/images/seton/1.webp",
    coverAlt: "Seton Hotel entrance on East 40th Street",
  },
  "the-46": {
    slug: "the-46",
    name: "The 46",
    city: "New York",
    address: "129 West 46th Street",
    neighborhood: "Midtown Manhattan",
    taxProfile: "nyc",
    fromAmountCents: 74500,
    fromUnit: "week",
    tagline: "80 private-bath rooms, one block from Times Square",
    style: "Private furnished room, queen or king bed",
    bathroom: "Private ensuite bathroom in every room",
    roomsLabel: "Private-bath rooms",
    roomTypeShort: "Private room",
    bathroomShort: "Ensuite, every room",
    minStay: "Stays of 4 weeks or longer",
    minStayShort: "Four weeks",
    commute: "The 46 is in the Theater District, one block from Times Square. Mansfield, where part of the programming takes place, is about an 8-minute walk; Seton is about 20 minutes on foot.",
    commuteShort: "8 min to Mansfield",
    description:
      "The 46 is a 1902 Theater District building one block from Times Square, refit as a furnished residence: 80 rooms over nine floors, every one with its own ensuite bathroom. You pick the exact room. Five room types run from the compact Cozy Queen to the Grand King with a full sitting area, and every room has its own weekly rate: the room type sets the base, higher floors cost a little more. The building has a resident lounge with a coffee bar, a work and study room, a fitness room, an elevator and a luggage room. Stays start at four weeks.",
    included: [
      "Private room, queen or king bed, desk",
      "Private ensuite bathroom with shower",
      "All utilities and high-speed Wi-Fi",
      "Furniture, linens and towels",
      "On-site maintenance and cleaning team",
      "Resident lounge, study room and fitness room",
    ],
    photos: [
      { src: "/images/the-46/1.webp", alt: "The 46 entrance at 129 West 46th Street" },
      { src: "/images/the-46/2.webp", alt: "Room at The 46 with bed, desk and kitchenette area (virtually staged)" },
      { src: "/images/the-46/3.webp", alt: "The 46 resident lounge with long tables and banquettes" },
      { src: "/images/the-46/4.webp", alt: "The 46 resident lounge with high tables and a coffee bar" },
      { src: "/images/the-46/5.webp", alt: "The 46 lounge seating with white chairs and banquettes" },
      { src: "/images/the-46/6.webp", alt: "The 46 lobby and front desk" },
      { src: "/images/the-46/7.webp", alt: "The 46 facade on West 46th Street", pos: "50% 30%" },
      { src: "/images/the-46/8.webp", alt: "Times Square, one block from The 46" },
    ],
    cover: "/images/the-46/1.webp",
    coverAlt: "The 46 entrance at 129 West 46th Street",
  },
  capitol: {
    slug: "capitol",
    name: "Capitol",
    city: "Austin",
    address: "1108 Nueces Street",
    neighborhood: "Downtown Austin",
    taxProfile: "austin",
    fromAmountCents: 18000,
    fromUnit: "week",
    tagline: "Austin: private rooms and a loft suite, downtown",
    style: "Private bedroom in a shared apartment, or an open-plan loft suite",
    bathroom: "Two full bathrooms shared within the apartment; the Loft has its own",
    roomsLabel: "Austin residence",
    roomTypeShort: "Bedroom or loft suite",
    bathroomShort: "Two per apartment",
    minStay: "Multi-month stays only (3 months or longer)",
    minStayShort: "Three months",
    commute: "Capitol is the house for the Austin program. It sits two blocks west of the Texas State Capitol, a 15-minute walk from UT Austin and three blocks from 6th Street.",
    commuteShort: "Downtown Austin",
    description:
      "Capitol is a contemporary five-story building in the heart of Downtown Austin. Each apartment has four private bedrooms plus a sunroom set around an open kitchen and living area, with two full bathrooms, quartz counters, stainless appliances and polished concrete floors. You take one private room, the Sunroom or the Deluxe, and share the kitchen and bathrooms with your apartment-mates; the Loft is an open-plan suite with its own kitchen and bathroom. Every rate is all-inclusive. The building has a fitness center, a designer lobby, secure gated entry, bike storage, a rooftop terrace and free laundry on every floor. Capitol is multi-month lodging: stays start at three months.",
    included: [
      "Private bedroom or loft suite, study desk",
      "Shared kitchen with dishwasher, two full bathrooms (the Loft has its own)",
      "All utilities, internet and Wi-Fi",
      "Furniture and furnishings",
      "Fitness center and rooftop terrace",
      "Free laundry on every floor",
    ],
    photos: [
      { src: "/images/capitol/1.webp", alt: "Capitol building exterior on Nueces Street, Downtown Austin" },
      { src: "/images/capitol/2.webp", alt: "Capitol resident lounge with sofas, dining table and city views" },
      { src: "/images/capitol/3.webp", alt: "Capitol apartment kitchen with island, quartz counters and stainless appliances" },
      { src: "/images/capitol/4.webp", alt: "Capitol fitness center with squat rack, free weights and cardio machines" },
      { src: "/images/capitol/5.webp", alt: "Capitol lobby with botanical mural, wood-slat ceiling and mailboxes" },
      { src: "/images/capitol/6.webp", alt: "Capitol rooftop terrace with dining table and downtown Austin skyline" },
      { src: "/images/capitol/7.webp", alt: "Capitol study room with long wooden table and bookshelves" },
    ],
    cover: "/images/capitol/1.webp",
    coverAlt: "Capitol building exterior on Nueces Street, Downtown Austin",
  },
};

// Site order: the New York buildings (Mansfield, Seton, The 46), Capitol, then StayHW.
export const BUILDING_LIST = [BUILDINGS.mansfield, BUILDINGS.seton, BUILDINGS["the-46"], BUILDINGS.capitol, BUILDINGS.stayhw];

// ---- Room types (sub-listings) ----
// Each room type has its own backend listing; the slug here IS the backend
// building id the application form sends as the preference.

export type RoomRate =
  | { kind: "weekly"; weeklyRateCents: number }
  | { kind: "monthly"; nightlyCents: number; tiers: readonly { minNights: number; monthlyCents: number; label: string }[] };

export interface RoomType {
  slug: string; // backend listing id, e.g. "capitol-loft"
  building: BuildingSlug;
  name: string; // short name shown on cards, e.g. "Loft"
  rate: RoomRate;
  bed: string;
  bathroom: string;
  summary: string;
  // The rate is the cheapest room of the type; rooms differ (The 46).
  rateFrom?: boolean;
  photos: { src: string; alt: string; pos?: string }[];
}

export const ROOM_TYPES: RoomType[] = [
  {
    slug: "mansfield-semi-basic",
    building: "mansfield",
    name: "Shared Suite",
    rate: { kind: "monthly", nightlyCents: MANSFIELD_PRICING.nightlyCents, tiers: MANSFIELD_PRICING.tiers },
    bed: "Queen bed",
    bathroom: "Shared with one adjacent room",
    summary:
      "Your own room: queen bed, study desk and nightstand. Only the bathroom is shared, with the one room next door. Priced per night under a month, per month from 30 nights.",
    photos: [
      { src: "/images/mansfield/1.webp", alt: "Mansfield Shared Suite with queen bed, desk and floor lamp" },
      { src: "/images/mansfield/2.webp", alt: "Mansfield Shared Suite with bay windows, mini-fridge and microwave" },
      { src: "/images/mansfield/3.webp", alt: "Mansfield Shared Suite with wall-mounted TV" },
    ],
  },
  {
    slug: "seton-deluxe",
    building: "seton",
    name: "Deluxe Room",
    rate: { kind: "weekly", weeklyRateCents: 52500 },
    bed: "Full-size bed",
    bathroom: "Private en-suite",
    summary:
      "A comfortable private room with a full-size bed, study desk, nightstand and flat TV, with a private en-suite bathroom.",
    photos: [
      { src: "/images/seton/deluxe-1.webp", alt: "Seton Deluxe room with full-size bed and desk" },
      { src: "/images/seton/deluxe-2.webp", alt: "Seton Deluxe room interior" },
      { src: "/images/seton/deluxe-3.webp", alt: "Seton Deluxe room with TV and nightstand" },
    ],
  },
  {
    slug: "seton-studio-basic",
    building: "seton",
    name: "Studio Basic",
    rate: { kind: "weekly", weeklyRateCents: 65000 },
    bed: "Queen bed",
    bathroom: "Private en-suite",
    summary:
      "A private, hotel-style room similar to a small studio apartment, with a private en-suite bathroom inside the room.",
    photos: [
      { src: "/images/seton/studio-basic-1.webp", alt: "Seton Studio Basic room with queen bed" },
      { src: "/images/seton/studio-basic-2.webp", alt: "Seton Studio Basic room, desk and window" },
      { src: "/images/seton/studio-basic-3.webp", alt: "Seton Studio Basic room interior" },
    ],
  },
  {
    slug: "seton-king-studio",
    building: "seton",
    name: "King Studio",
    rate: { kind: "weekly", weeklyRateCents: 74500 },
    bed: "King bed",
    bathroom: "Private en-suite",
    summary:
      "The largest room at Seton: king bed and the most living space, run like a studio with a private en-suite bathroom.",
    photos: [
      { src: "/images/seton/king-studio-1.webp", alt: "Seton King Studio room with king bed" },
      { src: "/images/seton/king-studio-2.webp", alt: "Seton King Studio room, seating area" },
      { src: "/images/seton/king-studio-3.webp", alt: "Seton King Studio room with desk" },
    ],
  },
  {
    slug: "the-46-cozy-queen",
    building: "the-46",
    name: "Cozy Queen",
    rate: { kind: "weekly", weeklyRateCents: 74500 },
    rateFrom: true,
    bed: "Queen bed",
    bathroom: "Private ensuite",
    summary:
      "The entry room type: a compact furnished room with a queen bed, a desk and its own bathroom. Everything you need for a summer or a semester, one block from Times Square.",
    photos: [
      { src: "/images/the-46/cozy-queen-1.webp", alt: "The 46 Cozy Queen with bed, desk and kitchenette area (virtually staged)" },
      { src: "/images/the-46/cozy-queen-2.webp", alt: "The 46 Cozy Queen, view from the bed toward the sofa and entry (virtually staged)" },
      { src: "/images/the-46/cozy-queen-3.webp", alt: "The 46 Cozy Queen, empty, window side with the slatted accent wall" },
    ],
  },
  {
    slug: "the-46-classic-queen",
    building: "the-46",
    name: "Classic Queen",
    rate: { kind: "weekly", weeklyRateCents: 74500 },
    rateFrom: true,
    bed: "Queen bed",
    bathroom: "Private ensuite",
    summary:
      "A private furnished room with a queen bed, a proper desk and your own bathroom.",
    photos: [
      { src: "/images/the-46/classic-queen-1.webp", alt: "The 46 Classic Queen with bed, desk and kitchenette area (virtually staged)" },
      { src: "/images/the-46/classic-queen-2.webp", alt: "The 46 Classic Queen, kitchenette area and desk by the window (virtually staged)" },
      { src: "/images/the-46/classic-queen-3.webp", alt: "The 46 Classic Queen, bed and kitchenette area near the entry (virtually staged)" },
    ],
  },
  {
    slug: "the-46-deluxe-queen",
    building: "the-46",
    name: "Deluxe Queen",
    rate: { kind: "weekly", weeklyRateCents: 77000 },
    rateFrom: true,
    bed: "Queen bed",
    bathroom: "Private ensuite",
    summary:
      "A step up from the Classic, with a lounge chair and extra storage. The same private bathroom and desk, with room to host a friend for coffee.",
    photos: [
      { src: "/images/the-46/deluxe-queen-1.webp", alt: "The 46 Deluxe Queen, view from the bed toward the kitchenette and entry (virtually staged)" },
      { src: "/images/the-46/deluxe-queen-2.webp", alt: "The 46 Deluxe Queen with bed, desk and window (virtually staged)" },
      { src: "/images/the-46/deluxe-queen-3.webp", alt: "The 46 Deluxe Queen, empty, facing the window and slatted accent wall" },
    ],
  },
  {
    slug: "the-46-premier-king",
    building: "the-46",
    name: "Premier King",
    rate: { kind: "weekly", weeklyRateCents: 84500 },
    rateFrom: true,
    bed: "King bed",
    bathroom: "Private ensuite",
    summary:
      "A king bed and a separate sitting area, with the same private bathroom and desk. Suited to longer stays and to working from the room.",
    photos: [
      { src: "/images/the-46/premier-king-1.webp", alt: "The 46 Premier King with bed, desk and two windows (virtually staged)" },
      { src: "/images/the-46/premier-king-2.webp", alt: "The 46 Premier King, bed and kitchenette area (virtually staged)" },
      { src: "/images/the-46/premier-king-3.webp", alt: "The 46 Premier King, kitchenette area and desk by the accent wall (virtually staged)" },
    ],
  },
  {
    slug: "the-46-grand-king",
    building: "the-46",
    name: "Grand King",
    rate: { kind: "weekly", weeklyRateCents: 87000 },
    rateFrom: true,
    bed: "King bed",
    bathroom: "Private ensuite",
    summary:
      "The top room type, one per floor: a king bed, a full sitting area with a sofa and table, a double wardrobe and its own bathroom.",
    photos: [
      { src: "/images/the-46/grand-king-1.webp", alt: "The 46 Grand King with bed and kitchenette area (virtually staged)" },
      { src: "/images/the-46/grand-king-2.webp", alt: "The 46 Grand King, empty, facing the window with the slatted accent wall" },
      { src: "/images/the-46/grand-king-3.webp", alt: "The 46 Grand King, empty, looking toward the entry" },
    ],
  },
  {
    slug: "capitol-loft",
    building: "capitol",
    name: "Loft",
    rate: { kind: "weekly", weeklyRateCents: 79500 },
    bed: "Two queen sofa beds",
    bathroom: "Private bathroom inside the loft",
    summary:
      "An open-plan loft suite rather than a bedroom: your own full kitchen and bathroom, two queen sofa beds, a big Smart TV, a dining table for eight and a dedicated workspace, with floor-to-ceiling windows over downtown and access to the terrace. Everything included.",
    photos: [
      { src: "/images/capitol/loft-1.webp", alt: "Capitol Loft suite: open-plan living area with kitchen, dining table and sofas" },
      { src: "/images/capitol/loft-2.webp", alt: "Capitol Loft suite: queen sofa beds with downtown Austin views" },
      { src: "/images/capitol/loft-3.webp", alt: "Capitol Loft suite: dining table for eight beside the kitchen and bed" },
    ],
  },
  {
    slug: "capitol-deluxe",
    building: "capitol",
    name: "Deluxe",
    rate: { kind: "weekly", weeklyRateCents: 21000 },
    bed: "Full-size bed",
    bathroom: "Two full bathrooms shared in the apartment",
    summary:
      "The signature private room: full-size bed, study desk, nightstand and a 55-inch Smart TV, with big windows and plenty of natural light. Kitchen and the two bathrooms are shared with your apartment-mates. Everything included.",
    photos: [
      { src: "/images/capitol/deluxe-1.webp", alt: "Capitol Deluxe bedroom with bed, desk and armchair" },
      { src: "/images/capitol/deluxe-2.webp", alt: "Capitol Deluxe bedroom with two windows and clothes rack" },
      { src: "/images/capitol/deluxe-3.webp", alt: "Capitol Deluxe bedroom with bed, nightstand and wall art" },
    ],
  },
  {
    slug: "capitol-sunroom",
    building: "capitol",
    name: "Sunroom",
    rate: { kind: "weekly", weeklyRateCents: 18000 },
    bed: "Twin bed",
    bathroom: "Two full bathrooms shared in the apartment",
    summary:
      "The most budget-friendly room: the apartment's sunroom set up as a private bedroom with a twin bed, study desk, nightstand and a Smart TV behind a curtain partition. Bright, with less sound isolation than the Deluxe. Everything included.",
    photos: [
      { src: "/images/capitol/sunroom-1.webp", alt: "Capitol Sunroom bedroom with desk, gallery wall and city view" },
      { src: "/images/capitol/sunroom-2.webp", alt: "Capitol Sunroom with curtain partition, wall-mounted TV and desk", pos: "50% 60%" },
      { src: "/images/capitol/sunroom-3.webp", alt: "Capitol Sunroom bedroom with bed, wall-mounted TV and clothes rack", pos: "50% 60%" },
    ],
  },
];

export function roomTypesFor(building: BuildingSlug): RoomType[] {
  return ROOM_TYPES.filter((r) => r.building === building);
}

export function roomTypeBySlug(slug: string | undefined | null): RoomType | null {
  return ROOM_TYPES.find((r) => r.slug === slug) ?? null;
}

export function isBuildingSlug(value: string | undefined | null): value is BuildingSlug {
  return value === "mansfield" || value === "seton" || value === "the-46" || value === "capitol" || value === "stayhw";
}

// The headline price on a room card: "$150" + "/night" or "$900" + "/week".
export function rateHeadline(rate: RoomRate): { amountCents: number; unit: "night" | "week" } {
  return rate.kind === "monthly"
    ? { amountCents: rate.nightlyCents, unit: "night" }
    : { amountCents: rate.weeklyRateCents, unit: "week" };
}
