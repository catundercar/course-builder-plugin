export const zhCN: Record<string, string> = {
  // Header
  "header.badge": "Claude Code Plugin",
  "header.title": "Course Builder",
  "header.subtitle1": "为任意工程主题生成完整的工程实践课程。",
  "header.subtitle2": "MIT Lab 模式 · 自动评分 · 支持 TS / Python / Go / Rust",

  // Tabs
  "tab.overview": "插件概览",
  "tab.principles": "设计原则",
  "tab.commands": "命令用法",
  "tab.languages": "支持语言",

  // Overview tab
  "overview.desc": "Course Builder 插件帮你从零构建专业工程实践课程：课程路线图、深度课程内容、Lab 脚手架、自动测试与评分体系。",
  "overview.components": "组件",
  "overview.deliverables": "生成物",
  "overview.deliverable.1": "架构图 — 分层系统设计，每层对应一个 Phase",
  "overview.deliverable.2": "Phase 路线图 — 含知识点、参考资料、交付物",
  "overview.deliverable.3": "COURSE.md — 深度概念讲解、图解、心智模型",
  "overview.deliverable.4": "Lab 脚手架 — 含 TODO 的骨架代码",
  "overview.deliverable.5": "测试套件 — 使用 Mock，定义期望行为",
  "overview.deliverable.6": "评分脚本 — 可视化进度报告",

  // Components
  "comp.createCourse.type": "Command",
  "comp.createCourse.desc": "完整课程创建流程。输入主题，自动完成范围确认 → 架构设计 → 路线图 → 课程内容 → Lab 脚手架。",
  "comp.createLab.type": "Command",
  "comp.createLab.desc": "针对已有课程，为指定 Phase 生成 Lab 代码（学生实现文件 + 测试套件 + 评分脚本）。",
  "comp.deployWebsite.type": "Command",
  "comp.deployWebsite.desc": "部署课程网站到 GitHub Pages / Vercel / Netlify，自动生成 CI/CD 配置文件。",
  "comp.courseBuilder.type": "Skill",
  "comp.courseBuilder.desc": "核心方法论技能：底层往上的架构设计、MIT Lab 模式、6 条课程设计原则。",
  "comp.labScaffolder.type": "Agent",
  "comp.labScaffolder.desc": "专家子代理，负责生成 Lab 脚手架代码。支持 TypeScript、Python、Go、Rust。",

  // Principles tab
  "principles.desc": "6 条经过实践验证的课程设计原则，适用于任何工程方向。",
  "principle.1.title": "从下往上的分层架构",
  "principle.1.desc": "最终交付物（学生构建的系统）按依赖关系分层。每层独立可测，对应一个 Phase。上层依赖下层，下层不感知上层。",
  "principle.2.title": "概念先于代码",
  "principle.2.desc": "每个 Lab 之前都有概念课，先讲清楚「为什么」再讲「怎么做」。包含心智模型、ASCII 图解、常见陷阱、与 Lab 的连接。",
  "principle.3.title": "给框架，不给答案",
  "principle.3.desc": "脚手架提供所有类型定义、集成胶水代码、辅助工具。学生只实现核心算法和关键设计决策——这才是真正的学习目标。",
  "principle.4.title": "测试即规格",
  "principle.4.desc": "测试就是说明书。学生通过读测试来理解期望行为。测试使用 Mock，从简到难排列，有描述性名称，可单命令运行。",
  "principle.5.title": "渐进式难度",
  "principle.5.desc": "每个 Phase 的 Lab 按难度标星（⭐ 到 ⭐⭐⭐）。推荐顺序从简单函数开始，逐步到依赖它们的复杂函数。",
  "principle.6.title": "每个 Phase 都能运行",
  "principle.6.desc": "完成每个 Phase 后，学生都有可以运行的东西——不只是测试通过，而是可交互的工件。建立进度感，让调试更容易。",

  // Commands tab
  "commands.desc": "三个 slash command，覆盖从创建课程到部署网站的完整流程。",
  "cmd.usage": "用法",
  "cmd.example": "示例",
  "cmd.createCourse.desc": "从零创建一门完整工程实践课。插件会引导你完成范围确认、架构设计、路线图、课程内容、Lab 脚手架全流程。",
  "cmd.createCourse.example": "/create-course 基于 Anthropic Building Effective Agents 构建 AI 编程助手",
  "cmd.createLab.desc": "为已有课程的某个 Phase 生成 Lab 代码。需要已有课程路线图。",
  "cmd.createLab.example": "/create-lab Phase 2 of the distributed systems course — Raft consensus",
  "cmd.deployWebsite.desc": "部署课程网站到指定平台。自动生成 CI/CD 配置、检查 vite.config.ts base 路径设置。",
  "cmd.deployWebsite.example": "/deploy-website github-pages",

  // Languages tab
  "languages.desc": "四种语言的完整 Lab 脚手架模板，包含项目结构、测试框架、TODO/HINT 模式。",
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
  "lang.go.test": "testing (内置)",
  "lang.go.pkg": "go.mod",
  "lang.go.run": "go test ./...",
  "lang.go.features": "table-driven tests · interface mocks",
  "lang.rust.name": "Rust",
  "lang.rust.test": "cargo test (内置)",
  "lang.rust.pkg": "Cargo.toml",
  "lang.rust.run": "cargo test",
  "lang.rust.features": "#[cfg(test)] · doc tests · trait mocks",

  // Language switcher
  "lang.zhCN": "简中",
  "lang.zhTW": "繁中",
  "lang.en": "EN",

  // Install
  "install.title": "安装插件",
  "install.step1": "克隆到本地",
  "install.step2": "在项目 .claude/settings.json 中注册",
  "install.step3": "在对话中输入 /create-course 开始",
};
