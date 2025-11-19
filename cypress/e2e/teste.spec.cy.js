describe('teste_de_login', () => {
  it('login sucesso', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
   cy.get('[placeholder=Username]') .type("Admin")
   cy.get('[placeholder=Password]') .type("admin123")
   cy.get('[type=submit]') .click()
   cy.location('pathname').should('equal', '/web/index.php/dashboard/index')
   cy.get('.oxd-topbar-header-breadcrumb') .contains('Dashboard')
 })
 it('login falho', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
   cy.get('[autofocus]') .type("teste")
   cy.get('[name=password]') .type("teste")
   cy.get('.orangehrm-login-button') .click()
   cy.get('.oxd-alert-content-text')
   
 })
})

