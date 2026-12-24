import { siteConfig } from "@/data/siteConfig";

/**
 * Generates a WhatsApp wa.me link using the configured business number
 * from `src/data/siteConfig.ts`.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const digitsOnly = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(productName: string, sku?: string): string {
  const ref = sku ? ` (${sku})` : "";
  return `Hello Gard Electro-Mech, I visited your website and would like to enquire about ${productName}${ref}.`;
}
