# Infrastructure

## Runtime stack
- Vite 8 development server and production bundler
- React 19 browser SPA
- Tailwind CSS 4 via the Vite plugin
- ESLint 10 for source linting

## Commands
- `npm install`: install dependencies
- `npm run dev`: start Vite development mode
- `npm run build`: produce `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: run ESLint

## API configuration
Priority for the API base URL:
1. `window.__ENV__.API_URL`
2. `VITE_API_URL`
3. `http://127.0.0.1:5000`

Environment variable:
- `VITE_API_URL`

Development configuration is checked in as `VITE_API_URL=http://localhost:5000` in `.env.development`. `.env.production` is empty, so it provides no production API value.

## API endpoints
- `GET /api/v1/allergens`
- `POST /api/v1/customers/register`

## Tagged separate backend context
The separate `D:\llm-projects\smoothie-registration` FastAPI backend mounts `api_router` at `/api/v1` and runs on port 5000 in its local entry point. It configures CORS with `ALLOWED_ORIGINS`, defaulting to `http://localhost:5173` and `http://127.0.0.1:5173`, while allowing credentials, all methods, and all headers.

Its custom `RequestValidationError` handler returns HTTP 400 with:
- `message`: a general string such as `"Validation failed"`
- `errors`: detailed objects containing `location`, `message`, and `type`

This differs from the UI service's 422-only `data.detail` parser. CORS is relevant to whether the browser receives the error, but response parsing determines whether first_name/last_name become field errors.

## Hosting and CI
- No Dockerfile, Compose file, deployment manifest, or CI configuration was found.
- No backend process or database process is managed in this repository.
- The HTML initializes `window.__ENV__`, but no script or build configuration populating a runtime `window.__ENV__.API_URL` was found.

## Verification
- `npm run build` succeeds.
- `npm run lint` fails with 7 unused `React` import findings and 1 React effect/set-state finding.

Sources: package.json, vite.config.js, eslint.config.js, index.html, .env.development, .env.production, src/services/subscriptionApi.js
Verified: 2026-12-10

