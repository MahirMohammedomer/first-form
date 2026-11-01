/* -------------------------------------------------------------------------
 * Holiday engine for Firstform
 * Computes Ethiopian public holidays (fixed + movable) and the major Islamic
 * holidays for any year, so the holiday offer switches on automatically.
 *
 *  • Ethiopian fixed-date holidays: converted from the Ethiopian calendar.
 *  • Fasika / Siklet: Julian (Orthodox) Easter computus.
 *  • Islamic holidays: tabular (arithmetic) Hijri calendar. Real dates depend
 *    on moon sighting and may differ by ±1 day — well inside the 6-day window.
 * ---------------------------------------------------------------------- */

export type HolidayKind = "ethiopian" | "islamic";

export interface Holiday {
  id: string;
  kind: HolidayKind;
  /** Local midnight of the holiday */
  date: Date;
  name: { en: string; am: string };
  greeting: { en: string; am: string };
}

export const OFFER_DAYS_BEFORE = 3;
export const OFFER_DAYS_AFTER = 2;
export const OFFER_DISCOUNT = 0.2;

/* ------------------------- calendar arithmetic ------------------------- */

const floor = Math.floor;

/** Gregorian (proleptic) → Julian Day Number */
function gregorianToJdn(y: number, m: number, d: number) {
  const a = floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + floor((153 * mm + 2) / 5) + 365 * yy + floor(yy / 4) - floor(yy / 100) + floor(yy / 400) - 32045;
}

/** Julian Day Number → Gregorian [y, m, d] */
function jdnToGregorian(jdn: number): [number, number, number] {
  const a = jdn + 32044;
  const b = floor((4 * a + 3) / 146097);
  const c = a - floor((146097 * b) / 4);
  const d = floor((4 * c + 3) / 1461);
  const e = c - floor((1461 * d) / 4);
  const m = floor((5 * e + 2) / 153);
  const day = e - floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * floor(m / 10);
  const year = 100 * b + d - 4800 + floor(m / 10);
  return [year, month, day];
}

/** Ethiopian calendar date → JDN (epoch verified: Meskerem 1, 2016 = 12 Sep 2023) */
const ETHIOPIC_EPOCH = 1724221;
function ethiopicToJdn(y: number, m: number, d: number) {
  return ETHIOPIC_EPOCH + 365 * (y - 1) + floor(y / 4) + 30 * (m - 1) + d - 1;
}

/** Julian calendar date → JDN */
function julianToJdn(y: number, m: number, d: number) {
  const a = floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + floor((153 * mm + 2) / 5) + 365 * yy + floor(yy / 4) - 32083;
}

/** Orthodox (Julian) Easter for a Gregorian year → JDN (Meeus' Julian algorithm) */
function orthodoxEasterJdn(year: number) {
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  return julianToJdn(year, month, day);
}

/** Tabular Islamic (Hijri) date → JDN (Kuwaiti algorithm) */
function hijriToJdn(y: number, m: number, d: number) {
  return floor((11 * y + 3) / 30) + 354 * y + 30 * m - floor((m - 1) / 2) + d + 1948440 - 385;
}

function jdnToLocalDate(jdn: number) {
  const [y, m, d] = jdnToGregorian(jdn);
  return new Date(y, m - 1, d);
}

/* ------------------------------ holidays -------------------------------- */

type Meta = Omit<Holiday, "date">;

const META: Record<string, Meta> = {
  enkutatash: { id: "enkutatash", kind: "ethiopian", name: { en: "Enkutatash (Ethiopian New Year)", am: "እንቁጣጣሽ" }, greeting: { en: "Melkam Addis Amet!", am: "መልካም አዲስ ዓመት!" } },
  meskel: { id: "meskel", kind: "ethiopian", name: { en: "Meskel", am: "መስቀል" }, greeting: { en: "Melkam Meskel!", am: "መልካም መስቀል!" } },
  genna: { id: "genna", kind: "ethiopian", name: { en: "Genna (Ethiopian Christmas)", am: "ገና" }, greeting: { en: "Melkam Genna!", am: "መልካም ገና!" } },
  timket: { id: "timket", kind: "ethiopian", name: { en: "Timket", am: "ጥምቀት" }, greeting: { en: "Melkam Timket!", am: "መልካም ጥምቀት!" } },
  adwa: { id: "adwa", kind: "ethiopian", name: { en: "Adwa Victory Day", am: "የአድዋ ድል በዓል" }, greeting: { en: "Happy Adwa Victory Day!", am: "መልካም የአድዋ ድል በዓል!" } },
  siklet: { id: "siklet", kind: "ethiopian", name: { en: "Siklet (Good Friday)", am: "ስቅለት" }, greeting: { en: "Blessed Siklet", am: "መልካም ስቅለት" } },
  fasika: { id: "fasika", kind: "ethiopian", name: { en: "Fasika (Ethiopian Easter)", am: "ፋሲካ" }, greeting: { en: "Melkam Fasika!", am: "መልካም ፋሲካ!" } },
  labour: { id: "labour", kind: "ethiopian", name: { en: "Labour Day", am: "የላብ አደሮች ቀን" }, greeting: { en: "Happy Labour Day!", am: "መልካም የላብ አደሮች ቀን!" } },
  patriots: { id: "patriots", kind: "ethiopian", name: { en: "Patriots' Victory Day", am: "የአርበኞች ድል ቀን" }, greeting: { en: "Happy Patriots' Day!", am: "መልካም የአርበኞች ቀን!" } },
  ginbot20: { id: "ginbot20", kind: "ethiopian", name: { en: "Ginbot 20", am: "ግንቦት 20" }, greeting: { en: "Happy Ginbot 20!", am: "መልካም ግንቦት 20!" } },
  eidfitr: { id: "eidfitr", kind: "islamic", name: { en: "Eid al-Fitr", am: "ኢድ አል ፈጥር" }, greeting: { en: "Eid Mubarak!", am: "ኢድ ሙባረክ!" } },
  eidadha: { id: "eidadha", kind: "islamic", name: { en: "Eid al-Adha (Arefa)", am: "ኢድ አል አድሃ (አረፋ)" }, greeting: { en: "Eid Mubarak!", am: "ኢድ ሙባረክ!" } },
  mawlid: { id: "mawlid", kind: "islamic", name: { en: "Mawlid", am: "መውሊድ" }, greeting: { en: "Happy Mawlid!", am: "መልካም መውሊድ!" } },
};

const make = (id: string, jdn: number): Holiday => ({ ...META[id], date: jdnToLocalDate(jdn) });

/** All tracked holidays whose Gregorian date falls within [fromYear, toYear]. */
export function holidaysForYears(fromYear: number, toYear: number): Holiday[] {
  const list: Holiday[] = [];
  const minJdn = gregorianToJdn(fromYear, 1, 1);
  const maxJdn = gregorianToJdn(toYear, 12, 31);
  const push = (id: string, jdn: number) => {
    if (jdn >= minJdn && jdn <= maxJdn) list.push(make(id, jdn));
  };

  // Ethiopian-calendar fixed dates (Ethiopian year E begins in Gregorian E+7)
  for (let e = fromYear - 8; e <= toYear - 7; e++) {
    push("enkutatash", ethiopicToJdn(e, 1, 1));
    push("meskel", ethiopicToJdn(e, 1, 17));
    push("timket", ethiopicToJdn(e, 5, 11));
    push("adwa", ethiopicToJdn(e, 6, 23));
    push("patriots", ethiopicToJdn(e, 8, 27));
    push("ginbot20", ethiopicToJdn(e, 9, 20));
  }

  for (let g = fromYear; g <= toYear; g++) {
    // Genna is always 7 January (Tahsas 29, or 28 after an Ethiopian leap year)
    push("genna", gregorianToJdn(g, 1, 7));
    push("labour", gregorianToJdn(g, 5, 1));
    const easter = orthodoxEasterJdn(g);
    push("siklet", easter - 2);
    push("fasika", easter);
  }

  // Islamic holidays
  const hFrom = floor(((fromYear - 622) * 33) / 32) - 1;
  const hTo = floor(((toYear - 622) * 33) / 32) + 1;
  for (let h = hFrom; h <= hTo; h++) {
    push("mawlid", hijriToJdn(h, 3, 12));
    push("eidfitr", hijriToJdn(h, 10, 1));
    push("eidadha", hijriToJdn(h, 12, 10));
  }

  return list.sort((a, b) => a.date.getTime() - b.date.getTime());
}

/* ------------------------------- offers --------------------------------- */

export interface ActiveOffer {
  holiday: Holiday;
  /** ms — first moment of the offer */
  start: number;
  /** ms — first moment AFTER the offer (end of holiday + 2 days) */
  end: number;
  /** "pre" = before the holiday itself, "during" = holiday day or after */
  phase: "pre" | "during";
  code: string;
}

const dayShift = (d: Date, days: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime();

export function offerWindow(h: Holiday) {
  return { start: dayShift(h.date, -OFFER_DAYS_BEFORE), end: dayShift(h.date, OFFER_DAYS_AFTER + 1) };
}

/**
 * Returns the active holiday offer at `nowMs`, or null.
 * Overlapping windows (e.g. Siklet + Fasika) are merged: the headline holiday
 * is the latest one, and the offer runs until the latest window closes.
 */
export function getActiveOffer(nowMs: number): ActiveOffer | null {
  const y = new Date(nowMs).getFullYear();
  const candidates = holidaysForYears(y - 1, y + 1)
    .map((h) => ({ h, ...offerWindow(h) }))
    .filter((w) => nowMs >= w.start && nowMs < w.end);
  if (!candidates.length) return null;

  const headline = candidates.reduce((a, b) => (b.h.date > a.h.date ? b : a));
  const start = Math.min(...candidates.map((c) => c.start));
  const end = Math.max(...candidates.map((c) => c.end));
  const phase: ActiveOffer["phase"] = nowMs < headline.h.date.getTime() ? "pre" : "during";
  return { holiday: headline.h, start, end, phase, code: `${headline.h.id.toUpperCase()}20` };
}

/** Next upcoming holiday after nowMs (used for internal previews). */
export function getNextHoliday(nowMs: number): Holiday | null {
  const y = new Date(nowMs).getFullYear();
  return holidaysForYears(y, y + 1).find((h) => h.date.getTime() > nowMs) ?? null;
}
