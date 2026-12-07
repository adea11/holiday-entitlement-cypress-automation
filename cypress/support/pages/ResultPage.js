const BasePage = require('./BasePage');
const { SELECTORS, EXPECTED } = require('../constants');

/**
 * ResultPage models the outcome screen.
 *
 * Assertions live here rather than in step definitions so that the business
 * rule "the entitlement is X days" is expressed once and can be reused by
 * any scenario, now or later.
 */
class ResultPage extends BasePage {
  /** Assert the result screen is displayed. */
  shouldBeDisplayed() {
    cy.get(SELECTORS.pageHeading).should('contain.text', 'Calculate holiday entitlement');
    cy.contains('Information based on your answers').should('be.visible');
    return this;
  }

  /** Assert the statutory entitlement equals the expected number of days. */
  shouldShowEntitlementOf(days) {
    cy.contains(SELECTORS.resultParagraph, EXPECTED.statutoryEntitlementPrefix)
      .should('be.visible')
      .and('contain.text', `${days} days holiday`);
    return this;
  }

  /**
   * Assert the 28-day cap notice is shown.
   * This is a real business rule: more than five days a week is still capped at
   * 28 days, and the service tells the user so. Worth asserting, not just the number.
   */
  shouldShowCappedEntitlementNotice() {
    cy.contains(EXPECTED.cappedEntitlementNotice).should('be.visible');
    return this;
  }

  /** Assert the cap notice is NOT shown, for cases below the cap. */
  shouldNotShowCappedEntitlementNotice() {
    cy.get('body').then(($body) => {
      expect($body.text()).not.to.contain(EXPECTED.cappedEntitlementNotice);
    });
    return this;
  }

  /** Assert the "Your answers" summary lists a given question and answer. */
  shouldShowAnswerSummaryContaining(text) {
    cy.contains(SELECTORS.answersSummary, text).should('be.visible');
    return this;
  }

  /** Assert a Start again link is offered, so a user is not trapped. */
  shouldOfferStartAgain() {
    cy.contains('a', 'Start again')
      .should('be.visible')
      .and('have.attr', 'href', '/calculate-your-holiday-entitlement');
    return this;
  }
}

module.exports = ResultPage;
