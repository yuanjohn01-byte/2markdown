import { ChevronDown } from "lucide-react";
import { PendingText } from "@/components/shared/PendingText";
import { copy } from "@/content/copy";

export function FaqBlock() {
  return (
    <section id="faq" className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-5">
        <PendingText
          as="h2"
          value={copy.pdfToMarkdown.faq.heading}
          className="text-balance text-center text-2xl font-semibold text-slate-950 md:text-3xl"
        />
        <div className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
          {copy.pdfToMarkdown.faq.items.map((item) => (
            <details className="group min-w-0" key={item.question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5">
                <PendingText
                  as="h3"
                  value={item.question}
                  className="min-w-0 text-base font-semibold text-slate-950"
                />
                <ChevronDown
                  className="size-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <PendingText
                as="p"
                value={item.answer}
                className="px-5 pb-5 text-sm leading-6 text-slate-600"
              />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
