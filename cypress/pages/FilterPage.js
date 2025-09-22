class FilterPage {
  static openMemoryFilter() {
    cy.get('#filters-items').should('be.visible'); 
    cy.contains('div.filter-title', 'Memoria interna')
      .should('be.visible')
      .click({ force: true });
  }

  static selectMemory(memoryOption) {
    cy.contains('span', memoryOption).click({ force: true });
  }

  static openPriceFilter() {
    cy.get('#filters-items').should('be.visible');
    cy.contains('div.filter-title', 'Precio')
      .should('be.visible')
      .click({ force: true });
  }

  static selectPriceRange(priceOption) {
    cy.get(`a[data-ga-index="${priceOption}"]`).click({ force: true });
  }
  
  static getFilteredResultsCount() {
    return cy.get('#maincontent .total-products p');
  }
}

export default FilterPage;