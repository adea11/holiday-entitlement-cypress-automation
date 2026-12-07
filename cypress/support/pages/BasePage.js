const { SELECTORS, ANSWERS } = require('../constants');

/**
 * BasePage holds behaviour every page in the service shares.
 *
 * The GOV.UK Smart Answer pattern means almost every step is the same shape:
 * a heading, one or more radio options, and a Continue button. Modelling that
 * once here is what keeps the suite scalable - adding a new step to a test
 * needs no new page class at all.
 */
class BasePage {
  /**
   * Dismiss the cookie banner if present.
   *
   * GOV.UK shows this on first visit and it overlays the page, so a click can
   * land on the banner instead of the control. Handling it centrally means no
   * individual test has to think about it.
   */
  acceptCookiesIfPresent() {
    cy.get('body').then(($body) => {
      if ($body.find(SELECTORS.acceptCookiesButton).length) {
        cy.get(SELECTORS.acceptCookiesButton).first().click();
      }
    });
    return this;
  }

  visitStartPage() {
    cy.visit('/calculate-your-holiday-entitlement');
    this.acceptCookiesIfPresent();
    return this;
  }

  /**
   * Click Start now and follow the link into the first question.
   * Asserting the destination rather than assuming it means a broken start
   * button fails here with a clear message.
   */
  startNow() {
    cy.contains('a.govuk-button', 'Start now').click();
    cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y');
    return this;
  }

  /** Assert the current step is the one the test believes it is on. */
  shouldBeOnStep(headingText) {
    cy.get(SELECTORS.pageHeading).should('contain.text', headingText);
    return this;
  }

  /**
   * Select a radio option by its value attribute.
   *
   * 
   * it targets the value, not the position. If the service reorders its options,
   * a positional selector would silently select the
   * wrong answer and the test would still pass. This avoids that.
   */
  selectOption(value) {
    cy.get(SELECTORS.radioByValue(value))
      .should('exist')
      .and('not.be.disabled')
      .check({ force: true });
    return this;
  }

  /** Type a value into the numeric answer field. */
  enterNumericAnswer(value) {
    cy.get(SELECTORS.numericAnswerField).clear();
    if (value !== '') {
      cy.get(SELECTORS.numericAnswerField).type(value);
    }
    return this;
  }

  /** Submit the current step. */
  continue() {
    cy.get(SELECTORS.calculatorForm).find(SELECTORS.continueButton).click();
    return this;
  }

  /** Assert an inline GOV.UK error is displayed and contains the given text. */
  shouldSeeError(messageFragment) {
    cy.get(SELECTORS.errorMessage)
      .should('be.visible')
      .and('contain.text', messageFragment);
    return this;
  }

  /** Assert no error is displayed. */
  shouldSeeNoError() {
    cy.get('body').then(($body) => {
      expect($body.find(SELECTORS.errorMessage).length).to.eq(0);
    });
    return this;
  }
}

module.exports = BasePage;
module.exports.ANSWERS = ANSWERS;
