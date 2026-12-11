import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Posts of the content snapshot the site was built from, so counts follow the published content.
const postCount = (
	JSON.parse(readFileSync('.generated/public-content.json', 'utf8')) as {
		publications: { kind: string }[];
	}
).publications.filter((row) => row.kind === 'POST').length;

test('home page shows the six latest posts as cards', async ({ page }) => {
	await page.goto('/fr');

	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await expect(page.getByRole('heading', { level: 2, name: 'Blog' })).toBeVisible();
	await expect(page.locator('.home-publication-grid .post-item')).toHaveCount(
		Math.min(6, postCount)
	);
	await expect(page.locator('.mission-network img')).toHaveCount(1);
	await expect(page.locator('.mission-carousel')).toHaveCount(0);
});

test('home page heading order: the h1 comes before any h2', async ({ page }) => {
	await page.goto('/fr');

	const levels = await page
		.locator('main h1, main h2')
		.evaluateAll((nodes) => nodes.map((node) => node.tagName));
	expect(levels[0]).toBe('H1');
	expect(levels.filter((level) => level === 'H1')).toHaveLength(1);
});

test('English blog index lists every post', async ({ page }) => {
	await page.goto('/en/blog');

	await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
	await expect(page.locator('.featured-publication .post-item')).toHaveCount(1);
	await expect(page.locator('.publication-grid .post-item')).toHaveCount(postCount - 1);
});

test('blog imagery stays compact on desktop', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto('/en/blog');

	const featuredImage = await page
		.locator('.featured-publication .post-image-wrapper')
		.boundingBox();
	const cardImage = await page
		.locator('.publication-grid .post-image-wrapper')
		.first()
		.boundingBox();

	expect(featuredImage?.height).toBeLessThan(350);
	expect(cardImage?.height).toBeLessThan(220);
});

test('home post cards sit three per row and keep their date inside', async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto('/fr');

	const cards = page.locator('.home-publication-grid .post-item');
	const boxes = await Promise.all([0, 1, 2].map((index) => cards.nth(index).boundingBox()));
	// Same row: the first three cards start at the same height.
	expect(boxes[1]?.y).toBeCloseTo(boxes[0]?.y ?? 0, 0);
	expect(boxes[2]?.y).toBeCloseTo(boxes[0]?.y ?? 0, 0);

	for (let index = 0; index < 3; index++) {
		const card = boxes[index];
		const meta = await cards.nth(index).locator('.post-meta').boundingBox();
		expect((meta?.y ?? 0) + (meta?.height ?? 0)).toBeLessThanOrEqual(
			(card?.y ?? 0) + (card?.height ?? 0)
		);
	}
});

test('language switch links to the same page in the other language', async ({ page }) => {
	await page.goto('/fr/mission');

	const english = page.locator('.languageSwitcher a[hreflang="en"]').first();
	await expect(english).toHaveAttribute('href', '/en/mission');
	await english.click();
	await expect(page).toHaveURL(/\/en\/mission$/);
});

test('removed pages lead to the presentation of the institute', async ({ page }) => {
	// Prerendered redirects (/fr/candidate) are a 301 on Vercel but a meta refresh in vite preview, which
	// interrupts the first load: only wait for the response, then for the final address.
	for (const path of ['/fr/plateforme', '/en/membres', '/fr/candidate']) {
		await page.goto(path, { waitUntil: 'commit' });
		await expect(page).toHaveURL(new RegExp(`/${path.slice(1, 3)}/mission$`));
		await expect(page.getByRole('heading', { level: 1, name: 'Mission' })).toBeVisible();
	}
});

test('an unknown address gets a titled, non-indexed 404 page', async ({ page }) => {
	const response = await page.goto('/fr/page-qui-n-existe-pas');

	expect(response?.status()).toBe(404);
	await expect(page).toHaveTitle(/Page introuvable/);
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
	await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
});

test('long page titles remain compact on mobile', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/en/seminaires/acss/2026-02-04-letter-shapes-llms');

	const titleBand = page.locator('.breadcrumb-section');
	await expect(titleBand.getByRole('heading', { level: 1 })).toBeVisible();

	const box = await titleBand.boundingBox();
	expect(box?.height).toBeLessThan(320);
});

test('long-form pages share one readable text measure', async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 900 });

	await page.goto('/fr/mission');
	const reference = await page.locator('.editorial-page').boundingBox();

	for (const path of [
		'/fr/partenariats',
		'/fr/donnees/credit_series',
		'/fr/formation/psl_week_2022'
	]) {
		await page.goto(path);
		const content = await page.locator('.editorial-page, .reading-page').first().boundingBox();
		expect(content?.width).toBeCloseTo(reference?.width ?? 0, 0);
	}

	await page.setViewportSize({ width: 390, height: 844 });
	for (const path of [
		'/fr/mission',
		'/fr/donnees/credit_series',
		'/fr/formation/psl_week_2022',
		'/fr/seminaires/nlp'
	]) {
		await page.goto(path);
		const hasHorizontalOverflow = await page.evaluate(
			() => document.documentElement.scrollWidth > document.documentElement.clientWidth
		);
		expect(hasHorizontalOverflow).toBe(false);
	}
});
