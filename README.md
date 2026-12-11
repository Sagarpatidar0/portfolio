# Sagar Patidar · Portfolio

A single-page portfolio built as a bolted book: every section is a spread that slams in on two aluminum bolts, the name is set in 3D wood type, and the words are the buttons.

React 19, Vite, TypeScript, three.js through react-three-fiber, `motion`, Lenis.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Then open http://127.0.0.1:5173. For a production build:

```bash
npm run build
```

The output goes to `dist/` and can be hosted on any static host.

## Before you share it

Everything you are likely to change lives in two files.

**`src/data/profile.ts`**

- `contact.email`, `contact.github` and `contact.linkedin` are placeholders. Replace them. Leave `phone` empty to hide it.
- `pitch`, `about` and `services` are the words on the cover and the second spread.

**`src/data/projects.ts`**

- 41 projects, all anonymized: no client, employer or product names.
- `featured: true` gives a project its own large spread (eight are featured now).
- `tier: 'case'` lists it in the index; `tier: 'lab'` puts it under Proofs.
- `status` was set from each project's own docs. Correct any that are out of date.
- Some entries describe large team codebases. Remove any that are not yours to show.

## How it is put together

| Path | What it holds |
| --- | --- |
| `src/App.tsx` | The order of the spreads and smooth scrolling |
| `src/components/Spread.tsx` | One page of the book and its slam-in |
| `src/components/Binding.tsx` | The bolted edge with the section words |
| `src/components/Cover.tsx` | First viewport with the 3D name |
| `src/components/FeaturedSpread.tsx` | The five poster layouts used by featured projects |
| `src/components/IndexSpread.tsx` | Filterable list of every case study |
| `src/components/FitLine.tsx` | Scales one line of type to fill its column |
| `src/three/HeroType.tsx` | 3D wood-type letters |
| `src/three/Bolts.tsx` | The two aluminum bolts |
| `src/styles/base.css` | Colors, type, page and button behavior |
| `src/styles/spreads.css` | Layout of each spread |

The 3D letters are extruded from `src/three/anybody-black.typeface.json`. If you change the display font, regenerate it with `node scripts/build-typeface.mjs`.

The site respects the reduced-motion setting: pages lie flat, type does not slam, and smooth scrolling is off. Without WebGL the name falls back to flat type and the bolts to drawn ones.

`PRODUCT.md` records who the site is for and what it must not show. `DESIGN.md` records the visual system.
