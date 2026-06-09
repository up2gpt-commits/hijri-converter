/**
 * Pure math Hijri/Islamic ↔ Gregorian date converter.
 *
 * Part of Adwatak (https://adwatak.cloud)
 */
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
export declare const MONTH_NAMES_AR: readonly string[];
export declare const MONTH_NAMES_EN: readonly string[];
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
export declare function toGregorian(hYear: number, hMonth: number, hDay: number): GregorianDate;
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
export declare function toHijri(gYear: number, gMonth: number, gDay: number): HijriDate;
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
export declare function getCurrentHijri(): HijriDateResult;
//# sourceMappingURL=index.d.ts.map