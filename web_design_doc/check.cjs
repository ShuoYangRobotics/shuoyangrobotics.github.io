// Interaction checks for the local prototype. Run alongside the Jekyll preview.
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const origin = process.env.GARDEN_ORIGIN || 'http://127.0.0.1:4173';
const ready = (page) => page.locator('.garden-stage.is-ready').waitFor();
const thoughtPhotos = { 2012: null, 2013: 'phantom', 2018: 'a1', 2023: 'optimus', 2025: 'beni' };
async function checkThought(page, year) {
  await page.waitForFunction((photo) => {
    const visible = document.querySelectorAll('.garden-stage > .garden-picture:not([hidden])');
    if (!photo) return visible.length === 0;
    const img = visible[0]?.querySelector('img');
    return visible.length === 1 && visible[0].dataset.photo === photo && img.naturalWidth > 0;
  }, thoughtPhotos[year]);
}
const isStop = (page, stop) =>
  page.waitForFunction(
    (value) =>
      document.querySelector('.garden-entry:not([hidden])')?.id === 'stop-' + value &&
      document.querySelector('.garden-rail [aria-current]')?.innerText === value,
    stop
  );
function newBrowserPage(browser, options = {}) {
  return browser.newPage({ viewport: { width: 1200, height: 900 }, ...options }).then(async (page) => {
    await page.route(/^https:\/\//, (route) => route.abort());
    return page;
  });
}
async function pointOnGround(page, x, z) {
  return page.evaluate(
    async ([x, z]) => {
      // Project a known point in Blue Hour to a real pointer position.
      const { OrthographicCamera, Vector3 } = await import('/assets/garden/three.module.min.js');
      const rect = document.querySelector('.garden-canvas').getBoundingClientRect();
      const aspect = rect.width / rect.height;
      const height = Math.max(9.75, 16.65 / aspect);
      const camera = new OrthographicCamera(
        (-height * aspect) / 2,
        (height * aspect) / 2,
        height / 2,
        -height / 2,
        0.1,
        100
      );
      camera.position.set(8, 9.96, 18);
      camera.lookAt(0, 0.96, 0);
      camera.updateMatrixWorld();
      const point = new Vector3(x, 0, z).project(camera);
      return { x: rect.left + ((1 + point.x) * rect.width) / 2, y: rect.top + ((1 - point.y) * rect.height) / 2 };
    },
    [x, z]
  );
}
async function check() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args: ['--enable-unsafe-swiftshader']
  });
  try {
    const page = await newBrowserPage(browser, { reducedMotion: 'reduce' });
    const failures = [];
    page.on('pageerror', (error) => failures.push(error.message));
    await page.goto(origin, { waitUntil: 'domcontentloaded' });
    await ready(page);
    await isStop(page, '2012');
    await checkThought(page, '2012');
    assert.equal(await page.locator('body').getAttribute('data-style'), 'moon');
    await page.evaluate(() => document.fonts.ready);
    assert(
      await page.locator('#garden-title').evaluate((title) => {
        const style = getComputedStyle(title);
        return parseFloat(style.fontSize) >= 55 && style.fontFamily.includes('Source Sans 3');
      }),
      'The desktop garden title must use its display size and site typeface'
    );
    const garden = page.locator('.garden-canvas');
    // Approach DJI from just outside its activation radius, then walk with the keyboard.
    const dji = await page.locator('[data-stop="1"]').evaluate((a) => [Number(a.dataset.x), Number(a.dataset.z)]);
    const magnitude = Math.hypot(18, 8);
    const approach = await pointOnGround(page, dji[0] - (1.15 * 18) / magnitude, dji[1] + (1.15 * 8) / magnitude);
    await page.mouse.click(approach.x, approach.y);
    await isStop(page, '2012');
    assert(await garden.evaluate((c) => c === document.activeElement));
    await page.keyboard.down('ArrowRight');
    await isStop(page, '2013');
    await page.keyboard.up('ArrowRight');
    await checkThought(page, '2013');
    await page.mouse.click(approach.x, approach.y);
    await checkThought(page, '2012'); // back outside the station radius
    const tesla = await page
      .locator('[data-stop="3"]')
      .evaluate((a) => [Number(a.dataset.x), Number(a.dataset.z)]);
    const plaque = await pointOnGround(page, tesla[0] + 0.08, tesla[1] + 0.83);
    await page.mouse.click(plaque.x, plaque.y);
    await isStop(page, '2023');
    await page.locator('[data-step="1"]').click();
    await isStop(page, '2025');
    assert(await page.locator('[data-step="1"]').isDisabled());
    for (const style of ['silver', 'blueprint', 'moon']) {
      await page.goto(origin + '/?year=2025&style=' + style);
      await ready(page);
      assert.equal(await page.locator('body').getAttribute('data-style'), style);
      await checkThought(page, '2025');
    }
    await page.locator('.language-switch a[hreflang="zh-CN"]').click();
    await ready(page);
    assert.equal(new URL(page.url()).pathname, '/zh/');
    assert.equal(await page.locator('body').getAttribute('data-style'), 'moon');
    await isStop(page, '2025');
    for (const edition of ['/', '/zh/']) {
      await page.goto(origin + edition, { waitUntil: 'domcontentloaded' });
      await ready(page);
      assert.equal(await page.locator('.garden-studies, button[data-style]').count(), 0);
      for (const link of await page.locator('[data-stop]').all()) {
        await link.click();
        const year = (await link.innerText()).trim();
        await isStop(page, year);
        await checkThought(page, year);
        const href = await page.locator('.garden-entry:visible .garden-memory a').getAttribute('href');
        assert(href.startsWith(edition) && href.length > edition.length);
        assert.equal((await page.request.get(origin + href)).status(), 200);
      }
      await page.locator('.garden-bio-link').click();
      assert(await page.locator('#biography').evaluate((el) => el.open));
      const profile = page.locator('#biography .sidebar');
      assert.equal(await profile.locator('a[href^="mailto:"]').count(), 1);
      assert.equal(
        new URL(await profile.getByRole('link', { name: 'LinkedIn', includeHidden: true }).getAttribute('href'))
          .pathname,
        '/in/shuo-yang-28414660'
      );
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(150);
        const terrain = await page.locator('.garden-hero').evaluate((hero) => getComputedStyle(hero).backgroundImage);
        assert(terrain.includes(width <= 800 ? '/terrain/garden-mobile.webp' : '/terrain/garden.webp'));
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
          'Overflow at ' + width + edition
        );
        const space = await page.locator('.greedy-nav').evaluate((nav) => {
          const button = nav.querySelector('button').getBoundingClientRect();
          return (
            !button.width ||
            [...nav.querySelectorAll('.visible-links a')].every(
              (a) => a.getBoundingClientRect().right <= button.left + 1
            )
          );
        });
        assert(space, 'Menu overlap at ' + width + edition);
      }
    }
    assert.deepEqual(failures, []);
    await page.close();
    const touch = await newBrowserPage(browser, {
      hasTouch: true,
      isMobile: true,
      viewport: { width: 390, height: 844 }
    });
    await touch.goto(origin, { waitUntil: 'domcontentloaded' });
    await ready(touch);
    const target = await pointOnGround(touch, ...dji);
    await touch.touchscreen.tap(target.x, target.y);
    await isStop(touch, '2013');
    await checkThought(touch, '2013');
    await touch.locator('[data-stop="4"]').click();
    await touch.locator('.garden-stage').scrollIntoViewIfNeeded();
    await checkThought(touch, '2025');
    await touch.close();
    const fallback = await newBrowserPage(browser);
    await fallback.route('**/scene.js', (r) => r.abort());
    await fallback.goto(origin + '/?style=blueprint#stop-2018');
    await fallback.waitForFunction(() => document.querySelector('canvas').hidden);
    await isStop(fallback, '2018');
    assert(await fallback.locator('.garden-entry:visible [data-photo="a1"]').isVisible());
    assert(
      await fallback.locator('.garden-poster').evaluate(async (img) => {
        await img.decode();
        return img.naturalWidth > 0 && img.src.endsWith('blueprint.webp');
      })
    );
    await fallback.locator('[data-step="1"]').click();
    await isStop(fallback, '2023');
    await fallback.goto(origin + '/publications/');
    assert.equal(await fallback.locator('[data-garden],link[href*="garden.css"]').count(), 0);
    assert((await fallback.locator('.masthead').evaluate((header) =>
      getComputedStyle(header, '::after').backgroundImage)).includes('/terrain/ridge.webp'));
    assert.equal(
      await fallback.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor),
      'rgb(16, 28, 54)'
    );
    assert(
      await fallback.locator('h1').evaluate((el) => getComputedStyle(el).fontFamily.includes('Source Sans 3'))
    );
    await fallback.close();
    const plain = await newBrowserPage(browser, { javaScriptEnabled: false });
    await plain.goto(origin + '/zh/');
    assert.equal(await plain.locator('body').getAttribute('data-style'), 'moon');
    assert((await plain.locator('.garden-poster').getAttribute('src')).endsWith('moon.webp'));
    assert.equal(await plain.locator('.garden-entry:visible').count(), 5);
    assert.equal(await plain.locator('.garden-entry .garden-picture:visible').count(), 4);
    await plain.locator('[data-stop="3"]').click();
    assert.equal(new URL(plain.url()).hash, '#stop-2023');
    await plain.locator('#biography summary').click();
    assert(await plain.locator('#biography').evaluate((el) => el.open));
    await plain.close();
    console.log(
      'Passed all three styles, both editions, five station destinations, keyboard walking, ground and touch selection, responsive navigation, biography, and static fallbacks.'
    );
  } finally {
    await browser.close();
  }
}
check().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
