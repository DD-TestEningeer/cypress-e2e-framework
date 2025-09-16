// cypress/support/commands.js

Cypress.Commands.add('uiLogin', (username, password) => {
    cy.get('input[name="username"]').clear().type(username);
    cy.get('input[name="password"]').clear().type(password);
    cy.get('button[type="submit"]').click();
  });
  
  Cypress.Commands.add('captureOnFail', (fileName) => {
    cy.screenshot(fileName.replace(/[^a-z0-9\-]/gi, '_').toLowerCase());
  });
  