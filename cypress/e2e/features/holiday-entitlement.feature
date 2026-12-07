Feature: Calculate your holiday entitlement
  As an employer or worker in the UK
  I want to calculate statutory holiday entitlement
  So that I know the minimum paid leave the law requires

  Background:
    Given I am on the "Calculate holiday entitlement" start page

  # ---------------------------------------------------------------------------
  # Happy path - the core calculation, driven from a data table.
  # Adding a new case is one row, not a new scenario. This is the scalability
  # lever in the suite.
  # ---------------------------------------------------------------------------
  @regression @core
  Scenario Outline: Statutory entitlement for an employee working regular days per week
    Given the employee works regular hours
    And the holiday entitlement is based on "days worked per week"
    And I am calculating holiday for "a full leave year"
    When I enter "<days>" days worked per week
    Then the result shows a statutory entitlement of "<expected>" days
    And the answer summary is displayed

    Examples:
      | days | expected |
      | 5    | 28       |
      | 4    | 22.4     |
      | 3    | 16.8     |
      | 2    | 11.2     |
      | 1    | 5.6      |
      | 3.5  | 19.6     |
      | 4.5  | 25.2     |

  # ---------------------------------------------------------------------------
  # The 28-day cap is a real statutory rule, not an edge case to skip.
  # ---------------------------------------------------------------------------
  @regression @business-rule
  Scenario Outline: Entitlement is capped at 28 days for more than five days a week
    Given the employee works regular hours
    And the holiday entitlement is based on "days worked per week"
    And I am calculating holiday for "a full leave year"
    When I enter "<days>" days worked per week
    Then the result shows a statutory entitlement of "28" days
    And the capped entitlement notice is displayed

    Examples:
      | days |
      | 5.5  |
      | 6    |
      | 7    |

  @regression @business-rule
  Scenario: The cap notice is not shown when the entitlement is below the cap
    Given the employee works regular hours
    And the holiday entitlement is based on "days worked per week"
    And I am calculating holiday for "a full leave year"
    When I enter "3" days worked per week
    Then the result shows a statutory entitlement of "16.8" days
    And the capped entitlement notice is not displayed


  # ---------------------------------------------------------------------------
  # Negative and validation behaviour - the "tester mindset" cases.
  # A form that accepts rubbish is a defect, even when the happy path works.
  # ---------------------------------------------------------------------------
  @regression @validation
  Scenario Outline: Invalid days per week is rejected with a clear error
    Given the employee works regular hours
    And the holiday entitlement is based on "days worked per week"
    And I am calculating holiday for "a full leave year"
    When I enter "<invalid>" days worked per week
    Then an error is displayed containing "There are only 7 days in a week"
    And I remain on the "Number of days worked per week?" step

    Examples:
      | invalid |
      | 8       |
      | 99      |
      | abc     |

  @regression @validation
  Scenario: A blank days field is rejected
    Given the employee works regular hours
    And the holiday entitlement is based on "days worked per week"
    And I am calculating holiday for "a full leave year"
    When I enter "" days worked per week
    Then an error is displayed
    And I remain on the "Number of days worked per week?" step

  @regression @validation
  Scenario: A question cannot be submitted without an answer
    Given the employee works regular hours
    When I continue without selecting an option
    Then an error is displayed containing "Please answer this question"

  # ---------------------------------------------------------------------------
  # Navigation and resilience
  # ---------------------------------------------------------------------------
  @regression @navigation
  Scenario: The start page leads into the calculator
    When I start the calculator
    Then I am on the first question

  @regression @navigation
  Scenario: A user can start again from the result page
    Given the employee works regular hours
    And the holiday entitlement is based on "days worked per week"
    And I am calculating holiday for "a full leave year"
    When I enter "5" days worked per week
    Then the result offers a "Start again" option

  @regression @accessibility
  Scenario: Each step presents a single clear heading
    Given the employee works regular hours
    Then the page has exactly one visible heading

  @regression @accessibility
  Scenario: Errors are announced in an accessible way
    Given the employee works regular hours
    When I continue without selecting an option
    Then the error is associated with the question
