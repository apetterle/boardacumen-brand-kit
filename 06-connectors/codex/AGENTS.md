# AGENTS.md — BoardAcumen brand repository

You are working inside the **BoardAcumen** brand kit. Treat `brand.json` as the
single source of truth and never invent colors, fonts, or logo treatments.

## Where things are

- `brand.json` — canonical brand definition.
- `brand-kit.json` — universal, machine-readable manifest (parse this first).
- `02-identity/logo/` — selected logos. `mark.svg` for avatars/favicons,
  `primary.svg` / `horizontal.svg` for full lockups. Do **not** redraw them.
- `02-identity/logo/high-res/` — full-resolution PNG exports.
- `03-system/tokens.css`, `tokens.ts`, `tailwind.config.cjs` — design tokens.
- `03-system/components/` — HTML component contracts.
- `04-applications/` — channel templates (web, social, gamma, video, print, email).
- `06-connectors/` — packs for other services.

## Brand guardrails

- Colors: primary `#12397C`, secondary `#25B5C0`, accents `#4ED2E0`, `#0C244A`.
- Type: Cormorant Garamond (display), Source Sans 3 (body), IBM Plex Mono (mono) — all Google Fonts.
- Voice: composed, elevated, incisive. Use discernment, judgment, readiness, maturity; avoid hack, growth engine, move fast, AI-powered magic.
- Accessibility floor: WCAG 2.2 AA (see `02-identity/color/wcag-matrix.md`).

## Rebuild

After editing `brand.json`:

```bash
python3 tools/generate_service_connectors.py boardacumen
```
