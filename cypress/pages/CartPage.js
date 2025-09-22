class CartPage {
  openCart() {
    cy.get('.cart-icon').click();
  }

  validateInstallments(text) {
    cy.contains(text).should('exist');
  }
}

export default new CartPage();