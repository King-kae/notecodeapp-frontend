import Editor from "@monaco-editor/react";
import SkeletonLoader from "./SkeletonLoader.jsx";
import { detectLanguage } from "../utils/detectLanguage.js";

export default function EditorPanel({ code, language, theme, onChange, loading, onDetectLanguage }) {
  function handleMount(editor) {
    editor.onDidPaste(() => {
      const detected = detectLanguage(editor.getValue());
      if (detected) onDetectLanguage?.(detected);
    });
  }

  return (
    <div className="board-frame editor-height">
      {loading ? (
        <SkeletonLoader />
      ) : (
        <Editor
          height="100%"
          language={language}
          theme={theme}
          value={code}
          onChange={(v) => onChange(v ?? "")}
          onMount={handleMount}
          loading={<SkeletonLoader />}
          options={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 12 },
          }}
        />
      )}
    </div>
  );
}
