/**
 * Verified AAM POWER company details.
 *
 * Source: the company's own "Social Website" project
 * (D:/Projects/AAM POWER WEBSIE/Social Website/components/socialLinks.ts)
 * and AAM POWER packaging/logo artwork. Nothing here is invented — add new
 * channels only when they are confirmed by the company.
 */

export const company = {
  name: "AAM POWER",
  /** The logo carries the ® registered-trademark mark. */
  mark: "AAM POWER®",
  tagline: "Motorcycle Spare Parts",
  /** Printed on AAM POWER packaging ("We believe in quality."). */
  slogan: "We believe in quality.",
  /** This brand website's address; NEXT_PUBLIC_SITE_URL overrides it at build time (e.g. a test address). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aampower.com.pk",
  /** The AAM POWER online store, a separate site; NEXT_PUBLIC_STORE_URL overrides it. */
  storeUrl: process.env.NEXT_PUBLIC_STORE_URL || "https://store.aampower.com",
  location: {
    label: "Visit Us",
    address: "Bahar Chowk, Masoom Shah Road, Writers Colony, Multan",
    city: "Multan",
    region: "Punjab",
    country: "Pakistan",
    countryCode: "PK",
    mapsUrl:
      "https://www.google.com/maps/place/AAM+POWER/data=!4m2!3m1!1s0x0:0xb39fe26f3f51f1c9?sa=X&ved=1t:2428&ictx=111",
    geo: { lat: 30.20023, lng: 71.4943242 },
  },
  whatsapp: {
    display: "0321 8630227",
    international: "+92 321 8630227",
    number: "923218630227",
  },
} as const;

export type SocialId = "facebook" | "instagram" | "youtube" | "whatsapp";

export type SocialLink = {
  id: SocialId;
  name: string;
  handle: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  { id: "facebook", name: "Facebook", handle: "/AAMPOWER", href: "https://www.facebook.com/AAMPOWER/" },
  { id: "instagram", name: "Instagram", handle: "@aam_power", href: "https://www.instagram.com/aam_power/" },
  { id: "youtube", name: "YouTube", handle: "@AAMPOWER", href: "https://www.youtube.com/@AAMPOWER/" },
  { id: "whatsapp", name: "WhatsApp", handle: company.whatsapp.display, href: `https://wa.me/${company.whatsapp.number}` },
];

/** Build a WhatsApp chat link, optionally with a pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${company.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function productInquiryMessage(product?: string): string {
  return product
    ? `Hello AAM POWER, I would like to know more about your ${product}.`
    : "Hello AAM POWER, I would like to make a product inquiry.";
}

/** A page of the online store, e.g. storeLink("/deals"). */
export const storeLink = (path = "/") => `${company.storeUrl}${path === "/" ? "" : path}`;

/** Where to buy a catalog part online: its store page, or its category in the store. */
export const buyOnlineLink = (item: { slug?: string; tags: string[] }) =>
  item.slug ? storeLink(`/products/${item.slug}`) : storeLink(item.tags[0] ? `/products?category=${item.tags[0]}` : "/products");
