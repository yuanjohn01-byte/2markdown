"use client";

import { useEffect, useRef, useState } from "react";
import { copy } from "@/content/copy";

type OriginalPdfDrawerProps = {
  fill?: boolean;
  fileUrl: string;
};

export function OriginalPdfDrawer({ fill = false, fileUrl }: OriginalPdfDrawerProps) {
  const pagesRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function renderPages() {
      if (!fileUrl || !pagesRef.current) {
        return;
      }

      pagesRef.current.replaceChildren();
      setPageCount(0);

      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");

      if (!pdfjs.GlobalWorkerOptions.workerSrc) {
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      }

      const loadingTask = pdfjs.getDocument({
        url: fileUrl,
        cMapPacked: true,
        cMapUrl: "/pdfjs/cmaps/",
        standardFontDataUrl: "/pdfjs/standard_fonts/",
        useWorkerFetch: false,
      });
      const pdf = await loadingTask.promise;

      cleanup = () => {
        pagesRef.current?.replaceChildren();
        void pdf.destroy();
      };

      if (cancelled || !pagesRef.current) {
        await pdf.destroy();
        return;
      }

      setPageCount(pdf.numPages);

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        if (cancelled || !pagesRef.current) {
          return;
        }

        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 0.8 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          return;
        }

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.className = "mx-auto max-w-full rounded-md bg-white shadow-sm";

        const pageShell = document.createElement("div");
        pageShell.className = pageNumber > 1 ? "mt-4" : "";
        pageShell.appendChild(canvas);
        pagesRef.current.appendChild(pageShell);

        const renderTask = page.render({
          canvas,
          canvasContext: context,
          viewport,
        });

        await renderTask.promise;
      }
    }

    void renderPages();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [fileUrl]);

  return (
    <section
      className={
        fill
          ? "flex h-full min-h-0 flex-col border-t border-slate-200 bg-slate-100 lg:border-r lg:border-t-0"
          : "flex h-[620px] flex-col border-t border-slate-200 bg-slate-100 lg:border-r lg:border-t-0"
      }
    >
      <div className="border-b border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
        {copy.pdfToMarkdown.cta.labels.originalPdfPane}
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-4">
        <div ref={pagesRef} />
        {pageCount > 0 && (
          <div className="mt-3 text-center text-xs text-slate-500">
            {pageCount}
          </div>
        )}
      </div>
    </section>
  );
}
