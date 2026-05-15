import { PendingText } from "@/components/shared/PendingText";
import { copy } from "@/content/copy";

export function SupportedTypesBlock() {
  return (
    <section className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-5">
        <PendingText
          as="h2"
          value={copy.pdfToMarkdown.sections.supportedTypes.heading}
          className="mx-auto max-w-3xl text-balance text-center text-2xl font-semibold text-slate-950 md:text-3xl"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {copy.pdfToMarkdown.sections.supportedTypes.items.map((item) => (
            <article
              className="min-w-0 rounded-lg border border-slate-200 bg-white p-5"
              key={item.title}
            >
              <PendingText
                as="h3"
                value={item.title}
                className="text-base font-semibold text-slate-950"
              />
              <PendingText
                as="p"
                value={item.description}
                className="mt-3 text-sm leading-6 text-slate-600"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
