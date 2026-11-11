import type { Dict, Lang } from "../i18n";

/** Contact details that every button on the site reads from. */
export interface ContactInfo {
  phoneDisplay: string;
  phoneIntl: string;
  whatsapp: string;
  telegram: string;
  telegramHandle: string;
}

/**
 * Replace `{name}` placeholders in a template string. Used for the offer
 * headline copy, which the owner edits in the dashboard.
 */
export function fill(template: string, vars: Record<string, string | number | undefined>): string {
  if (!template) return "";
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = vars[key];
    return value === undefined || value === null ? match : String(value);
  });
}

const WA = "https://wa.me/251953850002";
const TG = "https://t.me/mahir_7219";

/** Bundled defaults — overridden by `site_config.contact` when the DB has them. */
export const DEFAULT_CONTACT: ContactInfo = {
  phoneDisplay: "0953 850 002",
  phoneIntl: "+251953850002",
  whatsapp: WA,
  telegram: TG,
  telegramHandle: "@mahir_7219",
};

function base(href: string) {
  return href.split("?")[0];
}

/** WhatsApp link carrying an exact message. */
export function waMessage(contact: ContactInfo, text: string) {
  return `${base(contact.whatsapp)}?text=${encodeURIComponent(text)}`;
}

/** Telegram link carrying the same message. */
export function tgMessage(contact: ContactInfo, text: string) {
  return `${base(contact.telegram)}?text=${encodeURIComponent(text)}`;
}

/** WhatsApp link with the (editable) pre-filled message. */
export function waLink(contact: ContactInfo, t: Dict, code?: string | null) {
  const lines = [t.share.waIntro];
  if (code) lines.push(fill(t.share.offerCode, { code }));
  return waMessage(contact, lines.join("\n"));
}

/** Telegram link with the same pre-filled message. */
export function tgLink(contact: ContactInfo, t: Dict, code?: string | null) {
  const lines = [t.share.tgIntro];
  if (code) lines.push(fill(t.share.offerCode, { code }));
  return tgMessage(contact, lines.join("\n"));
}

export function telLink(contact: ContactInfo) {
  return `tel:${contact.phoneIntl.replace(/[^\d+]/g, "")}`;
}

export function holidayName(t: Dict, id: string): string {
  const table = t.holidays as Record<string, { name: string; greeting: string } | undefined>;
  return table[id]?.name ?? id;
}

export function holidayGreeting(t: Dict, id: string): string {
  const table = t.holidays as Record<string, { name: string; greeting: string } | undefined>;
  return table[id]?.greeting ?? "";
}

export type { Lang };
