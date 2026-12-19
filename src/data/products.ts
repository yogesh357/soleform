import type { Product, ShoeSize } from "@/types";

export const INDIAN_SIZE_GUIDE: Array<{
  ind: ShoeSize;
  eu: string;
  cm: string;
}> = [
  { ind: "IND 6", eu: "40", cm: "25.0" },
  { ind: "IND 7", eu: "41", cm: "25.8" },
  { ind: "IND 8", eu: "42", cm: "26.7" },
  { ind: "IND 9", eu: "43", cm: "27.5" },
  { ind: "IND 10", eu: "44", cm: "28.3" },
  { ind: "IND 11", eu: "45", cm: "29.2" },
];

export const PRODUCTS: Product[] = [
  {
    id: "sf-01",
    sku: "SF-VLC-01",
    name: "Velo Low Court",
    brand: "SOLEFORM",
    category: "Lifestyle",
    description:
      "Tumbled chalk leather upper with brushed forest suede toe overlay and a stitched cream cupsole built for daily rotation.",
    longDescription:
      "Rooted in classic indoor court silhouettes, the Velo Low Court pairs full-grain tumbled leather with muted forest-green suede overlays at the toe and heel. A low-profile stitched cream rubber cupsole delivers grounded everyday comfort from studio mornings to late city walks.",
    image: "/images/products/sf-01.jpg",
    mrp: 1499,
    price: 899,
    sizes: ["IND 6", "IND 7", "IND 8", "IND 9", "IND 10"],
    colorway: "Chalk / Forest",
    stockPerSize: 6,
    weight: "340 g (single, IND 8)",
    fitNote: "True to Indian sizing. Wide feet may prefer half a size up.",
    materials: {
      upper: "Tumbled chalk leather & brushed suede",
      sole: "Stitched cream vulcanized cupsole",
      lining: "Breathable combed cotton twill",
    },
    highlights: [
      "Low-profile retro court geometry",
      "Dual-stitched sidewall for lasting shape",
      "Cushioned Ortho-foam removable footbed",
      "Flat waxed cotton laces",
    ],
    care: "Wipe leather gently with a damp cloth. Brush suede panels dry with a soft bristle brush.",
  },
  {
    id: "sf-02",
    sku: "SF-DRS-02",
    name: "Drift Recovery Slide",
    brand: "SOLEFORM",
    category: "Streetwear",
    description:
      "One-piece molded EVA recovery slide with a contoured charcoal footbed and sculptural side walls for post-session wear.",
    longDescription:
      "Designed for immediate underfoot relief after runs, lifts, or long commutes. The Drift Recovery Slide is compression-molded from lightweight matte EVA foam with subtle wave ridges and a textured charcoal footbed that cradles your arch without slipping.",
    image: "/images/products/sf-02.jpg",
    mrp: 1299,
    price: 999,
    sizes: ["IND 6", "IND 7", "IND 8", "IND 9", "IND 10", "IND 11"],
    colorway: "Sandstone / Charcoal",
    stockPerSize: 8,
    weight: "210 g (single, IND 8)",
    fitNote: "Relaxed slip-on fit. Take your regular Indian size.",
    materials: {
      upper: "One-piece molded matte EVA",
      sole: "High-grip rippled EVA outsole",
      lining: "Textured charcoal anti-slip footbed",
    },
    highlights: [
      "Deep heel cup for arch alignment",
      "Water-resistant quick-dry construction",
      "Zero-seam strap prevents chafing",
      "Sculpted sidewall rocker for smooth stride",
    ],
    care: "Rinse with cool water and mild soap. Air dry away from direct heat.",
  },
  {
    id: "sf-03",
    sku: "MD-ACL-03",
    name: "Arrow Court Low",
    brand: "MONO DEPT",
    category: "Streetwear",
    description:
      "Structured off-white leather low-top finished with a crimson side arrow panel and dual-density rubber outsole.",
    longDescription:
      "An expressive streetwear staple built on a sturdy basketball-inspired last. Smooth off-white leather panels frame the signature crimson arrow applique while translucent heel traction pods add subtle contrast underfoot.",
    image: "/images/products/sf-03.webp",
    imageBlendMultiply: true,
    mrp: 4499,
    price: 2999,
    sizes: ["IND 7", "IND 8", "IND 9", "IND 10", "IND 11"],
    colorway: "Off-White / Crimson",
    stockPerSize: 5,
    weight: "410 g (single, IND 8)",
    fitNote: "Structured true-to-size fit with generous toe box.",
    materials: {
      upper: "Smooth synthetic leather & stitched overlays",
      sole: "Dual-density rubber with pivot circle",
      lining: "Padded mesh collar & tongue",
    },
    highlights: [
      "Contrast crimson directional side panel",
      "Perforated vamp for forefoot airflow",
      "Padded ankle collar for all-day hold",
      "Reinforced toe guard stitching",
    ],
    care: "Clean with a soft microfiber cloth and mild sneaker foam.",
  },
  {
    id: "sf-04",
    sku: "FL-AKT-04",
    name: "Apex Knit Trainer",
    brand: "FORMA LAB",
    category: "Training",
    description:
      "Breathable graphite woven knit upper anchored to a low-profile gum rubber sole for lateral stability and floor feel.",
    longDescription:
      "Engineered to move cleanly between kettlebell circuits, sled pushes, and daily errands. The Apex Knit Trainer combines a glove-like graphite engineered knit upper with a flat, sticky gum rubber outsole that keeps you planted during heavy sets.",
    image: "/images/products/sf-04.jpg",
    mrp: 3499,
    price: 2499,
    sizes: ["IND 6", "IND 7", "IND 8", "IND 9", "IND 10"],
    colorway: "Graphite / Gum",
    stockPerSize: 6,
    weight: "295 g (single, IND 8)",
    fitNote: "Snug athletic lock-down. True to Indian sizing.",
    materials: {
      upper: "Breathable open-weave technical knit",
      sole: "Flat high-abrasion gum rubber",
      lining: "Seamless internal sock sleeve",
    },
    highlights: [
      "Minimal heel-to-toe drop for lifting stability",
      "Zoned mesh ventilation across forefoot",
      "Internal TPU heel counter prevents rollover",
      "Multi-directional herringbone grip",
    ],
    care: "Spot clean with cool water and gentle detergent. Air dry naturally.",
  },
  {
    id: "sf-05",
    sku: "KN-R84-05",
    name: "Rider 84 Retro",
    brand: "KINETIK",
    category: "Lifestyle",
    description:
      "Lightweight retro runner silhouette pairing breathable cream mesh with multi-panel color blocking and shock-absorbing lugs.",
    longDescription:
      "Inspired by early-80s track trainers, the Rider 84 Retro brings vibrant primary color blocking onto a breathable cream mesh base. A slim wedge EVA midsole and classic lugged rubber outsole deliver effortless bounce for all-day movement.",
    image: "/images/products/sf-05.webp",
    imageBlendMultiply: true,
    mrp: 3999,
    price: 2699,
    sizes: ["IND 6", "IND 7", "IND 8", "IND 9", "IND 10", "IND 11"],
    colorway: "Cream / Cobalt / Red",
    stockPerSize: 5,
    weight: "285 g (single, IND 8)",
    fitNote: "Classic narrow-to-standard runner fit. Size up if between sizes.",
    materials: {
      upper: "Open cream mesh with suede & synthetic overlays",
      sole: "Slim wedge EVA with studded rubber tread",
      lining: "Soft terry-knit heel lining",
    },
    highlights: [
      "Archive-inspired multi-panel upper",
      "Heel stabilizer clip for crisp landings",
      "Featherweight daily-wear midsole",
      "Contrast flat lacing system",
    ],
    care: "Brush off loose dust after wear. Use cold water only for spot cleaning.",
  },
  {
    id: "sf-06",
    sku: "KN-PAR-06",
    name: "Pulse Aero Runner",
    brand: "KINETIK",
    category: "Running",
    description:
      "Featherweight daily trainer featuring translucent ripstop mesh, responsive dual-foam midsole, and high-visibility heel clip.",
    longDescription:
      "Built for tempo runs and crisp morning 10Ks. The Pulse Aero Runner wraps your foot in an ultra-thin translucent mesh upper while a high-rebound foam core returns energy on every toe-off.",
    image: "/images/products/sf-06.jpg",
    mrp: 4999,
    price: 3299,
    sizes: ["IND 7", "IND 8", "IND 9", "IND 10", "IND 11"],
    colorway: "Ash / Coral / Volt",
    stockPerSize: 4,
    weight: "245 g (single, IND 8)",
    fitNote: "Performance snug fit. Consider +1 size for marathon socks.",
    materials: {
      upper: "Translucent monofilament ripstop mesh",
      sole: "Dual-density rebound foam + blown rubber",
      lining: "Ultra-light perforated heel collar",
    },
    highlights: [
      "Responsive 8mm heel-to-toe rocker",
      "Pull-loop heel tab for quick entry",
      "Breathable gusseted tongue",
      "High-contrast road-ready outsole zones",
    ],
    care: "Remove insole to dry after wet runs. Never machine wash or tumble dry.",
  },
  {
    id: "sf-07",
    sku: "MD-MNH-07",
    name: "Monolith High",
    brand: "MONO DEPT",
    category: "Streetwear",
    description:
      "Architectural high-top crafted in smooth bone white leather with a padded obsidian collar and stacked lug sole.",
    longDescription:
      "A bold high-top statement balancing crisp minimalist paneling with utilitarian weight. Full bone-white leather meets a matte obsidian padded ankle collar and chunky black perimeter outsole for effortless contrast with relaxed trousers or denim.",
    image: "/images/products/sf-07.jpg",
    mrp: 5499,
    price: 3899,
    sizes: ["IND 7", "IND 8", "IND 9", "IND 10"],
    colorway: "Bone / Obsidian",
    stockPerSize: 4,
    weight: "490 g (single, IND 8)",
    fitNote: "True to Indian sizing with generous ankle padding.",
    materials: {
      upper: "Smooth full-grain bone leather",
      sole: "Stacked dual-tone rubber lug outsole",
      lining: "Quilted matte black synthetic leather collar",
    },
    highlights: [
      "Architectural high-ankle lockdown",
      "Contrast obsidian wide cotton laces",
      "Reinforced heel & toe bumpers",
      "All-weather rubber mudguard",
    ],
    care: "Condition leather occasionally with neutral cream. Wipe clean with damp cloth.",
  },
  {
    id: "sf-08",
    sku: "FL-TFT-08",
    name: "Torque Field Trainer",
    brand: "FORMA LAB",
    category: "Training",
    description:
      "Quilted collar mid-top trainer built for turf drills and explosive conditioning with high-traction molded studs.",
    longDescription:
      "Built for agility sessions, turf sprints, and high-output outdoor conditioning. A protective deep-green perimeter wrap pairs with quilted white collar cushioning and molded outsole studs for sure-footed acceleration.",
    image: "/images/products/sf-08.webp",
    imageBlendMultiply: true,
    mrp: 4299,
    price: 2899,
    sizes: ["IND 8", "IND 9", "IND 10", "IND 11"],
    colorway: "White / Deep Green",
    stockPerSize: 6,
    weight: "365 g (single, IND 8)",
    fitNote: "Locked-in mid-top fit. True to Indian sizing.",
    materials: {
      upper: "Abrasion-resistant synthetic & quilted cuff",
      sole: "Molded multi-direction turf outsole",
      lining: "Moisture-wicking padded mesh",
    },
    highlights: [
      "Mid-height ankle stability wrap",
      "Reinforced toe drag shield",
      "Dual pull tabs for easy entry",
      "Cushioned heel crash pad",
    ],
    care: "Knock off loose turf or dirt after sessions and wipe with a damp sponge.",
  },
  {
    id: "sf-09",
    sku: "SF-HM1-09",
    name: "Heritage Mid 01",
    brand: "SOLEFORM",
    category: "Lifestyle",
    description:
      "Classic paneled court mid-top in crisp white, crimson, and jet black with perforated toe box and encapsulated cushioning.",
    longDescription:
      "An unmistakable court icon reimagined with crisp crimson leather overlays, jet black flat laces, and a cushioned white midsole. Versatile enough to anchor any streetwear rotation from day one.",
    image: "/images/products/sf-09.webp",
    imageBlendMultiply: true,
    mrp: 7499,
    price: 5199,
    sizes: ["IND 7", "IND 8", "IND 9", "IND 10", "IND 11"],
    colorway: "Crimson / Black / White",
    stockPerSize: 3,
    weight: "430 g (single, IND 8)",
    fitNote: "Classic mid-top fit. True to Indian sizing.",
    materials: {
      upper: "Smooth leather with perforated toe box",
      sole: "Solid rubber cupsole with encapsulated heel air",
      lining: "Breathable padded textile",
    },
    highlights: [
      "Iconic three-tone heritage color blocking",
      "Encapsulated heel cushioning unit",
      "Pivot-point radial tread pattern",
      "Double-layered ankle wing support",
    ],
    care: "Wipe with a soft damp cloth after wear; store with shoe trees to prevent creasing.",
  },
  {
    id: "sf-10",
    sku: "MD-MCM-10",
    name: "Metro Chunky Mule",
    brand: "MONO DEPT",
    category: "Streetwear",
    description:
      "Slip-on streetwear mule combining soft putty beige suede with a bold matte black lugged platform outsole.",
    longDescription:
      "Effortless slip-on ease meets rugged architectural proportions. The Metro Chunky Mule pairs a velvety putty-beige suede upper with a deeply lugged matte black rubber outsole that grips wet pavements with confidence.",
    image: "/images/products/sf-10.jpg",
    mrp: 2499,
    price: 1699,
    sizes: ["IND 6", "IND 7", "IND 8", "IND 9", "IND 10"],
    colorway: "Putty Beige / Black",
    stockPerSize: 7,
    weight: "390 g (single, IND 8)",
    fitNote: "Open-back easy slip-on. Fits true to Indian size.",
    materials: {
      upper: "Brushed putty beige cow suede",
      sole: "Chunky matte black lugged rubber",
      lining: "Soft contoured microfiber footbed",
    },
    highlights: [
      "Hands-free open-back silhouette",
      "Raised protective sidewall rand",
      "Deep-lugged traction outsole",
      "Soft padded collar rim",
    ],
    care: "Protect suede with water-repellent spray before first outdoor wear.",
  },
  {
    id: "sf-11",
    sku: "KN-SKC-11",
    name: "Stride Knit Cloud",
    brand: "KINETIK",
    category: "Running",
    description:
      "Seamless engineered mesh runner with ribbed midfoot containment and a plush serrated EVA sole for city mileage.",
    longDescription:
      "Crafted for effortless daily kilometres and all-day urban pacing. The Stride Knit Cloud uses ribbed supportive panels across the midfoot for secure lockdown while its plush serrated EVA sole absorbs concrete impact smoothly.",
    image: "/images/products/sf-11.jpg",
    mrp: 6999,
    price: 4499,
    sizes: ["IND 6", "IND 7", "IND 8", "IND 9", "IND 10", "IND 11"],
    colorway: "Pale Grey / Chalk",
    stockPerSize: 5,
    weight: "270 g (single, IND 8)",
    fitNote: "Flexible knit fit. True to Indian sizing.",
    materials: {
      upper: "Forged seamless mesh with ribbed panels",
      sole: "High-bounce serrated EVA foam",
      lining: "Breathable sock-like interior",
    },
    highlights: [
      "Adaptive sock-fit tongue construction",
      "Sawtooth outsole flex grooves",
      "Tonal reflective heel detailing",
      "Ultra-plush step-in insole",
    ],
    care: "Hand wash gently with cold water and mild soap; air dry flat.",
  },
  {
    id: "sf-12",
    sku: "FL-VLV-12",
    name: "Vector Lift V2",
    brand: "FORMA LAB",
    category: "Training",
    description:
      "Competition-ready lifting shoe featuring a locked-in midfoot strap, ripstop upper, and rigid chalk wedge heel.",
    longDescription:
      "Built for heavy squats, cleans, and overhead stability. A dense chalk wedge heel elevates your stance for deeper mobility, while the wide hook-and-loop midfoot strap and matte slate ripstop upper lock your foot solidly over the platform.",
    image: "/images/products/sf-12.jpg",
    mrp: 6499,
    price: 5499,
    sizes: ["IND 7", "IND 8", "IND 9", "IND 10", "IND 11"],
    colorway: "Slate Charcoal / Chalk",
    stockPerSize: 4,
    weight: "445 g (single, IND 8)",
    fitNote: "Firm snug lifting fit. Take your regular Indian size.",
    materials: {
      upper: "Matte nubuck & reinforced ripstop grid",
      sole: "High-density TPU wedge heel + flat rubber",
      lining: "Padded abrasion-resistant mesh",
    },
    highlights: [
      "Rigid 20mm effective heel elevation",
      "Wide locked-in midfoot tension strap",
      "Zero-compression solid lifting base",
      "Full-length flat traction outsole",
    ],
    care: "Wipe chalk dust off after training with a dry microfiber cloth.",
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
  "IND 6",
  "IND 7",
  "IND 8",
  "IND 9",
  "IND 10",
  "IND 11",
] as const;

export const MAX_PRODUCT_PRICE = Math.max(...PRODUCTS.map((p) => p.price));
export const MIN_PRODUCT_PRICE = Math.min(...PRODUCTS.map((p) => p.price));
