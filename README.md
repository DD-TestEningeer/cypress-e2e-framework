---

# Cypress E2E Automation Framework

## Overview

This is a **Cypress-based End-to-End (E2E) automation framework** for testing the [OrangeHRM demo site](https://opensource-demo.orangehrmlive.com/web/index.php/auth/login).

**Key features:**

* Multi-page E2E workflows (UI-only, no API integration)
* Hybrid **Page Object Model (POM) + Custom Commands**
* **Fixtures** for reusable static test data and credentials
* **Mochawesome reports** (HTML + JSON)
* **Sequential test execution** (Chrome and Edge supported)
* **Multi-environment configuration** (Dev, QA, Staging, Prod)
* **GitHub Actions CI/CD integration**

---

## Folder Structure

```
cypress/
  fixtures/             # Test data & credentials in JSON files
    users.json
    testData.json
  e2e/
    pages/              # Page Object Model classes
      LoginPage.js
      DashboardPage.js
    tests/              # Test specifications
      login.spec.js
  support/
    commands.js         # Custom Cypress commands
    e2e.js              # Support file (global hooks)
  reports/              # Mochawesome test reports (JSON + HTML)
  screenshots/          # Screenshots on failure
  videos/               # Cypress videos (optional)
cypress.config.js       # Cypress config (multi-environment)
package.json            # Node dependencies & scripts
.github/
  workflows/
    cypress.yml         # GitHub Actions workflow
README.md               # Project documentation
```

---

## Prerequisites

* Node.js (LTS) and npm installed
* Git installed and GitHub account
* Chrome installed locally (Edge optional)
* Terminal / PowerShell / Bash

---

## Installation

1. Clone repository:

```bash
git clone <repo-url>
cd cypress-e2e-framework
```

2. Install dependencies:

```bash
npm ci
```

---

## Environment Configuration

The framework supports multiple environments: `dev`, `qa`, `staging`, `prod`.
Set the environment variable `CYPRESS_ENV` to choose environment:

```bash
cross-env CYPRESS_ENV=qa npx cypress run --browser chrome
```

**Base URLs** can be configured in `cypress.config.js`:

```js
dev: 'https://opensource-demo.orangehrmlive.com',
qa: 'https://opensource-demo.orangehrmlive.com',
staging: 'https://staging.example.com',
prod: 'https://www.example.com'
```

---

## Running Tests

### Interactive Mode

```bash
npm run test:local
```

### Headless Chrome

```bash
npm run test:chrome
```

### Headless Edge

```bash
npm run test:edge
```

---

## Test Data / Fixtures

`cypress/fixtures/users.json` contains credentials:

```json
{
  "admin": {
    "username": "Admin",
    "password": "admin123"
  },
  "readonly": {
    "username": "readonly",
    "password": "readonly"
  }
}
```

Other fixture files (e.g., `testData.json`) can be added for forms or inputs.

---

## Page Object Model (POM)

* `LoginPage.js` – login page actions
* `DashboardPage.js` – dashboard/homepage actions

Example usage in a test:

```js
const LoginPage = require('../pages/LoginPage');
const Dashboard = require('../pages/DashboardPage');

LoginPage.visit();
LoginPage.login('Admin', 'admin123');
Dashboard.assertDashboard();
```

---

## Custom Commands

Defined in `cypress/support/commands.js`:

```js
Cypress.Commands.add('uiLogin', (username, password) => {
  cy.get('input[name="username"]').clear().type(username);
  cy.get('input[name="password"]').clear().type(password);
  cy.get('button[type="submit"]').click();
});
```

Use in tests:

```js
cy.uiLogin('Admin', 'admin123');
```

---

## Reporting (Mochawesome)

1. Run tests (produces JSON reports in `cypress/reports`):

```bash
npm run test:ci:chrome
```

2. Merge JSON reports:

```bash
npm run report:merge
```

3. Generate HTML report:

```bash
npm run report:generate
```

Open HTML report at: `cypress/reports/html/report.html`

---

## GitHub Actions CI/CD

* Workflow file: `.github/workflows/cypress.yml`
* Runs sequential tests on push or pull requests
* Uploads **Mochawesome HTML report**, screenshots, and videos as artifacts

---

## Best Practices / Notes

* Use **function()** in tests when accessing `this` for fixture data
* Use stable selectors; avoid brittle `nth-child` paths
* Use `cy.session()` to cache login for large suites (optional)
* Keep `cypress/fixtures` for static data; sensitive credentials should eventually use CI secrets
* Use ESLint + Prettier for consistent code formatting
* Retries in CI: `retries: { runMode: 1, openMode: 0 }` in `cypress.config.js`

---

## Troubleshooting

* Selector not found → Open Cypress UI and use Selector Playground
* JSON report not generating → Ensure reporter options are correct in `cypress.config.js`
* CI failure → Verify Chrome installation and Node version in workflow

---

## Contribution / Maintenance

1. Add new Page Object classes in `cypress/e2e/pages/`
2. Add new test specs in `cypress/e2e/tests/`
3. Add fixtures to `cypress/fixtures/`
4. Update custom commands in `cypress/support/commands.js`
5. Run `npm run report:merge` and `npm run report:generate` after tests

---

This README gives **all instructions for setup, running locally, CI integration, and maintenance** for advanced automation engineers.

---

