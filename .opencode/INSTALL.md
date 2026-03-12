# Course Builder — OpenCode Installation

Install course-builder skills into OpenCode via symlink.

## Install

```bash
# Clone the plugin
git clone https://github.com/catundercar/course-builder-plugin ~/.config/opencode/course-builder-plugin

# Symlink skills so OpenCode can discover them
# macOS / Linux
ln -s ~/.config/opencode/course-builder-plugin/skills ~/.config/opencode/skills/course-builder

# Windows (PowerShell as admin)
New-Item -ItemType Junction `
  -Path "$env:APPDATA\opencode\skills\course-builder" `
  -Target "$env:APPDATA\opencode\course-builder-plugin\skills"
```

## Update

```bash
cd ~/.config/opencode/course-builder-plugin && git pull
```

## Uninstall

```bash
rm ~/.config/opencode/skills/course-builder
```

## Verification

After restarting OpenCode, ask: "Do you have course builder skills available?"

## Available Skills

| Skill | Triggers automatically when... |
|---|---|
| `course-builder` | User asks to create a course, curriculum, or learning path |
| `course-architecture` | User asks to design layered system architecture for teaching |
| `lab-design` | User asks to create lab exercises, TODO patterns, or test suites |
