# OWASP LLM: The Card Game

A deckbuilder roguelike that teaches the [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) through play. Enemies deploy real attack scenarios; you build a defensive deck of mitigations and learn infosec by recognising threats in context.

> Status: foundation only. No gameplay yet — this repository is being built one OpenSpec change at a time. See `openspec/changes/` and `openspec/specs/` for the current and planned behaviour.

## Prerequisites

- **Node.js 22 LTS or newer** (see `.nvmrc`). If you use `nvm` or `nvm-windows`, `nvm use` picks the right version.

## Getting started

```sh
npm install
npm run dev
```

The Vite dev server opens `http://localhost:5173/` (or the next free port). You should see a centred placeholder text "OWASP LLM: The Card Game" rendered on a dark canvas with crisp pixel-art scaling.

## Scripts

| Script              | What it does                                                        |
| ------------------- | ------------------------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server with HMR.                                 |
| `npm run build`     | Type-check (`tsc --noEmit`) then produce a production build in `dist/`. |
| `npm run preview`   | Serve the production build locally.                                 |
| `npm run check`     | Lint with ESLint and check formatting with Prettier.                |
| `npm run format`    | Rewrite files to conform to Prettier.                               |
| `npm run test`      | Run the Vitest suite once (unit + Gherkin features).                |
| `npm run test:watch`| Run Vitest in watch mode for the TDD inner loop.                    |

## TDD / BDD workflow

The test suite has two halves, both driven by [Vitest](https://vitest.dev/):

- **`tests/features/`** — Gherkin `.feature` files describing behaviour in Given/When/Then form. Each scenario is a small, human-readable story. These double as executable documentation.
- **`tests/steps/`** — TypeScript step definitions that bind feature steps to real assertions via [`@amiceli/vitest-cucumber`](https://vitest-cucumber.miceli.click/).
- **`tests/unit/`** — Plain `*.test.ts` files for pure utility code that doesn't warrant a feature file.

The rhythm is: **new behaviour lands as a failing `.feature` scenario first**, then step definitions are written, then the implementation makes them pass.

A bootstrap smoke test (`tests/features/bootstrap-smoke.feature` and its sibling files) exists only to prove the pipeline works — delete or replace it as soon as the first real behaviour feature lands.

## Project layout

```
src/
  main.ts          Application entry, PixiJS bootstrap
  config.ts        Single-source-of-truth constants (resolution, colours)
  style.css        Global layout + pixel-art scaling
  scenes/          (empty — future: menu / map / combat / reward scenes)
  state/           (empty — future: game state machine)
  assets/          (empty — future: sprites, fonts, audio)
tests/
  features/        Gherkin .feature files
  steps/           TypeScript step definitions
  unit/            Plain Vitest unit tests
openspec/
  specs/           Current system behaviour (source of truth)
  changes/         Proposals in flight + archive of shipped changes
docs/owasp-llm-t10/  OWASP LLM Top 10 reference content (source material for scenarios)
```

## How work flows in this project

Behaviour is specified in `openspec/` before it is written. Every change starts as a proposal, progresses through design, specs and tasks, is implemented against those artifacts, then archived once shipped. Inspect `openspec/changes/` for anything in flight.
