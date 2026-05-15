/**
 * content/copy.ts
 *
 * 2markdown.io 文案 registry
 *
 * 已定稿的字段直接填值。未定稿的字段以 `[PENDING: 描述]` 占位符表示。
 * 组件从此文件读取所有用户可见文案,禁止硬编码字符串。
 *
 * 开发约定:
 * 1. PENDING 占位符在开发环境用黄色高亮显示,生产环境去掉高亮但保留文字
 * 2. 后续替换 PENDING 文案只改本文件,组件零修改
 * 3. 所有 SEO 内容组件必须为 Server Components,以保证 SSR
 */

export const copy = {
  // ============================================
  // 全局 (跨页面共享)
  // ============================================
  global: {
    siteName: "2markdown.io",
    footer: {
      tagline: "Private PDF to Markdown conversion for AI workflows.",
      copyright: "© 2026 2markdown.io.",
    },
  },

  // ============================================
  // 主工具页 /
  // ============================================
  pdfToMarkdown: {
    // ----- Meta 标签 (SEO 关键) -----
    meta: {
      title: "PDF to Markdown Converter — Free, In-Browser, No Upload",
      description:
        "Convert PDF to Markdown for free. Native PDFs are processed in your browser, never uploaded. AI mode for scanned or complex PDFs is opt-in. No signup, no hidden quotas.",
      ogImage: "/og-image.png",
    },

    // ----- Hero 区 (首屏) -----
    hero: {
      h1: "Free PDF to Markdown Converter",
      subtitle:
        "Convert PDFs to clean Markdown in your browser. Private by default. AI mode when you need it.",
      dropZoneText: "Drop your PDF here, or click to upload. Up to 50MB.",
      sampleButtonText: "Try with a sample PDF",
    },

    // ----- 隐私 Banner (Tier 切换时显示) -----
    privacyBanner: {
      tier1Message: "Processed in your browser. Your file never leaves this device.",
      tier2Message:
        "AI mode active. File sent to Google's Gemini OCR — deleted from our servers after conversion.",
    },

    // ----- 首屏下方 SEO 内容区 -----
    sections: {
      // 区块 1: 差异化对比
      intro: {
        heading: "What makes this different",
        body: `Most PDF-to-Markdown tools upload your file to their servers. 2markdown.io works differently.

- **Native PDFs convert in your browser.** Word, Google Docs, and LaTeX exports — processed locally, file never leaves your device.
- **Scanned and complex PDFs get AI mode.** One click routes them to Gemini OCR. You're told exactly when a file is sent out.
- **Truly free.** No signup, no daily quota, no watermarks.`,
      },

      // 区块 2: 支持的 PDF 类型
      supportedTypes: {
        heading: "What kinds of PDFs work with this tool?",
        items: [
          {
            title: "Native PDFs",
            description:
              "PDFs exported from Word, Google Docs, LaTeX, Pages, or any modern editor. These have a real text layer, so we extract and structure them entirely in your browser — instant, free, and your file never leaves your device.",
          },
          {
            title: "Scanned PDFs and image-based documents",
            description:
              "PDFs that are essentially scans or photos of paper — old contracts, receipts, books, handwritten notes — with no embedded text layer. These need OCR. Enable AI mode and we route them through Gemini for high-accuracy text and table recovery.",
          },
          {
            title: "Complex layouts and mixed documents",
            description:
              "Financial reports with nested tables, multi-column academic papers, slide decks exported to PDF, or documents with math equations. We handle the simple pages in your browser and offer AI mode for the pages where structure recovery is harder.",
          },
        ],
      },

      // 区块 3: 使用步骤
      howItWorks: {
        heading: "How it works",
        steps: [
          {
            title: "Drop your PDF",
            description: "Drag and drop, or click to upload. Up to 50MB per file.",
          },
          {
            title: "Convert locally — or with AI",
            description:
          "Native PDFs convert in your browser, file never uploaded. Scanned or complex PDFs? One click for AI mode.",
          },
          {
            title: "Edit and export",
            description:
              "Live preview side-by-side. Copy to clipboard, download as .md, or open directly in Obsidian.",
          },
        ],
      },

      // 区块 4: 使用场景
      useCases: {
        heading: "Made for AI workflows",
        cases: [
          {
            title: "Personal knowledge bases",
            description:
              "Import PDFs into Obsidian, Logseq, or Notion. Headings, lists, and tables preserved — no copy-paste cleanup.",
          },
          {
            title: "ChatGPT, Claude, and Gemini context",
            description:
              "Cleaner than raw PDF text. LLMs handle Markdown structure better, which means better answers and fewer wasted tokens.",
          },
          {
            title: "RAG and AI agents",
            description:
              "Markdown chunks cleanly for embeddings. Build retrieval pipelines and agents on structured content, not on noisy PDF text extraction.",
          },
          {
            title: "Docs, wikis, and blogs",
            description:
              "Migrate legacy PDFs into documentation platforms, internal wikis, or static sites. Edit in the same Markdown your stack already speaks.",
          },
        ],
      },

      // 区块 5: 隐私说明 (差异化重镇)
      privacy: {
        heading: "Where your file actually goes",
        body: `We handle your file in one of two ways, depending on what you upload — both fully transparent.

- **Native PDFs convert entirely in your browser.** No upload, no server log, no stored copy.
- **AI mode (opt-in) sends your file to Google's Gemini OCR for processing.** You're warned before it happens. The file is deleted from our servers immediately after conversion finishes.

We never log file contents, store your conversions, train on your data, or sell behavioral profiles. Analytics is used only to understand aggregate site usage.`,
      },

      // 区块 6: 输出示例 (before/after 视觉展示)
      exampleOutput: {
        heading: "From PDF to Markdown",
        caption:
          "A 4-page engineering memo with headings, lists, tables, and code blocks — converted in 1.2 seconds.",
        beforeLabel: "Input PDF",
        afterLabel: "Markdown output",
        beforeContent:
          "Project Brief\n\nGoal: convert product notes, tables, and action items from a PDF into editable text.\n\nNext steps\n1. Extract headings\n2. Preserve tables\n3. Send clean Markdown to the docs repo",
        afterContent:
          "## Project Brief\n\nGoal: convert product notes, tables, and action items from a PDF into editable text.\n\n### Next steps\n\n1. Extract headings\n2. Preserve tables\n3. Send clean Markdown to the docs repo",
      },

      // 区块 7: 相关工具内链 (v1 可能为空数组,v2 扩展时填入)
      relatedTools: {
        heading: "[PENDING: 相关工具 H2,v2 才用]",
        items: [] as Array<{
          title: string;
          description: string;
          href: string;
        }>,
      },
    },

    // ============================================
    // FAQ 区
    //
    // 重要约定:
    // FaqBlock 组件必须从下面的 items 自动生成 FAQPage JSON-LD schema,
    // 并通过 <SchemaInjector> 注入 <head>。Schema 结构:
    //
    // {
    //   "@context": "https://schema.org",
    //   "@type": "FAQPage",
    //   "mainEntity": items.map(item => ({
    //     "@type": "Question",
    //     "name": item.question,
    //     "acceptedAnswer": { "@type": "Answer", "text": item.answer }
    //   }))
    // }
    //
    // Google SERP 不再展示 FAQ 富片段,但 Perplexity / ChatGPT browse /
    // Claude with web / Bing AI / Gemini 等 AI 爬虫仍使用此 schema 提取问答。
    // 保留 schema 让 AI 引擎引用你的内容时拿到结构化 Q&A,提高被引用概率。
    // ============================================
    faq: {
      heading: "Frequently asked questions",
      items: [
        {
          question: "Is it really free? Are there any limits?",
          answer:
            "Yes, completely free. Browser-based conversion has no daily limits. AI mode is capped at 5 conversions per day per IP to keep API costs sustainable. No signup, no credit card, no watermarks.",
        },
        {
          question: "Does my PDF get uploaded to your servers?",
          answer:
            "Only if you opt into AI mode. Native PDFs (Word, Google Docs, and LaTeX exports) are processed entirely in your browser — the file never leaves your device. AI mode for scanned or complex PDFs sends your file to Google's Gemini OCR, then deletes it from our servers immediately after conversion.",
        },
        {
          question: "What happens with scanned PDFs or PDFs without a text layer?",
          answer:
            "Those need OCR. The in-browser converter can't read them since there's no extractable text. Enable AI mode and we'll route them to Gemini OCR, which handles scanned documents and handwritten content with good accuracy. You'll see a confirmation prompt before the file is sent.",
        },
        {
          question: "What's the maximum file size?",
          answer:
            "50MB per file, up to 200 pages. If your document is larger, split it into sections before uploading.",
        },
        {
          question: "Will tables, headings, and code blocks be preserved?",
          answer:
            "Headings, lists, paragraphs, and code blocks are preserved in both modes. Simple tables work well in browser mode; complex tables (merged cells, nested headers, financial reports) are more reliable with AI mode, which outputs HTML tables for complex layouts.",
        },
        {
          question: "Can I convert math equations?",
          answer:
            "Math is best handled by AI mode, which can output LaTeX for use in Obsidian, Notion, or any Markdown environment with math support. Browser mode handles inline math reasonably but complex multi-line equations may need manual cleanup in the editor.",
        },
        {
          question: "Can I batch convert multiple PDFs?",
          answer:
            "Not yet. The current version handles one PDF at a time. Batch upload is on the roadmap.",
        },
        {
          question: "Can I use this for commercial work?",
          answer:
            "Yes. The output Markdown is yours to use however you like — client projects, internal documents, AI training data preparation, publishing, anything. We claim no rights to the content you convert.",
        },
      ],
    },

    // ----- 交互元素文案 (按钮、错误提示等) -----
    cta: {
      buttons: {
        upload: "Upload PDF",
        copyMarkdown: "Copy Markdown",
        downloadMd: "Download .md",
        downloadHtml: "Download .html",
        openInObsidian: "Open in Obsidian",
        useAiMode: "Try AI mode",
        // 注: 抽屉打开时显示此文案;关闭状态由组件内部切换为 "Hide original PDF"
        showOriginalPdf: "Show original PDF",
        hideOriginalPdf: "Hide original PDF",
        editTab: "Markdown",
        previewTab: "Preview",
        originalPdfTab: "PDF",
      },
      status: {
        idle: "Ready to convert",
        loadingPdf: "Loading PDF",
        classifying: "Checking document structure",
        converting: "Converting in your browser",
        convertingAi: "Converting with AI mode",
        complete: "Conversion complete",
        aiAvailable: "AI mode may improve complex pages:",
        copied: "Copied to clipboard",
      },
      labels: {
        editorPane: "Markdown editor",
        previewPane: "Preview",
        originalPdfPane: "Original PDF",
        progress: "Status",
        fileName: "Document name",
      },
      errors: {
        fileTooLarge:
          "File too large. Maximum 50MB and 200 pages. Try splitting your document into sections.",
        invalidMimeType: "Only PDF files are supported. Please choose a .pdf file.",
        rateLimited:
          "Daily AI mode limit reached (5/day). Browser mode is still unlimited — try again in 24 hours.",
        conversionFailed:
          "Conversion failed. Try again or switch modes. Some PDFs need AI mode for reliable extraction.",
        configurationMissing:
          "AI mode is not configured in this environment. Add OPENROUTER_API_KEY to local env or test on the deployed Worker.",
        noTextLayer:
          "This PDF has no readable text layer. Try AI mode for OCR-based conversion.",
        sampleLoadFailed: "Sample PDF failed to load. Please try uploading your own PDF.",
        clipboardFailed: "Could not copy to clipboard. You can still select and copy the Markdown manually.",
        aiModeUnavailable: "Upload a PDF before starting AI mode.",
        turnstileFailed: "Verification failed. Please retry AI mode.",
      },
      fallbackMarkdown: {
        noTextLayer:
          "## AI mode recommended\n\nThis PDF does not contain an extractable text layer. Use AI mode to run OCR and convert the scanned content to Markdown.",
      },
      // AI mode 切换 modal 文案 (Tier 2 知情同意流程)
      aiModeConsent: {
        title: "This PDF needs AI mode",
        body: "Your PDF appears to be scanned or has a complex layout that browser-based extraction can't handle reliably. Enabling AI mode sends your file to Google's Gemini OCR, then deletes it from our servers immediately after conversion.",
        cancelButton: "Try in browser anyway",
        confirmButton: "Enable AI mode",
      },
    },
    aiPrompt: {
      convertPdf:
        "Convert this PDF to clean Markdown. Preserve headings, lists, code blocks, tables, and math when possible. For complex tables, use HTML table markup. Strip repeated page numbers, headers, and footers. Output only Markdown, with no preamble or explanation.",
    },
  },
};

export type Copy = typeof copy;
