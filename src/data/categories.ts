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
    name: "Locks",
    code: "CAT-LK-01",
    descriptor: "[Door hardware]",
    imageAlt: "Locks category sample placeholder CAT-LK-01",
    theme: "olive",
    subLinks: [
      { label: "[Padlocks]", href: "/products?category=locks&type=padlocks" },
      { label: "[Mortise locks]", href: "/products?category=locks&type=mortise" },
      { label: "[Shutter locks]", href: "/products?category=locks&type=shutter" },
      { label: "[Deadbolts]", href: "/products?category=locks&type=deadbolts" },
    ],
  },
  {
    id: "cat-02",
    slug: "brass-stock",
    name: "[Brass stock]",
    code: "CAT-BR-02",
    descriptor: "[Extruded billets + rods]",
    imageAlt: "Brass stock category sample placeholder CAT-BR-02",
    theme: "foliage",
    subLinks: [
      { label: "[Square billets]", href: "/products?category=brass-stock&type=billets" },
      { label: "[Round rods]", href: "/products?category=brass-stock&type=rods" },
      { label: "[Hex bars]", href: "/products?category=brass-stock&type=hex" },
      { label: "[Flat strips]", href: "/products?category=brass-stock&type=strips" },
    ],
  },
  {
    id: "cat-03",
    slug: "steel-sections",
    name: "[Steel sections]",
    code: "CAT-ST-03",
    descriptor: "[Mild + bright steel]",
    imageAlt: "Steel sections category sample placeholder CAT-ST-03",
    theme: "olive",
    subLinks: [
      { label: "[Flat bars]", href: "/products?category=steel-sections&type=flat" },
      { label: "[Square bars]", href: "/products?category=steel-sections&type=square" },
      { label: "[Angle sections]", href: "/products?category=steel-sections&type=angle" },
      { label: "[Bright rods]", href: "/products?category=steel-sections&type=bright" },
    ],
  },
  {
    id: "cat-04",
    slug: "door-fittings",
    name: "[Door fittings]",
    code: "CAT-DF-04",
    descriptor: "[Hinges + bolts]",
    imageAlt: "Door fittings category sample placeholder CAT-DF-04",
    theme: "foliage",
    subLinks: [
      { label: "[Butt hinges]", href: "/products?category=door-fittings&type=hinges" },
      { label: "[Tower bolts]", href: "/products?category=door-fittings&type=bolts" },
      { label: "[Aldrops]", href: "/products?category=door-fittings&type=aldrops" },
      { label: "[Handles]", href: "/products?category=door-fittings&type=handles" },
    ],
  },
  {
    id: "cat-05",
    slug: "fasteners",
    name: "[Fasteners]",
    code: "CAT-FS-05",
    descriptor: "[Bolts + rivets]",
    imageAlt: "Fasteners category sample placeholder CAT-FS-05",
    theme: "olive",
    subLinks: [
      { label: "[Hex bolts]", href: "/products?category=fasteners&type=hex-bolts" },
      { label: "[Wood screws]", href: "/products?category=fasteners&type=screws" },
      { label: "[Solid rivets]", href: "/products?category=fasteners&type=rivets" },
      { label: "[Washers]", href: "/products?category=fasteners&type=washers" },
    ],
  },
];
