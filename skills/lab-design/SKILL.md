---
name: lab-design
description: "Design and generate MIT-style lab scaffolding for engineering courses. Use when the user wants to create hands-on coding exercises, skeleton code with TODOs, test suites, grading scripts, or any student-facing lab materials. Triggers on: 'create lab exercises', 'write tests for students', 'generate skeleton code', 'add TODO markers', 'build a grading script', 'make a lab for phase N', 'create student exercises for X'."
---

# Lab Design Skill

Generate MIT-style lab scaffolding: framework provided, core logic left as TODOs, validated with automated tests.

## The MIT Lab Model

Every lab file is either **provided** (students don't touch) or **student-implemented** (contains TODOs):

### ✅ Provided (read-only for students)
- `types.py` / `types.ts` — all type definitions and interfaces
- `tests/` — complete test suite (defines expected behavior)
- `fixtures/` — sample data, mock responses
- `cli.py` / `main.ts` — integration entry point
- `scripts/grade.py` — auto-grading with progress bars

### 📝 Student implements (contain TODOs)
- Core algorithm files with function signatures and docstrings
- Each function: TODO marker + Requirements list + HINT comments + pseudocode

## TODO Pattern

Every student function must follow this exact template:

**Python:**
```python
def function_name(self, param: Type) -> ReturnType:
    """
    One-sentence description of what this function does.

    TODO: Implement this method

    Requirements:
    1. [Specific, testable requirement]
    2. [Specific, testable requirement]
    3. [Edge case to handle]

    HINT: [Key insight that unlocks the implementation]
    HINT: [API detail or data structure they need to know]
    """
    # TODO: Implement
    # Step 1: [pseudocode]
    # Step 2: [pseudocode]
    # Step 3: [pseudocode]
    raise NotImplementedError("TODO: implement function_name")
```

**TypeScript:**
```typescript
/**
 * One-sentence description of what this function does.
 *
 * TODO: Implement this method
 *
 * Requirements:
 * 1. [Specific, testable requirement]
 * 2. [Specific, testable requirement]
 *
 * HINT: [Key insight]
 * HINT: [API detail]
 */
functionName(param: Type): ReturnType {
  // TODO: Implement
  // Step 1: [pseudocode]
  // Step 2: [pseudocode]
  throw new Error("TODO: implement functionName");
}
```

## Test Design Rules

1. **Use mocks** — no real API calls, no network, no file system in unit tests
2. **Order simple to complex** — first test proves basic case, last test is integration
3. **Descriptive names** — `test_sends_correct_role_in_message` not `test_1`
4. **One assertion per test** (where possible)
5. **Edge cases** — empty input, error conditions, boundary values

## Complexity Budget Per Phase

| Item | Target |
|---|---|
| Labs per phase | 3–4 |
| TODOs per phase | 10–15 |
| Test cases per phase | 15–25 |
| Difficulty spread | 1 easy ⭐, 2 medium ⭐⭐, 1 hard ⭐⭐⭐ |

## Grading Script Pattern

```
═══════════════════════════════════════════
  Phase N · Grading Report
═══════════════════════════════════════════

  Lab 1: Function Name
  ████████████████████ 100%  (5/5 tests)

  Lab 2: Other Function
  ██████████░░░░░░░░░░  50%  (3/6 tests)

─────────────────────────────────────────────
  Overall: 8/11 tests passed (72%)
  Keep going! You're more than halfway there.
═══════════════════════════════════════════
```

## File Allocation Rule

- 30–40% of code is TODO (student implements)
- 60–70% is provided framework, types, tests, and glue

## Language Patterns

See `../../references/lab-patterns.md` for complete per-language scaffolding templates (TypeScript, Python, Go, Rust).

Use the `lab-scaffolder` agent (`../../agents/lab-scaffolder.md`) to generate actual files.
