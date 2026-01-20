# Next.js Client Template

A reusable Next.js App Router starter with Tailwind design tokens, shared UI primitives, state management, validation helpers, and testing/Storybook tooling.

## Features

- Tailwind design system tokens (palette + typography scale).
- UI primitives: buttons, inputs, cards, badges, logo, header, and nav.
- Theme switcher (light/dark) with local storage.
- Zustand store example.
- Zod validation helper + example form.
- React Query example (default) and SWR optional example.
- Protected routes (middleware + client guard).
- Unit tests with Jest + React Testing Library.
- Storybook (light theme default).
- Prettier + ESLint presets.
- Template cleanup script.

## Getting started

Install dependencies and start the dev server:

- `pnpm install`
- `pnpm dev`

## Scripts

- `pnpm lint` / `pnpm lint:fix`
- `pnpm test` / `pnpm test:watch`
- `pnpm storybook`
- `pnpm build-storybook`
- `pnpm format` / `pnpm format:check`
- `pnpm template:clean` (removes demo pages/components)

## Template cleanup

Run `pnpm template:clean` to remove example routes, stories, and demo content while keeping the base structure.
