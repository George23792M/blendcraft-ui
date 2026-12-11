# Subscription Wizard

## Responsibilities
The app root composes `Header`, `StepProgress`, a state-selected step, and `ConfirmationCard`.

## Components
- `Header`: product name and subtitle
- `StepProgress`: 3-step progress/navigation control
- `StepPlanSchedule`: plans, dates, and calorie range
- `StepAllergies`: allergen loading/retry, selection, dietary flags, and exclusions
- `StepSubscriberForm`: plan review and subscriber fields
- `ConfirmationCard`: successful registration summary and reset

## State
`useSubscriptionForm` owns the current step, form values, step-one and submission errors, loading state, and API response.

`useAllergyOptions` owns loading status, allergen options, and endpoint error state.

## How React connects the pieces
`App` is the composition point: it calls both hooks, then passes their state and action functions to child components through props. The step components are mostly presentational: input values come from props, and user events call the supplied handlers. Those handlers update hook state, which causes React to render the updated values and selected styles.

`StepProgress` receives the current step and navigation callback. Clicking a segment calls the callback; `useSubscriptionForm.goToStep` validates step one before allowing navigation to a later step. The three wizard step components are selected conditionally in `App`, while a non-null API response conditionally selects `ConfirmationCard` instead.

`useAllergyOptions` uses `useState` for options, loading, and error state. Its `useEffect` starts `fetchAllergies` after mount and aborts the request on cleanup. `useCallback` provides a stable loader function for the effect dependency. A failed or empty response uses fallback options; the error state lets `StepAllergies` display a retry warning.

`StepSubscriberForm` contains one small piece of local state: whether optional middle/preferred name fields are expanded. The actual field values remain in the shared form state, so they persist as the user navigates.

### Typical interaction trace
1. A user changes a controlled input in `StepPlanSchedule`.
2. The child calls a handler passed by `App`; the handler in `useSubscriptionForm` updates `formData`.
3. React re-renders `App` and the selected step with the new prop value.
4. The Continue button calls `goToStep(2)`, which validates the schedule/calorie values before updating `step`.
5. At the final step, submitting the form builds the request payload, validates the email, and calls the API service. Loading/error/response state then determines the button state or confirmation screen.

## Initial state
- Plan: “Standard Smoothie Plan”
- Start and end dates: today
- Days: 7
- Calories: 100–500 kcal
- Allergies: none
- Dietary flags: none

## API payload
The payload helper sends names, email, plan name, dates, and preferences including days, calorie bounds, allergies, and derived dietary flags.

## Step 3 validation/error conventions
- Controlled name and email inputs live in shared `formData`; `updateCustomerInput` clears the shared submit error on every input change.
- Local browser validation is email-only: missing email and malformed email produce `submitError` strings before `createSubscription` is called.
- The final payload trims all names and the email, and name fields default to `''` rather than `null`.
- `submitError` is a single string, not a field keyed error map. `StepSubscriberForm` passes it only to `SubscriberEmailField`; `SubscriberNameFields` has no error props/rendering.
- The service recognizes standard FastAPI 422 `data.detail` arrays, but the tagged backend registers a custom handler for `RequestValidationError` and returns HTTP 400 with `data.message` plus `data.errors`, where each item has `location`, `message`, and `type`.
- Consequence: an HTTP 400 with first_name/last_name entries currently becomes the generic `Validation failed` string, and the UI renders it beneath the email field.

## Known implementation notes
- Plan IDs include `protien` for the High-Protein configuration, with a corresponding spelling mismatch from standard English in the source; the submitted `plan_name` is “Seven Day High-Protien Plan”.
- The UI normalizes several possible allergen response shapes.
- The final confirmation assumes an `response.data` object and optional fields; missing fields render as blank/active fallback behavior.

Sources: src/main.jsx, src/App.jsx, src/config/subscription.js, src/hooks/useSubscriptionForm.js, src/hooks/useAllergyOptions.js, src/components/StepProgress.jsx, src/components/StepPlanSchedule.jsx, src/components/StepAllergies.jsx, src/components/StepSubscriberForm.jsx, src/components/ConfirmationCard.jsx, src/services/subscriptionApi.js, src/utils/payloadHelpers.js
Verified: 2026-12-11

