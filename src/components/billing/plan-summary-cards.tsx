import { headers } from 'next/headers';
import { getLocale, getTranslations } from 'next-intl/server';
import { Badge, Card } from '@/components/ui';
import {
  DEFAULT_REGION,
  annualSavingForRegion,
  formatPrice,
  pricesForRegion,
  regionFromHeaders,
} from '@/lib/billing/plans';
import { isSharedRender } from '@/lib/seo/static-pages';
import { RegionalPriceHydrator } from './regional-price-hydrator';

/**
 * The two plans on sale, side by side, for exam and results pages. Dynamic
 * renders read the visitor's pricing region straight from request headers;
 * static snapshots render EUR and hydrate non-EUR regional prices on mount.
 */
export async function PlanSummaryCards({ className }: { className?: string }) {
  const [t, locale, reqHeaders] = await Promise.all([
    getTranslations('billing'),
    getLocale(),
    headers().catch(() => null),
  ]);
  const shared = reqHeaders ? isSharedRender(reqHeaders) : false;
  const region = !reqHeaders || shared ? DEFAULT_REGION : regionFromHeaders(reqHeaders);
  const book = pricesForRegion(region);
  const price = (cents: number) => formatPrice(cents, locale, book.exam_pass.currency);
  const saving = annualSavingForRegion(region);

  return (
    <div className={className}>
      {shared ? <RegionalPriceHydrator locale={locale} /> : null}
      <ul className="grid max-w-3xl gap-4 sm:grid-cols-2" aria-label={t('pricing.eyebrow')}>
        <Card as="li" padding="lg" className="border-2 border-accent">
          <h3 className="font-heading text-xl font-semibold">{t('plans.exam_pass.name')}</h3>
          <p className="mt-3">
            <span data-regional-price="exam_pass" className="font-heading text-4xl font-semibold tracking-tight">
              {price(book.exam_pass.amount)}
            </span>
            <span className="text-ink-muted"> {t('pricing.pass.once')}</span>
          </p>
          <p className="mt-1 text-sm text-ink-muted">{t('pricing.pass.term')}</p>
        </Card>
        <Card as="li" padding="lg">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-xl font-semibold">{t('plans.plus.name')}</h3>
            <Badge tone="accent">{t('pricing.plus.badge')}</Badge>
          </div>
          <p className="mt-3">
            <span data-regional-price="plus_month" className="font-heading text-4xl font-semibold tracking-tight">
              {price(book.plus_month.amount)}
            </span>
            <span className="text-ink-muted"> {t('pricing.perMonth')}</span>
          </p>
          <p className="mt-1">
            <span data-regional-price="plus_year" className="font-heading text-2xl font-semibold tracking-tight">
              {price(book.plus_year.amount)}
            </span>
            <span className="text-ink-muted"> {t('pricing.perYear')}</span>
          </p>
          <p className="mt-1 text-sm text-ink-muted">{t('pricing.plus.yearlySaving', { percent: saving.percent })}</p>
          <p className="mt-1 text-sm text-ink-muted">{t('plans.plus.tagline')}</p>
        </Card>
      </ul>
      <p className="mt-3 max-w-3xl text-sm text-ink-muted">{t('plans.summaryNote')}</p>
    </div>
  );
}
