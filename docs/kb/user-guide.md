# BlendCraft User Guide

## Start locally
1. Install Node.js and npm.
2. From the project directory, run `npm install`.
3. Start the API expected at port 5000, or set `VITE_API_URL` before starting Vite.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

Example:
```sh
npm install
npm run dev
```

## Register a subscription
### 1. Plan, schedule, and calories
- Choose Standard (7 days), Weekday (5 days), or High-Protein (7 days).
- Choose a start date and end date. The end date cannot precede the start date.
- Select Light, Balanced, or High Energy, or enter custom minimum and maximum kcal values.
- The UI blocks progress if dates are missing or the maximum is lower than the minimum.

### 2. Allergies and dietary exclusions
- Available allergy choices are loaded from the API.
- If loading fails, fallback choices remain available and an amber warning with Retry is shown.
- Selecting an allergen updates the four synced dietary flags.
- Use “No Allergies” to clear selections and flags.

### 3. Subscriber details
- Review the selected plan, schedule, calories, and allergy exclusions.
- Enter first name and last name.
- Optional middle and preferred names are available through the disclosure control.
- Enter a required valid email address.
- Submit “Complete Subscription”; the button is disabled while a request is in progress.

## Confirmation
A successful registration shows the subscription status and returned subscription, customer, and preference IDs. Use “Register Another Subscription” to reset all fields.

## Errors
- Invalid schedule or calorie values are shown at step 1.
- Invalid or missing email is shown at step 3.
- API failures are shown in the submission error area.
- If the allergen endpoint is unreachable, the app uses cached/fallback allergen choices.

Sources: src/App.jsx, src/hooks/useSubscriptionForm.js, src/hooks/useAllergyOptions.js, src/components/StepPlanSchedule.jsx, src/components/StepAllergies.jsx, src/components/StepSubscriberForm.jsx, src/components/ConfirmationCard.jsx
Verified: 2026-12-10

