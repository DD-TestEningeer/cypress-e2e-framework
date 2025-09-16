// cypress/support/e2e.js
import './commands';

beforeEach(() => {
  // global setup per test if needed
});

Cypress.on('uncaught:exception', (err, runnable) => {
  // Prevent app uncaught exceptions from failing tests if they are unrelated
  // return false to ignore; use cautiously
  return false;
});
