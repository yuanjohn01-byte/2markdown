import { schema } from "@/content/schema";

const structuredData = [
  schema.pdfToMarkdown.organization,
  schema.pdfToMarkdown.softwareApplication,
  schema.pdfToMarkdown.breadcrumb,
  schema.pdfToMarkdown.faq,
];

export function SchemaInjector() {
  return (
    <>
      {structuredData.map((item) => (
        <script
          key={item["@type"]}
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item),
          }}
        />
      ))}
    </>
  );
}
