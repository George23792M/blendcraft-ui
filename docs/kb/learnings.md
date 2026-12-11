# Rules
- Prefer source-backed statements and mark missing backend behavior as unresolved or inferred.
- In refresh mode, verify project identity and Git status before assigning staleness.
- Separate project lint evidence from MCP candidate findings.

## 2026-12-10 - Initial full scan
- Trigger: no reliable KB or Git metadata; user requested refresh mode full scan
- What worked: package, entry point, components, hooks, API service, environment files, build, and lint searches gave a complete frontend inventory
- What went wrong / was missing: README is template-only; backend and test sources are absent
- Lesson (actionable rule for next time): Re-check `.env.production`, API service fallbacks, and test directories before documenting setup; backend/OpenAPI evidence must not be invented
- KB files changed: index.md, overview.md, architecture.md, design-patterns.md, engineering-problems.md, infrastructure.md, database.md, user-guide.md, components/subscription-wizard.md, learnings.md
- Confidence: high

Sources: full project scan
Verified: 2026-12-10

## 2026-12-11 - Explaining the React code flow
- Trigger: User asked how components and the code flow demonstrate core React concepts.
- What worked: Reading the app entry, root component, both custom hooks, wizard steps, payload helpers, and API service showed the full state/props/event/request cycle.
- What went wrong / was missing: The prior KB described module roles and broad data flow, but did not yet explain controlled inputs, one-way props, conditional rendering, hook effects, cleanup, and local component state as concepts.
- Lesson (actionable rule for next time): For React walkthrough requests, trace one user interaction from JSX input through callback and state setter to re-render, then follow navigation/submission through service response and conditional UI.
- KB files changed: index.md, architecture.md, components/subscription-wizard.md, engineering-problems.md, learnings.md
- Confidence: high

Sources: src/main.jsx, src/App.jsx, src/hooks/, src/components/, src/services/subscriptionApi.js, src/utils/payloadHelpers.js
Verified: 2026-12-11

## 2026-12-11 - Subscriber validation response mapping
- Trigger: Refresh-mode report of missing first_name/last_name showing "Validation failed" under email.
- What worked:
  - Traced submission through `App` -> `useSubscriptionForm.submitForm` -> `buildSubscriptionPayload` -> `createSubscription` -> shared `submitError` -> `SubscriberEmailField`.
  - Confirmed the tagged backend custom 400 validation envelope and CORS configuration.
- What went wrong / was missing:
  - The KB had previously described API 422 parsing generically but did not record the backend custom 400 `message/errors` shape or the one-string email-only error rendering convention.
- Lesson (actionable rule for next time):
  - For form/API mismatch reports, inspect (1) payload construction, (2) backend exception shape, (3) service response parser, (4) hook error state, and (5) field component rendering before attributing the defect.
  - Do not describe CORS as response mapping; it only controls browser access.
- KB files changed: index.md, architecture.md, components/subscription-wizard.md, engineering-problems.md, infrastructure.md, learnings.md
- Confidence: high

Sources: src/App.jsx, src/hooks/useSubscriptionForm.js, src/components/StepSubscriberForm.jsx, src/services/subscriptionApi.js, src/utils/payloadHelpers.js, src/utils/validationHelpers.js, D:\llm-projects\smoothie-registration\main.py, D:\llm-projects\smoothie-registration\app\exception_handler.py, D:\llm-projects\smoothie-registration\app\schemas\error_schema.py, D:\llm-projects\smoothie-registration\app\routes.py
Verified: 2026-12-11

