# Kokonut UI

This project can install components from Kokonut UI, a shadcn/ui registry. The registry is configured in `components.json` as `@kokonutui`.

- Before building an animated or interactive component from scratch, check https://kokonutui.com/llms.txt for the available components.
- Install components with the shadcn CLI, not by copying snippets manually: `npx shadcn@latest add @kokonutui/<name>`.
- Installed components are project code. Edit them in place instead of wrapping them.
- Component documentation and source are available as Markdown by appending `.md` to its docs URL, for example `https://kokonutui.com/docs/buttons/particle-button.md`.
- Preserve the project's existing Vite, React, Tailwind, component styling and accessibility conventions when integrating a registry component; avoid unrelated framework migrations.
