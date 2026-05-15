"use client";

import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { copy } from "@/content/copy";
import { normalizeMarkdown } from "@/lib/renderers/markdown";

type PreviewPaneProps = {
  fill?: boolean;
  markdown: string;
};

export function PreviewPane({ fill = false, markdown }: PreviewPaneProps) {
  const normalizedMarkdown = normalizeMarkdown(markdown);

  return (
    <section
      className={
        fill
          ? "flex h-full min-h-0 flex-col border-t border-slate-200 lg:border-t-0"
          : "flex h-[620px] flex-col border-t border-slate-200 lg:border-t-0"
      }
    >
      <div className="border-b border-slate-200 px-4 py-3 text-sm font-medium text-slate-700">
        {copy.pdfToMarkdown.cta.labels.previewPane}
      </div>
      <div
        className="prose prose-slate min-h-0 max-w-none flex-1 overflow-auto p-5"
        data-testid="markdown-preview"
      >
        <ReactMarkdown
          rehypePlugins={[rehypeHighlight, rehypeKatex]}
          remarkPlugins={[remarkGfm, remarkMath]}
        >
          {normalizedMarkdown}
        </ReactMarkdown>
      </div>
    </section>
  );
}
