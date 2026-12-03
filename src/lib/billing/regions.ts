/**
 * Steam-style regional pricing tiers and country-to-region resolution.
 *
 * Principles:
 *   1. Native regional prices, never "discounts" or crossed-out numbers: each
 *      region simply has its own price table in its currency.
 *   2. EU Geo-Blocking compliance (Regulation (EU) 2018/302): every EU/EEA
 *      country resolves to the uniform `eur` tier.
 *   3. Local currencies for key markets (EUR, GBP, USD, INR, TRY, BRL) plus
 *      two Steam-style regional USD tiers (`usd_mid` and `usd_low`) covering
 *      developing economies across Latin America, Eastern Europe/Caucasus,
 *      MENA, South/Southeast Asia, Central Asia and Africa.
 *   4. Unknown/missing headers (local dev, unit tests, static snapshots, Tor)
 *      fall back safely to `eur`.
 *   5. Only the geo header the hosting edge itself writes is read (see
 *      detectCountryFromHeaders): any other one can be sent by the visitor.
 */

import { onCloudflareWorkers } from '../runtime';

export const SUPPORTED_CURRENCIES = ['eur', 'gbp', 'usd', 'inr', 'try', 'brl'] as const;
export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];

export const PRICING_REGIONS = ['eur', 'gbp', 'usd', 'inr', 'try', 'brl', 'usd_mid', 'usd_low'] as const;
export type PricingRegion = (typeof PRICING_REGIONS)[number];

export const DEFAULT_REGION: PricingRegion = 'eur';

export const REGION_CURRENCIES: Readonly<Record<PricingRegion, SupportedCurrency>> = {
  eur: 'eur',
  gbp: 'gbp',
  usd: 'usd',
  inr: 'inr',
  try: 'try',
  brl: 'brl',
  usd_mid: 'usd',
  usd_low: 'usd',
};

/**
 * EU-27, EEA/EFTA and European EUR-using territories. Kept on one uniform EUR
 * schedule so EU/EEA buyers are never segmented by nationality or IP.
 */
const EUR_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'IS', 'LI', 'NO', 'CH', 'AD', 'MC', 'SM', 'VA', 'ME', 'XK', 'AX', 'FO', 'GI', 'SJ',
  'GF', 'GP', 'MQ', 'RE', 'YT', 'PM', 'BL', 'MF',
]);

const GBP_COUNTRIES = new Set(['GB', 'GG', 'JE', 'IM']);

/**
 * Upper-middle income economies (~40-45% lower than standard USD/EUR, matching
 * Steam's LATAM-USD / CIS-USD / SEA tiers).
 */
const USD_MID_COUNTRIES = new Set([
  // Latin America & Caribbean (outside Brazil, which has native BRL)
  'AR', 'BO', 'BS', 'BB', 'BZ', 'CL', 'CO', 'CR', 'CU', 'DM', 'DO', 'EC', 'GD', 'GT',
  'GY', 'HN', 'JM', 'LC', 'MX', 'NI', 'PA', 'PE', 'PY', 'SR', 'SV', 'TT', 'UY', 'VC', 'VE',
  // Non-EU Eastern Europe, Balkans, Caucasus & Kazakhstan
  'AL', 'AM', 'AZ', 'BA', 'BY', 'GE', 'KZ', 'MD', 'MK', 'RS', 'RU', 'UA',
  // Upper-middle Asia & Southern Africa
  'BW', 'CN', 'FJ', 'MU', 'MY', 'NA', 'TH', 'ZA',
]);

/**
 * Lower-middle & low-income economies (~58% lower than standard USD/EUR,
 * matching Steam's South Asia / MENA / Sub-Saharan Africa tiers; India and
 * Turkey have their own native INR and TRY schedules at the same level).
 */
const USD_LOW_COUNTRIES = new Set([
  // South Asia (outside India -> INR)
  'AF', 'BD', 'BT', 'LK', 'MV', 'NP', 'PK',
  // Southeast & East Asia developing
  'ID', 'KH', 'LA', 'MM', 'MN', 'PG', 'PH', 'TL', 'VN',
  // MENA (outside high-income Gulf & Israel)
  'DZ', 'EG', 'IQ', 'IR', 'JO', 'LB', 'LY', 'MA', 'PS', 'SY', 'TN', 'YE',
  // Central Asia
  'KG', 'TJ', 'TM', 'UZ',
  // Sub-Saharan Africa
  'AO', 'BF', 'BI', 'BJ', 'CD', 'CF', 'CG', 'CI', 'CM', 'CV', 'DJ', 'ER', 'ET', 'GA',
  'GH', 'GM', 'GN', 'GQ', 'GW', 'KE', 'KM', 'LR', 'LS', 'MG', 'ML', 'MR', 'MW', 'MZ',
  'NE', 'NG', 'RW', 'SC', 'SD', 'SL', 'SN', 'SO', 'SS', 'ST', 'SZ', 'TD', 'TG', 'TZ',
  'UG', 'ZM', 'ZW',
]);

export function isSupportedCurrency(value: unknown): value is SupportedCurrency {
  return typeof value === 'string' && (SUPPORTED_CURRENCIES as readonly string[]).includes(value.toLowerCase());
}

export function isPricingRegion(value: unknown): value is PricingRegion {
  return typeof value === 'string' && (PRICING_REGIONS as readonly string[]).includes(value);
}

/** Normalises a 2-letter ISO country code, rejecting Cloudflare's XX (unknown) and T1 (Tor). */
export function normalizeCountryCode(raw: string | null | undefined): string | null {
  const code = raw?.trim().toUpperCase() ?? '';
  if (!/^[A-Z]{2}$/.test(code) || code === 'XX' || code === 'T1') return null;
  return code;
}

/**
 * Reads the visitor's country from the geo header of the edge the app runs
 * behind, and from no other header. Vercel overwrites `x-vercel-ip-country`
 * on every request, but passes a visitor's own `cf-ipcountry` through
 * untouched; Cloudflare does the reverse. Reading the other host's header
 * would let anyone pick the cheapest region with a browser extension, and the
 * checkout's country-mismatch check would compare against the same forged
 * value. So: `cf-ipcountry` only inside the Cloudflare Workers runtime,
 * `x-vercel-ip-country` everywhere else (Vercel, local dev, tests).
 *
 * Returns null when that header is missing (local dev, static snapshots).
 * `onCloudflare` is only overridden by tests.
 */
export function detectCountryFromHeaders(
  headers: { get(name: string): string | null } | null | undefined,
  onCloudflare: boolean = onCloudflareWorkers,
): string | null {
  if (!headers) return null;
  return normalizeCountryCode(headers.get(onCloudflare ? 'cf-ipcountry' : 'x-vercel-ip-country'));
}

/** Maps an ISO 3166-1 alpha-2 country code to its pricing region (`eur` when unknown). */
export function regionForCountry(country: string | null | undefined): PricingRegion {
  const code = normalizeCountryCode(country);
  if (!code) return DEFAULT_REGION;
  if ( code === 'IN' ) return 'inr';
  if ( code === 'TR' ) return 'try';
  if ( code === 'BR' ) return 'brl';
  if (EUR_COUNTRIES.has(code)) return 'eur';
  if (GBP_COUNTRIES.has(code)) return 'gbp';
  if (USD_LOW_COUNTRIES.has(code)) return 'usd_low';
  if (USD_MID_COUNTRIES.has(code)) return 'usd_mid';
  return 'usd';
}

/** Resolves the pricing region directly from incoming request headers. */
export function regionFromHeaders(
  headers: { get(name: string): string | null } | null | undefined,
): PricingRegion {
  return regionForCountry(detectCountryFromHeaders(headers));
}

/**
 * Whether this region carries lower regional pricing (requiring country
 * residence confirmation and billing-address matching to prevent VPN hopping).
 */
export function isLowerPricedRegion(region: PricingRegion): boolean {
  return region === 'inr' || region === 'try' || region === 'brl' || region === 'usd_mid' || region === 'usd_low';
}
