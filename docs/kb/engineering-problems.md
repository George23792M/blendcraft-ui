# Engineering Problems

## Design Intelligence result
Status: completed

The design context analysis returned 0 candidate engineering findings. This is because no backend/repository implementation or additional runtime architecture evidence was available to match the MCP rules.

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
- Rule ID: unavailable backend context
- Category: integration and reliability
- Description: The frontend expects separate allergen and registration endpoints, but backend source/OpenAPI is absent.
- Supporting files: `src/services/subscriptionApi.js`, `src/utils/payloadHelpers.js`
- Verification status: candidate
- Known gaps: exact API schemas, authentication, CORS, HTTPS behavior, and error semantics are unknown.

Sources: src/App.jsx, src/components/*.jsx, src/hooks/useAllergyOptions.js, src/services/subscriptionApi.js, src/utils/payloadHelpers.js
Verified: 2026-12-10

