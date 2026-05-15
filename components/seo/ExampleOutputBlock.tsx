import { PendingText } from "@/components/shared/PendingText";
import { copy } from "@/content/copy";

export function ExampleOutputBlock() {
  const example = copy.pdfToMarkdown.sections.exampleOutput;

  return (
    <section className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-5">
        <PendingText
          as="h2"
          value={example.heading}
          className="mx-auto max-w-3xl text-balance text-center text-2xl font-semibold text-slate-950 md:text-3xl"
        />
        <PendingText
          as="p"
          value={example.caption}
          className="mx-auto mt-4 max-w-3xl text-center text-sm leading-6 text-slate-600"
        />
        <div className="mt-8 grid min-w-0 gap-4 lg:grid-cols-2">
          <div className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-3 text-sm font-medium text-slate-700">
              <PendingText value={example.beforeLabel} />
            </div>
            <pre className="min-h-48 max-w-full overflow-x-auto whitespace-pre-wrap break-words p-4 text-sm leading-6 text-slate-700">
              <PendingText value={example.beforeContent} />
            </pre>
          </div>
          <div className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-3 text-sm font-medium text-slate-700">
              <PendingText value={example.afterLabel} />
            </div>
            <pre className="min-h-48 max-w-full overflow-x-auto whitespace-pre-wrap break-words p-4 text-sm leading-6 text-slate-700">
              <PendingText value={example.afterContent} />
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
