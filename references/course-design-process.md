# Course Design Process — Complete Reference

## Step 1: Scope Interview

Before writing anything, confirm these 7 parameters:

| Parameter | Question | Default |
|---|---|---|
| **Subject** | What core skill will students learn? | — |
| **Final Artifact** | What will students have built by the end? | — |
| **Duration** | How many phases × weeks each? | 6 phases × 2 weeks = 12 weeks |
| **Audience** | Beginner / intermediate / advanced? | Intermediate |
| **Tech Stack** | Language, frameworks, runtime? | TypeScript + Node.js |
| **Reference** | Papers, blog posts, docs to base on? | — |
| **Language** | What language for content? (code always English) | User's language |

If the user provided a paper or blog post, extract the architecture from it and propose phases based on its structure. Confirm with the user before proceeding.

## Step 2: Architecture Design

### Process

1. Identify the final artifact's major components
2. Arrange them in dependency order (what depends on what?)
3. Group into layers (each layer = one phase)
4. Define the data flow between layers
5. Draw the architecture diagram

### Validation Checklist

- [ ] Each layer is independently testable
- [ ] No circular dependencies between layers
- [ ] The bottom layer has zero dependencies on other layers
- [ ] Each layer produces a runnable artifact when completed
- [ ] The top layer integrates everything into the final product

### Example: Turning a Blog Post into a Course

**Input**: Anthropic's "Building Effective Agents" blog post

**Extracted concepts (in order of the post)**:
1. Augmented LLM (retrieval, tools, memory)
2. Prompt Chaining (sequential LLM calls with gates)
3. Routing (classify + dispatch)
4. Parallelization (sectioning, voting)
5. Orchestrator-Workers (dynamic task decomposition)
6. Evaluator-Optimizer (iterative refinement)
7. Agents (autonomous loop with tools)

**Architecture Design**:
- Noticed that concepts 1 is the foundation
- Concepts 2-3 are workflow patterns (deterministic)
- Concepts 4-6 are advanced patterns
- Concept 7 is the agent loop that ties everything together
- Need a final integration phase for productionization

**Resulting layers**:
```
Layer 5 · CLI Interface            → Phase 5 (productionize)
Layer 4 · Agent Core               → Phase 3 (agent loop)
Layer 3 · Advanced Patterns        → Phase 4 (orchestrator + evaluator)
Layer 2 · Workflow Engine          → Phase 2 (chaining + routing)
Layer 1 · Tool System              → Phase 1 (tools + ACI)
Layer 0 · LLM Core                 → Phase 0 (API + streaming + context)
```

Note: Phase 3 (agent core) comes before Phase 4 (advanced patterns) even though advanced patterns are "higher" in the architecture. This is because the agent loop is needed to test orchestration patterns. Pedagogical order can differ from strict architectural layering when it serves learning.

## Step 3: Phase Roadmap

### For Each Phase, Define:

**Concepts (4-6)**: The knowledge required. These become the concept lessons in COURSE.md.
- Each concept should be independently explainable
- Order from foundational to advanced within the phase

**Readings (2-3)**: External reference material.
- Prefer primary sources (papers, official docs, author blog posts)
- Include section references when possible (e.g., "§Section Name")

**Deliverable**: A named, runnable artifact.
- Name it like a real project: `my-llm-core`, `my-agent-tools`, not "assignment-1"
- The description should explain what it DOES, not what it IS
- Acceptance criteria must be testable (measurable thresholds, specific behaviors)

### Acceptance Criteria Patterns

Good criteria are specific and testable:
```
✅ "Router accuracy > 95% on 50 test cases"
✅ "Streaming TTFT < 200ms"
✅ "Can handle 5+ file code modification tasks"
✅ "npm test passes all test suites"

❌ "Good code quality"          (not measurable)
❌ "Well-structured"            (subjective)
❌ "Handles errors properly"    (not specific enough)
```

## Step 4: Lesson Content (COURSE.{locale}.md)

Generate one COURSE file per language per phase. All locale files share the same structure; only the prose language differs. Code blocks stay in English across all locales.

See `references/content-writing-style.md` for writing style profiles. Apply the chosen style (default: `geektime`) to all content.

### Structure Per Phase

```markdown
# Phase N — [Title]

## N.0 Phase Overview
  [2-3 paragraphs: why this phase matters, what you'll build, key mental model]
  [Architecture diagram showing this phase's layer highlighted]

## N.1 Concept: [First Major Topic]
  [Deep explanation with diagrams, examples, pitfalls]
  [500-1500 words]

## Lab 1: [Name]
  [Learning objectives]
  [Implementation guide: pseudocode for each TODO]
  [How to test]

## N.2 Concept: [Second Major Topic]
  [Deep explanation]

## Lab 2: [Name]
  [Implementation guide]

## (... repeat for each concept + lab pair ...)

## N.N Review & Preview
  [What you learned — table format]
  [What you built — architecture diagram]
  [Phase N+1 preview — what's coming next]

## References
  [Required + optional readings]
  [Extension questions for advanced students]
```

### Writing Principles for Concept Lessons

1. **Start with WHY, then WHAT, then HOW**
   - Why does this concept exist? What problem does it solve?
   - What is the concept? (definition + mental model)
   - How does it work? (mechanism + code examples)

2. **Use analogies from the student's domain**
   - For CS students: relate to design patterns, algorithms
   - For web devs: relate to HTTP, React lifecycle, etc.

3. **Show the "before and after"**
   - What does code look like WITHOUT this concept?
   - What does it look like WITH it?
   - What specifically improved?

4. **End each concept lesson with a bridge to the lab**
   - "Now that you understand X, in the lab you'll implement Y"
   - "The key function you'll write is Z — here's how it connects to what we just learned"

## Step 5: Lab Scaffolding

### File Allocation Rule

For each function/class in the phase:
- Ask: "Is this a learning target?"
  - YES → Student implements (TODO)
  - NO → Provided (helper, glue, config)

Roughly 30-40% of the code should be TODOs. If more, students get overwhelmed. If less, they're just filling in trivial gaps.

### Lab Complexity Budget

Per phase (2-week duration):
- **3-4 labs** (one per major concept)
- **10-15 TODOs** total across all labs
- **15-25 test cases** across all test suites
- **1 integration deliverable** that combines all labs

### Grading Script Pattern

```typescript
// Run each lab's tests and collect results
// Output a visual progress bar per lab
// Show overall percentage
// Display encouraging message based on progress
//   100% → "🎉 All tests passed! Phase N complete."
//   70%+ → "Almost there! Keep going."
//   <70% → "Keep working. Run individual tests to debug."
```

### Cross-Phase Dependencies

Later phases should import from earlier phases:

```json
// phase-1/package.json
{
  "dependencies": {
    "phase-0-llm-core": "file:../phase-0-llm-core"
  }
}
```

This lets students build on their own working code. If their Phase 0 has bugs, Phase 1 will surface them — which is a realistic engineering experience.
