// ============================================================
// Aizbankstech - script.js
// All the JavaScript for the website lives in this one file.
// It is linked in the head of index.html with the defer
// attribute, so it runs after the page has loaded.
// ============================================================

// ---------- Helper: show a price in dollars ----------
// Example: money(839.99) shows as $839.99
function money(price) {
  return "$" + price.toFixed(2);
}

// ---------- The small icons used on the cards ----------
// Each icon is a simple line drawing (SVG) stored as text.
var icons = {
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
  db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
  tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="12" r="10"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
};

// ============================================================
// PART 1: The services list
// The development roles and web services come first, then the other services.
// t = title, c = category, i = icon, d = description
// ============================================================
var services = [
  { t: "Front-End Web Developer", c: "dev", i: "code", d: "Fast, responsive websites that look right on phones, tablets and desktops - built with modern HTML, CSS and JavaScript." },
  { t: "Software Engineer", c: "dev", i: "gear", d: "Custom software planned, built and tested properly - from small business tools to full applications." },
  { t: "Mobile App Developer", c: "dev", i: "phone", d: "Mobile apps for your customers and your team, designed around how people actually use their phones." },
  { t: "Database Administrator", c: "dev", i: "db", d: "Databases set up, organised, secured and backed up - so your business data is safe and easy to find." },
  { t: "Cloud Systems Administrator", c: "dev", i: "cloud", d: "Cloud accounts, hosting and systems looked after - set up right, kept secure and kept running." },
  { t: "Full-Stack Developer", c: "dev", i: "layers", d: "The complete package: front-end, back-end and database together in one working product." },
  { t: "Website Development", c: "dev", i: "globe", d: "Business websites designed and built for you - fast, modern and easy for your customers to use on any device." },
  { t: "Web Applications", c: "dev", i: "layers", d: "Web apps that run in the browser - booking systems, dashboards and custom tools built for your business." },
  { t: "CCTV Security Cameras & Installation", c: "security", i: "cam", d: "Hikvision, Avigilon and Uniview cameras supplied and professionally installed for homes and businesses." },
  { t: "CCTV Kits", c: "security", i: "box", d: "Complete camera kits - 4, 8 and 16 channel, ColorVu and regular - cameras, recorder and everything in the box." },
  { t: "Cameras & Accessories", c: "security", i: "eye", d: "Replacement cameras, brackets, junction boxes, cable and accessories for existing systems." },
  { t: "Computers & Laptops", c: "it", i: "monitor", d: "New and business computers and laptops, set up and ready to work from day one." },
  { t: "Routers & Networking", c: "it", i: "wifi", d: "Routers, switches and Wi-Fi that cover your whole home or office without dead spots." },
  { t: "Phones & Accessories", c: "phones", i: "phone", d: "Phones plus cases, chargers, cables and the accessories you need every day." },
  { t: "Phone Screen Repair", c: "phones", i: "tool", d: "Cracked screen? Phone screens repaired and your phone back in your hand working properly." },
  { t: "Computer Repair", c: "it", i: "tool", d: "Slow, broken or infected computers diagnosed and repaired - hardware and software." },
  { t: "Network & Server Setup", c: "it", i: "server", d: "Office networks and servers installed and configured - cabling, racks, NVRs and shared systems." },
  { t: "IT Support", c: "phones", i: "help", d: "Friendly, plain-language tech help for homes and small businesses when something stops working." },
  { t: "Tech Accessories", c: "phones", i: "plug", d: "Cables, adapters, connectors and everyday tech accessories - in store and on our retailer pages." }
];

// Build one HTML card for each service and show them all
var serviceCards = "";
for (var s = 0; s < services.length; s++) {
  serviceCards = serviceCards
    + '<article class="svc" data-cat="' + services[s].c + '">'
    + '<div class="ic">' + icons[services[s].i] + '</div>'
    + '<h3>' + services[s].t + '</h3>'
    + '<p>' + services[s].d + '</p>'
    + '<a href="mailto:Aizbankstech@gmail.com?subject=' + encodeURIComponent(services[s].t + " - enquiry") + '">Ask about this &#8594;</a>'
    + '</article>';
}
document.getElementById("svcGrid").innerHTML = serviceCards;
document.getElementById("svcCount").textContent = "Showing " + services.length + " of " + services.length + " services.";

// ---------- The service filter buttons ----------
// When a button is clicked, show only the cards in that category
function filterServices(event) {
  var buttons = document.getElementsByClassName("svc-filter-btn");
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].setAttribute("aria-pressed", "false");
  }
  event.currentTarget.setAttribute("aria-pressed", "true");

  var wanted = event.currentTarget.getAttribute("data-filter");
  var cards = document.getElementsByClassName("svc");
  var shown = 0;
  for (var i = 0; i < cards.length; i++) {
    if (wanted === "all" || cards[i].getAttribute("data-cat") === wanted) {
      cards[i].style.display = "";
      shown = shown + 1;
    } else {
      cards[i].style.display = "none";
    }
  }
  document.getElementById("svcCount").textContent = "Showing " + shown + " of " + services.length + " services.";
}

var svcButtons = document.getElementsByClassName("svc-filter-btn");
for (var sb = 0; sb < svcButtons.length; sb++) {
  svcButtons[sb].addEventListener("click", filterServices);
}

// ============================================================
// PART 2: The product catalogue
// Every product below is copied from the Aizbankstech Shopify
// store: the same name, the same price and the same picture
// as the product's own store page.
// sec = which section the product sits in,
// co = the company (SBU) inside Security Systems - only the
//      CCTV products have one,
// grp = the group heading inside that section (or company),
// n = name, price = price in dollars,
// img = photo file (the picture from the store page),
// i = icon (only for products that have no picture in the store),
// spec = the short spec line, d = description,
// note = an extra line shown under the description
// ============================================================

// The website sections, in home page order (Working Tools hidden until stocked)
var sections = [
  { id: "security", short: "Security Systems", title: "1 · Security Systems — CCTV Cameras & NVRs", blurb: "The parent section for CCTV. Inside it, each company is its own SBU — Hikvision, Avigilon, Dahua, Blink, Ring and Uniview — and every product sits inside its company, grouped by type. Tap a company below to jump straight to its products." },
  { id: "phones", short: "Phones & Accessories", title: "2 · Phones & Accessories", blurb: "Cases and tempered glass screen protectors for iPhone and Samsung Galaxy phones." },
  { id: "computers", short: "Computers & Accessories", title: "3 · Computers & Accessories", blurb: "USB flash drives and cables for your computer setup." },
  { id: "network", short: "Network Accessories", title: "4 · Network Accessories", blurb: "Cabling and Wi-Fi adapters for home and office networks." },
  { id: "gadgets", short: "Home Tech Gadgets", title: "5 · Home Tech Gadgets", blurb: "Smart speakers, streaming, earbuds and trackers for around the home." },
  { id: "recommended", short: "Recommended Tech", title: "6 · Recommended Tech", blurb: "Chargers and cables we use ourselves and recommend." },
    { id: "tools", short: "Tools", title: "7 · Tools", blurb: "Professional electrical and network testing, crimping and cutting tools." },
{ id: "ebooks", short: "Digital Ebooks", title: "8· Digital Ebooks", blurb: "" }
];

// Find a section's short name from its id
function sectionShort(id) {
  for (var s = 0; s < sections.length; s++) {
    if (sections[s].id === id) {
      return sections[s].short;
    }
  }
  return id;
}

// The companies (SBUs) inside Security Systems, in the order
// they appear on the page. Dahua and Uniview have no products
// in the store yet, so they show as "Coming soon".
// blurb = the short line under the company heading
var companies = [
  { id: "hikvision", name: "Hikvision", blurb: "Complete kits, NVRs and recorders, cameras and accessories — the main CCTV range in the store." },
  { id: "avigilon", name: "Avigilon", blurb: "Alta cloud cameras in three lines — H6A, H5A and H6SL. Prices are hardware only; the Alta cloud subscription is not included." },
  { id: "dahua", name: "Dahua", blurb: "" },
  { id: "blink", name: "Blink", blurb: "Wire-free and plug-in home security cameras." },
  { id: "ring", name: "Ring", blurb: "Video doorbells for your front door." },
  { id: "uniview", name: "Uniview", blurb: "" }
];

// Find a company's name from its id
function companyName(id) {
  for (var c = 0; c < companies.length; c++) {
    if (companies[c].id === id) {
      return companies[c].name;
    }
  }
  return id;
}

var products = [
  // ----- Security Systems (CCTV) — Hikvision: complete kits -----
  { n: "EKI-K164T412C — 16-Channel ColorVu IP Kit (12 Cameras + NVR, 4TB)", sec: "security", co: "hikvision", grp: "Kits", price: 2343.99, img: "images/kit-eki-k164t412c.jpg", spec: "16-channel NVR · 12 × 4MP ColorVu turret cameras · 4TB", d: "Twelve DS-2CD1347G2-LUF ColorVu turret cameras (4MP, 2.8mm F1.0, white light 30m, 120dB True WDR, IP67) plus the ERI-K216-P16 NVR with 4TB hard drive pre-installed." },
  { n: "EKI-K164T412 — 16-Channel IR IP Kit (12 Cameras + NVR, 4TB)", sec: "security", co: "hikvision", grp: "Kits", price: 2003.99, img: "images/kit-eki-k164t412.jpg", spec: "16-channel NVR · 12 × 4MP IR turret cameras · 4TB", d: "Twelve ECI-T24F2 IR turret cameras (4MP, 2.8mm F2.0, EXIR 30m, IP67) plus the ERI-K216-P16 NVR with 4TB hard drive pre-installed." },
  { n: "Hikvision EKI-K82T46C ColorVu Kit", sec: "security", co: "hikvision", grp: "Kits", price: 1199.99, img: "images/kit-eki-k82t46c.jpg", spec: "8-channel 4K NVR · 6 × 4MP ColorVu turret cameras · 2TB", d: "Complete ColorVu kit for full-colour night vision surveillance: 8-channel 4K NVR with six 4MP ColorVu turret cameras and a 2TB hard drive." },
  { n: "EKI-K82T46 — 8-Channel IR IP Kit (6 Cameras + NVR, 2TB)", sec: "security", co: "hikvision", grp: "Kits", price: 923.99, img: "images/kit-eki-k82t46.jpg", spec: "8-channel NVR · 6 × 4MP IR turret cameras · 2TB", d: "Six ECI-T24F2 IR turret cameras (4MP, 2.8mm F2.0, EXIR 30m, IP67) plus the ERI-K108-P8 NVR with 2TB hard drive." },
  { n: "EKI-K41T44C — 4-Channel ColorVu IP Kit (4 Cameras + NVR, 1TB)", sec: "security", co: "hikvision", grp: "Kits", price: 839.99, img: "images/kit-eki-k41t44c.jpg", spec: "4-channel NVR · 4 × 4MP ColorVu turret cameras · 1TB", d: "Four DS-2CD1347G2-LUF ColorVu turret cameras (4MP, 2.8mm F1.0, white light 30m, 120dB True WDR, IP67) plus the ERI-K104-P4 NVR with 1TB hard drive pre-installed." },
  { n: "EKI-K41T44L — 4-Channel Smart Hybrid Light Kit with eNVR (4 Cameras + eNVR, 1TB SSD)", sec: "security", co: "hikvision", grp: "Kits", price: 1066.99, img: "images/kit-eki-k41t44l.jpg", spec: "4-channel eNVR · 4 × 4MP Smart Hybrid Light cameras · 1TB SSD", d: "Four DS-2CD1343G2-LIUF turret cameras (4MP, IR 30m and white light 30m, 120dB True WDR, IP67) plus the DS-E04NI-Q1/4P eNVR with 1TB SSD built in and no hard-drive bay. The eNVR decodes only to 1080p." },
  { n: "EKI-K41T44 — 4-Channel IR IP Kit (4 Cameras + NVR, 1TB)", sec: "security", co: "hikvision", grp: "Kits", price: 659.99, img: "images/kit-eki-k41t44.jpg", spec: "4-channel NVR · 4 × 4MP IR turret cameras · 1TB", d: "Four ECI-T24F2 IR turret cameras (4MP, 2.8mm F2.0, EXIR 30m, IP67) plus the ERI-K104-P4 NVR with 1TB hard drive." },
  { n: "EKT-K82T26 — 8-Channel TurboHD Analog Kit (6 Cameras + DVR, 2TB)", sec: "security", co: "hikvision", grp: "Kits", price: 1006.99, img: "images/kit-ekt-k82t26.jpg", spec: "8-channel DVR · 6 × 2MP analog turret cameras · 2TB", d: "Six ECT-T12F2 analog turret cameras (2MP 1080p, 2.8mm, EXIR 20m, IP66) plus the ERT-K2082 DVR with 2TB hard drive. Coax cable only, no PoE." },
  { n: "EKT-K41T24 — 4-Channel TurboHD Analog Kit (4 Cameras + DVR, 1TB)", sec: "security", co: "hikvision", grp: "Kits", price: 573.99, img: "images/kit-ekt-k41t24.jpg", spec: "4-channel DVR · 4 × 2MP analog turret cameras · 1TB", d: "Four ECT-T12F2 analog turret cameras (2MP 1080p, 2.8mm, EXIR 20m, IP66) plus the ERT-K2041 DVR with 1TB hard drive. Coax cable only, no PoE." },

  // ----- Security Systems (CCTV) — Hikvision: NVRs & recorders -----
  { n: "ERI-K216-P16 — 16-Channel NVR with 4TB Hard Drive", sec: "security", co: "hikvision", grp: "NVRs & Recorders", price: 815.99, img: "images/nvr-eri-k216-p16.jpg", spec: "16 channels · 16 PoE · records to 8MP · 4TB included", d: "16 channels / 16 PoE, records to 8MP, 160 Mbps in / 80 Mbps out, 2 SATA bays, indoor. Includes a 4TB hard drive." },
  { n: "ERI-K108-P8 — 8-Channel NVR with 2TB Hard Drive", sec: "security", co: "hikvision", grp: "NVRs & Recorders", price: 323.99, img: "images/nvr-eri-k108-p8.jpg", spec: "8 channels · 8 PoE · records to 8MP · 2TB included", d: "8 channels / 8 PoE, records to 8MP, 80/80 Mbps, 1 SATA bay up to 6TB, indoor. Includes a 2TB hard drive." },
  { n: "ERI-K104-P4 — 4-Channel NVR with 1TB Hard Drive", sec: "security", co: "hikvision", grp: "NVRs & Recorders", price: 388.99, img: "images/nvr-eri-k104-p4.jpg", spec: "4 channels · 4 PoE · records to 8MP · 1TB included", d: "4 channels / 4 PoE, records to 8MP, 40/80 Mbps, 1 SATA bay up to 6TB, indoor. Includes a 1TB hard drive." },
  { n: "Hikvision DS-7608NXI-K1/8P AcuSense NVR", sec: "security", co: "hikvision", grp: "NVRs & Recorders", price: 539.99, img: "images/nvr-ds-7608nxi.png", spec: "8 channels · 8 PoE · records to 12MP · AcuSense", d: "8-channel AcuSense NVR supporting up to 12MP recording, with 8 PoE ports that power the cameras through the same cable." },

  // ----- Security Systems (CCTV) — Hikvision: cameras -----
  { n: "Hikvision DS-2CD1347G2-LUF ColorVu Turret Camera", sec: "security", co: "hikvision", grp: "Cameras", price: 179.99, img: "images/cam-ds-2cd1347.jpg", spec: "4MP ColorVu · 2.8mm · full-colour night vision · built-in mic", d: "4MP ColorVu turret camera with 2.8mm lens and built-in microphone — the camera in our ColorVu kits, sold on its own to add to a system or replace one." },
  { n: "Hikvision DS-2CD1147G2-LUF ColorVu Dome Camera", sec: "security", co: "hikvision", grp: "Cameras", price: 215.99, img: "images/cam-ds-2cd1147.png", spec: "4MP ColorVu · 2.8mm · full-colour night vision · IP67/IK08", d: "4MP ColorVu dome camera with 2.8mm lens, ColorVu night vision for full-colour pictures in low light, and a built-in microphone." },
  { n: "DS-2CD2343G0-I — 4MP IR Turret Camera", sec: "security", co: "hikvision", grp: "Cameras", price: 227.99, img: "images/cam-ds-2cd2343.png", spec: "4MP · 2.8mm F1.6 · EXIR IR 30m · True WDR · IP67", d: "4MP 2688×1520 at 30fps, 103° view, 120dB True WDR, microSD to 128GB, 3-axis adjustment, ONVIF, metal body." },
  { n: "ECI-T24F2 — 4MP IR Turret Camera", sec: "security", co: "hikvision", grp: "Cameras", price: 97.99, img: "images/cam-eci-t24f2.png", spec: "4MP · 2.8mm F2.0 · EXIR IR 30m · IP67", d: "4MP 2560×1440, 98° view, EXIR 2.0 IR 30m, built-in microphone, H.265+, PoE/12V, ONVIF, microSD, metal body." },
  { n: "ECI-D24F2 — 4MP IR Dome Camera", sec: "security", co: "hikvision", grp: "Cameras", price: 187.99, img: "images/cam-eci-d24f2.jpg", spec: "4MP · 2.8mm F1.6 · IR 30m · True WDR · IP67/IK10", d: "4MP 2688×1520 at 30fps, 103° view, 120dB True WDR, IP67 and IK10 vandal-proof dome." },
  { n: "ECT-T12F2 — 2MP Analog Turret Camera", sec: "security", co: "hikvision", grp: "Cameras", price: 55.99, img: "images/cam-ect-t12f2.jpg", spec: "2MP · 2.8mm · EXIR IR 20m · IP66", d: "2MP 1920×1080 at 30fps, 103° view, HD-TVI/CVI/AHD/CVBS over BNC, 12V, no PoE — the camera in our TurboHD analog kits." },

  // ----- Security Systems (CCTV) — Hikvision: accessories -----
  { n: "Hikvision DS-1275ZJ-SUS Pole Mount Bracket", sec: "security", co: "hikvision", grp: "Accessories", price: 71.99, img: "images/acc-ds-1275zj-pole.jpg", spec: "Stainless steel · fits poles 67–127mm", d: "Stainless steel pole mount bracket for fitting cameras to poles and posts — the right way to cover yards, lots and driveways." },
  { n: "Hikvision DS-1280ZJ-XS Junction Box", sec: "security", co: "hikvision", grp: "Accessories", price: 47.99, img: "images/acc-ds-1280zj-box.jpg", spec: "Aluminium alloy", d: "Aluminium alloy junction box for turret and dome cameras — keeps cable connections protected, dry and tidy." },

  // ----- Security Systems (CCTV) — Avigilon: Alta cloud cameras -----
  { n: "Avigilon H6A Dome 4 MP Alta 30-Day Cloud Camera", sec: "security", co: "avigilon", grp: "H6A Cameras", price: 1965.99, img: "images/av-h6a-dome-4mp.png", spec: "4MP · 2688×1520 · IR 50m · WDR up to 144dB · IP67/IK10", d: "Alta cloud dome camera with 30 days onboard storage, AdaptAI video and audio analytics, built-in microphone and 2× microSD up to 1.5TB.", note: "Price is hardware only — the Alta cloud subscription is not included." },
  { n: "Avigilon H6A Dome 6 MP Alta 120-Day Cloud Camera", sec: "security", co: "avigilon", grp: "H6A Cameras", price: 3905.99, img: "images/av-h6a-dome-6mp.png", spec: "6MP · 3328×1872 · IR 50m · WDR up to 144dB · IP67/IK10", d: "Alta cloud dome camera with 120 days onboard storage, AdaptAI video and audio analytics, built-in microphone and 2× microSD up to 1.5TB.", note: "Price is hardware only — the Alta cloud subscription is not included." },
  { n: "Avigilon H6A Bullet 4 MP Alta 60-Day Cloud Camera", sec: "security", co: "avigilon", grp: "H6A Cameras", price: 2681.99, img: "images/av-h6a-bullet-4mp.png", spec: "4MP · 2688×1520 · IR up to 70m · IP66/67/68 · IK10/11", d: "Alta cloud bullet camera with 60 days onboard storage, AdaptAI video and audio analytics, built-in microphone and 2× microSD.", note: "Price is hardware only — the Alta cloud subscription is not included." },
  { n: "Avigilon H6A Bullet 6 MP Alta 30-Day Cloud Camera", sec: "security", co: "avigilon", grp: "H6A Cameras", price: 2390.99, img: "images/av-h6a-bullet-6mp.png", spec: "6MP · 3328×1872 · IR up to 70m · IP66/67/68 · IK10/11", d: "Alta cloud bullet camera with 30 days onboard storage, AdaptAI video and audio analytics, built-in microphone and 2× microSD.", note: "Price is hardware only — the Alta cloud subscription is not included." },
  { n: "Avigilon H6A PTZ 4 MP Alta 30-Day Cloud Camera", sec: "security", co: "avigilon", grp: "H6A Cameras", price: 4881.99, img: "images/av-h6a-ptz-4mp.png", spec: "4MP · 30× optical zoom · 360° continuous pan · auto-tracking", d: "Alta cloud PTZ camera with 30 days retention, in-ceiling mount, 6.5–162.5mm lens, 300 presets and auto-tracking.", note: "Price is hardware only — the Alta cloud subscription is not included." },
  { n: "Avigilon H6A Dual Head 10 MP Alta 60-Day Cloud Camera", sec: "security", co: "avigilon", grp: "H6A Cameras", price: 3783.99, img: "images/av-h6a-dual-head.png", spec: "10MP · two 5MP sensors · one cable, one licence", d: "Two 5MP sensors in one housing — two lenses, one cable, one licence — for hallways, stairwells and L-shaped corridors, with built-in IR, microphone and AdaptAI analytics.", note: "Price is hardware only — the Alta cloud subscription is not included." },
  { n: "Avigilon H5A Multisensor 15 MP Camera", sec: "security", co: "avigilon", grp: "H5A Cameras", price: 5570.99, img: "images/av-h5a-multisensor.png", spec: "15MP · three 5MP sensors · up to 270° view · IP66/67 · IK10", d: "Three 5MP sensors cover up to 270° from one camera position, with next-generation analytics, true WDR 120dB and dual microSD. One camera covers what would normally take several." },
  { n: "Avigilon H6SL Dome 2 MP Alta 60-Day Cloud Camera Indoor", sec: "security", co: "avigilon", grp: "H6SL Cameras", price: 1334.99, img: "images/av-h6sl-dome-2mp-in.png", spec: "2MP · 1920×1080 · 3.4–10.5mm varifocal · IR 40m · IK10", d: "Alta cloud dome camera with 60 days onboard storage, indoor model, HDR 126dB and analytics, PoE powered.", note: "Price is hardware only — the Alta cloud subscription is not included." },
  { n: "Avigilon H6SL Dome 2 MP Alta 60-Day Cloud Camera Outdoor", sec: "security", co: "avigilon", grp: "H6SL Cameras", price: 1604.99, img: "images/av-h6sl-dome-2mp-out.png", spec: "2MP · 1920×1080 · 3.4–10.5mm varifocal · IR 30m · IP66/67 · IK10", d: "Alta cloud dome camera with 60 days onboard storage, outdoor model with NEMA 4X rating, HDR 126dB and analytics.", note: "Price is hardware only — the Alta cloud subscription is not included." },
  { n: "Avigilon H6SL Dome 5 MP Alta 60-Day Cloud Camera Indoor", sec: "security", co: "avigilon", grp: "H6SL Cameras", price: 1852.99, img: "images/av-h6sl-dome-5mp-in.png", spec: "5MP · 2592×1944 · 3.4–10.5mm lens · IR 30m · IK10", d: "Alta cloud dome camera with 60 days onboard storage, indoor model, HDR 130dB and analytics, PoE powered.", note: "Price is hardware only — the Alta cloud subscription is not included." },
  { n: "Avigilon H6SL Dome 5 MP Alta 60-Day Cloud Camera Outdoor", sec: "security", co: "avigilon", grp: "H6SL Cameras", price: 2091.99, img: "images/av-h6sl-dome-5mp-out.png", spec: "5MP · 2592×1944 · 3.4–10.5mm lens · IR 30m · IP66/67 · IK10", d: "Alta cloud dome camera with 60 days onboard storage, outdoor model with NEMA 4X rating, HDR 130dB and analytics.", note: "Price is hardware only — the Alta cloud subscription is not included." },

  // ----- Security Systems (CCTV) — Blink -----
  { n: "Blink Mini 2 - 1080p HD Indoor/Outdoor Plug-in Wi-Fi Security Camera, White", sec: "security", co: "blink", grp: "", price: 34.76, img: "images/cam-blink-mini-2.jpg", spec: "1080p HD · plug-in · Wi-Fi · indoor/outdoor", d: "A small plug-in security camera in white with clear 1080p HD video. It connects over Wi-Fi, so you can check your home from your phone." },
  { n: "Blink Outdoor 4 Wire-Free 1080p Security Camera System - 3-Pack (with Sync Module Core)", sec: "security", co: "blink", grp: "", price: 109.19, img: "images/cam-blink-outdoor-4.jpg", spec: "1080p · wire-free · battery powered · 3 cameras + Sync Module Core", d: "A wire-free security camera system with three 1080p HD cameras and a Sync Module Core. The cameras run on batteries, so you can place them outside without wires." },

  // ----- Security Systems (CCTV) — Ring -----
  { n: "Ring Doorbell (Wired) 2K - Speckled Grey", sec: "security", co: "ring", grp: "", price: 65.99, img: "images/cam-ring-doorbell.jpg", spec: "2K video doorbell · wired · Speckled Grey", d: "A video doorbell for your front door with clear 2K video — see who is there and talk to visitors from your phone." },

  // ----- Section 2: Phones & Accessories (no pictures in the store for these) -----
  { n: "iPhone 14 Phone Case (clear / silicone)", sec: "phones", grp: "", price: 20.39, i: "phone", spec: "Clear / silicone · slim fit", d: "Slim, flexible silicone case that shows off the phone while protecting it from scratches and everyday bumps. Precise cut-outs for buttons and ports." },
  { n: "iPhone 14 Tempered Glass Screen Protector (single pack, 6.1 inch)", sec: "phones", grp: "", price: 15.59, i: "phone", spec: "9H tempered glass · 6.1 inch · single pack", d: "9H hardness tempered glass resists scratches and everyday wear, with crystal-clear clarity, full touch sensitivity and bubble-free installation. Case-friendly fit." },
  { n: "Samsung Galaxy S24 Ultra Tempered Glass Screen Protector", sec: "phones", grp: "", price: 15.59, i: "phone", spec: "9H tempered glass · case-friendly fit", d: "9H hardness tempered glass resists scratches and everyday wear, with crystal-clear clarity, full touch sensitivity and bubble-free installation. Case-friendly fit." },

  // ----- Section 3: Computers & Accessories (no pictures in the store for these) -----
  { n: "SanDisk Ultra Flair 128GB USB 3.0 Flash Drive", sec: "computers", grp: "", price: 47.99, i: "db", spec: "128GB · USB 3.0 · up to 150 MB/s · metal casing", d: "High-speed USB 3.0 storage with read speeds up to 150 MB/s, durable metal casing, and plug-and-play use with Windows and Mac computers." },
  { n: "SanDisk Ultra Flair 64GB USB 3.0 Flash Drive", sec: "computers", grp: "", price: 32.39, i: "db", spec: "64GB · USB 3.0 · up to 150 MB/s · metal casing", d: "High-speed USB 3.0 storage with read speeds up to 150 MB/s, durable metal casing, and plug-and-play use with Windows and Mac computers." },
  { n: "HDMI Cable 2m (4K, HDMI 2.1)", sec: "computers", grp: "", price: 33.59, i: "monitor", spec: "2m · 4K · HDMI 2.1", d: "High-speed HDMI 2.1 cable for 4K TVs, monitors, game consoles and home theatre, with a 2 metre length for flexible setup." },

  // ----- Section 4: Network Accessories -----
  { n: "Cat6 Ethernet Cable 10m", sec: "network", grp: "", price: 29.99, i: "wifi", spec: "10m · Category 6", d: "High-speed Category 6 network cable for wired internet, routers, switches and computers, with a 10 metre length for home and office setups." },
  { n: "TP-Link Archer T3U Plus AC1300 High Gain Wireless Dual Band USB Adapter", sec: "network", grp: "", price: 32.40, img: "images/net-tplink-t3u-plus.jpg", spec: "AC1300 · 867 Mbps (5GHz) + 400 Mbps (2.4GHz) · USB 3.0", d: "High gain wireless dual band USB adapter with MU-MIMO and a high gain antenna — a quick way to give a computer fast dual-band Wi-Fi." },

  // ----- Section 6: Home Tech Gadgets -----
  { n: "Amazon Echo Dot (5th Gen) Smart Speaker with Alexa", sec: "gadgets", grp: "", price: 47.99, img: "images/gadget-echo-dot.jpg", spec: "Smart speaker with Alexa", d: "A small smart speaker with Alexa — ask it to play music, tell you the weather, set timers or answer questions. Small enough to fit anywhere in your home." },
  { n: "Amazon Fire TV Stick HD (newest model)", sec: "gadgets", grp: "", price: 27.59, img: "images/gadget-fire-tv-stick.jpg", spec: "HD streaming · Alexa Voice Remote", d: "A small media streamer that plugs into your TV and lets you watch your favourite shows and movies, with an Alexa Voice Remote to search and control by voice." },
  { n: "Apple AirPods 4", sec: "gadgets", grp: "", price: 118.80, img: "images/gadget-airpods-4.jpg", spec: "Wireless earbuds · USB-C charging case", d: "Wireless earbuds that are light and comfortable to wear. They connect easily to your Apple devices, and the USB-C charging case keeps them ready to use." },
  { n: "Apple AirTag (2nd Generation) Bluetooth Item Tracker - 1 Pack, White", sec: "gadgets", grp: "", price: 46.79, img: "images/gadget-airtag.webp", spec: "Bluetooth tracker · Precision Finding · 1 pack", d: "A small white Bluetooth tracker. Attach it to your keys, bag or wallet, and use Precision Finding to find your things when they go missing." },
  { n: "JBL Go 4 Portable Bluetooth Speaker - Black", sec: "gadgets", grp: "", price: 47.98, img: "images/gadget-jbl-go-4.jpg", spec: "Portable Bluetooth speaker · black", d: "A small portable Bluetooth speaker in black — easy to carry with you, and it plays your music clearly at home, travelling or outside." },

  // ----- Section 7: Recommended Tech -----
  { n: "Anker Nano Charger 47W 2-Port GaN USB-C Charger (Nano 3) - Black", sec: "recommended", grp: "", price: 38.39, i: "plug", spec: "47W · 2 × USB-C · GaN", d: "A small black wall charger with two USB-C ports. It can charge two devices at once, and it is small enough to take with you — handy for your phone, tablet and other USB-C devices." },
  { n: "Anker Nano Pro 20W USB-C Wall Charger", sec: "recommended", grp: "", price: 20.39, i: "plug", spec: "20W · USB-C", d: "Compact 20W USB-C charger for fast charging compatible phones, tablets and other USB-C devices. USB-C cable sold separately." },
  { n: "Anker USB-C to USB-C Cable 1m", sec: "recommended", grp: "", price: 21.59, i: "plug", spec: "1m · USB-C to USB-C", d: "Durable braided-style charging and data cable for USB-C devices, supporting fast charging and high-speed data transfer. 1 metre length for everyday use." },
  { n: "LOGiiX Flat Flex Pro (15cm) 240W USB-C to USB-C", sec: "recommended", grp: "", price: 32.40, img: "images/rec-logiix-usbc-usbc.png", spec: "15cm · 240W · USB-C 4.0 · 40Gbps · 8K HDR", d: "A 15cm (0.5ft) flat USB-C to USB-C cable with up to 40Gbps data transfer, 8K HDR at 60Hz, and up to 240W USB PD fast charging." },
  { n: "LOGiiX Flat Flex Pro (15cm) USB-A to USB-C", sec: "recommended", grp: "", price: 23.99, img: "images/rec-logiix-usba-usbc.png", spec: "15cm · USB 3.2 Gen 2 · 10Gbps", d: "A 15cm (0.5ft) USB-A to USB-C flat cable with up to 10Gbps data transfer and a flat, tangle-resistant design." },

// ----- Section 7: Tools -----
{ n: "Klein Tools MM325 Manual-Ranging Digital Multimeter", sec: "tools", grp: "", price: 53.99, img: "https://media.kleintools.io/images/resized/100x100/klein/mm325_b.jpg", spec: "600V AC/DC · 10A · 2MΩ · CAT III", d: "Manual-ranging digital multimeter with continuity and diode testing, True RMS and a backlit display." },
{ n: "Milwaukee 48-22-3074 Ratcheting Pass-Through Crimper & Stripper", sec: "tools", grp: "", price: 68.39, img: "https://images.homedepot.ca/productimages/p_1001866075.jpg", spec: "RJ22 · RJ11 · RJ45 pass-through", d: "Ratcheting pass-through crimper and stripper with built-in cutter for network cable work." },
{ n: "Klein Tools VDV526-200 LAN Scout Jr. 2", sec: "tools", grp: "", price: 92.39, img: "https://media.kleintools.io/images/resized/100x100/klein/vdv526200.jpg", spec: "CAT5e · CAT6 · CAT6A · wiremap · tone", d: "LAN tester with wiremap testing, fault detection, tone generator and remote." },
{ n: "Commercial Electric CE180406 8 in. Diagonal Pliers", sec: "tools", grp: "", price: 17.98, img: "https://images.homedepot.ca/productimages/p_1001633952.jpg", spec: "8 in. · short jaws · high leverage · tether hole", d: "Diagonal cutting pliers with short jaws for close cutting and a high-leverage design." },

  // ----- Section 8: Digital Ebooks (shown in the Ebooks section below) -----
  { n: "CCTV Business Starter Bundle", sec: "ebooks", grp: "", price: 69.00, img: "images/book-cctv-business.jpg", spec: "Digital ebook bundle", d: "A digital bundle to help start a CCTV installation business in Canada — a 45-page ebook, templates and five printable field sheets for site surveys, quotes and handover." },
  { n: "Avigilon Cameras — A Quick Guide to Selecting Your Avigilon Security System", sec: "ebooks", grp: "", price: 50.00, img: "images/book-avigilon-guide.jpg", spec: "Digital ebook · 27 pages", d: "A colourful 27-page guide to Avigilon security cameras — the company, the Alta cloud cameras and the Unity on-premise system, how to choose the right cameras and recorder, and all 38 Avigilon products with pictures, model numbers and specifications." },
  { n: "Off-Grid Solar Sizing Toolkit", sec: "ebooks", grp: "", price: 39.00, img: "images/book-offgrid-solar.jpg", spec: "Digital ebook + sizing calculator", d: "A digital ebook and solar sizing calculator for sizing panels, batteries and parts for Canadian cabins, RVs and off-grid homes, built for Canadian winter conditions." },
  { n: "Learn CCTV Book", sec: "ebooks", grp: "", price: 14.99, img: "images/book-learn-cctv.jpg", spec: "Digital ebook", d: "A digital book about CCTV installation, covering camera types, DVR/NVR systems, cabling, setup and troubleshooting, with a comparison of 35 camera brands and Canadian legal guidance." },
  { n: "Intercommunication Systems Guide", sec: "ebooks", grp: "", price: 9.99, img: "images/book-intercom.jpg", spec: "Digital ebook", d: "A digital guide to intercommunication systems, covering wired, wireless, video and apartment systems, PABX, wiring and installation, with a chapter on intercommunication in Canada." },
  { n: "Solar PV Installation", sec: "ebooks", grp: "", price: 9.99, img: "images/book-solar-pv.jpg", spec: "Digital ebook", d: "A digital guide to solar PV installation, covering panels, inverters, batteries and charge controllers, system sizing and step-by-step installation, with Canadian code and winter guidance." },
  { n: "Hikvision Cameras & NVRs Magazine", sec: "ebooks", grp: "", price: 5.00, img: "images/book-hikvision-magazine.jpg", spec: "Digital magazine · 108 pages", d: "A 108-page digital magazine about Hikvision cameras and NVRs, with 41 cameras and recorders verified against official datasheets and organized by generation, plus a plain-English model-number decoder." }
];

// Build the HTML for one product card
function productCard(item) {
  // The top of the card: the store photo, or an icon when the
  // store has no picture for this product
  var topPart;
  if (item.img) {
    topPart = '<div class="imgwrap"><img src="' + item.img + '" alt="' + item.n + '" loading="lazy" /></div>';
  } else {
    topPart = '<div class="imgwrap noimg">' + icons[item.i] + '</div>';
  }

  // The label on the card: the company and group for CCTV
  // products, the group name for the rest, or the section name
  var label;
  if (item.co) {
    label = companyName(item.co);
    if (item.grp !== "") {
      label = label + " · " + item.grp;
    }
  } else if (item.grp !== "") {
    label = item.grp;
  } else {
    label = sectionShort(item.sec);
  }

  // An extra note line, when the product has one
  var notePart = "";
  if (item.note) {
    notePart = '<p class="note">' + item.note + '</p>';
  }

  return '<article class="prod">'
    + topPart
    + '<div class="body">'
    + '<span class="cat">' + label + '</span>'
    + '<h3>' + item.n + '</h3>'
    + '<p class="spec">' + item.spec + '</p>'
    + '<p class="d">' + item.d + '</p>'
    + notePart
    + '<div class="buy"><span class="price">' + money(item.price) + '<small>CAD</small></span>'
    + '<a class="btn btn-teal btn-sm" href="mailto:Aizbankstech@gmail.com?subject=' + encodeURIComponent("Order - " + item.n) + '">Order by Email</a></div>'
    + '</div></article>';
}

// Count the products in one section
function countInSection(secId) {
  var count = 0;
  for (var i = 0; i < products.length; i++) {
    if (products[i].sec === secId) {
      count = count + 1;
    }
  }
  return count;
}

// Collect the products of one company, in page order
function productsInCompany(coId) {
  var list = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i].co === coId) {
      list.push(products[i]);
    }
  }
  return list;
}

// Build the product grids for a list of products, starting a
// new grid each time the group heading changes.
// tag = the heading tag for the group titles ("h4" or "h5")
function groupedGrids(list, tag) {
  var html = "";
  var lastGrp = null;
  for (var i = 0; i < list.length; i++) {
    if (list[i].grp !== lastGrp) {
      if (lastGrp !== null) {
        html = html + '</div>';
      }
      if (list[i].grp !== "") {
        html = html + '<' + tag + ' class="grp-title">' + list[i].grp + '</' + tag + '>';
      }
      html = html + '<div class="prod-grid">';
      lastGrp = list[i].grp;
    }
    html = html + productCard(list[i]);
  }
  if (list.length > 0) {
    html = html + '</div>';
  }
  return html;
}

// Build the inside of the Security Systems section: first the
// company tiles (tap one to jump to that company), then one
// block per company with its products in their groups.
// Companies with no products yet show "Coming soon".
function securityHtml() {
  var html = "";

  // The company tiles
  html = html + '<div class="co-grid">';
  for (var t = 0; t < companies.length; t++) {
    var tileCo = companies[t];
    var tileCount = productsInCompany(tileCo.id).length;
    html = html
      + '<a class="co-tile" href="#co-' + tileCo.id + '"><h4>' + tileCo.name + '</h4>'
      + '<p>' + (tileCount > 0 ? tileCount + (tileCount === 1 ? " product" : " products") : "Coming soon — no products yet") + '</p>'
      + '<span class="go">' + (tileCount > 0 ? "See the products ↓" : "Coming soon") + '</span></a>';
  }
  html = html + '</div>';

  // One block per company
  for (var b = 0; b < companies.length; b++) {
    var comp = companies[b];
    var list = productsInCompany(comp.id);
    html = html
      + '<div class="co-block" id="co-' + comp.id + '">'
      + '<div class="co-head"><h4>' + comp.name + '</h4>'
      + '<span class="cat-count">' + (list.length > 0 ? list.length + (list.length === 1 ? " product" : " products") : "Coming soon") + '</span></div>';
    if (comp.blurb !== "") {
      html = html + '<p class="cat-blurb">' + comp.blurb + '</p>';
    }
    if (list.length === 0) {
      html = html
        + '<div class="coming-soon"><b>Coming soon — no products yet</b>'
        + 'We do not sell ' + comp.name + ' products yet. This company section is here, ready for when they arrive.</div>';
    } else {
      html = html + groupedGrids(list, "h5");
    }
    html = html + '</div>';
  }
  return html;
}

// Show the products section by section, the same way the
// store's home page is organised. Security Systems is built
// by company (see securityHtml above). The ebooks get their
// own section further down the page, so they are skipped here.
var sectionsHtml = "";
var shopCount = 0;
for (var si = 0; si < sections.length; si++) {
  var sec = sections[si];
  if (sec.id === "ebooks") {
    continue;
  }

  var secCount = countInSection(sec.id);
  shopCount = shopCount + secCount;

  sectionsHtml = sectionsHtml
    + '<div class="cat-block" id="sec-' + sec.id + '">'
    + '<div class="cat-head"><h3>' + sec.title + '</h3>'
    + '<span class="cat-count">' + (secCount > 0 ? secCount + (secCount === 1 ? " product" : " products") : "Coming soon") + '</span></div>'
    + '<p class="cat-blurb">' + sec.blurb + '</p>';

  if (sec.id === "security") {
    // Security Systems: companies first, products inside them
    sectionsHtml = sectionsHtml + securityHtml();
  } else if (secCount === 0) {
    // A section with nothing in the store yet
    sectionsHtml = sectionsHtml
      + '<div class="coming-soon"><b>Coming soon</b>'
      + 'There are no products in this section of the store yet. Email us at Aizbankstech@gmail.com and tell us what tool you are looking for — we will check stock for you.</div>';
  } else {
    // The section's products, grouped under their headings
    var secList = [];
    for (var li = 0; li < products.length; li++) {
      if (products[li].sec === sec.id) {
        secList.push(products[li]);
      }
    }
    sectionsHtml = sectionsHtml + groupedGrids(secList, "h4");
  }

  sectionsHtml = sectionsHtml + '</div>';
}
document.getElementById("prodSections").innerHTML = sectionsHtml;
document.getElementById("prodCount").textContent = "Showing all " + products.length + " products from the Aizbankstech store — " + shopCount + " in the sections above, and " + (products.length - shopCount) + " digital ebooks in the Ebooks section below.";

// ---------- The ebooks section ----------
// The same book cards, with the real cover picture from the store
var bookCards = "";
for (var bk = 0; bk < products.length; bk++) {
  var book = products[bk];
  if (book.sec !== "ebooks") {
    continue;
  }
  bookCards = bookCards
    + '<article class="book">'
    + '<div class="cover-img"><img src="' + book.img + '" alt="Cover of ' + book.n + '" loading="lazy" /></div>'
    + '<h3>' + book.n + '</h3>'
    + '<p class="d">' + book.d + '</p>'
    + '<div class="row"><span class="price">' + money(book.price) + '<small>CAD · digital download</small></span>'
    + '<a class="btn btn-navy btn-sm" href="https://payhip.com/Aizbankstech" target="_blank" rel="noopener">Buy on Payhip</a></div>'
    + '</article>';
}
document.getElementById("bookGrid").innerHTML = bookCards;

// ============================================================
// PART 3: The quote form dropdown
// Fill the "What do you need?" dropdown with the services,
// then the products, then "Something else"
// ============================================================
var quoteSelect = document.getElementById("qService");
var optionsHtml = "";
for (var o = 0; o < services.length; o++) {
  optionsHtml = optionsHtml + '<option value="' + services[o].t + '">' + services[o].t + '</option>';
}
// The products, grouped under their section names
for (var gs = 0; gs < sections.length; gs++) {
  optionsHtml = optionsHtml + '<optgroup label="' + sections[gs].title + '">';
  for (var q = 0; q < products.length; q++) {
    if (products[q].sec === sections[gs].id) {
      optionsHtml = optionsHtml + '<option value="' + products[q].n + '">' + products[q].n + '</option>';
    }
  }
  optionsHtml = optionsHtml + '</optgroup>';
}
optionsHtml = optionsHtml + '<option value="Something else">Something else</option>';
quoteSelect.innerHTML = optionsHtml;

// ============================================================
// PART 4: The CCTV quote calculator
// All the maths runs here, in the visitor's browser.
// No server and no Python is needed for calculations.
// ============================================================
var kitPrices = { none: 0, k4: 839.99, k8: 1199.99, k16: 2343.99 };
var kitCameras = { none: 0, k4: 4, k8: 6, k16: 12 };
var kitChannels = { none: 0, k4: 4, k8: 8, k16: 16 };
var kitNames = {
  none: "",
  k4: "4-Channel ColorVu Kit (EKI-K41T44C) - 4 cameras included",
  k8: "8-Channel ColorVu Kit (EKI-K82T46C) - 6 cameras included",
  k16: "16-Channel ColorVu Kit (EKI-K164T412C) - 12 cameras included"
};
var turretPrice = 179.99;
var domePrice = 215.99;
var nvrPrice = 539.99;

// Read a number box and return a safe number between 0 and 32
function readQuantity(id) {
  var value = parseInt(document.getElementById(id).value, 10);
  if (isNaN(value) || value < 0) {
    value = 0;
  }
  if (value > 32) {
    value = 32;
  }
  return value;
}

// Work out the estimate and show it on the page
function calculateQuote() {
  var kitChoice = document.getElementById("calcKit").value;
  var turrets = readQuantity("calcTurret");
  var domes = readQuantity("calcDome");
  var nvrTicked = document.getElementById("calcNvr").checked;
  var nvrBox = document.getElementById("calcNvr");
  var nvrNote = document.getElementById("nvrNote");

  var lines = [];        // each line is [text, amount]
  var total = 0;
  var totalCameras = 0;

  // Step 1: the kit, if one was picked
  if (kitPrices[kitChoice] > 0) {
    lines.push([kitNames[kitChoice], kitPrices[kitChoice]]);
    total = total + kitPrices[kitChoice];
    totalCameras = totalCameras + kitCameras[kitChoice];
    nvrBox.disabled = true;
    nvrNote.textContent = "Already included in the kit - no separate recorder needed.";
  } else {
    nvrBox.disabled = false;
    nvrNote.textContent = "Needed if you build your own system without a kit.";
  }

  // Step 2: any extra cameras
  if (turrets > 0) {
    lines.push(["Turret camera DS-2CD1347G2-LUF x " + turrets, turrets * turretPrice]);
    total = total + turrets * turretPrice;
    totalCameras = totalCameras + turrets;
  }
  if (domes > 0) {
    lines.push(["Dome camera DS-2CD1147G2-LUF x " + domes, domes * domePrice]);
    total = total + domes * domePrice;
    totalCameras = totalCameras + domes;
  }

  // Step 3: the recorder, only when there is no kit
  if (kitPrices[kitChoice] === 0 && nvrTicked) {
    lines.push(["Recorder DS-7608NXI-K1/8P (8-channel PoE)", nvrPrice]);
    total = total + nvrPrice;
  }

  // Show the lines of the estimate
  var linesHtml = "";
  if (lines.length === 0) {
    linesHtml = '<p class="calc-empty">Choose a kit or add cameras to see your estimate.</p>';
  } else {
    for (var l = 0; l < lines.length; l++) {
      linesHtml = linesHtml + '<div class="calc-line"><span>' + lines[l][0] + '</span><span>' + money(lines[l][1]) + '</span></div>';
    }
  }
  document.getElementById("calcLines").innerHTML = linesHtml;
  document.getElementById("calcTotal").textContent = money(total);

  // Show a warning if the cameras do not fit the recorder
  var warning = "";
  if (kitChannels[kitChoice] > 0 && totalCameras > kitChannels[kitChoice]) {
    warning = "That's " + totalCameras + " cameras on a " + kitChannels[kitChoice] + "-channel kit - the extra cameras need a bigger recorder. Email us the estimate and we'll size the right one.";
  } else if (kitPrices[kitChoice] === 0 && nvrTicked && totalCameras > 8) {
    warning = "That's " + totalCameras + " cameras on an 8-channel recorder - you'll need a 16-channel recorder instead. Email us the estimate and we'll price it.";
  } else if (kitPrices[kitChoice] === 0 && totalCameras > 0 && !nvrTicked) {
    warning = "Cameras need a recorder to record - tick the recorder box, or pick a complete kit which includes one.";
  }
  var warnBox = document.getElementById("calcWarn");
  warnBox.textContent = warning;
  warnBox.style.display = warning ? "block" : "none";

  // Put the estimate into the "Email Me This Quote" button
  var bodyText = "Hi Aizbankstech,\n\nHere is the CCTV estimate from the calculator on aizbankstech.ca:\n\n";
  if (lines.length === 0) {
    bodyText = bodyText + "(nothing selected yet)";
  } else {
    for (var m = 0; m < lines.length; m++) {
      bodyText = bodyText + "- " + lines[m][0] + " - " + money(lines[m][1]) + "\n";
    }
  }
  bodyText = bodyText + "\nEstimated total: " + money(total) + " CAD (before tax)\n\nMy name:\nProperty address / type:\nAnything else:";
  document.getElementById("calcEmail").href = "mailto:Aizbankstech@gmail.com?subject="
    + encodeURIComponent("CCTV quote - website calculator")
    + "&body=" + encodeURIComponent(bodyText);
}

// Run the calculator again every time anything changes
document.getElementById("calcKit").addEventListener("change", calculateQuote);
document.getElementById("calcTurret").addEventListener("input", calculateQuote);
document.getElementById("calcDome").addEventListener("input", calculateQuote);
document.getElementById("calcNvr").addEventListener("change", calculateQuote);

// Run it once when the page loads
calculateQuote();

// ============================================================
// PART 5: The mobile menu button
// On a phone the menu hides; this button opens and closes it
// ============================================================
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

function toggleMenu() {
  var isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
}
menuBtn.addEventListener("click", toggleMenu);

// Close the menu after a link is tapped
var navAnchors = navLinks.getElementsByTagName("a");
for (var a = 0; a < navAnchors.length; a++) {
  navAnchors[a].addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
}

// ============================================================
// PART 6: The quote form at the bottom of the page
// The form does not save anything. It builds an email with
// the visitor's answers and opens their email app.
// ============================================================
function sendQuoteRequest(event) {
  event.preventDefault();

  var name = document.getElementById("qName").value.trim();
  var email = document.getElementById("qEmail").value.trim();
  var service = document.getElementById("qService").value;
  var message = document.getElementById("qMsg").value.trim();
  var msgBox = document.getElementById("formMsg");

  // Check the boxes are filled in
  if (!name || !email || !message || email.indexOf("@") < 1) {
    msgBox.style.display = "block";
    msgBox.textContent = "Please fill in your name, a valid email, and a few words about the job first.";
    return;
  }

  // Build the email and open the visitor's email app
  var subject = "Quote request - " + service;
  var body = "Name: " + name + "\nEmail: " + email + "\nService / product: " + service + "\n\n" + message;
  window.location.href = "mailto:Aizbankstech@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

  msgBox.style.display = "block";
  msgBox.textContent = "Your email app should now open with the quote request ready - just press Send there. If nothing opened, email us directly at Aizbankstech@gmail.com.";
}
document.getElementById("quoteForm").addEventListener("submit", sendQuoteRequest);

// ============================================================
// PART 7: The year in the footer
// Always shows the current year, no need to edit it by hand
// ============================================================
document.getElementById("year").textContent = new Date().getFullYear();
