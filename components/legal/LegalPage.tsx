import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type LegalPageProps = {
  page: {
    title: string;
    body: string;
    effectiveDate?: string;
    lastUpdated?: string;
  };
};

export function LegalPage({ page }: LegalPageProps) {
  return (
    <main className="mx-auto min-h-[calc(100vh-233px)] max-w-4xl px-4 py-14 sm:px-5">
      <h1 className="text-balance text-center text-4xl font-semibold tracking-tight text-slate-950">
        {page.title}
      </h1>
      {(page.effectiveDate || page.lastUpdated) && (
        <dl className="mt-5 flex flex-col justify-center gap-2 text-center text-sm text-slate-600 sm:flex-row sm:gap-8">
          {page.effectiveDate && (
            <div>
              <dt className="font-medium text-slate-950">Effective date</dt>
              <dd>{page.effectiveDate}</dd>
            </div>
          )}
          {page.lastUpdated && (
            <div>
              <dt className="font-medium text-slate-950">Last updated</dt>
              <dd>{page.lastUpdated}</dd>
            </div>
          )}
        </dl>
      )}
      <div className="prose prose-slate mt-10 max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{page.body}</ReactMarkdown>
      </div>
    </main>
  );
}
