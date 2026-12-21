import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const origin = process.argv[2] ?? 'https://unsubscribeday.com';
const browser = await chromium.launch();

try {
  const page = await browser.newPage();
  page.setDefaultTimeout(10000);
  const guides = await page.goto(new URL('/guides/', origin).href);
  assert.equal(guides?.status(), 200, 'The guide directory should load.');

  await page.getByRole('searchbox', { name: 'Search guides' }).fill('Gmail unsubscribe');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  const result = page.locator('#search-results').getByRole('link', { name: 'How to unsubscribe from emails in Gmail', exact: true });
  assert.equal(await result.getAttribute('href'), '/gmail-unsubscribe/');
  console.log('Guide search returned the Gmail unsubscribe guide.');

  const missing = await page.goto(new URL('/site-check/missing-page/', origin).href);
  assert.equal(missing?.status(), 404, 'A missing URL should return HTTP 404.');
  await page.getByRole('heading', { name: 'Page not found', exact: true }).waitFor();
  console.log('The custom 404 page was served with HTTP 404.');
} finally {
  await browser.close();
}
