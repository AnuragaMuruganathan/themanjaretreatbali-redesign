export const site = {
  name: "The Manja Retreat Lovina Bali",
  tagline: "Pampering with serenity and tranquility",
  address: "Jalan Angling Dharma No 78M, Tukadmungga, Buleleng, Bali",
  phones: ["+62 812-3900-3398", "+62 812-3911-2226"],
  emails: ["info@themanjaretreatlovinabali.com", "themanjaretreatlovinabali@gmail.com"],
  whatsapp: "https://wa.link/1hl0o8",
  booking: {
    direct: "https://sakanahospitality.com/booking/?special-offer=10170512%2C10177499%2C10180069",
    bookingCom: "https://www.booking.com/hotel/id/the-manja-retreat-lovina-buleleng.html",
    guestpro: "https://secure.guestpro.net/manjaretreat/booking",
  },
  mapEmbed:
    "https://www.google.com/maps?q=The+Manja+Retreat+Lovina,+Jalan+Angling+Dharma+78M,+Tukadmungga,+Buleleng,+Bali&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=The+Manja+Retreat+Lovina+Tukadmungga+Buleleng+Bali",
  founder: "I Ketut Wisna, S.T., M.M.",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Rooms", href: "/#rooms" },
  { label: "Facilities", href: "/#facilities" },
  { label: "Activities", href: "/#activities" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

export type Amenity = { icon: IconName; label: string };
export type IconName =
  | "size" | "garden" | "pool" | "ac" | "bed" | "bath" | "tv" | "terrace" | "minibar" | "sofa" | "gazebo";

export type Room = {
  slug: string;
  name: string;
  short: string;
  units: string;
  size: string;
  intro: string;
  homeText: string;
  highlights: string[];
  amenities: Amenity[];
  images: string[];
  book: string;
};

const bathroom = ["Bathtub", "Shower", "Free toiletries", "Bathrobe", "Slippers", "Hairdryer", "Bidet", "Toilet"];
const roomFacilities = [
  "Air conditioning", "Smart TV with streaming", "Satellite channels", "Minibar", "Tea & coffee maker",
  "Electric kettle", "Safe", "Desk", "Dining table", "Sofa & sitting area", "Wardrobe", "Mosquito net",
  "Socket near the bed", "Telephone", "Linens & towels", "Ground-floor unit", "Non-smoking",
];
export const facilityLists = { bathroom, roomFacilities };

export const rooms: Room[] = [
  {
    slug: "deluxe-suite",
    name: "Deluxe Suite",
    short: "Deluxe Suite",
    units: "3 suites",
    size: "40 m²",
    intro:
      "Spacious suites beside the main pool, each with its own private gazebo and signature handmade amenities. Made for slow mornings and long, quiet nights.",
    homeText: "Beside the main pool, each with a private gazebo and signature handmade amenities.",
    highlights: ["40 m²", "Queen bed 180 × 200", "Bathtub", "Private gazebo", "Pool & garden view"],
    amenities: [
      { icon: "size", label: "40 m²" },
      { icon: "garden", label: "Garden view" },
      { icon: "pool", label: "Pool view" },
      { icon: "ac", label: "Air conditioning" },
      { icon: "bed", label: "Queen bed" },
      { icon: "bath", label: "Private bathroom" },
      { icon: "tv", label: "Smart TV" },
      { icon: "terrace", label: "Terrace" },
      { icon: "minibar", label: "Minibar" },
    ],
    images: ["deluxe-1", "deluxe-2", "deluxe-4", "deluxe-5", "deluxe-10", "deluxe-3", "deluxe-6", "deluxe-7", "deluxe-8", "deluxe-9", "deluxe-11", "deluxe-12"],
    book: "https://sakanahospitality.com/booking/?&be-room=5062566",
  },
  {
    slug: "1-bedroom-private-pool-villa",
    name: "1 Bedroom Private Pool Villa",
    short: "1 Bedroom Pool Villa",
    units: "1 villa",
    size: "85 m²",
    intro:
      "A modern one-bedroom villa with Balinese character, set on its own block with a private plunge pool and a spacious living room.",
    homeText: "A private block with its own plunge pool and a spacious living room.",
    highlights: ["85 m²", "Queen bed 180 × 200", "Private pool 6 × 3.5 m", "Living room", "Bathtub"],
    amenities: [
      { icon: "size", label: "85 m²" },
      { icon: "pool", label: "Private pool" },
      { icon: "garden", label: "Garden view" },
      { icon: "ac", label: "Air conditioning" },
      { icon: "bed", label: "1 bedroom" },
      { icon: "bath", label: "Private bathroom" },
      { icon: "tv", label: "Smart TV" },
      { icon: "sofa", label: "Living room" },
      { icon: "minibar", label: "Minibar" },
    ],
    images: ["villa1-1", "villa1-2", "villa1-3", "villa1-9", "villa1-11", "villa1-12", "villa1-10", "villa1-5", "villa1-4", "villa1-6", "villa1-7", "villa1-8", "villa1-13"],
    book: "https://sakanahospitality.com/booking/?&be-room=5066295",
  },
  {
    slug: "2-bedroom-private-pool-villa",
    name: "2 Bedroom Private Pool Villa",
    short: "2 Bedroom Pool Villa",
    units: "1 villa",
    size: "85 m²",
    intro:
      "Two separate bedrooms, a private plunge pool and a spacious living room. Comfort, privacy and a touch of Balinese charm for families and friends.",
    homeText: "Two separate bedrooms around a private plunge pool, ideal for families and friends.",
    highlights: ["2 bedrooms", "Queen beds 180 × 200", "Private pool 6 × 3.5 m", "Living room", "Bathtub"],
    amenities: [
      { icon: "bed", label: "2 bedrooms" },
      { icon: "pool", label: "Private pool" },
      { icon: "garden", label: "Garden view" },
      { icon: "ac", label: "Air conditioning" },
      { icon: "gazebo", label: "Pool gazebo" },
      { icon: "bath", label: "Private bathroom" },
      { icon: "tv", label: "Smart TV" },
      { icon: "sofa", label: "Living room" },
      { icon: "minibar", label: "Minibar" },
    ],
    images: ["villa2-1", "villa2-2", "villa2-9", "villa2-6", "villa2-5", "villa2-11", "villa2-4", "villa2-7", "villa2-3", "villa2-8", "villa2-10", "villa2-12"],
    book: "https://sakanahospitality.com/booking/?&be-room=5062568",
  },
];

export const activities = [
  { img: "act-temple", name: "Historical Temple Tour", price: "From IDR 900.000", text: "History, culture and striking temple architecture." },
  { img: "act-munduk", name: "Munduk Tour", price: "From IDR 800.000", text: "Cool highlands, waterfalls, forests and rice terraces." },
  { img: "act-kintamani", name: "Kintamani Tour", price: "From IDR 900.000", text: "Mount Batur and its lake in the fresh mountain breeze." },
  { img: "act-waterfall", name: "Aling-Aling Waterfall", price: "From IDR 750.000", text: "A green jungle escape to one of North Bali’s waterfalls." },
  { img: "act-palace", name: "Puri Buleleng Tour & Photoshoot", price: "Price on request", text: "Royal heritage of North Bali, with timeless photos." },
  { img: "act-yoga", name: "Private Yoga Session", price: "From IDR 750.000", text: "A guided flow tailored to you, in a peaceful garden." },
  { img: "act-spa", name: "Spa & Balinese Massage", price: "From IDR 180.000 / 60 min", text: "Traditional healing touch with natural oils." },
  { img: "act-dolphin", name: "Dolphin Attraction", price: "From IDR 500.000", text: "Sunrise with playful dolphins off Lovina Beach." },
];

export const reviews = [
  { name: "Iain MacLean", text: "We had a lovely 3 nights at the Manja Retreat. The staff couldn’t do enough for us and the pool and gardens are stunning. Would 100% come back." },
  { name: "Ramiz Mammadov", text: "A fantastic stay! The whole team was incredibly friendly, the food was absolutely delicious and the breakfast each morning was a real highlight." },
  { name: "Bobby Towira", text: "A hidden gem surrounded by lush tropical gardens. The bathroom was elegant, with a deep soaking tub that made every night feel like a spa experience." },
  { name: "Ayu Tyatmini", text: "A peaceful and quiet place, and we loved everything about it. The team surprised us with cute honeymoon decorations on the bed." },
  { name: "Katarzyna Pielucha", text: "A serene, truly local atmosphere. Spacious rooms, an amazing large pool, rice terrace views and a vast green landscape. I recommend it 100%." },
  { name: "Trip.com guest", text: "A hidden gem among beautiful rice fields, between Lovina and Singaraja. Food is amazing, with many healthy options. Oh, and great cocktails!" },
];

export const galleryAlt: Record<string, string> = {
  pool: "Semi-infinity pool lined with gardens and sun loungers",
  "garden-bar": "Thatched pool bar on the lawn",
  "deluxe-12": "Private gazebo with white curtains",
  "villa1-2": "Private plunge pool and loungers of the 1 bedroom villa",
  "garden-statues": "Balinese stone statues guarding the garden path",
  "deluxe-5": "Flower bath with candles in the Deluxe Suite",
  "act-yoga": "Yoga mats laid out on the garden lawn",
  "villa2-2": "Private villa pool and gazebo lit at night",
  "garden-pool": "Infinity-edge pool with views over the gardens",
  "deluxe-6": "Towel swans and roses on the bed",
  "garden-lawn": "Gazebo and pool deck among palms",
  "villa2-5": "Outdoor stone shower with tropical plants",
  "amenity-tray": "Signature handmade amenities with the Manja logo",
  "villa2-12": "Living room opening onto the villa pool",
  "villa1-11": "Freestanding stone bathtub with garden view",
  "garden-fruit": "Welcome bowl of tropical fruit and flowers",
};

export const galleryRows = [
  ["pool", "garden-bar", "deluxe-12", "villa1-2", "garden-statues", "deluxe-5", "act-yoga", "villa2-2"],
  ["garden-pool", "deluxe-6", "garden-lawn", "villa2-5", "amenity-tray", "villa2-12", "villa1-11", "garden-fruit"],
];
