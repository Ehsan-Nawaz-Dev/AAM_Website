import type { StaticImageData } from "next/image";
import { photos } from "./images";
import type { IconName } from "@/components/ui/Icon";

/**
 * Homepage copy. Every claim maps to the official product description
 * document, AAM POWER packaging or the verified company details in
 * company.ts. There are deliberately no invented statistics.
 */

export type NavItem = { label: string; href: string; section: string };

export const navItems: NavItem[] = [
  { label: "Home", href: "/", section: "top" },
  { label: "Our Products", href: "/#products", section: "products" },
  { label: "About Us", href: "/#about", section: "about" },
  { label: "Technology", href: "/#technology", section: "technology" },
  { label: "Contact Us", href: "/#contact", section: "contact" },
];

/* Hero ---------------------------------------------------------------- */

export type HeroSlide = {
  product: string;
  slug: string;
  image: StaticImageData;
  alt: string;
  /** CSS object-position for responsive cropping. */
  focus: string;
  callouts: [string, string];
};

export const heroSlides: HeroSlide[] = [
  {
    product: "Brake Shoe",
    slug: "brake-shoe",
    image: photos.heroBrakeShoe,
    alt: "AAM POWER brake shoes with honeycomb-pattern lining and return springs",
    focus: "58% 55%",
    callouts: ["Soft braking", "Imported raw material"],
  },
  {
    product: "Air Filter",
    slug: "air-filter",
    image: photos.heroAirFilter,
    alt: "Close-up of an AAM POWER air filter's pleated element",
    focus: "50% 40%",
    callouts: ["Perfect fit in 70cc models", "Quicker acceleration"],
  },
  {
    product: "Clutch & Brake Levers",
    slug: "levers",
    image: photos.heroLevers,
    alt: "Black AAM POWER clutch and brake levers photographed at a low angle",
    focus: "62% 60%",
    callouts: ["Enhanced grip", "Smooth, responsive action"],
  },
];

/* About --------------------------------------------------------------- */

export const aboutPillars = [
  {
    kicker: "Manufacturing",
    title: "Precision, by machine",
    text: "Advanced machinery and techniques let AAM POWER manufacture parts such as wheel spokes and nipples with machine-made precision and a polished finish.",
  },
  {
    kicker: "Philosophy",
    title: "Fit like the original",
    text: "Parts such as our control cables are made to OEM quality — a direct, seamless replacement that keeps a motorcycle performing the way it should.",
  },
  {
    kicker: "Quality",
    title: "Materials come first",
    text: "Imported raw materials, sourced from suppliers known for their quality standards, go into products such as our brake shoes and wheel spokes.",
  },
];

/* Showcase ------------------------------------------------------------ */

export type ShowcaseSpec = { value: string; count?: number; suffix?: string; label: string };

export type ShowcaseItem = {
  slug: string;
  index: string;
  category: string;
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
  focus: string;
  specs: ShowcaseSpec[];
  footnote?: string;
};

export const showcase: ShowcaseItem[] = [
  {
    slug: "brake-shoe",
    index: "01",
    category: "Brake Shoe",
    title: "Soft braking. Solid control.",
    text: "Made for smoother, more controlled deceleration, AAM POWER brake shoes help reduce the risk of skidding or losing control in a sudden stop. Imported raw material and a durable build mean fewer replacements and lower maintenance costs.",
    image: photos.showcaseBrakeShoe,
    alt: "Two AAM POWER brake shoes with honeycomb-pattern friction lining and return springs",
    focus: "50% 50%",
    specs: [
      { value: "Soft", label: "Braking for smooth, controlled deceleration" },
      { value: "Imported", label: "Raw material from quality-focused suppliers" },
      { value: "Durable", label: "Fewer replacements, lower maintenance costs" },
    ],
    footnote: "Also packed as AAM Power Plus soft brake lining.",
  },
  {
    slug: "air-filter",
    index: "02",
    category: "Air Filter",
    title: "Let the engine breathe.",
    text: "Efficient filtration and airflow help the engine respond faster and accelerate quicker, while a low-restriction design keeps filtration effective. Virgin plastic caps ensure a perfect fit in 70cc models.",
    image: photos.showcaseAirFilter,
    alt: "AAM POWER air filter standing beside its red AAM POWER air filter box",
    focus: "50% 55%",
    specs: [
      { value: "70cc", count: 70, suffix: "cc", label: "Perfect fit, with virgin plastic caps" },
      { value: "100%", count: 100, suffix: "%", label: "Performance, as guaranteed by AAM POWER" },
      { value: "Low", label: "Restriction for better engine response" },
    ],
  },
  {
    slug: "levers",
    index: "03",
    category: "Clutch & Brake Levers",
    title: "Grip you can feel. Action you can trust.",
    text: "Crafted from high-quality raw materials for excellent grip, AAM POWER levers pair flexibility with durability for a smooth, responsive action — built to handle frequent use and changing conditions.",
    image: photos.showcaseLevers,
    alt: "AAM POWER clutch and brake levers in black and chrome finishes",
    focus: "50% 50%",
    specs: [
      { value: "Grip", label: "Excellent grip from high-quality raw materials" },
      { value: "Smooth", label: "Flexible, responsive lever action" },
      { value: "2", count: 2, suffix: "", label: "Finishes — black and chrome" },
    ],
  },
];

/* Why choose ---------------------------------------------------------- */

export type Advantage = { icon: IconName; title: string; text: string };

export const advantages: Advantage[] = [
  {
    icon: "shield",
    title: "Safety-minded braking",
    text: "Soft braking gives smoother, more controlled deceleration, helping reduce the risk of skidding during sudden stops.",
  },
  {
    icon: "layers",
    title: "Imported raw materials",
    text: "Key product lines are built from imported materials sourced from suppliers known for their quality standards.",
  },
  {
    icon: "target",
    title: "OEM-quality fit",
    text: "Parts designed as direct, seamless replacements that maintain your motorcycle's original performance.",
  },
  {
    icon: "clock",
    title: "Long working life",
    text: "Made to withstand frequent use and varying weather, so you replace parts less often and spend less on maintenance.",
  },
  {
    icon: "bolt",
    title: "Plug-and-play electrics",
    text: "The 2-pin electronic LED flasher relay ends hyper flashing and installs in a simple plug-and-play step.",
  },
  {
    icon: "grid",
    title: "One brand, a complete range",
    text: "Braking, filtration, controls, electrical, engine and wheel parts — all from a single, registered brand.",
  },
];

/* Technology ---------------------------------------------------------- */

export type TechTopic = {
  id: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  image: StaticImageData;
  alt: string;
  focus: string;
  product: { slug: string; name: string };
};

export const techTopics: TechTopic[] = [
  {
    id: "precision",
    label: "Precision Manufacturing",
    title: "Machine-made precision",
    text: "AAM POWER uses advanced machinery and techniques to manufacture wheel spokes and nipples with the utmost precision and attention to detail — then finishes them with a polished surface.",
    points: ["Advanced machinery & techniques", "Precision in every detail", "Polished finish"],
    image: photos.techSpokes,
    alt: "Polished AAM POWER wheel spokes and brass-finish nipples",
    focus: "50% 50%",
    product: { slug: "wheel-spokes", name: "Wheel Spokes & Nipples" },
  },
  {
    id: "materials",
    label: "Material Selection",
    title: "Imported raw materials",
    text: "Brake shoes, wheel spokes and nipples are made from imported raw materials, chosen for their quality standards, durability and resilience — so they keep their integrity through the rigours of daily riding.",
    points: ["Quality-focused suppliers", "Durable and resilient", "Long service life"],
    image: photos.techBrakeLining,
    alt: "AAM POWER brake shoe with its friction lining facing the camera",
    focus: "50% 55%",
    product: { slug: "brake-shoe", name: "Brake Shoe" },
  },
  {
    id: "airflow",
    label: "Airflow Engineering",
    title: "Filtration without restriction",
    text: "AAM POWER air filters are designed for efficient filtration and airflow, minimising restriction so the engine breathes better, responds faster and accelerates quicker.",
    points: ["Low-restriction design", "Virgin plastic caps, 70cc fit", "Engine protection"],
    image: photos.techAirFilter,
    alt: "Top view of an AAM POWER air filter and its moulded cap",
    focus: "50% 50%",
    product: { slug: "air-filter", name: "Air Filter" },
  },
  {
    id: "electronics",
    label: "Electronic Control",
    title: "Steady LED signalling",
    text: "The 2-pin electronic LED flasher relay eliminates hyper flashing for a smooth, consistent indicator blink, and turns the switch to LED turn-signal bulbs into a plug-and-play job.",
    points: ["Hyper flashing fix", "2-pin plug-and-play", "Works with most motorcycles"],
    image: photos.techRelay,
    alt: "AAM POWER flasher relay next to its OEM Quality box",
    focus: "50% 55%",
    product: { slug: "flasher-relay", name: "Flasher Relay" },
  },
  {
    id: "fit",
    label: "OEM-Quality Fit",
    title: "Engineered to replace the original",
    text: "AAM POWER control cables are made to OEM quality as a direct, seamless replacement for the original — maintaining your bike's performance with smooth, responsive control through regular use and varying weather.",
    points: ["OEM quality", "Fits 70cc bikes", "Smooth, responsive control"],
    image: photos.techCables,
    alt: "Bundle of AAM POWER inner control cables with cable-end nipples",
    focus: "45% 50%",
    product: { slug: "control-cables", name: "Control Cables" },
  },
];

export const marqueeItems = [
  "Brake Shoes",
  "Air Filters",
  "Clutch & Brake Levers",
  "Control Cables",
  "Flasher Relays",
  "Wheel Spokes & Nipples",
];
