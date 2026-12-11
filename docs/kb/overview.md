# Overview

BlendCraft UI is a responsive, browser-based smoothie subscription registration wizard. A user chooses a plan, schedule, calorie range, allergy exclusions, and subscriber identity, then submits a registration to a separate HTTP API.

## Main users and workflow
- End users registering a personalized weekly smoothie menu
- Plan administrators or API operators providing the backing FastAPI-compatible service

The UI contains no navigation routes and is a single-page, state-driven application.

## Existing user-facing workflows
1. Select a 5-day or 7-day smoothie plan.
2. Choose start and end dates and a calorie preset or custom range.
3. Load and select allergy exclusions; fallback choices are used if the allergen API is unavailable.
4. Review selections and enter optional names plus a required email.
5. Submit registration and view API-returned subscription, customer, and preference IDs.
6. Reset the wizard and register another subscription.

## Prerequisites
- Node.js and npm
- A reachable BlendCraft API for full registration behavior
- Browser access to the configured API origin

## Existing documentation
- `README.md` is currently Vite template documentation and does not describe project-specific setup or use.
- No other project documentation or test documentation was found.

Sources: README.md, package.json, src/App.jsx, src/components/*.jsx
Verified: 2026-12-10

