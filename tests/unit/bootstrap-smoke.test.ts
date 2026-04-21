import { describe, expect, it } from 'vitest';

describe('bootstrap smoke (unit)', () => {
  it('verifies the Vitest unit-test pipeline is wired', () => {
    expect(1 + 1).toBe(2);
  });
});
