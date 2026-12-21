# E-commerce E2E Testing Portfolio

A small end-to-end testing portfolio project built with Playwright and TypeScript. It exercises realistic shopping flows on [Sauce Demo](https://www.saucedemo.com/) and demonstrates maintainable test design, useful failure artifacts, and continuous integration.

## What this project demonstrates

- Page Object Model with focused page classes
- Reusable test data kept separate from test specs
- User-facing locators and explicit behavioral assertions
- Smoke and regression tags for selective execution
- Chromium execution in GitHub Actions
- HTML reports, traces, screenshots, and videos retained on failures
- TypeScript type checking as a separate CI step

## Scenarios

| Area | Scenario | Suite |
| --- | --- | --- |
| Authentication | Valid credentials open the product inventory | Smoke |
| Authentication | Invalid credentials show an error and keep the user on login | Smoke |
| Cart | Adding a product updates the badge and cart contents | Smoke |
| Cart | Removing a product leaves the cart empty | Regression |
| Checkout | Valid customer details complete an order | Regression |
| Checkout | Missing customer details show validation feedback | Regression |

## Project structure

```text
pages/
  cart.page.ts
  checkout.page.ts
  inventory.page.ts
  login.page.ts
tests/
  data/test-data.ts
  auth.spec.ts
  cart.spec.ts
  checkout.spec.ts
.github/workflows/e2e.yml
playwright.config.ts
```

## Getting started

```bash
npm install
npx playwright install chromium
```

## Run the suite

```bash
npm test                  # All end-to-end tests
npm run test:smoke        # Smoke scenarios only
npm run test:regression   # Regression scenarios only
npm run test:headed       # Run with a visible browser
npm run typecheck         # Check TypeScript types
npm run report            # Open the latest HTML report
```

The public demo application may occasionally be unavailable or change its interface. Tests require network access to Sauce Demo.
