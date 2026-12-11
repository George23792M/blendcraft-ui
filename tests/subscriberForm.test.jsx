/** Component and hook tests for subscriber field errors. */
// @vitest-environment jsdom
import { act, cleanup, render, renderHook, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useSubscriptionForm } from '../src/hooks/useSubscriptionForm';
import { StepSubscriberForm } from '../src/components/StepSubscriberForm';

vi.mock('../src/services/subscriptionApi', () => ({
  createSubscription: vi.fn(),
}));

afterEach(() => cleanup());

const formData = {
  first_name: '',
  last_name: '',
  middle_name: '',
  preferred_name: '',
  email: '',
  plan_name: 'Standard Smoothie Plan',
  start_date: '2026-12-11',
  end_date: '2026-12-11',
  preferences: {
    days: 7,
    calorie_target: { min: 100, max: 500 },
    allergies: [],
  },
};

describe('useSubscriptionForm field errors', () => {
  it('clears only the edited field after local validation', async () => {
    /** Arrange and trigger local validation, then edit only first_name. */
    const { result } = renderHook(() => useSubscriptionForm());

    await act(async () => {
      result.current.submitForm({ preventDefault: vi.fn() });
    });

    expect(result.current.fieldErrors).toEqual({
      first_name: 'Please enter your first name.',
      last_name: 'Please enter your last name.',
      email: 'Please enter your email address to register.',
    });

    act(() => {
      result.current.updateCustomerInput({
        target: { name: 'first_name', value: 'Jack' },
      });
    });

    expect(result.current.fieldErrors).toEqual({
      last_name: 'Please enter your last name.',
      email: 'Please enter your email address to register.',
    });
  });

  it('reset clears field errors and submit errors', async () => {
    const { result } = renderHook(() => useSubscriptionForm());

    await act(async () => {
      result.current.submitForm({ preventDefault: vi.fn() });
    });

    act(() => result.current.resetForm());

    expect(result.current.fieldErrors).toEqual({});
    expect(result.current.submitError).toBe('');
  });
});

describe('StepSubscriberForm field rendering', () => {
  it('renders name-only backend errors under names and not under email', () => {
    /** Arrange name field errors and render the subscriber step. */
    render(
      <StepSubscriberForm
        formData={formData}
        allergyOptions={[]}
        isSubmitting={false}
        submitError=""
        fieldErrors={{
          first_name: 'First name is required',
          last_name: 'Last name is required',
        }}
        onInputChange={vi.fn()}
        onEditPlan={vi.fn()}
        onBack={vi.fn()}
      />,
    );

    expect(screen.getByText('First name is required')).toBeTruthy();
    expect(screen.getByText('Last name is required')).toBeTruthy();
    expect(screen.queryByText('Validation failed')).toBeNull();
  });

  it('renders a backend email error under email only', () => {
    render(
      <StepSubscriberForm
        formData={{ ...formData, first_name: 'Jack', last_name: 'Smith', email: 'bad' }}
        allergyOptions={[]}
        isSubmitting={false}
        submitError=""
        fieldErrors={{ email: 'Enter a valid email' }}
        onInputChange={vi.fn()}
        onEditPlan={vi.fn()}
        onBack={vi.fn()}
      />,
    );

    expect(screen.getByText('Enter a valid email')).toBeTruthy();
    expect(screen.queryByText('First name is required')).toBeNull();
  });
});
