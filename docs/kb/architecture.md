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

## Routing
There is no router dependency or URL route handling. Wizard position is local React state (`step` 1–3).

Sources: index.html, src/main.jsx, src/App.jsx, src/hooks/useSubscriptionForm.js, src/hooks/useAllergyOptions.js, src/services/subscriptionApi.js
Verified: 2026-12-10

