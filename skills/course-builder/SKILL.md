---
name: course-builder
description: "Design and generate complete engineering practicum courses with MIT-style lab scaffolding for any technical topic. Use this skill whenever the user wants to create a course, curriculum, learning path, tutorial series, bootcamp, or workshop. Also trigger when the user says 'design a course', 'create labs', 'build a curriculum', 'teaching material', 'make a workshop', 'hands-on tutorial', or asks for scaffolding code with TODOs for students to fill in. This skill works for any programming language, framework, or engineering discipline — AI/ML, systems programming, web development, compilers, databases, security, robotics, and more."
---

# Course Builder

Generate complete, production-quality engineering courses with hands-on lab scaffolding. Every course follows the MIT lab model: provide the framework, leave the core logic as TODOs, validate with automated tests.

## Overview

This skill produces eight deliverables for each course:

1. **Architecture Diagram** — Layered system design where each layer = one phase
2. **Phase Roadmap** — Interactive roadmap with concepts, readings, deliverables per phase
3. **`course-roadmap.jsx`** — Standalone single-file React prototype (see "Generate course-roadmap.jsx" below)
4. **Course Content** (`COURSE.{locale}.md`) — Per-language deep concept explanations, diagrams, mental models
5. **Lab Scaffolding** — Skeleton code with TODOs, test suites, grading scripts
6. **Lab README** — Per-phase lab instructions, suggested order, difficulty ratings
7. **Project README** (`README.md`) — Repository root README with course overview, quick start, project structure, tech stack, and references
8. **Interactive Website** — Dark-theme React site with lesson viewer, expandable sections, i18n (use the `course-site-generator` skill)

Read `references/course-design-process.md` for the complete step-by-step methodology.

## Quick Start

When the user asks to create a course:

1. **Research** — Independently research the course topic before designing anything (see "Step 0: Topic Research" below)
2. **Scope** — Confirm: subject, final artifact, duration, audience, tech stack, content languages, **writing style**
3. **Architecture** — Design layered system (bottom-up, each layer = one phase)
4. **Roadmap** — Define phases with concepts, readings, deliverables, acceptance criteria
5. **`course-roadmap.jsx`** — Generate the standalone single-file React prototype (see "Generate course-roadmap.jsx" below)
6. **Labs** — Create lab directory structure (see "Lab Directory Structure" below), generate scaffolding using the `lab-scaffolder` agent
7. **Content** — Write per-language `COURSE.{locale}.md` files inside EACH phase's lab directory (see "Content Writing Guide" and "Multi-Language Content" below)
8. **Website** — Generate interactive learning site using the `course-site-generator` skill

Always start from Step 1 (Research) unless the user has already provided sufficient context.

### Scope Interview Additions

During the Scope Interview, confirm TWO additional parameters:

| Parameter | Question | Default |
|---|---|---|
| **Content Languages** | Which languages for content? (e.g., zh-TW, zh-CN, en) | User's language only |
| **Writing Style** | Which writing style? (geektime / textbook / workshop) | `geektime` for beginner/intermediate |

Read `references/content-writing-style.md` for the full style profile definitions. Apply the chosen style's rules to ALL content generation.

## Step 0: Topic Research

**Before designing anything, you MUST research the course topic.** Do not rely solely on what the user provides or your training data — actively search for current, authoritative information.

### Research Process

1. **Web search** — Search for the topic using multiple queries:
   - `"{topic}" best practices 2024 2025` — current state of the art
   - `"{topic}" tutorial curriculum syllabus` — existing educational materials
   - `"{topic}" architecture design patterns` — system decomposition approaches
   - `"{topic}" common mistakes beginners` — what students struggle with
   - `"{topic}" official documentation` — authoritative primary sources

2. **Read key sources** — Fetch and read the top 3-5 results from each search. Focus on:
   - Official documentation and guides (API docs, framework docs)
   - Well-regarded tutorials and courses (university courses, official tutorials)
   - Architecture and design pattern articles
   - Blog posts from practitioners with real experience

3. **Synthesize findings** — Before proceeding to scope/architecture, compile:
   - **Core concepts**: What are the fundamental building blocks of this topic?
   - **Layered decomposition**: How does the system naturally decompose into layers?
   - **Learning path**: What order makes pedagogical sense (prerequisites, dependencies)?
   - **Key references**: What are the must-read resources for students?
   - **Common pitfalls**: What do beginners consistently get wrong?
   - **Current best practices**: What does the industry recommend today (not 3 years ago)?

4. **Combine with user input** — If the user provided reference materials, articles, URLs, or specific requirements:
   - Read ALL provided materials thoroughly
   - Use them as the **primary source of truth** for the course direction
   - Supplement with your research to fill gaps, add depth, and find references
   - If user materials conflict with your research, prefer the user's direction but flag the difference

### Research Output

After research, briefly share your findings with the user before proceeding:
- "Based on my research, here's what I found about {topic}..."
- Key architectural patterns discovered
- Suggested layered decomposition
- Notable references that should be included
- Any surprises or important nuances

This ensures the user can validate the direction before you invest effort in generating content.

## Lab Directory Structure

**CRITICAL**: Every course MUST use this exact directory layout. This is not optional.

```
labs/
├── shared/                          # Cross-phase utilities (testing helpers, etc.)
│   ├── __init__.py
│   └── testing_utils.py
├── phase_0_{name}/                  # Convention: phase_{N}_{short_name}
│   ├── COURSE.zh-TW.md             # ← Per-language course documents (see "Multi-Language Content")
│   ├── COURSE.zh-CN.md             # ← Same structure, different language
│   ├── COURSE.en.md                # ← One file per content language
│   ├── README.md                    # Lab instructions, difficulty ratings, suggested order
│   ├── pyproject.toml               # Python package definition (or package.json for TS)
│   ├── conftest.py                  # Shared pytest fixtures
│   ├── phase_0/                     # Student code package (phase_{N}/)
│   │   ├── __init__.py
│   │   ├── types.py                 # Type definitions — PROVIDED, students don't modify
│   │   ├── {module_a}.py            # Student implementation — contains TODOs
│   │   ├── {module_b}.py            # Student implementation — contains TODOs
│   │   ├── sample_{x}.py            # Sample/helper code — PROVIDED
│   │   └── cli.py                   # CLI entry point — PROVIDED
│   ├── tests/                       # Test suite — PROVIDED, students don't modify
│   │   ├── __init__.py
│   │   ├── test_lab1_{module_a}.py  # Tests ordered: simple → complex
│   │   ├── test_lab2_{module_b}.py
│   │   └── test_lab3_{module_c}.py
│   └── scripts/
│       └── grade.py                 # Auto-grading script with visual progress bars
├── phase_1_{name}/                  # Same structure for each phase
│   ├── COURSE.zh-TW.md             # (one per content language)
│   ├── README.md
│   ├── pyproject.toml
│   ├── conftest.py
│   ├── phase_1/
│   ├── tests/
│   └── scripts/
├── phase_2_{name}/
├── phase_3_{name}/
├── phase_4_{name}/
└── phase_5_{name}/
```

### Naming Conventions

| Item | Convention | Example |
|---|---|---|
| Phase directory | `phase_{N}_{short_name}` | `phase_0_llm_core`, `phase_1_tool_system` |
| Student code package | `phase_{N}/` | `phase_0/`, `phase_1/` |
| Test files | `test_lab{K}_{module}.py` | `test_lab1_client.py`, `test_lab2_tools.py` |
| Student files | descriptive module name | `client.py`, `tools.py`, `context.py` |
| Provided files | `types.py`, `sample_*.py`, `cli.py` | `types.py`, `sample_tools.py`, `cli.py` |

### File Categories

| Category | Location | Students Modify? | Contains |
|---|---|---|---|
| COURSE.{locale}.md | `phase_N_{name}/COURSE.{locale}.md` | No (read-only reference) | Concepts, diagrams, pseudocode, references (one per language) |
| README.md | `phase_N_{name}/README.md` | No | Lab instructions, difficulty, setup |
| Types | `phase_N/types.py` | No | All type definitions, dataclasses, enums |
| Student code | `phase_N/{module}.py` | YES (TODOs here) | Function signatures, docstrings, TODO markers, HINTs |
| Tests | `tests/test_lab{K}_{module}.py` | No | Mocked tests, assertions, edge cases |
| Grading | `scripts/grade.py` | No | Auto-grading with progress bars |
| CLI/Entry | `phase_N/cli.py` | No | Interactive entry point |
| Helpers | `phase_N/sample_*.py` | No | Pre-built tools, fixtures, utilities |

### Multi-Language Content (COURSE.{locale}.md)

**Every phase directory MUST contain a `COURSE.{locale}.md` file for EACH content language specified in the scope.**

If the user requested `zh-TW`, `zh-CN`, and `en`, then each phase directory must have:

```
labs/phase_0_llm_core/
├── COURSE.zh-TW.md    ← Traditional Chinese
├── COURSE.zh-CN.md    ← Simplified Chinese
├── COURSE.en.md       ← English
```

#### Rules for multi-language COURSE files:

1. **Same structure, different language** — All locale files for a phase share the identical section structure, examples, diagrams, and code. Only the prose language differs.
2. **Code stays in English** — Code blocks, variable names, and CLI commands are identical across all locales. Only comments may be translated.
3. **Primary locale first** — Write the primary locale (usually the user's language) first. Then generate the other locales based on it.
4. **Technical terms** — Use the standard localized term for each language (e.g., "注意力機制" in zh-TW, "注意力机制" in zh-CN, "Attention Mechanism" in en). Do NOT transliterate.
5. **Naming convention** — Always use `COURSE.{locale}.md`, never bare `COURSE.md`. The locale suffix is mandatory.

#### Generation workflow:

```
Step 1: Write COURSE.zh-TW.md (or whatever the primary locale is)
         ↓ same structure, translated prose
Step 2: Generate COURSE.zh-CN.md
         ↓ same structure, translated prose
Step 3: Generate COURSE.en.md
```

The `course-site-generator` skill reads these per-language files directly — NO hardcoded translations in frontend code needed.

### Content Quality Standard

Each COURSE.{locale}.md must meet the full quality standard described in the "Content Writing Guide" section below AND the chosen writing style profile from `references/content-writing-style.md`. A COURSE file that is just an outline or summary is NOT acceptable — it must be a complete teaching document with:
- Phase overview with ASCII architecture diagram and mental model
- Deep concept lessons with diagrams, tables, and contextual code examples
- Lab implementation guides with pseudocode and common mistakes
- Integration section with try-it-out examples
- Review with summary table + completed module diagram
- Three-tier references (必讀 / 深入閱讀 / 擴展思考)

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

## Content Writing Guide — COURSE.{locale}.md Quality Standard

Every `COURSE.{locale}.md` must meet the quality bar defined by the chosen **writing style profile** (see `references/content-writing-style.md`).

**IMPORTANT**: Before writing any content:
1. Read `references/content-writing-style.md` and apply the chosen style profile (default: `geektime`)
2. Study the lab source code for this phase — understand every TODO's requirements
3. Distill genuine insights, not paraphrased definitions

### COURSE.{locale}.md Document Structure

Each phase's COURSE.{locale}.md must follow this exact structure with all sections:

```
## N.0 Phase 導讀：為什麼從這裡開始？
  ### 你在構建什麼
    - Motivational framing: connect to the real product (e.g., "Claude Code does X...")
    - List 3-5 specific capabilities students will implement
    - ASCII architecture diagram of the module being built
  ### 心智模型
    - THE key mental model for this phase (e.g., "conversation is a growing array")
    - Complete code example showing the real data structure
    - 3 numbered takeaways from the mental model
    - Map takeaways to corresponding labs

## N.1 概念課：[Core Concept 1]
  ### [Sub-concept A]
    - Deep explanation with ASCII diagrams
    - Code examples showing real API structures
    - Tables comparing options/behaviors
  ### [Sub-concept B] ...
  ### [Sub-concept C] ...

## Lab K：[Lab Title]
  ### 學習目標 — 3-5 bullet points
  ### 前置知識 — Prerequisites with mini-examples if needed
  ### 核心概念 — Deep dive into the key technique (e.g., exponential backoff)
    - ASCII diagram showing the concept visually
    - Code example of the technique in isolation
    - Table of edge cases / error conditions
  ### Lab K 實戰指引
    #### Step 1: `function_name()` — Brief description
      - Input/Output signature
      - Pseudocode (numbered steps, concrete operations)
      - Common mistakes section
    #### Step 2: ...
    #### Step N: (⭐⭐⭐ for hard ones)
  ### 測試你的實現
    - Exact pytest/test command
    - Note: tests use mocks, no API key needed

## N.2 概念課：[Core Concept 2]
  ... (same depth as N.1)

## Lab K+1：...

## N.M 整合：啟動你的 [artifact]
  - Exact commands to run the integrated system
  - 5+ concrete things to try (with example inputs/outputs)
  - Grading script command and expected output (with visual progress bars)

## N.N 回顧與展望
  ### 你在這個 Phase 學到了什麼
    - Summary TABLE: | 概念 | 你學到的 | 為什麼重要 |
  ### 你構建了什麼
    - ASCII architecture diagram of the completed module
  ### 下一步：Phase N+1 預告
    - 3-4 bullet points previewing next phase

## 參考資料
  ### 必讀 (2-3 items with URLs)
  ### 深入閱讀 (2-3 items with URLs)
  ### 擴展思考 (2-3 thought-provoking questions with hints)
```

### Content Quality Requirements

#### 1. ASCII Diagrams — Every major concept must have one

Architecture diagrams:
```
┌─────────────────────────────────────────────┐
│              Augmented LLM                  │
│   ┌───────────┐  ┌──────┐  ┌────────────┐  │
│   │ Retrieval │  │ Tools │  │   Memory   │  │
│   └─────┬─────┘  └──┬───┘  └─────┬──────┘  │
│         └───────────┼────────────┘          │
│              ┌──────┴──────┐                │
│              │   LLM Core  │                │
│              └─────────────┘                │
└─────────────────────────────────────────────┘
```

Data flow diagrams:
```
Round 1:
┌────────┐     messages + tools      ┌─────┐
│  Your  │ ──────────────────────→  │     │
│  Code  │                          │ LLM │
│        │ ←──────────────────────  │     │
└────────┘    stop_reason: tool_use  └─────┘
```

Resource layout diagrams:
```
┌─────────────────────── 200K Context Window ───────────────────────┐
│  ┌──────────────┐ ┌────────────────┐ ┌───────────────────────┐    │
│  │ System Prompt │ │ Tool Schemas   │ │   Messages History    │    │
│  │ (~500 tokens) │ │ (~2000 tokens) │ │  (grows over time!)   │    │
│  └──────────────┘ └────────────────┘ └───────────────────────┘    │
└───────────────────────────────────────────────────────────────────┘
```

State/process diagrams:
```
Before:  [msg1, msg2, msg3, msg4, msg5, msg6, msg7, msg8]
After:   [msg1, ──────── dropped ────────, msg6, msg7, msg8]
                                              ↑
                                      keep last N messages
```

#### 2. Tables — For comparisons, error catalogs, summaries

Behavior tables with actionable "what to do" column:
```
| stop_reason | 含義 | 你該怎麼做 |
|---|---|---|
| end_turn | LLM done | Show reply to user |
| tool_use | LLM wants tool | Execute tool → send result → call API again |
| max_tokens | Hit limit | Increase max_tokens or continue |
```

Error classification tables:
```
| HTTP Status | 含義 | 可重試？ |
|---|---|---|
| 400 | Bad Request | ❌ Code bug |
| 429 | Rate Limited | ✅ Wait + retry |
| 500 | Server Error | ✅ Might be transient |
```

Phase review summary tables:
```
| 概念 | 你學到的 | 為什麼重要 |
|---|---|---|
| Messages API | Request/response, roles, content blocks | Foundation for all LLM apps |
| Tool Use | Define, register, execute, loop | Agent's core: operating the external world |
```

#### 3. Code Examples — Always in context, never abstract

```python
# ❌ Too abstract
def process(data): ...

# ✅ Concrete with real data structures and comments explaining WHY
# When user says "read app.py", LLM returns this structure:
{
  "role": "assistant",
  "content": [
    { "type": "text", "text": "Let me read this file." },
    { "type": "tool_use", "id": "toolu_01A", "name": "read_file",
      "input": { "path": "/src/app.py" } }
  ]
}
# Your code: parse tool_use → execute tool → send result back → call API again
```

Show the **complete data flow** — not just the function, but the data going in and coming out, with intermediate states:

```python
# Initial state
messages = [
  Message(role="user", content="Read app.py")
]

# After Round 1: LLM responds with tool_use
messages = [
  Message(role="user", content="Read app.py"),
  Message(role="assistant", content=[...tool_use...]),   # ← appended
]

# After tool execution: add tool result
messages = [
  Message(role="user", content="Read app.py"),
  Message(role="assistant", content=[...tool_use...]),
  Message(role="user", content=[ToolResultBlock(...)]),   # ← appended
]
```

#### 4. Lab Implementation Guides — Pseudocode + Common Mistakes

Every lab TODO needs a detailed implementation guide in the COURSE.md:

```
#### Step 3: `tool_use_loop()` — Core Loop ⭐⭐⭐

This is the most important function in this phase. It's the embryo of an Agent.

Input/Output:
  messages: list[Message]  — initial conversation
  → returns: {"response": LLMResponse, "messages": list[Message]}

Pseudocode:
  messages = list(initial_messages)
  for iteration in range(max_iterations):
      response = client.create_message(messages, options)
      if on_iteration: on_iteration(iteration, response)
      if response.stop_reason == "end_turn":
          messages.append(Message(role="assistant", content=response.content))
          return {"response": response, "messages": messages}
      if response.stop_reason == "tool_use":
          messages.append(Message(role="assistant", content=response.content))
          tool_results = executor.execute_all(response)
          messages.append(Message(role="user", content=tool_results))
  raise RuntimeError(f"Exceeded max iterations ({max_iterations})")

Common mistakes:
  1. Forgetting to append the final assistant message on end_turn
  2. Setting tool_result role to "assistant" instead of "user"
  3. Forgetting to pass system_prompt and tools to create_message
```

#### 5. Concept Depth — Quantitative examples

Don't just say "context grows over time." Show the math:

```
A medium-complexity coding task:

  User instruction:          ~100 tokens
  System prompt:            ~500 tokens
  Tool definitions:         ~2,000 tokens
  ──────────────────────
  Fixed overhead:           ~2,600 tokens

  Per tool use round:
    LLM thinking + tool call:  ~200 tokens
    Tool result (file content): ~1,000 tokens  ← biggest factor
    LLM analysis:             ~300 tokens
  ──────────────────────
  Per round growth:           ~1,500 tokens

  After 10 rounds:   ~17,600 tokens
  After 50 rounds:   ~77,600 tokens   ← approaching half
  After 100 rounds:  ~152,600 tokens  ← almost full
```

#### 6. References — Three tiers, always with URLs

```
## 參考資料

### 必讀 (Required reading — 2-3 items)
1. [Official API Docs](https://...) — What it covers
2. [Key Blog Post](https://...) — Why it matters

### 深入閱讀 (Deep dive — 2-3 items)
3. [Technical Deep Dive](https://...) — Specific aspect
4. [Best Practices](https://...) — Practical guidance

### 擴展思考 (Thought questions — 2-3 with hints)
- "If context window were infinite, would we still manage it?" (Hint: cost and latency)
- "What's the difference between tool_use_loop and agent_loop?" (Hint: planning)
```

## Phase Roadmap Structure

### Design Prototype: `course-roadmap.jsx`

The file `templates/website-template/course-roadmap.jsx` is the **original design prototype** for the interactive course roadmap. It's the single-file React component (714 lines) that defines the visual language: dark theme, phase cards, architecture diagram, and design principles.

When generating the `phases.ts` data file for the website, the data **MUST** follow this exact TypeScript interface (derived from the prototype's PHASES array):

```typescript
interface Phase {
  id: number;
  week: string;        // e.g., "WEEK 1-2"
  duration: string;    // e.g., "2 weeks · 4 labs"
  title: string;       // Chinese title
  subtitle: string;    // English subtitle
  icon: string;        // Single emoji
  color: string;       // Phase color, e.g., "#E8453C"
  accent: string;      // Accent color, e.g., "#FF6B5E"
  goal: string;        // One-sentence goal
  concepts: string[];  // 4-6 concept bullets
  readings: string[];  // 2-3 reference titles
  deliverable: {
    name: string;      // Artifact name
    desc: string;      // One-paragraph description
    acceptance: string[]; // 4-6 testable acceptance criteria
  };
}
```

The architecture layers and design principles must also follow the prototype:

```typescript
// ARCHITECTURE array — stacked layers, top = highest
interface ArchLayer {
  layer: number;
  label: string;       // "Layer N · Name"
  color: string;
  modules: string[];   // Module tags
  phase: string;       // "Phase N"
}

// PRINCIPLES array — numbered design principles
interface Principle {
  num: string;         // "01" - "05"
  title: string;
  desc: string;
}
```

### Phase Metadata Requirements

Each phase in the roadmap should contain all fields from the Phase interface above. Here's the YAML equivalent for course design:

```yaml
phase:
  id: 0
  week: "WEEK 1-2"
  duration: "2 weeks · 4 labs"
  title: "中文標題"
  subtitle: "English Subtitle"
  icon: "🔧"
  color: "#E8453C"
  accent: "#FF6B5E"
  goal: "One sentence: what students can do after this phase"
  concepts:
    - "Concept 1 with brief detail"
    - "Concept 2 with brief detail"
    - "Concept 3 with brief detail"
    - "Concept 4 with brief detail"
  readings:
    - "Reading 1 title"
    - "Reading 2 title"
  deliverable:
    name: "artifact-name"
    desc: "What it does in one paragraph"
    acceptance:
      - "Specific, testable criterion 1"
      - "Specific, testable criterion 2"
      - "Specific, testable criterion 3"
      - "Specific, testable criterion 4"
```

Use the phase color palette from the design prototype:
| Phase | Color | Accent |
|-------|-------|--------|
| 0 | `#E8453C` | `#FF6B5E` |
| 1 | `#D97706` | `#F59E0B` |
| 2 | `#059669` | `#34D399` |
| 3 | `#7C3AED` | `#A78BFA` |
| 4 | `#2563EB` | `#60A5FA` |
| 5 | `#DC2626` | `#F87171` |

## Generate `course-roadmap.jsx`

**After defining the Phase Roadmap (Step 4) and before generating labs**, you MUST create a `course-roadmap.jsx` file at the project root. This is a **standalone single-file React prototype** — a self-contained, runnable component that serves as the design prototype for the entire course website.

### Why generate this file?

- It's the **first visual artifact** — the user can open it immediately to see the course structure
- It's the **authoritative data source** — PHASES, ARCHITECTURE, PRINCIPLES are all defined here with real content
- It's the **design spec** for the website — `CourseRoadmap.tsx` and `phases.ts` are derived from it
- It can run standalone with just React (no build tooling needed for quick preview)

### File structure

Follow the exact pattern from `templates/website-template/course-roadmap.jsx`:

```jsx
import { useState } from "react";

// ─── Data ─────────────────────────────────────────────
const PHASES = [
  {
    id: 0, week: "Phase 0", duration: "Week 1-2",
    title: "...", subtitle: "...",
    icon: "⬡", color: "#E8453C", accent: "#FF6B5E",
    goal: "...",
    concepts: ["...", "...", "..."],
    readings: ["...", "..."],
    deliverable: { name: "...", desc: "...", acceptance: ["...", "..."] },
  },
  // ... one entry per phase (typically 4-6 phases)
];

const ARCHITECTURE = [
  { layer: N, label: "Layer N · Name", color: "...", modules: ["...", "..."], phase: "Phase N" },
  // ... top layer first, bottom layer last
];

const PRINCIPLES = [
  { num: "01", title: "...", desc: "..." },
  // ... typically 5 principles
];

// ─── Component ────────────────────────────────────────
export default function CourseRoadmap() {
  // ... identical UI to templates/website-template/course-roadmap.jsx
  // Three tabs: Roadmap, Architecture, Principles
  // Expandable phase cards with all inline styles
}
```

### Requirements

1. **All data must be real** — Use the actual course content from your research and roadmap design, not placeholders
2. **Follow the prototype exactly** — Copy the component logic and inline styles from `templates/website-template/course-roadmap.jsx`, only change the data (PHASES, ARCHITECTURE, PRINCIPLES)
3. **Output path**: `course-roadmap.jsx` at the project root
4. **Self-contained**: No external imports except React — all styles are inline, all data is hardcoded in the file
5. **Content language**: Match the user's preferred language for data content (Chinese for Chinese users, English for English users, etc.)

## Project README

**Every course repository MUST have a `README.md` at the project root.** This is the first thing users see on GitHub. Generate it after the labs and website are complete.

### Required Sections

```markdown
# {Course Title}

{One-paragraph description: what this course teaches, what you'll build, what tech stack}

**[Online Course Website]({GitHub Pages URL})**

## Course Overview
{Table: Phase | Topic | Key Concepts — one row per phase}

## Quick Start
{Clone, install deps, run a lab, run website locally}

## Project Structure
{Directory tree with comments explaining each directory}

## Tech Stack
{Languages, frameworks, tools for both labs and website}

## Course Design Philosophy
{3-5 numbered principles: bottom-up, concepts-first, scaffold-not-answer, etc.}

## References
{3-5 key reference materials with URLs}

## License
{License type}
```

### Rules
- GitHub Pages URL follows pattern: `https://{username}.github.io/{repo-name}/`
- Quick Start must include both lab usage AND website local dev commands
- Project structure should show actual directory names, not placeholders
- Keep it concise — README is an entry point, not the course itself

## Reference Files

Read these for detailed guidance on specific aspects:

- `../../references/course-design-process.md` — Full step-by-step methodology with examples
- `../../references/lab-patterns.md` — Language-specific scaffolding patterns and templates
- `../../references/content-writing-style.md` — Writing style profiles (geektime, textbook, workshop). **Read this before writing any COURSE content.**

Use the `lab-scaffolder` agent (in `../../agents/lab-scaffolder.md`) when generating actual lab code.
