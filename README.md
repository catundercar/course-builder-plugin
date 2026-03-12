# Course Builder Plugin

Design and generate complete engineering practicum courses with MIT-style lab scaffolding for any technical topic.

## What It Does

This plugin helps you create hands-on engineering courses where students learn by building real systems. It produces:

- **Course Roadmap** — Phased curriculum with concepts, readings, and deliverables
- **Lesson Content** — Deep concept explanations with diagrams and mental models
- **Lab Scaffolding** — Skeleton code with TODOs for students to implement
- **Test Suites** — Automated tests that define expected behavior
- **Grading Scripts** — Auto-grading with visual progress reports

Works for any engineering discipline: AI/ML, systems programming, compilers, databases, web development, security, robotics, and more.

## Installation

```bash
# Clone the plugin
git clone https://github.com/catundercar/course-builder-plugin

# Load in Claude Code
claude --plugin-dir ./course-builder-plugin
```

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

### Natural language (via Skill)

The `course-builder` skill also triggers automatically when you say things like:
- "Design a 12-week course on compiler construction"
- "Create MIT-style labs for learning Rust"
- "Turn this paper into a hands-on curriculum"

## Plugin Structure

```
course-builder-plugin/
├── .claude-plugin/
│   └── plugin.json              # Plugin manifest (official format)
├── commands/                    # Slash commands
│   ├── create-course.md         # /course-builder:create-course
│   ├── create-lab.md            # /course-builder:create-lab
│   └── deploy-website.md        # /course-builder:deploy-website
├── skills/
│   └── course-builder/
│       └── SKILL.md             # Core methodology skill (model-invoked)
├── agents/
│   └── lab-scaffolder.md        # Lab scaffolding specialist agent
├── references/
│   ├── course-design-process.md # Step-by-step methodology
│   └── lab-patterns.md          # Language-specific templates
├── website/                     # Interactive plugin docs (Vite + React)
│   ├── src/
│   │   ├── components/
│   │   │   └── PluginDocs.tsx   # Main docs UI (roadmap JSX style)
│   │   └── i18n/                # zh-CN, zh-TW, en
│   └── package.json
└── README.md
```

## Components

| Component | Type | Description |
|---|---|---|
| `/course-builder:create-course` | Command | Full course creation workflow |
| `/course-builder:create-lab` | Command | Single phase lab generation |
| `/course-builder:deploy-website` | Command | Website deployment (GitHub Pages / Vercel / Netlify) |
| `course-builder` | Skill | Core course design methodology (model-invoked) |
| `lab-scaffolder` | Agent | Specialist for generating lab scaffolding code |

## Supported Languages

Lab scaffolding patterns for:
- TypeScript / JavaScript (Vitest)
- Python (pytest)
- Go (testing)
- Rust (cargo test)

## Website

The plugin includes an interactive documentation website built with Vite + React, following the same dark-theme monospace style as the course roadmap.

```bash
cd website
npm install
npm run dev       # http://localhost:5173/course-builder-plugin/
npm run build     # build to website/dist/
```

Supports simplified Chinese (zh-CN), traditional Chinese (zh-TW), and English.
