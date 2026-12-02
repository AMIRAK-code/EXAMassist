'use client';

import { useEffect } from 'react';

/**
 * Hydrates `[data-regional-price]` elements on statically snapshotted pages
 * (such as `/exams/bocconi-online-test`) when the visitor's edge country uses a
 * non-EUR regional price schedule. Uses `Intl.NumberFormat` directly so no
 * extra translation messages need to be shipped to the client.
 */
export function RegionalPriceHydrator({ locale }: { locale: string }) {
  useEffect(() => {
    let cancelled = false;
    fetch('/api/billing/prices', { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            region?: string;
            currency?: string;
            exam_pass?: number;
            plus_month?: number;
            plus_year?: number;
          } | null,
        ) => {
          if (cancelled || !data || !data.currency || data.region === 'eur') return;
          const fmt = new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: data.currency.toUpperCase(),
          });
          const entries: Array<[string, number | undefined]> = [
            ['exam_pass', data.exam_pass],
            ['plus_month', data.plus_month],
            ['plus_year', data.plus_year],
          ];
          for (const [key, cents] of entries) {
            if (typeof cents !== 'number') continue;
            const formatted = fmt.format(cents / 100);
            document.querySelectorAll<HTMLElement>(`[data-regional-price="${key}"]`).forEach((node) => {
              node.textContent = formatted;
            });
          }
        },
      )
      .catch(() => {
        /* keep the server-rendered EUR fallback */
      });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  return null;
}
