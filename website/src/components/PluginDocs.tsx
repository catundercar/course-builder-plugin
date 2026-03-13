import { useState } from "react";
import { useLocale } from "../i18n/LocaleContext";
import LanguageSwitcher from "./LanguageSwitcher";

// ─── Data ────────────────────────────────────────────────────

const COMPONENTS = [
  {
    name: "/create-course",
    typeKey: "comp.createCourse.type",
    descKey: "comp.createCourse.desc",
    color: "#E8453C",
    accent: "#FF6B5E",
    icon: "◈",
    cmdKey: "cmd.createCourse",
    exampleKey: "cmd.createCourse.example",
  },
  {
    name: "/create-lab",
    typeKey: "comp.createLab.type",
    descKey: "comp.createLab.desc",
    color: "#D97706",
    accent: "#F59E0B",
    icon: "◇",
    cmdKey: "cmd.createLab",
    exampleKey: "cmd.createLab.example",
  },
  {
    name: "/deploy-website",
    typeKey: "comp.deployWebsite.type",
    descKey: "comp.deployWebsite.desc",
    color: "#059669",
    accent: "#34D399",
    icon: "⬡",
    cmdKey: "cmd.deployWebsite",
    exampleKey: "cmd.deployWebsite.example",
  },
  {
    name: "course-builder",
    typeKey: "comp.courseBuilder.type",
    descKey: "comp.courseBuilder.desc",
    color: "#7C3AED",
    accent: "#A78BFA",
    icon: "◎",
    cmdKey: null,
    exampleKey: null,
  },
  {
    name: "lab-scaffolder",
    typeKey: "comp.labScaffolder.type",
    descKey: "comp.labScaffolder.desc",
    color: "#2563EB",
    accent: "#60A5FA",
    icon: "⬢",
    cmdKey: null,
    exampleKey: null,
  },
];

const PRINCIPLE_COLORS = ["#E8453C", "#D97706", "#059669", "#7C3AED", "#2563EB", "#DC2626"] as const;

const LANG_DATA = [
  { key: "ts",   icon: "TS", color: "#3178C6" },
  { key: "py",   icon: "PY", color: "#3572A5" },
  { key: "go",   icon: "GO", color: "#00ADD8" },
  { key: "rust", icon: "RS", color: "#CE422B" },
];

// ─── Component ───────────────────────────────────────────────

export default function PluginDocs() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeComp, setActiveComp] = useState<string | null>(null);
  const { t } = useLocale();

  return (
    <div style={{
      fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
      background: "#0A0A0B",
      color: "#E4E4E7",
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(228,228,231,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(228,228,231,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        pointerEvents: "none",
      }} />

      {/* Header */}
      <header style={{
        position: "relative", zIndex: 10,
        padding: "48px 32px 24px",
        borderBottom: "1px solid rgba(228,228,231,0.08)",
      }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{
                display: "inline-block",
                padding: "4px 12px",
                background: "rgba(124,58,237,0.15)",
                border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: 4,
                fontSize: 11,
                letterSpacing: "0.1em",
                color: "#A78BFA",
                marginBottom: 16,
                textTransform: "uppercase",
              }}>
                {t("header.badge")}
              </div>
              <h1 style={{
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 1.2,
                margin: "0 0 8px",
                background: "linear-gradient(135deg, #E4E4E7 0%, #A1A1AA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                {t("header.title")}
              </h1>
              <p style={{ fontSize: 15, color: "#71717A", margin: 0, maxWidth: 600, lineHeight: 1.6 }}>
                {t("header.subtitle1")}<br />
                {t("header.subtitle2")}
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <a
                href="https://github.com/catundercar/course-builder-plugin"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  width: 36, height: 36, borderRadius: 6,
                  border: "1px solid rgba(228,228,231,0.12)",
                  background: "rgba(228,228,231,0.05)",
                  color: "#71717A", textDecoration: "none", transition: "all 0.2s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "#E4E4E7";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(228,228,231,0.25)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "#71717A";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(228,228,231,0.12)";
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <LanguageSwitcher />
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 2, marginTop: 32, flexWrap: "wrap" }}>
            {[
              { key: "overview",   label: t("tab.overview") },
              { key: "principles", label: t("tab.principles") },
              { key: "commands",   label: t("tab.commands") },
              { key: "languages",  label: t("tab.languages") },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  padding: "8px 20px",
                  background: activeTab === tab.key ? "rgba(228,228,231,0.1)" : "transparent",
                  border: "1px solid",
                  borderColor: activeTab === tab.key ? "rgba(228,228,231,0.15)" : "transparent",
                  borderRadius: 4,
                  color: activeTab === tab.key ? "#E4E4E7" : "#52525B",
                  fontSize: 13,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "all 0.2s",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main style={{ position: "relative", zIndex: 10, maxWidth: 960, margin: "0 auto", padding: "32px 32px 80px" }}>

        {/* ── Overview ── */}
        {activeTab === "overview" && (
          <div>
            <p style={{ fontSize: 13, color: "#71717A", marginBottom: 32, lineHeight: 1.7 }}>
              {t("overview.desc")}
            </p>

            {/* Install card */}
            <div style={{
              marginBottom: 32,
              padding: "20px 24px",
              background: "rgba(124,58,237,0.06)",
              border: "1px solid rgba(124,58,237,0.2)",
              borderRadius: 8,
            }}>
              <div style={{ fontSize: 10, color: "#7C3AED", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>
                {t("install.title")}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {[
                  { step: "1", text: t("install.step1"), code: "git clone https://github.com/catundercar/course-builder-plugin" },
                  { step: "2", text: t("install.step2"), code: 'claude --plugin-dir ./course-builder-plugin' },
                  { step: "3", text: t("install.step3"), code: "/course-builder:create-course" },
                ].map(item => (
                  <div key={item.step} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      width: 20, height: 20, borderRadius: "50%",
                      background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.3)",
                      fontSize: 10, color: "#A78BFA", flexShrink: 0, marginTop: 1,
                    }}>{item.step}</span>
                    <div>
                      <div style={{ fontSize: 12, color: "#71717A", marginBottom: 3 }}>{item.text}</div>
                      <code style={{
                        fontSize: 12, color: "#D4D4D8",
                        background: "rgba(0,0,0,0.4)",
                        border: "1px solid rgba(228,228,231,0.08)",
                        borderRadius: 4, padding: "3px 8px",
                      }}>{item.code}</code>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 10, color: "#71717A", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontWeight: 600 }}>
                {t("overview.deliverables")}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(280px,100%), 1fr))", gap: 8 }}>
                {[1, 2, 3, 4, 5, 6].map(i => {
                  const colors = ["#E8453C", "#D97706", "#059669", "#7C3AED", "#2563EB", "#DC2626"];
                  const color = colors[i - 1];
                  return (
                    <div key={i} style={{
                      padding: "12px 16px",
                      background: "rgba(228,228,231,0.03)",
                      border: "1px solid rgba(228,228,231,0.06)",
                      borderRadius: 8,
                      display: "flex", gap: 10, alignItems: "flex-start",
                    }}>
                      <span style={{ color, fontSize: 12, flexShrink: 0, marginTop: 1 }}>✦</span>
                      <span style={{ fontSize: 12, color: "#A1A1AA", lineHeight: 1.6 }}>
                        {t(`overview.deliverable.${i}`)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Components */}
            <div style={{ fontSize: 10, color: "#71717A", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontWeight: 600 }}>
              {t("overview.components")}
            </div>
            {COMPONENTS.map((comp) => {
              const isOpen = activeComp === comp.name;
              return (
                <div key={comp.name} style={{ position: "relative", marginBottom: 2 }}>
                  <button
                    onClick={() => setActiveComp(isOpen ? null : comp.name)}
                    style={{
                      display: "flex", alignItems: "flex-start", gap: 16,
                      width: "100%", padding: "14px 0",
                      background: "none", border: "none", cursor: "pointer",
                      textAlign: "left", fontFamily: "inherit",
                    }}
                  >
                    <div style={{
                      width: 40, height: 40, borderRadius: 8,
                      background: `${comp.color}18`,
                      border: `1px solid ${comp.color}44`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18, flexShrink: 0,
                      boxShadow: isOpen ? `0 0 20px ${comp.color}33` : "none",
                      transition: "all 0.3s",
                    }}>
                      {comp.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <code style={{ fontSize: 14, fontWeight: 600, color: comp.accent, fontFamily: "inherit" }}>
                          {comp.name}
                        </code>
                        <span style={{
                          fontSize: 10, color: comp.color,
                          background: `${comp.color}15`,
                          border: `1px solid ${comp.color}33`,
                          borderRadius: 3, padding: "1px 6px",
                          letterSpacing: "0.08em", textTransform: "uppercase",
                        }}>
                          {t(comp.typeKey)}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: "#52525B", marginTop: 4, lineHeight: 1.5 }}>
                        {t(comp.descKey)}
                      </div>
                    </div>
                    <div style={{
                      color: "#52525B", fontSize: 14, marginTop: 8,
                      transform: isOpen ? "rotate(90deg)" : "rotate(0)",
                      transition: "transform 0.2s",
                    }}>→</div>
                  </button>

                  {isOpen && (
                    <div style={{
                      marginLeft: 56, marginBottom: 16,
                      padding: "16px 20px",
                      background: `${comp.color}06`,
                      borderLeft: `2px solid ${comp.color}44`,
                      borderRadius: "0 8px 8px 0",
                      animation: "fadeIn 0.3s ease",
                    }}>
                      <div style={{ fontSize: 13, color: "#A1A1AA", lineHeight: 1.7, marginBottom: comp.cmdKey ? 12 : 0 }}>
                        {t(comp.descKey)}
                      </div>
                      {comp.cmdKey && (
                        <div>
                          <div style={{ fontSize: 10, color: "#52525B", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>
                            {t("cmd.example")}
                          </div>
                          <code style={{
                            display: "block", fontSize: 12,
                            color: comp.accent,
                            background: "rgba(0,0,0,0.4)",
                            border: `1px solid ${comp.color}22`,
                            borderRadius: 4, padding: "8px 12px",
                          }}>
                            {t(comp.exampleKey!)}
                          </code>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── Principles ── */}
        {activeTab === "principles" && (
          <div>
            <p style={{ fontSize: 13, color: "#71717A", marginBottom: 32, lineHeight: 1.7 }}>
              {t("principles.desc")}
            </p>
            {[1, 2, 3, 4, 5, 6].map((n, i) => (
              <div key={n} style={{
                display: "flex", gap: 20, padding: "24px 0",
                borderBottom: i < 5 ? "1px solid rgba(228,228,231,0.06)" : "none",
              }}>
                <div style={{
                  fontSize: 32, fontWeight: 800,
                  color: `${PRINCIPLE_COLORS[i]}33`,
                  lineHeight: 1, flexShrink: 0, width: 48,
                }}>
                  {String(n).padStart(2, "0")}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#E4E4E7", marginBottom: 8 }}>
                    {t(`principle.${n}.title`)}
                  </div>
                  <div style={{ fontSize: 13, color: "#71717A", lineHeight: 1.7 }}>
                    {t(`principle.${n}.desc`)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Commands ── */}
        {activeTab === "commands" && (
          <div>
            <p style={{ fontSize: 13, color: "#71717A", marginBottom: 32, lineHeight: 1.7 }}>
              {t("commands.desc")}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {COMPONENTS.filter(c => c.cmdKey).map((comp) => (
                <div key={comp.name} style={{
                  padding: 20,
                  background: `linear-gradient(135deg, ${comp.color}0A, ${comp.accent}06)`,
                  border: `1px solid ${comp.color}22`,
                  borderRadius: 8,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
                    <code style={{
                      fontSize: 14, fontWeight: 700,
                      color: comp.accent,
                      background: `${comp.color}18`,
                      padding: "3px 10px", borderRadius: 4, fontFamily: "inherit",
                    }}>
                      /course-builder:{comp.name.replace("/", "")}
                    </code>
                    <span style={{
                      fontSize: 10, color: comp.color,
                      border: `1px solid ${comp.color}33`,
                      borderRadius: 3, padding: "2px 6px",
                      letterSpacing: "0.08em", textTransform: "uppercase",
                    }}>
                      {t(comp.typeKey)}
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: "#A1A1AA", lineHeight: 1.7, margin: "0 0 14px" }}>
                    {t(`${comp.cmdKey}.desc`)}
                  </p>
                  <div style={{ fontSize: 10, color: "#52525B", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>
                    {t("cmd.example")}
                  </div>
                  <code style={{
                    display: "block", fontSize: 12,
                    color: comp.accent,
                    background: "rgba(0,0,0,0.4)",
                    border: `1px solid ${comp.color}22`,
                    borderRadius: 4, padding: "10px 14px",
                  }}>
                    {t(`${comp.cmdKey}.example`)}
                  </code>
                </div>
              ))}
            </div>

            {/* Usage note */}
            <div style={{
              marginTop: 24,
              padding: "14px 18px",
              background: "rgba(37,99,235,0.06)",
              borderLeft: "3px solid rgba(37,99,235,0.3)",
              borderRadius: "0 6px 6px 0",
              fontSize: 12, color: "#71717A", lineHeight: 1.7,
            }}>
              Commands are namespaced: <code style={{ color: "#60A5FA" }}>/course-builder:create-course</code>.
              The plugin name is used as the namespace prefix to prevent conflicts between plugins.
            </div>
          </div>
        )}

        {/* ── Languages ── */}
        {activeTab === "languages" && (
          <div>
            <p style={{ fontSize: 13, color: "#71717A", marginBottom: 32, lineHeight: 1.7 }}>
              {t("languages.desc")}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(420px,100%), 1fr))", gap: 16 }}>
              {LANG_DATA.map((lang) => (
                <div key={lang.key} style={{
                  padding: 20,
                  background: "rgba(228,228,231,0.03)",
                  border: `1px solid ${lang.color}22`,
                  borderRadius: 8,
                }}>
                  {/* Language header */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 6,
                      background: `${lang.color}15`,
                      border: `1px solid ${lang.color}33`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 700, color: lang.color,
                    }}>
                      {lang.icon}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#E4E4E7" }}>
                      {t(`lang.${lang.key}.name`)}
                    </div>
                  </div>
                  {/* Details */}
                  {[
                    { label: "Test", valueKey: `lang.${lang.key}.test` },
                    { label: "Package", valueKey: `lang.${lang.key}.pkg` },
                    { label: "Run", valueKey: `lang.${lang.key}.run` },
                  ].map(row => (
                    <div key={row.label} style={{
                      display: "flex", gap: 12, padding: "6px 0",
                      borderBottom: "1px solid rgba(228,228,231,0.04)",
                      alignItems: "center",
                    }}>
                      <span style={{ fontSize: 10, color: "#52525B", width: 54, flexShrink: 0, letterSpacing: "0.06em" }}>
                        {row.label}
                      </span>
                      <code style={{ fontSize: 12, color: "#A1A1AA" }}>{t(row.valueKey)}</code>
                    </div>
                  ))}
                  <div style={{ marginTop: 10, fontSize: 11, color: "#52525B" }}>
                    {t(`lang.${lang.key}.features`)}
                  </div>
                </div>
              ))}
            </div>

            {/* TODO pattern example */}
            <div style={{ marginTop: 32 }}>
              <div style={{ fontSize: 10, color: "#71717A", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>
                TODO / HINT Pattern
              </div>
              <pre style={{
                fontSize: 12, lineHeight: 1.6,
                color: "#D4D4D8",
                background: "rgba(0,0,0,0.4)",
                border: "1px solid rgba(228,228,231,0.08)",
                borderRadius: 8, padding: "16px 20px",
                overflowX: "auto", fontFamily: "inherit",
              }}>{`def build_messages(self, tools: list[Tool]) -> list[Message]:
    """
    Build the message list for the LLM API call.

    TODO: Implement this method

    Requirements:
    1. Include system message if system_prompt is set
    2. Include all conversation history messages
    3. Include tool definitions if tools list is non-empty

    HINT: The Anthropic API expects tools in the 'tools' parameter,
          not inside the messages array.

    HINT: System prompt goes in a separate 'system' key, not as
          a message with role='system'.
    """
    # TODO: Implement
    # Step 1: Initialize empty message list
    # Step 2: Add each history message
    # Step 3: Return the list
    raise NotImplementedError("TODO: implement build_messages")`}</pre>
            </div>
          </div>
        )}
      </main>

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
            catundercar/course-builder-plugin
          </a>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        * { box-sizing: border-box; }
        button:hover { opacity: 0.9; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #27272A; border-radius: 3px; }
      `}</style>
    </div>
  );
}
