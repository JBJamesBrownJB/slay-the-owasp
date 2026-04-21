## 1. Project initialization

- [x] 1.1 Run `npm init -y` at the repository root to create `package.json`.
- [x] 1.2 Set `"type": "module"` in `package.json` so the project uses native ESM.
- [x] 1.3 Add a `.gitignore` excluding `node_modules/`, `dist/`, and common editor/OS cruft (`.DS_Store`, `.vscode/`, etc.).
- [x] 1.4 Add `.nvmrc` pinning a current LTS Node version (e.g. `lts/iron` or the specific major) so contributors use a consistent toolchain.

## 2. Dependencies

- [x] 2.1 Install runtime dependency: `npm install pixi.js@^8` (confirm v8 is still current at install time; pin the exact minor in `package.json`). Installed 8.18.1.
- [x] 2.2 Install core dev dependencies: `npm install -D vite typescript eslint @eslint/js typescript-eslint prettier eslint-config-prettier`. (Originally `@biomejs/biome` — see design.md Decision 3 for swap rationale.)
- [x] 2.3 Install test dev dependencies: `npm install -D vitest @amiceli/vitest-cucumber` (verify the current version of `@amiceli/vitest-cucumber` at install time; pin the exact minor). Installed vitest 4.1.5, @amiceli/vitest-cucumber 6.3.0.
- [x] 2.4 Verify no unexpected peer-dependency warnings appear during install; resolve any before proceeding. Clean install, 0 vulnerabilities.

## 3. TypeScript configuration

- [x] 3.1 Create `tsconfig.json` at the repo root with `"strict": true`, `"target": "ES2022"`, `"module": "ESNext"`, `"moduleResolution": "bundler"`, `"lib": ["ES2022", "DOM"]`, `"noUncheckedIndexedAccess": true`, `"skipLibCheck": true`, `"include": ["src/**/*", "tests/**/*"]`.
- [x] 3.2 Decision: keep Vitest globals OFF; tests import `describe`, `it`, `expect` explicitly. Avoids polluting global namespace and keeps ESLint rules cleaner. Documented in this task.
- [x] 3.3 Confirm `tsc --noEmit` runs cleanly once `src/` and `tests/` trees have at least one `.ts` file (empty tree produces TS18003 "no inputs found"; verification deferred to after sections 6 and 7). Verified clean after `src/main.ts`, `src/config.ts`, `src/vite-env.d.ts` and the `tests/` files landed. Note: `src/vite-env.d.ts` (with `/// <reference types="vite/client" />`) was added to type Vite's CSS imports — this wasn't in the original task list and was added during implementation.

## 4. Vite configuration

- [x] 4.1 Create `vite.config.ts` exporting a minimal Vite config (default for now — no plugins required for the bootstrap).
- [x] 4.2 Create `index.html` at the repo root containing a `<div id="app"></div>` and a `<script type="module" src="/src/main.ts"></script>` tag. Set the page title to "OWASP LLM: The Card Game".
- [x] 4.3 CSS placed in `src/style.css` and imported from `main.ts` (cleaner separation than inline `<style>`). Resets body margin/padding, dark background, centers `#app`, `image-rendering: pixelated` on `#app canvas`.

## 5. ESLint + Prettier configuration

- [x] 5.1 Create `eslint.config.js` at the repo root using ESLint's flat config, composing `@eslint/js` recommended, `typescript-eslint` recommended, and `eslint-config-prettier` (to disable formatting rules that conflict with Prettier).
- [x] 5.2 Configure ESLint to target `src/**/*.ts`, `tests/**/*.ts`, and root `*.ts` config files; ignore `dist/`, `node_modules/`, `coverage/`, `*.feature`.
- [x] 5.3 Create `.prettierrc.json` with the project's formatting rules (single quotes, semicolons, trailing commas, 100-char line width, 2-space indent).
- [x] 5.4 Create `.prettierignore` excluding `node_modules/`, `dist/`, `coverage/`, `openspec/`, `docs/`, `*.feature`, `package-lock.json`.
- [x] 5.5 Confirm `npx eslint .` and `npx prettier --check .` both exit 0 on a clean tree. Required adding `.claude/` to `.prettierignore` (OpenSpec skill docs ship with non-Prettier formatting and aren't our code).

## 6. Test framework setup

- [x] 6.1 Create `vitest.config.ts` at the repo root. Configured include to `['tests/**/*.test.ts', 'tests/**/*.steps.ts']`. `@amiceli/vitest-cucumber` README says no config changes needed — the bridge works on import; include pattern just ensures step files are picked up.
- [x] 6.2 Create the test directory tree: `tests/features/`, `tests/steps/`, `tests/unit/` with `.gitkeep` files.
- [x] 6.3 Sample Gherkin feature at `tests/features/bootstrap-smoke.feature` — "A trivial addition passes" with Given/And/When/Then. Leading comment flags it as smoke test to replace.
- [x] 6.4 Matching step definition at `tests/steps/bootstrap-smoke.steps.ts` using `loadFeature` + `describeFeature` pattern from the library.
- [x] 6.5 Sample unit test at `tests/unit/bootstrap-smoke.test.ts` — `expect(1 + 1).toBe(2)` with explicit `describe`/`it`/`expect` imports (globals off per task 3.2).
- [x] 6.6 `npx vitest run` → 2 test files, 5 tests, all pass (1 unit + 4 individual Gherkin steps reported as separate Vitest tests, per library's design).

## 7. Source scaffolding

- [x] 7.1 Create empty directories `src/scenes/`, `src/state/`, `src/assets/` with `.gitkeep` in each.
- [x] 7.2 Create `src/main.ts` as the application entry point.
- [x] 7.3 Create `src/config.ts` exporting `LOGICAL_WIDTH = 480`, `LOGICAL_HEIGHT = 270`, `BACKGROUND_COLOR = '#1a1625'`.

## 8. PixiJS bootstrap rendering

- [x] 8.1 `src/main.ts` imports `Application`, `Text`, `TextStyle`, `TextureSource` from `pixi.js`, plus constants from `./config`.
- [x] 8.2 Global nearest-neighbor via `TextureSource.defaultOptions.scaleMode = 'nearest'` (the v8 API for defaulting new texture sources). Also set `autoDensity: false` and `resolution: 1` on the app init to prevent devicePixelRatio auto-scaling from re-introducing blur.
- [x] 8.3 `new Application()` + `await app.init({ width, height, background, roundPixels: true, antialias: false, resolution: 1, autoDensity: false })`.
- [x] 8.4 `container.appendChild(app.canvas)` after a null-check on `#app`.
- [x] 8.5 Bootstrap `Text` "OWASP LLM: The Card Game", anchor 0.5, positioned at logical centre.
- [x] 8.6 Added to `app.stage` via `addChild`.
- [x] 8.7 CSS-based scaling chosen (simpler than a JS resize handler): `#app canvas { image-rendering: pixelated; max-width: 100%; max-height: 100%; }` inside a flex-centred `#app` filling the viewport. Scales crisply at any window size.

## 9. npm scripts

- [x] 9.1 Added `"dev": "vite"`.
- [x] 9.2 Added `"build": "tsc --noEmit && vite build"`.
- [x] 9.3 Added `"preview": "vite preview"`.
- [x] 9.4 Added `"check": "eslint . && prettier --check ."` and `"format": "prettier --write ."`.
- [x] 9.5 Added `"test": "vitest run"`.
- [x] 9.6 Added `"test:watch": "vitest"`.

## 10. README

- [x] 10.1 `README.md` with description, prerequisites, install, scripts table covering all npm scripts.
- [x] 10.2 TDD/BDD workflow section covering `tests/features/`, `tests/steps/`, `tests/unit/` and the "failing scenario first" rhythm.
- [x] 10.3 "How work flows in this project" section pointing at `openspec/`.

## 11. End-to-end verification

- [x] 11.1 Run `npm run dev` and confirm the dev server URL opens in a browser showing the placeholder text on a dark background.
- [x] 11.2 Resize the browser window and confirm the canvas scales without blurring the pixel-art text.
- [x] 11.3 `npm run build` succeeds: tsc clean, Vite produces `dist/` with ~310 KB main bundle (~89 KB gzipped).
- [X] 11.4 Run `npm run preview` and confirm the built app serves correctly.
- [x] 11.5 `npm run check` exits 0: ESLint clean, Prettier reports "All matched files use Prettier code style!".
- [x] 11.6 `npm run test` runs 2 test files, 5 tests, all pass. Gherkin steps are each reported as individual Vitest tests (this is the library's design — `Given`/`And`/`When`/`Then` each wrap a `test()` call).
- [x] 11.7 Run `npm run test:watch`, modify the sample unit test to fail, save, and confirm Vitest re-runs and reports the failure without restart. Revert the change.
- [x] 11.8 Spot-check the browser devtools console for warnings/errors; resolve any before calling the change complete.
