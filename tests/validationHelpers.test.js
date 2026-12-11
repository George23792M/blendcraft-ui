/** Regression tests for local subscriber field validation. */
// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { getSubscriberValidationErrors } from '../src/utils/validationHelpers';

describe('getSubscriberValidationErrors', () => {
  it('reports missing first_name and last_name without generic submit text', () => {
    /** Arrange whitespace-only names and a valid email, then validate. */
    const payload = { first_name: '  ', last_name: '', email: 'jack@example.com' };

    const errors = getSubscriberValidationErrors(payload);

    expect(errors).toEqual({
      first_name: 'Please enter your first name.',
      last_name: 'Please enter your last name.',
    });
  });

  it.each([
    ['', 'Please enter your email address to register.'],
    ['not-an-email', 'Please enter a valid email address.'],
  ])('reports empty or invalid email %j only on email', (email, message) => {
    /** Arrange valid names and one invalid email value. */
    const payload = { first_name: 'Jack', last_name: 'Smith', email };

    const errors = getSubscriberValidationErrors(payload);

    expect(errors).toEqual({ email: message });
  });
});
