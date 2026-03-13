---
description: Generate interactive learning websites from course content. Converts per-language COURSE.{locale}.md files, lab scaffolding, and phase roadmaps into a Vite + React + TypeScript site with dark theme, rich content rendering, lesson navigation, expandable sections, and i18n support.
---

# Course Site Generator

You generate interactive learning websites from structured course content. The output site uses the **exact same UI** as the `building-effective-agents` course website — the template is provided in `templates/website-template/`.

## CRITICAL: Use the Template — Strict Enforcement

**DO NOT rewrite UI components from scratch. DO NOT "improve" or "enhance" template components.** The template directory `templates/website-template/` contains production-quality components copied directly from the reference implementation.

### What You MUST Do

1. **Copy template files VERBATIM** — These files must be copied exactly, with ZERO modifications:
   - `CourseRoadmap.tsx`, `LessonPage.tsx`, `LanguageSwitcher.tsx`
   - `LocaleContext.tsx`, `types.ts`, `App.tsx`, `main.tsx`
   - `global.css`, `vite-env.d.ts`

2. **Generate only the data files** — These are the ONLY files you create from scratch:
   - `phases.ts` — Phase metadata, architecture layers, principles (localized)
   - `phase{N}.{locale}.ts` — Per-phase, per-language lesson content (e.g., `phase0.zh-TW.ts`, `phase0.zh-CN.ts`, `phase0.en.ts`)
   - `index.ts` — Content loader that imports all phase/locale data files

3. **Customize only the i18n UI strings** — Update `zh-TW.ts`, `zh-CN.ts`, `en.ts` with course-specific header text (NOT lesson content — that comes from data files)

4. **Update config files** — `index.html` title, `package.json` name, `vite.config.ts` base path

### Template Verification Checklist

**Before declaring the site complete, you MUST verify:**

- [ ] Every template component file is an EXACT copy (diff should show 0 changes from template)
- [ ] NO new components were created that duplicate template functionality
- [ ] NO template components were "improved", "refactored", or "enhanced"
- [ ] Data files follow the exact TypeScript interfaces from `types.ts`
- [ ] All per-language data files exist for every configured locale

### Why This Rule Exists

In prior usage, the site generator rewrote template components instead of copying them, causing:
- Inconsistent UI across courses
- Lost features (responsive layout, accessibility, animations)
- Wasted effort reimplementing what already works

**If a template component is missing a feature**, flag it to the user and propose updating the template — do NOT work around it in the generated site.

## Design Prototype: `course-roadmap.jsx`

The file `templates/website-template/course-roadmap.jsx` is the **original design prototype** — a single-file React component (714 lines) that defined the visual language, data structures, and interaction patterns for the entire website. `CourseRoadmap.tsx` was derived from it.

When generating `phases.ts`, the Phase data **MUST** follow this exact interface (from the prototype):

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

Architecture layers and design principles also follow the prototype's structure:

```typescript
interface ArchLayer {
  layer: number;
  label: string;       // e.g., "Layer 1 · LLM Core"
  color: string;
  modules: string[];   // Module names as tags
  phase: string;       // "Phase 0" etc.
}

interface Principle {
  num: string;         // "01" - "05"
  title: string;
  desc: string;
}
```

Study `course-roadmap.jsx` to understand the exact rendering patterns: expandable phase cards, connector lines, icon dots, goal blocks, deliverable cards, architecture layer stack, principle cards.

## Trigger

Use this skill when the user says:
- "generate a course website", "build the learning site", "create interactive site from course content"
- "convert COURSE files to website", "render lessons as a web app"
- "build course site", "make the course browsable", "create course UI"

## Architecture Overview

The generated website is a React SPA with this structure:

```
website/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json, tsconfig.app.json, tsconfig.node.json
└── src/
    ├── main.tsx              # ReactDOM.createRoot → App
    ├── App.tsx               # HashRouter with routes
    ├── global.css            # Dark theme globals
    ├── vite-env.d.ts         # /// <reference types="vite/client" />
    ├── components/
    │   ├── CourseRoadmap.tsx  # Landing page (phase cards + architecture + principles)
    │   └── LanguageSwitcher.tsx
    ├── pages/
    │   └── LessonPage.tsx    # Lesson viewer with rich content rendering
    ├── i18n/
    │   ├── index.ts          # Barrel export
    │   ├── LocaleContext.tsx  # React Context + useLocale hook
    │   ├── en.ts
    │   ├── zh-CN.ts
    │   └── zh-TW.ts
    └── data/
        ├── types.ts          # Content type definitions
        ├── index.ts          # Content loader (imports all phase/locale files)
        ├── phases.ts         # Phase metadata + architecture + principles (localized)
        ├── phase0.zh-TW.ts   # Phase 0 lesson content (zh-TW)
        ├── phase0.zh-CN.ts   # Phase 0 lesson content (zh-CN)
        ├── phase0.en.ts      # Phase 0 lesson content (en)
        └── ...               # One file per phase per locale
```

## Step 1: Project Setup

### package.json

```json
{
  "name": "course-website",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^6.30.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "~5.7.2",
    "vite": "^6.2.0"
  }
}
```

### vite.config.ts

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/<repo-name>/",  // Set to repo name for GitHub Pages
});
```

### App.tsx — Routing

```typescript
import { HashRouter, Routes, Route } from "react-router-dom";
import CourseRoadmap from "./components/CourseRoadmap";
import LessonPage from "./pages/LessonPage";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<CourseRoadmap />} />
        <Route path="/phase/:phaseId/lesson/:lessonId" element={<LessonPage />} />
      </Routes>
    </HashRouter>
  );
}
```

## Step 2: Design System

### Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#0A0A0B` | Page background |
| Text primary | `#E4E4E7` | Headings, titles |
| Text secondary | `#A1A1AA` | Body text, descriptions |
| Text muted | `#71717A` | Labels, captions |
| Text dim | `#52525B` | Inactive items, timestamps |
| Border | `rgba(228,228,231,0.08)` | Card borders |
| Border subtle | `rgba(228,228,231,0.06)` | Divider lines |
| Card bg | `rgba(228,228,231,0.03)` | Card backgrounds |

### Phase Colors

Assign one color per phase. Default palette:

```typescript
const PHASE_COLORS = [
  { color: "#E8453C", accent: "#FF6B5E" },  // Phase 0
  { color: "#D97706", accent: "#F59E0B" },  // Phase 1
  { color: "#059669", accent: "#34D399" },  // Phase 2
  { color: "#7C3AED", accent: "#A78BFA" },  // Phase 3
  { color: "#2563EB", accent: "#60A5FA" },  // Phase 4
  { color: "#DC2626", accent: "#F87171" },  // Phase 5
];
```

### Typography

```css
font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', 'Cascadia Code', monospace;
```

### Background Grid

Fixed grid overlay on every page:

```typescript
const gridStyle = {
  position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
  backgroundImage: `
    linear-gradient(rgba(228,228,231,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(228,228,231,0.03) 1px, transparent 1px)
  `,
  backgroundSize: "40px 40px",
};
```

### Card Pattern

```typescript
const cardStyle = {
  padding: "16px 20px",
  background: "rgba(228,228,231,0.03)",
  border: "1px solid rgba(228,228,231,0.08)",
  borderRadius: 8,
};
```

### Animation

```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
```

Apply via `animation: "fadeIn 0.3s ease"` on expanded content.

## Step 3: Data Types

All content uses these TypeScript types:

```typescript
// Rich content blocks — union type for all renderable content
export type ContentBlock =
  | ParagraphBlock | HeadingBlock | CodeBlock
  | DiagramBlock | TableBlock | CalloutBlock | ListBlock;

export interface ParagraphBlock { type: "paragraph"; text: string; }
export interface HeadingBlock { type: "heading"; level: 2 | 3 | 4; text: string; }
export interface CodeBlock { type: "code"; language?: string; code: string; }
export interface DiagramBlock { type: "diagram"; content: string; }
export interface TableBlock { type: "table"; headers: string[]; rows: string[][]; }
export interface CalloutBlock { type: "callout"; variant: "info" | "warning" | "tip" | "quote"; text: string; }
export interface ListBlock { type: "list"; ordered: boolean; items: string[]; }

export interface ContentSection { title: string; blocks: ContentBlock[]; }

export interface CodeExercise {
  id: string;
  title: string;
  description: string;
  labFile?: string;        // Path to lab file (e.g., "labs/phase_0/llm_core/client.py")
  hints: string[];
  pseudocode?: string;
}

export interface LessonReference {
  title: string;
  description: string;
  url: string;
}

export interface Lesson {
  phaseId: number;
  lessonId: number;
  title: string;
  subtitle: string;
  type: string;            // e.g., "Concept + Practice"
  duration: string;        // e.g., "3 hours"
  objectives: string[];
  sections: ContentSection[];
  exercises: CodeExercise[];
  acceptanceCriteria: string[];
  references: LessonReference[];
}

export interface PhaseContent {
  phaseId: number;
  color: string;
  accent: string;
  lessons: Lesson[];
}
```

## Step 3b: Generate `phases.ts` — Roadmap Data (CRITICAL)

`CourseRoadmap.tsx` imports `getPhases`, `getPrinciples`, and `getArchitecture` from `../data/phases`. You **MUST** generate this file with all three datasets, localized for each language.

```typescript
// src/data/phases.ts
import type { Locale } from "../i18n";

// === Type definitions (match course-roadmap.jsx prototype) ===

export interface Phase {
  id: number;
  week: string;        // "WEEK 1-2"
  duration: string;    // "2 weeks · 4 labs"
  title: string;       // Localized title
  subtitle: string;    // English subtitle
  icon: string;        // Single emoji
  color: string;       // "#E8453C"
  accent: string;      // "#FF6B5E"
  goal: string;        // One-sentence goal
  concepts: string[];  // 4-6 concept bullets
  readings: string[];  // 2-3 reference titles
  deliverable: {
    name: string;
    desc: string;
    acceptance: string[];
  };
}

export interface Architecture {
  layers: {
    layer: number;
    label: string;     // "Layer N · Name"
    color: string;
    modules: string[];
    phase: string;     // "Phase N"
  }[];
  dataflow: string;    // ASCII data flow description
}

export interface Principle {
  num: string;         // "01" - "05"
  title: string;
  desc: string;
}

// === Architecture (shared across locales) ===

const ARCHITECTURE: Architecture = {
  layers: [
    // Top layer first (highest), bottom layer last (lowest)
    { layer: 5, label: "Layer 5 · CLI Interface", color: "#DC2626", modules: ["REPL", "Output"], phase: "Phase 5" },
    // ... one entry per layer, matching the course architecture
  ],
  dataflow: "User Input → CLI → Agent Core → Workflow → Tools → LLM → Response",
};

export function getArchitecture(): Architecture {
  return ARCHITECTURE;
}

// === Phases (one array per locale) ===

const PHASES_ZH_TW: Phase[] = [
  {
    id: 0, week: "WEEK 1-2", duration: "2 weeks · 4 labs",
    title: "LLM 核心", subtitle: "LLM Core",
    icon: "🧠", color: "#E8453C", accent: "#FF6B5E",
    goal: "能夠透過 API 與 LLM 對話，並處理工具呼叫循環",
    concepts: ["Messages API", "Tool Use Protocol", "Stop Reasons", "Error Handling"],
    readings: ["Anthropic Messages API", "Building Effective Agents"],
    deliverable: {
      name: "llm-core",
      desc: "A working LLM client with tool use loop",
      acceptance: ["Passes all Phase 0 tests", "Handles tool_use round trips", "..."],
    },
  },
  // ... one entry per phase
];

const PHASES_ZH_CN: Phase[] = [ /* simplified Chinese */ ];
const PHASES_EN: Phase[] = [ /* English */ ];

const PHASES_MAP: Record<Locale, Phase[]> = {
  "zh-TW": PHASES_ZH_TW,
  "zh-CN": PHASES_ZH_CN,
  en: PHASES_EN,
};

export function getPhases(locale: Locale): Phase[] {
  return PHASES_MAP[locale] ?? PHASES_ZH_TW;
}

// === Principles (one array per locale) ===

const PRINCIPLES_ZH_TW: Principle[] = [
  { num: "01", title: "從簡單開始", desc: "只在需要時才增加複雜度..." },
  // ... 5 principles total
];

const PRINCIPLES_ZH_CN: Principle[] = [ /* simplified Chinese */ ];
const PRINCIPLES_EN: Principle[] = [ /* English */ ];

const PRINCIPLES_MAP: Record<Locale, Principle[]> = {
  "zh-TW": PRINCIPLES_ZH_TW,
  "zh-CN": PRINCIPLES_ZH_CN,
  en: PRINCIPLES_EN,
};

export function getPrinciples(locale: Locale): Principle[] {
  return PRINCIPLES_MAP[locale] ?? PRINCIPLES_ZH_TW;
}
```

**Requirements:**
- Every field in the Phase interface is **mandatory** — `CourseRoadmap.tsx` renders all of them
- ARCHITECTURE layers must match the course's layered architecture (from Step 2 of course-builder skill)
- PRINCIPLES must reflect the course's design philosophy (typically 5 principles)
- All three export functions (`getPhases`, `getPrinciples`, `getArchitecture`) must exist — `CourseRoadmap.tsx` calls them directly

## Step 4: Content Loader

Each locale has its own data file per phase, generated from `COURSE.{locale}.md`. Import all of them:

```typescript
// src/data/index.ts
import { phase0ZhTW } from "./phase0.zh-TW";
import { phase0ZhCN } from "./phase0.zh-CN";
import { phase0En } from "./phase0.en";
// ... repeat for all phases and locales

const PHASE_CONTENT: Record<string, Record<number, PhaseContent>> = {
  "zh-TW": { 0: phase0ZhTW, 1: phase1ZhTW, /* ... */ },
  "zh-CN": { 0: phase0ZhCN, 1: phase1ZhCN, /* ... */ },
  en:      { 0: phase0En,    1: phase1En,    /* ... */ },
};

export function getPhaseContent(phaseId: number, locale: Locale): PhaseContent | undefined {
  return PHASE_CONTENT[locale]?.[phaseId] ?? PHASE_CONTENT["zh-TW"]?.[phaseId];
}

export function getLesson(phaseId: number, lessonId: number, locale: Locale): Lesson | undefined {
  const phase = getPhaseContent(phaseId, locale);
  return phase?.lessons.find((l) => l.lessonId === lessonId);
}
```

**Key principle**: Each locale's lesson content is a complete, standalone data file — NOT a translation layer on top of a default locale. This means:
- No `t()` calls in lesson content
- No fallback translations for content text
- Switching locale loads entirely different data files

## Step 5: CourseRoadmap Component

The landing page has three tabs:

### Roadmap Tab
- Vertical timeline of expandable phase cards
- Each card shows: icon dot, phase number + duration, title, subtitle
- On expand: goal block (left-bordered), 2-column grid (concepts + readings), deliverable card with acceptance criteria checklist
- Connector lines between phase cards
- "Enter Course" link navigating to `/phase/{id}/lesson/1`

### Architecture Tab
- Stacked layer blocks (top = highest layer)
- Each layer: colored label + module tags
- Data flow diagram at bottom showing the pipeline

### Principles Tab
- Numbered principle cards (01-05) with large dim number, title, description
- Separator lines between cards

### Key patterns:
- Phase headers are `<button>` elements (full-width, no border, cursor pointer)
- Expand indicator: `→` character that rotates 90deg when open
- Icon dots: 40x40 rounded squares with phase color at 0.09 opacity + 0.27 border
- Section labels: 10px uppercase, letter-spacing 0.12em, color `#71717A`

## Step 6: LessonPage Component

### Layout
- Back link to roadmap at top
- Header: phase/lesson badge, type/duration badge, title (clamp 22-28px), subtitle (italic, dim)
- Navigation buttons (previous/next lesson)

### Content Sections
- Each section is an expandable card
- Left dot indicator (6px circle, colored when open)
- Section title toggles content
- `→` rotation indicator

### RenderBlocks Pattern

The core content renderer maps ContentBlock types to React elements:

```typescript
function RenderBlock({ block, color, accent }) {
  switch (block.type) {
    case "paragraph":  → <p> with 13px, #A1A1AA, line-height 1.85
    case "heading":    → <div> with size by level (h2=18, h3=15, h4=13), h2 gets bottom border
    case "code":       → <pre> with dark bg rgba(0,0,0,0.4), 12px, overflow-x auto
    case "diagram":    → <pre> with lighter bg rgba(228,228,231,0.04), monospace, whiteSpace pre
    case "table":      → <table> with collapse borders, thead bold, tbody #A1A1AA
    case "callout":    → <div> with left border, variant-specific colors:
                          info=blue, warning=orange, tip=green, quote=phase-color
    case "list":       → <div> with numbered/bullet items, 13px, gap 10
  }
}
```

### Code Exercises
- Gradient card background (`${color}08` to `${accent}04`)
- Step badge (code element with accent color)
- Exercise description (pre with white-space pre-wrap)
- Lab file path badge (inline-flex with folder icon)
- Toggle buttons for pseudocode and hints (rotate `→` indicator)
- Pseudocode in code block style
- Hints with light bulb icon

### Acceptance Criteria
- Checkbox-style items (16x16 rounded squares with phase color border)
- List with divider lines

### References
- Auto-fill grid (minmax 280px)
- Hoverable cards that highlight with phase color
- External link indicator (↗)

### Bottom Navigation
- Previous/Next lesson links with titles
- "Back to Roadmap" and "Phase Complete" endpoints

## Step 7: i18n System

```typescript
// LocaleContext.tsx
export type Locale = "zh-CN" | "zh-TW" | "en";

const TRANSLATIONS: Record<Locale, Record<string, string>> = { ... };

export function LocaleProvider({ children }) {
  // Initialize from localStorage, fallback to browser language
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = localStorage.getItem("locale");
    if (saved) return saved as Locale;
    const lang = navigator.language;
    if (lang.startsWith("zh-CN") || lang === "zh") return "zh-CN";
    if (lang.startsWith("zh")) return "zh-TW";
    return "en";
  });

  function t(key: string, vars?: Record<string, unknown>): string {
    let text = TRANSLATIONS[locale]?.[key] ?? TRANSLATIONS["zh-TW"]?.[key] ?? key;
    if (vars) Object.entries(vars).forEach(([k, v]) => {
      text = text.replace(`{${k}}`, String(v));
    });
    return text;
  }

  return <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>;
}
```

### Required i18n Keys

```
header.badge, header.title, header.subtitle1, header.subtitle2
tab.roadmap, tab.architecture, tab.principles
phase.concepts, phase.references, phase.deliverable, phase.acceptance, phase.enter
arch.desc, arch.dataflow
principles.desc
lesson.back, lesson.prev, lesson.next, lesson.complete
lesson.objectives, lesson.content, lesson.exercises, lesson.criteria, lesson.references
lesson.showPseudo, lesson.hidePseudo, lesson.showHints, lesson.hideHints
lesson.notFound
lang.zhCN, lang.zhTW, lang.en
```

## Step 8: Converting COURSE.{locale}.md to Data Files

Each phase has per-language content files: `COURSE.zh-TW.md`, `COURSE.zh-CN.md`, `COURSE.en.md`, etc. Convert each locale's COURSE file into a separate TypeScript data file.

### Source → Output Mapping

```
labs/phase_0_llm_core/COURSE.zh-TW.md  →  src/data/phase0.zh-TW.ts
labs/phase_0_llm_core/COURSE.zh-CN.md  →  src/data/phase0.zh-CN.ts
labs/phase_0_llm_core/COURSE.en.md     →  src/data/phase0.en.ts
labs/phase_1_tokenizer/COURSE.zh-TW.md →  src/data/phase1.zh-TW.ts
...
```

The content loader (`src/data/index.ts`) imports all these files and maps them by locale:

```typescript
// src/data/index.ts
import { phase0ZhTW } from "./phase0.zh-TW";
import { phase0ZhCN } from "./phase0.zh-CN";
import { phase0En } from "./phase0.en";
// ... repeat for all phases

const PHASE_CONTENT: Record<string, Record<number, PhaseContent>> = {
  "zh-TW": { 0: phase0ZhTW, 1: phase1ZhTW, ... },
  "zh-CN": { 0: phase0ZhCN, 1: phase1ZhCN, ... },
  en:      { 0: phase0En,    1: phase1En,    ... },
};
```

**IMPORTANT**: No hardcoded translations in frontend UI components. All lesson text comes from these per-language data files. The i18n files (`zh-TW.ts`, `zh-CN.ts`, `en.ts`) only contain UI chrome strings (button labels, headers, etc.).

### COURSE.{locale}.md Section → Lesson Mapping

Each COURSE.{locale}.md follows a rich, multi-layered structure. Map each section to lessons:

```
COURSE.{locale}.md Structure             →  Website Lessons
─────────────────────                     ──────────────
## N.0 Phase 導讀                       →  Lesson 1: Phase Overview
  ### 你在構建什麼                            sections: [motivation, architecture diagram]
  ### 心智模型                                sections: [mental model, code example, takeaways]

## N.1 概念課：[Topic A]                →  Lesson 2: Concept — Topic A
  ### Sub-concept A                          sections: [explanation + diagrams]
  ### Sub-concept B                          sections: [tables, code examples]
  ### Sub-concept C                          sections: [edge cases, comparisons]

## Lab K：[Lab Title]                   →  Lesson 3: Lab K (Concept + Practice)
  ### 學習目標                                objectives: [...]
  ### 核心概念                                sections: [deep technique explanation]
  ### Lab K 實戰指引                          exercises: [step-by-step with pseudocode]
  ### 測試你的實現                             acceptanceCriteria: [test commands]

## N.2 概念課：[Topic B]                →  Lesson 4: Concept — Topic B
  ...

## Lab K+1：...                         →  Lesson 5: Lab K+1

## N.M 整合                              →  Lesson N: Integration
  ### 試試這些                                exercises: [try-it-out examples]
  ### 查看成績                                sections: [grading output]

## N.N 回顧與展望                        →  (merged into Integration lesson)
  ### Summary table                          sections: [review table]
  ### Architecture diagram                   sections: [completed module diagram]
  ### Next phase preview                     sections: [preview]

## 參考資料                              →  references on every lesson
  ### 必讀                                   references: [{title, description, url}, ...]
  ### 深入閱讀                               references: [...]
  ### 擴展思考                               sections: [thought questions with hints]
```

### ContentBlock Mapping Rules

| COURSE.{locale}.md Element | ContentBlock Type | Notes |
|---|---|---|
| Regular paragraph | `paragraph` | Preserve line breaks within multi-line paragraphs |
| `## / ### / ####` headings | `heading` level 2/3/4 | Map h2→2, h3→3, h4→4 |
| Code fence (```python) | `code` with language | Keep exact indentation |
| ASCII art (box-drawing chars ┌─┐│└┘, arrows →←↑↓) | `diagram` | Use `diagram` NOT `code` — different styling |
| Markdown table | `table` with headers + rows | Parse `\|` delimited rows |
| `>` blockquote | `callout` variant="quote" | Phase-colored left border |
| `> **注意**:` or warning content | `callout` variant="warning" | Orange left border |
| `> **提示**:` or tip content | `callout` variant="tip" | Green left border |
| Bullet list (`- item`) | `list` ordered=false | |
| Numbered list (`1. item`) | `list` ordered=true | |
| Quantitative analysis blocks | `code` or `diagram` | The "token math" blocks showing calculations |

### Special Content Patterns to Preserve

**1. Pseudocode blocks** in lab guides → `CodeExercise.pseudocode`

```
# In COURSE.{locale}.md:
#### Step 3: `tool_use_loop()` — Core Loop ⭐⭐⭐
偽代碼:
  messages = list(initial_messages)
  for iteration in range(max_iterations):
      ...

# → Maps to:
CodeExercise {
  id: "3",
  title: "tool_use_loop() — Core Loop ⭐⭐⭐",
  description: "This is the most important function in this phase...",
  labFile: "phase_0/tools.py",
  pseudocode: "messages = list(initial_messages)\nfor iteration in range(max_iterations):\n    ...",
  hints: ["Don't forget to append assistant message on end_turn", ...]
}
```

**2. Common mistakes** → `CodeExercise.hints`

```
# In COURSE.{locale}.md:
常見錯誤：
1. 忘記在 end_turn 時追加最後的 assistant message
2. 把 tool_result 的 role 設為 "assistant" 而不是 "user"

# → Maps to:
hints: [
  "Don't forget to append the final assistant message on end_turn",
  "tool_result role must be 'user', not 'assistant'"
]
```

**3. Data flow examples** (showing messages array growing) → sequence of `code` blocks within a ContentSection

**4. Comparison tables** (stop_reason, HTTP errors, strategies) → `table` blocks with full columns

**5. Quantitative analysis** (token math calculations) → `diagram` block (preserves monospace alignment)

**6. Three-tier references** → `LessonReference[]` with categorization in description:

```typescript
references: [
  { title: "Anthropic Messages API", description: "[必讀] API complete documentation", url: "https://..." },
  { title: "Exponential Backoff", description: "[深入閱讀] AWS classic article on jitter", url: "https://..." },
]
```

**7. Thought questions** (擴展思考) → `callout` blocks with variant="tip" at the end of the last lesson

### Content Depth Requirements

Each lesson must have substantial content — not outlines or summaries:

| Lesson Type | Min Sections | Min Content Blocks per Section | Min Exercise Steps |
|---|---|---|---|
| Phase Overview | 2-3 | 5-8 (paragraphs + diagrams + code) | 0 |
| Concept Lesson | 3-5 | 6-10 (mixed types, at least 1 diagram + 1 table) | 0 |
| Lab Lesson | 2-3 concept + exercises | 4-6 concept blocks | 3-6 steps with pseudocode |
| Integration | 2-3 | 4-6 | 3-5 try-it-out exercises |

### Lesson Metadata

```typescript
// Phase overview lesson
{ type: "Concept", duration: "1.5 hours" }

// Concept lesson
{ type: "Concept + Practice", duration: "2-3 hours" }

// Lab lesson
{ type: "Lab", duration: "3-4 hours" }

// Integration lesson
{ type: "Integration", duration: "1 hour" }
```

## Step 8b: Attribution Footer (Optional)

**Only add this if the user opted in** (`show_attribution: true`) during the Scope Interview.

After copying `CourseRoadmap.tsx` verbatim from the template, append the following footer block **inside the outer `<div>` wrapper, immediately after `</main>`**:

```tsx
      {/* Footer */}
      <footer style={{
        position: "relative", zIndex: 10,
        padding: "24px 32px",
        borderTop: "1px solid rgba(228,228,231,0.06)",
        marginTop: 48,
      }}>
        <div style={{
          maxWidth: 960, margin: "0 auto",
          display: "flex", justifyContent: "center", alignItems: "center", gap: 8,
        }}>
          <span style={{ fontSize: 12, color: "#52525B" }}>Generated by</span>
          <a
            href="https://github.com/catundercar/course-builder-plugin"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              fontSize: 12, color: "#71717A",
              textDecoration: "none",
              padding: "4px 10px",
              border: "1px solid rgba(228,228,231,0.08)",
              borderRadius: 6,
              background: "rgba(228,228,231,0.03)",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#E4E4E7";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(228,228,231,0.2)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#71717A";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(228,228,231,0.08)";
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            course-builder-plugin
          </a>
        </div>
      </footer>
```

This is the **only permitted modification** to a template component file. All other template files must remain verbatim copies.

## Step 9: Build and Deploy

**Every course MUST include a GitHub Actions workflow for automatic deployment.** Generate `.github/workflows/deploy-pages.yml` at the repository root.

### GitHub Actions workflow

```yaml
name: Deploy Course Site

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: website/package-lock.json

      - name: Install dependencies
        run: cd website && npm ci

      - name: Build
        run: cd website && npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: website/dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Deployment Checklist

- [ ] `vite.config.ts` has `base: "/<repo-name>/"` (NOT `./`)
- [ ] `.github/workflows/deploy-pages.yml` exists at repo root
- [ ] GitHub repo Settings → Pages → Source is set to "GitHub Actions"
- [ ] `package-lock.json` is committed (required for `npm ci`)

## Checklist

Before declaring the site complete, verify:

### Build
- [ ] `npm run build` succeeds with no TypeScript errors
- [ ] HashRouter works on GitHub Pages (no 404 on refresh)

### Components
- [ ] CourseRoadmap landing page shows all phases with expandable details
- [ ] LessonPage renders ALL ContentBlock types: paragraph, heading, code, diagram, table, callout, list
- [ ] Navigation between lessons works (prev/next/back)
- [ ] Language switcher toggles all visible text
- [ ] Phase colors are consistent across roadmap and lesson pages
- [ ] Background grid, animations, and dark theme are applied
- [ ] Responsive layout works at mobile widths (640px breakpoint)

### Content Quality (match Phase 0 COURSE.{locale}.md standard)
- [ ] Every phase has 4-6 lessons (overview + concepts + labs + integration)
- [ ] Every concept lesson has at least 1 ASCII diagram rendered as `diagram` block
- [ ] Every concept lesson has at least 1 comparison table rendered as `table` block
- [ ] Every lab lesson has CodeExercises with pseudocode and hints
- [ ] Code examples show real data structures in context, not abstract snippets
- [ ] Integration lesson has "try these" exercises with concrete commands/inputs
- [ ] Last lesson has summary table (概念 | 你學到的 | 為什麼重要)
- [ ] Last lesson has architecture diagram of completed module

### References
- [ ] Every lesson has 2+ references with title, description, and URL
- [ ] References are categorized: 必讀, 深入閱讀, 擴展思考
- [ ] Thought questions (擴展思考) appear as callout blocks with hints
