export interface CategorySubLink {
  label: string;
  href: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  filterCategory: string;
  code: string;
  descriptor: string;
  image?: string;
  imageAlt: string;
  theme: "dark" | "accent";
  subLinks: [CategorySubLink, CategorySubLink, CategorySubLink, CategorySubLink];
}

export const CATEGORIES: Category[] = [
  {
    id: "cat-01",
    slug: "locks",
    name: "Locks & Security",
    filterCategory: "Locks & Security",
    code: "CAT-LK-01",
    descriptor: "Godrej & Dorset Systems",
    image: "/images/godrej-navtal.webp",
    imageAlt: "Godrej and Dorset architectural locks and brass padlocks",
    theme: "accent",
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
    filterCategory: "Plywood & Timber",
    code: "CAT-PL-02",
    descriptor: "Century, Greenply & Saburi",
    image: "/images/centuryply-prime.webp",
    imageAlt: "Calibrated Century, Greenply and Saburi Scout Gold plywood",
    theme: "dark",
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
    filterCategory: "Hardware & Fittings",
    code: "CAT-HW-03",
    descriptor: "Hettich & Krivan Hardware",
    image: "/images/hettich-sensys.jpg",
    imageAlt: "Hettich soft-close hinges, drawer channels and Krivan tower bolts",
    theme: "accent",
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
    filterCategory: "Adhesives & Chemicals",
    code: "CAT-AD-04",
    descriptor: "Pidilite Fevicol Range",
    image: "/images/fevicol-marine.webp",
    imageAlt: "Pidilite Fevicol Marine, SH synthetic resin and HeatX contact adhesives",
    theme: "dark",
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
    filterCategory: "Profiles & Raw Stock",
    code: "CAT-RM-05",
    descriptor: "Slimline & Nami Systems",
    image: "/images/aluminium-profile.jpg",
    imageAlt: "Slimline aluminium profiles, Nami hardware and structural fittings",
    theme: "accent",
    subLinks: [
      { label: "Slimline aluminium profiles", href: "#products" },
      { label: "Nami architectural fittings", href: "#products" },
      { label: "Solid extruded brass rods", href: "#products" },
      { label: "High-tensile fasteners", href: "#products" },
    ],
  },
];
