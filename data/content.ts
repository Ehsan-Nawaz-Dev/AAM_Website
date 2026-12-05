import type { StaticImageData } from "next/image";
import { photos } from "./images";

/**
 * Home page copy and navigation, following the AAM Power design export
 * (power_website_redesign/aam_power_home). Product claims come only from
 * the official PRODUCTS DESCRIPTION document; photos are the official
 * AAM POWER product photography.
 */

export type NavItem = { label: string; href: string; current?: boolean };

/** Primary navigation (design order, without the dealer section). */
export const navItems: NavItem[] = [
  { label: "Home", href: "/", current: true },
  { label: "Products", href: "/#products" },
  { label: "About", href: "/about" },
  { label: "Feedback", href: "/feedback" },
  { label: "Follow Us", href: "/follow-us" },
  { label: "Contact Us", href: "/#contact" },
  { label: "User Area", href: "/user-area" },
];

/** Footer "Navigation" column. */
export const footerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "View Products", href: "/#products" },
  { label: "User Area", href: "/user-area" },
];

/* Hero carousel ------------------------------------------------------- */

export type HeroSlide = {
  /** Product slug, opened by "View Specs". */
  slug: string;
  badge: string;
  /** Badge colour, alternating as in the design (secondary / primary). */
  badgeTone: "secondary" | "primary";
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
  /** CSS object-position for the cover crop. */
  focus: string;
};

export const heroSlides: HeroSlide[] = [
  {
    slug: "brake-shoe",
    badge: "BRAKING",
    badgeTone: "secondary",
    title: "Soft-Braking Brake Shoes",
    text: "Smoother, more controlled stops from brake shoes made with imported raw material — durable, long-lasting and built to cut replacement and maintenance costs.",
    image: photos.heroBrakeShoe,
    alt: "AAM POWER brake shoes with honeycomb-pattern lining and return springs",
    focus: "60% 55%",
  },
  {
    slug: "flasher-relay",
    badge: "ELECTRICAL",
    badgeTone: "primary",
    title: "2-Pin Electronic LED Flasher Relay",
    text: "Fixes hyper flashing for a smooth, consistent indicator blink, and makes fitting LED turn-signal bulbs a simple plug-and-play job on most motorcycles.",
    image: photos.techRelay,
    alt: "AAM POWER 2-pin LED flasher relay next to its OEM Quality box",
    focus: "50% 55%",
  },
  {
    slug: "air-filter",
    badge: "FILTRATION",
    badgeTone: "secondary",
    title: "Air Filters for 70cc Motorcycles",
    text: "Efficient filtration and airflow help the engine breathe better and accelerate quicker, while virgin plastic caps ensure a perfect fit in 70cc models.",
    image: photos.showcaseAirFilter,
    alt: "AAM POWER air filter standing beside its red AAM POWER air filter box",
    focus: "50% 55%",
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

/** Product slugs shown in the "Top Selling Products" grid, in order. */
export const topSelling = ["brake-shoe", "control-cables", "flasher-relay", "air-filter"];
