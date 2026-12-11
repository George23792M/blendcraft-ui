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

