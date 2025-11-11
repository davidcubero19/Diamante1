import '@mmisty/cypress-allure-adapter/support'
import './commands'

// Ignorar errores específicos del navegador que no afectan las pruebas
Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('getInstalledRelatedApps')) {
    return false; // evita que Cypress falle la prueba
  }
});
