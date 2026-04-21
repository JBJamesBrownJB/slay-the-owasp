# testing Specification

## Purpose
TBD - created by archiving change bootstrap-project. Update Purpose after archive.
## Requirements
### Requirement: Vitest as the test runner
The project SHALL use Vitest as its unit and behaviour test runner. A `vitest.config.ts` (or equivalent inline configuration inside `vite.config.ts`) MUST exist at the repository root and MUST be picked up automatically by the Vitest CLI.

#### Scenario: Vitest runs from a clean install
- **WHEN** a contributor runs `npm run test` after `npm install` on an unmodified tree
- **THEN** Vitest MUST execute, discover the sample test(s), and exit with status code 0

#### Scenario: TypeScript test files execute without separate compilation
- **WHEN** a test file written in TypeScript is placed under `tests/`
- **THEN** Vitest MUST execute it directly without requiring a preceding `tsc` step

### Requirement: Gherkin feature file support
The test suite SHALL support Gherkin `.feature` files with TypeScript step definitions via `@amiceli/vitest-cucumber` (or a functionally equivalent Vitest-Cucumber bridge). Each scenario inside a feature file MUST be reported as an individual test case in the Vitest output.

#### Scenario: A .feature file is executed
- **WHEN** `npm run test` is run with at least one `.feature` file present under `tests/features/` and its step definitions under `tests/steps/`
- **THEN** every `Scenario:` block in the feature file MUST appear as a discrete passing or failing test in the Vitest output

#### Scenario: Step definitions are type-checked
- **WHEN** a step definition file under `tests/steps/` contains a TypeScript error
- **THEN** `npm run build` MUST fail with a TypeScript diagnostic (test step definitions are part of the type-checked source tree)

### Requirement: Test directory structure
The repository SHALL contain a predictable `tests/` tree: `tests/features/` for `.feature` files, `tests/steps/` for step definition modules, and `tests/unit/` for pure Vitest unit tests that do not warrant a feature file.

#### Scenario: Test directories exist
- **WHEN** a contributor inspects the repository after this change is applied
- **THEN** the directories `tests/features/`, `tests/steps/`, and `tests/unit/` MUST exist (empty or with `.gitkeep` files are acceptable beyond the required sample)

### Requirement: npm test scripts
The `package.json` SHALL expose a `test` script that runs the full suite once and a `test:watch` script that runs Vitest in watch mode for TDD-loop development.

#### Scenario: Required scripts are declared
- **WHEN** a contributor inspects `package.json`
- **THEN** the `scripts` object MUST include entries for both `test` and `test:watch`

#### Scenario: Watch mode starts interactively
- **WHEN** a contributor runs `npm run test:watch`
- **THEN** Vitest MUST start in watch mode, run the initial suite, and remain running waiting for file changes

### Requirement: Sample Gherkin smoke test
The project SHALL include at least one sample `.feature` file and corresponding step definition that together exercise the Vitest-Cucumber pipeline end-to-end and pass on a clean install. The sample MUST be trivial (e.g. an arithmetic or string-equality scenario) — its purpose is pipeline validation, not game logic.

#### Scenario: Sample feature passes
- **WHEN** `npm run test` is run on a clean install
- **THEN** the sample feature's scenario(s) MUST all pass

#### Scenario: Sample is clearly marked as scaffolding
- **WHEN** a contributor opens the sample `.feature` file
- **THEN** a comment in the file MUST identify it as a bootstrap smoke test intended to be replaced by real behaviour features in future changes

