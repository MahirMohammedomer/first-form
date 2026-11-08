/* -------------------------------------------------------------------------
 * Holiday offer engine for Firstform
 *
 * The automatic 20% price reduction is ACTIVE ONLY on three days:
 *   1. Day one of Ramadan
 *   2. Eid al-Fitr
 *   3. Eid al-Adha
 *
 * All other days — including Ethiopian holidays, Mawlid, and the days
 * around these three holidays — are charged at normal prices.
 *
 * Dates use the tabular (arithmetic) Hijri calendar. Actual dates depend on
 * moon sighting and may differ by ±1 day. If you want to widen the offer
 * window around these days, change OFFER_DAYS_BEFORE / OFFER_DAYS_AFTER.
 * ---------------------------------------------------------------------- */

export interface Holiday {
  id: string;
  /** Local midnight of the holiday */
  date: Date;
  name: { en: string; am: string };
  greeting: { en: string; am: string };
}

export const OFFER_DAYS_BEFORE = 0;
export const OFFER_DAYS_AFTER = 0;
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

/** Tabular Islamic (Hijri) date → JDN (Kuwaiti algorithm) */
function hijriToJdn(y: number, m: number, d: number) {
  return floor((11 * y + 3) / 30) + 354 * y + 30 * m - floor((m - 1) / 2) + d + 1948440 - 385;
}

function jdnToLocalDate(jdn: number) {
  const [y, m, d] = jdnToGregorian(jdn);
  return new Date(y, m - 1, d);
}

/* ------------------------------ holidays -------------------------------- */

const META: Record<string, Omit<Holiday, "date">> = {
  ramadan1: {
    id: "ramadan1",
    name: { en: "Day 1 of Ramadan", am: "የረመዳን የመጀመሪያ ቀን" },
    greeting: { en: "Ramadan Mubarak!", am: "ረመዳን ሙባረክ!" },
  },
  eidfitr: {
    id: "eidfitr",
    name: { en: "Eid al-Fitr", am: "የኢድ አል ፈጥር በዓል" },
    greeting: { en: "Eid Mubarak!", am: "ኢድ ሙባረክ!" },
  },
  eidadha: {
    id: "eidadha",
    name: { en: "Eid al-Adha", am: "የአረፋ በዓል" },
    greeting: { en: "Eid Mubarak!", am: "ኢድ ሙባረክ!" },
  },
};

const make = (id: string, jdn: number): Holiday => ({ ...META[id], date: jdnToLocalDate(jdn) });

/** The only three days the automatic discount is active, within [fromYear, toYear]. */
export function holidaysForYears(fromYear: number, toYear: number): Holiday[] {
  const list: Holiday[] = [];
  const minJdn = gregorianToJdn(fromYear, 1, 1);
  const maxJdn = gregorianToJdn(toYear, 12, 31);
  const push = (id: string, jdn: number) => {
    if (jdn >= minJdn && jdn <= maxJdn) list.push(make(id, jdn));
  };

  // Islamic holidays (Ramadan = month 9, Shawwal = month 10, Dhul-Hijjah = month 12)
  const hFrom = floor(((fromYear - 622) * 33) / 32) - 1;
  const hTo = floor(((toYear - 622) * 33) / 32) + 1;
  for (let h = hFrom; h <= hTo; h++) {
    push("ramadan1", hijriToJdn(h, 9, 1));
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
  /** ms — first moment AFTER the offer */
  end: number;
  /** "during" = the holiday day itself (only phase with a 0-day window) */
  phase: "pre" | "during";
  code: string;
}

const dayShift = (d: Date, days: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime();

export function offerWindow(h: Holiday) {
  return { start: dayShift(h.date, -OFFER_DAYS_BEFORE), end: dayShift(h.date, OFFER_DAYS_AFTER + 1) };
}

/**
 * Returns the active offer at `nowMs`, or null.
 * Only Day 1 of Ramadan, Eid al-Fitr and Eid al-Adha can return an offer.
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
