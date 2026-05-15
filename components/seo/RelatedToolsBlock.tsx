import Link from "next/link";
import { PendingText } from "@/components/shared/PendingText";
import { copy } from "@/content/copy";

export function RelatedToolsBlock() {
  const relatedTools = copy.pdfToMarkdown.sections.relatedTools;

  if (relatedTools.items.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-5">
        <PendingText
          as="h2"
          value={relatedTools.heading}
          className="mx-auto max-w-3xl text-balance text-center text-2xl font-semibold text-slate-950 md:text-3xl"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {relatedTools.items.map((item) => (
            <Link
              className="min-w-0 rounded-lg border border-slate-200 p-5 hover:bg-slate-50"
              href={item.href}
              key={item.href}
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
