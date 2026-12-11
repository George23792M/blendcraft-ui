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

## Initial state
- Plan: “Standard Smoothie Plan”
- Start and end dates: today
- Days: 7
- Calories: 100–500 kcal
- Allergies: none
- Dietary flags: none

## API payload
The payload helper sends names, email, plan name, dates, and preferences including days, calorie bounds, allergies, and derived dietary flags.

## Known implementation notes
- Plan IDs include `protien` for the High-Protein configuration, with a corresponding spelling mismatch from standard English in the source; the submitted `plan_name` is “Seven Day High-Protien Plan”.
- The UI normalizes several possible allergen response shapes.
- The final confirmation assumes an `response.data` object and optional fields; missing fields render as blank/active fallback behavior.

Sources: src/App.jsx, src/config/subscription.js, src/hooks/useSubscriptionForm.js, src/hooks/useAllergyOptions.js, src/components/, src/utils/payloadHelpers.js
Verified: 2026-12-10

