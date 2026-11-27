export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  code: string;
  image?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "p-01",
    slug: "placeholder-brass-padlock-70",
    name: "[Brass padlock 70mm]",
    brand: "[Brand A]",
    category: "Locks",
    code: "LK-0101",
  },
  {
    id: "p-02",
    slug: "placeholder-shutter-lock-90",
    name: "[Shutter disc lock 90mm]",
    brand: "[Brand A]",
    category: "Locks",
    code: "LK-0102",
  },
  {
    id: "p-03",
    slug: "placeholder-mortise-body",
    name: "[Mortise lock body]",
    brand: "[Brand B]",
    category: "Locks",
    code: "LK-0103",
  },
  {
    id: "p-04",
    slug: "placeholder-brass-square-billet",
    name: "[Brass square billet 25mm]",
    brand: "[Mill A]",
    category: "[Brass stock]",
    code: "BR-0201",
  },
  {
    id: "p-05",
    slug: "placeholder-brass-round-rod",
    name: "[Brass round rod 16mm]",
    brand: "[Mill A]",
    category: "[Brass stock]",
    code: "BR-0202",
  },
  {
    id: "p-06",
    slug: "placeholder-brass-hex-bar",
    name: "[Brass hex bar 19mm]",
    brand: "[Mill B]",
    category: "[Brass stock]",
    code: "BR-0203",
  },
  {
    id: "p-07",
    slug: "placeholder-ms-flat-50x6",
    name: "[Mild steel flat bar 50x6mm]",
    brand: "[Mill C]",
    category: "[Steel sections]",
    code: "ST-0301",
  },
  {
    id: "p-08",
    slug: "placeholder-bright-steel-rod",
    name: "[Bright steel rod 12mm]",
    brand: "[Mill C]",
    category: "[Steel sections]",
    code: "ST-0302",
  },
  {
    id: "p-09",
    slug: "placeholder-brass-butt-hinge",
    name: "[Brass butt hinge 100mm]",
    brand: "[Brand C]",
    category: "[Door fittings]",
    code: "DF-0401",
  },
  {
    id: "p-10",
    slug: "placeholder-barrel-tower-bolt",
    name: "[Barrel tower bolt 200mm]",
    brand: "[Brand C]",
    category: "[Door fittings]",
    code: "DF-0402",
  },
  {
    id: "p-11",
    slug: "placeholder-hex-bolt-m10",
    name: "[Hex bolt M10 x 50mm]",
    brand: "[Brand D]",
    category: "[Fasteners]",
    code: "FS-0501",
  },
  {
    id: "p-12",
    slug: "placeholder-brass-rivet-pack",
    name: "[Solid brass rivets 6mm]",
    brand: "[Brand D]",
    category: "[Fasteners]",
    code: "FS-0502",
  },
];
