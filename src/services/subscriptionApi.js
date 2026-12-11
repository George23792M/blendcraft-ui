
/** Provides HTTP access to subscription and allergy API resources. */
import { normalizeAllergyOptions } from '../utils/payloadHelpers';

const API_BASE_URL =
    (typeof window !== 'undefined' && window.__ENV__?.API_URL) ||
    import.meta.env.VITE_API_URL ||
    'http://127.0.0.1:5000';

// Update these two paths if your FastAPI router uses different prefixes
const ALLERGIES_ENDPOINT = '/api/v1/allergens';
const SUBSCRIPTIONS_ENDPOINT = '/api/v1/customers/register';

/**
 * Fetches available allergens from your FastAPI backend.
 * Supports AbortSignal so React can cancel in-flight requests on unmount.
 */
export async function fetchAllergies(signal) {
    const response = await fetch(`${API_BASE_URL}${ALLERGIES_ENDPOINT}`, {
        method: 'GET',
        headers: {
            Accept: 'application/json',
        },
        signal,
    });
    console.log("calling the fetch allergies service")

    if (!response.ok) {
        console.error('Failed to load allergies')
        throw new Error(`Failed to load allergies (HTTP ${response.status})`);
    }

    console.log('fetch Allergies was successful')
    const data = await response.json();
    return normalizeAllergyOptions(data);
}

/**
 * Sends a POST request to register a smoothie subscription in FastAPI.
 */
export async function createSubscription(payload) {
    const response = await fetch(`${API_BASE_URL}${SUBSCRIPTIONS_ENDPOINT}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw createSubscriptionError(response.status, data);
    }
    return data;
}

/** Creates a safe, structured error for custom 400 and standard 422 responses. */
function createSubscriptionError(status, data) {
    const fieldErrors = parseFieldErrors(data);
    const message = getFallbackMessage(status, data, fieldErrors);
    const error = new Error(message);
    error.fieldErrors = fieldErrors;
    error.status = status;
    return error;
}

/** Normalizes validation entries from custom 400 and standard 422 payloads. */
function parseFieldErrors(data) {
    const entries = Array.isArray(data.errors)
        ? data.errors
        : Array.isArray(data.detail)
            ? data.detail
            : [];
    return entries.reduce((fieldErrors, entry) => {
        const location = entry.location || entry.loc;
        const field = getFieldName(location);
        if (!field) return fieldErrors;
        const message = entry.message || entry.msg;
        if (typeof message === 'string' && message.trim()) {
            fieldErrors[field] = message.trim();
        }
        return fieldErrors;
    }, {});
}

/** Extracts the supported form field from array or dotted locations. */
function getFieldName(location) {
    const formFields = ['first_name', 'last_name', 'email'];
    if (Array.isArray(location)) {
        return location.find((part) => formFields.includes(part)) || '';
    }
    if (typeof location !== 'string') return '';
    return location.split('.').find((part) => formFields.includes(part)) || '';
}

/** Selects a general message only when no field-specific message applies. */
function getFallbackMessage(status, data, fieldErrors) {
    if (Object.keys(fieldErrors).length === 0) {
        if (typeof data.detail === 'string') return data.detail;
        if (typeof data.message === 'string' && data.message.trim()) {
            return data.message.trim();
        }
        if (Array.isArray(data.detail) && data.detail[0]) {
            const detail = data.detail[0];
            const message = detail.msg || 'Validation failed';
            const location = Array.isArray(detail.loc) ? detail.loc.slice(1).join('.') : '';
            return location ? `${location}: ${message}` : message;
        }
        return `Request failed with status ${status}`;
    }
    if (typeof data.message === 'string' && data.message.trim()) {
        return data.message.trim();
    }
    if (Array.isArray(data.detail) && data.detail[0]) {
        const firstError = data.detail[0];
        const field = getFieldName(firstError.loc);
        const message = firstError.msg;
        if (typeof message === 'string' && message.trim()) {
            return field ? `${field}: ${message.trim()}` : message.trim();
        }
    }
    return '';
}