"use client";

import { Upload } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { copy } from "@/content/copy";

type FileDropZoneProps = {
  disabled: boolean;
  error: string;
  onFile: (file: File) => void;
  onSample: () => void;
  status: string;
};

export function FileDropZone({
  disabled,
  error,
  onFile,
  onSample,
  status,
}: FileDropZoneProps) {
  const { getInputProps, getRootProps, isDragActive } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
    },
    disabled,
    maxFiles: 1,
    multiple: false,
    onDrop: (acceptedFiles) => {
      const [file] = acceptedFiles;

      if (file) {
        onFile(file);
      }
    },
  });

  return (
    <div className="p-4 md:p-6">
      <div
        {...getRootProps()}
        className={
          isDragActive
            ? "grid min-h-72 cursor-pointer place-items-center rounded-lg border-2 border-emerald-500 bg-emerald-50 p-8 text-center"
            : "grid min-h-72 cursor-pointer place-items-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center hover:border-slate-400"
        }
      >
        <input {...getInputProps()} />
        <div className="max-w-xl">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-white text-slate-800 shadow-sm">
            <Upload className="size-5" aria-hidden="true" />
          </div>
          <p className="mt-5 text-lg font-medium text-slate-950">
            {copy.pdfToMarkdown.hero.dropZoneText}
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              className="h-10 rounded-md bg-slate-950 px-4 text-sm font-medium text-white hover:bg-slate-800"
              disabled={disabled}
              type="button"
            >
              {copy.pdfToMarkdown.cta.buttons.upload}
            </button>
            <button
              className="h-10 rounded-md border border-slate-300 px-4 text-sm font-medium text-slate-700 hover:bg-white"
              disabled={disabled}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onSample();
              }}
            >
              {copy.pdfToMarkdown.hero.sampleButtonText}
            </button>
          </div>
          <p className="mt-4 text-sm text-slate-500">{status}</p>
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
