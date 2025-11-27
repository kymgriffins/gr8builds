## GR8 Ecosystem Experience

This repo houses the GR8 ecosystem marketing/product hub: a responsive, animated SaaS surface that showcases construction, trading mentorship, and programmable payments modules. It runs on Next.js 14 with the App Router, framer-motion for orchestrated animations, and a shared design token + sample data layer.

### Project layout

- `app/` – top-level shell, preview selector, and API stubs (soon).
- `components/sections/` – marketing sections (hero, product hub, etc.).
- `components/ui/` – composable UI primitives (command palette, 3D cards, mini dashboards, button).
- `data/sample/` – JSON seed data for sections, smart contracts, and analytics demos.
- `lib/` – design tokens, motion helpers, analytics stub, shared types, utilities.
- `tests/unit/` – Jest + Testing Library suites with axe accessibility assertions.

### Scripts

```bash
npm install              # install dependencies
npm run dev              # start the full site
npm run lint             # lint via eslint
npm test                 # run unit + accessibility tests
npm run gr8:preview hero product-hub  # start dev server rendering select sections
```

`gr8:preview` sets `NEXT_PUBLIC_GR8_PREVIEW_SECTIONS` and launches `next dev`, so you can iterate on one or more sections in isolation (e.g., `hero,product-hub`).

### Data + analytics

- Hero + product hub consume JSON from `data/sample/*.json`. Update these files (or replace with API calls) to change copy, stats, or mini-dashboard states.
- `lib/types.ts` defines `AppModule`, `HeroPaletteOption`, `ProductHubCard`, `EscrowTemplate`, etc., so sections stay type-safe.
- `lib/analytics.ts` exposes a `track` helper that currently logs to the console; wire it to Segment, RudderStack, or your internal SDK when ready.

### Testing & QA

- Unit tests live in `tests/unit/*.test.tsx`. Each test renders the component with sample data, verifies interactions, and runs `jest-axe` for accessibility regressions.
- Axe will fail CI if heading hierarchy or focus management regresses; keep this as part of your authoring workflow (`npm test -- --watch`).

### Previewing sections

Use the preview CLI to focus on a subset of the experience:

```bash
npm run gr8:preview hero product-hub
```

The command sets `NEXT_PUBLIC_GR8_PREVIEW_SECTIONS="hero,product-hub"` so `app/page.tsx` renders only those slices alongside the shared chrome. Remove the env variable (or run `npm run dev`) to view the full site again.

### Next steps

- Wire backend APIs under `app/api/*` to feed real smart-contract templates, trading signals, and mentor cohorts.
- Continue migrating the remaining sections (Features, Use Cases, Security, Pricing, etc.) to the new UI primitives and sample data structure for full parity.
- Swap `lib/analytics.ts` with your real telemetry layer and route CTA events plus section views to your data warehouse.
