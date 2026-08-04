/**
 * Portfolio index. Titles and image sets are taken from skyevents.pk; the
 * source site groups its work as Corporate / Weddings / Interiors, so the
 * same three filters are kept here.
 *
 * Images live at /assets/portfolio/<slug>/<n>.webp, numbered from 1.
 */

export const categories = ["Weddings", "Corporate", "Interiors"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  category: Category;
  /** Number of frames in /assets/portfolio/<slug>/ */
  shots: number;
  /** One line describing what the set shows. */
  blurb: string;
  /** Frame to use as the cover when 1.webp is not the strongest image. */
  cover?: number;
};

export const projects: Project[] = [
  {
    slug: "ali-zafars-concert",
    title: "Ali Zafar's Concert",
    category: "Corporate",
    shots: 5,
    blurb: "Main stage, truss rig and crowd-facing lighting for a live show.",
  },
  {
    slug: "havis-concert",
    title: "Havi's Concert",
    category: "Corporate",
    shots: 4,
    blurb: "Compact production build with a saturated wash and layered haze.",
  },
  {
    slug: "launch-of-hadiqa-kiani-salon",
    title: "Launch of Hadiqa Kiani Salon",
    category: "Interiors",
    shots: 5,
    // Frame 1 is the ribbon cut; frame 4 actually shows the finished salon.
    cover: 4,
    blurb: "Salon interior and launch-night dressing delivered as one scheme.",
  },
  {
    slug: "launch-of-indigo-saloon",
    title: "Launch of Indigo Saloon",
    category: "Interiors",
    shots: 11,
    // Frame 1 is a phone screenshot; frame 2 carries the branded wall.
    cover: 2,
    blurb:
      "Spatial planning, joinery and signage carried through to opening night.",
  },
  {
    slug: "blush-and-bloom-serenity",
    title: "Blush & Bloom Serenity",
    category: "Weddings",
    shots: 7,
    blurb: "A soft floral palette held together by symmetry and low light.",
  },
  {
    slug: "celestial-radiance",
    title: "Celestial Radiance",
    category: "Weddings",
    shots: 5,
    blurb: "Suspended light and a mirrored aisle under a full canopy build.",
  },
  {
    slug: "crimson-majesty",
    title: "Crimson Majesty",
    category: "Weddings",
    shots: 5,
    blurb: "Deep reds, heavy drape and a raised stage as the room's anchor.",
  },
  {
    slug: "crystal-and-ivory",
    title: "Crystal & Ivory",
    category: "Weddings",
    shots: 5,
    blurb: "Glass, ivory florals and a restrained palette across the hall.",
  },
  {
    slug: "enchanted-elegance",
    title: "Enchanted Elegance",
    category: "Weddings",
    shots: 8,
    blurb: "Garden staging with structural florals and a lit walkway.",
  },
  {
    slug: "eternal-elegance",
    title: "Eternal Elegance",
    category: "Weddings",
    shots: 7,
    blurb: "Classical detailing, tall arrangements and a formal seating plan.",
  },
  {
    slug: "marwari-majesty",
    title: "Marwari Majesty",
    category: "Weddings",
    shots: 6,
    blurb: "Traditional motifs rebuilt at scale in a contemporary set.",
  },
  {
    slug: "mawra-hocane-mehndi",
    title: "Mawra Hocane Mehndi",
    category: "Weddings",
    shots: 4,
    blurb: "High-colour mehndi staging built for movement and cameras.",
  },
  {
    slug: "mawra-hocane-nikha",
    title: "Mawra Hocane Nikah",
    category: "Weddings",
    shots: 5,
    blurb: "A quieter ceremony set: pale florals, close seating, warm light.",
  },
  {
    slug: "midnight-opulence",
    title: "Midnight Opulence",
    category: "Weddings",
    shots: 5,
    blurb: "Dark ground with metallic accents and a tightly focused stage.",
  },
  {
    slug: "opulent-blossom",
    title: "Opulent Blossom",
    category: "Weddings",
    shots: 5,
    blurb: "Dense floral ceiling work over a long banquet arrangement.",
  },
  {
    slug: "orchid-and-marigold-affair",
    title: "Orchid & Marigold Affair",
    category: "Weddings",
    shots: 5,
    blurb: "Orchid and marigold worked together across drape and tablescape.",
  },
  {
    slug: "regal-grandeur",
    title: "Regal Grandeur",
    category: "Weddings",
    shots: 4,
    blurb: "Formal proportions, gilded detailing and a processional aisle.",
  },
  {
    slug: "starlight-serenade",
    title: "Starlight Serenade",
    category: "Weddings",
    shots: 6,
    blurb: "Point-source lighting read as a night sky over the dance floor.",
  },
  {
    slug: "whispering-luxe",
    title: "Whispering Luxe",
    category: "Weddings",
    shots: 5,
    blurb: "Muted textures and sculptural florals in a pared-back room.",
  },
];

export function projectImages(p: Project): string[] {
  return Array.from(
    { length: p.shots },
    (_, i) => `/assets/portfolio/${p.slug}/${i + 1}.webp`,
  );
}

export function coverImage(p: Project): string {
  return `/assets/portfolio/${p.slug}/${p.cover ?? 1}.webp`;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Hand-picked cover set for the home page "Featured Work" strip.
    Five: one wide plate, one offset portrait, then a full row of three. */
export const featuredSlugs = [
  "celestial-radiance",
  "midnight-opulence",
  "ali-zafars-concert",
  "opulent-blossom",
  "marwari-majesty",
] as const;
