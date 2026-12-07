const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const BasePage = require('../../../support/pages/BasePage');
const ResultPage = require('../../../support/pages/ResultPage');
const { ANSWERS } = require('../../../support/constants');

const basePage = new BasePage();
const resultPage = new ResultPage();

/**
 * Maps the human-readable wording used in the feature files onto the stable
 * value attributes the service actually uses. Keeping this translation in one
 * place means the features stay readable and the selectors stay in constants.js.
 */
const ANSWER_LOOKUP = {
  'days worked per week': ANSWERS.basedOnDaysPerWeek,
  'hours worked per week': ANSWERS.basedOnHoursPerWeek,
  'annualised hours': ANSWERS.basedOnAnnualisedHours,
  'compressed hours': ANSWERS.basedOnCompressedHours,
  'shifts': ANSWERS.basedOnShifts,
  'a full leave year': ANSWERS.fullYear,
  'someone starting part way through a leave year': ANSWERS.startingPartWay,
  'someone leaving part way through a leave year': ANSWERS.leavingPartWay,
  'someone starting and leaving part way through a leave year': ANSWERS.startingAndLeaving,
};

// ---------------------------------------------------------------------------
// Given
// ---------------------------------------------------------------------------

Given('I am on the {string} start page', (serviceName) => {
  basePage.visitStartPage();
  // Assert the page heading rather than the document title. The title omits
  // the word "your" ("Calculate holiday entitlement - GOV.UK"), so asserting
  // the visible heading is both more accurate and more meaningful to a user.
  cy.get('h1').should('contain.text', serviceName);
});

Given('the employee works regular hours', () => {
  basePage.startNow().selectOption(ANSWERS.regularHours).continue();
});

Given('the employee works irregular hours or for part of the year', () => {
  basePage.startNow().selectOption(ANSWERS.irregularHours).continue();
});

Given('the holiday entitlement is based on {string}', (option) => {
  const value = ANSWER_LOOKUP[option.toLowerCase()];
  expect(value, `No answer mapping for "${option}"`).to.be.a('string');
  basePage.selectOption(value).continue();
});

Given('I am calculating holiday for {string}', (period) => {
  const value = ANSWER_LOOKUP[period.toLowerCase()];
  expect(value, `No answer mapping for "${period}"`).to.be.a('string');
  basePage.selectOption(value).continue();
});

// ---------------------------------------------------------------------------
// When
// ---------------------------------------------------------------------------

When('I enter {string} days worked per week', (value) => {
  basePage.enterNumericAnswer(value).continue();
});

When('I continue without selecting an option', () => {
  basePage.continue();
});

When('I start the calculator', () => {
  basePage.startNow();
});

// ---------------------------------------------------------------------------
// Then
// ---------------------------------------------------------------------------

Then('the result shows a statutory entitlement of {string} days', (days) => {
  resultPage.shouldBeDisplayed().shouldShowEntitlementOf(days);
});

Then('the answer summary is displayed', () => {
  resultPage.shouldShowAnswerSummaryContaining('Your answers');
});

Then('the capped entitlement notice is displayed', () => {
  resultPage.shouldShowCappedEntitlementNotice();
});

Then('the capped entitlement notice is not displayed', () => {
  resultPage.shouldNotShowCappedEntitlementNotice();
});

Then('an error is displayed', () => {
  cy.get('.govuk-error-message').should('be.visible');
});

Then('an error is displayed containing {string}', (fragment) => {
  basePage.shouldSeeError(fragment);
});

Then('I remain on the {string} step', (heading) => {
  basePage.shouldBeOnStep(heading);
});

Then('I am on the first question', () => {
  cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y');
  basePage.shouldBeOnStep('Does the employee work irregular hours');
});

Then('the result offers a {string} option', (label) => {
  cy.contains('a', label).should('be.visible');
});

Then('the page has exactly one visible heading', () => {
  cy.get('h1:visible').should('have.length', 1);
});

Then('the error is associated with the question', () => {
  cy.get('.govuk-error-message').should('be.visible');
  cy.get('fieldset[aria-describedby]').should('exist');
});
