# Content Writing Style — Reference Guide

This reference defines **writing style profiles** for course content. The course-builder skill references this guide when generating COURSE.md files. Different courses can use different style profiles.

## How to Use This Reference

1. During the **Scope Interview** (Step 1), ask the user which writing style to use
2. If the user doesn't specify, default to the `geektime` style for beginner/intermediate courses
3. Apply the chosen style's rules when writing ALL COURSE.md content
4. The style affects prose, structure, and tone — NOT the technical accuracy or lab scaffolding

---

## Style Profile: `geektime` (场景驱动对话风格)

**Best for**: Beginner-to-intermediate audiences, courses where accessibility matters more than brevity.

**Characteristics**: Conversational tone, scenario-driven openings, follow-the-example narrative, genuine instructor insights. Inspired by the best Chinese technical column writing traditions.

### 1. Study Before Write（先學後寫）

Before generating any technical content, you MUST:
- Read related lab source code; understand every TODO's concrete requirements
- Distill a **one-sentence insight** for each concept (not a restated definition)
- Find one **end-to-end example** that threads through the entire lesson (e.g., "Hello, world" walking through the full GPT pipeline)

**Banned**: Generating content without studying the source code first.
**Banned**: "Instructor insights" that are merely paraphrased definitions.

### 2. Narrative Structure（敘事結構）

Every lesson MUST follow this structure:

```
Opening: Scene-driven entry (question / story / reader experience)
  ❌ "本文介紹了 X 的原理"
  ❌ "X 是一種用於 Y 的技術"
  ✅ "你有沒有想過，當你在 ChatGPT 裡打字..."
  ✅ "假設你有一個 7B 參數的模型..."

Body: Each concept follows WHY → WHAT → HOW → INSIGHT
  1. WHY — Why do we need this? (problem-driven)
  2. WHAT — What does it do? (follow the example)
  3. HOW — How to implement? (code + comments)
  4. INSIGHT — Instructor's genuine insight (💡)

Ending: Thought question (🤔)
  ✅ Open-ended, provokes 5+ minutes of thinking
  ✅ Hints at direction but gives no answer
  ✅ Connects to the next lesson
```

### 3. Tone Rules（語氣規則）

- Address reader as「你」
- Conversational tone — like a senior engineer explaining to a junior
- Average sentence length < 25 characters (Chinese)
- Max 4 sentences per paragraph
- First occurrence of a technical term gets a Chinese explanation
- Analogies must come from **daily life** (e.g., 傳話遊戲、直達電梯、接龍遊戲), NOT from other technical domains

### 4. Content Rules（內容規則）

- Every abstract concept MUST be followed by a concrete example
- Code blocks ≤ 15 lines; split longer blocks with explanations between them
- Before any formula appears, explain the intuition in plain text first
- Priority: diagrams > tables > lists > plain text
- Comparison tables (e.g., RNN vs Transformer, Full FT vs LoRA) are needed in nearly every lesson
- ASCII flow diagrams showing how data moves through the system

### 5. Banned Patterns（禁止模式）

- "本文將介紹..."
- "眾所周知..."
- "顯然..." / "不難看出..."
- Abstract definitions without concrete examples
- More than 3 consecutive bullet points without explanation
- Instructor insights that merely restate a definition

### 6. Required Elements Checklist（必備元素）

Every lesson MUST contain:
- [ ] Scene-driven opening (question / story / experience)
- [ ] At least one end-to-end concrete example
- [ ] At least one ASCII flow diagram or data flow diagram
- [ ] At least one comparison table
- [ ] Every concept has a WHY (why do we need this?)
- [ ] At least one 💡 Instructor Insight (genuine understanding, not definition)
- [ ] One 🤔 Thought Question (at the end)
- [ ] 3+ references with URLs
- [ ] Exercise hints and pseudocode

---

## Style Profile: `textbook` (教科書风格)

**Best for**: Advanced audiences, reference courses, academic settings.

Uses the existing COURSE.md structure from the course-builder skill as-is: formal tone, definition-first, systematic coverage. No scene-driven openings or thought questions required. Focus on completeness and precision.

---

## Style Profile: `workshop` (工作坊风格)

**Best for**: Short-form workshops (1-2 days), hackathon-style events.

- Minimal prose, maximum hands-on
- Every concept introduced via a live-coding exercise
- "Follow along" style — show the result first, then explain why
- Time-boxed sections (each concept = 20-30 min)
- No thought questions; use pair-programming challenges instead

---

## Adding New Styles

To add a new style profile:
1. Add a new section to this file following the same format
2. Define: best audience, tone rules, structural requirements, banned patterns, and required elements
3. The course-builder skill will reference the profile by name during content generation
