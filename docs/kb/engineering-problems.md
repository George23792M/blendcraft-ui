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

## EP-005 — Custom backend validation errors are not mapped to fields
- Rule ID: external_integration + form state mapping
- Category: integration and user-facing validation
- Matched evidence: custom FastAPI `RequestValidationError` envelope; only one shared `submitError` string; only the email component renders that string
- Description: The separate backend returns HTTP 400 `{"message":"Validation failed","errors":[{"location":["body","first_name"],"message":"Input should be a valid string","type":"..."},...]}`. The UI service only understands standard 422 `{"detail":[{"loc":[...],"msg":"...",...}]}` and otherwise chooses `data.message`, producing `"Validation failed"`. The hook stores that as `submitError`, and the subscriber view renders it beneath email with no name-field mapping.
- Supporting files:
  - `D:\llm-projects\blendcraft-ui\src/services/subscriptionApi.js:createSubscription`
  - `D:\llm-projects\blendcraft-ui\src/hooks/useSubscriptionForm.js:submitForm`
  - `D:\llm-projects\blendcraft-ui\src/components/StepSubscriberForm.jsx:SubscriberNameFields`
  - `D:\llm-projects\blendcraft-ui\src/components/StepSubscriberForm.jsx:SubscriberEmailField`
  - `D:\llm-projects\blendcraft-ui\src/utils/payloadHelpers.js:buildSubscriptionPayload`
  - `D:\llm-projects\blendcraft-ui\src/utils/validationHelpers.js:getSubscriberValidationError`
  - `D:\llm-projects\smoothie-registration\app\exception_handler.py:handle_validation`
  - `D:\llm-projects\smoothie-registration\app\schemas\error_schema.py:ErrorDetail`
- Verification status: verified
- Engineering observations:
  - The browser-side failure is a response-contract/adaptation bug, not an HTML email-block bug in the name fields.
  - The backend shape is confirmed by the custom exception handler and `ErrorResponseSchema`.
  - Both missing names are sent as `''`, and the Pydantic validator may reject them as invalid strings.
  - Existing client validation is email-only and does not derive per-field errors.
- Known gaps: no browser test currently asserts field-specific rendering; no implementation change was made.

## EP-006 — CORS allowlist is relevant but separately configured
- Rule ID: external_integration
- Category: cross-origin integration
- Matched evidence: backend `CORSMiddleware` allow origins; frontend API base URL can differ by host/port
- Description: The backend separately permits configured origins, defaulting to `http://localhost:5173` and `http://127.0.0.1:5173`, and allows credentials, methods, and headers. CORS can prevent receipt of the validation response if the UI origin is not allowed; it does not perform field-error mapping itself.
- Supporting files:
  - `D:\llm-projects\smoothie-registration\main.py:allowed_origins`
  - `D:\llm-projects\blendcraft-ui\src/services/subscriptionApi.js:API_BASE_URL`
- Verification status: verified
- Engineering observations and known gaps: CORS configuration is confirmed, but the deployed origin values and runtime environment are outside this UI repository.

Sources: src/App.jsx, src/components/*.jsx, src/hooks/useAllergyOptions.js, src/hooks/useSubscriptionForm.js, src/services/subscriptionApi.js, src/utils/payloadHelpers.js, src/utils/validationHelpers.js, D:\llm-projects\smoothie-registration\main.py, D:\llm-projects\smoothie-registration\app\exception_handler.py, D:\llm-projects\smoothie-registration\app\schemas\error_schema.py
Verified: 2026-12-11

