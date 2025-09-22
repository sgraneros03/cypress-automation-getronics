Cypress.on('uncaught:exception', (err, runnable) => {
  if (
    err.message.includes('ci360 is not defined') ||
    err.message.includes('compare-products')
  ) {
    return false;
  }
});

import HomePage from '../../pages/HomePage';
import AccessoriesPage from '../../pages/AccessoriesPage';

describe('CP004 - Agregar un accesorio al carrito', () => {
  it('Verify that a Samsung accessory can be filtered and added to the shopping cart', () => {
    HomePage.visit();

    AccessoriesPage.navigateToAccessories();

    AccessoriesPage.openFilters();
    AccessoriesPage.applyPriceFilter();

    AccessoriesPage.openFilters();
    AccessoriesPage.applyBrandFilter('49');

    AccessoriesPage.selectProduct('Samsung Galaxy Buds3');
    

    cy.get('#swatch_attribute_card').then($el => {
      if ($el.length) {
        cy.wrap($el).click();
      }
    });

    AccessoriesPage.addToCart();

    cy.get('.showcart .counter-number').should('contain.text', '1');
  });
});