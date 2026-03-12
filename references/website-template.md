# Website Template Reference

Complete reference for the interactive course website template. This document contains the exact patterns, style values, and component structures used by the course-site-generator skill.

## Style Constants

### Code Block

```typescript
const codeBlockStyle: React.CSSProperties = {
  fontSize: 12,
  lineHeight: 1.6,
  color: "#D4D4D8",
  background: "rgba(0,0,0,0.4)",
  border: "1px solid rgba(228,228,231,0.08)",
  borderRadius: 8,
  padding: "14px 18px",
  overflowX: "auto",
  fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
  whiteSpace: "pre",
};
```

### Toggle Button

```typescript
const toggleBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: 12,
  color: "#52525B",
  padding: "4px 0",
  fontFamily: "inherit",
  display: "flex",
  alignItems: "center",
  gap: 6,
};
```

### Navigation Button

```typescript
function navBtnStyle(color: string): React.CSSProperties {
  return {
    padding: "6px 14px",
    background: `${color}12`,
    border: `1px solid ${color}33`,
    borderRadius: 4,
    color: "#A1A1AA",
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "inherit",
  };
}
```

### Page Container

```typescript
const styles = {
  page: {
    fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
    background: "#0A0A0B",
    color: "#E4E4E7",
    minHeight: "100vh",
    position: "relative",
  },
  container: {
    position: "relative",
    zIndex: 10,
    maxWidth: 760,    // LessonPage
    // maxWidth: 960,  // CourseRoadmap
    margin: "0 auto",
    padding: "32px 20px 0",
  },
  card: {
    padding: "16px 20px",
    background: "rgba(228,228,231,0.03)",
    border: "1px solid rgba(228,228,231,0.08)",
    borderRadius: 8,
  },
};
```

## Callout Variant Styles

```typescript
const variantStyles = {
  info:    { bg: "rgba(37,99,235,0.08)",  border: "rgba(37,99,235,0.3)",  icon: "i" },
  warning: { bg: "rgba(217,119,6,0.08)",  border: "rgba(217,119,6,0.3)",  icon: "!" },
  tip:     { bg: "rgba(5,150,105,0.08)",  border: "rgba(5,150,105,0.3)", icon: "tip" },
  quote:   { bg: `${phaseColor}08`,       border: `${phaseColor}44`,      icon: ">" },
};
```

## Phase Card Pattern (CourseRoadmap)

### Header Button

```jsx
<button style={{
  display: "flex", alignItems: "flex-start", gap: 16,
  width: "100%", padding: "16px 0",
  background: "none", border: "none", cursor: "pointer",
  textAlign: "left", fontFamily: "inherit",
}}>
  {/* Icon dot: 40x40 rounded square */}
  <div style={{
    width: 40, height: 40, borderRadius: 8,
    background: `${phase.color}18`,
    border: `1px solid ${phase.color}44`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 18, flexShrink: 0,
    boxShadow: isOpen ? `0 0 20px ${phase.color}33` : "none",
  }}>{phase.icon}</div>

  {/* Text content */}
  <div style={{ flex: 1 }}>
    <span style={{ fontSize: 11, color: phase.color, letterSpacing: "0.08em", textTransform: "uppercase" }}>
      {phase.week}
    </span>
    <div style={{ fontSize: 18, fontWeight: 600, color: "#E4E4E7", margin: "4px 0 2px" }}>
      {phase.title}
    </div>
    <div style={{ fontSize: 12, color: "#52525B", fontStyle: "italic" }}>
      {phase.subtitle}
    </div>
  </div>

  {/* Expand arrow */}
  <div style={{
    color: "#52525B", fontSize: 14,
    transform: isOpen ? "rotate(90deg)" : "rotate(0)",
    transition: "transform 0.2s",
  }}>→</div>
</button>
```

### Connector Line

```jsx
{i < PHASES.length - 1 && (
  <div style={{
    position: "absolute", left: 19, top: 44, bottom: -2,
    width: 1,
    background: `linear-gradient(to bottom, ${phase.color}44, ${nextPhase.color}44)`,
  }} />
)}
```

### Goal Block

```jsx
<div style={{
  padding: "16px 20px",
  background: `${phase.color}08`,
  borderLeft: `2px solid ${phase.color}66`,
  borderRadius: "0 8px 8px 0",
  marginBottom: 24,
  fontSize: 13, lineHeight: 1.7, color: "#A1A1AA",
}}>{phase.goal}</div>
```

### Deliverable Card

```jsx
<div style={{
  padding: 20,
  background: `linear-gradient(135deg, ${color}0A, ${accent}06)`,
  border: `1px solid ${color}22`,
  borderRadius: 8,
}}>
  <code style={{
    fontSize: 13, color: accent,
    background: `${color}15`, padding: "2px 8px", borderRadius: 4,
  }}>{deliverable.name}</code>
  {/* Acceptance criteria with checkbox-style items */}
</div>
```

## Architecture Layer Pattern

```jsx
<div style={{
  display: "flex", alignItems: "stretch",
  borderRadius: 8, overflow: "hidden",
  border: `1px solid ${layer.color}22`,
}}>
  {/* Label (180px) */}
  <div style={{
    width: 180, padding: "16px 20px",
    background: `${layer.color}12`,
    borderRight: `1px solid ${layer.color}22`,
  }}>
    <div style={{ fontSize: 13, fontWeight: 600, color: layer.color }}>{layer.name}</div>
    <div style={{ fontSize: 10, color: "#52525B" }}>Phase {n}</div>
  </div>
  {/* Modules (flex wrap) */}
  <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: 8, padding: 12, background: "rgba(228,228,231,0.02)" }}>
    {layer.modules.map(mod => (
      <div style={{
        padding: "6px 12px",
        background: `${layer.color}0A`,
        border: `1px solid ${layer.color}18`,
        borderRadius: 4, fontSize: 11, color: "#A1A1AA",
      }}>{mod}</div>
    ))}
  </div>
</div>
```

## Principle Card Pattern

```jsx
<div style={{ display: "flex", gap: 20, padding: "24px 0", borderBottom: "1px solid rgba(228,228,231,0.06)" }}>
  <div style={{ fontSize: 32, fontWeight: 800, color: `${color}33`, lineHeight: 1, width: 48 }}>
    {num}
  </div>
  <div>
    <div style={{ fontSize: 15, fontWeight: 600, color: "#E4E4E7", marginBottom: 8 }}>{title}</div>
    <div style={{ fontSize: 13, color: "#71717A", lineHeight: 1.7 }}>{desc}</div>
  </div>
</div>
```

## global.css

```css
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', 'Cascadia Code', monospace;
  background: #0A0A0B;
  color: #E4E4E7;
  -webkit-font-smoothing: antialiased;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
button:hover { opacity: 0.9; }
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #27272A; border-radius: 3px; }
```

## index.html

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Course Title</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
```

## TypeScript Config

### tsconfig.json

```json
{ "files": [], "references": [{ "path": "./tsconfig.app.json" }, { "path": "./tsconfig.node.json" }] }
```

### tsconfig.app.json

```json
{
  "compilerOptions": {
    "target": "ES2020", "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext", "moduleResolution": "bundler",
    "jsx": "react-jsx", "strict": true,
    "noUnusedLocals": true, "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true, "noUncheckedSideEffectImports": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

### tsconfig.node.json

```json
{
  "compilerOptions": {
    "target": "ES2022", "lib": ["ES2023"],
    "module": "ESNext", "moduleResolution": "bundler",
    "strict": true, "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["vite.config.ts"]
}
```
