import { expect, test } from '@playwright/test';

test('homepage navigation works with keyboard and browser history', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Nicola Ibrahim.' })).toBeVisible();

  const explore = page.getByRole('link', { name: /Explore portfolio/ });
  await explore.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/about\/?$/);
  await expect(page.getByRole('heading', { name: 'A little about me' })).toBeVisible();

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
  expect(canvasBox!.y + canvasBox!.height).toBeLessThanOrEqual(headingBox!.y);
  await expect(heading).toBeVisible();
  await expect(page.getByRole('link', { name: /Explore portfolio/ })).toBeVisible();
});

test('black hole loading avoids a fallback flash and fallback animation needs no image', async ({ page }) => {
  const response = await page.goto('/');
  expect(await response?.text()).toContain('data-render-mode="loading"');
  const scene = page.locator('[class*="canvas"] > div');
  await scene.evaluate(element => {
    element.dataset.renderMode = 'loading';
    element.querySelector('canvas')?.remove();
  });

  const loadingAnimationNames = await scene.evaluate(element => [
    getComputedStyle(element, '::before').animationName,
    getComputedStyle(element, '::after').animationName,
  ]);
  expect(loadingAnimationNames).toEqual(['none', 'none']);

  await scene.evaluate(element => { element.dataset.renderMode = 'fallback'; });
  const animationNames = await scene.evaluate(element => [
    getComputedStyle(element, '::before').animationName,
    getComputedStyle(element, '::after').animationName,
  ]);
  expect(animationNames[0]).toMatch(/fallback-disk-spin$/);
  expect(animationNames[1]).toMatch(/fallback-shadow-pulse$/);

  const landingImageRequests = await page.evaluate(() => performance.getEntriesByType('resource')
    .map(entry => entry.name)
    .filter(name => name.includes('landing-cinematic')));
  expect(landingImageRequests).toEqual([]);
});

test('representative deep links are present in the static export', async ({ page }) => {
  const routes = ['/projects/tracing-objectives-backwards', '/roadmap/backend', '/roadmap/backend/system-design'];
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
  }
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
    await expect(page.locator('[aria-label*="C4 Level 0"]')).toBeVisible();
    await expect(page.locator('[aria-label*="workflow diagram"]')).toBeVisible();
    const architectureMotion = await page.locator('[aria-label*="C4 Level 0"]').evaluate(element => {
      const connection = element.querySelector('[class*="connection"]');
      return connection ? getComputedStyle(connection, '::after').animationName : 'missing';
    });
    expect(architectureMotion).toBe('none');

    if (project.route !== '/projects/tracing-objectives-backwards') {
      const workflowMotion = await page.locator('[aria-label*="animated workflow diagram"] li').first()
        .evaluate(element => getComputedStyle(element, '::before').animationName);
      expect(workflowMotion).toBe('none');
    }

    await page.setViewportSize({ width: 390, height: 844 });
    const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(horizontalOverflow, `${project.route} mobile horizontal overflow`).toBeLessThanOrEqual(0);
    await expect(page.locator('[aria-label*="C4 Level 0"]')).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 800 });
  }
});
