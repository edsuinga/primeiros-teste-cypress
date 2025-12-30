import userData from '../fixtures/users/userData.json'


describe('teste_de_login', () => {

    const selectorlist = {
      usernameField: '[name=username]',
      passwordField: '[name=password]',
      loginButton:  '.oxd-button',
      sectionTitleTopBar: '.oxd-text--h6',
      wrongCredentialAlert: "[role='alert']",
      myInfo:"[href='/web/index.php/pim/viewMyDetails']",
      firstName: "[name='firstName']",
      middleName: ".orangehrm-middlename",
      lastName: ".orangehrm-lastname",
      employeeId: ".oxd-input",
      otherId: ".oxd-input",
      licenseNumber: ".oxd-input",
      licenseExpiry: ".oxd-input",
      buttonClose: ".--close",
      buttonSave: ".orangehrm-left-space",
      menssagenSucess: ".oxd-toast-container--bottom"

    }


  it.only ('login sucesso', () => {
    cy.visit('/auth/login')
   cy.get(selectorlist.usernameField) .type(userData.usersucess.username)
   cy.get(selectorlist.passwordField) .type(userData.usersucess.password)
   cy.get(selectorlist.loginButton) .click()
   cy.location('pathname').should('equal', '/web/index.php/dashboard/index')
   cy.get(selectorlist.sectionTitleTopBar) .contains('Dashboard')
   cy.get(selectorlist.myInfo) .click()
   cy.get(selectorlist.firstName).clear() .type(userData.usersucess.firstName)
   cy.get(selectorlist.middleName).clear() .type(userData.usersucess.middleName)
   cy.get(selectorlist.lastName).clear() .type(userData.usersucess.lastName)
   cy.get(selectorlist.employeeId).eq(4).clear().type(userData.usersucess.employeeId)
   cy.get(selectorlist.otherId).eq(5).clear().type(userData.usersucess.otherId)
   cy.get(selectorlist.licenseNumber).eq(6).clear().type(userData.usersucess.licenseNumber)
   cy.get(selectorlist.licenseExpiry).eq(8).clear().type(userData.usersucess.licenseExpiry)
   cy.get(selectorlist.buttonClose) .click()
   cy.get(selectorlist.buttonSave).eq(1) .click()
   cy.get('body').should('contain', 'Success')
   //cy.get(selectorlist.menssagenSucess) .contains('Successfully Updated')
    
})
 })

 it('login falho', () => {
   cy.visit('/auth/login')
   cy.get(selectorlist.usernameField) .type(userData.userfail.usaname)
   cy.get(selectorlist.passwordField) .type(userData.userfail.password)
   cy.get(selectorlist.loginButton) .click()
   cy.get(selectorlist.wrongCredentialAlert)
   
 })


