# Engineering Problems

## Design Intelligence result
Status: completed (2026-12-11 targeted React flow scan)

The analysis returned two keyword-based signals. External API integration is verified as present and is covered by EP-003; the backend contract remains unverified. The asynchronous-processing signal was rejected as an engineering problem: the code shows ordinary user-triggered/mount-triggered HTTP requests, with no evidence of long-running jobs requiring independent workers or status tracking.

## EP-001 — Unused React imports
- Rule ID: project lint evidence
- Category: code quality
- Matched evidence: ESLint `no-unused-vars`
- Description: Seven JSX files import `React` even though the Vite JSX transform does not require it.
- Supporting files: `src/App.jsx`, `src/components/ConfirmationCard.jsx`, `src/components/Header.jsx`, `src/components/StepAllergies.jsx`, `src/components/StepPlanSchedule.jsx`, `src/components/StepProgress.jsx`, `src/components/StepSubscriberForm.jsx`
- Verification status: verified
- Engineering observation: This is a maintained lint failure, not an MCP candidate.

## EP-002 — Effect synchronously starts stateful loading
- Rule ID: project lint evidence
- Category: React state/effect lifecycle
- Matched evidence: `react-hooks/set-state-in-effect`
- Description: `useAllergyOptions` calls `loadAllergies()` directly from `useEffect`, whose first operation synchronously sets loading state.
- Supporting file: `src/hooks/useAllergyOptions.js:useAllergyOptions`
- Verification status: verified
- Engineering observation: ESLint reports a cascading-render risk. Runtime behavior still builds successfully.

## EP-003 — API dependency and schema unverified
- Rule ID: external_integration
- Category: integration and reliability
- Matched keywords: `external api`
- Description: The frontend expects separate allergen and registration endpoints, but backend source/OpenAPI is absent.
- Supporting files: `src/services/subscriptionApi.js`, `src/utils/payloadHelpers.js`
- Verification status: candidate
- Engineering observations: The external integration itself is verified by `fetchAllergies` and `createSubscription`; the candidate problem is the unresolved contract/dependency risk, not the mere existence of API communication.
- Known gaps: exact API schemas, authentication, CORS, HTTPS behavior, and error semantics are unknown.

## EP-004 — Background processing signal not applicable
- Rule ID: asynchronous_processing
- Category: processing
- Matched keywords: `asynchronous`
- Description: The analyzer flagged asynchronous processing, but the code only awaits ordinary allergen-fetch and subscription HTTP requests in the browser. No long-running job, queue, worker, or independent processing lifecycle was found in the inspected flow.
- Supporting files: `src/hooks/useAllergyOptions.js:loadAllergies`, `src/hooks/useSubscriptionForm.js:submitForm`, `src/services/subscriptionApi.js:fetchAllergies`, `src/services/subscriptionApi.js:createSubscription`
- Verification status: rejected
- Engineering observations and known gaps: This finding is a keyword match, not a verified engineering problem. Backend processing behavior cannot be assessed because backend source is absent.

Sources: src/App.jsx, src/components/*.jsx, src/hooks/useAllergyOptions.js, src/hooks/useSubscriptionForm.js, src/services/subscriptionApi.js, src/utils/payloadHelpers.js
Verified: 2026-12-11

