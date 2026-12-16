# Workshop app component setup

The workshop site keeps its Python static-page generator (`build.py`) and now has a small root-level React/TypeScript/Vite island for the interactive Our Work gallery. The production site is still static HTML; React is bundled only for the gallery widget so existing forms, CMS and routes remain unchanged.

## Structure

- Reusable shadcn-style components: `components/ui/` (the expected default path).
- TypeScript mount entry: `src/gallery-widget.tsx`.
- Widget/Tailwind entry stylesheet: `src/widget.css`; site-wide styles remain in `site/style.css`.
- Tailwind/PostCSS config: `tailwind.config.js`, `postcss.config.js`.
- shadcn CLI metadata and aliases: `components.json`; `@/components/ui` resolves to `components/ui`.
- Static bundle destination: `site/generated/`; Vercel publishes the assembled `dist/` directory.

## Local build

```sh
npm install
npm run build
npm test
```

`npm run build` type-checks TS/TSX, compiles the React/Three widget, regenerates the static pages, then assembles the Vercel output in `dist/`. Commit the generated `site/generated/` bundle with source changes; `dist/` is intentionally ignored.

To add shadcn components, use the configured `components.json` and alias paths, for example `npx shadcn@latest add button`. Keep reusable primitives under `components/ui/`; this shared path makes imports predictable and matches shadcn conventions. The gallery accepts images from the workshop CMS media list; it does not use the sample remote portraits from the source snippet or portray images as verified customer work.

The React island is progressive enhancement: if WebGL is unavailable, it falls back to a normal horizontally scrollable gallery; the gallery content remains a media library. Appointment/contact form submission and CMS data are not cached or queued offline.
