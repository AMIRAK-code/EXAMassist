import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CURRENCY,
  FREE_FEATURES,
  LEGACY_LOOKUP_KEYS,
  OFFERS,
  PASS_ACCESS_MONTHS,
  PLANS,
  PLAN_COPY,
  PLAN_KEYS,
  PRICES,
  PRICE_KEYS,
  PRICING_REGIONS,
  REGIONAL_PRICES,
  addCalendarMonths,
  allRegionalSalePrices,
  annualSaving,
  annualSavingForRegion,
  detectCountryFromHeaders,
  featureForSession,
  featureMatrix,
  formatPrice,
  formatWholePrice,
  isLegacyPremium,
  isLowerPricedRegion,
  planForLookupKey,
  planIncludes,
  priceForLookupKey,
  pricesForRegion,
  regionForCountry,
  regionFromHeaders,
  suggestedPlanFor,
} from '@/lib/billing/plans';
import { assertBillingConfig, billingConfigProblems, billingSettings, BillingConfigError } from '@/lib/billing/config';
import { buildAppearance } from '@/components/billing/stripe-appearance';
import { EXAM_CONFIGS } from '@/lib/exams/registry';
import { LOCALES } from '@/i18n/locales';

/** The plan definitions are the contract the owner edits; these pin what was agreed on 2026-10-29. */

describe('plans', () => {
  it('prices the pass at €23.99 once and Plus at €7.99 a month or €59.99 a year, in euros, VAT included', () => {
    expect(CURRENCY).toBe('eur');
    expect(PRICES.exam_pass).toMatchObject({ plan: 'exam_pass', amount: 2399, interval: 'once', lookupKey: 'examer_pass_exam_v1' });
    expect(PRICES.plus_month).toMatchObject({ plan: 'plus', amount: 799, interval: 'month', lookupKey: 'examer_plus_month_v1' });
    expect(PRICES.plus_year).toMatchObject({ plan: 'plus', amount: 5999, interval: 'year', lookupKey: 'examer_plus_year_v1' });
    expect(formatPrice(PRICES.exam_pass.amount)).toBe('€23.99');
    expect(formatPrice(PRICES.plus_month.amount)).toBe('€7.99');
    expect(formatPrice(PRICES.plus_year.amount)).toBe('€59.99');
    expect(PLAN_COPY.vatNote).toMatch(/VAT included/);
  });

  it('sells only the pass and Plus; Premium is announced, never on sale', () => {
    expect(OFFERS).toEqual(['exam_pass', 'plus_month', 'plus_year']);
    expect(PLANS.premium.status).toBe('coming-soon');
    expect(PRICES.premium_month.amount).toBe(1499);
    expect(PRICES.premium_year.amount).toBe(11900);
    expect(PLANS.all_access.status).toBe('legacy');
    expect(PLANS.single_exam.status).toBe('legacy');
  });

  it('gives the pass one exam for six calendar months, paid once, without the AI tutor', () => {
    expect(PLANS.exam_pass).toMatchObject({ scope: 'one-exam', billing: 'one-time' });
    expect(PASS_ACCESS_MONTHS).toBe(6);
    expect(planIncludes('exam_pass', 'ai_tutor')).toBe(false);
    expect(addCalendarMonths(new Date('2026-10-29T15:04:05Z'), 6).toISOString()).toBe('2027-04-29T15:04:05.000Z');
    expect(addCalendarMonths(new Date('2026-08-31T00:00:00Z'), 6).toISOString()).toBe('2027-02-28T00:00:00.000Z');
    expect(addCalendarMonths(new Date('2027-08-31T00:00:00Z'), 6).toISOString()).toBe('2028-02-29T00:00:00.000Z');
  });

  it('works out the yearly saving the copy states: 37%, approximately €5 a month', () => {
    const saving = annualSaving();
    expect(saving.percent).toBe(37);
    expect(formatWholePrice(saving.perMonthCents)).toBe('€5');
    // Every language states the computed figure, never a hard-coded one.
    for (const locale of LOCALES) {
      const billing = JSON.parse(fs.readFileSync(path.resolve(`messages/${locale}/billing.json`), 'utf8'));
      expect(billing.pricing.plus.yearlySaving, locale).toContain('{percent}');
      expect(billing.pricing.plus.yearlyApprox, locale).toContain('{price}');
    }
  });

  it('never promises unlimited AI use, in any language', () => {
    const unlimited = /unlimited|illimitat|sınırsız|ilimitad|nieograniczon|illimit/i;
    for (const locale of LOCALES) {
      for (const ns of ['billing', 'practice', 'about']) {
        const text = fs.readFileSync(path.resolve(`messages/${locale}/${ns}.json`), 'utf8');
        expect(text.match(unlimited), `${locale}/${ns}`).toBeNull();
      }
    }
  });

  it('gives every price a unique lookup key and every plan a unique product id, distinct from the first Premium keys', () => {
    const keys = PRICE_KEYS.map((key) => PRICES[key].lookupKey);
    expect(new Set(keys).size).toBe(keys.length);
    expect(new Set(PLAN_KEYS.map((key) => PLANS[key].productId)).size).toBe(PLAN_KEYS.length);
    for (const key of keys) expect(LEGACY_LOOKUP_KEYS).not.toHaveProperty(key);
  });

  it('resolves current and earlier prices to plans, and ignores prices that are not ours', () => {
    expect(planForLookupKey(PRICES.exam_pass.lookupKey)).toBe('exam_pass');
    expect(planForLookupKey(PRICES.plus_year.lookupKey)).toBe('plus');
    expect(planForLookupKey(PRICES.all_access_month.lookupKey)).toBe('all_access');
    expect(planForLookupKey(PRICES.single_exam_month.lookupKey)).toBe('single_exam');
    // The first Premium plans opened everything, the AI tutor included, and still do.
    expect(planForLookupKey('examer_premium_quarterly_v1')).toBe('all_access');
    expect(planIncludes('all_access', 'ai_tutor')).toBe(true);
    expect(isLegacyPremium('examer_premium_monthly_v1')).toBe(true);
    expect(isLegacyPremium(PRICES.premium_month.lookupKey)).toBe(false);
    expect(planForLookupKey('another_product_monthly')).toBeNull();
    expect(planForLookupKey(null)).toBeNull();
  });
});

describe('the free/paid matrix', () => {
  const row = (feature: string) => featureMatrix().find((r) => r.feature === feature)!;

  it('keeps guides, sample questions, the diagnostic and official score tracking free', () => {
    expect([...FREE_FEATURES].sort()).toEqual(['diagnostic', 'guides', 'official_scores', 'samples']);
    for (const feature of ['guides', 'samples', 'diagnostic', 'official_scores']) {
      expect(row(feature)).toMatchObject({ free: true, plans: { exam_pass: true, plus: true, premium: true } });
    }
  });

  it('puts practice, timed sections, simulations and study plans in the pass, Plus and Premium', () => {
    for (const feature of ['practice', 'timed_section', 'simulation', 'study_plan']) {
      expect(row(feature)).toMatchObject({ free: false, plans: { exam_pass: true, plus: true, premium: true } });
    }
  });

  it('keeps the AI tutor for Premium only, so nothing on sale suggests it', () => {
    expect(row('ai_tutor')).toMatchObject({ free: false, plans: { exam_pass: false, plus: false, premium: true } });
    expect(suggestedPlanFor('ai_tutor', 'gmat')).toBeNull();
    expect(suggestedPlanFor('practice', 'gmat')).toBe('exam_pass');
    expect(suggestedPlanFor('practice', null)).toBe('plus');
    expect(suggestedPlanFor('diagnostic')).toBeNull();
  });

  it('labels every feature for the pricing page', () => {
    for (const r of featureMatrix()) expect(r.label.length).toBeGreaterThan(3);
  });
});
describe('what a session needs', () => {
  it('maps every format of every exam to a feature', () => {
    for (const config of EXAM_CONFIGS) {
      for (const blueprint of config.blueprints) {
        const feature = featureForSession(blueprint);
        if (blueprint.mode === 'simulation') expect(feature).toBe('simulation');
        else if (blueprint.mode === 'practice' && blueprint.timing !== 'untimed') expect(feature).toBe('timed_section');
        else expect(feature).toBe('practice');
      }
    }
  });

  it('makes only the fixed free diagnostic free: a freshly drawn diagnostic is practice', () => {
    expect(featureForSession({ mode: 'diagnostic', timing: 'per_part' }, { freeTest: true })).toBe('diagnostic');
    expect(featureForSession({ mode: 'diagnostic', timing: 'per_part' })).toBe('practice');
    expect(featureForSession({ mode: 'review', timing: 'untimed' })).toBe('practice');
  });
});

describe('billing settings', () => {
  const keys = { STRIPE_SECRET_KEY: 'sk_test_a', NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: 'pk_test_a', STRIPE_WEBHOOK_SECRET: 'whsec_a' };

  it('is off by default, so everything stays free without keys', () => {
    const settings = billingSettings({});
    expect(settings).toMatchObject({ enforced: false, configured: false, checkoutAvailable: false });
    expect(() => assertBillingConfig({})).not.toThrow();
    expect(billingSettings({ BILLING_ENFORCED: 'false', ...keys }).enforced).toBe(false);
  });

  it('refuses to run enforced with any key missing', () => {
    expect(() => assertBillingConfig({ BILLING_ENFORCED: 'true' })).toThrow(BillingConfigError);
    expect(() => assertBillingConfig({ BILLING_ENFORCED: 'true', ...keys, STRIPE_WEBHOOK_SECRET: '' })).toThrow(/STRIPE_WEBHOOK_SECRET/);
    expect(() => assertBillingConfig({ BILLING_ENFORCED: 'true', ...keys, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: ' ' })).toThrow(/PUBLISHABLE/);
    expect(assertBillingConfig({ BILLING_ENFORCED: 'true', ...keys }).enforced).toBe(true);
  });

  it('refuses malformed keys and keys from different modes', () => {
    expect(billingConfigProblems(billingSettings({ ...keys, STRIPE_SECRET_KEY: 'pk_test_wrong' }))).toHaveLength(1);
    expect(billingConfigProblems(billingSettings({ ...keys, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: 'pk_live_a' }))).toEqual([
      expect.stringMatching(/different modes/),
    ]);
  });

  it('sells with test keys while everything is free, but never with live keys unless enforced', () => {
    expect(billingSettings(keys).checkoutAvailable).toBe(true);
    const live = { STRIPE_SECRET_KEY: 'sk_live_a', NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: 'pk_live_a', STRIPE_WEBHOOK_SECRET: 'whsec_a' };
    expect(billingSettings(live).checkoutAvailable).toBe(false);
    expect(billingSettings({ ...live, BILLING_ENFORCED: 'true' }).checkoutAvailable).toBe(true);
  });
});

describe('the card fields look like ours', () => {
  it('maps the design tokens onto the Stripe Appearance API', () => {
    const appearance = buildAppearance();
    expect(appearance.variables).toMatchObject({
      colorPrimary: '#0760f0',
      colorBackground: '#ffffff',
      colorText: '#082448',
      colorDanger: '#b42318',
      borderRadius: '12px',
      fontFamily: expect.stringContaining('Geist'),
    });
    expect(appearance.rules?.['.Input']).toMatchObject({ border: '1.5px solid #7f8ba1' });
    expect(appearance.rules?.['.Input:focus']).toMatchObject({ outline: '2px solid #0760f0', outlineOffset: '2px' });
    expect(appearance.rules?.['.Input--invalid']).toMatchObject({ borderColor: '#b42318' });
  });

  it('follows the tokens when they change', () => {
    const appearance = buildAppearance((name) => (name === '--color-accent' ? ' #ff0000 ' : ''));
    expect(appearance.variables?.colorPrimary).toBe('#ff0000');
    expect(appearance.variables?.colorText).toBe('#082448');
  });
});

describe('Steam-style regional pricing', () => {
  it('keeps all EU and EEA countries on one uniform EUR schedule', () => {
    for (const euCountry of ['IT', 'DE', 'FR', 'ES', 'PL', 'NL', 'SE', 'RO', 'GR', 'NO', 'IS', 'LI', 'CH']) {
      expect(regionForCountry(euCountry), euCountry).toBe('eur');
    }
    expect(pricesForRegion('eur').exam_pass).toMatchObject({ amount: 2399, currency: 'eur', lookupKey: 'examer_pass_exam_v1' });
  });

  it('provides native local currencies for key markets and Steam-style USD tiers for developing countries', () => {
    expect(regionForCountry('IN')).toBe('inr');
    expect(pricesForRegion('inr').exam_pass).toMatchObject({ amount: 89900, currency: 'inr', lookupKey: 'examer_pass_exam_inr_v1' });
    expect(pricesForRegion('inr').plus_month).toMatchObject({ amount: 29900, currency: 'inr' });
    expect(pricesForRegion('inr').plus_year).toMatchObject({ amount: 219900, currency: 'inr' });
    expect(formatPrice(89900, 'en', 'inr')).toBe('₹899.00');

    expect(regionForCountry('TR')).toBe('try');
    expect(pricesForRegion('try').exam_pass).toMatchObject({ amount: 39900, currency: 'try' });

    expect(regionForCountry('BR')).toBe('brl');
    expect(pricesForRegion('brl').exam_pass).toMatchObject({ amount: 6990, currency: 'brl' });

    expect(regionForCountry('GB')).toBe('gbp');
    expect(pricesForRegion('gbp').exam_pass).toMatchObject({ amount: 1999, currency: 'gbp' });

    expect(regionForCountry('US')).toBe('usd');
    expect(pricesForRegion('usd').exam_pass).toMatchObject({ amount: 2499, currency: 'usd' });

    // Lower-income South Asia, SE Asia, MENA, Central Asia & Sub-Saharan Africa -> usd_low ($9.99 / $3.49 / $24.99)
    for (const country of ['PK', 'BD', 'LK', 'NP', 'ID', 'PH', 'VN', 'EG', 'MA', 'NG', 'KE', 'GH', 'ET', 'UZ']) {
      expect(regionForCountry(country), country).toBe('usd_low');
    }
    expect(pricesForRegion('usd_low').exam_pass).toMatchObject({ amount: 999, currency: 'usd', lookupKey: 'examer_pass_exam_usd_low_v1' });

    // Upper-middle LATAM, Balkans/Caucasus & SEA -> usd_mid ($13.99 / $4.49 / $32.99)
    for (const country of ['MX', 'CO', 'CL', 'PE', 'AR', 'UA', 'RS', 'GE', 'KZ', 'MY', 'TH', 'ZA']) {
      expect(regionForCountry(country), country).toBe('usd_mid');
    }
    expect(pricesForRegion('usd_mid').exam_pass).toMatchObject({ amount: 1399, currency: 'usd', lookupKey: 'examer_pass_exam_usd_mid_v1' });
  });

  it('falls back safely to EUR when headers are missing, unknown (XX) or Tor (T1)', () => {
    expect(regionForCountry(null)).toBe('eur');
    expect(regionForCountry('')).toBe('eur');
    expect(regionForCountry('XX')).toBe('eur');
    expect(regionForCountry('T1')).toBe('eur');
    expect(detectCountryFromHeaders(new Headers({ 'x-vercel-ip-country': 'XX' }))).toBeNull();
    expect(detectCountryFromHeaders(new Headers({ 'x-vercel-ip-country': 'br' }))).toBe('BR');
    expect(detectCountryFromHeaders(new Headers({ 'cf-ipcountry': 'T1' }), true)).toBeNull();
    expect(detectCountryFromHeaders(new Headers({ 'cf-ipcountry': 'in' }), true)).toBe('IN');
  });

  it('reads only the geo header the hosting edge writes, never one a visitor could send', () => {
    // On Vercel a visitor's own CF-IPCountry reaches the app untouched: it must not pick the region.
    const forgedOnVercel = new Headers({ 'cf-ipcountry': 'NG', 'x-vercel-ip-country': 'IT' });
    expect(detectCountryFromHeaders(forgedOnVercel)).toBe('IT');
    expect(regionFromHeaders(forgedOnVercel)).toBe('eur');
    expect(detectCountryFromHeaders(new Headers({ 'cf-ipcountry': 'NG' }))).toBeNull();

    // On Cloudflare Workers it is the other way round.
    const forgedOnCloudflare = new Headers({ 'cf-ipcountry': 'IT', 'x-vercel-ip-country': 'NG' });
    expect(detectCountryFromHeaders(forgedOnCloudflare, true)).toBe('IT');
    expect(detectCountryFromHeaders(new Headers({ 'x-vercel-ip-country': 'NG' }), true)).toBeNull();
  });

  it('gives every regional price a unique lookup key that resolves back to its plan and currency', () => {
    const sale = allRegionalSalePrices();
    expect(sale).toHaveLength(PRICING_REGIONS.length * OFFERS.length);
    const lookupKeys = sale.map((p) => p.lookupKey);
    expect(new Set(lookupKeys).size).toBe(lookupKeys.length);

    for (const region of PRICING_REGIONS) {
      const saving = annualSavingForRegion(region);
      expect(saving.percent, region).toBeGreaterThanOrEqual(35);
      expect(saving.percent, region).toBeLessThanOrEqual(45);
      for (const def of Object.values(REGIONAL_PRICES[region])) {
        expect(priceForLookupKey(def.lookupKey)).toEqual(def);
        expect(planForLookupKey(def.lookupKey)).toBe(def.plan);
      }
    }
    expect(isLowerPricedRegion('inr')).toBe(true);
    expect(isLowerPricedRegion('usd_low')).toBe(true);
    expect(isLowerPricedRegion('eur')).toBe(false);
    expect(isLowerPricedRegion('usd')).toBe(false);
    expect(isLowerPricedRegion('gbp')).toBe(false);
  });
});
