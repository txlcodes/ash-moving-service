export const site = {
  name: "Ash Moving Service",
  shortName: "Ash Moving",
  phone: "(601) 555-0100", // TODO: real phone number needed — none found on FB page, placeholder
  phoneHref: "tel:+16015550100",
  email: "info@ashmovingservice.com", // placeholder — confirm with client
  address: "Jackson, MS", // mobile moving company, no storefront
  mapsHref: "https://maps.google.com/?q=Jackson,+MS",
  hours: "Call ahead to confirm today's hours",
  tagline: "Ash Moving Service is now serving Jackson, MS & surrounding areas.",
  serving: "Local moving, packing & furniture moving for Jackson, MS & surrounding areas",
  city: "Jackson",
  region: "the Jackson Metro", // broader service region, used in narrative copy
  license: "", // leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "New to Jackson · Ready to Move You",
  },

  // ── Header top strip ─────────────────────────────────────────────────
  headerTag: "Now serving Jackson, MS & Surrounding Areas",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A brand-new, locally-run moving company serving Jackson, MS and the surrounding areas — local moves, packing services, and furniture moving handled carefully, on time, and at a fair price.",
  footerVisitLine: "Mobile crew — we come to you",
  footerAreaSuffix: "and surrounding Jackson, MS communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready to book your move?",
  ctaHeadingAccent: "Let's get you a quote.",
  ctaSub:
    "Call, text, or send a message with your move date and a few details — we'll get back to you fast with a straightforward quote.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Ash Moving Service. What can we help you with?",
    quick: [
      { key: "quote", label: "📦 Get a moving quote" },
      { key: "schedule", label: "📅 Schedule a move date" },
      { key: "packing", label: "🧰 Packing services" },
      { key: "areas", label: "📍 Do you serve my area?" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Moving quote request",
      schedule: "Schedule a move date",
      packing: "Packing services",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's your move date and where are you moving from/to?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Ash Moving Service | Local Movers in Jackson, MS",
      description:
        "Ash Moving Service is now serving Jackson, MS & surrounding areas. Local moving, packing services, and furniture moving handled with care. Call for a free quote.",
      keywords: [
        "movers Jackson MS",
        "local moving company Jackson MS",
        "furniture movers Jackson Mississippi",
        "packing services Jackson MS",
        "residential movers Jackson MS",
        "moving company near me Jackson",
      ],
    },
    services: {
      title: "Services | Ash Moving Service — Jackson, MS",
      description:
        "Local moving, packing services, furniture moving, and loading/unloading help in Jackson, MS & surrounding areas. Ash Moving Service — new to Jackson, ready to move you.",
    },
    contact: {
      title: "Contact | Ash Moving Service — Jackson, MS",
      description:
        "Get a free moving quote from Ash Moving Service, serving Jackson, MS & surrounding areas. Call, text, or send us your move details.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/100035115215190", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Jackson,+MS", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Local Moving",
  "Packing Services",
  "Furniture Moving",
  "Loading & Unloading",
  "Long Distance Move",
  "Something Else",
];
export const contactFormButtonLabel = "Get My Free Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Local Moving", icon: "boxes" },
  { label: "Packing Services", icon: "store" },
  { label: "Furniture Moving", icon: "handshake" },
  { label: "Loading & Unloading", icon: "warehouse" },
];

// "Tired of…" pain points
export const painPoints = [
  "Movers who don't show up when they said they would",
  "A quote that mysteriously goes up on moving day",
  "Boxes taped shut with nothing labeled inside",
  "Furniture dinged or scratched with no one owning up to it",
  "Getting stuck lifting a couch by yourself",
  "Calling five companies and hearing nothing back",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Careful, Hands-On Crew",
    desc: "Your furniture and boxes handled like they're ours — wrapped, padded, and loaded the right way, every time.",
  },
  {
    icon: "handshake",
    title: "Straightforward Pricing",
    desc: "A clear quote before moving day, so there are no surprise numbers when the truck pulls up.",
  },
  {
    icon: "store",
    title: "New & Ready to Prove It",
    desc: "We're a brand-new company in Jackson — which means your move gets our full attention, not an afterthought.",
  },
  {
    icon: "warehouse",
    title: "Local & Family-Run",
    desc: "Based right here in Jackson, MS — not a national call center. Talk to a real person who knows the area.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "A real quote before your move, not a guess",
  "Careful packing and handling of your belongings",
  "On-time arrival on your scheduled move date",
  "A crew that treats your home and furniture with respect",
  "Local and surrounding-area moves, big or small",
];

// Honest trust strip — new business, no fabricated tenure
export const trustBadges = [
  "New to Jackson, MS",
  "Careful, Hands-On Crew",
  "Straightforward Quotes",
  "Local & Family-Run",
  "Residential Moves",
  "Packing Services Available",
];

// What We Do (image cards)
export const services = [
  {
    title: "Local Moving",
    desc: "Moving across town or to a new neighborhood in the Jackson metro — we handle the loading, driving, and unloading so you don't have to.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Packing Services",
    desc: "Full or partial packing — boxes labeled, fragile items wrapped, and everything ready to load without the last-minute scramble.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Furniture Moving",
    desc: "Couches, beds, dressers and appliances moved carefully with the right equipment — no dings, no dragging, no drama.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Loading & Unloading Help",
    desc: "Renting your own truck or already have one packed? We'll bring the muscle for loading, unloading, or both.",
    img: "/images/tools.jpg",
  },
  {
    title: "Apartment & Home Moves",
    desc: "From a studio apartment to a full house, we scale the crew and truck to fit your move — no job too small.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Junk & Unwanted Item Removal",
    desc: "Getting rid of old furniture or items you don't want to bring along? We can haul it away as part of your move.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "Careful With Your Belongings",
    desc: "Every box and piece of furniture handled like it's headed to our own home — wrapped, padded, and secured for the ride.",
  },
  {
    title: "Clear Pricing, No Surprises",
    desc: "You'll know the quote before moving day. No inflated number once the truck is already loaded.",
  },
  {
    title: "New Business, Full Effort",
    desc: "We're just getting started in Jackson, MS — every move matters to us, and it shows in how we treat your job.",
  },
  {
    title: "Local to Jackson, MS",
    desc: "Based in the area we serve — easy to reach, easy to schedule, and invested in doing right by our neighbors.",
  },
];

export const steps = [
  {
    title: "Reach Out",
    desc: "Call, text, or message us with your move date, where you're moving from and to, and roughly how much you're moving.",
  },
  {
    title: "Get a Quote",
    desc: "We'll give you a clear, straightforward quote based on your move — no guessing games.",
  },
  {
    title: "Lock In Your Date",
    desc: "Confirm your move date and any packing help you'd like, and we'll build the crew and truck around it.",
  },
  {
    title: "We Show Up & Move You",
    desc: "Our crew arrives on time, loads carefully, and gets everything to your new place safely.",
  },
  {
    title: "Settle Into Your New Place",
    desc: "Furniture placed where you want it, boxes unloaded, and you're free to start unpacking — that's the whole point.",
  },
];

// Brand-new business — testimonials clearly flagged as placeholders, no fabricated history
export const testimonials = [
  {
    name: "Jackson Homeowner (placeholder — confirm with client)",
    area: "Jackson, MS",
    text: "PLACEHOLDER TESTIMONIAL — replace with a real customer quote once Ash Moving Service has completed jobs. Ash Moving Service is a brand-new business; no real reviews exist yet.",
  },
  {
    name: "Clinton Renter (placeholder — confirm with client)",
    area: "Clinton, MS",
    text: "PLACEHOLDER TESTIMONIAL — replace with a real customer quote. Do not present as genuine until a real review is collected.",
  },
  {
    name: "Byram Family (placeholder — confirm with client)",
    area: "Byram, MS",
    text: "PLACEHOLDER TESTIMONIAL — replace with a real customer quote. Do not present as genuine until a real review is collected.",
  },
];

export const areas = [
  "Jackson",
  "Clinton",
  "Byram",
  "Pearl",
  "Richland",
  "Ridgeland",
  "Madison",
  "Flowood",
  "Brandon",
  "Terry",
  "Florence",
  "Raymond",
];

export const faqs = [
  {
    q: "Is Ash Moving Service a new company?",
    a: "Yes — we're a brand-new, locally-run moving company now serving Jackson, MS & surrounding areas. We don't have years of history to point to yet, but we bring full effort and careful handling to every move.",
  },
  {
    q: "What areas do you serve?",
    a: `We're based in Jackson, MS and serve the surrounding areas including ${["Clinton", "Byram", "Pearl", "Richland", "Ridgeland", "Madison"].join(", ")} and nearby communities. Not sure if you're in range? Just ask.`,
  },
  {
    q: "Do you offer packing services?",
    a: "Yes. We offer full or partial packing services — just let us know what you'd like help with when you request your quote.",
  },
  {
    q: "How do I get a quote?",
    a: "Call, text, or send a message through our contact form with your move date, origin and destination, and roughly how much you're moving. We'll get back to you with a straightforward quote.",
  },
  {
    q: "Do you move furniture only, or full households?",
    a: "Both. Whether it's a single couch that needs muscle or a full household move, we can scale the crew and truck to fit the job.",
  },
  {
    q: "Do you help with loading and unloading a rental truck?",
    a: "Yes — if you've already got a truck rented or packed, we can send a crew just for loading, unloading, or both.",
  },
  {
    q: "How far in advance should I book?",
    a: "As soon as you have a move date, reach out to lock it in. Because we're new and building our schedule, we can often accommodate shorter notice too — just ask.",
  },
  {
    q: "Do you offer long-distance moves?",
    a: "Our focus is local moves in and around Jackson, MS, but reach out with your details and we'll let you know if we can help with a longer-distance move.",
  },
];

export const gallery = [
  { img: "/images/repair-plumber.jpg", title: "Loading day" },
  { img: "/images/pipes.jpg", title: "Packing done right" },
  { img: "/images/fixtures.jpg", title: "Careful furniture handling" },
  { img: "/images/tools.jpg", title: "Loading & unloading" },
  { img: "/images/fittings.jpg", title: "Ready for the road" },
  { img: "/images/faucet.jpg", title: "Every box, labeled" },
  { img: "/images/commercial.jpg", title: "Residential moves" },
  { img: "/images/home.jpg", title: "New home, settled in" },
];
