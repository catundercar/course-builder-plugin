---
name: course-builder
description: "Design and generate complete engineering practicum courses with MIT-style lab scaffolding for any technical topic. Use this skill whenever the user wants to create a course, curriculum, learning path, tutorial series, bootcamp, or workshop. Also trigger when the user says 'design a course', 'create labs', 'build a curriculum', 'teaching material', 'make a workshop', 'hands-on tutorial', or asks for scaffolding code with TODOs for students to fill in. This skill works for any programming language, framework, or engineering discipline — AI/ML, systems programming, web development, compilers, databases, security, robotics, and more."
---

# Course Builder

Generate complete, production-quality engineering courses with hands-on lab scaffolding. Every course follows the MIT lab model: provide the framework, leave the core logic as TODOs, validate with automated tests.

## Overview

This skill produces five deliverables for each course:

1. **Architecture Diagram** — Layered system design where each layer = one phase
2. **Phase Roadmap** — Interactive roadmap with concepts, readings, deliverables per phase
3. **Course Content** (`COURSE.md`) — Deep concept explanations, diagrams, mental models
4. **Lab Scaffolding** — Skeleton code with TODOs, test suites, grading scripts
5. **README** — Lab instructions, suggested order, difficulty ratings

Read `references/course-design-process.md` for the complete step-by-step methodology.

## Quick Start

When the user asks to create a course:

1. **Scope** — Confirm: subject, final artifact, duration, audience, tech stack, language
2. **Architecture** — Design layered system (bottom-up, each layer = one phase)
3. **Roadmap** — Define phases with concepts, readings, deliverables, acceptance criteria
4. **Content** — Write `COURSE.md` for each phase (concepts before code)
5. **Labs** — Generate scaffolding using the `lab-scaffolder` agent

Always start from Step 1 unless the user has already provided sufficient context.

## Design Principles

These principles are distilled from real course-building experience. They apply regardless of topic.

### 1. Bottom-Up Layered Architecture

The final artifact (what students build) should decompose into layers. Each layer:
- Is independently functional and testable
- Maps to exactly one course phase
- Depends only on layers below it
- Has no knowledge of layers above it

**Example (AI Agent):**
```
Layer 5 · CLI Interface       → Phase 5
Layer 4 · Agent Core          → Phase 3-4
Layer 3 · Workflow Engine     → Phase 2
Layer 2 · Tool System         → Phase 1
Layer 1 · LLM Core            → Phase 0
```

**Example (Database Engine):**
```
Layer 5 · SQL Interface       → Phase 5
Layer 4 · Query Planner       → Phase 4
Layer 3 · Index Manager       → Phase 3
Layer 2 · Buffer Pool         → Phase 2
Layer 1 · Storage Engine      → Phase 1
Layer 0 · Disk I/O            → Phase 0
```

**Example (Compiler):**
```
Layer 4 · Code Generator      → Phase 4
Layer 3 · Optimizer           → Phase 3
Layer 2 · Type Checker        → Phase 2
Layer 1 · Parser              → Phase 1
Layer 0 · Lexer               → Phase 0
```

### 2. Concepts Before Code

Every lab is preceded by a concept lesson that explains the *why* before the *how*. The concept lesson should include:
- **Mental models** — How to think about the problem
- **ASCII diagrams** — Visual explanations of data flow, architecture, protocols
- **Code examples** — Small, focused snippets that illustrate one concept
- **Common pitfalls** — What goes wrong and why
- **Connection to lab** — "Now that you understand X, here's what you'll implement"

### 3. Scaffold the Framework, Not the Answer

The skeleton code should include:
- **All types/interfaces** — Students don't design data structures, they implement algorithms
- **All integration glue** — CLI entry points, test harness, config loading
- **Helper utilities** — Logging, formatting, file I/O wrappers
- **Function signatures with docs** — Students know exactly what to implement

Students implement:
- **Core algorithms** — The actual learning targets
- **Key design decisions** — Validation logic, error handling strategies, optimization choices

### 4. Tests Define the Contract

Tests are the specification. They tell students:
- What the function should return for given inputs
- How errors should be handled
- What edge cases matter

Tests should:
- Use mocks (no real APIs, no network, no external dependencies)
- Be ordered from simple to complex
- Have descriptive names in plain language
- Be runnable with a single command

### 5. Progressive Difficulty

Each phase should have labs rated by difficulty:
- ⭐ — Straightforward implementation following the hints
- ⭐⭐ — Requires understanding the concept deeply
- ⭐⭐⭐ — Core challenge of the phase, may need creative problem-solving

Within a phase, suggest an order that builds up — easier functions first, then functions that depend on them.

### 6. Runnable at Every Phase

After completing each phase, students should have something that **runs**. Not just passing tests, but a visible, interactive artifact:
- Phase 0: A CLI tool that does basic interaction
- Phase 1: An extended tool with new capabilities
- Phase N: The final product

This creates a sense of progress and makes debugging easier.

## Content Writing Guide

When writing `COURSE.md`, follow these patterns:

### Diagrams

Use ASCII art for all diagrams. They render everywhere and don't require images.

```
┌─────────┐         ┌─────────┐         ┌─────────┐
│ Client   │ ──────→ │ Server  │ ──────→ │   DB    │
└─────────┘  HTTP    └─────────┘  SQL    └─────────┘
```

For data flows:
```
Input → Step 1 → Step 2 → Step 3 → Output
         ↑                   │
         └── feedback loop ──┘
```

For state transitions:
```
[Idle] ──trigger──→ [Running] ──done──→ [Complete]
                       │
                     error
                       ↓
                   [Failed] ──retry──→ [Running]
```

### Tables for Comparisons

| Approach | Pros | Cons | When to Use |
|---|---|---|---|
| Approach A | Fast, simple | Limited | Small inputs |
| Approach B | Thorough | Slow | Large inputs |

### Code Blocks with Context

Always show code in context — not isolated snippets but meaningful examples:

```typescript
// ❌ 不要這樣（太抽象）
function process(data: any): any { ... }

// ✅ 要這樣（具體且有意義）
// 當用戶說 "讀取 app.ts" 時，LLM 會返回這樣的結構：
const response = {
  stop_reason: "tool_use",
  content: [
    { type: "tool_use", name: "read_file", input: { path: "/src/app.ts" } }
  ]
};
// 你的代碼需要：解析 tool_use → 執行工具 → 把結果送回 LLM
```

### Implementation Guides

For each lab TODO, provide pseudocode in the COURSE.md:

```
#### Step 3: `functionName()` — Brief description

要點：[One sentence about what makes this tricky]

偽代碼:
1. 從 X 中提取 Y
2. 對 Y 進行 Z 轉換
3. 如果條件 A 成立，返回 P
4. 否則，返回 Q

常見錯誤：
- 忘記處理空輸入的情況
- 把 role 設為 "assistant" 而不是 "user"
```

## Phase Roadmap Structure

Each phase in the roadmap should contain:

```yaml
phase:
  id: 0
  title: "中文標題"           # Or user's preferred language
  subtitle: "English Subtitle"
  duration: "Week 1-2"
  goal: "One sentence: what students can do after this phase"
  concepts:
    - "Concept 1 with brief detail"
    - "Concept 2 with brief detail"
    - "Concept 3 with brief detail"
    - "Concept 4 with brief detail"
  readings:
    - title: "Reading 1"
      url: "https://..."
    - title: "Reading 2"
      url: "https://..."
  deliverable:
    name: "artifact-name"
    description: "What it does in one paragraph"
    acceptance_criteria:
      - "Specific, testable criterion 1"
      - "Specific, testable criterion 2"
      - "Specific, testable criterion 3"
      - "Specific, testable criterion 4"
```

## Reference Files

Read these for detailed guidance on specific aspects:

- `../../references/course-design-process.md` — Full step-by-step methodology with examples
- `../../references/lab-patterns.md` — Language-specific scaffolding patterns and templates

Use the `lab-scaffolder` agent (in `../../agents/lab-scaffolder.md`) when generating actual lab code.
