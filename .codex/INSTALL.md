# Course Builder — Codex Installation

Install course-builder skills into Codex via symlink.

## Install

```bash
# Clone the plugin
git clone https://github.com/catundercar/course-builder-plugin ~/.config/course-builder-plugin

# Symlink skills into Codex skills directory
# macOS / Linux
ln -s ~/.config/course-builder-plugin/skills ~/.codex/skills/course-builder

# Windows (PowerShell as admin)
New-Item -ItemType Junction -Path "$env:USERPROFILE\.codex\skills\course-builder" -Target "$env:USERPROFILE\.config\course-builder-plugin\skills"
```

## Update

```bash
cd ~/.config/course-builder-plugin && git pull
```

## Uninstall

```bash
rm ~/.codex/skills/course-builder
```

## Available Skills

After installation, the following skills are available in Codex:

| Skill | Triggers automatically when... |
|---|---|
| `course-builder` | User asks to create a course, curriculum, or learning path |
| `course-architecture` | User asks to design system architecture for a course |
| `lab-design` | User asks to create lab exercises, TODOs, or test scaffolding |
