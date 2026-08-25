# Buslo ng Pagasa Handicrafts

A SvelteKit 2 / Svelte 5 landing page for a Filipino handicrafts brand, built around an earth-tone
palette inspired by the *buslo* — a traditional woven fruit-picking basket.

## Setup

```bash
npm install
npm run dev
```

## Add your own media

- **Hero video:** drop a clip at `static/hero-weaving.mp4` (and an optional still frame at
  `static/hero-poster.jpg`). The hero in `src/lib/components/Hero.svelte` already points to both.
- **Product photos:** the four cards currently use placeholder images. Swap the `image` field for
  each entry in `src/lib/stores/products.js` with your real photos, and update `url` to the actual
  external shop/marketplace link for that product.

## Structure

- `src/lib/stores/products.js` — the array (as a Svelte store) driving the 4-item product grid.
- `src/lib/components/Hero.svelte` — full-bleed video hero with the title and description copy.
- `src/lib/components/ProductGrid.svelte` — "Mga Bagong Likha" grid; clicking a card opens the
  product's external URL in a new tab.
- `src/app.css` — earth-tone design tokens (`--bg-paper`, `--basket-deep`, `--clay`, `--olive`, ...).
