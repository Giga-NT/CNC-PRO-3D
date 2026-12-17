# CNC-PRO-3D testing

The test system is designed to grow with the application. Tests are grouped by layer and feature rather than tied to one HTML page.

## Current layers

- **Unit / contract tests (Vitest):** fast checks for the application entry point, automation API and required UI contracts.
- **Browser tests (Playwright):** open the real application, verify Three.js startup, canvas creation and core controls.
- **Feature tests (planned as modules are extracted):** geometry, transforms, assembly/grouping, import/export, CAM, CSG, undo/redo and project persistence.

## Run locally

Requirements: Node.js 22+.

```bash
npm install
npm run test:unit
npm run test:install
npm run test:e2e
```

Run everything:

```bash
npm test
```

## Adding tests

- Put fast deterministic tests in `tests/unit/<feature>/*.test.js`.
- Put real browser workflows in `tests/e2e/<feature>/*.spec.js`.
- Keep reusable fixtures and test models in `tests/fixtures/`.
- Prefer testing observable behavior and public module APIs; avoid tests that merely duplicate implementation details.
- When a feature is extracted from the legacy page into a module, add unit tests for its public functions before changing the application to use that module.

## Current coverage boundary

The current application is a large single-page HTML module. The first commit establishes test infrastructure and startup/API contracts; it does **not** claim that every one of the application's functions has already been functionally tested. The next phase is to inventory the functions and extract testable modules incrementally without changing their behavior.
