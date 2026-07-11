import { LANGUAGES, THEMES } from "../constants.js";

export default function Toolbar({
  language,
  theme,
  onLanguageChange,
  onThemeChange,
  onShare,
  shareDisabled,
  sharing,
}) {
  return (
    <div className="toolbar">
      <div className="tabgroup">
        <span className="tab-label">Language</span>
        <select value={language} onChange={(e) => onLanguageChange(e.target.value)}>
          {LANGUAGES.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      <div className="tabgroup">
        <span className="tab-label">Theme</span>
        <select value={theme} onChange={(e) => onThemeChange(e.target.value)}>
          {THEMES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className="spacer" />

      <button className="share-btn" onClick={onShare} disabled={shareDisabled}>
        <span className="dot" />
        {sharing ? "Sharing…" : "Share"}
      </button>
    </div>
  );
}
