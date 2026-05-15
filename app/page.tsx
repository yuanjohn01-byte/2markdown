import type { Metadata } from "next";
import { ExampleOutputBlock } from "@/components/seo/ExampleOutputBlock";
import { FaqBlock } from "@/components/seo/FaqBlock";
import { HeroSection } from "@/components/seo/HeroSection";
import { HowItWorksBlock } from "@/components/seo/HowItWorksBlock";
import { IntroBlock } from "@/components/seo/IntroBlock";
import { PrivacyBlock } from "@/components/seo/PrivacyBlock";
import { RelatedToolsBlock } from "@/components/seo/RelatedToolsBlock";
import { SchemaInjector } from "@/components/seo/SchemaInjector";
import { SupportedTypesBlock } from "@/components/seo/SupportedTypesBlock";
import { UseCasesBlock } from "@/components/seo/UseCasesBlock";
import { copy } from "@/content/copy";

const ogImage = copy.pdfToMarkdown.meta.ogImage.startsWith("[PENDING")
  ? undefined
  : {
      url: copy.pdfToMarkdown.meta.ogImage,
      width: 1200,
      height: 630,
      alt: "2markdown.io PDF to Markdown converter",
    };

export const metadata: Metadata = {
  title: copy.pdfToMarkdown.meta.title,
  description: copy.pdfToMarkdown.meta.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: copy.pdfToMarkdown.meta.title,
    description: copy.pdfToMarkdown.meta.description,
    url: "/",
    images: ogImage ? [ogImage] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: copy.pdfToMarkdown.meta.title,
    description: copy.pdfToMarkdown.meta.description,
    images: ogImage ? [ogImage] : undefined,
  },
};

export default function HomePage() {
  return (
    <main>
      <SchemaInjector />
      <HeroSection />
      <div data-seo-content>
        <IntroBlock />
        <SupportedTypesBlock />
        <HowItWorksBlock />
        <UseCasesBlock />
        <PrivacyBlock />
        <ExampleOutputBlock />
        <RelatedToolsBlock />
        <FaqBlock />
      </div>
    </main>
  );
}
