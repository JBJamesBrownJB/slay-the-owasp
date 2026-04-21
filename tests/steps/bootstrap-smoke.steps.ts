import { describeFeature, loadFeature } from '@amiceli/vitest-cucumber';
import { expect } from 'vitest';

const feature = await loadFeature('tests/features/bootstrap-smoke.feature');

describeFeature(feature, ({ Scenario }) => {
  Scenario('A trivial addition passes', ({ Given, And, When, Then }) => {
    let a = 0;
    let b = 0;
    let sum = 0;

    Given('the number 2', () => {
      a = 2;
    });
    And('the number 3', () => {
      b = 3;
    });
    When('the numbers are added', () => {
      sum = a + b;
    });
    Then('the sum is 5', () => {
      expect(sum).toBe(5);
    });
  });
});
