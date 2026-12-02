import {
  DEFAULT_REGION,
  PRICING_REGIONS,
  REGION_CURRENCIES,
  type PricingRegion,
  type SupportedCurrency,
} from './regions';

export {
  DEFAULT_REGION,
  PRICING_REGIONS,
  REGION_CURRENCIES,
  SUPPORTED_CURRENCIES,
  detectCountryFromHeaders,
  isLowerPricedRegion,
  isPricingRegion,
  isSupportedCurrency,
  normalizeCountryCode,
  regionForCountry,
  regionFromHeaders,
  type PricingRegion,
  type SupportedCurrency,
} from './regions';

/**
 * Plans, prices and the free/paid feature matrix: the ONE place to change them.
 *
 * Everything that sells, prices or gates something reads from here: the
 * pricing and checkout pages, the account page, the entitlement decisions in
 * src/lib/billing/entitlements.ts, the server that creates Stripe payments and
 * subscriptions, and scripts/stripe-setup.ts, which creates the matching
 * products and prices in Stripe. docs/BILLING.md explains how to change a
 * price safely (in short: a new price needs a new lookup key).
 *
 * Amounts are in minor currency units (cents / paise / kuruş / centavos) and
 * INCLUDE VAT / applicable taxes: the price on the page is the price charged.
 * Stripe prices are created with tax_behavior 'inclusive'.
 *
 * Regional pricing follows Steam's native regional model (src/lib/billing/regions.ts):
 * each region has its own native price schedule with no crossed-out "discount"
 * badges, while EU/EEA countries share one uniform EUR schedule.
 */

export type Feature =
  | 'guides'
  | 'samples'
  | 'diagnostic'
  | 'official_scores'
  | 'practice'
  | 'timed_section'
  | 'simulation'
  | 'study_plan'
  | 'ai_tutor';

export type PlanKey = 'exam_pass' | 'plus' | 'premium' | 'all_access' | 'single_exam';

/** 'on-sale' can be bought; 'coming-soon' is shown but refused at checkout; 'legacy' is honoured but no longer sold. */
export type PlanStatus = 'on-sale' | 'coming-soon' | 'legacy';

export const CURRENCY = 'eur' as const;

/** How long a Single Exam Pass lasts: calendar months from the confirmed payment. */
export const PASS_ACCESS_MONTHS = 6;

export interface PlanDefinition {
  key: PlanKey;
  /** 'all-exams' covers every exam; 'one-exam' covers the one exam stored with the purchase. */
  scope: 'all-exams' | 'one-exam';
  status: PlanStatus;
  /** 'one-time': paid once for a fixed access period. 'subscription': renews until cancelled. */
  billing: 'one-time' | 'subscription';
  /** Stripe product id, created by scripts/stripe-setup.ts. */
  productId: string;
  features: readonly Feature[];
}

/** The exam features every paid plan opens for the exams it covers. */
const EXAM_FEATURES = ['practice', 'timed_section', 'simulation', 'study_plan'] as const satisfies readonly Feature[];

export const PLANS: Record<PlanKey, PlanDefinition> = {
  exam_pass: {
    key: 'exam_pass',
    scope: 'one-exam',
    status: 'on-sale',
    billing: 'one-time',
    productId: 'examer_exam_pass',
    features: [...EXAM_FEATURES],
  },
  plus: {
    key: 'plus',
    scope: 'all-exams',
    status: 'on-sale',
    billing: 'subscription',
    productId: 'examer_plus',
    features: [...EXAM_FEATURES],
  },
  premium: {
    key: 'premium',
    scope: 'all-exams',
    status: 'coming-soon',
    billing: 'subscription',
    productId: 'examer_premium',
    features: [...EXAM_FEATURES, 'ai_tutor'],
  },
  // Earlier plans (the €39.00 "All access" and €19.99 "Single exam" monthly
  // subscriptions, and through LEGACY_LOOKUP_KEYS the first Premium plans).
  all_access: {
    key: 'all_access',
    scope: 'all-exams',
    status: 'legacy',
    billing: 'subscription',
    productId: 'examer_all_access',
    features: [...EXAM_FEATURES, 'ai_tutor'],
  },
  single_exam: {
    key: 'single_exam',
    scope: 'one-exam',
    status: 'legacy',
    billing: 'subscription',
    productId: 'examer_single_exam',
    features: [...EXAM_FEATURES],
  },
};

export const PLAN_KEYS = Object.keys(PLANS) as PlanKey[];

/** The plans the pricing page shows, in order (Free is not a plan here). */
export const DISPLAYED_PLANS = ['exam_pass', 'plus', 'premium'] as const satisfies readonly PlanKey[];
export type DisplayedPlan = (typeof DISPLAYED_PLANS)[number];

/** Each thing a buyer can be charged for. */
export type PriceKey =
  | 'exam_pass'
  | 'plus_month'
  | 'plus_year'
  | 'premium_month'
  | 'premium_year'
  | 'all_access_month'
  | 'single_exam_month';

/** Active & planned keys that have regional equivalents. */
export type RegionalPriceKey = 'exam_pass' | 'plus_month' | 'plus_year' | 'premium_month' | 'premium_year';

export interface PriceDefinition {
  key: PriceKey;
  plan: PlanKey;
  /** Charged once or each period, in minor units (cents/paise/kuruş/centavos), taxes included. */
  amount: number;
  /** ISO 4217 lowercase currency code for Stripe ('eur', 'usd', 'gbp', 'inr', 'try', 'brl'). */
  currency: SupportedCurrency;
  /** 'once' for a one-time payment; otherwise how often it renews. */
  interval: 'once' | 'month' | 'year';
  /**
   * The Stripe price is found by this lookup key. Prices in Stripe cannot be
   * edited, so changing `amount` means bumping the suffix (…_v2) and running
   * scripts/stripe-setup.ts.
   */
  lookupKey: string;
  /** Pricing region this definition belongs to ('eur' for the base/legacy EUR catalogue). */
  region: PricingRegion;
}

/** Base EUR price catalogue (also holds the legacy EUR subscriptions). */
export const PRICES: Record<PriceKey, PriceDefinition> = {
  exam_pass: { key: 'exam_pass', plan: 'exam_pass', amount: 2399, currency: 'eur', interval: 'once', lookupKey: 'examer_pass_exam_v1', region: 'eur' },
  plus_month: { key: 'plus_month', plan: 'plus', amount: 799, currency: 'eur', interval: 'month', lookupKey: 'examer_plus_month_v1', region: 'eur' },
  plus_year: { key: 'plus_year', plan: 'plus', amount: 5999, currency: 'eur', interval: 'year', lookupKey: 'examer_plus_year_v1', region: 'eur' },
  // Planned, not on sale: never created in Stripe by stripe-setup, refused by the checkout.
  premium_month: { key: 'premium_month', plan: 'premium', amount: 1499, currency: 'eur', interval: 'month', lookupKey: 'examer_premium_month_v2', region: 'eur' },
  premium_year: { key: 'premium_year', plan: 'premium', amount: 11900, currency: 'eur', interval: 'year', lookupKey: 'examer_premium_year_v2', region: 'eur' },
  // Sold before 2026-10-29; their subscribers keep them until they end.
  all_access_month: {
    key: 'all_access_month',
    plan: 'all_access',
    amount: 3900,
    currency: 'eur',
    interval: 'month',
    lookupKey: 'examer_all_access_monthly_eur_v1',
    region: 'eur',
  },
  single_exam_month: {
    key: 'single_exam_month',
    plan: 'single_exam',
    amount: 1999,
    currency: 'eur',
    interval: 'month',
    lookupKey: 'examer_single_exam_monthly_eur_v1',
    region: 'eur',
  },
};

function makeRegionalBook(
  region: PricingRegion,
  amounts: { exam_pass: number; plus_month: number; plus_year: number; premium_month: number; premium_year: number },
): Record<RegionalPriceKey, PriceDefinition> {
  if (region === 'eur') {
    return {
      exam_pass: PRICES.exam_pass,
      plus_month: PRICES.plus_month,
      plus_year: PRICES.plus_year,
      premium_month: PRICES.premium_month,
      premium_year: PRICES.premium_year,
    };
  }
  const currency = REGION_CURRENCIES[region];
  return {
    exam_pass: {
      key: 'exam_pass',
      plan: 'exam_pass',
      amount: amounts.exam_pass,
      currency,
      interval: 'once',
      lookupKey: `examer_pass_exam_${region}_v1`,
      region,
    },
    plus_month: {
      key: 'plus_month',
      plan: 'plus',
      amount: amounts.plus_month,
      currency,
      interval: 'month',
      lookupKey: `examer_plus_month_${region}_v1`,
      region,
    },
    plus_year: {
      key: 'plus_year',
      plan: 'plus',
      amount: amounts.plus_year,
      currency,
      interval: 'year',
      lookupKey: `examer_plus_year_${region}_v1`,
      region,
    },
    premium_month: {
      key: 'premium_month',
      plan: 'premium',
      amount: amounts.premium_month,
      currency,
      interval: 'month',
      lookupKey: `examer_premium_month_${region}_v1`,
      region,
    },
    premium_year: {
      key: 'premium_year',
      plan: 'premium',
      amount: amounts.premium_year,
      currency,
      interval: 'year',
      lookupKey: `examer_premium_year_${region}_v1`,
      region,
    },
  };
}

/**
 * Native Steam-style price schedules for every pricing region.
 * All amounts are in 2-decimal minor units (cents, pence, paise, kuruş, centavos).
 */
export const REGIONAL_PRICES: Readonly<Record<PricingRegion, Readonly<Record<RegionalPriceKey, PriceDefinition>>>> = {
  eur: makeRegionalBook('eur', { exam_pass: 2399, plus_month: 799, plus_year: 5999, premium_month: 1499, premium_year: 11900 }),
  gbp: makeRegionalBook('gbp', { exam_pass: 1999, plus_month: 699, plus_year: 4999, premium_month: 1299, premium_year: 9900 }),
  usd: makeRegionalBook('usd', { exam_pass: 2499, plus_month: 799, plus_year: 5999, premium_month: 1499, premium_year: 11900 }),
  inr: makeRegionalBook('inr', { exam_pass: 89900, plus_month: 29900, plus_year: 219900, premium_month: 59900, premium_year: 449900 }),
  try: makeRegionalBook('try', { exam_pass: 39900, plus_month: 13900, plus_year: 99900, premium_month: 26900, premium_year: 199900 }),
  brl: makeRegionalBook('brl', { exam_pass: 6990, plus_month: 2490, plus_year: 17990, premium_month: 4490, premium_year: 34900 }),
  usd_mid: makeRegionalBook('usd_mid', { exam_pass: 1399, plus_month: 449, plus_year: 3299, premium_month: 899, premium_year: 6900 }),
  usd_low: makeRegionalBook('usd_low', { exam_pass: 999, plus_month: 349, plus_year: 2499, premium_month: 649, premium_year: 4900 }),
};

export const PRICE_KEYS = Object.keys(PRICES) as PriceKey[];

/** What the checkout can sell today, in the order it offers them. */
export const OFFERS = PRICE_KEYS.filter((key) => PLANS[PRICES[key].plan].status === 'on-sale') as Array<'exam_pass' | 'plus_month' | 'plus_year'>;

/** Returns the regional price book for `region` (defaults to `eur`). */
export function pricesForRegion(region: PricingRegion = DEFAULT_REGION): Readonly<Record<RegionalPriceKey, PriceDefinition>> {
  return REGIONAL_PRICES[region] ?? REGIONAL_PRICES.eur;
}

/** Resolves a specific price key for a pricing region (legacy keys always stay on EUR). */
export function resolvePrice(key: PriceKey, region: PricingRegion = DEFAULT_REGION): PriceDefinition {
  const book = pricesForRegion(region);
  if (Object.prototype.hasOwnProperty.call(book, key)) {
    return book[key as RegionalPriceKey];
  }
  return PRICES[key];
}

/** Every regional PriceDefinition across all regions (including planned & legacy EUR), indexed by lookupKey. */
const ALL_KNOWN_PRICES: ReadonlyMap<string, PriceDefinition> = (() => {
  const map = new Map<string, PriceDefinition>();
  for (const def of Object.values(PRICES)) map.set(def.lookupKey, def);
  for (const region of PRICING_REGIONS) {
    for (const def of Object.values(REGIONAL_PRICES[region])) {
      map.set(def.lookupKey, def);
    }
  }
  return map;
})();

/** Every PriceDefinition for plans currently on sale across all regions (created/verified by scripts/stripe-setup.ts). */
export function allRegionalSalePrices(): PriceDefinition[] {
  const list: PriceDefinition[] = [];
  for (const region of PRICING_REGIONS) {
    const book = REGIONAL_PRICES[region];
    for (const offer of OFFERS) {
      list.push(book[offer]);
    }
  }
  return list;
}

/** The prices of a plan, in PRICE_KEYS order (for a given region). */
export function pricesOf(plan: PlanKey, region: PricingRegion = DEFAULT_REGION): PriceDefinition[] {
  return PRICE_KEYS.filter((key) => PRICES[key].plan === plan).map((key) => resolvePrice(key, region));
}

export const PLAN_COPY = {
  plans: {
    exam_pass: { name: 'Single Exam Pass', tagline: 'One exam of your choice for six months. Paid once; it does not renew.' },
    plus: { name: 'Plus', tagline: 'Every exam on the site, billed monthly or yearly until you cancel.' },
    premium: { name: 'Premium', tagline: 'Everything in Plus and the AI tutor. Coming soon.' },
    all_access: { name: 'All access', tagline: 'Every exam on the site, plus the AI tutor. No longer sold.' },
    single_exam: { name: 'Single exam', tagline: 'One exam of your choice, billed monthly. No longer sold.' },
  } satisfies Record<PlanKey, { name: string; tagline: string }>,
  legacyPremium: { name: 'Premium (earlier plan)' },
  free: {
    name: 'Free',
    tagline: 'Guides, sample questions, a free diagnostic for every exam and official score tracking.',
  },
  features: {
    guides: 'Exam guides, study courses, format and scoring pages',
    samples: 'Sample questions',
    diagnostic: 'The free diagnostic for every exam',
    official_scores: 'Tracking your official practice-test scores',
    practice: 'Topic practice and retries with worked explanations, fresh questions every session',
    timed_section: 'Timed sections at the published pace',
    simulation: 'Full-length simulations, where the exam offers one',
    study_plan: 'Study plan and progress tracking',
    ai_tutor: 'AI tutor: hints, deeper explanations, after-test guides',
  } satisfies Record<Feature, string>,
  vatNote: 'VAT included where applicable.',
} as const;

/** Free without any plan. */
export const FREE_FEATURES: readonly Feature[] = ['guides', 'samples', 'diagnostic', 'official_scores'];

export const DIAGNOSTIC_NEEDS_ACCOUNT = true;

export const LEGACY_LOOKUP_KEYS: Readonly<Record<string, PlanKey>> = {
  examer_premium_monthly_v1: 'all_access',
  examer_premium_quarterly_v1: 'all_access',
  examer_premium_yearly_v1: 'all_access',
};

export const ACCESS_POLICY = {
  grantingStatuses: ['active', 'trialing'] as readonly string[],
  pastDueKeepsAccessUntilPeriodEnd: true,
  renewalGraceHours: 48,
} as const;

/** Features in the order the pricing page lists them. */
export const FEATURE_ORDER: readonly Feature[] = [
  'guides',
  'samples',
  'diagnostic',
  'official_scores',
  'practice',
  'timed_section',
  'simulation',
  'study_plan',
  'ai_tutor',
];

export function isPlanKey(value: unknown): value is PlanKey {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(PLANS, value);
}

export function isPriceKey(value: unknown): value is PriceKey {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(PRICES, value);
}

export function isOnSale(price: PriceKey): boolean {
  return PLANS[PRICES[price].plan].status === 'on-sale';
}

export function isFreeFeature(feature: Feature): boolean {
  return FREE_FEATURES.includes(feature);
}

export function planIncludes(plan: PlanKey, feature: Feature): boolean {
  return isFreeFeature(feature) || PLANS[plan].features.includes(feature);
}

/** The price behind a Stripe lookup key, across all regional and base price books. */
export function priceForLookupKey(lookupKey: string | null | undefined): PriceDefinition | null {
  if (!lookupKey) return null;
  return ALL_KNOWN_PRICES.get(lookupKey) ?? null;
}

/** The plan a Stripe price grants, from its lookup key; null for a price that is not ours. */
export function planForLookupKey(lookupKey: string | null | undefined): PlanKey | null {
  if (!lookupKey) return null;
  return priceForLookupKey(lookupKey)?.plan ?? LEGACY_LOOKUP_KEYS[lookupKey] ?? null;
}

/** A first-generation Premium subscription (named as it was sold, with the benefits it was sold with). */
export function isLegacyPremium(lookupKey: string | null | undefined): boolean {
  return Boolean(lookupKey && Object.prototype.hasOwnProperty.call(LEGACY_LOOKUP_KEYS, lookupKey));
}

export function suggestedPlanFor(feature: Feature, examKey: string | null = null): PlanKey | null {
  if (isFreeFeature(feature)) return null;
  const onSale = PLAN_KEYS.filter((key) => PLANS[key].status === 'on-sale' && PLANS[key].features.includes(feature));
  if (onSale.length === 0) return null;
  const scoped = examKey ? onSale.find((key) => PLANS[key].scope === 'one-exam') : undefined;
  return scoped ?? onSale.find((key) => PLANS[key].scope === 'all-exams') ?? onSale[0]!;
}

export interface FeatureRow {
  feature: Feature;
  label: string;
  free: boolean;
  plans: Record<DisplayedPlan, boolean>;
}

/** The free/paid matrix, as the pricing page and docs show it. */
export function featureMatrix(): FeatureRow[] {
  return FEATURE_ORDER.map((feature) => ({
    feature,
    label: PLAN_COPY.features[feature],
    free: isFreeFeature(feature),
    plans: Object.fromEntries(DISPLAYED_PLANS.map((key) => [key, planIncludes(key, feature)])) as Record<DisplayedPlan, boolean>,
  }));
}

/** What a practice session needs, from its format. */
export function featureForSession(
  blueprint: { mode: 'practice' | 'diagnostic' | 'simulation' | 'review'; timing: 'untimed' | 'per_part' | 'overall' },
  options: { freeTest?: boolean } = {},
): Feature {
  if (options.freeTest) return 'diagnostic';
  if (blueprint.mode === 'simulation') return 'simulation';
  if (blueprint.mode === 'practice' && blueprint.timing !== 'untimed') return 'timed_section';
  return 'practice';
}

/**
 * What the yearly Plus price saves against twelve monthly payments, as a
 * whole percentage rounded down (never overstated), and what it works out at
 * per month. The pricing copy takes both from here.
 */
export function annualSaving(monthly: PriceDefinition = PRICES.plus_month, yearly: PriceDefinition = PRICES.plus_year) {
  const twelveMonths = monthly.amount * 12;
  return {
    percent: Math.floor(((twelveMonths - yearly.amount) / twelveMonths) * 100),
    perMonthCents: yearly.amount / 12,
  };
}

export function annualSavingForRegion(region: PricingRegion = DEFAULT_REGION) {
  const book = pricesForRegion(region);
  return annualSaving(book.plus_month, book.plus_year);
}

/**
 * The end of a fixed access term: `months` calendar months after `start`, at
 * the same time of day, in UTC. A day the target month lacks becomes its last
 * day (31 August + 6 months = 28 February, or 29 in a leap year).
 */
export function addCalendarMonths(start: Date, months: number): Date {
  const year = start.getUTCFullYear();
  const month = start.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(
    Date.UTC(
      year,
      month,
      Math.min(start.getUTCDate(), lastDay),
      start.getUTCHours(),
      start.getUTCMinutes(),
      start.getUTCSeconds(),
      start.getUTCMilliseconds(),
    ),
  );
}

/**
 * Formats an amount in minor units (cents / paise / kuruş / centavos) in the
 * given currency and language: "€23.99" (en, eur), "₹899.00" (en, inr),
 * "$9.99" (en, usd), "R$ 69,90" (pt/es/it, brl).
 */
export function formatPrice(cents: number, locale = 'en', currency: SupportedCurrency | string = CURRENCY): string {
  const code = (currency || CURRENCY).toUpperCase();
  return new Intl.NumberFormat(locale, { style: 'currency', currency: code }).format(cents / 100);
}

/** Formats a price rounded to whole currency units, for "approximately €5 a month". */
export function formatWholePrice(cents: number, locale = 'en', currency: SupportedCurrency | string = CURRENCY): string {
  const code = (currency || CURRENCY).toUpperCase();
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: code,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(cents / 100);
}
