## Context

This is the first change in a greenfield project. Nothing runs yet — the repository contains only OWASP reference docs under `docs/owasp-llm-t10/`. The downstream roadmap is a deckbuilder-roguelike card game with pixel-art visuals, a roguelike map screen, combat scenes, and ~10 OWASP-themed boss encounters. Decisions made here set the cost basis for every future change, so the choice is less about "what's perfect" and more about "what minimises tooling friction for the next fifty proposals."

## Goals / Non-Goals

**Goals:**
- Prove the rendering pipeline end-to-end: `npm run dev` → browser → visible PixiJS canvas with nearest-neighbor scaled text.
- Keep the dependency surface minimal so future changes add what they need rather than ripping out what this change over-chose.
- Pick a stack whose native primitives fit a card game: hot module reload during iteration, TypeScript for card-data shapes, WebGL rendering with pixel-art defaults.
- Make lint/format a one-step `npm run check` with no per-rule debate.

**Non-Goals:**
- No gameplay, cards, scenes, state management, audio, or assets in this change.
- No CI/CD, deployment pipeline, or hosting setup yet.
- No browser-level E2E test layer (Playwright) yet — deferred until a later change introduces real user flows worth exercising end-to-end. Unit + BDD feature tests are in scope; E2E is not.
- No component library or UI framework — PixiJS's display list is the UI layer.

## Decisions

### Decision 1: PixiJS v8 over Phaser 3
**Choice:** PixiJS v8.x as the rendering engine.

**Rationale:** A deckbuilder's primary visual work is drawn sprites, tweened transforms, and particle juice on a fixed 2D canvas. Phaser bundles a scene manager, physics engine, tilemap loader, and input system whose weight isn't repaid by a card game. PixiJS is the renderer Phaser itself uses internally, without the game-loop scaffolding. The tradeoff is that scene orchestration, input routing, and state management become the project's responsibility — acceptable because card games have ~4 top-level screens (menu, map, combat, reward) and a hand-rolled scene switcher is ~50 lines.

**Alternatives considered:**
- **Phaser 3:** mature, opinionated, larger API surface; weight not justified for card-centric UI.
- **DOM + HTML/CSS + `canvas-confetti`:** simplest, but loses the WebGL particle ceiling needed for "juice" and forces a later migration if pixel-art shaders are wanted.
- **Three.js / Babylon.js:** 3D-first; overkill and a poor fit for 2D pixel art.

### Decision 2: Vite + TypeScript
**Choice:** Vite as the dev server and build tool; TypeScript throughout.

**Rationale:** Vite's native ESM dev server gives sub-second HMR, which matters for the tight iteration loops of card-tuning and visual-juice work. TypeScript is non-negotiable for a project whose domain is card definitions and threat taxonomy — structural types on card effects prevent an entire class of bugs. The combination is the current de facto default for small-to-medium web projects; no friction choosing it.

**Alternatives considered:** Webpack (slower dev loop, more config), esbuild alone (no HMR dev server), plain `<script>` tags (no tree-shaking, painful dependency mgmt).

### Decision 3: ESLint + Prettier (originally Biome, swapped during implementation)
**Choice:** ESLint with flat config (`eslint.config.js`) + Prettier as the lint and format baseline.

**Original choice:** Biome — one binary, one config, Rust-speed. That remained the preferred design until implementation revealed an environmental blocker on the target machine: Windows Application Control policy refused to execute the unsigned `biome.exe` native binary. All other tool binaries (`vite`, `vitest`, `tsc`) ran fine; the block was specific to Biome's CLI. Rather than request an allowlist exception (fragile across binary updates) or defer lint tooling entirely, we swapped to ESLint + Prettier, which run as pure JavaScript under Node and are not affected by the policy.

**Rationale for the replacement:** ESLint + Prettier is the incumbent stack — mature, ubiquitous, well-supported. Heavier dependency tree than Biome, but that cost buys immunity to native-binary execution policies and the largest community knowledge base in the ecosystem. Flat config (`eslint.config.js`, ESLint 9+) keeps configuration concise. The two tools are wired together via `eslint-config-prettier`, which disables ESLint's formatting rules so Prettier owns formatting unambiguously.

**Alternatives considered at the swap:** keeping Biome and requesting an admin allowlist entry (rejected: fragile across version bumps, corporate-policy scenarios may prohibit); dprint (likely the same native-binary class of issue); dropping lint entirely (rejected: slippery, undermines the "solid foundation" thesis).

**Original alternatives (for historical completeness):** ESLint + Prettier (heavier, proven — now chosen), `deno fmt` (not usable outside Deno), no linter (unacceptable even for a solo project).

### Decision 4: Vitest + `@amiceli/vitest-cucumber` for TDD/BDD
**Choice:** Vitest as the test runner, with `@amiceli/vitest-cucumber` adding support for Gherkin `.feature` files parsed through Vitest's own runner. Step definitions are written in TypeScript under `tests/steps/`.

**Rationale:** The project's teaching thesis is that *scenarios* are the primary unit of learning — "given an LLM system in state X, when attack Y arrives, then defense Z prevents outcome W." Gherkin's Given/When/Then maps 1:1 onto that structure, which means our test suite doubles as executable documentation of every card interaction and OWASP scenario. The `.feature` files become a second teaching artifact alongside the codex. Vitest is chosen as the underlying runner because it integrates natively with Vite (zero extra config, shares the same transform pipeline), runs TypeScript without transpile setup, and has the fastest watch loop in the ecosystem — which is exactly what a TDD inner loop needs. `@amiceli/vitest-cucumber` is currently the most actively maintained Vitest-Cucumber bridge; it's small, TypeScript-first, and doesn't fork the Vitest runner.

**Alternatives considered:**
- **Vitest alone with BDD-style `describe`/`it` naming:** lighter, but loses the pedagogical doubling of `.feature` files as content artifacts. Would also mean no first-class support for the Given/When/Then decomposition that maps to real incident analysis.
- **Jest + Cucumber.js:** incumbent but slower, needs extra ESM/Vite config, and Jest's watch loop is noticeably heavier than Vitest's.
- **Cucumber.js alone (outside any test runner):** viable but requires a separate runner process and double-bookkeeping with any unit tests that don't warrant a feature file.
- **Playwright in this change:** deferred. Playwright is the right tool for real browser E2E, but the bootstrap has no user flow worth exercising end-to-end yet. Adding it now pays browser-install and separate-config cost for one trivial smoke test. Will land as a dedicated future change once there's actual UI flow.

### Decision 5: Logical resolution with nearest-neighbor scaling
**Choice:** Render at a fixed logical resolution (e.g. 480×270 or 640×360 — finalized during implementation) and upscale to the viewport with nearest-neighbor.

**Rationale:** Pixel art demands integer-multiple scaling to stay crisp. PixiJS v8 supports this via `autoDensity: false`, `roundPixels: true`, and setting base-texture scale modes to `'nearest'`. Fixing a logical resolution also decouples card layout from device pixel density.

**Alternatives considered:** Fullscreen / responsive rendering (blurs pixel art), rendering at device resolution (kills the retro aesthetic).

## Risks / Trade-offs

- **Rolling our own scene system** → Mitigated by keeping the bootstrap scene trivial here; a scene abstraction is a future change once we have >1 scene.
- **PixiJS v8 is a newer major with fewer StackOverflow answers than v7** → Mitigated by the `pixijs-2d` Claude skill already installed in this environment and by the official v8 docs being authoritative.
- **Heavier devDependency tree from ESLint + Prettier vs Biome** → Accepted cost in exchange for portability and immunity to native-binary execution policies. If the toolchain policy landscape changes and Biome becomes viable, a future change can revisit.
- **`@amiceli/vitest-cucumber` is a smaller-community package than Jest+Cucumber.js** → Mitigated by the bridge being thin (it defers all heavy lifting to Vitest and the Gherkin parser), so if it ever stalls we can either pin a version or switch bridges without rewriting feature files — Gherkin syntax is portable by design.
- **Gherkin overhead on a solo project** → Real cost: a trivial unit test now takes a `.feature` file + step definitions instead of one `it()` block. Mitigated by reserving `.feature` files for *behaviour* (card interactions, scenario resolution, boss encounters) and keeping `tests/unit/` available for pure utility tests that don't warrant ceremony.

## Open Questions

- Final logical resolution: 480×270 (16:9, very retro) vs 640×360 (16:9, slightly more room) vs 320×180 (very tight). Defer to implementation — any is correctable later, default to **480×270** unless something pushes back.
- Package manager: npm (simplest, default) vs pnpm (faster, stricter). Defer — **npm** unless the contributor explicitly prefers otherwise.
- `@amiceli/vitest-cucumber` exact version: verify the current release at install time and pin. If the package has diverged significantly since this design was written, reassess against `vitest-cucumber-plugin` as a fallback before committing.
