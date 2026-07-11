import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Toolbar from "./components/Toolbar.jsx";
import EditorPanel from "./components/EditorPanel.jsx";
import IdCard from "./components/IdCard.jsx";
import Toast from "./components/Toast.jsx";
import { DEFAULT_HTML, LANGUAGES } from "./constants.js";
import { createSnippet, fetchSnippet } from "./api.js";

export default function App() {
  const [code, setCode] = useState(DEFAULT_HTML);
  const [language, setLanguage] = useState("html");
  const [theme, setTheme] = useState("vs-dark");

  const [snippetId, setSnippetId] = useState(null);
  const [shared, setShared] = useState(false); // true right after a successful share, until next edit
  const [sharing, setSharing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);
  const toastTimer = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2200);
  }, []);

  const loadSnippet = useCallback(
    async (id) => {
      setLoading(true);
      try {
        const data = await fetchSnippet(id);
        setCode(data.code);
        setLanguage(data.language || "html");
        setTheme(data.theme || "vs-dark");
        setSnippetId(id);
        setShared(true);
        setCardVisible(true);
        window.history.replaceState(null, "", `#${id}`);
        showToast("Snippet loaded");
      } catch (err) {
        showToast(err.message || "Could not load snippet");
      } finally {
        // small delay so the skeleton doesn't just flash
        setTimeout(() => setLoading(false), 300);
      }
    },
    [showToast]
  );

  // Auto-load a snippet if the URL already has an id in the hash
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) loadSnippet(hash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function markEdited() {
    if (shared) setShared(false);
  }

  function handleCodeChange(v) {
    setCode(v);
    markEdited();
  }
  function handleLanguageChange(v) {
    setLanguage(v);
    markEdited();
  }
  function handleThemeChange(v) {
    setTheme(v);
    markEdited();
  }

  async function handleShare() {
    if (shared || sharing) return;
    setSharing(true);
    try {
      const saved = await createSnippet({ code, language, theme });
      setSnippetId(saved.id);
      setShared(true);
      setCardVisible(true);
      window.history.replaceState(null, "", `#${saved.id}`);
      showToast("Snippet shared!");
    } catch (err) {
      showToast(err.message || "Could not save snippet");
    } finally {
      setSharing(false);
    }
  }

  function handleDetectLanguage(detected) {
    if (!detected || detected === language) return;
    setLanguage(detected);
    const label = LANGUAGES.find((l) => l.value === detected)?.label || detected;
    showToast(`Detected ${label} — switched language`);
  }

  function handleOpen(id) {
    loadSnippet(id);
  }

  function copyId() {
    navigator.clipboard.writeText(snippetId || "").then(() => showToast("ID copied to clipboard"));
  }
  function copyLink() {
    const link = `${window.location.origin}${window.location.pathname}#${snippetId}`;
    navigator.clipboard.writeText(link).then(() => showToast("Link copied to clipboard"));
  }

  return (
    <div className="app">
      <Header onLoad={handleOpen} />

      <Toolbar
        language={language}
        theme={theme}
        onLanguageChange={handleLanguageChange}
        onThemeChange={handleThemeChange}
        onShare={handleShare}
        shareDisabled={shared || sharing}
        sharing={sharing}
      />

      <EditorPanel
        code={code}
        language={language}
        theme={theme}
        onChange={handleCodeChange}
        loading={loading}
        onDetectLanguage={handleDetectLanguage}
      />

      <footer className="footer">
        <span>NoteCode — snippets are saved and readable by anyone with the ID</span>
        <span>{snippetId ? `saved · id ${snippetId}` : "unsaved"}</span>
      </footer>

      <IdCard
        id={snippetId}
        visible={cardVisible}
        onClose={() => setCardVisible(false)}
        onCopyId={copyId}
        onCopyLink={copyLink}
      />

      <Toast message={toastMsg} visible={toastVisible} />
    </div>
  );
}
