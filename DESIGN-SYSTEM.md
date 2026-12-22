# 45 Degrees — Digital Design System

> **Status:** v0.21 · Draft · December 2026
> **Applies to:** 45degrees.com and every page built from it
> **Source files:** Figma "[i] 45 Degree Digital Design": *Brand Guidelines* page (brand) and *Latest* section (News, Publication Template), *About Page*
> **This is a living document.** The brand is still evolving. Rules marked **[Provisional]** are expected to change. Check [Open decisions](#12-open-decisions--known-gaps) before treating anything as final.

---

## 0. How to use this document

| You are… | Start with |
|---|---|
| Designing a new page | §2 Brand foundations → §6 Components → §8 UX & accessibility |
| Building a page in code | §1 Token pipeline → §5 Layout → §6 Components → §10 Definition of done |
| An AI agent generating UI | §11 Rules for agents (read this whole file first) |
| Changing the system | §9 Governance |

**The one rule:** never hard-code a value the system already has. If a value you need does not exist, that is a system change (§9), not a local fix.

---

## 1. Sources of truth & token pipeline

### 1.1 What wins when things disagree

1. **Figma variables**: values (colour, type size, spacing, radius).
2. **Brand Guidelines page in Figma**: intent and usage rules (this doc paraphrases it).
3. **This document**: how intent becomes UI, plus UX and governance rules.
4. **Code** (`css/`): implementation. Code never introduces values Figma doesn't have.

If code and Figma differ, Figma is right, unless the difference is logged in §12 as a deliberate deviation.

### 1.2 Pipeline

```
Figma variables ──export──▶ tokens/figma-variables.json ──build──▶ css/tokens.css
                                                     (scripts/build-tokens.py)
```

- `css/tokens.css` is **generated. Do not edit it.** Change the variable in Figma, re-export, run `python3 scripts/build-tokens.py`.
- Export: run the read-only variables dump in Figma (via the Figma connector / plugin API) and save it as `tokens/figma-variables.json`. The format is one entry per collection: `{ c, modes, rows: [name, type, {mode: value}] }`. Aliases are kept as `{token/name}` and become `var(--token-name)`.
- Naming: Figma `space/section (Up & Bottom)` becomes CSS `--space-section-up-bottom`. Lower-case; every run of non-alphanumerics becomes `-`.

### 1.3 Token layers (use the highest layer that fits)

| Layer | Figma collection | Example | Use in components? |
|---|---|---|---|
| Brand palette | `08 - Brands` | `--palette-lagoon-accent` | Only for expressive / data colour |
| Primitives | `01 - Primitives` | `--color-neutral-300`, `--radius-sm` | Rarely; prefer semantic |
| Semantic | `02 - Color (Semantic)` | `--text-secondary`, `--border-default` | **Yes, by default** |
| Responsive | `03 Typography`, `04 Spacing`, `05 Sizing` | `--font-size-h2`, `--space-section-xl` | Yes |
| Config | `00 - Config - START HERE` | `--type-scale-h1`, `--interactive-buttons-size` | **Yes, preferred for type and buttons** |
| Component | (code only) | `--cut-md`, `--nav-height` | Inside one component only |

Modes map to CSS like this:

| Figma mode | CSS |
|---|---|
| Brand "45 Degrees" | `:root` (default), or `[data-brand="brand-1"]` |
| Brand "Brand 2" | `[data-brand="brand-2"]` (theming test only) |
| Semantic Light | `:root` (default), or `[data-theme="light"]` |
| Semantic Dark | `[data-theme="dark"]`, opt-in and **not approved for pages yet** |
| Desktop / Tablet / Mobile | `:root` / `@media (max-width: 1023px)` / `@media (max-width: 767px)` |

Theme and brand attributes and breakpoints match the Red Antler Starter System: `data-theme="dark|light"` and `data-brand="brand-1|brand-2"` work on `<html>` or on any section, and nest. Semantic colour is re-declared wherever either attribute is set, so `role/*` aliases resolve to the nearest brand.

---

## 2. Brand foundations

### 2.1 Idea and voice

- 45 Degrees is **the institute uniting finance, science, and AI to invest in markets with more clarity.**
- Language: **"institute" is a noun, "invest" is a verb.** The action is always investing.
- Core philosophy: **consistency, over intensity.** Every module earns its place, and each one flows into the next.
- Underlying concept: **emergence.** Many individuals (people, models, threads) add up to something none could make alone. Audiences don't need to be told; it guides what enters the system and why.

### 2.2 The 45° signature

The angle in the name is the brand's one ownable graphic move. It appears as:

| Expression | Where | Rule |
|---|---|---|
| **Corner cut** | Buttons, nav CTA, play button, media, headshots | Top-left corner, cut at 45°. Sizes: 16px (small CTA), 20px (button), ≈26% of a headshot's width. Built with `clip-path`, never with an overlaid white triangle. |
| **45° slice** (photography) | Hero / editorial photos | Slices run at 45°, up and to the right. A 30% black scrim covers the photo, and slices stay at full brightness. The number, width and placement of slices change per image. |
| **Rising rule** | Stat columns | A vertical rule that turns 45° up and to the right at the top. |
| **Rule 45 weave** | Patterns, illustrations | Every thread sits on a fixed 45° grid (§2.6). |

Don't rotate or mirror the angle, and don't use other angles decoratively.

### 2.3 Colour

**Primary: five colours carry almost everything.**

| Name | Token | Hex | Role |
|---|---|---|---|
| White | `--palette-core-white` | `#FFFFFF` | Canvas |
| Pearl | `--palette-core-pearl` | `#FAF4E7` | Warm off-white. Replaces stark white wherever we set a "page" or surface (`--background-surface`) |
| Black | `--palette-core-black` | `#000000` | Text, inverse fills |
| Cirrus | `--palette-core-cirrus` | `#CFE0F5` | Calm, structure. **Default CTA colour** (`--interactive-secondary`) |
| Pollen | `--palette-core-pollen` | `#FFE14D` | Highlighter. Marks what matters most, **sparingly**; each use should carry weight (`--interactive-primary`) |

- No deep blue as a brand colour. It is too expected in the category.
- **Pollen budget:** at most one Pollen element per viewport. Prefer Cirrus for routine CTAs. **[Provisional]** The About principles break this rule; see §12-18.

**Functional: a colour system built for data.** Seven families (Magnetite, Pearl, Lagoon, Mulberry, Orchid, Pollen, Ember), each with steps `200 / 400 / 600 / Base`, plus `Accent` for chromatic families: 30+ colours. Every swatch is labelled in Figma with the WCAG level it passes for large (L) and small (S) text. **600 steps pass AA only for small text; everything else passes AAA.** Pollen and Ember are reserved for highlighting.

**Expressive: eight colours make up imagery** (woven images, patterns, motion): Magnetite `#1D1D1D`, Mulberry `#A6466B`, Lagoon `#1D88F0`, Ember `#FA4715`, Orchid `#F474ED`, Pollen `#FFE14D`, Cirrus `#CFE0F5`, Pearl `#FAF4E7`. Shadows take Magnetite and Mulberry; light takes Pollen, Cirrus and Pearl. No muddy greens.

**Data palette** (charts use this order; tokens `--color-data-01…10`, `--color-data-highlight`):

| # | Token | Source | Hex |
|---|---|---|---|
| 01 | navy | lagoon/base | `#23408E` |
| 02 | vermilion | ember/accent | `#FA4715` |
| 03 | mist | lagoon/200 | `#CFE0F5` |
| 04 | blue | lagoon/accent | `#1D88F0` |
| 05 | ochre | pollen/400 | `#D8A00C` |
| 06 | berry | mulberry/accent | `#A6466B` |
| 07 | orchid | orchid/accent | `#F474ED` |
| 08 | plum | orchid/base | `#62286D` |
| 09 | coral | ember/400 | `#FD896D` |
| 10 | gray | magnetite/600 | `#737373` |
| ★ | highlight | pollen/accent | `#FFE14D` |

**Semantic colour (use these in UI):** `--background-canvas | surface | surface-secondary | inverse`, `--text-primary | secondary | tertiary | disabled | inverse | link`, `--border-default | subtle | strong | focus`, `--interactive-primary(-hover|-active|-disabled)`, `--interactive-secondary(-hover|-active)`, `--interactive-on-primary | on-secondary`, `--feedback-*`.

### 2.4 Typography

Two voices from one family, **STK Bureau**: the serif for scholarship, the sans for technology. **Geist Mono** is a supporting face for figures only.

| Role | Family | Token | Fallback (no brand font files) |
|---|---|---|---|
| Headlines | STK Bureau Serif · Book | `--type-family-heading` | Georgia |
| Subheads, body, UI | STK Bureau Sans · Book / Medium | `--type-family-body` | Arial |
| Numbers in data, charts, tables | Geist Mono · Regular | `--type-family-code` | ui-monospace |

- **Geist Mono is never used for words.** Tabular figures so columns line up.
- STK Bureau is licensed. Webfont files go in `assets/fonts/` (see `css/base.css`). Until then, Georgia and Arial render, per the brand's fallback guidance. **[Provisional]** Preview builds use the fallbacks.

**Hierarchy (as used in the page designs):**

| Style (Figma) | Class | Desktop / Tablet / Mobile | Leading | Tracking |
|---|---|---|---|---|
| Display | `.t-display` | 72 / 56 / 40 | 100% | −2% |
| 45D/Headline/H1 Display | `.t-h1` | 40 / 34 / 28 | 100% | −2% |
| 45D/Headline/H2 Section | `.t-h2` | 32 / 28 / 24 | 100% | −2% |
| 45D/Headline/H3 Title | `.t-h3` | 24 / 22 / 20 | 100% | −2% |
| Body | `.t-body` | 16 | 130% | 0 |
| Body Small | `.t-body-sm` | 14 / 14 / 13 | 130% | 0 |
| Caption | `.t-caption` | 12 / 12 / 11 | 130% | 0 |
| Eyebrow / filter label | `.t-eyebrow` | 12, uppercase | normal | 0 |
| Subhead | `.t-subhead` | 24 / 22 / 20, Sans Medium | 125% | −1% |
| Label / CTA | `.t-label` | 16, Medium | 100% | 0 |
| Data | `.t-data` | contextual | 100–110% | 0 |

**Spacing rule:** spacing opens up as type gets smaller. Headlines are tight (100%, −2%), subheads a little looser (110%, −1%), and body gets the most room (130%).

Also: serif for anything that *names* (page, section, article, quote, big numbers). Sans for anything you *read or operate*. Sentence case for headlines. Uppercase only for small eyebrows and filters.

### 2.5 Imagery

- **Two distances of emergence.** *Wide*: many individuals moving as one (starlings, fireflies, schools of fish). *Close*: a simple rule repeated until it builds a form (shells, fungi, leaves, mineral terraces).
- Apply the **45° slice** (§2.2) to editorial photography.
- **Headshots:** neutral backdrop, soft natural light, same frontal framing, on the **cut-corner card**. Recognisable and consistent as a set. Woven or hatched portraits are not used.
- Every image needs meaningful `alt` text, or `alt=""` if it is decorative.

### 2.6 Graphic style

- **Rule 45:** every image and pattern is woven from threads on a fixed 45° grid, and Rule 45 decides how they fall. Generated, not drawn.
- **Patterns** carry a **Pattern ID** (e.g. `45D-152T-SGXM`). The ID is reproducible: paste it into the tool to rebuild the exact pattern. In code, every pattern instance carries `data-pattern-id`. Patterns scale: zoom in for bold blocks (heroes), out for fine stripes (8px strips, 36–56px stamps).
- **Motif 1, Emergence illustrations:** subjects where emergence is observed (brain, bee, saturn, ant). Light rises up-right, shadow crosses down-right.
- **Motif 2, Interference:** for abstract topics (how we think). Two wave sources, human and machine, woven with Rule 45.
- Illustrations sit on **Pearl**, never on white.

---

## 3. Voice in UI copy

- Plain, precise and calm. No hype, no exclamation marks.
- Buttons are verbs: "Read now", "Load more", "Contact us". Avoid "Click here" and "Learn more" without context.
- Dates are written out: "October 23, 2026". Article meta reads *Type • Date*.
- Numbers keep their units and sources: every stat and figure has a "Source:" line.

---

## 4. Motion **[Provisional]**

- Short and functional: 150ms for colour and state, 200ms for underlines and menus, 400ms for image zoom on hover (≤ 1.03 scale).
- **Smooth scrolling:** every page uses [Lenis](https://github.com/darkroomengineering/lenis) 1.3.32, loaded from jsDelivr with a subresource-integrity hash and started in `js/site.js` (instance on `window.lenis`). Same-page links (skip link, contents, footnotes, back-refs) glide to their target and stop below the sticky nav (Lenis reads `scroll-padding-top`); when they arrive the URL hash is set, so `:target` styles and keyboard focus behave as with a native jump. Lenis is off under `prefers-reduced-motion: reduce`, and scrolling falls back to native if the script doesn't load. Any element that scrolls on its own (like the Publication sidebar) carries `data-lenis-prevent`.
- Everything is disabled under `prefers-reduced-motion: reduce`.
- Weave animations (Flow Through, Loom Sweep, Warp/Weft) are for hero and brand moments only. They are not in the page templates yet.

---

## 5. Layout

| Breakpoint | Range | Figma mode | Columns (cards) |
|---|---|---|---|
| Desktop | ≥ 1024px | Desktop | 3 |
| Tablet | 768–1023px | Tablet | 2 |
| Mobile | < 768px | Mobile | 1 |

- **Container:** `.container` = max content `--layout-content-max` (1280) + side gutters `--page-gutter`. Default gutter is `--space-container-left-right` (80 / 52 / 24).
- **Reading measure:** long-form text is capped at `--layout-reading-max` (780px).
- **Sidebar column:** `--layout-column-min` (280px), gap `--space-manual-16` (64).
- **Editorial split grid** (`.split`): three proportional columns, **318 : 546 : 432**, gap `--space-gap-2xl` (24). At 1440 inside the 48px gutter these are exactly the Figma columns. Section titles sit in column 1. `.split__wide` spans columns 2–3 (1002px), used for ledes, the activity row and the team explorer. Below 1024 it becomes 2 columns (title full width), and below 768 it becomes 1.
- **Gutters by page:** News and About use 48px (`--space-manual-12`); Publication uses `--space-container-left-right` (80). Logos and section headings on News and About therefore line up at x = 48. See §12-5.
- **Section rhythm:** sections are separated by a 1px `--border-default` rule, with `--space-manual-12` (48) above the heading and `--space-section-xl` (120) below.
- **Grid gutter:** cards `--space-gap-3xl` (32) column, `--space-manual-12` (48) row.
- **Navigation** is sticky (94px desktop, 72px below 1024). Anchor targets offset by it via `scroll-padding-top`.
- **Radius:** sharp (0) everywhere by default (`--radius-container`, `--interactive-buttons-radius`). The only exception is the chart panel (`--radius-sm`, 8px).

---

## 6. Components

Each component lives in `css/components.css` under a header naming its Figma counterpart. Pages compose components in `css/layouts.css`.

| Component | Figma | Class | Variants / states | Accessibility |
|---|---|---|---|---|
| Button | Button | `.btn` | `--secondary` (Cirrus, default), `--primary` (Pollen, rare), `--sm`; hover / active / disabled | ≥ 48px tall (40px for `--sm` in nav). Focus is an inset ring, because the clip-path hides outlines. Use `<a>` to navigate and `<button>` to act. |
| Navigation | Navigation | `.site-nav` | desktop links; ≤1023 Menu toggle + panel | `aria-expanded`, `aria-controls`, Escape closes, `aria-current="page"` |
| Filter chip | Filter/* | `.chip` | default / hover / selected | `aria-pressed`, grouped with `role="group"` + label |
| Tag | Filter/Insight (static) | `.tag` | none | Not interactive; never style a tag like a chip that can't be pressed |
| Article card | Card | `.card` | hover (image 1.03, title underline) | One link per card (title); stretched click area; focus ring on whole card |
| Featured story | Featured | `.featured__*` | none | Same pattern as the card |
| Press row | Press Card | `.press-row` | hover (title underline, ↗) | Whole row is one link with a full `aria-label` |
| Footer | Footer | `.site-footer` | none | Columns are `<nav>` / `<address>`; headings are `<h2>` |
| Author | Author | `.author` | none | Name as text; photo is decorative when the name is adjacent |
| Callout (Exec summary) | Executive Summary | `.callout` | none | Real `<h2>` and `<ul>` |
| Pull quote | Pull Quote | `.pull-quote` | none | `<figure><blockquote><figcaption>` |
| Stat | Stat Column | `.stat` | none | Value, description, source in reading order |
| Figure / donut | Figure | `.figure__panel`, `.donut`, `.legend` | linked hover (slice ↔ row) | SVG `role="img"` labelled by title and caption. **Data also in a real `<table>`** |
| Contents | Sidebar (sticky) | `.toc` | current section | `aria-current="true"` on the active link; `<details>` below 1024 |
| Endnotes | Endnotes | `.endnotes`, `.fnref` | `:target` highlight | Two-way links (ref ↔ note); moves after the article below 1024 |
| Pattern stamp / strip | 45D-xxxx | `.pattern`, `.pattern-strip` | none | `alt=""` and `data-pattern-id` |
| Index tag | Tag | `.index-tag`, `--highlight` | Cirrus (default) / Pollen (`--highlight`, About principles) | Decorative number (`aria-hidden`). The heading carries "Principle N:" for screen readers. 45° cut. |
| Bracket | Founding Principles 3 bracket › Principle | `.bracket` | none | The rising rule (vertical, turning 45° up-right) with an index tag at its tip; art, sans subhead, body text inside. |
| Person card | Team / Person card (Default · Hover · Selected · Dimmed) | `.person` | hover/focus: other cards ease to 40% (420ms), the Lagoon corner wipes in along the 45° cut (280ms), the + fades and settles in from its corner · a 140ms grace period keeps the grid dimmed while the pointer crosses between cards · selected: Lagoon corner while its panel is open | A `<button>` with `aria-haspopup="dialog"`; name and role are its label. Dimming follows keyboard focus too, but not touch taps. Motion is off under `prefers-reduced-motion`. |
| Team side panel | Team / Side panel | `.team-panel` | closed / open (slides in from the right over a 40% `--background-overlay`) | Modal `<dialog>` labelled by the name. Esc, the close button or a click on the overlay closes it; focus goes to the close button on open and back to the card on close. Page scroll (and Lenis) pauses while open. Full-screen below 768px. |

**Component rules**
- A component owns its own spacing *inside*. The layout owns spacing *between* components.
- Use variants, not one-offs. If you need a fourth button colour, propose it (§9).
- Every interactive component needs default, hover, focus-visible, active and disabled states (where applicable) before it ships.

---

## 7. Page templates

### 7.1 News / Institute (`news.html`)
1. **Navigation** · 2. **Featured** (H1 page title, media 740:440 with play glyph, tag + date + H2 + dek + author) · 3. **Browse all** (sticky toolbar: H2 + filter chips + live "Showing X of Y"; 3-up card grid; Load more, 6 at a time) · 4. **From the press** (rows: pattern stamp, outlet, headline, date) · 5. **Footer**.

- Content is data-driven (`js/news.js`). Replace the sample arrays with the CMS feed; markup and behaviour stay the same.
- The filter selection persists for the session. "Load more" moves focus to the first new card.

### 7.2 Publication / White paper (`publication.html`)
1. **Navigation** · 2. **Sidebar** (sticky: Contents with scroll tracking, Endnotes) · 3. **Header** (pattern stamp, type • date • read time, H1, dek) · 4. **Authors** · 5. **Executive Summary** callout · 6. **Numbered sections** (caption number, H2, prose ≤ 780px, footnote refs) · 7. **Pull quote** · 8. **Key statistics** (3-up) · 9. **Figure** (number, H2 title, chart panel, caption, source) · 10. **Footer**.

- Below 1024px the sidebar becomes a "Contents" disclosure under the header, and endnotes move to the end of the article.
- Every section that appears in Contents needs `id` + `data-section`.

### 7.3 About (`about.html`)
1. **Navigation** · 2. **Intro**: rising 45° gradient line, H1 "Ever upwards" on one centred line, eyebrow "Manifesto", centred manifesto ≤ 760px (four lines, then the coda "Ever upward.") · 3. **Founding Principles**: title in split column 1, then three **brackets** side by side (Pollen index tag at the tip of a rising rule; ant art; subhead; body text) · 4. **Team module**: eyebrow "Meet the team" + title in column 1, **pinned below the nav on desktop while the directory scrolls past**; five discipline columns (Leadership, Research, AI & Quant, Trading, Operations) across columns 2–3 in a **standard grid** (rows aligned and equal in height; the Figma frames still show columns stepping down 60px); choosing a person opens the **side panel** with their portrait and bio · 5. **Footer**.

- The intro fills the first screen below the nav, so the line, headline and manifesto are all visible on landing. The line art scales down to make room (never below `--space-manual-24`); if the copy alone is taller than the screen, the section grows.
- Team data lives in `js/about.js`, one array per column. The layout follows the data, so columns can grow unevenly.
- Each column has a visually hidden heading (its discipline) so screen-reader users can navigate by group.
- Below 1024px the directory reflows to 3 columns (tablet) and 2 (mobile, < 768px); brackets stack to one column.

**Type normalised to the system on this page** (Figma values in brackets):
| Element | Now | Figma |
|---|---|---|
| Section titles ("Our Founding Principles", "Exceptional minds…") | `.t-h3`: 24 / 100% / −2% | 24 / 110% / −1% |
| Principle titles | `.t-subhead`: Sans Medium 24 / 125% / −1% | same |
| Principle text | `.t-body` (Body/Base) 16 / 130%, `--text-secondary` #737373 | 16 / 130% (Body/Base), #757575 |
| Bracket rule | `--color-neutral-400` #ABABAB (same as stat rule) | #AEAEAE |
| Person name | serif at `--type-scale-body-lg` (18) / 100% / −2% | same |
| Person role | `--type-scale-caption` (12), `--text-secondary` | **10px**, #595959 |
| Manifesto eyebrow | `.t-eyebrow`: tracking 0 | tracking 8% |

---

## 8. UX & accessibility standards

Target: **WCAG 2.2 AA**. These are requirements, not suggestions.

- **Contrast:** body text ≥ 4.5:1; large text (≥ 24px, or ≥ 18.66px bold) and UI boundaries ≥ 3:1. Check every new text/background pair against the WCAG labels on the Functional colour slide. ⚠ See §12-1.
- **Focus:** always visible. Use `--border-focus` (Lagoon accent), 2px, offset 2px; inset on clipped shapes.
- **Targets:** ≥ 44×44px on touch (`--interactive-touch-min`), ≥ 24px on desktop.
- **Semantics:** one `<h1>` per page; headings never skip levels; landmarks (`header`, `nav`, `main`, `aside`, `footer`); a skip link is the first focusable element.
- **Links vs buttons:** links go somewhere and buttons do something. Cards are one link, not nested links.
- **Charts:** never colour-only. Provide a table or text equivalent, and keep neighbouring colours distinct in grayscale (data palette order).
- **Motion:** respect `prefers-reduced-motion`. No auto-playing motion longer than 5s without a pause control.
- **Images:** meaningful `alt` or `alt=""`; set `width` and `height` to prevent layout shift; `loading="lazy"` below the fold.
- **Performance budget [Provisional]:** LCP < 2.5s, CLS < 0.1. The hero image gets `fetchpriority="high"`. No layout-shifting web-font swaps (font-display: swap with metric-matched fallbacks).
- **Responsive:** no horizontal scroll at 320px. Tables reflow or scroll inside their own container.
- **Forms (future):** visible labels, inline errors in `--feedback-danger-text`, 16px inputs on mobile.

---

## 9. Governance

### 9.1 Roles **[Provisional: confirm names]**

| Role | Owns |
|---|---|
| Brand lead (Red Antler / 45 Degrees) | Brand guidelines, colour, type, imagery, Rule 45 |
| Design system owner | Figma variables and components, this document |
| Engineering owner | Token pipeline, `css/`, component code, accessibility QA |

### 9.2 Making a change

1. **Propose.** Open a request describing the need, where it appears, and why existing components and tokens don't cover it.
2. **Decide.** Choose one: *use existing* · *new variant* · *new component* · *new token*. Prefer them in that order.
3. **Design in Figma first.** Add or alter variables and components; document the usage in the component description.
4. **Export and build tokens.** `tokens/figma-variables.json` → `python3 scripts/build-tokens.py`.
5. **Implement** in `components.css` / `layouts.css` with tokens only.
6. **Review** against §10 (Definition of done). Brand changes need brand-lead sign-off. Component changes need DS owner plus engineering.
7. **Log it** in §13 Changelog and bump the version.

### 9.3 Versioning
- **Major:** a token or component is removed or renamed, or a breaking visual change.
- **Minor:** a new token, component or variant.
- **Patch:** a fix that doesn't change the API.
- **Deprecation:** mark with `/* @deprecated vX.Y — use … */` in code and note it in the Figma description. Remove it no sooner than the next major version.

### 9.4 Naming
- Tokens: `category/sub/step` in Figma (`space/section/xl`), which becomes `--category-sub-step` in CSS.
- CSS classes: BEM-ish. `.block`, `.block__element`, `.block--variant`. State lives in attributes (`aria-pressed`, `aria-current`, `data-open`), not in classes.
- Page-level overrides are set as custom properties on `body.page-*` and nowhere else.

### 9.5 Review cadence
- Monthly system review while the brand is evolving: open decisions, drift audit (grep for raw hex and px outside `tokens.css`), and the changelog.
- Drift check: `grep -nE '#[0-9a-fA-F]{3,6}' css/components.css css/layouts.css` should return only logged exceptions.

---

## 10. Definition of done (new page or component)

- [ ] Built only from existing tokens and components, or the change went through §9.2
- [ ] Desktop, tablet (768) and mobile (390 and 320) checked; no horizontal scroll
- [ ] Keyboard-only pass: every control reachable, visible focus, logical order, Escape closes overlays
- [ ] Screen-reader pass: landmarks, headings, names on links, buttons and images
- [ ] Contrast checked for every new text/background pair
- [ ] `prefers-reduced-motion` respected
- [ ] Images sized (`width`/`height`), lazy below the fold, alt text written
- [ ] No console errors; no 404s
- [ ] Content: sample copy marked as sample; real copy follows §3
- [ ] Changelog updated

---

## 11. Rules for AI agents and generators

1. Read this file and `css/tokens.css` before writing UI.
2. **Never write a raw colour, font size, or spacing value** in components or layouts. Use the semantic or config token. If none fits, stop and list the missing token.
3. Use only the classes in §6. Compose pages in `layouts.css` or a page `<style>` scoped to `body.page-*`.
4. Serif for headings, sans for everything else, mono for numbers only.
5. Corner cuts are top-left, 45°, via `clip-path`. Pollen is used at most once per viewport.
6. Illustrations sit on Pearl. Patterns carry `data-pattern-id`.
7. Every chart has a table, every image has alt text, every stat has a source.
8. Respect every item in §8. When in doubt, choose the more accessible option and log the question in §12.

---

## 12. Open decisions & known gaps

| # | Item | Current handling | Decision needed from |
|---|---|---|---|
| 1 | **`text/tertiary` (#939393) fails AA** for small text: 3.07:1 on white, 2.7:1 on surface-secondary. Used for dates, captions, sources and counts. | Kept as designed (Figma is the source of truth). | Brand + DS: remap `text/tertiary` → `color/neutral/600` (#737373, 4.74:1), or restrict tertiary to ≥ 18.66px text. **Recommended: remap.** |
| 2 | Footer background `#1F1F1F` and rule `#575757` are not tokens. | Scoped vars in `.site-footer`, marked TODO. | DS: add `background/inverse-subtle`, `border/inverse`. |
| 3 | Endnotes in Figma use off-system greys (`#868E96`, `#343A40`, `#DEE2E6`). | Mapped to `text/tertiary`, `color/neutral/800`, `border/default`. | DS: confirm the mapping and update the Figma component. |
| 4 | Variables `font-size/45d/h1-display` (88), `h2-section` (48), `h3-title` (28) differ from the sizes the page designs use (40 / 32 / 24). | Code follows the page designs via `--type-scale-h1/2/3`. | DS: are the 45d sizes for marketing pages? Rename or remove. |
| 5 | Page gutter: News and About use 48px; Publication uses 80px (`container-xl`). | `body.page-news, body.page-about` override `--page-gutter`. | Design: two of three pages now use 48. **Recommended:** make 48 the config default (`space/container`) and move Publication to it. |
| 6 | Body copy spans about 936px (≈ 130 characters per line) in the Publication design. | Capped at `--layout-reading-max` (780px) for readability. | Design: confirm. |
| 7 | STK Bureau webfont licence. | Georgia / Arial fallbacks per brand guidelines. | Brand: provide WOFF2 files and a web licence. |
| 8 | Featured media shows a play glyph, implying video. | Decorative; the whole tile links to the article. | Content: is featured video planned? If so, add a video modal component. |
| 9 | Dark mode exists in the semantic variables but isn't designed for pages. | Opt-in only (`data-theme="dark"`). | Brand: approve or remove. |
| 10 | News nav in Figma has an image fill behind it. | Solid canvas with a 1px rule on scroll. | Design: confirm intent. |
| 11 | Article types. All design cards read "Insights", but filters include White Paper and Podcast. | Sample data mixes types so the filters can be demonstrated. | Content: confirm the taxonomy. |
| 12 | 45° photo slice treatment isn't on these pages yet. | Documented (§2.2); no component. | Build when photography enters a template. |
| 13 | Primary nav label: About's Figma frame says "News + Insights"; the Institute frame says "Institute"; the footer says "News & Insights". | All pages use "Institute" in the nav for consistency. | Content: pick one label and use it in nav, footer and page H1. |
| 14 | About section headings in Figma use 110% leading and −1% tracking instead of the H3 style. | Normalised to `.t-h3` (see §7.3). | Design: confirm, or add a "Title / Editorial" text style to Figma. |
| 15 | About copy: principle 1 grammar. | Resolved: Figma has new copy for all three principles (v0.20). | — |
| 16 | Team: 15 of 20 people are "Team Member NN / Role title", and all share one placeholder portrait. | Built as designed (no on-page "sample" note, per commit 6717b45). | Content: supply names, roles and portraits. |
| 17 | The same ant illustration repeats across all three principles. | Kept as designed. | Design: one Emergence illustration per principle? |
| 18 | **Pollen budget:** the three principle tags are Pollen, so three Pollen elements share one viewport, against §2.3 ("at most one"). | Built as designed. | Brand: relax the rule for index tags, or switch the tags to Cirrus (`.index-tag` default). |
| 19 | Team role labels are 10px in Figma, below the 12px caption minimum. | Set at 12px (`--type-scale-caption`). | Design: confirm. |
| 20 | The Team frame is 820px tall, but its columns run to about 1,360px. | Resolved: left column fixed (sticky, desktop), directory scrolls with the page; all 20 people shown. | — |
| 21 | Only Scott J. Friedman and Susan Webster Murphy have bios; the other 18 panels read "Bio to come." | Built as designed. | Content: supply bios (and portraits). |
| 22 | In Figma, 6 cards (bottom row of each column, plus Team Member 19) have no click interaction. | Every card opens a panel, so the directory behaves consistently. | Design: confirm. |
| 23 | Manifesto copy: the coda reads "Ever upward." while the headline is "Ever upwards"; "a collision of ideas … create a rising path" (verb agreement); "can meet cutting-edge technology". | Built exactly as written. | Content: confirm wording. |

---

## 13. Changelog

| Version | Date | Change |
|---|---|---|
| 0.21 | 2026-12-22 | Team directory: columns no longer step down; standard five-column grid with aligned, equal-height rows and one 40px gap both ways (replaces the 256px pitch from v0.20). |
| 0.20 | 2026-12-22 | About, matched to the updated Figma frame "About Page" (10847:5909): new titles and copy for the three founding principles; woven colour ant (`ant-emergence.png`) replaces the line-art ant, at 314px; bracket rules end with the text; team directory rows sit on an even 256px pitch on desktop; divider above the team module removed. Closes open decision 15. |
| 0.19 | 2026-12-21 | Team module: left column (eyebrow + title) stays fixed below the nav on desktop while the directory scrolls; closes open decision 20. |
| 0.18 | 2026-12-21 | Team person cards: smoother hover — no flash between cards (140ms grace), eased dimming, corner wipe along the 45° cut, + settles in; touch taps no longer dim. |
| 0.17 | 2026-12-21 | About: new manifesto copy; team section becomes the Figma "Team module" — interactive **person cards** (Default/Hover/Selected/Dimmed) that open a **team side panel** (modal dialog) with portrait and bio; "Meet the team" eyebrow. Open decisions 21–23. |
| 0.16 | 2026-12-21 | About principles: body text moves from 18px to the Body/Base style (16 / 130%), per the updated Figma frame. |
| 0.15 | 2026-12-21 | About intro: "Ever upwards" is now one centred line, per the updated Figma frame (the stair from v0.2/v0.6 is removed, with its CSS). |
| 0.14 | 2026-12-21 | About updated to the new Figma design. Principles became 3-up **brackets** (new component; Pollen index-tag variant `.index-tag--highlight`); "Our wider work" removed; the team explorer and emergence peaks replaced by a staggered five-column **person** directory (Figma "Team explore - default"). New type role `.t-subhead`. Removed components: activity, team explorer, emergence peaks (and their CSS/JS/assets). Intro unchanged. Open decisions 13–21 revised. |
| 0.13 | 2026-12-20 | Emergence peaks matched to the reference: each peak is a speckled 45° triangle running to the field's foot; selecting a member fills only their own triangle with their colour, the rest stays grey. |
| 0.12 | 2026-12-20 | Emergence peaks: the selected member's colour now fills the whole field (no per-member peaks or Magnetite mix), from their portrait outwards in 45° fronts; the field's outline is the peaks' 45° edges, reaching left and below the group but stopping short of the bio. |
| 0.11 | 2026-12-20 | Team explorer (desktop): title and portrait grid pinned while a long bio scrolls through; short bios pinned with them; all leave together. |
| 0.10 | 2026-12-20 | Team explorer: sticky behaviour removed; title, portraits and bio scroll as one block. Desktop bio column widened (540 / 420) and set in the small body size so the longest bio fits beside the portraits. |
| 0.9 | 2026-12-20 | Emergence peaks: dots on 45° diagonals so the group reads as nested 45° roofs; fill runs down the slopes. Notch back to the member's colour. Desktop: title and selected bio are sticky with the portraits and leave the screen together. |
| 0.8 | 2026-12-20 | Team explorer: selected portrait's corner notch fills with the member's colour; unselected portraits go greyscale. Emergence peaks: unselected peaks in the disabled grey; the selected member's dots fill in one by one from the portrait outward (first fill on scroll into view). |
| 0.7 | 2026-12-20 | New component: emergence peaks in the About team explorer. Each portrait is the apex of a 45° peak of dots in the member's colour, bleeding into its neighbours behind the group and following the selection; member colour square beside the bio name. Portraits sticky on desktop so they stay in view beside a long bio. Fix: the About intro was 96px wider than the page (content-box sizing added the gutters), which caused horizontal scroll and pushed the intro 48px off centre. |
| 0.6 | 2026-12-20 | About: "Ever upwards" stair built from two auto columns so "upwards" starts exactly where "Ever" ends. Team explorer: portrait group shifted left on desktop so the selected portrait clears the bio; bios always show in full ("Read full bio" removed); bio box keeps one height for every member. |
| 0.5 | 2026-12-20 | About intro fits the first screen: the line art scales with the viewport so the headline and full manifesto show on landing (§7.3). |
| 0.4 | 2026-12-20 | Lenis smooth scrolling on all pages (§4): script tag before `js/site.js`, Lenis rules in `css/base.css`, anchor handling with nav offset, off under reduced motion, `data-lenis-prevent` on the Publication sidebar. |
| 0.3 | 2026-12-20 | **Breaking:** aligned with the Red Antler Starter System. Dark mode moves from `data-color-mode="dark"` to `data-theme="dark"` (plus `data-theme="light"`). The default brand also answers to `data-brand="brand-1"`. Mobile breakpoint moves from < 640 to < 768, so 640–767px now gets the mobile layout. Token build (`scripts/build-tokens.py`) updated and `css/tokens.css` regenerated. Fix: `data-brand="brand-2"` didn't change `interactive/primary` because unchanged aliases such as `role/primary` weren't re-declared; the Brand 2 block now emits every variable. |
| 0.2 | 2026-12-20 | About page. New components: index tag, activity, team explorer. New layout: editorial split grid. About gutter aligned to Institute (48px). About type normalised to system styles. Open decisions 13–18. |
| 0.1 | 2026-12-20 | First draft. Token pipeline from Figma variables; foundations from Brand Guidelines (Dec 2026); components and templates for News and Publication; UX/a11y standards; governance; 12 open decisions. |

---

## Appendix A: File map

```
index.html            Site root: redirects to about.html (About is the default page for now)
preview.html          Preview hub + system at a glance (not linked from the site)
about.html            About page
news.html             News / Institute page
publication.html      Publication (white paper) template
DESIGN-SYSTEM.md             This document
css/tokens.css        GENERATED tokens — do not edit
css/base.css          Reset, fonts, type roles, layout primitives, a11y utilities
css/components.css    Components (one block per Figma component)
css/layouts.css       Page modules and templates
js/site.js            Shared behaviour (navigation)
js/news.js            News data, filters, paging
js/about.js           Team module: data, person cards, side panel
js/publication.js     Contents tracking, endnotes placement, donut chart
tokens/figma-variables.json   Figma variable export (input to the build)
scripts/build-tokens.py       Token build
assets/brand|icons|img|patterns   Exported from Figma
```
