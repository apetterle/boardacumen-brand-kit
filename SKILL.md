---
name: boardacumen-design
description: Use this skill to generate well-branded interfaces and assets for BoardAcumen, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

BoardAcumen is a board-level digital-competency and governance advisory brand — voice is
composed, elevated, incisive (a trusted advisor, never a promoter). Navy gravity, cyan as an
accent only, editorial serif/sans/mono type, high white space, fine rules. Any score or
signal carries the disclaimer that it is directional and human-interpreted — never an
automated verdict on a person.

Key files:
- `readme.md` — full brand guide: content fundamentals, visual foundations, iconography, index.
- `styles.css` → `tokens/*.css` — design tokens and fonts. Link `styles.css` to inherit everything.
- `components/core/`, `components/forms/` — React primitives (Button, Badge, Card, Stat, Avatar,
  Kicker, Input, Select, Checkbox, Switch). Each has a `.prompt.md` with usage.
- `ui_kits/website/` — a full interactive marketing-site recreation to lift patterns from.
- `assets/logo/` (PNG lockups), `assets/icons/` (duotone SVGs).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and
create static HTML files for the user to view. If working on production code, copy assets and
read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or
design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_
production code, depending on the need.
