import { copy } from "@/content/copy";
import { routes } from "@/content/routes";

const siteUrl = routes.siteUrl;
const ogImageUrl = `${siteUrl}${copy.pdfToMarkdown.meta.ogImage}`;
const organizationId = `${siteUrl}/#organization`;

export const schema = {
  pdfToMarkdown: {
    softwareApplication: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "2markdown.io",
      description:
        "Free PDF to Markdown converter with in-browser conversion for native PDFs and opt-in AI mode for scanned or complex documents.",
      url: `${siteUrl}/`,
      image: ogImageUrl,
      applicationCategory: "UtilitiesApplication",
      applicationSubCategory: "PDF to Markdown converter",
      operatingSystem: "Any (Web Browser)",
      browserRequirements: "Requires JavaScript and a modern web browser.",
      featureList: [
        "Convert native PDFs to Markdown in the browser",
        "Preview and edit Markdown output side by side",
        "Download Markdown or HTML output",
        "Optional AI mode for scanned or complex PDFs",
        "No signup required",
      ],
      creator: {
        "@id": organizationId,
      },
      provider: {
        "@id": organizationId,
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "PDF to Markdown Converter",
          item: `${siteUrl}/`,
        },
      ],
    },
    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.pdfToMarkdown.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    organization: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": organizationId,
      name: "2markdown.io",
      url: siteUrl,
      logo: `${siteUrl}/android-chrome-512x512.png`,
      image: ogImageUrl,
      sameAs: ["https://github.com/yuanjohn01"],
    },
  },
};

export type Schema = typeof schema;
