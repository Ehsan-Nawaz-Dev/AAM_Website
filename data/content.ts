import type { StaticImageData } from "next/image";
import { photos } from "./images";

/**
 * Home page copy and navigation, following the AAM Power design export
 * (power_website_redesign/aam_power_home). Product claims come only from
 * the official PRODUCTS DESCRIPTION document; photos are the official
 * AAM POWER product photography.
 */

export type NavItem = {
  label: string;
  href: string;
  /** Set to false for pages that are not built yet, so the link is not prefetched (a 404). */
  prefetch?: false;
};

/** Primary navigation (design order, without the dealer section). */
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about", prefetch: false },
  { label: "Feedback", href: "/feedback", prefetch: false },
  { label: "Follow Us", href: "/follow-us", prefetch: false },
  { label: "Contact Us", href: "/#contact" },
  { label: "User Area", href: "/user-area", prefetch: false },
];

/** Footer "Navigation" column. */
export const footerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "View Products", href: "/products" },
  { label: "User Area", href: "/user-area", prefetch: false },
];

/* Hero carousel ------------------------------------------------------- */

export type HeroSlide = {
  product: string;
  /** Product slug, opened by "Explore details". */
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

/* Quick part search --------------------------------------------------- */

/** "Popular" category pills (design labels), matched against catalog tags. */
export const popularFilters = [
  { label: "Electrical", tag: "electrical" },
  { label: "Ignition", tag: "ignition" },
  { label: "Cables & Wires", tag: "cables" },
  { label: "Brakes", tag: "brakes" },
] as const;

/** Category chips on the products page (design labels first, then the rest of the range). */
export const catalogFilters = [
  { label: "Electrical", tag: "electrical" },
  { label: "Ignition", tag: "ignition" },
  { label: "Cables & Wires", tag: "cables" },
  { label: "Brakes", tag: "brakes" },
  { label: "Engine", tag: "engine" },
  { label: "Controls", tag: "controls" },
  { label: "Wheels", tag: "wheels" },
  { label: "Drive", tag: "drive" },
  { label: "Security", tag: "security" },
] as const;

/** Product slugs shown in the "Top Selling Products" strip, in order. */
export const topSelling = ["brake-shoe", "control-cables", "flasher-relay", "air-filter"];
