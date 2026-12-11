/** Regression tests for subscription API validation envelopes. */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createSubscription } from '../src/services/subscriptionApi';

function mockResponse(status, data) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: vi.fn().mockResolvedValue(data),
  }));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('createSubscription validation errors', () => {
  it('maps custom 400 dotted locations to name and email fields', async () => {
    /** Arrange a custom FastAPI 400 envelope with three field entries. */
    mockResponse(400, {
      message: 'Validation failed',
      errors: [
        { location: 'body.first_name', message: 'First name is required', type: 'value_error' },
        { location: 'body.last_name', message: 'Last name is required', type: 'value_error' },
        { location: 'body.email', message: 'Enter a valid email', type: 'value_error' },
      ],
    });

    await expect(createSubscription({ first_name: '', last_name: '', email: 'bad' }))
      .rejects.toMatchObject({
        status: 400,
        message: 'Validation failed',
        fieldErrors: {
          first_name: 'First name is required',
          last_name: 'Last name is required',
          email: 'Enter a valid email',
        },
      });
  });

  it('maps custom 400 array locations to fields', async () => {
    mockResponse(400, {
      message: 'Validation failed',
      errors: [
        { location: ['body', 'first_name'], message: 'First name is required' },
      ],
    });

    await expect(createSubscription({ first_name: '' })).rejects.toMatchObject({
      fieldErrors: { first_name: 'First name is required' },
    });
  });

  it('maps standard FastAPI 422 detail arrays', async () => {
    mockResponse(422, {
      detail: [
        { loc: ['body', 'last_name'], msg: 'Field required', type: 'missing' },
        { loc: ['body', 'email'], msg: 'value is not a valid email address', type: 'value_error' },
      ],
    });

    await expect(createSubscription({ last_name: '', email: 'bad' })).rejects.toMatchObject({
      status: 422,
      fieldErrors: {
        last_name: 'Field required',
        email: 'value is not a valid email address',
      },
    });
  });

  it('uses a safe generic fallback for unrelated validation', async () => {
    mockResponse(400, {
      message: 'Validation failed',
      errors: [{ location: 'body.address', message: 'Address is required', type: 'missing' }],
    });

    await expect(createSubscription({ address: '' })).rejects.toMatchObject({
      status: 400,
      message: 'Validation failed',
      fieldErrors: {},
    });
  });

  it('uses a safe generic fallback for an empty error payload', async () => {
    mockResponse(500, {});

    await expect(createSubscription({})).rejects.toMatchObject({
      status: 500,
      message: 'Request failed with status 500',
      fieldErrors: {},
    });
  });
});
