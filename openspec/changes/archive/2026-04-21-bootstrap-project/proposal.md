## Why

The project exists as an empty directory with authoritative OWASP LLM Top 10 reference content but no executable code. Before any gameplay, card mechanics, or content work can meaningfully begin, the project needs a working end-to-end build pipeline so every future change has a running surface to attach to. This change establishes the minimum viable stack — nothing more — so later proposals can focus on domain work rather than tooling churn.

## What Changes

- Introduce a Vite + TypeScript project skeleton at the repository root (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`).
- Add PixiJS v8 as a runtime dependency and mount a `PIXI.Application` into a `#app` element at a fixed logical resolution with nearest-neighbor scaling (pixel-art rendering mode).
- Render a single placeholder text object ("OWASP LLM: The Card Game") to prove the rendering pipeline works end-to-end.
- Create a source tree with empty placeholder directories for future work: `src/scenes/`, `src/state/`, `src/assets/`.
- Adopt ESLint (flat config) + Prettier as the lint + format baseline. (Biome was the original choice — see design.md Decision 3 for the reason it was swapped during implementation.)
- Establish a BDD/TDD test stack: Vitest as the runner + `@amiceli/vitest-cucumber` for Gherkin `.feature` files and TypeScript step definitions, with a `tests/` tree (`tests/features/`, `tests/steps/`, `tests/unit/`) and a passing sample feature that proves the pipeline end-to-end.
- Expose `npm run dev`, `npm run build`, `npm run preview`, `npm run check`, `npm run test`, `npm run test:watch` scripts.
- Add a short `README.md` with install and run instructions.

## Capabilities

### New Capabilities
- `rendering`: the game renders a PixiJS `Application` into the browser DOM at a configurable logical resolution using nearest-neighbor scaling suitable for pixel art.
- `project-foundation`: the project builds with Vite + TypeScript, enforces a lint/format baseline via Biome, and exposes documented npm scripts for development and production builds.
- `testing`: the project runs unit and behaviour tests via Vitest, supports Gherkin `.feature` files with TypeScript step definitions via `@amiceli/vitest-cucumber`, and exposes watch-mode scripts for a tight TDD loop.

### Modified Capabilities
None — this is a greenfield bootstrap.

## Impact

- **Code**: Adds root-level project files and an empty `src/` tree. No prior code exists to modify.
- **Dependencies**: Introduces runtime dep `pixi.js` (v8.x). Introduces dev deps `vite`, `typescript`, `eslint`, `@eslint/js`, `typescript-eslint`, `prettier`, `eslint-config-prettier`, `vitest`, `@amiceli/vitest-cucumber`.
- **Tooling**: Node.js toolchain becomes a prerequisite for contributors. Build output lands in `dist/`. Test tree lives under `tests/`.
- **Out of scope**: No card mechanics, game state, scenes beyond the bootstrap canvas, particle system, audio, state management library, or asset pipeline. No browser-level E2E (Playwright) yet — deferred to a future change once there's real UI flow to test. Each is its own future change.
