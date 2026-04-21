# Bootstrap smoke test — this file exists only to prove that the
# Vitest + @amiceli/vitest-cucumber pipeline is wired correctly.
# It SHOULD be deleted or replaced as soon as the first real
# behaviour feature lands (e.g. a card interaction). Do not treat
# it as a template for domain scenarios.

Feature: Bootstrap smoke test

  Scenario: A trivial addition passes
    Given the number 2
    And the number 3
    When the numbers are added
    Then the sum is 5
