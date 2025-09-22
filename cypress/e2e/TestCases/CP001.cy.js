Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

import HomePage from '../../pages/HomePage';
import ProductPage from '../../pages/ProductPage';

describe('Verify that Samsung Galaxy A15 can be paid in 3 interest-free installments', () => {
  it('Debe poder pagarse en 3 cuotas sin interes', () => {
    HomePage.visit();
    
    HomePage.clickSearchIcon();
    
    HomePage.searchProduct('samsung galaxy a15');
    
    cy.get('#layer-product-list').should('be.visible');
    
    ProductPage.selectProduct('Samsung Galaxy A15 4G');
    
    ProductPage.openInstallmentsModal();

    ProductPage.selectBank('American Express');
    ProductPage.selectCard('American Express');
    
    cy.get('span.blue').should('contain', '3 cuotas sin interés de');
  });
});