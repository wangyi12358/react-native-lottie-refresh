# Repository Guidelines

## Project Structure & Module Organization

The root package is the library. Source files live in `src/`, with the public entry point at `src/index.tsx` and supporting modules such as `src/lottie-refresh-layout.tsx` and `src/cn.ts`. Unit tests currently live beside the source under `src/__tests__/`.

Build output is generated into `lib/` by `react-native-builder-bob`; treat `lib/` as generated code. The Expo example app is in `example/`, with app code in `example/src/app.tsx` and demo assets in `example/assets/` such as `refresh.json`.

## Build, Test, and Development Commands

Use Bun in the repo root; `packageManager` is pinned to `bun@1.3.5`.

- `bun install`: install workspace dependencies.
- `bun run typecheck`: run TypeScript checks for the library.
- `bun run lint`: lint all `js/ts/tsx` files with ESLint and Prettier rules.
- `bun run test`: run Jest tests.
- `bun run clean`: remove generated `lib/`.
- `bun run example`: start the Expo example app.
- `bun --cwd example run ios|android|web`: run the example app on a target platform.
- `bun run prepare`: rebuild the library with Bob before publishing.

## Coding Style & Naming Conventions

Follow `.editorconfig` and Prettier defaults: 2-space indentation, LF line endings, UTF-8, trailing whitespace trimmed. Prefer TypeScript for source changes. Use `camelCase` for variables/functions, `PascalCase` for React components, and kebab-free file names that match the existing pattern, for example `lottie-refresh-layout.tsx`.

ESLint is configured in `eslint.config.mjs` with `@react-native` rules plus `prettier/prettier` as an error. Run lint before opening a PR.

## Testing Guidelines

Jest uses `@react-native/jest-preset`. Add tests under `src/__tests__/` with names ending in `.test.ts` or `.test.tsx`. Cover public behavior and regressions in `src/index.tsx` exports or layout interactions. Run `bun run test` locally before pushing.

## Commit & Pull Request Guidelines

Commits follow Conventional Commits and are checked by `commitlint`; use subjects like `feat: add pull threshold prop` or `fix: prevent refresh loop`. Keep PRs focused, describe the behavior change, link the issue when relevant, and include screenshots or short recordings for example-app UI changes. Ensure `lint`, `typecheck`, `test`, and the relevant example flow all pass before requesting review.
