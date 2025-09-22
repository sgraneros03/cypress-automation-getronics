class ProductPage {
  static selectProduct(productName) {
    cy.get(`img[alt="${productName}"]`).click();
  }

  static openInstallmentsModal() {
    cy.get('#open-installments-modal').click();
  }

  static selectBank(bankName) {
    cy.get('[name="inputbank"]').click();
    cy.contains(bankName).click();
  }

  static selectCard(cardName) {
    cy.get('[name="inputCard"]').click();
    
    cy.wait(500);
    
    cy.get(`li[data-card="${cardName}"]`).click();
  }

  static selectSecondInstallment() {
    cy.get('#body-installments-table tr:nth-child(2) .blue').should('be.visible').click();
  }
}

export default ProductPage;