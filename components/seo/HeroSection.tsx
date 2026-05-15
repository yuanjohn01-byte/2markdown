import { ConverterShell } from "@/components/tool/ConverterShell";
import { PendingText } from "@/components/shared/PendingText";
import { copy } from "@/content/copy";

export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-5 md:py-12">
      <div className="mx-auto mb-8 max-w-4xl text-center">
        <PendingText
          as="h1"
          value={copy.pdfToMarkdown.hero.h1}
          className="text-balance text-4xl font-semibold leading-tight text-slate-950 md:text-6xl"
        />
        <PendingText
          as="p"
          value={copy.pdfToMarkdown.hero.subtitle}
          className="mx-auto mt-5 max-w-3xl text-balance text-lg leading-8 text-slate-600"
        />
      </div>
      <ConverterShell />
    </section>
  );
}
