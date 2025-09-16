const LoginPage = require('../pages/LoginPage');
const Dashboard = require('../pages/DashboardPage');

describe('E2E - OrangeHRM login flow', () => {
  before(function () {
    cy.fixture('users').then((data) => {
      this.usersData = data;
    });
  });

  it('should login successfully and land on dashboard (Admin)', function () {
    LoginPage.visit();
    const { admin } = this.usersData;
    LoginPage.login(admin.username, admin.password);

    // verify navigation & dashboard presence
    cy.url().should('include', '/dashboard');
    Dashboard.assertDashboard();
  });

  it('should show error on invalid credentials', function () {
    LoginPage.visit();
    LoginPage.login('baduser', 'badpass');
    cy.get('.oxd-alert-content > .oxd-text').should('be.visible');
  });
});
