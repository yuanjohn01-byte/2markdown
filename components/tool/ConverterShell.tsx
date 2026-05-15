"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { classifyPdf, type PageClassification } from "@/lib/classification/pageClassifier";
import { copy } from "@/content/copy";
import { FileDropZone } from "./FileDropZone";
import { PrivacyBanner } from "./PrivacyBanner";
import { ProgressIndicator } from "./ProgressIndicator";
import { Toolbar } from "./Toolbar";

const maxFileSize = 50 * 1024 * 1024;

const EditorPane = dynamic(
  () => import("./EditorPane").then((module) => module.EditorPane),
  {
    ssr: false,
    loading: () => (
      <WorkspacePaneLoading label={copy.pdfToMarkdown.cta.labels.editorPane} />
    ),
  },
);

const PreviewPane = dynamic(
  () => import("./PreviewPane").then((module) => module.PreviewPane),
  {
    ssr: false,
    loading: () => (
      <WorkspacePaneLoading label={copy.pdfToMarkdown.cta.labels.previewPane} />
    ),
  },
);

const OriginalPdfDrawer = dynamic(
  () => import("./OriginalPdfDrawer").then((module) => module.OriginalPdfDrawer),
  {
    ssr: false,
    loading: () => (
      <WorkspacePaneLoading
        label={copy.pdfToMarkdown.cta.labels.originalPdfPane}
        muted
      />
    ),
  },
);

type ConversionStatus =
  | "idle"
  | "loadingPdf"
  | "classifying"
  | "converting"
  | "convertingAi"
  | "complete";

type ActiveMobileTab = "edit" | "preview" | "pdf";

type ConvertResponse = {
  markdown?: string;
  error?: {
    code?: string;
    detail?: string;
  };
};

type VerifyTurnstileResponse = {
  turnstileToken?: string;
};

type PublicConfigResponse = {
  turnstileSiteKey?: string | null;
};

export function ConverterShell() {
  const [markdown, setMarkdown] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [status, setStatus] = useState<ConversionStatus>("idle");
  const [error, setError] = useState("");
  const [tier, setTier] = useState<"tier1" | "tier2">("tier1");
  const [classifications, setClassifications] = useState<PageClassification[]>([]);
  const [showOriginal, setShowOriginal] = useState(false);
  const [activeMobileTab, setActiveMobileTab] =
    useState<ActiveMobileTab>("edit");
  const [showAiConfirm, setShowAiConfirm] = useState(false);
  const [aiTurnstileCredential, setAiTurnstileCredential] = useState("");
  const [turnstileSiteKey, setTurnstileSiteKey] = useState("");
  const [transientStatus, setTransientStatus] = useState("");

  const tier2PageCount = useMemo(
    () => classifications.filter((page) => page.tier === "tier2").length,
    [classifications],
  );
  const hasTurnstileSiteKey = turnstileSiteKey.length > 0;

  useEffect(() => {
    let cancelled = false;

    fetch("/api/config")
      .then(async (response) => {
        if (!response.ok) {
          return null;
        }

        return (await response.json()) as PublicConfigResponse;
      })
      .then((payload) => {
        if (!cancelled && payload?.turnstileSiteKey) {
          setTurnstileSiteKey(payload.turnstileSiteKey);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  const handleFile = useCallback(async (file: File) => {
    setError("");
    setTransientStatus("");

    if (file.size > maxFileSize) {
      setError(copy.pdfToMarkdown.cta.errors.fileTooLarge);
      return;
    }

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError(copy.pdfToMarkdown.cta.errors.invalidMimeType);
      return;
    }

    setStatus("loadingPdf");
    setFileName(file.name);
    setSourceFile(file);
    setTier("tier1");
    setAiTurnstileCredential("");
    setShowOriginal(false);

    if (fileUrl) {
      URL.revokeObjectURL(fileUrl);
    }

    setFileUrl(URL.createObjectURL(file));

    try {
      const [{ extractedPdfToDocAST, extractPdf }, { normalizeMarkdown, renderMarkdown }] =
        await Promise.all([
          import("@/lib/parsers/pdf"),
          import("@/lib/renderers/markdown"),
        ]);
      const input = await file.arrayBuffer();
      setStatus("classifying");
      const extracted = await extractPdf(input);
      const nextClassifications = classifyPdf(extracted);
      setClassifications(nextClassifications);
      const hasTextLayer = nextClassifications.some((page) => page.hasTextLayer);

      if (!hasTextLayer) {
        setMarkdown(copy.pdfToMarkdown.cta.fallbackMarkdown.noTextLayer);
        setError(copy.pdfToMarkdown.cta.errors.noTextLayer);
        setStatus("complete");
        setActiveMobileTab("edit");
        return;
      }

      setStatus("converting");
      const doc = extractedPdfToDocAST(extracted);
      setMarkdown(normalizeMarkdown(renderMarkdown(doc)));
      setStatus("complete");
      setActiveMobileTab("edit");
    } catch (conversionError) {
      console.error(conversionError);
      setError(copy.pdfToMarkdown.cta.errors.conversionFailed);
      setStatus("idle");
    }
  }, [fileUrl]);

  const handleSample = useCallback(async () => {
    setError("");

    try {
      const response = await fetch("/sample.pdf");
      const blob = await response.blob();
      await handleFile(new File([blob], "sample.pdf", { type: "application/pdf" }));
    } catch (sampleError) {
      console.error(sampleError);
      setError(copy.pdfToMarkdown.cta.errors.sampleLoadFailed);
    }
  }, [handleFile]);

  const handleCopyMarkdown = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setTransientStatus(copy.pdfToMarkdown.cta.status.copied);
    } catch (clipboardError) {
      console.error(clipboardError);
      setError(copy.pdfToMarkdown.cta.errors.clipboardFailed);
    }
  }, [markdown]);

  const handleDownload = useCallback((kind: "md" | "html") => {
    const body =
      kind === "md"
        ? markdown
        : `<!doctype html><html><body>${markdownToPlainHtml(markdown)}</body></html>`;
    const blob = new Blob([body], {
      type: kind === "md" ? "text/markdown;charset=utf-8" : "text/html;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${fileName.replace(/\.pdf$/i, "") || "converted"}.${kind}`;
    anchor.click();
    URL.revokeObjectURL(url);
  }, [fileName, markdown]);

  const handleOpenInObsidian = useCallback(() => {
    window.location.href = `obsidian://new?content=${encodeURIComponent(markdown)}`;
  }, [markdown]);

  const handleUseAiMode = useCallback(() => {
    if (!sourceFile) {
      setError(copy.pdfToMarkdown.cta.errors.aiModeUnavailable);
      return;
    }

    setAiTurnstileCredential("");
    setShowAiConfirm(true);
  }, [sourceFile]);

  const handleTurnstileVerified = useCallback(async (token: string) => {
    try {
      const response = await fetch("/api/verify-turnstile", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ token }),
      });
      const payload = (await response.json().catch(() => ({}))) as
        | VerifyTurnstileResponse
        | ConvertResponse;

      if (!response.ok || !("turnstileToken" in payload) || !payload.turnstileToken) {
        throw new Error("Turnstile verification failed");
      }

      setError("");
      setAiTurnstileCredential(payload.turnstileToken);
    } catch (turnstileError) {
      console.error(turnstileError);
      setAiTurnstileCredential("");
      setError(copy.pdfToMarkdown.cta.errors.turnstileFailed);
    }
  }, []);

  const handleTurnstileError = useCallback(() => {
    setAiTurnstileCredential("");
    setError(copy.pdfToMarkdown.cta.errors.turnstileFailed);
  }, []);

  const confirmAiMode = useCallback(async () => {
    if (!sourceFile) {
      setError(copy.pdfToMarkdown.cta.errors.aiModeUnavailable);
      return;
    }

    if (hasTurnstileSiteKey && !aiTurnstileCredential) {
      setError(copy.pdfToMarkdown.cta.errors.turnstileFailed);
      return;
    }

    setShowAiConfirm(false);
    setTier("tier2");
    setError("");
    setTransientStatus("");
    setStatus("convertingAi");

    try {
      const formData = new FormData();
      formData.set("file", sourceFile);

      if (aiTurnstileCredential) {
        formData.set("turnstileToken", aiTurnstileCredential);
      }

      const response = await fetch("/api/convert", {
        method: "POST",
        body: formData,
      });
      const payload = (await response.json().catch(() => ({}))) as ConvertResponse;

      if (!response.ok || !payload.markdown) {
        setError(resolveApiErrorMessage(payload.error?.code));
        setStatus("complete");
        return;
      }

      const { normalizeMarkdown } = await import("@/lib/renderers/markdown");
      setMarkdown(normalizeMarkdown(payload.markdown));
      setStatus("complete");
      setActiveMobileTab("edit");
    } catch (aiError) {
      console.error(aiError);
      setError(copy.pdfToMarkdown.cta.errors.conversionFailed);
      setStatus("complete");
    }
  }, [aiTurnstileCredential, hasTurnstileSiteKey, sourceFile]);

  useEffect(() => {
    return () => {
      if (fileUrl) {
        URL.revokeObjectURL(fileUrl);
      }
    };
  }, [fileUrl]);

  const hasResult = markdown.length > 0;
  const canUseAiMode = Boolean(sourceFile) && status !== "convertingAi";

  return (
    <>
      {!hasResult ? (
        <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <FileDropZone
            disabled={status !== "idle"}
            error={error}
            onFile={handleFile}
            onSample={handleSample}
            status={copy.pdfToMarkdown.cta.status[status]}
          />
        </div>
      ) : (
        <div className="fixed inset-0 z-50 flex h-screen bg-white text-slate-950">
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="border-b border-slate-200 bg-white">
              <Toolbar
                canUseAiMode={canUseAiMode}
                fileName={fileName}
                onCopyMarkdown={handleCopyMarkdown}
                onDownloadHtml={() => handleDownload("html")}
                onDownloadMarkdown={() => handleDownload("md")}
                onOpenInObsidian={handleOpenInObsidian}
                onToggleOriginal={() => setShowOriginal((value) => !value)}
                onUseAiMode={handleUseAiMode}
                showOriginal={showOriginal}
              />
            </div>
            <ProgressIndicator
              error={error}
              fileName={fileName}
              status={transientStatus || copy.pdfToMarkdown.cta.status[status]}
              tier2PageCount={tier2PageCount}
            />
            <div className="border-t border-slate-200 lg:hidden">
              <div className="grid grid-cols-3 text-sm">
                <MobileTabButton
                  active={activeMobileTab === "edit"}
                  label={copy.pdfToMarkdown.cta.buttons.editTab}
                  onClick={() => setActiveMobileTab("edit")}
                />
                <MobileTabButton
                  active={activeMobileTab === "preview"}
                  label={copy.pdfToMarkdown.cta.buttons.previewTab}
                  onClick={() => setActiveMobileTab("preview")}
                />
                <MobileTabButton
                  active={activeMobileTab === "pdf"}
                  label={copy.pdfToMarkdown.cta.buttons.originalPdfTab}
                  onClick={() => setActiveMobileTab("pdf")}
                />
              </div>
            </div>
            <div
              className={
                showOriginal
                  ? "grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[30%_35%_35%]"
                  : "grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-2"
              }
            >
              {showOriginal && (
                <div
                  className={
                    activeMobileTab === "pdf"
                      ? "min-h-0"
                      : "hidden min-h-0 lg:block"
                  }
                >
                  <OriginalPdfDrawer fill fileUrl={fileUrl} />
                </div>
              )}
              <div
                className={
                  activeMobileTab === "edit"
                    ? "min-h-0"
                    : "hidden min-h-0 lg:block"
                }
              >
                <EditorPane fill markdown={markdown} onChange={setMarkdown} />
              </div>
              <div
                className={
                  activeMobileTab === "preview"
                    ? "min-h-0"
                    : "hidden min-h-0 lg:block"
                }
              >
                <PreviewPane fill markdown={markdown} />
              </div>
            </div>
            <PrivacyBanner tier={tier} />
          </div>
        </div>
      )}
      {showAiConfirm && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/40 p-5">
          <div className="max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-slate-950">
              {copy.pdfToMarkdown.cta.aiModeConsent.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {copy.pdfToMarkdown.cta.aiModeConsent.body}
            </p>
            {hasTurnstileSiteKey && turnstileSiteKey && (
              <div className="mt-5">
                <TurnstileWidget
                  siteKey={turnstileSiteKey}
                  onError={handleTurnstileError}
                  onVerified={handleTurnstileVerified}
                />
              </div>
            )}
            <div className="mt-6 flex justify-end gap-3">
              <button
                className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                type="button"
                onClick={() => setShowAiConfirm(false)}
              >
                {copy.pdfToMarkdown.cta.aiModeConsent.cancelButton}
              </button>
              <button
                className="rounded-md bg-slate-950 px-4 py-2 text-sm text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={hasTurnstileSiteKey && !aiTurnstileCredential}
                type="button"
                onClick={confirmAiMode}
              >
                {copy.pdfToMarkdown.cta.aiModeConsent.confirmButton}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function resolveApiErrorMessage(code?: string) {
  if (code === "rate_limited") {
    return copy.pdfToMarkdown.cta.errors.rateLimited;
  }

  if (code === "turnstile_failed") {
    return copy.pdfToMarkdown.cta.errors.turnstileFailed;
  }

  if (code === "configuration_missing") {
    return copy.pdfToMarkdown.cta.errors.configurationMissing;
  }

  return copy.pdfToMarkdown.cta.errors.conversionFailed;
}

function MobileTabButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={
        active
          ? "border-b-2 border-slate-950 px-3 py-3 font-medium text-slate-950"
          : "border-b border-slate-200 px-3 py-3 text-slate-600"
      }
      type="button"
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function WorkspacePaneLoading({
  label,
  muted = false,
}: {
  label: string;
  muted?: boolean;
}) {
  return (
    <section
      className={
        muted
          ? "flex h-full min-h-0 flex-col border-t border-slate-200 bg-slate-100 lg:border-r lg:border-t-0"
          : "flex h-full min-h-0 flex-col border-t border-slate-200 lg:border-r lg:border-t-0"
      }
    >
      <div className="border-b border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
        {label}
      </div>
      <div className="grid min-h-0 flex-1 place-items-center text-sm text-slate-500">
        Loading...
      </div>
    </section>
  );
}

function markdownToPlainHtml(markdown: string) {
  return `<pre>${markdown
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")}</pre>`;
}

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "error-callback": () => void;
      "expired-callback": () => void;
    },
  ) => string;
  remove?: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
    __turnstileScriptPromise?: Promise<void>;
  }
}

function TurnstileWidget({
  onError,
  onVerified,
  siteKey,
}: {
  onError: () => void;
  onVerified: (token: string) => void;
  siteKey: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let widgetId = "";

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) {
          return;
        }

        widgetId = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          callback: onVerified,
          "error-callback": onError,
          "expired-callback": onError,
        });
      })
      .catch(onError);

    return () => {
      cancelled = true;

      if (widgetId && window.turnstile?.remove) {
        window.turnstile.remove(widgetId);
      }
    };
  }, [onError, onVerified, siteKey]);

  return <div ref={containerRef} />;
}

function loadTurnstileScript() {
  if (window.turnstile) {
    return Promise.resolve();
  }

  if (window.__turnstileScriptPromise) {
    return window.__turnstileScriptPromise;
  }

  window.__turnstileScriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Turnstile script failed to load"));
    document.head.appendChild(script);
  });

  return window.__turnstileScriptPromise;
}
