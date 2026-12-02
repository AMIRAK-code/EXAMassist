import { NextResponse } from 'next/server';
import {
  annualSavingForRegion,
  detectCountryFromHeaders,
  pricesForRegion,
  regionForCountry,
} from '@/lib/billing/plans';

export const dynamic = 'force-dynamic';

/**
 * Lightweight regional price quote for static snapshotted pages (e.g. the
 * Bocconi landing page), resolved purely from edge Geo-IP headers with zero
 * database queries.
 */
export function GET(request: Request) {
  const country = detectCountryFromHeaders(request.headers);
  const region = regionForCountry(country);
  const book = pricesForRegion(region);
  const saving = annualSavingForRegion(region);

  return NextResponse.json(
    {
      region,
      currency: book.exam_pass.currency,
      exam_pass: book.exam_pass.amount,
      plus_month: book.plus_month.amount,
      plus_year: book.plus_year.amount,
      savingPercent: saving.percent,
    },
    {
      headers: {
        'Cache-Control': 'private, max-age=300',
        Vary: 'CF-IPCountry, X-Vercel-IP-Country',
      },
    },
  );
}
