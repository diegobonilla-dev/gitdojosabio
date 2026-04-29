"use client";

import Editor from "@monaco-editor/react";

interface CSSEditorProps {
  value: string;
  onChange: (value: string) => void;
  height?: string;
  readOnly?: boolean;
  language?: string;
  noBorder?: boolean;
}

/**
 * Generic Monaco-based code editor.
 * Despite the legacy name, this editor is used for any language (shell, bash,
 * git commands, etc.) via the `language` prop. Defaults to "shell".
 */
export default function CSSEditor({
  value,
  onChange,
  height = "300px",
  readOnly = false,
  language = "shell",
}: CSSEditorProps) {
  return (
    <Editor
      height={height}
      defaultLanguage={language}
      value={value}
      onChange={(v) => onChange(v ?? "")}
      theme="vs-dark"
      options={{
        readOnly,
        fontSize: 14,
        fontFamily: "JetBrains Mono, Fira Code, monospace",
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        wordWrap: "on",
        lineNumbers: "on",
        renderLineHighlight: "line",
        padding: { top: 12, bottom: 12 },
        automaticLayout: true,
        tabSize: 2,
      }}
      beforeMount={(monaco) => {
        monaco.editor.defineTheme("git-dojo", {
          base: "vs-dark",
          inherit: true,
          rules: [
            { token: "comment", foreground: "6c7086", fontStyle: "italic" },
            { token: "keyword", foreground: "fb923c" },
            { token: "string", foreground: "a6e3a1" },
            { token: "number", foreground: "f38ba8" },
          ],
          colors: {
            "editor.background": "#181825",
            "editor.foreground": "#cdd6f4",
            "editorLineNumber.foreground": "#45475a",
            "editorLineNumber.activeForeground": "#fb923c",
            "editor.lineHighlightBackground": "#1e1e2e",
            "editor.selectionBackground": "#45475a55",
          },
        });
      }}
      onMount={(_editor, monaco) => {
        monaco.editor.setTheme("git-dojo");
      }}
    />
  );
}
