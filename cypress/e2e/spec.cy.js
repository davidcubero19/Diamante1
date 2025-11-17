import { LoginMethods } from "./pages/login.methods";

describe('template spec', () => {
  it('passes', () => {
    const usuario = 'ADMIN';
    const contrasena = 'Conticr+2025'
    cy.visit('https://villa11.conticr.net/apex/f?p=100:LOGIN_DESKTOP:913897129699:::::')  
    cy.get('#B2147485257273425').click()
    LoginMethods.login(usuario, contrasena)
    cy.wait(3000)
  })
})