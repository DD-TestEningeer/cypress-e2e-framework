class DashboardPage {
    getHeader() {
      return cy.get('h6');
    }
  
    assertDashboard() {
      this.getHeader().should('contain.text', 'Dashboard');
    }
  }
  
  module.exports = new DashboardPage();
  