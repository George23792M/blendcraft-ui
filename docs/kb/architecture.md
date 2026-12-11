# Architecture

BlendCraft UI uses a client-side React/Vite architecture. `App.jsx` composes the header, progress control, three wizard steps, and confirmation state. Custom hooks own wizard and allergy state; utility modules validate and build API payloads; `subscriptionApi.js` isolates HTTP I/O.

```mermaid
flowchart LR
  Browser[Browser] --> Main[src/main.jsx]
  Main --> App[App.jsx]
  App --> Hooks[Custom hooks]
  App --> Steps[Step components]
  Hooks --> Config[Subscription config]
  Hooks --> Utils[Validation and payload utilities]
  Hooks --> Service[subscriptionApi]
  Service --> Allergens[/GET /api/v1/allergens/]
  Service --> Register[/POST /api/v1/customers/register/]
```

## Entry points
- `index.html`: root document and `window.__ENV__` initialization
- `src/main.jsx`: mounts React in StrictMode
- `src/App.jsx`: state-driven page composition

## Modules
- `src/components/`: user-interface and step components
- `src/hooks/`: form state and allergen loading
- `src/services/`: external API communication
- `src/utils/`: validation and request payload transformation
- `src/config/subscription.js`: plans, calorie presets, fallback allergens, initial form state

## Data flow
User input updates form state in `useSubscriptionForm`. Step navigation validates plan dates and calorie bounds. Allergy selections update API-ready dietary flags. At submission, the payload helper trims names and email and converts numeric values, then `createSubscription` POSTs JSON. A successful response replaces the wizard with `ConfirmationCard`.

## Subscriber validation and API error mapping
- Step 3 has browser-side email validation only: `getSubscriberValidationError(payload)` rejects missing/invalid email before the request.
- Missing or invalid `first_name` and `last_name` are not rejected locally; they are sent as trimmed strings and the FastAPI backend may reject them.
- `App` passes one `submitError` string from `useSubscriptionForm` to `StepSubscriberForm`.
- `SubscriberNameFields` does not receive or render field-specific errors. `SubscriberEmailField` alone renders `submitError` and applies the error border, so any submission error is visually associated with email.
- `createSubscription` currently recognizes only FastAPI's standard 422 `{ detail: [{ loc, msg, ... }] }` shape. It does not parse this project's custom 400 `{ message, errors: [{ location, message, type }] }` response.
- When the custom backend response returns `"Validation failed"` under `message` and detailed entries under `errors`, the service currently falls back to `data.detail || data.message || ...`; it throws `"Validation failed"`. The hook stores that string, and the email component displays it.
- The backend response shape is separate from CORS; CORS governs whether the browser may receive this response, while parsing governs how it is mapped to fields.

## React code flow
1. `src/main.jsx` mounts `<App />` into the document's `root` element with `createRoot` and wraps it in `StrictMode`.
2. `App` calls `useSubscriptionForm()` and `useAllergyOptions()`. These custom hooks keep the wizard's shared form state and the independently loaded allergy state out of the display components.
3. `App` passes current values and event-handler functions to each child as props. It renders one step based on `form.step`; after a successful submission, `form.apiResponse` switches the wizard view to `ConfirmationCard`.
4. Inputs are controlled by React state: their `value` comes from props, and `onChange` calls a callback from `App`. That callback updates state in `useSubscriptionForm`, causing React to render the affected UI with the new values.
5. Navigation callbacks call `goToStep`. It checks step-one validity before moving to any step after step one. `StepProgress` also accepts clicks on its three progress segments, so navigation is not limited to the buttons at the bottom of each step.
6. The allergies hook starts its request in `useEffect`. It uses `useCallback` for the loader referenced by the effect, shows fallback options on an empty/error response, and aborts the in-flight request during effect cleanup.
7. The final form's `onSubmit` prevents browser navigation, builds and validates the API payload, then awaits the service call. While awaiting, state controls the disabled/loading submit button. Success stores the response and displays the confirmation; failure stores an error for the form.

## React concepts visible in this project
- **Function components and JSX:** `App`, `StepPlanSchedule`, and the other components return UI descriptions; JSX expressions such as `{form.step === 1 && <StepPlanSchedule ... />}` conditionally include elements.
- **Props and one-way data flow:** `App` owns shared form state and passes values down. Child components notify it by calling passed handlers rather than changing the parent's state directly.
- **State and re-rendering:** `useState` in `useSubscriptionForm` holds wizard values, step, errors, request status, and response. Setters use functional updates (`setFormData(prev => ...)`) to derive a new state from the previous one.
- **Controlled inputs:** date, calorie, name, and email fields render the value from state and call an `onChange` handler to update it.
- **Conditional rendering and lists:** the active wizard step and confirmation are conditional; plans, calorie presets, allergy options, and progress segments use `.map()` with stable `key` props.
- **Hooks and effects:** the custom hooks group reusable stateful behavior. `useEffect` loads allergens after mount and returns cleanup that aborts the request; `useCallback` keeps the loader identity stable for the effect dependency.
- **Local component state:** `SubscriberNameFields` uses its own `useState` for showing or hiding optional name fields; this display-only state does not belong to the shared subscription form.
- **Async events:** form submission awaits a promise from the API service and updates loading, error, and response state around the request.

## Routing
There is no router dependency or URL route handling. Wizard position is local React state (`step` 1–3).

Sources: index.html, src/main.jsx, src/App.jsx, src/hooks/useSubscriptionForm.js, src/hooks/useAllergyOptions.js, src/components/StepProgress.jsx, src/components/StepPlanSchedule.jsx, src/components/StepAllergies.jsx, src/components/StepSubscriberForm.jsx, src/components/ConfirmationCard.jsx, src/services/subscriptionApi.js, src/utils/payloadHelpers.js
Verified: 2026-12-11

