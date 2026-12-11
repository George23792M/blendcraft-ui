Last scan: 2026-12-11
Commit: none

# BlendCraft UI Knowledge Base

## Contents
- [Overview](overview.md)
- [Architecture](architecture.md)
- [Design patterns](design-patterns.md)
- [Engineering problems](engineering-problems.md)
- [Infrastructure](infrastructure.md)
- [Database](database.md)
- [User guide](user-guide.md)
- [Subscription wizard component](components/subscription-wizard.md)
- [Reflection learnings](learnings.md)

## Scanned areas
- Targeted React code-flow scan: entry point, app shell, wizard hooks and step components, payload/validation utilities, and API service
- Refresh verification of the name/email submission error flow and the tagged separate FastAPI backend response/CORS configuration
- Existing KB and engineering findings reviewed; Design Intelligence signals re-evaluated against source

## Known gaps
- Project README remains the Vite template and does not document BlendCraft workflows or setup.
- Backend contract evidence was checked in the separate tagged repository `D:\llm-projects\smoothie-registration`; authentication, database deployment, and full API behavior remain outside this UI repository.
- No project-owned automated test suite was found.
- `.env.production` is empty; production API configuration is not documented by a checked-in value.
- The allergen response and subscription response schemas are inferred from client parsing; backend OpenAPI/source was unavailable.
- The repository has no Git metadata, so a commit hash cannot be recorded or source changes compared.

Sources: project root, src/, package.json, README.md, environment and configuration files, D:\llm-projects\smoothie-registration\main.py, D:\llm-projects\smoothie-registration\app\exception_handler.py, D:\llm-projects\smoothie-registration\app\schemas\error_schema.py, D:\llm-projects\smoothie-registration\app\routes.py
Verified: 2026-12-11

