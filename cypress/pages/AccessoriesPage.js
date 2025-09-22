class AccessoriesPage {
  static navigateToAccessories() {
    cy.get('#maincontent [href="accesorios-para-celulares.html"]').click();
  }

  static openFilters() {
    cy.get('#filter_btn').click();
  }

  static applyPriceFilter() {
    cy.get('#narrow-by-list [href*="price=300000-600000"]').click();
  }

  static applyBrandFilter(brand) {
    cy.get(`#narrow-by-list [href*="manufacturer=${brand}"]`).click();
  }

  static selectProduct(productName) {
    cy.get(`#layer-product-list [alt="${productName}"]`).click();
  }

  static addToCart() {
    cy.get('#maincontent .btn-secondary').click();
  }

  static selectCardOption() {
    cy.get('#swatch_attribute_card').click();
  }
}

export default AccessoriesPage;