// Lightweight, dependency-free language sniffing. Not perfect — it's a
// heuristic scorer, not a parser — but good enough to save the user a click
// most of the time. Returns one of the values in constants.js's LANGUAGES,
// or null if nothing scores confidently enough to act on.

export function detectLanguage(code) {
  if (!code) return null;
  const trimmed = code.trim();
  if (!trimmed) return null;

  // JSON is easy to be sure about: if it parses, it's JSON.
  if (trimmed[0] === "{" || trimmed[0] === "[") {
    try {
      JSON.parse(trimmed);
      return "json";
    } catch {
      /* not JSON, fall through */
    }
  }

  const scores = {
    html: 0,
    css: 0,
    javascript: 0,
    typescript: 0,
    python: 0,
    cpp: 0,
    markdown: 0,
  };

  // ---- HTML ----
  if (/<!doctype html/i.test(trimmed)) scores.html += 5;
  if (/<html[\s>]/i.test(trimmed) || /<\/html>/i.test(trimmed)) scores.html += 4;
  if (/<\/?(div|body|head|span|section|input|script|style)[\s>]/i.test(trimmed)) scores.html += 3;
  if (/<\/?[a-z][\w-]*(\s[^>]*)?>/i.test(trimmed)) scores.html += 1;

  // ---- CSS ---- (selector { property: value; } with no function/def bodies)
  if (/[.#]?[\w-]+\s*\{[^{}]*:[^{}]*;[^{}]*\}/.test(trimmed)) scores.css += 3;
  if (/@media|@import|@keyframes|!important/.test(trimmed)) scores.css += 3;
  if (/^[.#][\w-]+/m.test(trimmed)) scores.css += 2;

  // ---- Python ----
  if (/^\s*def\s+\w+\s*\(.*\)\s*:/m.test(trimmed)) scores.python += 4;
  if (/^\s*(import|from)\s+\w+/m.test(trimmed) && !/;/.test(trimmed)) scores.python += 2;
  if (/\bprint\(/.test(trimmed)) scores.python += 2;
  if (/^\s*(elif|else)\s*:/m.test(trimmed)) scores.python += 2;
  if (/^\s*class\s+\w+.*:\s*$/m.test(trimmed)) scores.python += 2;

  // ---- C++ ----
  if (/#include\s*<\w+>/.test(trimmed)) scores.cpp += 5;
  if (/\bstd::/.test(trimmed)) scores.cpp += 3;
  if (/\bint\s+main\s*\(/.test(trimmed)) scores.cpp += 3;
  if (/\bcout\s*<<|cin\s*>>/.test(trimmed)) scores.cpp += 2;

  // ---- TypeScript ----
  if (/:\s*(string|number|boolean|any|void|unknown)\b/.test(trimmed)) scores.typescript += 3;
  if (/\binterface\s+\w+/.test(trimmed) || /\btype\s+\w+\s*=/.test(trimmed)) scores.typescript += 3;
  if (/\bimport\s+type\s/.test(trimmed)) scores.typescript += 2;
  if (/<\w+>\s*\(/.test(trimmed)) scores.typescript += 1; // generics, weak signal

  // ---- JavaScript ----
  if (/\bfunction\b|\bconst\b|\blet\b|=>/.test(trimmed)) scores.javascript += 2;
  if (/console\.log\(/.test(trimmed)) scores.javascript += 2;
  if (/\bdocument\.|window\./.test(trimmed)) scores.javascript += 1;

  // TS implies most JS signals too — if TS is confident, don't double count as JS
  if (scores.typescript >= 3) scores.javascript = Math.max(0, scores.javascript - 2);

  // ---- Markdown ----
  if (/^#{1,6}\s+\S/m.test(trimmed) && scores.html === 0) scores.markdown += 3;
  if (/\[.+?\]\(.+?\)/.test(trimmed)) scores.markdown += 2;
  if (/^\s*[-*]\s+\S/m.test(trimmed) && scores.html === 0 && scores.css === 0) scores.markdown += 1;

  const [bestLang, bestScore] = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];

  // Require a minimum confidence before we act — avoids flip-flopping on
  // tiny or ambiguous pastes (e.g. a single word, a one-line snippet).
  return bestScore >= 3 ? bestLang : null;
}
