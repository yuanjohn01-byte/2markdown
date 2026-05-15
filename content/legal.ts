/**
 * content/legal.ts
 *
 * 2markdown.io 法律页和站点信息 registry
 *
 * 4 个页面对应 4 条路由:
 *   /privacy → legal.privacy
 *   /terms   → legal.terms
 *   /about   → legal.about
 *   /contact → legal.contact
 *
 * 每个页面的 body 是 markdown 字符串,渲染时用 react-markdown + remark-gfm。
 *
 * Footer 链接也在本文件维护,供 <Footer /> 组件消费。
 */

export const footer = {
  // Footer 上展示的链接,顺序即展示顺序
  links: [
    { label: "About", href: "/about" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ],
};

export const legal = {
  // ============================================
  // /privacy
  // ============================================
  privacy: {
    meta: {
      title: "Privacy Policy | 2markdown.io",
      description:
        "How 2markdown.io handles your files and data. Most conversions happen in your browser. We don't store, log, or sell your data.",
      alternates: {
        canonical: "/privacy",
      },
    },
    title: "Privacy Policy",
    effectiveDate: "May 11, 2026",
    lastUpdated: "May 12, 2026",
    body: `This Privacy Policy describes how 2markdown.io ("we", "us", "our") handles information when you use our PDF-to-Markdown conversion service at https://2markdown.io.

**The short version:** most conversions happen entirely in your browser, and we don't want your data. Where data does pass through our systems, we delete it immediately and never use it for any purpose other than completing your conversion.

## What we don't collect

We do not require accounts, email addresses, names, or any personal identifiers to use this service. We do not run advertising trackers or fingerprinting scripts.

We do not store the contents of your PDF files, the resulting Markdown output, or any record linking files to users.

## Data flow for native PDFs (default)

When you upload a PDF that has a native text layer — for example, a document exported from Word, Google Docs, or LaTeX — conversion happens entirely inside your browser using JavaScript. Your file is not uploaded to our servers. We do not see, log, or store its contents in any form.

## Data flow for AI mode (opt-in)

If your PDF requires AI mode — typically because it is scanned, image-based, or has a complex layout — you will see an explicit confirmation prompt before the file is sent anywhere. AI mode is never enabled silently.

When you confirm AI mode:

1. Your PDF is uploaded to a temporary Cloudflare R2 bucket using a short-lived signed URL.
2. The file is forwarded to Google's Gemini API for OCR processing.
3. The resulting Markdown is returned to your browser.
4. Your file is deleted from our R2 bucket immediately after the conversion finishes, with a hard 1-hour fallback expiry.

We do not log file contents. We do not retain the converted Markdown. We do not use your file or its contents to train any model.

Google processes data submitted to the Gemini API according to its own privacy terms. See [Google's Privacy Policy](https://policies.google.com/privacy) for details.

## Analytics

We use Google Analytics to understand aggregate site usage, such as which pages are visited and whether the tool is working well for users. Google Analytics may set analytics cookies or use similar browser storage. We do not send PDF file contents, Markdown output, uploaded filenames, or AI conversion results to Google Analytics.

We may also use Cloudflare analytics and logs for aggregate traffic measurement, security, debugging, and capacity planning.

## Abuse prevention

We use Cloudflare Turnstile to prevent automated abuse before files are sent to AI mode. Turnstile does not use tracking cookies. We rate-limit AI mode usage to 5 conversions per day per IP address; this counter is stored in Cloudflare KV and reset every 24 hours.

## Operational logs

Like any web service, our infrastructure providers (Cloudflare) keep short-term operational logs containing request metadata such as timestamps, status codes, and IP addresses. These logs are used only for security, debugging, and capacity planning. They are not joined with file contents and are retained according to Cloudflare's standard policies.

## Cookies

Google Analytics may set analytics cookies or use similar browser storage to measure site usage. We do not use advertising cookies, personalization cookies, or cookies to store PDF contents or conversion output. The service may also use short-lived browser session storage to maintain UI state within a single page visit; file contents and Markdown output remain local unless you explicitly use AI mode.

## Children's privacy

This service is intended for users 13 years of age and older. We do not knowingly collect personal information from children.

## Your rights

Because we do not maintain identifiable records of who uses the service, most requests under the GDPR, CCPA, and similar laws (access, deletion, portability) result in the same answer: we have no data about you to return, modify, or delete. If you believe we hold data about you and wish to exercise these rights, please contact us at the email below.

## Changes to this policy

We may update this Privacy Policy as the service evolves. Material changes will be reflected in the "Last updated" date at the top, and where appropriate we will note significant changes on the homepage.

## Contact

For any privacy-related questions, contact us at contact@2markdown.io.`,
  },

  // ============================================
  // /terms
  // ============================================
  terms: {
    meta: {
      title: "Terms of Service | 2markdown.io",
      description:
        "Terms governing your use of 2markdown.io, a free PDF-to-Markdown converter. No accounts, no payment, no warranties.",
      alternates: {
        canonical: "/terms",
      },
    },
    title: "Terms of Service",
    effectiveDate: "May 11, 2026",
    lastUpdated: "May 11, 2026",
    body: `By using 2markdown.io (the "Service"), you agree to these Terms of Service. If you do not agree, please do not use the Service.

## What the Service is

2markdown.io is a free online tool that converts PDF files into Markdown text. Conversion is performed either entirely in your browser (for native PDFs) or, optionally, via Google's Gemini API (for scanned or complex PDFs, when you opt into AI mode).

The Service is provided without registration, payment, or contractual commitment.

## Acceptable use

You agree not to use the Service to:

- Convert content you do not have the legal right to process, including copyrighted material you do not own or have licensed.
- Attempt to bypass rate limits, security measures, or abuse-prevention systems.
- Submit malicious files designed to exploit our systems or third-party services.
- Use automated tools to convert content in bulk in a way that places undue load on our infrastructure.
- Conduct illegal activity, distribute malware, or violate the rights of others.

We may block access from IP addresses or networks that violate these terms.

## Your content

You retain all rights to the files you upload and the Markdown output produced. We claim no ownership of your content. We do not store your files or output beyond the brief processing window described in our Privacy Policy.

You are solely responsible for the legality of the content you convert.

## Third-party services

When you opt into AI mode, your file is sent to Google's Gemini API for processing. By using AI mode, you also agree to Google's terms applicable to that service. We are not responsible for Google's processing, retention, or availability.

The Service runs on Cloudflare infrastructure. Cloudflare's terms apply to the underlying delivery of the Service.

## Availability

The Service is provided on a best-effort basis. We do not guarantee uptime, response time, or continuous availability. We may modify, suspend, or discontinue any part of the Service at any time without notice.

Rate limits are subject to change. Currently AI mode is capped at 5 conversions per day per IP address.

## Disclaimer of warranties

THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE ERROR-FREE, UNINTERRUPTED, OR THAT CONVERSION RESULTS WILL BE ACCURATE, COMPLETE, OR FIT FOR YOUR PURPOSE. YOU USE THE SERVICE AT YOUR OWN RISK.

## Limitation of liability

TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATING TO YOUR USE OF THE SERVICE, INCLUDING LOSS OF DATA, LOSS OF PROFITS, OR BUSINESS INTERRUPTION, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

Because the Service is free, our total liability to you for any claim arising out of or relating to the Service is limited to USD 0.

## Modifications to these Terms

We may update these Terms from time to time. The "Last updated" date at the top will reflect any changes. Continued use of the Service after changes constitutes acceptance of the updated Terms.

## Governing law

These Terms are governed by the laws of Singapore, without regard to conflict-of-law principles. Any dispute arising out of or relating to these Terms or the Service will be resolved in the courts of Singapore.

## Contact

Questions about these Terms can be sent to contact@2markdown.io.`,
  },

  // ============================================
  // /about
  // ============================================
  about: {
    meta: {
      title: "About | 2markdown.io",
      description:
        "2markdown.io is a free, privacy-first PDF-to-Markdown converter built for AI workflows. Most conversions happen in your browser.",
      alternates: {
        canonical: "/about",
      },
    },
    title: "About 2markdown.io",
    body: `2markdown.io is a free PDF-to-Markdown converter built for people working with AI tools and structured knowledge — researchers, developers, writers, and anyone moving documents into Obsidian, ChatGPT, RAG pipelines, or static-site documentation.

## Why this tool exists

Most PDF-to-Markdown tools require you to upload your file to their servers, often with hidden quotas, watermarks, or signup walls. For documents that contain client work, internal notes, or sensitive content, this is a non-starter.

We built 2markdown.io around a simple principle: **default to processing in your browser, ask permission before sending anything out**.

For native PDFs — the kind exported from Word, Google Docs, or LaTeX — conversion happens entirely on your device. Your file never leaves your computer. For scanned or complex documents that require OCR, AI mode is a single opt-in click, with a confirmation prompt that tells you exactly where your file is going.

## Who's behind this

2markdown.io is built and maintained by an independent developer based in Singapore. You can find my work on GitHub at [@yuanjohn01](https://github.com/yuanjohn01). The project is open about its data handling, its limitations, and its roadmap.

If you find this tool useful, the best way to support it is to share it with someone who would benefit, or to send feedback on what to build next.

## What's next

The current version focuses on PDF-to-Markdown for AI workflows. The roadmap includes batch upload, additional input formats (DOCX, HTML, EPUB), reverse conversions (Markdown to PDF/DOCX), and a developer API.

## Contact

General inquiries, feedback, bug reports, and business questions: contact@2markdown.io.`,
  },

  // ============================================
  // /contact
  // ============================================
  contact: {
    meta: {
      title: "Contact | 2markdown.io",
      description:
        "Get in touch with the 2markdown.io team. Bug reports, feature requests, privacy questions, and business inquiries all welcome.",
      alternates: {
        canonical: "/contact",
      },
    },
    title: "Contact",
    body: `We'd love to hear from you — feedback, bug reports, feature requests, and business inquiries are all welcome.

## Email

contact@2markdown.io

## What to write about

- **Bug reports.** What you uploaded, what you expected, what happened. Screenshots help.
- **Feature requests.** Especially around output formatting, integrations, or input formats.
- **Privacy questions.** GDPR/CCPA rights, data handling clarifications, anything covered in our Privacy Policy.
- **Business inquiries.** Partnerships, sponsorships, integrations, API access.
- **Press and media.** Quotes, interviews, or coverage requests.

## Response time

We aim to respond within 2-3 business days. Time-sensitive privacy or security issues are prioritized; please mark these clearly in the subject line.

## Before you write

If your question is general (file size limits, supported formats, AI mode behavior), the [FAQ on the main tool page](/#faq) may have the answer faster than email will.`,
  },
};

export type Legal = typeof legal;
export type Footer = typeof footer;
