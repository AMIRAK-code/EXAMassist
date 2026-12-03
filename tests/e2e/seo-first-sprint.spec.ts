import { expect, test } from '@playwright/test';

const polito = '/exams/politecnico-di-torino-til';
test.use({ javaScriptEnabled: false });

test('PoliTo offers reciprocal Italian and English pages at the existing URLs', async ({ page }) => {
  for (const prefix of ['', '/it']) {
    const response = await page.goto(prefix + polito, { waitUntil: 'domcontentloaded' });
    expect(response?.headers().link ?? '').not.toMatch(/hreflang="(?:fr|pl|es|tr)"/i);
    await expect(page.locator('h1')).toContainText(prefix ? 'Test di ammissione' : 'admission tests');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    const origin = new URL(canonical!).origin;
    expect(canonical).toBe(origin + prefix + polito);
    for (const [lang, path] of [['it', '/it' + polito], ['en', polito], ['x-default', polito]]) {
      await expect(page.locator(`link[hreflang="${lang}"]`)).toHaveAttribute('href', origin + path);
    }
    for (const exam of ['tolc-i', 'cent-s']) {
      await expect(page.locator(`section[aria-labelledby="hub-routes"] a[href="${prefix}/practice/${exam}"]`)).toBeVisible();
    }
  }
});

for (const prefix of ['', '/it']) {
  test(`anonymous Bocconi sample gives immediate feedback on five questions (${prefix || 'en'})`, async ({ page }) => {
    await page.goto(prefix + '/exams/bocconi-online-test', { waitUntil: 'domcontentloaded' });
    const sample = page.locator('#bocconi-sample');
    await sample.locator('summary').click();
    const questions = sample.locator('fieldset');
    await expect(questions).toHaveCount(5);
    const keys = [1, 3, 0, 2, 1];
    for (const [i, correct] of keys.entries()) {
      const question = questions.nth(i);
      const choices = question.getByRole('radio');
      const feedback = question.locator('p:visible');
      await expect(feedback).toHaveCount(0);
      await choices.nth(correct === 0 ? 1 : 0).check();
      await expect(feedback.locator('strong:visible')).toContainText(prefix ? 'Risposta corretta' : 'Correct answer');
      await choices.nth(correct).check();
      await expect(feedback).toHaveCount(1);
      await expect(feedback.locator('strong:visible')).toContainText(prefix ? 'Esatto.' : 'Correct.');
    }
    await expect(sample.locator('a[href="/guides/bocconi-test-preparation-plan"]')).toBeVisible();
    await expect(page).toHaveURL(new RegExp(prefix + '/exams/bocconi-online-test$'));
  });
}
