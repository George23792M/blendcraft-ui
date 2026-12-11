Last scan: 2026-12-10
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
- Project README and package scripts
- React entry point, app shell, hooks, components, utilities, configuration, and API service
- Vite, ESLint, Tailwind, environment, and HTML setup
- Public assets and project test-file search
- JavaScript/TypeScript coding standards and global lessons

## Known gaps
- Project README remains the Vite template and does not document BlendCraft workflows or setup.
- No backend source, API schema, authentication requirements, deployment configuration, or database implementation is in this repository.
- No project-owned automated test suite was found.
- `.env.production` is empty; production API configuration is not documented by a checked-in value.
- The allergen response and subscription response schemas are inferred from client parsing; backend OpenAPI/source was unavailable.
- The repository has no Git metadata, so a commit hash cannot be recorded or source changes compared.

Sources: project root, src/, package.json, README.md, environment and configuration files
Verified: 2026-12-10

