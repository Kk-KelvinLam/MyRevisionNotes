import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { GlossBlocks, GlossList, GlossPair } from "@/components/bilingual";
import { SectionFigure } from "@/components/figures";
import { FormulaMath, MathText } from "@/components/formula-math";
import { gloss, lectures } from "@/content/course";
import { useGlossMode } from "@/lib/gloss-mode";
import type { DataTable, Lecture, PipelineStep, ShownFormula } from "@/content/types";
import { loadProgress, saveProgress } from "@/lib/progress";
import { cn } from "@/lib/cn";

function Pipeline({ steps, parallel }: { steps: PipelineStep[]; parallel: boolean }) {
  return (
    <div className="mt-5">
      <ol className="flex flex-col gap-0 sm:flex-row sm:items-stretch sm:gap-2">
        {steps.map((step, index) => (
          <li key={step.name} className="flex min-w-0 flex-1 flex-col items-stretch sm:contents">
            <div className="flex min-h-16 flex-1 flex-col justify-center rounded-lg bg-accent px-3 py-2 text-accent-fg sm:min-w-0">
              <span className="text-xs font-semibold tabular-nums">{index + 1}</span>
              <span className="font-display text-lg leading-tight">{step.name}</span>
              {parallel ? <span lang="zh-Hant" className="text-xs text-accent-fg/80">{step.zhName}</span> : null}
            </div>
            {index < steps.length - 1 ? (
              <span aria-hidden className="py-1 text-center text-lg leading-none text-accent sm:self-center sm:px-0 sm:py-0">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <ol className="mt-6 space-y-5">
        {steps.map((step, index) => (
          <li key={step.name} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3">
            <span className="font-display text-lg tabular-nums text-accent">{index + 1}</span>
            <div className="min-w-0">
              <h3 lang="en" className="font-display text-xl leading-tight">{step.name}</h3>
              {parallel ? <p lang="zh-Hant" className="text-sm text-muted">{step.zhName}</p> : null}
              <p lang="en" className="mt-1 text-[1.0625rem] leading-[1.75]"><MathText text={step.en} /></p>
              {parallel ? (
                <p lang="zh-Hant" className="mt-1 border-l-2 border-line pl-3 text-[0.95rem] leading-[1.8] text-muted">
                  <MathText text={step.zh} />
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Shown({ items }: { items: ShownFormula[] }) {
  const { mode } = useGlossMode();
  return (
    <div className="mt-6 space-y-8">
      {items.map((item) => (
        <div key={item.name}>
          <p className="text-sm font-semibold tracking-wide text-accent">{item.name}</p>
          <div className="mt-2 overflow-x-auto py-2">
            <FormulaMath expr={item.expr} />
          </div>
          <p lang="en" className="mt-2 max-w-[68ch] text-[1.0625rem] leading-[1.75]"><MathText text={item.en} /></p>
          {mode === "parallel" ? (
            <p lang="zh-Hant" className="mt-1 max-w-[68ch] border-l-2 border-line pl-3 text-[0.95rem] leading-[1.8] text-muted"><MathText text={item.zh} /></p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function CodeBlock({ title, text }: { title: string; text: string }) {
  const math = /[Σθ]|:=/.test(text);
  if (math) {
    return (
      <div className="mt-5 space-y-4 overflow-x-auto rounded-lg border border-line px-4 py-4">
        <p className="text-xs font-semibold tracking-wide text-accent">{title}</p>
        {text.split("\n").map((line) => (
          <FormulaMath key={line} expr={line} />
        ))}
      </div>
    );
  }
  return (
    <pre className="mt-4 max-w-full overflow-x-auto rounded-lg bg-ink px-4 py-3 text-sm text-paper">
      <span className="mb-2 block text-xs text-stamp-soft">{title}</span>
      {text}
    </pre>
  );
}

function DataTableView({ table }: { table: DataTable }) {
  return (
    <figure className="mt-6 min-w-0">
      {table.caption ? (
        <figcaption className="mb-2 text-sm font-semibold leading-[2.2] text-muted">
          <MathText text={table.caption} />
        </figcaption>
      ) : null}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr>
              {table.headers.map((header) => (
                <th key={header} className="border-b border-line px-3 py-2 font-semibold whitespace-nowrap">
                  <MathText text={header} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, cellIndex) => (
                  <td key={`${cellIndex}-${cell}`} className="border-b border-line px-3 py-2.5 align-top">
                    <MathText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function Cards({ items, parallel }: { items: PipelineStep[]; parallel: boolean }) {
  return (
    <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.name} className="min-w-0 border-t border-line pt-3">
          <p lang="en" className="font-display text-xl leading-tight text-accent">{item.name}</p>
          {parallel ? <p lang="zh-Hant" className="text-sm text-muted">{item.zhName}</p> : null}
          <p lang="en" className="mt-1 text-[1.0625rem] leading-[1.75]"><MathText text={item.en} /></p>
          {parallel ? (
            <p lang="zh-Hant" className="mt-1 border-l-2 border-line pl-3 text-[0.95rem] leading-[1.8] text-muted"><MathText text={item.zh} /></p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

const THREAD_EN: Record<string, string> = {
  骨架: "Frame",
  "監督/非監督": "Supervised",
  相似度: "Similarity",
  分群: "Grouping",
  規則: "Rules",
  分類: "Classification",
  分散式: "Distributed",
  儲存: "Storage",
  優化: "Optimisation",
  圖: "Graphs",
  預測: "Forecasting",
  視覺: "Visualisation",
  降維: "Reduction",
  雲: "Cloud",
};

export function LectureView({ lecture }: { lecture: Lecture }) {
  const [read, setRead] = useState(false);
  const [activeId, setActiveId] = useState(lecture.sections[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);
  const english = gloss[lecture.id];
  const { mode } = useGlossMode();
  const parallel = mode === "parallel";

  useEffect(() => {
    setRead(loadProgress().read.includes(lecture.id));
    setActiveId(lecture.sections[0]?.id ?? "");
  }, [lecture.id]);

  useEffect(() => {
    const ids = lecture.sections.map((section) => section.id);
    let frame = 0;
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bar = window.matchMedia("(min-width: 1024px)").matches
          ? 96
          : (document.querySelector("aside")?.getBoundingClientRect().bottom ?? 120);
        const line = bar + 16;
        let current = ids[0] ?? "";
        for (const id of ids) {
          const node = document.getElementById(id);
          if (node && node.getBoundingClientRect().top <= line) current = id;
        }
        setActiveId((prev) => (prev === current ? prev : current));
      });
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [lecture]);

  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>(`[data-section="${activeId}"]`);
    if (!nav || !link || window.matchMedia("(min-width: 1024px)").matches) return;
    nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
  }, [activeId]);

  function toggle() {
    const current = loadProgress();
    const nextRead = read
      ? current.read.filter((id) => id !== lecture.id)
      : [...current.read, lecture.id];
    saveProgress({ ...current, read: nextRead });
    setRead(!read);
  }

  const index = lectures.findIndex((item) => item.id === lecture.id);
  const prev = lectures[index - 1];
  const next = lectures[index + 1];

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[14rem_1fr] lg:gap-8">
      <header className="min-w-0 max-w-3xl lg:col-start-2">
        <p className="text-sm font-semibold text-accent">Lecture {lecture.no}</p>
        <h1 lang="en" className="mt-1 font-display text-[clamp(1.85rem,1.2rem+2vw,2.5rem)] leading-[1.1] text-ink">
          {lecture.en}
        </h1>
        {parallel ? (
          <p lang="zh-Hant" className="mt-1 text-lg leading-[1.75] text-muted">{lecture.zh}</p>
        ) : null}
      </header>
      <aside className="no-print sticky top-[var(--header-h)] z-20 -mx-4 min-w-0 border-b border-line bg-paper px-4 py-2 lg:top-24 lg:z-auto lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:px-0 lg:py-0">
        <p className="mb-2 hidden text-xs font-semibold tracking-wide text-muted lg:block">Contents</p>
        <div className="relative">
          <nav ref={navRef} aria-label="Sections" className="flex w-full min-w-0 snap-x gap-2 overflow-x-auto lg:snap-none lg:flex-col lg:overflow-visible">
            {lecture.sections.map((section) => {
              const active = section.id === activeId;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  data-section={section.id}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 snap-start items-center rounded-lg border px-3 text-sm lg:w-full",
                    active ? "border-accent bg-accent text-accent-fg" : "border-line bg-card hover:border-accent",
                  )}
                >
                  {english?.sections[section.id]?.title ?? section.title}
                </a>
              );
            })}
          </nav>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-paper lg:hidden" />
        </div>
      </aside>
      <article className="min-w-0 max-w-3xl lg:col-start-2">
        <div>
          <GlossPair
            en={<p className="text-lg">{english?.blurb}</p>}
            zh={<p>{lecture.blurb}</p>}
          />
        </div>
        <div className="mt-4">
          <GlossPair
            en={<p className="rounded-lg border border-line bg-card px-4 py-3 text-sm">{english?.revision}</p>}
            zh={<p className="rounded-lg bg-stamp-soft px-4 py-3 text-sm text-stamp">{lecture.revisionNote}</p>}
            zhClass="border-0 p-0 lg:border-0 lg:pl-0"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {lecture.threads.map((thread) => (
            <span
              key={thread}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line px-3 text-sm"
            >
              <span lang="en">{THREAD_EN[thread] ?? thread}</span>
              {parallel ? (
                <span lang="zh-Hant" className="text-muted">{thread}</span>
              ) : null}
            </span>
          ))}
          <button
            type="button"
            onClick={toggle}
            className={cn(
              "inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold",
              read ? "bg-accent text-accent-fg" : "border border-line bg-card",
            )}
          >
            {read ? "Marked read" : "Mark read"}
          </button>
        </div>

        <div className="mt-12 space-y-12">
          {lecture.sections.map((section, sectionIndex) => {
            const side = english?.sections[section.id];
            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-4 border-t border-line pt-8 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-sm tabular-nums text-accent">
                    {String(sectionIndex + 1).padStart(2, "0")}
                  </span>
                  <h2 lang="en" className="font-display text-[clamp(1.45rem,1.15rem+0.8vw,1.85rem)] leading-tight">
                    {side?.title ?? section.title}
                  </h2>
                  {section.exam ? (
                    <span className="text-xs font-semibold tracking-wide text-stamp">REVISION</span>
                  ) : null}
                </div>
                {parallel ? (
                  <p lang="zh-Hant" className="mt-1 text-[0.95rem] leading-[1.7] text-muted">{section.title}</p>
                ) : null}
                <GlossBlocks en={side?.paragraphs} zh={section.paragraphs} />
                {section.cards ? <Cards items={section.cards} parallel={parallel} /> : null}
                {section.pipeline ? <Pipeline steps={section.pipeline} parallel={parallel} /> : null}
                {(section.figures ?? (section.figure ? [section.figure] : [])).map((id) => (
                  <SectionFigure key={id} id={id} />
                ))}
                {section.shown ? <Shown items={section.shown} /> : null}
                <GlossList en={side?.bullets} zh={section.bullets} />
                {[...(section.tables ?? []), ...(section.table ? [section.table] : [])].map((item) => (
                  <DataTableView key={item.caption ?? item.headers.join("|")} table={item} />
                ))}
                {section.code ? <CodeBlock title={section.code.title} text={section.code.text} /> : null}
              </section>
            );
          })}
        </div>

        <section className="mt-12 border-t border-line pt-8">
          <h2 lang="en" className="font-display text-[clamp(1.45rem,1.15rem+0.8vw,1.85rem)] leading-tight">Formulae</h2>
          {parallel ? <p lang="zh-Hant" className="mt-1 text-[0.95rem] leading-[1.7] text-muted">公式</p> : null}
          <dl className="mt-6 space-y-6">
            {lecture.formulas.map((formula) => (
              <div key={formula.name}>
                <dt className="text-sm font-semibold tracking-wide text-accent">{formula.name}</dt>
                <dd className="mt-3 overflow-x-auto py-3">
                  <FormulaMath expr={formula.expr} />
                </dd>
                {formula.note ? <dd className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">{formula.note}</dd> : null}
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-5 rounded-lg border border-stamp/30 bg-stamp-soft px-4 py-5 sm:px-6">
          <h2 lang="en" className="font-display text-2xl text-stamp">Easy to miss</h2>
          {parallel ? <p lang="zh-Hant" className="text-sm leading-[1.75] text-muted">容易寫錯</p> : null}
          <GlossList en={english?.pitfalls} zh={lecture.pitfalls} />
        </section>

        <div className="no-print mt-8 flex flex-wrap gap-3">
          {prev ? (
            <Link
              to="/lectures/$id"
              params={{ id: prev.id }}
              className="min-h-11 rounded-lg border border-line bg-card px-4 py-3 text-sm font-semibold"
            >
              Previous · {prev.en}
            </Link>
          ) : null}
          {next ? (
            <Link
              to="/lectures/$id"
              params={{ id: next.id }}
              className="min-h-11 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-accent-fg"
            >
              Next · {next.en}
            </Link>
          ) : null}
        </div>
      </article>
    </div>
  );
}
