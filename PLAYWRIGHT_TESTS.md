# Playwright E2E Tests

This project uses Playwright for end-to-end testing.

## Prerequisites

- Node.js installed
- Dependencies installed: `npm install`
- Install Playwright browsers: `npx playwright install chromium`

## Running Tests

### All tests (without authentication)

```bash
npm run test:e2e
```

This runs all tests except those requiring authentication.

### Tests with authentication (MOCK_AUTH)

```bash
npm run test:e2e:auth
```

This runs all tests with `MOCK_AUTH=true`, enabling authenticated user scenarios.

### Interactive UI mode

```bash
npm run test:e2e:ui
```

Opens Playwright's interactive test runner.

### Run specific test files

```bash
npx playwright test e2e/authenticated-flow.spec.ts
npx playwright test e2e/auth-redirect.spec.ts
```

## Test Files

| File | Description |
|------|-------------|
| `authenticated-flow.spec.ts` | Tests for authenticated user flows (dashboard, incomes, expenses, goals) |
| `auth-redirect.spec.ts` | Tests for redirect behavior when not authenticated |
| `hero.spec.ts` | Tests for hero component |
| `mode-toggle.spec.ts` | Tests for theme toggle |
| `navbar.spec.ts` | Tests for navbar component |
| `navigation.spec.ts` | Tests for navigation between pages |

## Configuration

See `playwright.config.ts` for test configuration including:
- Base URL: `http://localhost:3000`
- Test directory: `./e2e`
- Browser: Chromium (Desktop Chrome)

## Notes

- The dev server is started automatically by Playwright
- Tests use MOCK_AUTH=true to simulate authenticated users when needed
- Traces are recorded on first retry for debugging
