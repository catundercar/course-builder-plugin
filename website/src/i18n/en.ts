export const en: Record<string, string> = {
  // Header
  "header.badge": "Claude Code Plugin",
  "header.title": "Course Builder",
  "header.subtitle1": "Generate complete engineering practicum courses for any technical topic.",
  "header.subtitle2": "MIT Lab model · Auto-grading · TypeScript / Python / Go / Rust",

  // Tabs
  "tab.overview": "Overview",
  "tab.principles": "Design Principles",
  "tab.commands": "Commands",
  "tab.languages": "Languages",

  // Overview tab
  "overview.desc": "Course Builder generates professional engineering practicum courses from scratch: phased roadmaps, in-depth lesson content, lab scaffolding, automated tests and grading.",
  "overview.components": "Components",
  "overview.deliverables": "Deliverables",
  "overview.deliverable.1": "Architecture Diagram — layered system, each layer = one phase",
  "overview.deliverable.2": "Phase Roadmap — concepts, readings, and deliverables per phase",
  "overview.deliverable.3": "COURSE.md — deep concept explanations, diagrams, mental models",
  "overview.deliverable.4": "Lab Scaffolding — skeleton code with TODO markers",
  "overview.deliverable.5": "Test Suite — mock-based, defines expected behavior",
  "overview.deliverable.6": "Grading Script — visual progress report",

  // Components
  "comp.createCourse.type": "Command",
  "comp.createCourse.desc": "Full course creation workflow. Provide a topic and the plugin walks through: scope → architecture → roadmap → lesson content → lab scaffolding.",
  "comp.createLab.type": "Command",
  "comp.createLab.desc": "Generate lab code for a specific phase of an existing course (student files + test suite + grading script).",
  "comp.deployWebsite.type": "Command",
  "comp.deployWebsite.desc": "Deploy the course website to GitHub Pages / Vercel / Netlify, generating CI/CD config automatically.",
  "comp.courseBuilder.type": "Skill",
  "comp.courseBuilder.desc": "Core methodology skill: bottom-up architecture, MIT lab model, 6 course design principles.",
  "comp.labScaffolder.type": "Agent",
  "comp.labScaffolder.desc": "Specialist subagent for generating lab scaffolding code. Supports TypeScript, Python, Go, and Rust.",

  // Principles tab
  "principles.desc": "6 battle-tested course design principles, applicable to any engineering discipline.",
  "principle.1.title": "Bottom-Up Layered Architecture",
  "principle.1.desc": "The final artifact students build decomposes into layers by dependency order. Each layer is independently testable and maps to one phase. Upper layers depend on lower layers, but lower layers have no knowledge of upper layers.",
  "principle.2.title": "Concepts Before Code",
  "principle.2.desc": "Every lab is preceded by a concept lesson explaining the why before the how. Includes mental models, ASCII diagrams, common pitfalls, and a bridge to the lab.",
  "principle.3.title": "Scaffold the Framework, Not the Answer",
  "principle.3.desc": "Provide all type definitions, integration glue, and helper utilities. Students implement only the core algorithms and key design decisions — the actual learning targets.",
  "principle.4.title": "Tests Define the Contract",
  "principle.4.desc": "Tests are the specification. Students read tests to understand expected behavior. Tests use mocks, ordered simple to complex, with descriptive names, runnable with one command.",
  "principle.5.title": "Progressive Difficulty",
  "principle.5.desc": "Rate each phase's labs by difficulty (⭐ to ⭐⭐⭐). Suggest an order that builds up — simpler functions first, then functions that depend on them.",
  "principle.6.title": "Runnable at Every Phase",
  "principle.6.desc": "After completing each phase, students have something that runs — not just passing tests, but a visible, interactive artifact. Creates a sense of progress and makes debugging easier.",

  // Commands tab
  "commands.desc": "Three slash commands covering the full workflow from course creation to website deployment.",
  "cmd.usage": "Usage",
  "cmd.example": "Example",
  "cmd.createCourse.desc": "Create a complete engineering course from scratch. The plugin walks through scope confirmation, architecture design, roadmap, lesson content, and lab scaffolding.",
  "cmd.createCourse.example": "/create-course AI coding agent based on Anthropic's Building Effective Agents",
  "cmd.createLab.desc": "Generate lab code for a specific phase of an existing course. Requires an existing course roadmap.",
  "cmd.createLab.example": "/create-lab Phase 2 of the distributed systems course — Raft consensus",
  "cmd.deployWebsite.desc": "Deploy the course website to the specified platform. Generates CI/CD config and checks vite.config.ts base path.",
  "cmd.deployWebsite.example": "/deploy-website github-pages",

  // Languages tab
  "languages.desc": "Complete lab scaffolding templates for four languages, including project structure, test framework, and TODO/HINT patterns.",
  "lang.ts.name": "TypeScript / JavaScript",
  "lang.ts.test": "Vitest",
  "lang.ts.pkg": "npm + package.json",
  "lang.ts.run": "npm test",
  "lang.ts.features": "ES Modules · strict tsconfig · tsx dev",
  "lang.py.name": "Python",
  "lang.py.test": "pytest",
  "lang.py.pkg": "pyproject.toml",
  "lang.py.run": "python -m pytest",
  "lang.py.features": "dataclass types · fixtures · conftest.py",
  "lang.go.name": "Go",
  "lang.go.test": "testing (built-in)",
  "lang.go.pkg": "go.mod",
  "lang.go.run": "go test ./...",
  "lang.go.features": "table-driven tests · interface mocks",
  "lang.rust.name": "Rust",
  "lang.rust.test": "cargo test (built-in)",
  "lang.rust.pkg": "Cargo.toml",
  "lang.rust.run": "cargo test",
  "lang.rust.features": "#[cfg(test)] · doc tests · trait mocks",

  // Language switcher
  "lang.zhCN": "简中",
  "lang.zhTW": "繁中",
  "lang.en": "EN",

  // Install
  "install.title": "Install Plugin",
  "install.step1": "Clone locally",
  "install.step2": "Register in .claude/settings.json",
  "install.step3": "Type /create-course in any conversation",
};
