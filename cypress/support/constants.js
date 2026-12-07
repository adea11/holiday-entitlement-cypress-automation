/**
 * Central place for every selector and user-facing string the suite depends on.
 *
 * Why this exists:
 * - A selector change becomes a one-line edit here rather than a search through
 *   step definitions. Which is a maintainability win in a UI test
 *   suite.
 * - Selectors are (role, id, data-module, class) rather than
 *   DOM paths, so a layout change does not break them.
 * - Expected strings are here too, so the feature files stay readable and the
 *   assertions stay in one auditable place.
 */
const SELECTORS = {
  // The calculator is a Smart Answer. Its form is identifiable by its action,
  // which makes it stable.
  calculatorForm: 'form[action*="calculate-your-holiday-entitlement"]',

  // Every Smart Answer step submits through the same Continue button.
  continueButton: 'button[type="submit"]',

  // Radio options are rendered as response-0, response-1, ... with a stable
  // value attribute. It targets by value.
  radioByValue: (value) => `input[type="radio"][value="${value}"]`,

  // The numeric answer field on the days-per-week step.
  numericAnswerField: 'input#response',

  // GOV.UK error summary and inline error text.
  errorMessage: '.govuk-error-message',

  // The page heading, used to prove we are on the step we think we are on.
  pageHeading: 'h1',

  // The "Your answers" summary shown on question steps.
  answersSummary: '.smart_answer',

  // Result page elements.
  resultParagraph: '.govuk-govspeak p, main p',
  startAgainLink: 'a[href="/calculate-your-holiday-entitlement"]',

  // Cookie banner - must be dismissed or it can intercept clicks.
  acceptCookiesButton: '[data-accept-cookies]',
  hideCookieBannerButton: '.gem-c-cookie-banner__hide-button',
};

/**
 * Expected values, verified by running the real service.
 * Keeping them here means a change in HMRC's calculation rules shows up as
 * one failing data row with a clear name, not a mystery failure in a step.
 */
const EXPECTED = {
  statutoryEntitlementPrefix: 'The statutory holiday entitlement is',
  cappedEntitlementNotice: 'maximum statutory holiday entitlement is 28 days',
  outOfRangeError: 'There are only 7 days in a week',
  requiredFieldError: 'Please answer this question',
};

/**
 * The stable value attributes for each answer, as used by the service itself.
 * Naming them stops step definitions being littered with magic strings.
 */
const ANSWERS = {
  irregularHours: 'irregular-hours-and-part-year',
  regularHours: 'regular',

  basedOnDaysPerWeek: 'days-worked-per-week',
  basedOnHoursPerWeek: 'hours-worked-per-week',
  basedOnAnnualisedHours: 'annualised-hours',
  basedOnCompressedHours: 'compressed-hours',
  basedOnShifts: 'shift-worker',

  fullYear: 'full-year',
  startingPartWay: 'starting',
  leavingPartWay: 'leaving',
  startingAndLeaving: 'starting-and-leaving',
};

const URLS = {
  start: '/calculate-your-holiday-entitlement',
  firstQuestion: '/calculate-your-holiday-entitlement/y',
};

module.exports = { SELECTORS, EXPECTED, ANSWERS, URLS };
