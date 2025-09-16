class LoginPage {
    visit() {
      cy.visit('/web/index.php/auth/login');
    }
  
    getUsername() {
      return cy.get('input[name="username"]');
    }
  
    getPassword() {
      return cy.get('input[name="password"]');
    }
  
    getLoginButton() {
      return cy.get('button[type="submit"]');
    }
  
    login(username, password) {
      this.getUsername().clear().type(username);
      this.getPassword().clear().type(password);
      this.getLoginButton().click();
    }
  }
  
  module.exports = new LoginPage();
  