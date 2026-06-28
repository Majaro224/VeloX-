# VeloX

Frontend for a premium EV dealership. Dark theme, mint accent used specifically for spec readouts (0-60, range, price), built as a recurring visual motif across the hero, inventory grid, and configurator.

[live demo / screenshot here]

## Stack

- React + Vite
- Tailwind CSS v4 (CSS-based theme, no config file)
- Framer Motion
- React Router
- lucide-react

## Features

- **Landing page** — full-bleed hero with HUD-style spec overlay, inventory grid with hover states
- **Configurator** — flagship model with 3 exterior colors and 2 wheel options, live image crossfade and price calculation
- **Reserve test drive** — modal with name/email/date, success state

Inventory and configurator options are mock data in `src/data/` — swap in real product photography and pricing without touching component logic.

## Run it

```bash
npm install
npm run dev
```

```bash
npm run build    # production build to dist/
```

## Structure

```
src/
  components/   Navbar, Hero, CarCard, InventoryGrid, ConfiguratorControls, ReserveModal, SpecChip, Footer
  pages/        Landing, Configurator
  data/         inventory.js, configuratorOptions.js
  lib/          format.js
```

## Notes

- Theme tokens (colors, fonts) live in `src/index.css` under `@theme` — Tailwind v4 doesn't use `tailwind.config.js` for this.
- Car images are Unsplash placeholders. Same data shape either way, just swap URLs in `src/data/`.
