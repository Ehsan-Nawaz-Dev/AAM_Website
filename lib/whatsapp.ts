"use client";

import { whatsappLink } from "@/data/company";

/**
 * Builds a WhatsApp message from form fields. Empty fields are left out.
 * The site has no server or verified email, so forms hand their message to
 * WhatsApp, the company's verified channel, for the visitor to send.
 */
export function composeMessage(intro: string, fields: [label: string, value: string][], body?: string): string {
  const lines = fields.filter(([, value]) => value.trim() !== "").map(([label, value]) => `${label}: ${value.trim()}`);
  return [intro, "", ...lines, ...(body?.trim() ? ["", body.trim()] : [])].join("\n");
}

/** Opens WhatsApp (app or web) in a new tab with the message ready to send. */
export function openWhatsApp(message: string): void {
  window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
}
