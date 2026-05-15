"use client";

import { copy } from "@/content/copy";

type ProgressIndicatorProps = {
  error: string;
  fileName: string;
  status: string;
  tier2PageCount: number;
};

export function ProgressIndicator({
  error,
  fileName,
  status,
  tier2PageCount,
}: ProgressIndicatorProps) {
  return (
    <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm">
      <div className="flex flex-col gap-2 text-slate-600 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="font-medium text-slate-950">
            {copy.pdfToMarkdown.cta.labels.progress}
          </span>{" "}
          {status}
        </div>
        <div className="break-all">{fileName}</div>
      </div>
      {tier2PageCount > 0 && (
        <div className="mt-2 text-amber-700">
          {copy.pdfToMarkdown.cta.status.aiAvailable} {tier2PageCount}
        </div>
      )}
      {error && <div className="mt-2 text-red-600">{error}</div>}
    </div>
  );
}
