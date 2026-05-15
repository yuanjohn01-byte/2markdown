"use client";

import CodeMirror from "@uiw/react-codemirror";
import { markdown as markdownLanguage } from "@codemirror/lang-markdown";
import { EditorView } from "@codemirror/view";
import type { LucideIcon } from "lucide-react";
import {
  Bold,
  Code2,
  Heading1,
  Heading2,
  Italic,
  Link,
  List,
  ListOrdered,
  Quote,
  Table2,
} from "lucide-react";
import { useRef } from "react";
import { copy } from "@/content/copy";

type EditorPaneProps = {
  fill?: boolean;
  markdown: string;
  onChange: (value: string) => void;
};

const fixedHeightEditorTheme = EditorView.theme({
  "&": {
    height: "100%",
  },
  ".cm-scroller": {
    overflow: "auto",
  },
  ".cm-content": {
    minHeight: "100%",
  },
});

type MarkdownAction =
  | "bold"
  | "codeBlock"
  | "heading1"
  | "heading2"
  | "inlineCode"
  | "italic"
  | "link"
  | "orderedList"
  | "quote"
  | "table"
  | "unorderedList";

const toolbarItems: Array<{
  action: MarkdownAction;
  icon: LucideIcon;
  label: string;
}> = [
  { action: "heading1", icon: Heading1, label: "Heading 1" },
  { action: "heading2", icon: Heading2, label: "Heading 2" },
  { action: "bold", icon: Bold, label: "Bold" },
  { action: "italic", icon: Italic, label: "Italic" },
  { action: "unorderedList", icon: List, label: "Bullet list" },
  { action: "orderedList", icon: ListOrdered, label: "Numbered list" },
  { action: "quote", icon: Quote, label: "Block quote" },
  { action: "inlineCode", icon: Code2, label: "Inline code" },
  { action: "codeBlock", icon: Code2, label: "Code block" },
  { action: "link", icon: Link, label: "Link" },
  { action: "table", icon: Table2, label: "Table" },
];

export function EditorPane({ fill = false, markdown, onChange }: EditorPaneProps) {
  const editorRef = useRef<EditorView | null>(null);

  return (
    <section
      className={
        fill
          ? "flex h-full min-h-0 flex-col border-t border-slate-200 lg:border-r lg:border-t-0"
          : "flex h-[620px] flex-col border-t border-slate-200 lg:border-r lg:border-t-0"
      }
    >
      <div className="border-b border-slate-200 px-4 py-3 text-sm font-medium text-slate-700">
        {copy.pdfToMarkdown.cta.labels.editorPane}
      </div>
      <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 px-3 py-2">
        {toolbarItems.map(({ action, icon: Icon, label }) => (
          <button
            aria-label={label}
            className="grid size-9 shrink-0 place-items-center rounded-md text-slate-700 hover:bg-white hover:text-slate-950"
            key={action}
            title={label}
            type="button"
            onClick={() => {
              applyMarkdownAction(editorRef.current, action);
              onChange(editorRef.current?.state.doc.toString() ?? markdown);
            }}
          >
            <Icon className="size-4" aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">
        <CodeMirror
          className="h-full"
          value={markdown}
          height="100%"
          extensions={[
            markdownLanguage(),
            EditorView.lineWrapping,
            fixedHeightEditorTheme,
          ]}
          basicSetup={{
            foldGutter: false,
            highlightActiveLine: false,
          }}
          onCreateEditor={(view) => {
            editorRef.current = view;
          }}
          onChange={onChange}
        />
      </div>
    </section>
  );
}

function applyMarkdownAction(view: EditorView | null, action: MarkdownAction) {
  if (!view) {
    return;
  }

  if (action === "heading1") {
    applyHeading(view, 1);
    return;
  }

  if (action === "heading2") {
    applyHeading(view, 2);
    return;
  }

  if (action === "unorderedList") {
    prefixSelectedLines(view, () => "- ");
    return;
  }

  if (action === "orderedList") {
    prefixSelectedLines(view, (index) => `${index + 1}. `);
    return;
  }

  if (action === "quote") {
    prefixSelectedLines(view, () => "> ");
    return;
  }

  if (action === "bold") {
    wrapSelection(view, "**", "**", "bold text");
    return;
  }

  if (action === "italic") {
    wrapSelection(view, "_", "_", "italic text");
    return;
  }

  if (action === "inlineCode") {
    wrapSelection(view, "`", "`", "code");
    return;
  }

  if (action === "codeBlock") {
    wrapSelection(view, "```\n", "\n```", "code");
    return;
  }

  if (action === "link") {
    insertLink(view);
    return;
  }

  insertTable(view);
}

function applyHeading(view: EditorView, level: 1 | 2) {
  const selection = view.state.selection.main;
  const line = view.state.doc.lineAt(selection.from);
  const heading = `${"#".repeat(level)} `;
  const nextText = `${heading}${line.text.replace(/^#{1,6}\s+/, "")}`;

  view.dispatch({
    changes: {
      from: line.from,
      to: line.to,
      insert: nextText,
    },
    selection: {
      anchor: line.from + nextText.length,
    },
  });
  view.focus();
}

function prefixSelectedLines(
  view: EditorView,
  getPrefix: (lineIndex: number) => string,
) {
  const selection = view.state.selection.main;
  const startLine = view.state.doc.lineAt(selection.from);
  const endLine = view.state.doc.lineAt(selection.to);
  const changes = [];

  for (
    let lineNumber = startLine.number;
    lineNumber <= endLine.number;
    lineNumber += 1
  ) {
    const line = view.state.doc.line(lineNumber);
    changes.push({
      from: line.from,
      insert: getPrefix(lineNumber - startLine.number),
    });
  }

  view.dispatch({ changes });
  view.focus();
}

function wrapSelection(
  view: EditorView,
  before: string,
  after: string,
  placeholder: string,
) {
  const selection = view.state.selection.main;
  const selectedText = view.state.sliceDoc(selection.from, selection.to);
  const body = selectedText || placeholder;
  const insert = `${before}${body}${after}`;
  const bodyStart = selection.from + before.length;

  view.dispatch({
    changes: {
      from: selection.from,
      to: selection.to,
      insert,
    },
    selection: {
      anchor: bodyStart,
      head: bodyStart + body.length,
    },
  });
  view.focus();
}

function insertLink(view: EditorView) {
  const selection = view.state.selection.main;
  const selectedText = view.state.sliceDoc(selection.from, selection.to);
  const label = selectedText || "link text";
  const url = "https://example.com";
  const insert = `[${label}](${url})`;

  view.dispatch({
    changes: {
      from: selection.from,
      to: selection.to,
      insert,
    },
    selection: {
      anchor: selection.from + 1,
      head: selection.from + 1 + label.length,
    },
  });
  view.focus();
}

function insertTable(view: EditorView) {
  const selection = view.state.selection.main;
  const insert = [
    "| Column 1 | Column 2 |",
    "| --- | --- |",
    "| Value 1 | Value 2 |",
  ].join("\n");

  view.dispatch({
    changes: {
      from: selection.from,
      to: selection.to,
      insert,
    },
    selection: {
      anchor: selection.from + insert.length,
    },
  });
  view.focus();
}
