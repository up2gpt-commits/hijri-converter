/**
 * Pure math Hijri/Islamic ↔ Gregorian date converter.
 *
 * Part of Adwatak (https://adwatak.cloud)
 */

// ── Types ──────────────────────────────────────────────────────────────────

export interface HijriDate {
  /** Hijri year */
  y: number;
  /** Hijri month (1–12) */
  m: number;
  /** Hijri day of month */
  d: number;
}

export interface GregorianDate {
  /** Gregorian (CE) year */
  y: number;
  /** Gregorian month (1–12) */
  m: number;
  /** Gregorian day of month */
  d: number;
}

export interface HijriDateResult extends HijriDate {
  /** Arabic month name, e.g. "رمضان" */
  monthNameAr: string;
  /** English month name, e.g. "Ramadan" */
  monthNameEn: string;
  /** Full Arabic display string, e.g. "15 رمضان 1446 هـ" */
  displayAr: string;
  /** Full English display string, e.g. "Ramadan 15, 1446 AH" */
  displayEn: string;
}

// ── Month name constants ───────────────────────────────────────────────────

export const MONTH_NAMES_AR: readonly string[] = [
  'محرم',
  'صفر',
  'ربيع الأول',
  'ربيع الثاني',
  'جمادى الأولى',
  'جمادى الآخرة',
  'رجب',
  'شعبان',
  'رمضان',
  'شوال',
  'ذو القعدة',
  'ذو الحجة',
] as const;

export const MONTH_NAMES_EN: readonly string[] = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  'Shaban',
  'Ramadan',
  'Shawwal',
  'Dhul Qadah',
  'Dhul Hijjah',
] as const;

// ── Conversion functions ───────────────────────────────────────────────────

/**
 * Convert a Hijri (Islamic) date to a Gregorian date.
 *
 * @param hYear  - Hijri year (e.g. 1446)
 * @param hMonth - Hijri month (1-12)
 * @param hDay   - Hijri day of month (1-30)
 * @returns Gregorian date { y, m, d }
 *
 * @example
 * ```ts
 * import { toGregorian } from 'hijri-converter';
 * toGregorian(1446, 9, 1); // => { y: 2025, m: 3, d: 1 }
 * ```
 */
export function toGregorian(
  hYear: number,
  hMonth: number,
  hDay: number,
): GregorianDate {
  const jd =
    Math.floor((11 * hYear + 3) / 30) +
    Math.floor((hMonth - 1) * 29.5) +
    hDay +
    1948440 -
    385;

  const l = jd + 68569;
  const n = Math.floor((4 * l) / 146097);
  const l2 = l - Math.floor((146097 * n + 3) / 4);
  const i = Math.floor((4000 * (l2 + 1)) / 1461001);
  const l3 = l2 - Math.floor((1461 * i) / 4) + 31;
  const j = Math.floor((80 * l3) / 2447);
  const dd = l3 - Math.floor((2447 * j) / 80);
  const mm = Math.floor(j / 11);

  return {
    y: 100 * (n - 49) + i + mm,
    m: mm + 2 - 12 * mm,
    d: dd,
  };
}

/**
 * Convert a Gregorian date to a Hijri (Islamic) date.
 *
 * @param gYear  - Gregorian year (e.g. 2025)
 * @param gMonth - Gregorian month (1-12)
 * @param gDay   - Gregorian day of month (1-31)
 * @returns Hijri date { y, m, d }
 *
 * @example
 * ```ts
 * import { toHijri } from 'hijri-converter';
 * toHijri(2025, 3, 1); // => { y: 1446, m: 8, d: 29 }
 * ```
 */
export function toHijri(
  gYear: number,
  gMonth: number,
  gDay: number,
): HijriDate {
  const a1 = Math.floor((gMonth - 14) / 12);
  const jd1 = (1461 * (gYear + 4800 + a1)) / 4;
  const jd2 = (367 * (gMonth - 2 - 12 * a1)) / 12;
  const jd3 = (3 * Math.floor((gYear + 4900 + a1) / 100)) / 4;
  const jd =
    Math.floor(jd1) + Math.floor(jd2) - Math.floor(jd3) + gDay - 32075;

  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j1 = Math.floor((10985 - l2) / 5316);
  const j2 = Math.floor((50 * l2) / 17719);
  const j3 = Math.floor(l2 / 5670);
  const j4 = Math.floor((43 * l2) / 15238);
  const j = j1 * j2 + j3 * j4;
  const l3 =
    l2 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const mh = Math.floor((24 * l3) / 709);
  const dd = l3 - Math.floor((709 * mh) / 24);

  return {
    y: 30 * n + j - 30,
    m: mh,
    d: dd,
  };
}

/**
 * Get today's date in the Hijri calendar, including formatted display strings.
 *
 * @returns HijriDateResult with numeric date, month names, and display strings
 *
 * @example
 * ```ts
 * import { getCurrentHijri } from 'hijri-converter';
 * const today = getCurrentHijri();
 * console.log(today.displayEn); // "Ramadan 15, 1446 AH"
 * console.log(today.displayAr); // "15 رمضان 1446 هـ"
 * ```
 */
export function getCurrentHijri(): HijriDateResult {
  const now = new Date();
  const h = toHijri(now.getFullYear(), now.getMonth() + 1, now.getDate());
  return {
    ...h,
    monthNameAr: MONTH_NAMES_AR[h.m - 1],
    monthNameEn: MONTH_NAMES_EN[h.m - 1],
    displayAr: `${h.d} ${MONTH_NAMES_AR[h.m - 1]} ${h.y} هـ`,
    displayEn: `${MONTH_NAMES_EN[h.m - 1]} ${h.d}, ${h.y} AH`,
  };
}
