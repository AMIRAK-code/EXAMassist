import { headers } from 'next/headers';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ButtonLink, Card, cx } from '@/components/ui';
import { freeTestPath, pricingPath } from '@/lib/billing/config';
import {
  DEFAULT_REGION,
  PLANS,
  formatPrice,
  pricesForRegion,
  regionFromHeaders,
  type Feature,
  type PricingRegion,
} from '@/lib/billing/plans';

/**
 * What a learner sees in place of a feature their plan does not include: what
 * it is, which plans on sale open it, and the free diagnostic as the way to
 * try first. Rendered by the server with native regional prices.
 */
export async function UpgradePrompt({
  feature,
  examKey = null,
  examName,
  className,
  headingLevel = 2,
  offerDiagnostic = true,
  region: explicitRegion,
}: {
  feature: Feature;
  examKey?: string | null;
  /** Short name of the exam, for the heading. */
  examName?: string;
  className?: string;
  headingLevel?: 2 | 3;
  /** Link to the free diagnostic for this exam. */
  offerDiagnostic?: boolean;
  region?: PricingRegion;
}) {
  const [t, locale, detectedRegion] = await Promise.all([
    getTranslations('billing'),
    getLocale(),
    explicitRegion
      ? Promise.resolve(explicitRegion)
      : headers()
          .then((h) => regionFromHeaders(h))
          .catch(() => DEFAULT_REGION),
  ]);
  const book = pricesForRegion(detectedRegion);
  const Heading = headingLevel === 3 ? 'h3' : 'h2';
  const price = (cents: number) => formatPrice(cents, locale, book.exam_pass.currency);
  const pass = PLANS.exam_pass.status === 'on-sale' && PLANS.exam_pass.features.includes(feature);
  const plus = PLANS.plus.status === 'on-sale' && PLANS.plus.features.includes(feature);
  const nothingOnSale = !pass && !plus;
  return (
    <Card padding="lg" className={cx('relative overflow-hidden border border-accent-line border-s-4 border-s-accent bg-accent-soft/40', className)}>
      <p className="eyebrow">{nothingOnSale ? t('upgrade.eyebrowSoon') : t('upgrade.eyebrow')}</p>
      <Heading className="mt-2 font-heading text-xl font-semibold">
        {t(`upgrade.titles.${feature}`, { hasExam: examName ? 'yes' : 'no', exam: examName ?? '' })}
      </Heading>
      {t.has(`upgrade.leads.${feature}`) ? <p className="mt-2 text-ink-muted">{t(`upgrade.leads.${feature}`)}</p> : null}
      {nothingOnSale ? (
        <p className="mt-4 text-sm">{t('upgrade.tutorComingSoon')}</p>
      ) : (
        <>
          <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            {pass ? (
              <li className="rounded-control border border-line bg-surface p-4">
                {t('upgrade.passLine', { plan: t('plans.exam_pass.name'), price: price(book.exam_pass.amount) })}
              </li>
            ) : null}
            {plus ? (
              <li className="rounded-control border border-line bg-surface p-4">
                {t('upgrade.plusLine', {
                  plan: t('plans.plus.name'),
                  monthly: price(book.plus_month.amount),
                  yearly: price(book.plus_year.amount),
                })}
              </li>
            ) : null}
          </ul>
          <p className="mt-1 text-xs text-ink-subtle">{t('plans.vatNote')}</p>
        </>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <ButtonLink href={pricingPath(examKey, feature)}>{t('upgrade.seePlans')}</ButtonLink>
        {offerDiagnostic && examKey && feature !== 'ai_tutor' ? (
          <Link href={freeTestPath(examKey)} className="text-sm font-semibold">
            {t('upgrade.freeDiagnostic')}
          </Link>
        ) : null}
      </div>
    </Card>
  );
}
