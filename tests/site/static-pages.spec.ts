import { test, expect } from '@playwright/test';

test.use({ javaScriptEnabled: false });

for (const lang of ['de', 'en'] as const) {
  test(`all information pages work without JavaScript in ${lang}`, async ({ page, baseURL }) => {
    const english = lang === 'en';
    const prefix = english ? 'en/' : '';
    await page.goto(prefix || './');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(english ? 'A diary for your Holter monitor' : 'Tagebuch fürs Langzeit-EKG');
    await expect(page.locator('.intro')).toContainText('PDF');
    await page.locator('.main-nav').getByRole('link', { name: english ? 'Guide' : 'Anleitung' }).click();
    await expect(page).toHaveURL(baseURL + prefix + 'guide/');
    await expect(page.locator('#install-iphone ol li')).toHaveCount(4);
    await expect(page.locator('#step-5')).toContainText('PDF');
    await page.locator('.main-nav').getByRole('link', { name: 'FAQ' }).click();
    await expect(page).toHaveURL(baseURL + prefix + 'faq/');
    await expect(page.locator('details')).toHaveCount(16);
    const offline = page.locator('#question-2');
    await offline.locator('summary').click();
    await expect(offline.locator('.faq-answer')).toBeVisible();
    await expect(offline.locator('.faq-answer')).toContainText(english ? 'Ready to use offline' : 'Für Offline-Nutzung bereit');
    await page.locator('.language').getByRole('link', { name: english ? 'DE' : 'EN' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', english ? 'de' : 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(english ? 'Gut zu wissen.' : 'Good to know.');
  });
}

test('the sitemap lists exactly the six canonical, translated pages', async ({ request, baseURL }) => {
  const publicBase = 'https://nhanus.github.io/holter-diary/';
  const sitemap = await request.get('sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const paths = ['', 'guide/', 'faq/', 'en/', 'en/guide/', 'en/faq/'];
  expect(urls.sort()).toEqual(paths.map(path => publicBase + path).sort());
  for (const path of paths) {
    const response = await request.get(baseURL + path);
    expect(response.ok()).toBe(true);
    const html = await response.text();
    const section = path.replace(/^en\//, '');
    expect(html).toContain(`<link rel="canonical" href="${publicBase}${path}">`);
    expect(html).toContain(`<link rel="alternate" hreflang="de" href="${publicBase}${section}">`);
    expect(html).toContain(`<link rel="alternate" hreflang="en" href="${publicBase}en/${section}">`);
  }
});
