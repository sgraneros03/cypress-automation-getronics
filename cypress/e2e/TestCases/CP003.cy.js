Cypress.on('uncaught:exception', (err, runnable) => {
  if (
    err.message.includes('ci360 is not defined') ||
    err.message.includes('compare-products')
  ) {
    return false;
  }
});

import HomePage from '../../pages/HomePage';
import InstallmentsPage from '../../pages/InstallmentsPage';

describe('Verify that the third device in the list does not offer 60 installments with Credicoop Visa', () => {
  it('Credicoop junto a visa no deben ofrecer la opcion de 60 cuotas para pagar', () => {
    HomePage.visit();

    InstallmentsPage.selectThirdDevice();

    InstallmentsPage.openInstallmentsModal();

    InstallmentsPage.selectBank('92');

    InstallmentsPage.selectCard('Visa');

    cy.get('.ui-dialog').should('not.contain.text', '60 cuotas');
  });
});