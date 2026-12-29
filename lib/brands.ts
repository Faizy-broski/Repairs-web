/**
 * One codebase, several shops. Each Vercel project sets NEXT_PUBLIC_BRAND to pick a profile here.
 * Everything that differs between shops (name, contact details, colours, logo, services, copy) lives in this file.
 */

export type Palette = {
  /** primary scale (blues for FCL, reds for Infinity) */
  p1: string; p2: string; p3: string; p4: string; p5: string; p6: string;
  p1Rgb: string; p3Rgb: string; p6Rgb: string;
  /** accent (highlight words, nav underline, icons) */
  red: string; aRgb: string;
  /** soft tint behind tags, chips */
  sky: string;
  /** animated button / icon gradient */
  flow: string;
  /** tints derived from the primary */
  tLine: string; tOnDark: string; tOnDark2: string; tStroke: string; tStrokeHover: string;
  tBlob1: string; tBlob2: string; tGlow: string; tBorder: string; tDot: string; tFocus: string; tHover: string;
  glowRgb: string; shadowRgb: string; overlayRgb: string;
  /** faint isometric phone drawing in the FAQ */
  iso: [fill1: string, fill2: string, fill3: string, stroke: string];
};

export type ServiceCard = { title: string; text: string; icon: string; service?: string }; // service: what "Learn More" preselects when the title is not a service name

export type Brand = {
  id: string;
  name: string; // full trading name
  short: string; // used in headings, footer, emails
  refPrefix: string; // booking references, e.g. FCL-7KQ2MD
  email: string; // public email + email "From"
  notifyEmail: string; // where new-booking alerts go (comma-separate for several)
  phone: string;
  phoneHref: string;
  whatsapp?: string;
  /** second number (mobile), shown alongside the main phone */
  mobile?: string;
  mobileHref?: string;
  street: string;
  town: string;
  postcode: string;
  address: string;
  geo?: { lat: number; lng: number };
  mapEmbed: string;
  mapLink: string;
  hours: string[] | null; // null hides the hours block
  openingHoursLd?: string[];
  social: { name: "Facebook" | "Instagram" | "YouTube" | "LinkedIn" | "TikTok"; href: string }[];
  logo: string;
  logoWhite?: string; // for dark backgrounds (email header)
  icon?: string; // square favicon
  shopImage: string;
  shopAlt: string;
  siteUrl: string;
  description: string;
  colors: Palette;
  /** options in the booking form's service dropdown */
  services: string[];
  /** the 6 cards in "Our Services" */
  serviceCards: ServiceCard[];
  heroCards: { tag: string; title: [string, string, string?]; text: string; service?: string }[];
  footerServices: string[];
  stats: { hero: [number, string, string][]; about: [number, string, string][] };
  /** Google Business rating, shown in the hero and the reviews section */
  google: { rating: number; count: number; url: string };
  /** real Google reviews, copied from the shop's Google Business profile */
  reviews: { name: string; stars: number; text: string }[];
};

/* ---------- icons ---------- */
const ICON = {
  screen: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  battery: '<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2M6 11v2M10 11v2"/>',
  water: '<path d="M12 2.7s-6 6.4-6 11.3a6 6 0 0 0 12 0c0-4.9-6-11.3-6-11.3z"/>',
  port: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
  chip: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  data: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  gamepad: '<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.4 2l1.1-1.5h7l1.1 1.5A3 3 0 0 0 22 15l-.7-6.4A4 4 0 0 0 17.3 5z"/>',
};

/* ---------- FCL (Worthing) ---------- */
const fcl: Brand = {
  id: "fcl",
  name: "FCL Tech Repair Center",
  short: "FCL",
  refPrefix: "FCL",
  email: "support@fcltechrepair.com",
  notifyEmail: "support@fcltechrepair.com",
  phone: "+44 7415 618514",
  phoneHref: "tel:+447415618514",
  whatsapp: "https://wa.me/447415618514",
  street: "60 Goring Rd",
  town: "Worthing",
  postcode: "BN12 4AD",
  address: "60 Goring Rd, Worthing BN12 4AD, United Kingdom",
  geo: { lat: 50.8134287, lng: -0.4034987 },
  mapEmbed:
    "https://maps.google.com/maps?q=FCL%20Tech%20Repair%20Center%2C%2060%20Goring%20Rd%2C%20Worthing%20BN12%204AD&ll=50.8134287,-0.4034987&z=17&output=embed",
  mapLink:
    "https://www.google.com/maps/place/FCL+Tech+Repair+Center+%7C+Phone+Shop+Worthing/@50.8134287,-0.4034987,17z/data=!3m1!4b1!4m6!3m5!1s0x4875a3bd5438dac3:0xb350935317fc3bd5!8m2!3d50.8134287!4d-0.4034987!16s%2Fg%2F11r_wf756x?hl=en-GB",
  hours: ["Mon – Thu: 9:00 AM – 2:50 PM, 3:30 – 6:00 PM", "Friday: 9:00 AM – 12:15 PM, 1:30 – 6:00 PM", "Saturday: 10:00 AM – 6:00 PM", "Sunday: Closed"],
  openingHoursLd: ["Mo-Th 09:00-14:50", "Mo-Th 15:30-18:00", "Fr 09:00-12:15", "Fr 13:30-18:00", "Sa 10:00-18:00"],
  social: [
    { name: "Facebook", href: "https://www.facebook.com/FAJ.Commnication.Limited/" },
    { name: "Instagram", href: "https://www.instagram.com/fajcommuncationltd/" },
    { name: "TikTok", href: "https://www.tiktok.com/@fajcommunications" },
  ],
  logo: "/brands/fcl/logo.png",
  icon: "/brands/fcl/icon.png",
  shopImage: "/brands/fcl/shop.jpg",
  shopAlt: "FCL shopfront at 60 Goring Road, Worthing",
  siteUrl: "https://fcltechrepair.com",
  description:
    "Fast, reliable mobile phone and laptop repairs in Worthing. Screen repair, battery replacement, water damage, unlocking, buy & sell. Book online.",
  colors: {
    p1: "#0b5cc4", p2: "#063a8c", p3: "#1673e0", p4: "#3aa0ff", p5: "#2a86f0", p6: "#0a49a8",
    p1Rgb: "11,92,196", p3Rgb: "22,115,224", p6Rgb: "10,73,168",
    red: "#e3121d", aRgb: "227,18,29",
    sky: "#e4eefb",
    flow: "linear-gradient(110deg,#063a8c,#1673e0,#3aa0ff,#0b5cc4,#063a8c)",
    tLine: "#cfe0f7", tOnDark: "#dbe8fb", tOnDark2: "#e3eefc", tStroke: "#d4e1f4", tStrokeHover: "#9fc0ec",
    tBlob1: "#bcd6fa", tBlob2: "#cfe3ff", tGlow: "#cfe2fb", tBorder: "#bcd3f3", tDot: "#b9c9e2", tFocus: "#7fb4f5", tHover: "#eaf2fd",
    glowRgb: "120,190,255", shadowRgb: "16,40,90", overlayRgb: "6,30,70",
    iso: ["#dfe8f4", "#eef3fa", "#c9d8ec", "#5a7fae"],
  },
  services: [
    "Screen Repair", "Battery Replacement", "Water Damage Repair", "Charging Port Fix",
    "Software Issues", "Laptop Repair", "Device Unlocking", "Buy & Sell", "Other",
  ],
  serviceCards: [
    { title: "Screen Repair", text: "Expert screen replacement for all phone models. Crystal clear displays restored in hours.", icon: ICON.screen },
    { title: "Battery Replacement", text: "Restore your device’s power with genuine quality batteries and same-day service.", icon: ICON.battery },
    { title: "Water Damage Repair", text: "Advanced water damage recovery with high success rates. Fast turnaround guaranteed.", icon: ICON.water },
    { title: "Charging Port Fix", text: "Charging issues? We diagnose and repair all port problems efficiently.", icon: ICON.port },
    { title: "Software Issues", text: "From crashes to slow performance, our experts solve all software problems.", icon: ICON.chip },
    { title: "Accessories Sale", text: "Quality cases, chargers, and accessories for all major brands at great prices.", icon: ICON.bag, service: "Buy & Sell" },
  ],
  heroCards: [
    { tag: "#1 Unlocking Service in Town", title: ["Device", "Unlocking"], text: "Device unlocking services at cheap prices — unlocked phones available.", service: "Device Unlocking" },
    { tag: "#1 Repair Service in Town", title: ["Mobile &", "Laptop", "Repair"], text: "Mobile repair shop in Worthing. Laptop repair available! We repair all hardware and software issues." },
    { tag: "Best Deals in Town", title: ["Buy", "&", "Sell"], text: "Buy and sell deals! Buy mobiles and gadgets at great prices.", service: "Buy & Sell" },
  ],
  footerServices: ["Mobile Repair", "Tablet Repair", "iPad Repair", "Laptop Repair", "Device Unlocking", "Buy & Sell"],
  stats: {
    hero: [[4.8, "★", "Google Rating"], [102, "+", "Google Reviews"]],
    about: [[4.8, "★", "Google Rating"], [102, "+", "Google Reviews"], [7, " days", "Open Every Week"]],
  },
  google: {
    rating: 4.8,
    count: 102,
    url: "https://www.google.com/maps/search/?api=1&query=FCL+Tech+Repair+Center+60+Goring+Rd+Worthing",
  },
  reviews: [
    { name: "Monika Chlebna", stars: 5, text: "Excellent service! Shahzaib repaired my mobile phone, which had a broken screen and needed a new battery. His technical expertise saved me money and protected the important information stored on my phone, as otherwise I would have had to buy a new one. I highly recommend him. Thank you, Shahzaib!" },
    { name: "Ciaran Mac Giolla Uidir", stars: 5, text: "What a great find this shop is! An unassuming little shop in Goring, but absolutely brilliant service! Replaced my glass screen protector on my Samsung A55 5G in minutes, and with great skill. And significantly less expensive than anywhere else that I've had the same job done, in the Worthing/Goring area. I can't recommend them enough!" },
    { name: "Aaron Alleyne-Wake", stars: 5, text: "I was having issues with the charging port on my Samsung Galaxy S24 Ultra and as I was passing, I popped in to see what could be done with it. Shahzaib was able to rectify it quickly and £20 later the issue was gone with no new parts required - one very happy customer. My only regret is that I didn't go to him sooner!" },
    { name: "Alan Beech", stars: 5, text: "All the shops I deal with this is the best for customer service. If I have any technical problems they are always dealt with. You cannot beat their customer service. They are the best. You must go to their shop and experience this." },
    { name: "Graham Bettelley", stars: 5, text: "The motherboard on my wife's iPhone had burnt out and all data had been lost. However Nazir spent about an hour transferring information from her iPad to the new phone she had bought from him. He was so patient and kind. We are very grateful to Nazir and would thoroughly recommend him." },
    { name: "Fran Bramham", stars: 5, text: "I thought I'd lost all my data on my old laptop. Devastated. FCL came to my rescue. With some lateral thinking, all was restored on another laptop. So grateful. Fully recommend the excellent service and incredible value. Thank you FCL." },
    { name: "N P", stars: 5, text: "My puppy chewed my laptop charger wire, and I had a very busy day of meetings the next day. The gentleman was kind, helpful and had a selection of options at different price points, which was amazing. He was really knowledgeable and managed to find a replacement charger for me. I would highly recommend." },
  ],
};

/* ---------- Infinity Phones & Vapes (Dudley) ---------- */
const infinity: Brand = {
  id: "infinity",
  name: "Infinity Phones & Vapes",
  short: "Infinity",
  refPrefix: "INF",
  email: "support@infinityrepairshop.co.uk",
  notifyEmail: "support@infinityrepairshop.co.uk, infinity28dudley@gmail.com",
  phone: "01384 310429",
  phoneHref: "tel:+441384310429",
  mobile: "07597 854142",
  mobileHref: "tel:+447597854142",
  whatsapp: "https://wa.me/447597854142",
  street: "28 High Street",
  town: "Dudley",
  postcode: "DY1 1PJ",
  address: "28 High Street, Dudley DY1 1PJ, United Kingdom",
  geo: { lat: 52.5104028, lng: -2.0819652 },
  mapEmbed: "https://maps.google.com/maps?q=Infinity%20Phones%20%26%20Vapes%2C%2028%20High%20St%2C%20Dudley%20DY1%201PJ&ll=52.5104028,-2.0819652&z=17&output=embed",
  mapLink: "https://maps.app.goo.gl/DxAJBFCahVQt6PU2A",
  hours: ["Mon – Sat: 9:00 AM – 6:00 PM", "Sunday: Closed"],
  openingHoursLd: ["Mo-Sa 09:00-18:00"],
  social: [
    { name: "Facebook", href: "#top" }, // TODO: Facebook page URL
    { name: "Instagram", href: "#top" }, // TODO: Instagram page URL
  ],
  logo: "/brands/infinity/logo.png",
  logoWhite: "/brands/infinity/logo-white.png",
  shopImage: "/brands/infinity/shop.webp",
  shopAlt: "Infinity shopfront at 28 High Street, Dudley",
  siteUrl: "https://infinityrepairshop.co.uk",
  description:
    "Phone, tablet, laptop, MacBook and games console repairs in Dudley. Cracked screens, batteries, water damage, data recovery, unlocking, buy & sell. Book online.",
  colors: {
    p1: "#d0001b", p2: "#16161a", p3: "#e8102a", p4: "#ff4d5e", p5: "#b30018", p6: "#7a0012",
    p1Rgb: "208,0,27", p3Rgb: "232,16,42", p6Rgb: "122,0,18",
    red: "#e8102a", aRgb: "232,16,42",
    sky: "#fdebed",
    flow: "linear-gradient(110deg,#7a0012,#e8102a,#ff4d5e,#d0001b,#7a0012)",
    tLine: "#f6cdd2", tOnDark: "#f5d5d9", tOnDark2: "#fbe3e6", tStroke: "#f1d4d8", tStrokeHover: "#e89aa4",
    tBlob1: "#f8c4cb", tBlob2: "#e9e9ee", tGlow: "#f9d3d8", tBorder: "#f0b8c0", tDot: "#e3b5bb", tFocus: "#ff8a96", tHover: "#fdecee",
    glowRgb: "255,90,110", shadowRgb: "40,12,16", overlayRgb: "30,4,8",
    iso: ["#f1dfe1", "#f7eff0", "#e6c9cd", "#a8545e"],
  },
  services: [
    "Cracked Screen Repair", "Battery Replacement", "Water Damage Restoration", "Charging Port Repair",
    "Data Recovery", "Camera Repair", "Back Glass Replacement", "Headphone Jack Repair",
    "Tablet & iPad Repair", "Laptop Screen Repair", "Laptop Repair", "MacBook Repair", "PC Repair",
    "Gaming Console Repair", "Device Health Diagnostics & Optimisation", "Phone & Tablet Unlocking",
    "Buying & Selling Mobiles", "Phone Covers & Accessories", "Other",
  ],
  serviceCards: [
    { title: "Cracked Screen Repair", text: "Shattered or unresponsive display? We replace screens for all major phone and tablet models, often the same day.", icon: ICON.screen },
    { title: "Battery Replacement", text: "Phone dying by lunchtime? Get all-day power back with a quality replacement battery fitted while you wait.", icon: ICON.battery },
    { title: "Water Damage Restoration", text: "Dropped it in water? Bring it in fast. We clean, dry and repair liquid-damaged devices.", icon: ICON.water },
    { title: "Charging Port Repair", text: "Loose cable or no charge? We clean or replace charging ports, headphone jacks and cameras.", icon: ICON.port },
    { title: "Data Recovery", text: "Photos, contacts and files recovered from damaged or dead phones, laptops and PCs wherever possible.", icon: ICON.data },
    { title: "Laptop, PC & Console Repair", text: "MacBooks, laptops, PCs and gaming consoles: screens, keyboards, overheating, HDMI ports and more.", icon: ICON.gamepad, service: "Laptop Repair" },
  ],
  heroCards: [
    { tag: "Phones & Tablets", title: ["Device", "Unlocking"], text: "Phone and tablet unlocking services at great prices — unlocked phones available.", service: "Phone & Tablet Unlocking" },
    { tag: "#1 Repair Shop in Dudley", title: ["Mobile &", "Laptop", "Repair"], text: "Phone, tablet, MacBook, PC and games console repairs on Dudley High Street. Hardware and software." },
    { tag: "Best Deals in Town", title: ["Buy", "&", "Sell"], text: "Buy and sell mobiles, plus covers, accessories and souvenirs at great prices.", service: "Buying & Selling Mobiles" },
  ],
  footerServices: ["Screen Repair", "Battery Replacement", "Tablet & iPad Repair", "MacBook & Laptop Repair", "Console Repair", "Buy & Sell"],
  // TODO: add real figures from the shop (e.g. [5, "K+", "Devices Repaired"]). An empty list hides the stats row.
  stats: {
    hero: [[4.5, "★", "Google Rating"], [20, "+", "Repair Services"]],
    about: [],
  },
  google: {
    rating: 4.5,
    count: 30,
    url: "https://maps.app.goo.gl/DxAJBFCahVQt6PU2A",
  },
  reviews: [
    { name: "Sarmed", stars: 5, text: "Honestly, one of the best shops I've been to! The customer service was 10/10 from start to finish. They have everything you could need — watches, phones, vapes and loads more. The staff were really friendly, helpful and made the whole experience easy. 10/10 experience, 5-star customer service. I'll definitely be coming back again!" },
    { name: "Jerycia Liana", stars: 5, text: "Really large shop with a variety of things - ranging from phone accessories, to games for kids to vaping and smoking equipment. Karan is a lovely man and greeted me immediately when I came in. Worked really fast and only charged me £10 to change the battery in my Michael Kors watch. Will come back. Definitely recommend." },
    { name: "Japz", stars: 5, text: "A brilliant, well maintained, managed and mannered store. Screen fixing charges are affordable and given at a reasonable rate. The owner is a very polite, friendly and respectful person, as is his son. They all know their stuff and know how to treat customers right. Overall no complaints and brilliant." },
    { name: "S", stars: 5, text: "Excellent, efficient, fast & friendly service from this lovely family run phone shop. My phone had water for at least 4 days and he spent 2 days double drying it out and making sure it was in perfect condition for such an affordable price. Thank you" },
    { name: "Athena Bishop", stars: 5, text: "My regular guy, won't go anywhere else. The guy running the shop is so sound and cheery, knows his vapes like second nature and suggests stock accordingly. Always cheerful and friendly, so much so, I invited him to my wedding. Amazing people, amazing service, and that's why it's my number 1 place." },
    { name: "Sue Fox", stars: 5, text: "I received a high level of service by the friendly and knowledgeable staff. I was pleasantly surprised by the vast array of stock held in store. Highly recommended to anyone wishing to purchase not only phones & phone accessories but also watches, vapes/vape juices and much much more." },
  ],
};

export const BRANDS: Record<string, Brand> = { fcl, infinity };

export const BRAND: Brand = BRANDS[process.env.NEXT_PUBLIC_BRAND || "fcl"] ?? fcl;

/** CSS custom properties for the active brand, set on <html>. */
export function brandCssVars(b: Brand = BRAND): Record<string, string> {
  const c = b.colors;
  return {
    "--p1": c.p1, "--p2": c.p2, "--p3": c.p3, "--p4": c.p4, "--p5": c.p5, "--p6": c.p6,
    "--blue": c.p1, "--blue2": c.p2,
    "--p1-rgb": c.p1Rgb, "--p3-rgb": c.p3Rgb, "--p6-rgb": c.p6Rgb, "--a-rgb": c.aRgb,
    "--red": c.red, "--sky": c.sky, "--flow": c.flow,
    "--ink": "#111318", "--muted": "#5b6270", "--line": "#e6e9ef",
    "--t-line": c.tLine, "--t-ondark": c.tOnDark, "--t-ondark2": c.tOnDark2, "--t-stroke": c.tStroke,
    "--t-stroke-hover": c.tStrokeHover, "--t-blob1": c.tBlob1, "--t-blob2": c.tBlob2, "--t-glow": c.tGlow,
    "--t-border": c.tBorder, "--t-dot": c.tDot, "--t-focus": c.tFocus, "--t-hover": c.tHover,
    "--glow-rgb": c.glowRgb, "--shadow-rgb": c.shadowRgb, "--overlay-rgb": c.overlayRgb,
    "--iso1": c.iso[0], "--iso2": c.iso[1], "--iso3": c.iso[2], "--iso-stroke": c.iso[3],
  };
}
