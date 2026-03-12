export const zhTW: Record<string, string> = {
  // Header
  "header.badge": "Claude Code Plugin",
  "header.title": "Course Builder",
  "header.subtitle1": "為任意工程主題生成完整的工程實踐課程。",
  "header.subtitle2": "MIT Lab 模式 · 自動評分 · 支援 TS / Python / Go / Rust",

  // Tabs
  "tab.overview": "插件概覽",
  "tab.principles": "設計原則",
  "tab.commands": "指令用法",
  "tab.languages": "支援語言",

  // Overview tab
  "overview.desc": "Course Builder 插件幫你從零構建專業工程實踐課程：課程路線圖、深度課程內容、Lab 鷹架、自動測試與評分體系。",
  "overview.components": "組件",
  "overview.deliverables": "生成物",
  "overview.deliverable.1": "架構圖 — 分層系統設計，每層對應一個 Phase",
  "overview.deliverable.2": "Phase 路線圖 — 含知識點、參考資料、交付物",
  "overview.deliverable.3": "COURSE.md — 深度概念講解、圖解、心智模型",
  "overview.deliverable.4": "Lab 鷹架 — 含 TODO 的骨架代碼",
  "overview.deliverable.5": "測試套件 — 使用 Mock，定義期望行為",
  "overview.deliverable.6": "評分腳本 — 可視化進度報告",

  // Components
  "comp.createCourse.type": "Command",
  "comp.createCourse.desc": "完整課程創建流程。輸入主題，自動完成範圍確認 → 架構設計 → 路線圖 → 課程內容 → Lab 鷹架。",
  "comp.createLab.type": "Command",
  "comp.createLab.desc": "針對已有課程，為指定 Phase 生成 Lab 代碼（學生實現文件 + 測試套件 + 評分腳本）。",
  "comp.deployWebsite.type": "Command",
  "comp.deployWebsite.desc": "部署課程網站到 GitHub Pages / Vercel / Netlify，自動生成 CI/CD 配置文件。",
  "comp.courseBuilder.type": "Skill",
  "comp.courseBuilder.desc": "核心方法論技能：底層往上的架構設計、MIT Lab 模式、6 條課程設計原則。",
  "comp.labScaffolder.type": "Agent",
  "comp.labScaffolder.desc": "專家子代理，負責生成 Lab 鷹架代碼。支援 TypeScript、Python、Go、Rust。",

  // Principles tab
  "principles.desc": "6 條經過實踐驗證的課程設計原則，適用於任何工程方向。",
  "principle.1.title": "從下往上的分層架構",
  "principle.1.desc": "最終交付物（學生構建的系統）按依賴關係分層。每層獨立可測，對應一個 Phase。上層依賴下層，下層不感知上層。",
  "principle.2.title": "概念先於代碼",
  "principle.2.desc": "每個 Lab 之前都有概念課，先講清楚「為什麼」再講「怎麼做」。包含心智模型、ASCII 圖解、常見陷阱、與 Lab 的連接。",
  "principle.3.title": "給框架，不給答案",
  "principle.3.desc": "鷹架提供所有類型定義、整合膠水代碼、輔助工具。學生只實現核心算法和關鍵設計決策——這才是真正的學習目標。",
  "principle.4.title": "測試即規格",
  "principle.4.desc": "測試就是說明書。學生透過讀測試來理解期望行為。測試使用 Mock，從簡到難排列，有描述性名稱，可單命令運行。",
  "principle.5.title": "漸進式難度",
  "principle.5.desc": "每個 Phase 的 Lab 按難度標星（⭐ 到 ⭐⭐⭐）。推薦順序從簡單函數開始，逐步到依賴它們的複雜函數。",
  "principle.6.title": "每個 Phase 都能運行",
  "principle.6.desc": "完成每個 Phase 後，學生都有可以運行的東西——不只是測試通過，而是可交互的工件。建立進度感，讓調試更容易。",

  // Commands tab
  "commands.desc": "三個 slash command，覆蓋從創建課程到部署網站的完整流程。",
  "cmd.usage": "用法",
  "cmd.example": "示例",
  "cmd.createCourse.desc": "從零創建一門完整工程實踐課。插件會引導你完成範圍確認、架構設計、路線圖、課程內容、Lab 鷹架全流程。",
  "cmd.createCourse.example": "/create-course 基於 Anthropic Building Effective Agents 構建 AI 編程助手",
  "cmd.createLab.desc": "為已有課程的某個 Phase 生成 Lab 代碼。需要已有課程路線圖。",
  "cmd.createLab.example": "/create-lab Phase 2 of the distributed systems course — Raft consensus",
  "cmd.deployWebsite.desc": "部署課程網站到指定平台。自動生成 CI/CD 配置、檢查 vite.config.ts base 路徑設定。",
  "cmd.deployWebsite.example": "/deploy-website github-pages",

  // Languages tab
  "languages.desc": "四種語言的完整 Lab 鷹架模板，包含項目結構、測試框架、TODO/HINT 模式。",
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
  "lang.go.test": "testing (內建)",
  "lang.go.pkg": "go.mod",
  "lang.go.run": "go test ./...",
  "lang.go.features": "table-driven tests · interface mocks",
  "lang.rust.name": "Rust",
  "lang.rust.test": "cargo test (內建)",
  "lang.rust.pkg": "Cargo.toml",
  "lang.rust.run": "cargo test",
  "lang.rust.features": "#[cfg(test)] · doc tests · trait mocks",

  // Language switcher
  "lang.zhCN": "简中",
  "lang.zhTW": "繁中",
  "lang.en": "EN",

  // Install
  "install.title": "安裝插件",
  "install.step1": "克隆到本地",
  "install.step2": "在項目 .claude/settings.json 中註冊",
  "install.step3": "在對話中輸入 /create-course 開始",
};
