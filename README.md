# BoardAcumen Design System

> Board intelligence with discernment.

BoardAcumen is a **board-level digital-competency and governance advisory brand**. It
sharpens how boards and advisors evaluate judgment, governance readiness, and strategic
discernment — and presents that intelligence with the composure those conversations
deserve. The brand archetype is the **Sage**: refined, poised, selective, intelligent.

This project is a **design system** an automated compiler reads to let design agents build
on-brand interfaces, decks, and assets. Link `styles.css` for tokens + fonts; mount React
primitives from `window.BoardAcumenDesignSystem_8e8e82`.

---

## Sources

This system was reconstructed from the brand owner's materials. If you have access, explore
them to build richer, more faithful work:

- **Brand kit (GitHub):** [`apetterle/boardacumen-brand-kit`](https://github.com/apetterle/boardacumen-brand-kit)
  — `brand.json` / `brand-kit.json` (full spec), `03-system/tokens.css`, `05-guidelines/brand-book.html`,
  `02-identity/logo/` (PNG logo set), `02-identity/iconography/` (duotone SVG icons),
  `01-strategy/` (positioning, voice, audience), `06-connectors/claude-design/master-tokens.css`.
- **Sibling portfolio brands** (shared blue-teal trust DNA, distinct identities):
  [`re-org-ai-brand-kit`](https://github.com/apetterle/re-org-ai-brand-kit),
  [`ai-trust-brand-kit`](https://github.com/apetterle/ai-trust-brand-kit),
  [`tgf-brand-kit`](https://github.com/apetterle/tgf-brand-kit) (parent holding brand).
- The attached `boardacumen/` local codebase was empty / disconnected at build time — nothing
  was sourced from it. Re-attach via the Import menu if it should contribute.

**Owner:** Project Factory · **Version:** 0.1.0

---

## Content fundamentals

How BoardAcumen writes. The voice is **composed, elevated, incisive** — a trusted advisor,
never a promoter.

- **Person & address.** Speak to the board as a peer ("the board", "an advisor", "you").
  First-person plural ("we", "our advisory desk") for the brand itself. Never breathless.
- **Casing.** Sentence case for headlines and UI. The brand name is always one word,
  camel-cased: **BoardAcumen**. Mono labels and kickers are UPPERCASE with wide tracking.
- **Tone in practice.** Let insight land with space around it. State the claim plainly, then
  stop — resist stacking qualifiers or marketing flourish.
- **Emoji:** none. The brand never uses emoji. Unicode is limited to typographic marks
  (em dash "—", middot "·", arrows from the icon set).
- **Numbers & evidence.** Cite sources tersely in mono ("MIT · 2023", "Rubric v2.1").
  Stats are framed as signals, not verdicts.

**Use these words:** discernment, judgment, readiness, maturity, insight, signal.
**Avoid:** hack, growth engine, move fast, AI-powered magic, startup slang, jargon stacks.

Canonical samples:
- **Headline** — "Board intelligence with discernment."
- **Microcopy** — "View the assessment"
- **Long form** — "BoardAcumen is built for governance contexts where judgment matters. Its
  system helps signal readiness, maturity, and strategic clarity with the composure those
  conversations deserve."

A recurring product principle in copy: the assessment is **directional, human-interpreted,
and version-pinned — never an automated verdict on a person.** Echo this disclaimer near any
score or signal.

---

## Visual foundations

**Palette — navy gravity, cyan as accent only.** A cool blue-teal lineage on high white
space. Deep navy `#12397C` carries weight (CTAs, headings, core surfaces); `#0C244A` and the
near-black field `#0B1B32` give depth (pressed states, dark sections). Cyan `#25B5C0` and
bright cyan `#4ED2E0` are **accents and highlights only — never a button or large fill**. A
cool neutral ramp (`--ba-neutral-0…7`, `#F8FBFD → #101A27`) does all the structural work.
Semantic colors (success/warning/error/info) are reserved for UI state, not decoration.

**Typography — high contrast, editorial.** A refined serif display (**Cormorant Garamond**,
500–600, italic for emphasis) against a quiet sans body (**Source Sans 3**). Labels, stats,
metadata, and kickers are set in **IBM Plex Mono** uppercase with wide tracking — the brand's
signature small-caps marker. Scale ratio 1.333 (perfect fourth). Display headlines run tight
(`line-height 1.08`, `-0.02em`); long-form body breathes (`1.55–1.72`).

**Backgrounds.** Predominantly the pale `--surface-page` (#F8FBFD) with generous white space
and **fine 1px rules** (`--border-subtle` / `--border-default`) doing the structuring. Dark
moments use the `--gradient-deep` (navy → field) — a restrained 145° gradient, not a loud
hero wash. No textures, no busy montages, no orange. Two background colors max per surface.

**Cards.** Generous **24px radius** (`--radius-card`), soft navy-tinted elevation
(`--shadow-md`: `0 8px 24px rgba(17,35,56,0.08)`), and a fine 1px rule. Variants: `raised`
(white + shadow), `flat`, `sunken` (neutral-1 inset), `inverse` (deep gradient, light text).
An optional left **`accentBar`** paints a 4px `--gradient-ribbon` (navy → cyan) — the one
place the ribbon gradient appears in UI.

**Borders & radii.** Buttons use a tight **10px** radius (`--radius-button`); inputs/selects
8px; pills/avatars/switches full. Borders are hairline and cool; strong borders only for
emphasis or focus.

**Elevation & shadow.** Four low, cool, ink-tinted steps (sm → xl). Refinement over drama —
shadows are felt, not seen. No hard drop shadows, no glow.

**Motion.** A single confident, **non-bouncy** easing curve `cubic-bezier(0.2,0.8,0.2,1)`
(`--ease`). Durations: fast 150ms (hover/focus), base 250ms (reveal), slow 450ms (section).
Principle: **dissolve and reveal over energetic sweeps** — let typography lead, then graphics
enter. Honors `prefers-reduced-motion`.

**Hover & press states.** Hover deepens (primary button → `--color-primary-hover`; secondary
→ border darkens; ghost → faint sunken fill; cards lift `-3px` with a deeper shadow). Press
nudges down 1px (`translateY(1px)`) — composed, never a big squash. Focus shows a 2px navy
outline / 3px soft ring.

**Imagery.** Editorial executive portraiture and abstract folded-light compositions in cool,
restrained tonality. Treatments: high white space, fine rules, selective cyan accents. Avoid
busy enterprise stock, heavy gradients, and cute illustration. (No photography ships in this
kit — substitute on-brand panels or request assets.)

**Layout.** Centered `--container-max` (1200px) with 40px gutters. Sticky 72px nav with a
translucent blurred background. Generous vertical rhythm between sections (72–96px).

---

## Iconography

- **System:** a small **duotone line set** on a 24px grid, **1.75–1.8 stroke**, 2px corner
  radius. Shipped as individual SVGs in `assets/icons/` (arrow, check, close, external-link,
  heart, menu, minus, plus, search, settings, star, user).
- **Color:** the source SVGs are stroked in primary navy `#12397C`. For recoloring (e.g. white
  on a dark button), inline the SVG and swap `stroke`/`fill`, or use `currentColor` versions.
- **Emoji:** never used as iconography. Unicode is limited to typographic marks (— · → ✓).
- **No hand-drawn SVG mascots or illustration.** Keep to the geometric line set; extend with a
  matching CDN set (e.g. Lucide / Feather at 1.75 stroke) only when a glyph is missing, and
  flag the substitution.

The **logo** is a layered ribbon mark (suggesting intelligence shaped through judgment) plus a
serif wordmark. Full PNG lockup set in `assets/logo/` — `horizontal` (default), `primary`,
`stacked`, `mark` (avatar/favicon), `mono-white` (on dark), `mono-black`, `inverse` (on
photography). **Never redraw, recolor, or distort the mark.** Minimum size 24px.

---

## Index — what's in this system

**Foundations / tokens** (linked via `styles.css`):
- `tokens/fonts.css` — Google Fonts import (Cormorant Garamond, Source Sans 3, IBM Plex Mono)
- `tokens/colors.css` — `--ba-*` brand ramp + semantic aliases (surfaces, text, borders, gradients)
- `tokens/typography.css` — families, 1.333 scale, weights, line-heights, tracking
- `tokens/spacing.css` — 4px space scale, radii, shadows, motion, z-index, layout, breakpoints
- `tokens/base.css` — element defaults + `.ba-eyebrow`

**Components** — `window.BoardAcumenDesignSystem_8e8e82`:
- `components/core/` — **Button, Badge, Card, Stat, Avatar, Kicker**
- `components/forms/` — **Input, Select, Checkbox, Switch**

**UI kits:**
- `ui_kits/website/` — marketing site recreation: `index.html` (interactive — Landing → The
  Signal → Advisory desk), `site-chrome.jsx` (Nav/Footer), `screens.jsx` (page screens)

**Design System tab cards:** `guidelines/` (Colors, Type, Spacing, Brand) + the per-directory
component cards under `components/`.

**Assets:** `assets/logo/` (PNG lockups), `assets/icons/` (duotone SVGs), `assets/color/palette.json`.

**Templates:**
- `templates/deck/` — **Presentation Deck** DC template: 7-slide BoardAcumen deck (Title, Section, Content, Stats, Two-Column, Quote, Closing), matching the Elevate/BDI slide visual design. Navy cover + closing, white content slides, Cormorant Garamond serif headlines, IBM Plex Mono kickers, teal rule accents, logo at every slide footer.

**Skill:** `SKILL.md` — invoke to design with this brand (Agent Skills compatible).
