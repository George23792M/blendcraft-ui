# Database

No database engine, ORM, models, migrations, or direct database queries are present in this repository. BlendCraft UI sends customer and preference data to a separate API service and does not persist data locally.

Subscription response identifiers surfaced by the UI:
- `subscription_id`
- `customer_id`
- `preference_id`

Sources: src/services/subscriptionApi.js, src/components/ConfirmationCard.jsx, src/utils/payloadHelpers.js
Verified: 2026-12-10

