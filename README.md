# 2markdown

2markdown is the frontend source for [2markdown.io](https://2markdown.io), a free PDF to Markdown converter built for people who want clean, editable Markdown without handing every document to a server by default.

The production app focuses on a browser-first workflow: native PDFs are parsed locally, converted into Markdown, previewed side by side, and can be copied or downloaded immediately. AI mode is available on the live site for scanned or complex PDFs, but this public repository intentionally contains only the frontend and in-browser conversion layer.

## What 2markdown does

- Converts PDFs into clean Markdown in the browser.
- Preserves common document structure such as headings, paragraphs, lists, code blocks, and Markdown tables.
- Provides a three-pane workspace with the original PDF, editable Markdown, and rendered preview.
- Lets users copy Markdown, download `.md`, download `.html`, or open the result in Obsidian.
- Includes a sample PDF so visitors can try the flow before uploading their own file.
- Uses a privacy-first default: browser mode keeps the PDF on the user's device.

## Why it exists

Most PDF conversion tools are built around upload-first workflows. That is often unnecessary for born-digital PDFs exported from Word, Google Docs, LaTeX, Pages, Notion, or similar tools. 2markdown tries the local path first, then makes the external AI path explicit only when a PDF needs OCR or layout repair.

This makes the product useful for:

- researchers turning papers and notes into Markdown,
- developers preparing documentation or RAG inputs,
- writers moving PDF briefs into Obsidian or other Markdown editors,
- operators extracting structured text from reports,
- teams that want a clear privacy boundary for document conversion.

## Included in this repository

This public repo contains the frontend source:

- Next.js App Router pages and layout
- marketing/SEO content blocks
- legal pages and footer
- browser PDF parsing with `pdfjs-dist`
- Markdown editor and preview UI
- local PDF-to-Markdown heuristics
- static assets, favicon, Open Graph image, PDF.js worker, cmaps, and fonts

This repo does **not** include the production backend implementation for AI mode, Cloudflare R2 upload handling, Turnstile verification, rate limiting, or OpenRouter/Gemini calls.

## Tech stack

- Next.js 15
- React 19
- Tailwind CSS 4
- PDF.js
- CodeMirror
- react-markdown
- remark/rehype plugins for GFM, math, code highlighting, and tables

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Browser-based conversion works locally. AI mode requires server endpoints that are intentionally omitted from this frontend-only public source release.

## Build

```bash
npm run build
npm run start
```

## Project structure

```text
app/                Next.js routes, metadata, sitemap, robots
components/         UI sections, converter workspace, editor, preview
content/            Product copy, legal copy, schema data
lib/                Browser PDF parsing and Markdown rendering logic
public/             Static assets, PDF.js worker assets, sample PDF
```

## Product status

2markdown.io is an active independent project. The live service includes additional production infrastructure that is not part of this repository.

## Contact

For product feedback, issues, or partnership questions, contact [contact@2markdown.io](mailto:contact@2markdown.io).
