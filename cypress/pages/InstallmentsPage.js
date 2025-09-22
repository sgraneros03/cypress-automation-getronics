class InstallmentsPage {
  static selectThirdDevice() {
    cy.get('#maincontent [href="samsung-galaxy-a15-4g.html"] .category-view').click();
  }

  static openInstallmentsModal() {
    cy.get('#open-installments-modal').click();
  }

  static selectBank(bankId) {
    cy.get('[name="inputbank"]').click();
    cy.get(`#ui-id-2 [data-ga-index="${bankId}"]`).click();
  }

  static selectCard(cardName) {
    cy.get('#cardSelector').click();
    cy.get('[name="inputCard"]').click();
    cy.get(`#selectCardByBank [data-card="${cardName}"]`).click();
  }

  static getInstallmentOptions() {
    return cy.get('.cuotas-list > li');
  }
}

export default InstallmentsPage;