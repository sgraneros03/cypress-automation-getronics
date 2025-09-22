class HomePage {
  static visit() {
    cy.visit('https://tiendaonline.movistar.com.ar');
  }

  static clickSearchIcon() {
    cy.get('div#search_action > button').click({ force: true });
  }

  static searchProduct(productName) {
    cy.get('#search').should('be.visible').type(`${productName}{enter}`);
  }
}

export default HomePage;