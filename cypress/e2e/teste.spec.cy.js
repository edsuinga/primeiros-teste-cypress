describe('teste_de_login', () => {

    const selectorlist_sucesso = {
      usernameField: '[placeholder=Username]',
      passwordField: '[placeholder=Password]',
      loginButton:  '[type=submit]',
      sectionTitleTopBar: '.oxd-topbar-header-breadcrumb',
    }

     const selectorlist_falho ={
       usernameField: '[autofocus]'
       passwordField: '[name=password]'
       loginButton: '.orangehrm-login-button'
       wrongCredentialAlert: '.oxd-alert-content-text'

     }

  it('login sucesso', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
   cy.get(selectorlist_sucesso.usernameField) .type("Admin")
   cy.get(selectorlist_sucesso.passwordField) .type("admin123")
   cy.get(selectorlist_sucesso.loginButton) .click()
   cy.location('pathname').should('equal', '/web/index.php/dashboard/index')
   cy.get(selectorlist_sucesso.sectionTitleTopBar) .contains('Dashboard')
 })
 it('login falho', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
   cy.get(selectorlist_falho.usernameField) .type("teste")
   cy.get(selectorlist_falho.passwordField) .type("teste")
   cy.get(selectorlist_falho.loginButton) .click()
   cy.get(selectorlist_falho.wrongCredentialAlert)
   
 })
})

