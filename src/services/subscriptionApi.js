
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

    console.log("Subscription API called")

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        console.log("Subscription API call failed")
        // Parse FastAPI's standard 422 validation error array cleanly
        if (response.status === 422 && Array.isArray(data.detail)) {
            const firstError = data.detail[0];
            const field = Array.isArray(firstError.loc)
                ? firstError.loc.slice(1).join('.')
                : 'input';
            throw new Error(`${field}: ${firstError.msg}`);
        }

        throw new Error(
            data.detail || data.message || `Request failed with status ${response.status}`
        );
    }
    console.log("Subscription API call success")

    return data;
}