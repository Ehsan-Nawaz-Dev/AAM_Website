import type { StaticImageData } from "next/image";
import { cutouts, photos } from "./images";

/**
 * AAM POWER product lines.
 *
 * Feature copy is adapted (grammar and length only) from the official
 * "PRODUCTS DESCRIPTION.docx". Finishes, pack names and variants come from
 * the official product photographs and packaging. No specifications, prices
 * or figures have been added beyond what those sources state.
 */

export type ProductFeature = { title: string; text: string };

export type ProductImage = {
  src: StaticImageData;
  alt: string;
  /** Transparent cut-outs are shown with object-contain on a studio backdrop. */
  cutout?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  /** Full name as used in the official description, when it differs. */
  fullName?: string;
  category: string;
  summary: string;
  description: string;
  features: ProductFeature[];
  highlights: string[];
  /** Short spec shown as the chip on the product card (from the description document). */
  chip: string;
  /** Search tags matched by the "Popular" category pills. */
  tags: string[];
  note?: string;
  card: ProductImage;
  gallery: ProductImage[];
};

export const products: Product[] = [
  {
    slug: "brake-shoe",
    name: "Brake Shoe",
    category: "Braking",
    summary: "Soft, controlled braking from shoes made with imported raw material and built to last.",
    description:
      "AAM POWER brake shoes are made for soft braking — smoother, more controlled deceleration that helps reduce the risk of skidding or losing control during sudden stops. Imported raw material and a durable build mean fewer replacements and lower maintenance costs.",
    features: [
      {
        title: "Soft Braking",
        text: "Smoother, more controlled deceleration that enhances safety by reducing the risk of skidding or loss of control during sudden stops.",
      },
      {
        title: "Imported Raw Material",
        text: "Sourced from reputable suppliers known for their quality standards, so the material meets specific specifications and requirements.",
      },
      {
        title: "Performance",
        text: "High-quality materials that perform better and meet or exceed performance expectations.",
      },
      {
        title: "Durability",
        text: "A durable, long-lasting build that reduces the frequency of replacements and maintenance costs.",
      },
    ],
    highlights: ["Soft braking", "Imported raw material", "Long-lasting"],
    chip: "Soft braking",
    tags: ["brakes"],
    note: "Also packed as AAM Power Plus soft brake lining.",
    card: { src: cutouts.brakeShoe, alt: "Pair of AAM POWER brake shoes with honeycomb-pattern lining and return springs", cutout: true },
    gallery: [
      { src: photos.heroBrakeShoe, alt: "AAM POWER brake shoes with honeycomb-pattern lining, standing and lying, with return springs" },
      { src: photos.aboutBrakePlus, alt: "AAM POWER brake shoe next to its AAM Power Plus soft brake lining box" },
      { src: photos.galleryBrakeShoeBox, alt: "AAM POWER brake shoes with their blue AAM POWER brake shoe box" },
      { src: cutouts.brakeShoeStanding, alt: "AAM POWER brake shoe pair with springs", cutout: true },
    ],
  },
  {
    slug: "air-filter",
    name: "Air Filter",
    category: "Filtration",
    summary: "Better airflow for quicker acceleration, with virgin plastic caps for a perfect fit in 70cc models.",
    description:
      "AAM POWER air filters let the engine breathe better. Efficient filtration and airflow improve engine response and acceleration, while a low-restriction design keeps filtration effective and the engine performing at its best.",
    features: [
      {
        title: "Increased Acceleration",
        text: "Efficient filtration and airflow help the engine breathe better, for improved engine response and quicker acceleration.",
      },
      {
        title: "Optimal Filtration & Long Service Life",
        text: "Effective filtration of air with minimal restriction, allowing the engine to perform at its best.",
      },
      {
        title: "Perfect Fit & Engine Protection",
        text: "Virgin plastic material caps ensure a perfect fit in 70cc models.",
      },
      {
        title: "High Quality",
        text: "AAM POWER air filters guarantee 100% performance and effectively protect the engine, for increased bike durability.",
      },
    ],
    highlights: ["Fits 70cc models", "Virgin plastic caps", "Quicker acceleration"],
    chip: "70cc fit",
    tags: ["engine"],
    card: { src: cutouts.airFilter, alt: "AAM POWER air filter with pleated orange filter element and black cap", cutout: true },
    gallery: [
      { src: photos.heroAirFilter, alt: "Close-up of an AAM POWER air filter's pleated element and black base" },
      { src: photos.showcaseAirFilter, alt: "AAM POWER air filter beside its red AAM POWER air filter box" },
      { src: photos.techAirFilter, alt: "Top view of an AAM POWER air filter showing its moulded cap" },
    ],
  },
  {
    slug: "levers",
    name: "Clutch & Brake Levers",
    fullName: "Clutch / Brake Levers",
    category: "Controls",
    summary: "Excellent grip and smooth, responsive action from levers made of high-quality raw materials.",
    description:
      "Crafted from high-quality raw materials, AAM POWER clutch and brake levers deliver excellent grip and a smooth, responsive action. Their flexibility and durability let them handle frequent use and changing conditions — a dependable, long-lasting choice. Available in black and chrome finishes.",
    features: [
      {
        title: "Enhanced Grip",
        text: "Crafted using high-quality raw materials, resulting in excellent grip performance.",
      },
      {
        title: "Long Working Life",
        text: "Built to withstand frequent use and various environmental conditions — a dependable, lasting solution for riders.",
      },
      {
        title: "Flexibility & Durability",
        text: "Good flexibility makes the lever easy to operate, with smooth and responsive action.",
      },
    ],
    highlights: ["Enhanced grip", "Smooth action", "Black & chrome"],
    chip: "Black & chrome",
    tags: ["brakes", "controls"],
    card: { src: cutouts.levers, alt: "Four AAM POWER clutch and brake levers in black and chrome finishes", cutout: true },
    gallery: [
      { src: photos.heroLevers, alt: "Pair of black AAM POWER clutch and brake levers photographed at a low angle" },
      { src: photos.showcaseLevers, alt: "AAM POWER levers in black and chrome finishes laid out side by side" },
      { src: photos.bannerLevers, alt: "Pair of chrome AAM POWER levers photographed at a low angle" },
    ],
  },
  {
    slug: "flasher-relay",
    name: "Flasher Relay",
    fullName: "2-Pin Electronic LED Flasher Relay",
    category: "Electrical",
    summary: "A 2-pin electronic relay that fixes hyper flashing for a steady, consistent indicator blink.",
    description:
      "The AAM POWER 2-pin electronic LED flasher relay solves hyper flashing, giving your indicators a smooth and consistent blinking pattern. It turns fitting LED turn-signal bulbs into a simple plug-and-play job and is engineered to work with most motorcycles.",
    features: [
      {
        title: "Hyper Flashing Fix",
        text: "Designed to eliminate hyper flashing, ensuring a smooth and consistent blinking pattern for the indicators.",
      },
      {
        title: "Hassle-Free Installation",
        text: "Installing LED bulbs for turn-signal lights becomes a breeze — a simple plug-and-play solution.",
      },
      {
        title: "High Quality",
        text: "Crafted from high-quality materials for reliable, long-lasting performance.",
      },
      {
        title: "Enhanced Compatibility",
        text: "Engineered to work with most motorcycles and bikes, making it a versatile solution.",
      },
    ],
    highlights: ["2-pin plug & play", "Fixes hyper flashing", "LED ready"],
    chip: "2-pin LED",
    tags: ["electrical"],
    card: { src: cutouts.flasherRelay, alt: "AAM POWER 2-pin electronic LED flasher relay", cutout: true },
    gallery: [
      { src: photos.techRelay, alt: "AAM POWER flasher relay beside its blue OEM Quality flasher relay box" },
      { src: photos.galleryRelay, alt: "AAM POWER 2-pin flasher relay standing upright" },
      { src: cutouts.flasherRelayBoxed, alt: "AAM POWER flasher relay with its packaging", cutout: true },
    ],
  },
  {
    slug: "control-cables",
    name: "Control Cables",
    category: "Controls",
    summary: "OEM-quality cables built for regular use and varying weather, made to fit 70cc bikes.",
    description:
      "AAM POWER control cables are built to OEM quality — a direct, seamless replacement for the original cables that maintains your bike's performance. Durable and reliable through regular use and varying weather, they deliver smooth, responsive control on 70cc motorcycles.",
    features: [
      {
        title: "Durable & Reliable",
        text: "Built to withstand the rigours of regular use and varying weather conditions.",
      },
      {
        title: "OEM Quality",
        text: "Designed as a direct and seamless replacement for the original cables, maintaining the bike's performance.",
      },
      {
        title: "Fits 70cc Bikes",
        text: "Suitable for 70cc bikes — a fitting choice for a wide variety of motorcycles with this engine capacity.",
      },
      {
        title: "Reliable Performance",
        text: "Consistent, reliable performance with smooth and responsive control over your motorcycle.",
      },
    ],
    highlights: ["OEM quality", "Fits 70cc bikes", "Smooth control"],
    chip: "70cc bikes",
    tags: ["cables"],
    card: { src: cutouts.controlCables, alt: "Coiled bundle of AAM POWER control cables with cable-end nipples", cutout: true },
    gallery: [
      { src: photos.techCables, alt: "Bundle of AAM POWER inner control cables with cable-end nipples" },
      { src: photos.galleryCables, alt: "Close-up of twisted AAM POWER control cable bundle" },
      { src: cutouts.controlCablesBundle, alt: "AAM POWER control cables bundled together", cutout: true },
    ],
  },
  {
    slug: "wheel-spokes",
    name: "Wheel Spokes & Nipples",
    category: "Wheels",
    summary: "Machine-made precision and a polished finish, from imported raw material built for longevity.",
    description:
      "AAM POWER wheel spokes and nipples are crafted with precision and attention to detail. Manufactured with advanced machinery and techniques from imported raw material, they are made to withstand the rigours of daily riding — and their polished finish adds a touch of elegance to your wheels.",
    features: [
      {
        title: "High-Quality Craftsmanship",
        text: "Crafted with precision and attention to detail, ensuring high quality in every aspect of their construction.",
      },
      {
        title: "Polished Finish",
        text: "A polished finish that adds a touch of elegance to your motorcycle's wheels.",
      },
      {
        title: "Machine-Made Precision",
        text: "Manufactured with advanced machinery and techniques for the utmost precision.",
      },
      {
        title: "Imported Raw Material for Longevity",
        text: "Materials chosen for durability and resilience, so spokes and nipples withstand daily riding and keep their integrity over a long lifespan.",
      },
    ],
    highlights: ["Machine-made precision", "Polished finish", "Imported material"],
    chip: "Polished finish",
    tags: ["wheels"],
    note: "Packed as AAM POWER Delux Wheel Spokes & Nipples.",
    card: { src: cutouts.wheelSpokes, alt: "AAM POWER polished wheel spokes with brass-finish nipples", cutout: true },
    gallery: [
      { src: photos.techSpokes, alt: "AAM POWER wheel spokes and nipples arranged on a studio backdrop" },
      { src: photos.gallerySpokesPack, alt: "AAM POWER wheel spokes and nipples beside the Delux pack" },
      { src: cutouts.wheelSpokesPack, alt: "AAM POWER Delux wheel spokes and nipples pack", cutout: true },
    ],
  },
];

export const productBySlug = Object.fromEntries(products.map((p) => [p.slug, p])) as Record<string, Product>;

/**
 * The wider AAM POWER range, as shown in the official product photography.
 * Names are taken from AAM POWER packaging where it appears in the photo,
 * otherwise they plainly describe the part shown. No specifications are given.
 */
export type RangeItem = { name: string; group: string; summary: string; tags: string[]; image: StaticImageData; alt: string };

export const range: RangeItem[] = [
  { name: "Ignition Switch", group: "Electrical", summary: "Ignition switch with keys and wiring, supplied in AAM POWER packaging.", tags: ["electrical", "ignition"], image: cutouts.ignitionSwitch, alt: "AAM POWER ignition switch with keys, wiring and box" },
  { name: "Handle Lock", group: "Security", summary: "Handle lock with keys, supplied in AAM POWER packaging.", tags: ["security"], image: cutouts.handleLock, alt: "AAM POWER handle lock with keys and box" },
  { name: "Fuel Tank Cap", group: "Security", summary: "Chrome lockable fuel tank cap, supplied with keys.", tags: ["security"], image: cutouts.fuelTankCap, alt: "AAM POWER chrome lockable fuel tank cap with keys" },
  { name: "Lever Holder Set", group: "Controls", summary: "Lever holder set with handlebar switch, in AAM POWER packaging.", tags: ["controls"], image: cutouts.leverHolderSet, alt: "AAM POWER lever holder set with handlebar switch and box" },
  { name: "Bearings", group: "Engine & Wheels", summary: "Bearings with orange seals, supplied in AAM POWER boxes.", tags: ["engine", "wheels"], image: cutouts.bearings, alt: "AAM POWER bearings with orange seals beside their box" },
  { name: "Oil Seals", group: "Engine", summary: "Set of black oil seals.", tags: ["engine"], image: cutouts.oilSeals, alt: "Set of AAM POWER black oil seals" },
  { name: "Valve Oil Seal", group: "Engine", summary: "Valve oil seals, supplied in AAM POWER packs.", tags: ["engine"], image: cutouts.valveOilSeal, alt: "AAM POWER valve oil seals with their pack" },
  { name: "Piston Kit", group: "Engine", summary: "Piston kit with pin, rings and circlips.", tags: ["engine"], image: cutouts.pistonKit, alt: "AAM POWER piston with pin, rings and circlips" },
  { name: "Spark Plug", group: "Engine", summary: "Spark plugs, supplied in AAM POWER boxes.", tags: ["ignition", "engine"], image: cutouts.sparkPlug, alt: "AAM POWER spark plugs with their box" },
  { name: "Outer Clutch", group: "Engine", summary: "Outer clutch, supplied in an AAM POWER box.", tags: ["engine"], image: cutouts.outerClutch, alt: "AAM POWER outer clutch with its box" },
  { name: "Magnet Plate", group: "Engine", summary: "Magnet plate, supplied in an AAM POWER box.", tags: ["electrical", "engine"], image: cutouts.magnetPlate, alt: "AAM POWER magnet plate with its box" },
  { name: "Sprocket Panel", group: "Drive", summary: "Sprocket panel, supplied in an AAM POWER box.", tags: ["drive"], image: cutouts.sprocketPanel, alt: "AAM POWER sprocket panel with its box" },
  { name: "Chain & Sprocket", group: "Drive", summary: "Drive chain with front and rear sprockets.", tags: ["drive"], image: cutouts.chainSprocket, alt: "AAM POWER drive chain with rear and front sprockets" },
];

/* Catalog --------------------------------------------------------------- */

/** One card in the home page product grid / search results. */
export type CatalogItem = {
  id: string;
  name: string;
  /** Category label shown in the mono slot of the card. */
  category: string;
  chip?: string;
  summary: string;
  image: ProductImage;
  tags: string[];
  /** Set for documented product lines, which have a detail page at /products/[slug]. */
  slug?: string;
};

export const catalog: CatalogItem[] = [
  ...products.map((p) => ({
    id: p.slug,
    name: p.name,
    category: p.category,
    chip: p.chip,
    summary: p.summary,
    image: p.card,
    tags: p.tags,
    slug: p.slug,
  })),
  ...range.map((r) => ({
    id: r.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: r.name,
    category: r.group,
    summary: r.summary,
    image: { src: r.image, alt: r.alt, cutout: true },
    tags: r.tags,
  })),
];

/** Number of catalog items carrying a category tag. */
export const countByTag = (tag: string) => catalog.filter((c) => c.tags.includes(tag)).length;
