# Bilingual site review

November 29, 2026 · Local branch `codex/robot-garden`

## Design

The public garden now opens in Blue Hour without a style selector beneath it. Its five year markers and four robot photos remain available by keyboard and touch. The Silver Garden and Blueprint studies still have direct preview links in the [design notes](README.md).

| Where | What changed |
| --- | --- |
| Mobile author profile | Follow and 关注 announce whether the contact links are open. Escape closes the list and returns focus to the button. |
| Article navigation | The first and last posts show unavailable directions as text. Only the direction that leads to another article receives keyboard focus. |
| Long Chinese headings | Balanced wrapping keeps the words 死亡 and 意义 together in the essay title and subtitle at a 390-pixel viewport. |
| Navigation and browser tabs | The language switcher exposes the visible EN and CN labels to voice and screen-reader users. The favicon and site manifest use Shuo’s initials and site name. |

## Copy and content

The copy review covered the English and Chinese biography, CV, nine research entries, one seminar, two teaching entries, two projects, five posts in each language, archives and utility pages.

| Where | What changed |
| --- | --- |
| Homepages and sharing | Each homepage uses its localized site name in the browser tab and social preview. Each X share button carries the current article’s title and language-specific URL. |
| Talk map | Four sample cities gave way to a single marker for the documented 2017 Pittsburgh seminar. Both introductions link to the talk, and the marker and zoom controls follow the page language. [CMU event listing](https://www.ri.cmu.edu/event/from-drones-to-robots-the-road-to-make-technologies-more-accessible/) |
| Archives, sitemaps and error page | Theme examples and maintainer guides are omitted from the listings. The English 404 links to the garden and sitemap. The Chinese Markdown guide links to a working English counterpart. |
| Project and seminar | The quadruped project dates its paper to 2022. The seminar recording has a descriptive link label. |
| Privacy | Both editions describe the language preference, hosting logs, Google Analytics and embedded videos. The descriptions reflect the repository configuration and the providers’ documentation. Services configured separately by the owner fall outside this review. [GitHub Pages data collection](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) · [Google’s partner-site policy](https://policies.google.com/technologies/partner-sites) |

The copywriter also compared the philosophy essay’s opening dates and proof details with the cited verification record, and checked the DiT4DiT publication metadata against its preprint. [Verification record](https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/) · [DiT4DiT preprint](https://arxiv.org/abs/2603.10448)

## Verification

- Built the Jekyll site in production mode. Checked titles and headings on all 76 pages with site navigation. The internal link, anchor and asset check also included the embedded map. All destinations resolved.
- Checked layouts in Chromium at 320, 390 and 1440 CSS pixels. The responsive checks found no horizontal overflow or masthead overlap. Ten representative routes received automated accessibility checks. Both editions of the long essay were checked again with the mobile profile expanded.
- Exercised the five garden stops, thought photos, keyboard walking, ground clicks, touch, language switching, reduced motion and static fallbacks. Tested the map marker and its keyboard popup in both languages.
- Checked all 38 X share links against their article titles and canonical paths, and checked the English and Chinese archives and sitemaps for template entries.
