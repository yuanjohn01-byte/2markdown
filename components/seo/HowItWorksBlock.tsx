import { PendingText } from "@/components/shared/PendingText";
import { copy } from "@/content/copy";

export function HowItWorksBlock() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-5">
        <PendingText
          as="h2"
          value={copy.pdfToMarkdown.sections.howItWorks.heading}
          className="mx-auto max-w-3xl text-balance text-center text-2xl font-semibold text-slate-950 md:text-3xl"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {copy.pdfToMarkdown.sections.howItWorks.steps.map((step, index) => (
            <article
              className="min-w-0 rounded-lg border border-slate-200 p-5"
              key={step.title}
            >
              <div className="mb-4 grid size-8 place-items-center rounded-md bg-slate-950 text-sm font-semibold text-white">
                {index + 1}
              </div>
              <PendingText
                as="h3"
                value={step.title}
                className="text-base font-semibold text-slate-950"
              />
              <PendingText
                as="p"
                value={step.description}
                className="mt-3 text-sm leading-6 text-slate-600"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
