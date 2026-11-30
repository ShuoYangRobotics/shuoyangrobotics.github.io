# The robot garden

Blue Hour opens Shuo Yang’s English and Chinese homepages. A silver humanoid with a dark visor walks between five career milestones in a moonlit garden. Approaching a year opens its story. The links below open the two earlier design studies.

The opening pairs the garden title with a single line about Shuo’s work and a biography link. Across both editions, midnight blue and silver carry through the navigation, archive lists, articles and footer. The site serves Source Sans 3 locally for Latin text and uses native Chinese sans-serif faces, including PingFang SC and Microsoft YaHei. Article columns have a maximum line length for extended reading. [Publications preview](previews/publications-en.jpg) · [Chinese essay preview](previews/essay-zh.jpg)

![Three views of the humanoid in the midnight blue, silver, and blueprint gardens](previews/comparison.jpg)

## What translates from Nature Will

Nature Will gives a single moving form most of the opening screen. The small wordmark and quiet navigation leave enough room to see its silhouette. The field of fine marks behind it makes movement perceptible even where the background feels almost empty. Farther down, large footage of physical robots gives the abstract opening a real-world subject. [Nature Will](https://www.naturewill.com/)

For Shuo’s site, the first object is a machine visitors can drive. A low platform and fixed camera let them see the whole timeline before moving. The cobalt path does two jobs. It gives the silver garden a strong horizontal line and tells visitors where to go. The year rail below repeats the ground markers at a size that works on a phone. The models, textures and illustrations were made for this prototype.

## Three directions

| Study | Distinguishing details | What to judge in the preview |
| --- | --- | --- |
| [Silver Garden](http://127.0.0.1:4173/?style=silver) | Daylit silver platform, cobalt bonsai, raked gravel, reflecting pool and italic serif title. | Do the robot and its first stop draw the eye before the large tree does? |
| [Blue Hour](http://127.0.0.1:4173/?style=moon) | Midnight-blue ground, lit bollards, a suspended moon inside the ring and a lower viewing angle. | Does the lighted path make the trip inviting, and can you still read the robot’s gait? |
| [Blueprint](http://127.0.0.1:4173/?style=blueprint) | Elevated drafting view, silver construction lines, contour rings for foliage and monospaced display type. | Is the overhead path easier to follow, and do the trees still feel like a garden? |

Each style has a full-resolution desktop capture. The phone capture shows how the Chinese introduction, garden and timeline stack. [Silver Garden](previews/silver.jpg) · [Blue Hour](previews/moon.jpg) · [Blueprint](previews/blueprint.jpg) · [Chinese mobile](previews/mobile-zh.jpg)

## Blue Hour background studies

These three local mockups show the same 2018 waypoint. The title, robot, Unitree A1 photo and timeline stay in place so the effect of the background is easy to judge.

| Background | Design idea |
| --- | --- |
| [Scanned terrain](previews/backgrounds/desktop-scanned-terrain.webp) | Selected for the site. Silver-blue points form a valley around the platform. The distant ridge rises behind the moon gate. |
| [Moonlit ridges](previews/backgrounds/desktop-moonlit-ridges.webp) | Layers of blue hills and narrow bands of mist give the bonsai a distant landscape. This creates the quietest, most garden-like setting. |
| [Flight paths](previews/backgrounds/desktop-flight-paths.webp) | Thin trajectories arc behind the platform, with small circles marking sampled positions. The curves tie the garden to Shuo's earlier work in flight control. |

Both homepages use the full landscape, with a taller composition for phones. The other pages use a shallow ridge beneath the navigation and keep the reading column solid navy. The terrain is rendered ahead of time as three local WebP images. [Landscape generator](render-terrain.cjs) · [Publication page](previews/publications-en.jpg) · [Article page](previews/essay-zh.jpg)

## The walk

| Ground marker | Place | Story |
| --- | --- | --- |
| 2012 | HKUST, Hong Kong | Leading the student team at Robocon |
| 2013 | DJI, Shenzhen | Flight control and the path to RoboMaster |
| 2018 | Carnegie Mellon, Pittsburgh | Estimating the state of a walking robot |
| 2023 | Tesla, California | Taking control and estimation to the two-legged Optimus |
| 2025 | Mondo Robotics | Founding the company and the family promise that became Beni |

The route follows dates from the existing CV. The last marker uses the founding year and looks ahead to Beni. The humanoid is an original guide. Its feet alternate between planting and swinging, and its arms counterbalance each step. Story copy, destinations and the five ground coordinates live together in the bilingual data file. [CV](../_pages/cv.md) · [Original biography](../_pages/about.md) · [Garden data](../_data/garden.yml)

Starting in 2013, a photo appears in a thought bubble above the guide’s head. DJI Phantom, Unitree A1, Tesla Optimus and Mondo Beni identify the next four stops. The bubble follows the robot within each stop and disappears between stops. In the static version, each photo sits beside its story. [Waypoint preview](previews/waypoints.jpg) · [Photo credits and licenses](../assets/garden/thoughts/CREDITS.txt)

- Click or tap open ground to walk there. Focus the garden and use the arrows or W, A, S and D to steer. Walking near a station opens its story.
- Select a ground marker, year in the rail, or previous/next control to visit a station directly. The ground path stays in view as the robot travels.
- Select a year to link directly to its story. Switching between EN and CN keeps the selected year and any design preview opened from this document.
- The full biography opens below the garden with the portrait, contact links, research and robot gallery. A static illustration and the year controls work when WebGL is unavailable. With JavaScript disabled, all five stories appear in order. Reduced-motion visitors can select a point or year to jump there.

## Local review tools

The [prepublication review](prepublication-review.md) records the design and copy findings for both languages and the checks run against the local build.

From the repository root, run the existing Jekyll bundle on the loopback interface. The development configuration disables analytics. Jekyll excludes this design folder from the generated site.

```sh
PAGES_REPO_NWO=ShuoYangRobotics/shuoyangrobotics.github.io bundle exec jekyll serve \
  --host 127.0.0.1 --port 4173 \
  --config _config.yml,_config.dev.yml,web_design_doc/preview.yml
```

The following commands run the interaction checks and regenerate the desktop, mobile and comparison screenshots. The capture tool also exports the WebP posters used for the first paint and the static fallback. The tools use Playwright Core, a local Chrome installation and the `cwebp` command. Set `CHROME_PATH` for a custom Chrome executable or `GARDEN_ORIGIN` for a different preview address.

For changes to copy, fonts or page styles, pass `--screens-only` to refresh the screenshots while keeping the existing scene posters.

```sh
garden_tools="$(mktemp -d)"
npm install --prefix "$garden_tools" --no-audit --no-fund playwright-core@1.55.0
NODE_PATH="$garden_tools/node_modules" node web_design_doc/check.cjs
NODE_PATH="$garden_tools/node_modules" node web_design_doc/render-terrain.cjs
NODE_PATH="$garden_tools/node_modules" node web_design_doc/capture.cjs
```

The scene uses a local copy of Three.js. The renderer shares geometry across foliage, draws during movement, and rests when the garden is idle or offscreen. The static interface uses the same year and story data as the interactive scene. [Scene](../assets/garden/scene.js) · [Page controls](../assets/garden/garden.js) · [Layout](../_layouts/garden.html)
