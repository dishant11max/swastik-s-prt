export interface CategorySubLink {
  label: string;
  href: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  code: string;
  descriptor: string;
  image?: string;
  imageAlt: string;
  theme: "foliage" | "olive";
  subLinks: [CategorySubLink, CategorySubLink, CategorySubLink, CategorySubLink];
}

export const CATEGORIES: Category[] = [
  {
    id: "cat-01",
    slug: "locks",
    name: "Locks & Security",
    code: "CAT-LK-01",
    descriptor: "Godrej & Dorset Systems",
    imageAlt: "Godrej and Dorset architectural locks and brass padlocks",
    theme: "olive",
    subLinks: [
      { label: "Godrej Nav-Tal padlocks", href: "#products" },
      { label: "Dorset mortise handlesets", href: "#products" },
      { label: "Godrej rim & shutter locks", href: "#products" },
      { label: "Euro profile cylinders", href: "#products" },
    ],
  },
  {
    id: "cat-02",
    slug: "plywood-timber",
    name: "Plywood & Timber",
    code: "CAT-PL-02",
    descriptor: "Century, Greenply & Saburi",
    imageAlt: "Calibrated Century, Greenply and Saburi Scout Gold plywood",
    theme: "foliage",
    subLinks: [
      { label: "CenturyPly Club Prime BWP", href: "#products" },
      { label: "Greenply marine grade ply", href: "#products" },
      { label: "Saburi Scout Gold calibrated", href: "#products" },
      { label: "DDMR & commercial MR boards", href: "#products" },
    ],
  },
  {
    id: "cat-03",
    slug: "hardware-fittings",
    name: "Hardware & Fittings",
    code: "CAT-HW-03",
    descriptor: "Hettich & Krivan Hardware",
    imageAlt: "Hettich soft-close hinges, drawer channels and Krivan tower bolts",
    theme: "olive",
    subLinks: [
      { label: "Hettich soft-close hinges", href: "#products" },
      { label: "Telescopic drawer channels", href: "#products" },
      { label: "Krivan heavy tower bolts", href: "#products" },
      { label: "Architectural aldrops & pulls", href: "#products" },
    ],
  },
  {
    id: "cat-04",
    slug: "adhesives",
    name: "Adhesives & Resin",
    code: "CAT-AD-04",
    descriptor: "Pidilite Fevicol Range",
    imageAlt: "Pidilite Fevicol Marine, SH synthetic resin and HeatX contact adhesives",
    theme: "foliage",
    subLinks: [
      { label: "Fevicol Marine waterproof", href: "#products" },
      { label: "Fevicol SH synthetic resin", href: "#products" },
      { label: "Fevicol HeatX contact adhesive", href: "#products" },
      { label: "Pidilite specialized binders", href: "#products" },
    ],
  },
  {
    id: "cat-05",
    slug: "profiles-raw-stock",
    name: "Profiles & Raw Stock",
    code: "CAT-RM-05",
    descriptor: "Slimline & Nami Systems",
    imageAlt: "Slimline aluminium profiles, Nami hardware and structural fittings",
    theme: "olive",
    subLinks: [
      { label: "Slimline aluminium profiles", href: "#products" },
      { label: "Nami architectural fittings", href: "#products" },
      { label: "Solid extruded brass rods", href: "#products" },
      { label: "High-tensile fasteners", href: "#products" },
    ],
  },
];
