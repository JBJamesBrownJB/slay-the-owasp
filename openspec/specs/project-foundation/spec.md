# project-foundation Specification

## Purpose
TBD - created by archiving change bootstrap-project. Update Purpose after archive.
## Requirements
### Requirement: Vite + TypeScript build pipeline
The project SHALL build with Vite as its dev server and production bundler, and SHALL use TypeScript as the source language for all files under `src/`. A `tsconfig.json` at the repository root MUST enable strict type checking.

#### Scenario: Dev server starts successfully
- **WHEN** a contributor runs `npm run dev` from a clean `npm install`
- **THEN** Vite MUST start a local dev server and print its URL to stdout within 5 seconds on a modern machine

#### Scenario: Production build succeeds
- **WHEN** a contributor runs `npm run build`
- **THEN** Vite MUST produce a `dist/` directory containing an `index.html` and bundled JavaScript with no TypeScript errors

#### Scenario: Strict TypeScript is enforced
- **WHEN** a `.ts` file under `src/` contains an implicit `any` or other strict-mode violation
- **THEN** `npm run build` MUST fail with a TypeScript diagnostic

### Requirement: Project directory structure
The repository SHALL contain a predictable source tree that future changes can extend without restructuring. The following directories MUST exist from this change forward: `src/`, `src/scenes/`, `src/state/`, `src/assets/`.

#### Scenario: Placeholder directories exist
- **WHEN** a contributor inspects the repository after this change is applied
- **THEN** the directories `src/scenes/`, `src/state/`, and `src/assets/` MUST exist (empty or with `.gitkeep` files are acceptable)

### Requirement: Lint and format baseline
The project SHALL enforce a lint-and-format baseline via ESLint (flat config) and Prettier. An `eslint.config.js` and a `.prettierrc.json` (or equivalent Prettier config) MUST exist at the repository root, and an `npm run check` script MUST run both ESLint against source/test files and Prettier in check mode.

#### Scenario: Lint check passes on clean code
- **WHEN** a contributor runs `npm run check` immediately after `npm install` on an unmodified tree
- **THEN** ESLint and Prettier MUST both exit with status code 0

#### Scenario: Lint catches violations
- **WHEN** a contributor introduces a file with a known ESLint rule violation (e.g. unused variable not prefixed with `_`)
- **THEN** `npm run check` MUST exit with non-zero status and print a diagnostic identifying the violation

#### Scenario: Prettier catches formatting drift
- **WHEN** a file under `src/` or `tests/` is saved with non-conforming formatting (e.g. double quotes where single quotes are configured)
- **THEN** `npm run check` MUST exit with non-zero status and identify the file

### Requirement: Documented npm scripts
The `package.json` SHALL expose the following npm scripts, each with the documented purpose: `dev` (start the Vite dev server), `build` (produce a production build in `dist/`), `preview` (serve the production build locally), `check` (run Biome lint + format check).

#### Scenario: All four scripts are declared
- **WHEN** a contributor inspects `package.json`
- **THEN** the `scripts` object MUST include entries for `dev`, `build`, `preview`, and `check`

### Requirement: README with run instructions
The repository SHALL contain a root-level `README.md` that documents, at minimum: the project's one-line purpose, Node.js version prerequisites, install instructions (`npm install`), and how to start the dev server (`npm run dev`).

#### Scenario: README exists and covers the basics
- **WHEN** a new contributor reads `README.md` for the first time
- **THEN** they MUST be able to clone, install, and run the dev server without consulting any other document

