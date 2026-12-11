- [L-001] agent: tester | category: testing | status: active | seen: 1
  Rule: For every implementation task, reconcile the acceptance criteria to a named test file and scenario before implementation completion; keep test ownership explicit when an implementer is write-restricted.
  Why: T5's test task was left with no test files until the test phase, despite a completed implementation phase.
  Check: Before closing implementation, list each acceptance criterion, its test file/scenario, and a final pass or blocked handoff status.
- [L-002] agent: implementer | category: implementation | status: active | seen: 1
  Rule: Normalize API field locations into a canonical field key by first parsing the location as an array or dotted string and explicitly mapping supported prefixes; test dotted and array forms together.
  Why: Custom 400 dotted locations were missed by the initial location normalizer while array and standard 422 forms passed.
  Check: Run the API parser suite against body.first_name, body.email, and equivalent array locations plus malformed/unrelated locations.
- [L-003] agent: implementer | category: refactoring | status: active | seen: 1
  Rule: Before handing changed React components/hooks back, enforce the repository's 30-line function limit in changed files and split violations immediately.
  Why: A refactor pass found five function-length violations after implementation instead of preventing or detecting them in the implementation phase.
  Check: Run the function-length check or recheck over every changed source file and confirm zero violations before retest.
