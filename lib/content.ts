// Content ported from the artifact's inline script.
export const ICONS = {
  check: '<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m22 4-10 10-3-3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};

export const SOCIAL: [string, string][] = [
  ["Facebook", '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'],
  ["Instagram", '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h0"/>'],
  ["YouTube", '<path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.9 4 12 4 12 4s-6.9 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z"/><path d="m10 15 5-3-5-3z"/>'],
  ["LinkedIn", '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>'],
];

export const FEATURES: [string, string][] = [
  ["Precision Repairs", "Every device is handled with care, accuracy, and tested quality parts."],
  ["Advanced Diagnostics", "We identify the real issue — not just the obvious one — before fixing anything."],
  ["Trusted & Transparent", "Clear pricing, honest advice, and repairs done right the first time."],
];

export const SERVICES: [string, string, string][] = [
  ["Screen Repair", "Expert screen replacement for all phone models. Crystal clear displays restored in hours.", '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>'],
  ["Battery Replacement", "Restore your device’s power with genuine quality batteries and same-day service.", '<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2M6 11v2M10 11v2"/>'],
  ["Water Damage Repair", "Advanced water damage recovery with high success rates. Fast turnaround guaranteed.", '<path d="M12 2.7s-6 6.4-6 11.3a6 6 0 0 0 12 0c0-4.9-6-11.3-6-11.3z"/>'],
  ["Charging Port Fix", "Charging issues? We diagnose and repair all port problems efficiently.", '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>'],
  ["Software Issues", "From crashes to slow performance, our experts solve all software problems.", '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>'],
  ["Accessories Sale", "Quality cases, chargers, and accessories for all major brands at great prices.", '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>'],
];

export const SERVICE_TRACES = [[0,180,260,180,320,240,620,240],[1440,140,1180,140,1120,200,900,200],[0,880,180,880,240,820,520,820],[1440,920,1260,920,1200,860,960,860],[300,0,300,90,360,150],[1100,1100,1100,1000,1040,940],[0,520,120,520,170,570,170,700],[1440,560,1320,560,1270,610,1270,720]];
export const FOOTER_TRACES = [[0,90,220,90,270,140,480,140],[1440,70,1200,70,1150,120,960,120],[0,420,160,420,210,370,430,370],[1440,450,1290,450,1240,400,1010,400],[640,0,640,60,700,120,820,120],[900,520,900,450,960,390],[0,260,90,260,130,300,130,380],[1440,250,1360,250,1320,290,1320,350]];

export const STEPS: [string, string, string][] = [
  ["Service Consultation", "Technicians discuss the problem with you and give a clear explanation of the services required.", '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'],
  ["Assessment and Diagnostics", "Bring your device in and we run a full diagnostic to pinpoint the real fault before any work starts.", '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'],
  ["Repair or Maintenance", "The technicians carry out the repair or maintenance work based on the agreed services.", '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'],
  ["Quality Assurance", "Once the work is done, technicians run thorough checks to make sure your device works perfectly.", '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'],
];

// Placeholder reviews from the design — replace with real customer reviews.
export const REVIEWS = Array.from({ length: 6 }, () => ({
  text: "Superb shop! Problem solved in 10 minutes. Excellent behaviour too. Highly recommend this place for any mobile repairs.",
  name: "Nandu",
  date: "27 Nov 2024",
}));

export const FAQ: [string, string][] = [
  ["How long does a repair take?", "Most screen and battery repairs are done the same day, often within a few hours. More complex faults, such as water damage or board repairs, can take longer — we’ll give you a time when we diagnose your device."],
  ["Do you use original parts?", "We use genuine or high-quality parts and will tell you which option applies to your repair before we start."],
  ["Is there a warranty?", "Ask us about the warranty when you book — we’ll confirm the cover for your specific repair before any work begins."],
  ["What devices do you repair?", "Phones, tablets, iPads and laptops from all major brands, covering both hardware and software issues."],
  ["How much do repairs cost?", "It depends on the device and the fault. We give clear, upfront pricing after diagnosis, with no hidden charges."],
  ["Do you offer data recovery?", "Get in touch with details of your device and we’ll advise whether your data can be recovered."],
];
