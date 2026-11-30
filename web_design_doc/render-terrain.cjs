// Render the selected point-cloud landscape once for use as static CSS backgrounds.
const { chromium } = require('playwright-core');
const { execFileSync } = require('node:child_process');
const { mkdir, mkdtemp, rm, writeFile } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const path = require('node:path');

function renderTerrain({ width, height, scale, mobile = false, band = false }) {
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  ctx.fillStyle = '#101c36';
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width * 0.78, height * 0.34);
  ctx.scale(width * 0.92, height * 0.64);
  const sky = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  sky.addColorStop(0, 'rgba(64,105,150,.53)');
  sky.addColorStop(1, 'rgba(64,105,150,0)');
  ctx.fillStyle = sky;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();

  let seed = 77211;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const hills = [
    [-1.9, 2.5, 0.77, 0.77, 0.72],
    [1.55, 2.55, 0.68, 0.87, 1.18],
    [2.5, 3.2, 1, 0.83, 0.68],
    [-0.05, 3.9, 1.3, 0.57, 0.52]
  ];
  function elevation(x, z) {
    let y = 0.033 * Math.sin(9 * x + 3 * z) + 0.048 * Math.sin(4.4 * x - 3.1 * z) + 0.022 * Math.cos(3 * x + 12 * z);
    for (const [cx, cz, rx, rz, peak] of hills) {
      y += peak * Math.exp(-(((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2));
    }
    return y;
  }

  const horizon = mobile ? 0.54 : 0.46;
  for (let row = 0; row < 135; row += band ? 2 : 1) {
    const z = 4.75 - row * 0.029;
    for (let column = 0; column < 390; column++) {
      if (random() < 0.13) continue;
      const x = -3.67 + column * 0.019 + random() * 0.006;
      const y = elevation(x, z);
      const u = 0.5 + x / z * 0.82;
      const v = horizon + (0.41 - y) / z * (mobile ? 0.74 : 1.04);
      if (u < 0 || u > 1 || v < 0 || v > 0.99) continue;
      const titleFade = 0.43 + 0.57 * Math.min(1, Math.abs(u - 0.26) * 2.4);
      const scanLine = row % 10 === 0 ? 1.24 : 0.84;
      const alpha = (0.14 + 0.37 * random() + 0.19 * Math.min(1, Math.max(0, y))) * titleFade * scanLine;
      const size = (0.68 + 0.64 / z) * (mobile ? 0.73 : 1);
      ctx.fillStyle = 'rgba(147,198,236,' + alpha + ')';
      ctx.fillRect(u * width, v * height, size, size);
    }
  }

  if (!mobile) {
    const veil = ctx.createLinearGradient(0, 0, width * 0.52, 0);
    veil.addColorStop(0, 'rgba(16,28,54,.50)');
    veil.addColorStop(0.48, 'rgba(16,28,54,.38)');
    veil.addColorStop(1, 'rgba(16,28,54,0)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, width, height);
  }
  const fade = ctx.createLinearGradient(0, 0, 0, height);
  fade.addColorStop(0, 'rgba(16,28,54,.37)');
  fade.addColorStop(0.13, 'rgba(16,28,54,0)');
  fade.addColorStop(0.77, 'rgba(16,28,54,0)');
  fade.addColorStop(1, '#101c36');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, width, height);
  return canvas.toDataURL('image/png').split(',')[1];
}

async function main() {
  const output = path.join(__dirname, '../assets/terrain');
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });
  const temp = await mkdtemp(path.join(tmpdir(), 'scanned-terrain-'));
  try {
    await mkdir(output, { recursive: true });
    const page = await browser.newPage();
    for (const [name, view] of [
      ['garden', { width: 1440, height: 590, scale: 1.25 }],
      ['garden-mobile', { width: 430, height: 540, scale: 2, mobile: true }],
      ['ridge', { width: 1440, height: 96, scale: 1, band: true }]
    ]) {
      const pixels = await page.evaluate(renderTerrain, view);
      const png = path.join(temp, name + '.png');
      await writeFile(png, Buffer.from(pixels, 'base64'));
      execFileSync('cwebp', ['-quiet', '-q', '91', png, '-o', path.join(output, name + '.webp')]);
    }
  } finally {
    await browser.close();
    await rm(temp, { recursive: true, force: true });
  }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
