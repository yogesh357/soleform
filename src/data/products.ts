import type { Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "sf-01",
    name: "Velo Low Court",
    brand: "SOLEFORM",
    category: "Lifestyle",
    description:
      "Tumbled chalk leather upper with brushed forest suede toe overlay and a stitched cream cupsole built for daily rotation.",
    image: "/images/products/sf-01.jpg",
    mrp: 1499,
    price: 899,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
    colorway: "Chalk / Forest",
    stockPerSize: 6,
  },
  {
    id: "sf-02",
    name: "Drift Recovery Slide",
    brand: "SOLEFORM",
    category: "Streetwear",
    description:
      "One-piece molded EVA recovery slide with a contoured charcoal footbed and sculptural side walls for post-session wear.",
    image: "/images/products/sf-02.jpg",
    mrp: 1299,
    price: 999,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colorway: "Sandstone / Charcoal",
    stockPerSize: 8,
  },
  {
    id: "sf-03",
    name: "Arrow Court Low",
    brand: "MONO DEPT",
    category: "Streetwear",
    description:
      "Structured off-white leather low-top finished with a crimson side arrow panel and dual-density rubber outsole.",
    image: "/images/products/sf-03.webp",
    imageBlendMultiply: true,
    mrp: 4499,
    price: 2999,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colorway: "Off-White / Crimson",
    stockPerSize: 5,
  },
  {
    id: "sf-04",
    name: "Apex Knit Trainer",
    brand: "FORMA LAB",
    category: "Training",
    description:
      "Breathable graphite woven knit upper anchored to a low-profile gum rubber sole for lateral stability and floor feel.",
    image: "/images/products/sf-04.jpg",
    mrp: 3499,
    price: 2499,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
    colorway: "Graphite / Gum",
    stockPerSize: 6,
  },
  {
    id: "sf-05",
    name: "Rider 84 Retro",
    brand: "KINETIK",
    category: "Lifestyle",
    description:
      "Lightweight retro runner silhouette pairing breathable cream mesh with multi-panel color blocking and shock-absorbing lugs.",
    image: "/images/products/sf-05.webp",
    imageBlendMultiply: true,
    mrp: 3999,
    price: 2699,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colorway: "Cream / Cobalt / Red",
    stockPerSize: 5,
  },
  {
    id: "sf-06",
    name: "Pulse Aero Runner",
    brand: "KINETIK",
    category: "Running",
    description:
      "Featherweight daily trainer featuring translucent ripstop mesh, responsive dual-foam midsole, and high-visibility heel clip.",
    image: "/images/products/sf-06.jpg",
    mrp: 4999,
    price: 3299,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colorway: "Ash / Coral / Volt",
    stockPerSize: 4,
  },
  {
    id: "sf-07",
    name: "Monolith High",
    brand: "MONO DEPT",
    category: "Streetwear",
    description:
      "Architectural high-top crafted in smooth bone white leather with a padded obsidian collar and stacked lug sole.",
    image: "/images/products/sf-07.jpg",
    mrp: 5499,
    price: 3899,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colorway: "Bone / Obsidian",
    stockPerSize: 4,
  },
  {
    id: "sf-08",
    name: "Torque Field Trainer",
    brand: "FORMA LAB",
    category: "Training",
    description:
      "Quilted collar mid-top trainer built for turf drills and explosive conditioning with high-traction molded studs.",
    image: "/images/products/sf-08.webp",
    imageBlendMultiply: true,
    mrp: 4299,
    price: 2899,
    sizes: ["UK 8", "UK 9", "UK 10", "UK 11"],
    colorway: "White / Deep Green",
    stockPerSize: 6,
  },
  {
    id: "sf-09",
    name: "Heritage Mid 01",
    brand: "SOLEFORM",
    category: "Lifestyle",
    description:
      "Classic paneled court mid-top in crisp white, crimson, and jet black with perforated toe box and encapsulated cushioning.",
    image: "/images/products/sf-09.webp",
    imageBlendMultiply: true,
    mrp: 7499,
    price: 5199,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colorway: "Crimson / Black / White",
    stockPerSize: 3,
  },
  {
    id: "sf-10",
    name: "Metro Chunky Mule",
    brand: "MONO DEPT",
    category: "Streetwear",
    description:
      "Slip-on streetwear mule combining soft putty beige suede with a bold matte black lugged platform outsole.",
    image: "/images/products/sf-10.jpg",
    mrp: 2499,
    price: 1699,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
    colorway: "Putty Beige / Black",
    stockPerSize: 7,
  },
  {
    id: "sf-11",
    name: "Stride Knit Cloud",
    brand: "KINETIK",
    category: "Running",
    description:
      "Seamless engineered mesh runner with ribbed midfoot containment and a plush serrated EVA sole for city mileage.",
    image: "/images/products/sf-11.jpg",
    mrp: 6999,
    price: 4499,
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colorway: "Pale Grey / Chalk",
    stockPerSize: 5,
  },
  {
    id: "sf-12",
    name: "Vector Lift V2",
    brand: "FORMA LAB",
    category: "Training",
    description:
      "Competition-ready lifting shoe featuring a locked-in midfoot strap, ripstop upper, and rigid chalk wedge heel.",
    image: "/images/products/sf-12.jpg",
    mrp: 6499,
    price: 5499,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    colorway: "Slate Charcoal / Chalk",
    stockPerSize: 4,
  },
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p])
);

export const ALL_CATEGORIES = [
  "Lifestyle",
  "Running",
  "Training",
  "Streetwear",
] as const;

export const ALL_SIZES = [
  "UK 6",
  "UK 7",
  "UK 8",
  "UK 9",
  "UK 10",
  "UK 11",
] as const;

export const MAX_PRODUCT_PRICE = Math.max(...PRODUCTS.map((p) => p.price));
export const MIN_PRODUCT_PRICE = Math.min(...PRODUCTS.map((p) => p.price));
