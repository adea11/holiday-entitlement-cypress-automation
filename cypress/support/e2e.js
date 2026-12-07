/**
 * Global support file - runs before every spec.
 *
 * Deliberately minimal. Everything test-specific lives in page objects or
 * constants, because a support file that accumulates logic becomes a place
 * where behaviour hides.
 *
 * Note: the step definitions are registered by the Cucumber preprocessor
 * itself via the stepDefinitions glob in package.json. There is no need to
 * import a steps entrypoint here, and in preprocessor v20 the subpath used to
 * do so no longer exists.
 */

// Fail a test on any uncaught exception from the application under test only if
// it is genuinely the application's fault. GOV.UK loads third-party analytics
// and cookie scripts that occasionally throw, and those must not fail the suite.
Cypress.on('uncaught:exception', (err) => {
  const ignorable = [
    'ResizeObserver loop',
    'Script error.',
    'ga is not defined',
    'gtag is not defined',
  ];
  if (ignorable.some((fragment) => err.message.includes(fragment))) {
    return false;
  }
  return true;
});

// A small custom command to prove the calculator form is present before we
// interact with it. Without this, a slow page produces a confusing selector
// timeout rather than a clear message.
Cypress.Commands.add('getCalculatorForm', () => {
  return cy
    .get('form[action*="calculate-your-holiday-entitlement"]')
    .should('exist')
    .and('be.visible');
});

// Keep the console clean and make CI logs readable.
beforeEach(() => {
  cy.viewport(1280, 900);
});
