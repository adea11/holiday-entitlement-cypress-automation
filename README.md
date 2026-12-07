# Calculate your holiday entitlement, Cypress + Cucumber test suite

Automated UI tests for the GOV.UK service at https://www.gov.uk/calculate-your-holiday-entitlement

**20 scenarios, all passing on Chrome 158, in 26 seconds.**

---

## 1. What it covers

| Area | Asserted |
| --- | --- |
| Core calculation | Entitlement in days for 1, 2, 3, 3.5, 4, 4.5 and 5 days per week |
| Statutory cap | 5.5, 6 and 7 days per week return 28 days, with the cap explained |
| Validation | 8, 99 and non-numeric input rejected; blank field rejected |
| Defect | Sub-1-day inputs , see section 5 |

**This covers one journey of roughly twenty.** The service has five entitlement bases (days, hours, annualised, compressed, shifts) across four period types, plus irregular-hours branch. This suite tests days worked per week, full leave year , the simplest path.

---

## 2. Prerequisites

- Node.js 18 or later
- **Google Chrome** required;

Chrome is set as `defaultBrowser` in `cypress.config.js`. Cypress deprecated its bundled Electron browser in v16.0.0 and will remove it in a future update.

---

## 3. How to run

```bash
npm install
npm test
```

| Command | What it does |
| --- | --- |
| `npm test` | Headless, all scenarios, on Chrome |
| `npm run test:headed` | Visible browser |
| `npm run test:open` | Interactive runner |
| `npx cypress run --env tags="@core"` | Run one tag |

**Tags:** `@regression`, `@core`, `@validation`, `@cap`, `@navigation`, `@accessibility`, `@defect`, `@known-issue`

---

## 4. Structure

```
cypress/
  e2e/features/
    holiday-entitlement.feature        the tests, in plain English
    step_definitions/
      holidayEntitlement.steps.js      how sentences drive the browser
  support/
    constants.js                       every selector and expected string
    pages/BasePage.js                  shared step behaviour
    pages/ResultPage.js                the result screen
cypress.config.js                      config, retries, cucumber setup
```

Selectors and expected values live in `constants.js`, so a markup change is a one-line fix.

---

## 5. Defect found: half-day inputs below 1 day are rejected

**The service's own hint says:** *"If you work half-days enter .5 for a half, for example 3.5 for three and a half days."*

**`.5` is rejected.** So are `0.5` and `0.9`. Every value below 1 day per week is refused, with the error:

> *"There are only 7 days in a week. Please check and enter a correct value."*

**Two problems.** A user following the instruction cannot use the service at all , there is no input it will accept. And the message is wrong about the cause: 7 days is not the problem with `0.5`, the value is below the minimum. A user would think they mistyped, try again, and fail again.

**The boundary is exactly 1** established by testing inwards from 0.5. `3.5` works, so half-day handling is fine; it is the sub-1 boundary and the error text that are broken.



---

## 6. Design decisions

**Select by `value` attribute, never by position.** A positional selector would still pass if the service reordered its options while silently testing the wrong answer. 

**No fixed waits.** Cypress retries assertions, so there's no need for `cy.wait()`.


**The feature file is the specification.** A product owner can read what is covered without seeing the code.

**Retries set to 2 This absorbs flakiness against a live service.

---

## 7. Limitations

- **Tests the live service.** No test environment exists, so the suite depends on production being up.
- **Expected values come from the service, not the functional specification.** Deriving them from the Time Regulations requirement would make the suite find calculation errors rather than record current behaviour.
- **One journey of about twenty.** The other four entitlement bases and the part-year paths are untested.
- **Chrome only.** No other browsers, no mobile viewport.
- **Accessibility** Verified heading structure and error association only.
- **No visual regression.** functional test passes while the page looks wrong.

---

## 9. With more time, I would

1. **Source expected values from the Working Time Regulations**
2. **Check whether the defect noted section 5 is framework-level**
3. **Cover the other four bases and the part-year journeys**
4. **Move most assertions to the API layer** , faster and far less brittle than testing calculations through a browser
5. **Execute Real accessibility testing** with `cypress-axe`
6. **Test on other browsers and mobile viewports**
7. **Conduct visual regression testing**
8. **Setup reporting for non-testers using Cucumber HTML** , 
9. **Setup CI/CD A pipeline**
10. **Move test data out of the feature files** into a fixture file using by a scenario outline
