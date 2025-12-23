import userData from '../fixtures/users/userData.json'


describe('teste_de_login', () => {

    const selectorlist = {
      usernameField: '[name=username]',
      passwordField: '[name=password]',
      loginButton:  '.oxd-button',
      sectionTitleTopBar: '.oxd-text--h6',
      wrongCredentialAlert: "[role='alert']"

    }


  it('login sucesso', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
   cy.get(selectorlist.usernameField) .type(userData.usersucess.username)
   cy.get(selectorlist.passwordField) .type(userData.usersucess.password)
   cy.get(selectorlist.loginButton) .click()
   cy.location('pathname').should('equal', '/web/index.php/dashboard/index')
   cy.get(selectorlist.sectionTitleTopBar) .contains('Dashboard')
 })

 it('login falho', () => {
   cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
   cy.get(selectorlist.usernameField) .type(userData.userfail.usaname)
   cy.get(selectorlist.passwordField) .type(userData.userfail.password)
   cy.get(selectorlist.loginButton) .click()
   cy.get(selectorlist.wrongCredentialAlert)
   
 })
})

