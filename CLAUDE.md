# BoardAcumen — Claude / AI agent handoff

Use this repository as the source of truth for **BoardAcumen** brand and design work.

## Read first
1. `brand-kit.json` — universal manifest (fastest, fully machine-readable).
2. `brand.json` — canonical definition with strategy, governance, and voice.

## Entry points
- Logos: `02-identity/logo/` — `mark.svg` for avatars/favicons,
  `primary.svg` / `horizontal.svg` for full lockups. High-res PNGs in
  `02-identity/logo/high-res/`. **Never redraw the logos.**
- Tokens: `03-system/tokens.css`, `tokens.ts`, `tailwind.config.cjs`.
- Components: `03-system/components/`.
- Brand book: `05-guidelines/brand-book.html`.
- Service packs: `06-connectors/`.

## Guardrails
- Colors: primary `#12397C`, secondary `#25B5C0`. Stay inside the palette.
- Type: Cormorant Garamond (display), Source Sans 3 (body), IBM Plex Mono (mono) — Google Fonts.
- Voice: composed, elevated, incisive. Use discernment, judgment, readiness, maturity; avoid hack, growth engine, move fast, AI-powered magic.
- Accessibility: WCAG 2.2 AA floor (`02-identity/color/wcag-matrix.md`).

## Regeneration rule
After editing `brand.json`, run `python3 tools/generate_service_connectors.py boardacumen`
and verify the selected logos still match `_canonical-logos/boardacumen/`.
