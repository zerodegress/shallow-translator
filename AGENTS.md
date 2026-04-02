# Repository Guidelines

## Project Structure & Module Organization
This repository is a Vite + React + TypeScript frontend with Cloudflare Workers deployment config.

- `src/`: application code (`App.tsx`, `SettingsPage.tsx`, `translator.ts`, `main.tsx`).
- `src/assets/`: bundled static assets used by components.
- `public/`: public static files served as-is (icons, favicon).
- `dist/`: production build output (generated; do not edit).
- `wrangler.toml`: Cloudflare deployment/runtime settings.

Keep feature UI in `src/*.tsx` and shared logic in focused modules like `src/translator.ts`.

## Build, Test, and Development Commands
Use `pnpm` (lockfile is `pnpm-lock.yaml`).

- `pnpm dev`: starts local Vite dev server with HMR.
- `pnpm build`: runs TypeScript build checks, then creates production bundle in `dist/`.
- `pnpm preview`: serves the built app locally for production-like verification.
- `pnpm lint`: runs ESLint on the repository.

Run `pnpm lint && pnpm build` before opening a PR.

## Coding Style & Naming Conventions
TypeScript is strict (`tsconfig.app.json`), so avoid `any` and unused declarations.

- Components/files: `PascalCase` for React components (e.g., `SettingsPage.tsx`).
- Utility modules/functions: `camelCase` (e.g., `translator.ts` exports).
- CSS: 2-space indentation (`.editorconfig` currently defines CSS indentation).
- Prefer ESM imports/exports and keep modules small and single-purpose.

Linting is configured in `eslint.config.js` with TypeScript, React Hooks, and React Refresh rules. Fix lint warnings before merge.

## Testing Guidelines
There is currently no dedicated test framework configured (no `test` script in `package.json`).

Until tests are added:
- Treat `pnpm lint` and `pnpm build` as required quality gates.
- Manually verify core flows in `pnpm dev` and `pnpm preview` (translate flow, settings changes, asset loading).
- When adding tests, place them under `src/` and use `*.test.ts` / `*.test.tsx` naming.

## Commit & Pull Request Guidelines
Git history is not available in this workspace snapshot, so follow a conventional format:

- Commit messages: `type(scope): short summary` (example: `feat(translator): handle empty input`).
- Keep commits focused; separate refactors from behavior changes.
- PRs should include: what changed, why, validation steps (`pnpm lint`, `pnpm build`), and screenshots/GIFs for UI updates.
- Link related issues and highlight any config/deployment changes (`wrangler.toml`, Vite config, env usage).
