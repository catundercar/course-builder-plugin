---
name: course-architecture
description: "Design bottom-up layered architecture for engineering courses. Use when the user wants to decompose a technical topic into teachable phases, map system components to course phases, define layer dependencies, or plan the overall structure of a multi-phase engineering curriculum. Triggers on: 'what phases should this course have', 'how to structure this course', 'design the architecture for teaching X', 'break this topic into phases'."
---

# Course Architecture Skill

Design the layered system architecture that forms the backbone of an engineering practicum course.

## Core Principle: Bottom-Up Layers

The final artifact students build decomposes into layers. Map each layer to one course phase:

```
Layer N · Top Interface      → Phase N (final phase)
   ...
Layer 2 · Middle Component   → Phase 2
Layer 1 · Lower Component    → Phase 1
Layer 0 · Foundation         → Phase 0 (first phase)
```

**Rules:**
- Each layer is independently functional and testable
- Upper layers depend only on layers below — never the reverse
- Layer 0 has zero dependencies on other course components
- Each layer maps to exactly one phase

## Process

### Step 1: Identify Components

List all major technical components of the final artifact. Ask:
- What are the distinct subsystems?
- What does each subsystem do?
- What data does it produce/consume?

### Step 2: Arrange by Dependency

Sort components: if A needs B, then B is a lower layer. Draw the dependency graph, then linearize it bottom-up.

### Step 3: Validate Architecture

Check each layer:
- [ ] Can be implemented and tested without any upper layers?
- [ ] Has a clear, runnable deliverable at the end?
- [ ] Contains a focused learning objective (not too broad, not too narrow)?
- [ ] 2-week scope for student implementation?

### Step 4: Define Data Flow

Document how data flows between layers — this becomes the integration story for later phases.

## Output Format

```yaml
architecture:
  topic: "What students are building"
  layers:
    - id: 0
      name: "Component Name"
      phase: "Phase 0"
      weeks: "Week 1-2"
      depends_on: []
      deliverable: "What students have after this phase"
    - id: 1
      name: "Component Name"
      phase: "Phase 1"
      weeks: "Week 3-4"
      depends_on: [0]
      deliverable: "What students have after this phase"
```

## Examples

**AI Agent:**
```
Layer 4 · CLI Interface    → Phase 4
Layer 3 · Agent Core       → Phase 3
Layer 2 · Workflow Engine  → Phase 2
Layer 1 · Tool System      → Phase 1
Layer 0 · LLM Core         → Phase 0
```

**Database Engine:**
```
Layer 4 · SQL Interface    → Phase 4
Layer 3 · Query Planner    → Phase 3
Layer 2 · Index Manager    → Phase 2
Layer 1 · Buffer Pool      → Phase 1
Layer 0 · Storage Engine   → Phase 0
```

**Compiler:**
```
Layer 3 · Code Generator   → Phase 3
Layer 2 · Type Checker     → Phase 2
Layer 1 · Parser           → Phase 1
Layer 0 · Lexer            → Phase 0
```

After completing architecture design, use the `course-builder` skill for full phase roadmap and lesson content, or `lab-design` for lab scaffolding.
