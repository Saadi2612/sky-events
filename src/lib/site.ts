/**
 * Sky Events — site content.
 * Copy is lifted or adapted from skyevents.pk. Voice follows the extracted
 * system: neutral, declarative, third-person where possible.
 */

export const site = {
  name: "Sky Events",
  tagline: "Bespoke Luxury Events",
  description:
    "Premium event planning & management for corporate, weddings, and interiors. We turn ideas into immersive experiences.",
  url: "https://skyevents.pk",
  email: "info@skyevents.pk",
  phone: "+92 332 9999045",
  phoneHref: "+923329999045",
  address: {
    line1: "34-S Main Boulevard, Block K",
    line2: "Gulberg, Lahore, 54660",
    full: "34-S Main Boulevard, Block K Gulberg, Lahore, 54660",
  },
  social: [
    { label: "Instagram", href: "https://instagram.com/skyevents.pk" },
    { label: "LinkedIn", href: "https://linkedin.com/company/skyevents-pk" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
] as const;

/* -------------------------------------------------------------------------
   Home — what we do
   ------------------------------------------------------------------------- */

export const pillars = [
  {
    index: "01",
    title: "Corporate Events",
    body: "Product launches, conferences, galas — precision-managed from concept to applause.",
    href: "/services#corporate",
  },
  {
    index: "02",
    title: "Designer Weddings",
    body: "Bespoke decor, immersive lighting, flawless coordination — memories that linger.",
    href: "/services#weddings",
  },
  {
    index: "03",
    title: "Architecture & Interiors",
    body: "Elegant, functional interiors with material boards and 3D renders for clarity.",
    href: "/services#interiors",
  },
] as const;

/* -------------------------------------------------------------------------
   Home — process
   ------------------------------------------------------------------------- */

export const process = [
  {
    step: "01",
    title: "Brief",
    body: "Objectives, guest profile, venue constraints and budget are set on the table before a single sketch is made.",
  },
  {
    step: "02",
    title: "Concept",
    body: "The Conceptualizer & Visualizer team returns mood boards, material palettes and a written narrative for the night.",
  },
  {
    step: "03",
    title: "Preview",
    body: "Photo-real 3D renders and walkthroughs. The experience is approved on screen before anything is built.",
  },
  {
    step: "04",
    title: "Delivery",
    body: "Fabrication, load-in, rehearsal and show-calling. Timeline and budget held under on-site supervision.",
  },
] as const;

/* -------------------------------------------------------------------------
   Services
   ------------------------------------------------------------------------- */

export const services = [
  {
    id: "corporate",
    index: "01",
    title: "Corporate Events",
    lede: "Brand moments engineered to run on schedule and photograph well.",
    items: [
      "Conferences & seminars",
      "Product launches & exhibitions",
      "Multinational brand activations",
      "Annual galas & award ceremonies",
      "Team building & corporate retreats",
    ],
    image: "/assets/portfolio/launch-of-indigo-saloon/11.webp",
  },
  {
    id: "weddings",
    index: "02",
    title: "Weddings & Social Celebrations",
    lede: "End-to-end production for the events a family remembers for decades.",
    items: [
      "End-to-end wedding planning",
      "Elegant décor & thematic design",
      "Luxury catering & hospitality",
      "Photography, cinematography & entertainment",
      "Destination weddings in Pakistan & abroad",
    ],
    image: "/assets/portfolio/celestial-radiance/1.webp",
  },
  {
    id: "productions",
    index: "03",
    title: "Special Productions & Entertainment",
    lede: "Stage, sound and talent handled as one production, not three vendors.",
    items: [
      "Concerts & live shows",
      "Fashion shows & cultural nights",
      "Celebrity engagements & VIP hospitality",
      "Charity & fundraising galas",
    ],
    image: "/assets/portfolio/ali-zafars-concert/1.webp",
  },
  {
    id: "interiors",
    index: "04",
    title: "Architecture & Interior Design",
    lede: "Permanent spaces designed with the same rigour as a one-night set.",
    items: [
      "Spatial planning, concept & mood boards",
      "Material & finishes curation",
      "Lighting design for ambiance & stage",
      "3D modelling, photorealistic renders & walkthroughs",
      "Custom furniture, joinery & signage",
      "On-site supervision, QA/QC & HSE compliance",
      "Turnkey execution with timeline & budget control",
    ],
    image: "/assets/portfolio/launch-of-hadiqa-kiani-salon/4.webp",
  },
] as const;

/* -------------------------------------------------------------------------
   About
   ------------------------------------------------------------------------- */

export const story = [
  "Sky Events works in the premium segment, focused on large-scale weddings and social events. The studio offers originality, sophistication, and an upstanding reputation for accuracy, quality, and uniqueness.",
  "More than fifty in-house and outsourced specialists — decorators, designers, florists and architects — collaborate on every production, executing world-class celebrations across Pakistan and abroad.",
];

export const stats = [
  { figure: "50+", label: "In-house & outsourced specialists" },
  { figure: "19", label: "Productions in the public portfolio" },
  { figure: "3", label: "Disciplines under one roof" },
  { figure: "1", label: "Team, from concept to load-out" },
] as const;

export const values = [
  { title: "Creativity", body: "Designing unique, memorable experiences." },
  { title: "Innovation", body: "Blending tradition with modern global trends." },
  {
    title: "Excellence",
    body: "Delivering precision and quality in every detail.",
  },
  { title: "Client Centricity", body: "Your vision is our blueprint." },
  {
    title: "Integrity",
    body: "Building trust through transparency and commitment.",
  },
] as const;

/* -------------------------------------------------------------------------
   Contact form
   ------------------------------------------------------------------------- */

export const serviceOptions = [
  "Corporate Events",
  "Weddings & Luxury Interior Design",
  "3D Concept/Visualization",
] as const;

export const budgetOptions = [
  "Undisclosed",
  "PKR 0.5–1.0M",
  "PKR 1.0–2.5M",
  "PKR 2.5–5.0M",
  "PKR 5.0M+",
] as const;

/* Client logos scraped from skyevents.pk — 15 marks, unnamed on the source
   site, so they stay unlabelled here too. */
export const clientLogos = Array.from(
  { length: 15 },
  (_, i) => `/assets/clients/${i + 1}.webp`,
);
