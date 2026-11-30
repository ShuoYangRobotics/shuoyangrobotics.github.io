// Capture the working local homepage. See README.md for the one-time dependencies.
const { chromium } = require('playwright-core');
const { execFileSync } = require('node:child_process');
const { mkdtemp, mkdir, readFile, rm, writeFile } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const path = require('node:path');

async function main() {
  const origin = process.env.GARDEN_ORIGIN || 'http://127.0.0.1:4173';
  const preview = path.join(__dirname, 'previews');
  const assets = path.join(__dirname, '../assets/garden');
  const temp = await mkdtemp(path.join(tmpdir(), 'garden-capture-'));
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--enable-unsafe-swiftshader']
  });
  try {
    await mkdir(preview, { recursive: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 1010 }, deviceScaleFactor: 1 });
    await page.route(/^https:\/\//, (route) => route.abort());
    const screensOnly = process.argv.includes('--screens-only');
    if (!screensOnly) {
      // Only the offline poster export needs to retain the finished WebGL frame.
      await page.addInitScript(() => {
        const getContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, options, ...rest) {
          if (this.matches('.garden-canvas') && type.startsWith('webgl')) {
            options = { ...options, preserveDrawingBuffer: true };
          }
          return getContext.call(this, type, options, ...rest);
        };
      });
    }
    for (const style of ['silver', 'moon', 'blueprint']) {
      await page.goto(origin + '/?style=' + style, { waitUntil: 'domcontentloaded' });
      await page.locator('.garden-stage.is-ready').waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.locator('.garden-poster').evaluate((img) => img.decode().catch(() => {}));
      await page.waitForTimeout(350);
      await page.screenshot({ path: path.join(preview, style + '.jpg'), type: 'jpeg', quality: 89 });
      if (screensOnly) continue;
      // Export only the rendered scene so the poster can sit over any background.
      const isolate = await page.addStyleTag({
        content: '.garden-stage {width:1120px!important;height:700px!important;border:0!important}'
      });
      await page.waitForFunction(() => {
        const canvas = document.querySelector('.garden-canvas');
        return canvas.width === 1120 && canvas.height === 700;
      });
      const pixels = await page.locator('.garden-canvas').evaluate((canvas) =>
        new Promise((resolve) => requestAnimationFrame(() => resolve(canvas.toDataURL('image/png').split(',')[1])))
      );
      const png = path.join(temp, style + '.png');
      await writeFile(png, Buffer.from(pixels, 'base64'));
      execFileSync('cwebp', ['-quiet', '-q', '87', png, '-o', path.join(assets, style + '.webp')]);
      await isolate.evaluate((el) => el.remove());
    }
    for (const [route, filename] of [
      ['/publications/', 'publications-en.jpg'],
      ['/zh/posts/2026/11/our-advantage-is-that-we-die/', 'essay-zh.jpg']
    ]) {
      await page.goto(origin + route, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(preview, filename), type: 'jpeg', quality: 89 });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(origin + '/zh/', { waitUntil: 'domcontentloaded' });
    await page.locator('.garden-stage.is-ready').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(preview, 'mobile-zh.jpg'), type: 'jpeg', quality: 89 });
    const sheet = await browser.newPage({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 1 });
    const strips = [];
    for (const [file, title] of [
      ['moon', 'Blue Hour'],
      ['silver', 'Silver Garden'],
      ['blueprint', 'Blueprint']
    ]) {
      const jpeg = await readFile(path.join(preview, file + '.jpg'));
      strips.push(
        '<figure><figcaption>' +
          title +
          '</figcaption><img src="data:image/jpeg;base64,' +
          jpeg.toString('base64') +
          '"></figure>'
      );
    }
    await sheet.setContent(
      '<style>*{box-sizing:border-box}body{margin:0;background:#d6e0eb;font:15px system-ui;color:#152b48}main{display:grid;gap:10px;padding:10px}figure{position:relative;margin:0;height:397px;overflow:hidden;border:1px solid #9dacbb}img{width:100%;margin-top:-43px}figcaption{position:absolute;right:12px;top:10px;font-weight:650;background:#eef4fa;color:#16283e;padding:4px 9px;border-radius:2px}</style><main>' +
        strips.join('') +
        '</main>'
    );
    await sheet.locator('img').evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
    await sheet
      .locator('main')
      .screenshot({ path: path.join(preview, 'comparison.jpg'), type: 'jpeg', quality: 87 });
  } finally {
    await browser.close();
    await rm(temp, { recursive: true, force: true });
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
