// cypress/support/e2e.js
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignorar errores de jQuery o scripts de la página
  if (err.message.includes('jQuery.easing')) {
    return false; // evita que falle el test
  }
  return true;
});