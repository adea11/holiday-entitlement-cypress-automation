const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');

/**
 * Cypress configuration.
 *
 * Key decisions and why:
 * - baseUrl is set so specs never hardcode the domain. Moving between
 *   environments (local / staging / production) is then a config change,
 *   not a find-and-replace across every spec.
 * - defaultBrowser is set to Chrome because Cypress deprecated the
 *   Electron browser in and will remove it in a future major. Running on
 *   an installed browser also means results reflect a browser users actually
 *   run, rather than one that lags behind on rendering and file handling.
 * - retries on failure absorbs genuine third-party flakiness without
 *   hiding a real defect, because a consistently broken test still fails.
 * - video and screenshots are enabled so a CI failure can be diagnosed
 *   from the artefact rather than by re-running locally.
 */
module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.gov.uk',
    defaultBrowser: 'chrome',
    specPattern: 'cypress/e2e/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 900,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    video: true,
    screenshotOnRunFailure: true,
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );
      return config;
    },
  },
});
