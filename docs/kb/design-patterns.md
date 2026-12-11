# Design Patterns

## State-driven wizard
`App` renders one of three steps based on `step` state in `useSubscriptionForm`; progress buttons can navigate to previously/forward steps subject to step-one validation.
- `src/App.jsx:App`
- `src/hooks/useSubscriptionForm.js:useSubscriptionForm`
- `src/components/StepProgress.jsx:StepProgress`

## Custom-hook state orchestration
Form mutations and async submission are encapsulated in hooks rather than distributed across page components.
- `src/hooks/useSubscriptionForm.js:useSubscriptionForm`
- `src/hooks/useAllergyOptions.js:useAllergyOptions`

## Service/boundary separation
HTTP endpoints and fetch error handling are isolated from React components.
- `src/services/subscriptionApi.js:fetchAllergies`
- `src/services/subscriptionApi.js:createSubscription`

## Payload normalization
External response shapes and form state are normalized before UI or API use.
- `src/utils/payloadHelpers.js:normalizeAllergyOptions`
- `src/utils/payloadHelpers.js:buildSubscriptionPayload`
- `src/utils/payloadHelpers.js:computeDietaryFlags`

## Resilient fallback
If allergen loading fails or returns an empty list, the UI uses a checked-in fallback list and exposes retry behavior.
- `src/hooks/useAllergyOptions.js:useAllergyOptions`
- `src/config/subscription.js:FALLBACK_ALLERGY_OPTIONS`

Sources: src/App.jsx, src/hooks/, src/services/subscriptionApi.js, src/utils/payloadHelpers.js, src/config/subscription.js
Verified: 2026-12-10

