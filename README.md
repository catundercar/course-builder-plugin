# Course Builder Plugin

Design and generate complete engineering practicum courses with MIT-style lab scaffolding for any technical topic.

## What It Does

This plugin helps you create hands-on engineering courses where students learn by building real systems. It automatically researches the topic, then produces:

- **Course Roadmap** — Phased curriculum with concepts, readings, and deliverables
- **`course-roadmap.jsx`** — Standalone single-file React prototype with visual roadmap, architecture diagram, and design principles
- **Lesson Content** — Deep concept explanations with diagrams and mental models
- **Lab Scaffolding** — Skeleton code with TODOs for students to implement
- **Test Suites** — Automated tests that define expected behavior
- **Grading Scripts** — Auto-grading with visual progress reports
- **Interactive Website** — Dark-theme React site with lesson navigation, expandable sections, code highlighting, and i18n

The LLM first researches the topic independently (web search for docs, tutorials, best practices), then combines findings with any user-provided materials to design an authoritative curriculum.

Works for any engineering discipline: AI/ML, systems programming, compilers, databases, web development, security, robotics, and more.

## Installation

### Claude Code

**From GitHub (recommended):**

```bash
# Add the marketplace
/plugin marketplace add catundercar/course-builder-plugin

# Install the plugin
/plugin install course-builder
```

**From local directory:**

```bash
claude --plugin-dir ./course-builder-plugin
```

### Cursor

```bash
/add-plugin course-builder
```

### Codex

```bash
git clone https://github.com/catundercar/course-builder-plugin ~/.config/course-builder-plugin
ln -s ~/.config/course-builder-plugin/skills ~/.codex/skills/course-builder
```

### OpenCode

```bash
git clone https://github.com/catundercar/course-builder-plugin ~/.config/opencode/course-builder-plugin
ln -s ~/.config/opencode/course-builder-plugin/skills ~/.config/opencode/skills/course-builder
```

See `.codex/INSTALL.md` or `.opencode/INSTALL.md` for platform-specific details.

## Usage

### Create a full course

```
/course-builder:create-course AI coding agent based on Anthropic's Building Effective Agents
```

### Create a single phase lab

```
/course-builder:create-lab Phase 2 of the distributed systems course — Raft consensus
```

### Deploy the course website

```
/course-builder:deploy-website github-pages
```

### Build an interactive learning site from course content

```
/course-builder:build-course-site
```

### Natural language (via Skill)

Skills trigger automatically — just describe what you need:
- "Design a 12-week course on compiler construction"
- "Create MIT-style labs for learning Rust"
- "Break this into teachable layers"
- "Generate lab exercises with TODOs"
- "Build an interactive website from the course content"
- "Convert COURSE.md to a browsable learning site"

## Plugin Structure

```
course-builder-plugin/
├── .claude-plugin/
│   └── plugin.json              # Claude Code manifest
├── .cursor-plugin/
│   └── plugin.json              # Cursor manifest
├── .codex/
│   └── INSTALL.md               # Codex installation guide
├── .opencode/
│   └── INSTALL.md               # OpenCode installation guide
├── commands/                    # Slash commands
│   ├── create-course.md         # /course-builder:create-course
│   ├── create-lab.md            # /course-builder:create-lab
│   ├── deploy-website.md        # /course-builder:deploy-website
│   └── build-course-site.md     # /course-builder:build-course-site
├── skills/                      # Composable skills (model-invoked)
│   ├── course-builder/
│   │   └── SKILL.md             # Core methodology: full course workflow
│   ├── course-architecture/
│   │   └── SKILL.md             # Architecture design: layer decomposition
│   ├── lab-design/
│   │   └── SKILL.md             # Lab scaffolding: TODO patterns, tests
│   └── course-site-generator/
│       └── SKILL.md             # Website generation: COURSE.md → interactive site
├── agents/
│   └── lab-scaffolder.md        # Lab code generation specialist
├── templates/
│   ├── github-workflows/
│   │   └── deploy-pages.yml     # GitHub Pages deploy workflow template
│   └── website-template/        # Exact UI from building-effective-agents website
│       ├── src/components/      # CourseRoadmap.tsx, LanguageSwitcher.tsx
│       ├── src/pages/           # LessonPage.tsx (RenderBlocks, exercises, hints)
│       ├── src/data/            # types.ts, phases.ts (Phase/Lesson interfaces)
│       ├── src/i18n/            # LocaleContext.tsx, zh-TW/zh-CN/en translations
│       └── TEMPLATE_README.md   # What to copy vs customize
├── references/
│   ├── course-design-process.md # Step-by-step methodology
│   ├── lab-patterns.md          # Language-specific templates
│   └── website-template.md      # Website component patterns & style system
├── website/                     # Interactive docs (Vite + React)
│   └── src/
│       ├── components/PluginDocs.tsx
│       └── i18n/  zh-CN · zh-TW · en
└── README.md
```

## Components

| Component | Type | Triggers on |
|---|---|---|
| `/course-builder:create-course` | Command | User invokes slash command |
| `/course-builder:create-lab` | Command | User invokes slash command |
| `/course-builder:deploy-website` | Command | User invokes slash command |
| `/course-builder:build-course-site` | Command | User invokes slash command |
| `course-builder` | Skill | "create a course", "build curriculum", "design a workshop" |
| `course-architecture` | Skill | "structure this into phases", "design the architecture" |
| `lab-design` | Skill | "create lab exercises", "add TODOs", "generate tests" |
| `course-site-generator` | Skill | "build course website", "convert COURSE.md to site" |
| `lab-scaffolder` | Agent | Spawned by skills to generate actual code files |

## Supported Languages

Lab scaffolding patterns for:
- TypeScript / JavaScript (Vitest)
- Python (pytest)
- Go (testing)
- Rust (cargo test)

## Website

Interactive documentation following the dark-theme monospace style from `course-roadmap.jsx`.

```bash
cd website
npm install
npm run dev       # http://localhost:5173/course-builder-plugin/
npm run build     # build to website/dist/
```

Supports simplified Chinese (zh-CN), traditional Chinese (zh-TW), and English.

## Inspired By

- [superpowers](https://github.com/obra/superpowers) — multi-platform plugin architecture and composable skill design
- [building-effective-agents](https://github.com/catundercar/building-effective-agents) — course roadmap JSX style and MIT lab model
