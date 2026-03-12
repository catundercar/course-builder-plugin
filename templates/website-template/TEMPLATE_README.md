# Website Template

This directory contains the **exact UI components** from the `building-effective-agents` course website. When generating an interactive learning site for any course, copy these files as the starting point.

## What to copy as-is (DO NOT MODIFY)

These files define the UI interaction and visual style. They are generic and work for any course:

- `src/components/CourseRoadmap.tsx` — Landing page with expandable phase cards, architecture, principles
- `src/pages/LessonPage.tsx` — Lesson viewer with RenderBlocks, expandable sections, exercises
- `src/components/LanguageSwitcher.tsx` — Language selector
- `src/i18n/LocaleContext.tsx` — i18n React Context + useLocale hook
- `src/i18n/index.ts` — Barrel export
- `src/data/types.ts` — ContentBlock union type, Lesson, PhaseContent interfaces
- `src/App.tsx` — HashRouter setup
- `src/main.tsx` — React entry point
- `src/global.css` — Dark theme, fadeIn animation, scrollbar
- `src/vite-env.d.ts` — Vite type reference

## What to customize per course

These files contain course-specific content and must be generated:

- `src/data/phases.ts` — Phase metadata (titles, colors, concepts, deliverables, architecture layers, principles)
- `src/data/index.ts` — Content loader (import phase content files, build PHASE_CONTENT map)
- `src/data/phase{N}.ts` — Per-phase lesson content (one file per phase per locale)
- `src/data/phase{N}.zh-CN.ts` — Simplified Chinese variant
- `src/i18n/zh-TW.ts` — Traditional Chinese translations (customize header.title, header.subtitle, etc.)
- `src/i18n/zh-CN.ts` — Simplified Chinese translations
- `src/i18n/en.ts` — English translations
- `index.html` — Update `<title>` to course name
- `package.json` — Update `name` field
- `vite.config.ts` — Update `base` path to match deployment URL
