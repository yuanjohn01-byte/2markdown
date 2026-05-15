"use client";

import {
  Bot,
  Copy,
  Download,
  Eye,
  FileCode,
  FileText,
  PanelLeftClose,
} from "lucide-react";
import { copy } from "@/content/copy";

type ToolbarProps = {
  canUseAiMode: boolean;
  fileName: string;
  onCopyMarkdown: () => void;
  onDownloadHtml: () => void;
  onDownloadMarkdown: () => void;
  onOpenInObsidian: () => void;
  onToggleOriginal: () => void;
  onUseAiMode: () => void;
  showOriginal: boolean;
};

export function Toolbar({
  canUseAiMode,
  fileName,
  onCopyMarkdown,
  onDownloadHtml,
  onDownloadMarkdown,
  onOpenInObsidian,
  onToggleOriginal,
  onUseAiMode,
  showOriginal,
}: ToolbarProps) {
  return (
    <div className="flex flex-col gap-3 p-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="min-w-0 text-sm text-slate-600">
        <span className="font-medium text-slate-950">
          {copy.pdfToMarkdown.cta.labels.fileName}
        </span>{" "}
        <span className="break-all">{fileName}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ToolButton
          icon={showOriginal ? PanelLeftClose : Eye}
          label={
            showOriginal
              ? copy.pdfToMarkdown.cta.buttons.hideOriginalPdf
              : copy.pdfToMarkdown.cta.buttons.showOriginalPdf
          }
          onClick={onToggleOriginal}
        />
        <ToolButton
          icon={Copy}
          label={copy.pdfToMarkdown.cta.buttons.copyMarkdown}
          onClick={onCopyMarkdown}
        />
        <ToolButton
          icon={FileText}
          label={copy.pdfToMarkdown.cta.buttons.downloadMd}
          onClick={onDownloadMarkdown}
        />
        <ToolButton
          icon={FileCode}
          label={copy.pdfToMarkdown.cta.buttons.downloadHtml}
          onClick={onDownloadHtml}
        />
        <ToolButton
          icon={Download}
          label={copy.pdfToMarkdown.cta.buttons.openInObsidian}
          onClick={onOpenInObsidian}
        />
        <ToolButton
          disabled={!canUseAiMode}
          icon={Bot}
          label={copy.pdfToMarkdown.cta.buttons.useAiMode}
          onClick={onUseAiMode}
        />
      </div>
    </div>
  );
}

function ToolButton({
  disabled,
  icon: Icon,
  label,
  onClick,
}: {
  disabled?: boolean;
  icon: typeof Copy;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      disabled={disabled}
      title={label}
      type="button"
      onClick={onClick}
    >
      <Icon className="size-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
