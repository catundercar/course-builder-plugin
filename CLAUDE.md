# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

A multi-platform AI coding assistant plugin that generates engineering practicum courses with MIT-style lab scaffolding. It works across Claude Code, Cursor, Codex, and OpenCode. This is **not** a traditional application — it's a collection of markdown-based skills, commands, agents, and references that AI assistants consume to produce courses.

## Repository Architecture

The plugin follows a composable architecture with four component types that form a pipeline:

1. **Commands** (`commands/`) — User-invoked slash commands (e.g., `/course-builder:create-course`). These are entry points that delegate to skills/agents.
2. **Skills** (`skills/`) — Model-invoked capabilities triggered by natural language. Three skills compose together:
   - `course-builder` — Orchestrates the full workflow: Scope → Architecture → Roadmap → Content → Labs
   - `course-architecture` — Designs bottom-up layered architecture (each layer = one course phase)
   - `lab-design` — Generates TODO-pattern scaffolding, test suites, and grading scripts
3. **Agents** (`agents/lab-scaffolder.md`) — Specialist subagent spawned by skills to generate actual code files
4. **References** (`references/`) — Detailed methodology docs consumed by skills at runtime

The flow is: Command → Skill → Agent (for code generation), with References consulted throughout.

## Platform Manifests

Each platform has its own manifest format:
- `.claude-plugin/plugin.json` + `marketplace.json` — Claude Code
- `.cursor-plugin/plugin.json` — Cursor (points to `./skills/`, `./agents/`, `./commands/`)
- `.codex/INSTALL.md` and `.opencode/INSTALL.md` — Installation guides for those platforms

The root `plugin.json` is the canonical metadata file.

## Website

Interactive documentation site in `website/` — Vite + React + TypeScript with i18n (zh-CN, zh-TW, en).

```bash
cd website && npm install
npm run dev       # http://localhost:5173/course-builder-plugin/
npm run build     # outputs to website/dist/
```

The `base` path in `website/vite.config.ts` must match the GitHub repo name for GitHub Pages deployment. A workflow template is available at `templates/github-workflows/deploy-pages.yml`.

## Key Design Decisions

- All plugin content is **markdown** — no executable code in the plugin itself. The AI assistant interprets the markdown at runtime.
- Course content supports **bilingual patterns** — code is always English, prose follows the user's language preference (Chinese examples appear throughout the skill files).
- The core pedagogical model is **bottom-up layered architecture**: the final artifact decomposes into layers, each layer maps to one course phase, layers depend only on those below.
- Lab scaffolding targets 30-40% TODO code / 60-70% provided framework across TypeScript (Vitest), Python (pytest), Go (testing), and Rust (cargo test).
