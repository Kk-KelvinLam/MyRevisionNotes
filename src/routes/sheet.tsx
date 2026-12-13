import { createFileRoute, Link } from "@tanstack/react-router";
import { FormulaMath, MathText } from "@/components/formula-math";
import { Shell } from "@/components/shell";
import { gloss, lectures } from "@/content/course";
import { useGlossMode } from "@/lib/gloss-mode";

export const Route = createFileRoute("/sheet")({ component: SheetPage });

function SheetPage() {
  const { mode } = useGlossMode();
  const parallel = mode === "parallel";
  return (
    <Shell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-accent">One double-sided A4</p>
          <h1 lang="en" className="font-display text-[clamp(1.85rem,1.2rem+2vw,2.5rem)] leading-[1.1]">Formula draft</h1>
          {parallel ? <p lang="zh-Hant" className="text-sm leading-[1.75] text-muted">公式草稿</p> : null}
          <p lang="en" className="mt-2 max-w-2xl">
            The final allows one double-sided A4 reference sheet. This page is grouped by lecture so you can condense it. It does not submit anything for you.
          </p>
          {parallel ? (
            <p lang="zh-Hant" className="mt-1 max-w-2xl text-[0.95rem] leading-[1.75] text-muted">
              期末允許一張 A4 雙面 reference。這裡按課排好，方便你濃縮。
            </p>
          ) : null}
        </div>
        <a
          href="/COMP5434-by-lecture.pdf?v=10"
          className="no-print inline-flex min-h-11 items-center rounded-lg border border-line bg-card px-4 font-semibold"
        >
          By-lecture PDF
        </a>
        <a
          href="/COMP5434-by-lecture-v2.pdf?v=1"
          className="no-print inline-flex min-h-11 items-center rounded-lg border border-line bg-card px-4 font-semibold"
        >
          Steps PDF v2
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print min-h-11 rounded-lg bg-accent px-4 font-semibold text-accent-fg"
        >
          Print this page
        </button>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {lectures.map((lecture) => (
          <section key={lecture.id} className="break-inside-avoid rounded-lg border border-line bg-card p-4">
            <h2 lang="en" className="font-display text-xl">
              <Link to="/lectures/$id" params={{ id: lecture.id }} className="hover:text-accent">
                {lecture.no}. {lecture.en}
              </Link>
            </h2>
            {parallel ? <p lang="zh-Hant" className="text-sm leading-[1.75] text-muted">{lecture.zh}</p> : null}
            <ul className="mt-3 space-y-2 text-sm">
              {lecture.formulas.map((formula) => (
                <li key={formula.name} className="overflow-x-auto py-2">
                  <span className="mb-1 block text-xs font-semibold tracking-wide text-accent">{formula.name}</span>
                  <FormulaMath expr={formula.expr} />
                </li>
              ))}
            </ul>
            <p lang="en" className="mt-3 text-sm leading-[1.8]"><MathText text={gloss[lecture.id]?.pitfalls[0] ?? ""} /></p>
            {parallel ? (
              <p lang="zh-Hant" className="mt-1 text-[0.95rem] leading-[1.75] text-muted">
                <MathText text={lecture.pitfalls[0]} />
              </p>
            ) : null}
          </section>
        ))}
      </div>
    </Shell>
  );
}
