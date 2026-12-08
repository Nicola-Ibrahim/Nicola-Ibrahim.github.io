import { expect, test } from '@playwright/test';

test('homepage navigation works with keyboard and browser history', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Nicola Ibrahim.' })).toBeVisible();

  const explore = page.getByRole('link', { name: /Explore portfolio/ });
  await explore.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/about\/?$/);
  await expect(page.getByRole('heading', { name: 'About me' })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { name: 'Nicola Ibrahim.' })).toBeVisible();
});

test('mobile home scene sits above readable introduction and controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const canvas = page.locator('[class*="canvas"]').first();
  const heading = page.getByRole('heading', { name: 'Nicola Ibrahim.' });
  const canvasBox = await canvas.boundingBox();
  const headingBox = await heading.boundingBox();
  expect(canvasBox).not.toBeNull();
  expect(headingBox).not.toBeNull();
  expect(canvasBox!.y).toBeLessThan(headingBox!.y);
  expect(Number(await canvas.evaluate(element => getComputedStyle(element).zIndex))).toBeLessThan(
    Number(await heading.evaluate(element => getComputedStyle(element.parentElement!).zIndex)),
  );
  await expect(heading).toBeVisible();
  await expect(page.getByRole('link', { name: /Explore portfolio/ })).toBeVisible();

  await page.setViewportSize({ width: 390, height: 568 });
  const shortPortraitButton = await page.getByRole('link', { name: /Explore portfolio/ }).boundingBox();
  expect(shortPortraitButton).not.toBeNull();
  expect(shortPortraitButton!.y + shortPortraitButton!.height).toBeLessThanOrEqual(568);

  await page.setViewportSize({ width: 844, height: 390 });
  const landscapeButton = await page.getByRole('link', { name: /Explore portfolio/ }).boundingBox();
  expect(landscapeButton).not.toBeNull();
  expect(landscapeButton!.y + landscapeButton!.height).toBeLessThanOrEqual(390);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

  for (const [width, height] of [[320, 844], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    const headingBox = await heading.boundingBox();
    const actionBox = await page.getByRole('link', { name: /Explore portfolio/ }).boundingBox();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${width}px overflow`).toBeLessThanOrEqual(0);
    expect(headingBox?.x, `${width}px heading left`).toBeGreaterThanOrEqual(0);
    expect(headingBox!.x + headingBox!.width, `${width}px heading right`).toBeLessThanOrEqual(width);
    expect(actionBox!.y, `${width}px action top`).toBeGreaterThanOrEqual(0);
    expect(actionBox!.y + actionBox!.height, `${width}px action bottom`).toBeLessThanOrEqual(height);
  }
});

test('black hole uses live WebGL normally and the reference artwork for reduced motion or fallback', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const scene = page.locator('[class*="canvas"] > div');
  await expect(scene).toHaveAttribute('data-render-mode', 'static');
  await expect.poll(() => scene.evaluate(element => getComputedStyle(element).backgroundImage))
    .toContain('blackhole-shader-frame-v2.webp');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(scene).toHaveAttribute('data-render-mode', 'webgl');
  await scene.evaluate(element => {
    element.dataset.renderMode = 'fallback';
    element.querySelector('canvas')?.remove();
  });
  await expect.poll(() => scene.evaluate(element => getComputedStyle(element).backgroundImage))
    .toContain('blackhole-shader-frame-v2.webp');
  const landingImageRequests = await page.evaluate(() => performance.getEntriesByType('resource')
    .map(entry => entry.name)
    .filter(name => name.includes('landing-cinematic')));
  expect(landingImageRequests).toEqual([]);
});

test('homepage does not load obsolete artwork before client hydration', async ({ browser }) => {
  const noJsContext = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:4173' });
  const noJsPage = await noJsContext.newPage();
  await noJsPage.setViewportSize({ width: 1440, height: 900 });
  await noJsPage.goto('/');

  const scene = noJsPage.locator('[class*="canvas"] > div');
  await expect(scene).toHaveAttribute('data-render-mode', 'loading');
  await expect.poll(() => scene.evaluate(element => getComputedStyle(element).backgroundImage))
    .toBe('none');
  const legacyImageRequests = await noJsPage.evaluate(() => performance.getEntriesByType('resource')
    .map(entry => entry.name)
    .filter(name => name.includes('/images/space-nebula.webp') || name.includes('blackhole-static-reference')));
  expect(legacyImageRequests).toEqual([]);

  await noJsContext.close();

  const liveContext = await browser.newContext({ baseURL: 'http://127.0.0.1:4173' });
  const livePage = await liveContext.newPage();
  await livePage.goto('/');
  const liveScene = livePage.locator('[class*="canvas"] > div');
  await expect(liveScene).toHaveAttribute('data-render-mode', 'webgl');
  const homepageImageRequests = await livePage.evaluate(() => performance.getEntriesByType('resource')
    .map(entry => entry.name)
    .filter(name => name.includes('/images/space-nebula.webp') || name.includes('blackhole-static-reference')));
  expect(homepageImageRequests).toEqual([]);
  await liveContext.close();
});

test('representative deep links are present in the static export', async ({ page }) => {
  const routes = ['/projects/tracing-objectives-backwards', '/roadmap/backend', '/roadmap/backend/system-design'];
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
  }
});

test('editorial typography uses the shared responsive type scale', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about');
  const desktopSizes = await page.evaluate(() => ({
    page: Number.parseFloat(getComputedStyle(document.querySelector('main h1')!).fontSize),
    section: Number.parseFloat(getComputedStyle(document.querySelector('main h2')!).fontSize),
    body: Number.parseFloat(getComputedStyle(document.querySelector('main p')!).fontSize),
  }));
  expect(desktopSizes.page).toBeGreaterThanOrEqual(48);
  expect(desktopSizes.page).toBeLessThanOrEqual(56);
  expect(desktopSizes.section).toBeGreaterThanOrEqual(28);
  expect(desktopSizes.section).toBeLessThanOrEqual(32);
  expect(desktopSizes.body).toBeGreaterThanOrEqual(17);
  expect(desktopSizes.body).toBeLessThanOrEqual(18);

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileSizes = await page.evaluate(() => ({
    page: Number.parseFloat(getComputedStyle(document.querySelector('main h1')!).fontSize),
    section: Number.parseFloat(getComputedStyle(document.querySelector('main h2')!).fontSize),
    body: Number.parseFloat(getComputedStyle(document.querySelector('main p')!).fontSize),
  }));
  expect(mobileSizes.page).toBeGreaterThanOrEqual(36);
  expect(mobileSizes.page).toBeLessThanOrEqual(40);
  expect(mobileSizes.section).toBeGreaterThanOrEqual(24);
  expect(mobileSizes.section).toBeLessThanOrEqual(28);
  expect(mobileSizes.body).toBe(16);
});

test('featured case studies export their shared sections and diagrams', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const projects = [
    { route: '/projects/tracing-objectives-backwards', title: 'Tracing Objectives Backwards' },
    { route: '/projects/aad-llm', title: 'LLM Algorithm Design' },
    { route: '/projects/developers-hub', title: 'Developers-Hub' },
    { route: '/projects/rag', title: 'Document Q&A with RAG' },
  ];
  const sections = [
    'Problem and motivation',
    'Practical use case',
    'Proposed solution',
    'System architecture',
    'Technical implementation and decisions',
    'Animated workflow visualization',
  ];

  for (const project of projects) {
    const response = await page.goto(project.route);
    expect(response?.status(), project.route).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: project.title })).toBeVisible();
    for (const section of sections) {
      await expect(page.getByRole('heading', { name: section, exact: true })).toBeVisible();
    }
    await expect(page.locator('[aria-label*="C4 system context diagram"]')).toBeVisible();
    await expect(page.locator('[role="group"][aria-label*="workflow"]')).toBeVisible();
    const architectureMotion = await page.locator('[aria-label*="C4 system context diagram"]').evaluate(element => {
      const connection = element.querySelector('[class*="connection"]');
      return connection ? getComputedStyle(connection, '::after').animationName : 'missing';
    });
    expect(architectureMotion).toBe('none');

    const workflow = page.locator('[role="group"][aria-label*="workflow"]').first();
    const workflowMotion = await workflow.evaluate(element => {
      const readAnimation = (selector: string, pseudo = '') => {
        const target = element.querySelector(selector);
        return target ? getComputedStyle(target, pseudo).animationName : 'none';
      };
      return [
        readAnimation('[class*="targetHalo"]'),
        readAnimation('[class*="mapping"]'),
        readAnimation('[class*="loop"] path'),
        readAnimation('[class*="orbitPacket"]'),
        readAnimation('[class*="asyncLink"] svg'),
        readAnimation('[class*="stage"]', '::before'),
      ];
    });
    expect(workflowMotion.every(name => name === 'none')).toBe(true);

    await page.setViewportSize({ width: 390, height: 844 });
    const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(horizontalOverflow, `${project.route} mobile horizontal overflow`).toBeLessThanOrEqual(0);
    await expect(page.locator('[aria-label*="C4 system context diagram"]')).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 800 });
  }
});
