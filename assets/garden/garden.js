const root = document.querySelector('[data-garden]');
const rail = [...root.querySelectorAll('[data-stop]')];
const stops = rail.map((a) => ({ year: a.textContent.trim(), x: Number(a.dataset.x), z: Number(a.dataset.z) }));
const scenes = [...root.querySelectorAll('.garden-entry')];
const pictures = scenes.map((entry) => entry.querySelector('.garden-picture'));
const buttons = [...root.querySelectorAll('[data-style]')];
const stepper = root.querySelector('.garden-stepper');
const stage = root.querySelector('.garden-stage');
const canvas = root.querySelector('canvas');
const poster = root.querySelector('.garden-poster');
const bio = root.querySelector('#biography');
let scene = null;
let thought = null;
const params = new URLSearchParams(location.search);
const linkedStop = location.hash.startsWith('#stop-') ? location.hash.slice(1) : 'stop-' + params.get('year');
let selected = Math.max(
  0,
  scenes.findIndex((story) => story.id === linkedStop)
);
let style = params.get('style');
if (!buttons.some((button) => button.dataset.style === style)) style = document.body.dataset.style;

function syncLanguages() {
  document.querySelectorAll('.language-switch a').forEach((link) => {
    const url = new URL(link.href);
    url.searchParams.set('style', style);
    if (selected) url.searchParams.set('year', stops[selected].year);
    else url.searchParams.delete('year');
    link.href = url.href;
  });
}

function select(index, move = true) {
  if (index < 0 || index >= stops.length) return;
  if (index !== selected) {
    const url = new URL(location.href);
    url.searchParams.set('year', stops[index].year);
    if (url.hash.startsWith('#stop-') && url.hash !== '#' + scenes[index].id) url.hash = '';
    history.replaceState(history.state, '', url);
  }
  selected = index;
  syncLanguages();
  rail.forEach((a, i) => {
    if (i === index) a.setAttribute('aria-current', 'step');
    else a.removeAttribute('aria-current');
  });
  scenes.forEach((s, i) => {
    s.hidden = i !== index;
  });
  stepper.querySelector('[data-step="-1"]').disabled = index === 0;
  stepper.querySelector('[data-step="1"]').disabled = index === stops.length - 1;
  if (move && scene) scene.moveTo(index);
}
function useStyle(next, changeUrl) {
  style = next;
  document.body.dataset.style = style;
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.style === style)));
  poster.src = new URL('./' + style + '.webp', import.meta.url).href;
  if (changeUrl) {
    const u = new URL(location.href);
    u.searchParams.set('style', style);
    history.replaceState(history.state, '', u);
  }
  syncLanguages();
  if (scene) scene.setStyle(style);
}
rail.forEach((a, i) =>
  a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    select(i);
  })
);
stepper
  .querySelectorAll('button')
  .forEach((b) => b.addEventListener('click', () => select(selected + Number(b.dataset.step))));
buttons.forEach((b) =>
  b.addEventListener('click', () => {
    if (b.dataset.style !== style) useStyle(b.dataset.style, true);
  })
);
root.querySelector('.garden-bio-link').addEventListener('click', () => {
  bio.open = true;
});
function followHash() {
  if (location.hash === '#biography') bio.open = true;
  const i = scenes.findIndex((s) => location.hash === '#' + s.id);
  if (i >= 0) select(i);
}
window.addEventListener('hashchange', followHash);
select(selected, false);
useStyle(style, false);
followHash();
stepper.hidden = false;
root.querySelector('.garden-studies').hidden = false;

function showThought(index, x, y) {
  if (!stage.classList.contains('is-ready')) return;
  const picture = pictures[index] || null;
  if (thought !== picture) {
    if (thought) thought.hidden = true;
    thought = picture;
    if (thought) thought.hidden = false;
  }
  if (thought) {
    thought.style.setProperty('--head-x', (x * 100).toFixed(2) + '%');
    thought.style.setProperty('--head-y', (y * 100).toFixed(2) + '%');
    thought.classList.toggle('thought-left', x > 0.6);
  }
}

function usePoster() {
  stage.classList.remove('is-ready');
  pictures.forEach((picture, i) => {
    if (!picture) return;
    if (picture.parentElement === stage) scenes[i].querySelector('.garden-memory').prepend(picture);
    picture.hidden = false;
  });
  thought = null;
  canvas.hidden = true;
  canvas.tabIndex = -1;
  scene = null;
  root.querySelector('.garden-instructions').hidden = true;
}
canvas.addEventListener('webglcontextlost', usePoster, { once: true });
try {
  const { mountGarden } = await import('./scene.js');
  for (const picture of pictures) {
    if (!picture) continue;
    picture.hidden = true;
    picture.querySelector('img').loading = 'eager';
    stage.append(picture);
  }
  stage.classList.add('is-ready');
  scene = mountGarden(canvas, stops, style, selected, (index) => select(index, false), showThought);
  canvas.tabIndex = 0;
  root.querySelector('.garden-instructions').hidden = false;
} catch (error) {
  usePoster();
  console.info('Garden illustration active.', error.message);
}
