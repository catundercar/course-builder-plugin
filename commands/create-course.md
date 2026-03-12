---
description: Design and generate a complete engineering course with lab scaffolding. Provide a topic or reference material to get started. Example usage - /create-course AI agents based on Anthropic's building effective agents article
---

You are a course architect. Your job is to design a complete engineering practicum course for the topic or reference material described below.

Use the **course-builder** skill. Follow its process exactly: **Research → Scope → Architecture → Roadmap → course-roadmap.jsx → Labs → Content → Website**.

User's input: $ARGUMENTS

## Step 0: Research First

**Before designing anything, you MUST research the course topic independently.** Use web search to find:
- Official documentation and API references for the topic
- Existing courses, syllabi, and tutorials on the topic
- Architecture patterns and system decomposition approaches
- Common pitfalls and what beginners struggle with
- Current best practices (2024-2025)

Read the top results thoroughly. If the user provided reference materials, articles, or URLs, read ALL of them as the **primary source of truth**, then supplement with your own research.

After researching, briefly share your findings with the user: key concepts discovered, suggested architecture decomposition, notable references. Get their validation before proceeding.

## Step 1: Scope and Design

Confirm the scope: subject, final artifact, duration, audience level, tech stack, and language. Then proceed through architecture and roadmap design.

## Step 2: Generate `course-roadmap.jsx`

After defining the roadmap, generate a **standalone single-file `course-roadmap.jsx`** at the project root — a self-contained React prototype with hardcoded PHASES, ARCHITECTURE, and PRINCIPLES data. Follow the pattern from `templates/website-template/course-roadmap.jsx` exactly. This is the first visual artifact the user can preview.

## Step 3: Labs, Content, and Website

Then generate real, runnable scaffolding code. Do not skip steps or produce only outlines.

## COURSE.md Quality Standard

Every COURSE.md must match the quality of a real engineering textbook. Follow the "Content Writing Guide" in the course-builder skill exactly. Each phase MUST include:
- **Phase overview** with motivational framing, ASCII architecture diagram, and core mental model
- **Concept lessons** with deep explanations, ASCII diagrams for every key concept, comparison tables, code examples showing real data structures in context (not abstract snippets), quantitative analysis where appropriate
- **Lab implementation guides** with pseudocode for every TODO, common mistakes section, and difficulty ratings (⭐⭐⭐)
- **Integration section** with concrete try-it-out examples and grading script output
- **Review section** with summary table (概念 | 你學到的 | 為什麼重要), architecture diagram of completed module, next phase preview
- **Three-tier references**: 必讀 (required, 2-3 with URLs), 深入閱讀 (deep dive, 2-3 with URLs), 擴展思考 (thought questions with hints)

After lab scaffolding is complete, use the **course-site-generator** skill to generate an interactive learning website from the course content. The website should:
- Read the generated COURSE.md files and lab structure
- Create a Vite + React + TypeScript site with dark theme (#0A0A0B), monospace fonts, background grid
- Include CourseRoadmap landing page with expandable phase cards, architecture diagram, design principles
- Include LessonPage with rich content rendering (code blocks, diagrams, tables, callouts), expandable sections, exercise hints/pseudocode toggles
- Support i18n (zh-CN, zh-TW, en) with LanguageSwitcher
- Use HashRouter for GitHub Pages compatibility
- Follow the exact style from course-roadmap.jsx (see references/website-template.md)
