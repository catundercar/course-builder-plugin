import { useLocale, type Locale } from "../i18n/LocaleContext";

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();

  const locales: Locale[] = ["zh-CN", "zh-TW", "en"];
  const labels: Record<Locale, string> = {
    "zh-CN": t("lang.zhCN"),
    "zh-TW": t("lang.zhTW"),
    en: t("lang.en"),
  };

  return (
    <div style={{ display: "flex", gap: 2 }}>
      {locales.map((l) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          style={{
            padding: "4px 10px",
            background: locale === l ? "rgba(228,228,231,0.1)" : "transparent",
            border: "1px solid",
            borderColor: locale === l ? "rgba(228,228,231,0.15)" : "transparent",
            borderRadius: 4,
            color: locale === l ? "#E4E4E7" : "#52525B",
            fontSize: 12,
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "all 0.2s",
          }}
        >
          {labels[l]}
        </button>
      ))}
    </div>
  );
}
