# Incident Log

## INC-0001 | 2026-12-11 | Field-validation test coverage absent at implementation boundary
- Agent / phase: implementer then tester / T5 test implementation
- Category: testing
- Symptom: Initial implementation reached the test boundary with no test files, leaving T5 acceptance coverage unstarted.
- Root cause: The plan defined test acceptance but did not assign the test-file handoff explicitly across the implementer/tester role boundary.
- Resolution: The tester phase supplied the Vitest coverage and three test files; final retest passed 12/12 tests.
- Prevention: L-001
- Recurrence: 1 (2026-12-11)
- Status: mitigated

## INC-0002 | 2026-12-11 | Dotted custom 400 locations missed
- Agent / phase: implementer / T2 API error parsing
- Category: implementation
- Symptom: Cycle retest reported 11/12 passing: dotted custom 400 locations failed while custom array locations and standard 422 arrays passed.
- Root cause: The initial parser normalized array locations but did not consistently split and canonicalize dotted location strings.
- Resolution: Implementer updated dotted parsing and reran the targeted suite; 12/12 tests passed in cycle 2.
- Prevention: L-002
- Recurrence: 1 (2026-12-11)
- Status: mitigated

## INC-0003 | 2026-12-11 | Function-length violations found after implementation
- Agent / phase: refactorer / T4 refactor recheck
- Category: refactoring
- Symptom: Refactor review found five functions over the 30-line limit in changed React code.
- Root cause: Changed-file function length was not checked at implementation handoff, so size violations remained until the later refactor pass.
- Resolution: The implementer extracted helpers; the later length recheck passed with no remaining violations.
- Prevention: L-003
- Recurrence: 1 (2026-12-11)
- Status: mitigated
