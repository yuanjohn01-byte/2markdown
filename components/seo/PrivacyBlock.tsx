import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { PendingText } from "@/components/shared/PendingText";
import { copy } from "@/content/copy";

export function PrivacyBlock() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-5">
        <PendingText
          as="h2"
          value={copy.pdfToMarkdown.sections.privacy.heading}
          className="text-balance text-center text-2xl font-semibold text-slate-950 md:text-3xl"
        />
        <div className="prose prose-slate mt-5 max-w-none text-base">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {copy.pdfToMarkdown.sections.privacy.body}
          </ReactMarkdown>
        </div>
      </div>
    </section>
  );
}
