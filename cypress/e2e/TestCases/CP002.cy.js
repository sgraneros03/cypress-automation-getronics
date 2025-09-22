Cypress.on('uncaught:exception', (err, runnable) => {
  if (
    err.message.includes('ci360 is not defined') ||
    err.message.includes('compare-products')
  ) {
    return false;
  }
});

import HomePage from '../../pages/HomePage';
import FilterPage from '../../pages/FilterPage';

describe('Filter devices by 128GB memory and price range between 300K and 600K', () => {
  it('Debe filtrar por 128gb y entre 300mil a 600mil pesos', () => {
    HomePage.visit();

    cy.get('strong.block-subtitle.filter-subtitle').contains('Filtrar').click({ force: true });
    
    FilterPage.openMemoryFilter();
    FilterPage.selectMemory('128GB');

    cy.get('strong.block-subtitle.filter-subtitle').contains('Filtrar').click({ force: true });

    FilterPage.openPriceFilter();
    FilterPage.selectPriceRange('323'); 

    cy.get('#maincontent .total-products p').should('have.text', 'Mostrando 2 equipos');
  });
});
