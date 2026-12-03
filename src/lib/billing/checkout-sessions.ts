import type Stripe from 'stripe';
import type { Db } from '@/lib/db';
import { safeNext } from '@/lib/auth/next-path';
import { localizePath, type Locale } from '@/i18n/locales';
import { getExamConfig } from '@/lib/exams/registry';
import { countEvent, subjectFor } from '@/lib/analytics/funnel';
import { allExamSaleStatuses, examSaleStatus } from './availability';
import { assertBillingConfig, checkoutPath } from './config';
import { loadEntitlements } from './entitlements';
import {
  DEFAULT_REGION,
  PLANS,
  PRICES,
  isLowerPricedRegion,
  isPriceKey,
  normalizeCountryCode,
  priceForLookupKey,
  regionForCountry,
  resolvePrice,
} from './plans';
import { assertCanBuy, billingError, ensureCustomer, priceIdFor, type BillingUser, type CheckoutInput } from './service';
import { PASS_INVOICE_PURPOSE, getCustomerId } from './store';
import { stripeClient } from './stripe';

export type SessionClient = Pick<Stripe, 'checkout' | 'customers' | 'prices' | 'subscriptions' | 'tax'>;
type Slot = { attempt_id: string; session_id: string | null; offer: string | null; exam_key: string | null; status: string };

/**
 * Creates hosted Stripe Checkout Sessions. Entitlements are written exclusively
 * by verified webhooks.
 *
 * Regional pricing is resolved strictly from the server-detected edge country
 * (`geoCountry`, read by detectCountryFromHeaders from the one geo header the
 * hosting edge writes: `x-vercel-ip-country` on Vercel), never from
 * browser-supplied currency or region fields. When `geoCountry` maps to a
 * lower-priced regional tier, the buyer must confirm a matching country of
 * residence and Stripe Checkout enforces billing address collection.
 */
export async function startHostedCheckout(
  db: Db,
  user: BillingUser,
  input: CheckoutInput,
  location: { origin: string; locale: Locale; geoCountry?: string | null },
  options: { settings?: ReturnType<typeof assertBillingConfig>; stripe?: SessionClient } = {},
) {
  const settings = options.settings ?? assertBillingConfig();
  if (!settings.checkoutAvailable) throw billingError('billing-off', 'billingOff', 503);
  assertCanBuy(user);
  if (!input.consent) throw billingError('consent-required', 'consentRequired');
  if (!isPriceKey(input.offer)) throw billingError('unknown-plan', 'unknownPlan');
  const basePrice = PRICES[input.offer];
  const plan = PLANS[basePrice.plan];
  if (plan.status !== 'on-sale') throw billingError('unknown-plan', plan.status === 'coming-soon' ? 'comingSoon' : 'unknownPlan', 409);

  const geoCountry = normalizeCountryCode(location.geoCountry);
  const region = geoCountry ? regionForCountry(geoCountry) : DEFAULT_REGION;
  const selectedCountry = normalizeCountryCode(input.country);

  if (isLowerPricedRegion(region) && !selectedCountry) {
    throw billingError('country-required', 'countryRequired', 400);
  }
  if (selectedCountry && isLowerPricedRegion(region) && regionForCountry(selectedCountry) !== region) {
    throw billingError('country-mismatch', 'countryMismatch', 409);
  }

  const price = resolvePrice(input.offer, region);
  const verifiedCountry = selectedCountry ?? geoCountry;

  const exam = plan.scope === 'one-exam' ? getExamConfig(input.examKey ?? '') : undefined;
  if (plan.scope === 'one-exam' && !exam) throw billingError('unknown-exam', 'unknownExam');
  if (exam ? !(await examSaleStatus(db, exam.examKey))?.sellable : !(await allExamSaleStatuses(db)).some((s) => s.sellable)) {
    throw billingError('exam-unavailable', 'examUnavailable', 409);
  }
  const stripe = options.stripe ?? stripeClient(settings);
  // Persist a stable first-attempt key before any remote side effect. A failed
  // request or a crashed process will reuse Stripe's idempotency key.
  await db.prepare('INSERT INTO billing_checkouts (user_id, attempt_id) VALUES (?, ?) ON CONFLICT (user_id) DO NOTHING').run(user.id, input.requestId);
  return db.transaction(async () => {
    const slot = (await db
      .prepare(`SELECT * FROM billing_checkouts WHERE user_id = ?${db.dialect === 'postgres' ? ' FOR UPDATE' : ''}`)
      .get(user.id)) as Slot;
    const owned = await loadEntitlements(db, user.id, { settings: { ...settings, enforced: true } });
    if (owned.hasAllAccess) throw billingError('already-subscribed', 'alreadyAllAccess', 409);
    if (exam && owned.singleExamKeys.includes(exam.examKey)) throw billingError('already-subscribed', 'alreadyThisExam', 409);
    const customerId = await getCustomerId(db, user.id);
    // Also check Stripe: a completed checkout may beat its webhook delivery.
    if (customerId) {
      const subs = await stripe.subscriptions.list({ customer: customerId, status: 'all', limit: 100 });
      if (
        subs.data.some(
          (s) =>
            ['active', 'trialing', 'past_due', 'unpaid', 'paused', 'incomplete'].includes(s.status) &&
            s.items.data.some((i) => Boolean(priceForLookupKey(i.price.lookup_key ?? ''))),
        )
      ) {
        throw billingError('already-subscribed', 'alreadyAllAccess', 409);
      }
    }
    if (slot.session_id) {
      const current = await stripe.checkout.sessions.retrieve(slot.session_id);
      const sameRegion = (current.metadata?.pricing_region ?? DEFAULT_REGION) === region;
      const sameOrder = slot.offer === input.offer && slot.exam_key === (exam?.examKey ?? null) && sameRegion;
      if (current.status === 'complete' && !['failed', 'fulfilled'].includes(slot.status) && (sameOrder || current.payment_status !== 'paid')) {
        return { url: `${location.origin}${localizePath(`/checkout/complete?session_id=${current.id}`, location.locale)}` };
      }
      if (current.status === 'open') {
        if (sameOrder && current.url) return { url: current.url };
        await stripe.checkout.sessions.expire(current.id);
      }
    }
    if (settings.automaticTax) {
      const registrations = await stripe.tax.registrations.list({ status: 'active', limit: 1 });
      if (!registrations.data.length) throw billingError('billing-misconfigured', 'misconfigured', 503);
    }
    const customer = await ensureCustomer(db, user, stripe);
    if (verifiedCountry && (isLowerPricedRegion(region) || settings.automaticTax)) {
      await stripe.customers.update(customer, { address: { country: verifiedCountry } });
    }
    const priceId = await priceIdFor(stripe, input.offer, region);
    const source = getExamConfig(input.sourceExam ?? '')?.examKey ?? exam?.examKey;
    const returnTo = safeNext(input.returnTo ?? undefined);
    const metadata: Record<string, string> = {
      examer_user_id: user.id,
      plan: price.plan,
      price_key: input.offer,
      price_lookup_key: price.lookupKey,
      pricing_region: region,
      price_currency: price.currency,
      checkout_flow: 'sessions',
      ...(verifiedCountry ? { billing_country: verifiedCountry } : {}),
      ...(exam ? { exam_key: exam.examKey, examer_purchase: PASS_INVOICE_PURPOSE } : {}),
      ...(source ? { source_exam: source } : {}),
      ...(returnTo ? { return_to: returnTo } : {}),
    };
    const back = `${checkoutPath(input.offer, exam?.examKey)}${source ? `&source=${encodeURIComponent(source)}` : ''}${returnTo ? `&next=${encodeURIComponent(returnTo)}` : ''}&cancelled=1`;
    const session = await stripe.checkout.sessions.create(
      {
        mode: plan.billing === 'one-time' ? 'payment' : 'subscription',
        customer,
        client_reference_id: user.id,
        metadata,
        line_items: [{ price: priceId, quantity: 1 }],
        locale: location.locale,
        success_url: `${location.origin}${localizePath('/checkout/complete', location.locale)}?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${location.origin}${localizePath(back, location.locale)}`,
        billing_address_collection: 'required',
        customer_update: { address: 'auto', name: 'auto' },
        allow_promotion_codes: true,
        ...(settings.automaticTax ? { automatic_tax: { enabled: true } } : {}),
        ...(plan.billing === 'one-time'
          ? { invoice_creation: { enabled: true, invoice_data: { metadata } }, payment_intent_data: { metadata } }
          : { subscription_data: { metadata } }),
        branding_settings: { display_name: 'UniExamer', background_color: '#eef1f6', button_color: '#0760f0' },
        integration_identifier: 'uniexamer-paywall-qmktvhsp',
      } as Stripe.Checkout.SessionCreateParams,
      { idempotencyKey: `uniexamer-session-${user.id}-${region}-${slot.session_id ?? slot.attempt_id}` },
    );
    if (!session.url) throw billingError('billing-unavailable', 'unavailable', 503);
    await db
      .prepare("UPDATE billing_checkouts SET session_id = ?, offer = ?, exam_key = ?, status = 'pending' WHERE user_id = ?")
      .run(session.id, input.offer, exam?.examKey ?? null, user.id);
    await countEvent(db, 'checkout_start', subjectFor(source), 'n/a');
    return { url: session.url };
  })();
}
