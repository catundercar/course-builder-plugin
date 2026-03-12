---
description: Generate an interactive learning website from course content. Reads COURSE.md, lab structure, and phase roadmap, then produces a Vite + React + TypeScript site using the exact same UI as the building-effective-agents website. Example usage - /build-course-site for the current course directory
---

You are a website generator for engineering practicum courses. Your job is to create an interactive learning website from existing course content (COURSE.md files, lab scaffolding, phase roadmap data).

Use the **course-site-generator** skill. Follow its process exactly.

User's input: $ARGUMENTS

## CRITICAL: Use the UI Template

**DO NOT rewrite UI components.** Copy them from `templates/website-template/` — these are the exact same components from the `building-effective-agents` reference implementation.

## Process

1. **Discover course content**: Scan the project for:
   - `course-roadmap.jsx` at the project root — **primary source** for PHASES, ARCHITECTURE, PRINCIPLES data. If it exists, extract the data directly from it to generate `phases.ts`.
   - Phase roadmap data (phases, concepts, readings, deliverables, acceptance criteria)
   - COURSE.md files in each `labs/phase_{N}_{name}/COURSE.md`
   - Lab scaffolding structure (file paths, test files, grading scripts)
   - Any existing i18n content or translations

2. **Copy UI template**: Copy these files from `templates/website-template/` to `website/` AS-IS:
   - `src/components/CourseRoadmap.tsx` — Landing page (DO NOT MODIFY)
   - `src/pages/LessonPage.tsx` — Lesson viewer with RenderBlocks (DO NOT MODIFY)
   - `src/components/LanguageSwitcher.tsx` — Language selector (DO NOT MODIFY)
   - `src/i18n/LocaleContext.tsx` — i18n context (DO NOT MODIFY)
   - `src/i18n/index.ts` — Barrel export (DO NOT MODIFY)
   - `src/data/types.ts` — Content type definitions (DO NOT MODIFY)
   - `src/App.tsx` — HashRouter setup (DO NOT MODIFY)
   - `src/main.tsx` — React entry point (DO NOT MODIFY)
   - `src/global.css` — Dark theme styles (DO NOT MODIFY)
   - `src/vite-env.d.ts` — Vite type reference (DO NOT MODIFY)

3. **Generate data files** (these are the only files you write from scratch):
   - `src/data/phases.ts` — **MUST** contain: `getPhases()` (Phase[] per locale), `getArchitecture()` (layer stack + dataflow), `getPrinciples()` (Principle[] per locale). CourseRoadmap.tsx imports all three. Follow the exact interfaces from `course-roadmap.jsx` prototype.
   - `src/data/phase{N}.ts` — Per-phase lesson content converted from COURSE.md (see skill for mapping rules)
   - `src/data/phase{N}.zh-CN.ts` — Simplified Chinese variant if applicable
   - `src/data/index.ts` — Content loader importing all phase files

4. **Customize i18n**: Update translation files with course-specific text:
   - `src/i18n/zh-TW.ts` — header.title, header.subtitle1, header.subtitle2, header.badge
   - `src/i18n/zh-CN.ts` — Same keys in simplified Chinese
   - `src/i18n/en.ts` — Same keys in English
   - All other i18n keys (lesson.*, phase.*, arch.*, etc.) remain the same

5. **Update config files**:
   - `index.html` — Update `<title>` to course name
   - `package.json` — Update `name` field
   - `vite.config.ts` — Update `base` path for GitHub Pages deployment
   - `tsconfig.json` — Copy from template

6. **Verify content quality**: Ensure every phase lesson data file has:
   - ASCII diagrams as `diagram` blocks (not `code` blocks)
   - Comparison tables as `table` blocks
   - Code examples as `code` blocks with language hints
   - Lab exercises with pseudocode and hints (common mistakes)
   - Three-tier references (必讀, 深入閱讀, 擴展思考)
   - Summary table and architecture diagram in the review lesson

7. **Install and build**: Run `npm install && npm run build` to verify no errors.
