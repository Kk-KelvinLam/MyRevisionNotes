import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Shell } from "@/components/shell";
import { GlossPair } from "@/components/bilingual";
import { lectureText, gloss, lectures, threads } from "@/content/course";
import { useGlossMode } from "@/lib/gloss-mode";
import { loadProgress } from "@/lib/progress";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [query, setQuery] = useState("");
  const [read, setRead] = useState<string[]>([]);
  const { mode } = useGlossMode();
  const parallel = mode === "parallel";

  useEffect(() => {
    setRead(loadProgress().read);
  }, []);

  const needle = query.trim().toLowerCase();
  const visible = useMemo(() => {
    if (!needle) return lectures.map((lecture) => ({ lecture, hit: "" }));
    return lectures
      .map((lecture) => {
        const blob = lectureText(lecture);
        if (!blob.includes(needle)) return null;
        const hit =
          lecture.sections.find((section) => {
            const side = gloss[lecture.id]?.sections[section.id];
            return [section.title, side?.title ?? "", ...(section.paragraphs ?? []), ...(side?.paragraphs ?? []), ...(section.bullets ?? []), ...(side?.bullets ?? [])]
              .join(" ")
              .toLowerCase()
              .includes(needle);
          });
        const label = hit ? (gloss[lecture.id]?.sections[hit.id]?.title ?? hit.title) : "formula or note";
        return { lecture, hit: label };
      })
      .filter((item): item is { lecture: (typeof lectures)[number]; hit: string } => item !== null);
  }, [needle]);

  return (
    <Shell>
      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold text-accent">COMP5434 Big Data Computing</p>
          <h1 lang="en" className="mt-2 max-w-xl font-display text-[clamp(2.05rem,1.25rem+3vw,3.25rem)] leading-[1.05]">
            Eleven lectures, one desk.
          </h1>
          {parallel ? (
            <p lang="zh-Hant" className="mt-2 max-w-xl text-lg leading-[1.75] text-muted">十一課放在同一張書桌上。</p>
          ) : null}
          <p lang="en" className="mt-4 max-w-xl text-lg">
            Read the five threads, then each lecture. English leads. Chinese stays with the paragraph it translates. Use EN in the header when you want the exam language only.
          </p>
          {parallel ? (
            <p lang="zh-Hant" className="mt-2 max-w-xl text-[0.95rem] leading-[1.75] text-muted">
              先看五條主線，再逐課。英文是正文，每一段中文貼住對應的英文。頂欄選 EN 就只留考試語言。
            </p>
          ) : null}
        </div>
        <dl className="grid grid-cols-3 gap-3 self-end">
          {[
            ["70%", "Final", "期末"],
            ["11", "Lectures", "課"],
            [`${read.length}/11`, "Read", "讀過"],
          ].map(([value, label, zh]) => (
            <div key={label} className="rounded-lg border border-line bg-card px-3 py-4">
              <dt className="text-xs text-muted">
                {label}
                {parallel ? <span lang="zh-Hant" className="mt-0.5 block">{zh}</span> : null}
              </dt>
              <dd className="font-display text-3xl tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10">
        <h2 lang="en" className="font-display text-2xl">Five threads</h2>
        {parallel ? <p lang="zh-Hant" className="text-sm leading-[1.75] text-muted">五條主線</p> : null}
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {threads.map((thread) => (
            <article key={thread.id} className="rounded-lg border border-line bg-card p-4">
              <h3 lang="en" className="font-display text-xl">{thread.titleEn}</h3>
              {parallel ? <p lang="zh-Hant" className="text-sm leading-[1.75] text-muted">{thread.title}</p> : null}
              <div className="mt-2">
                <GlossPair en={<p className="text-sm">{thread.textEn}</p>} zh={<p>{thread.text}</p>} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {thread.lectures.map((id) => {
                  const lecture = lectures.find((item) => item.id === id);
                  if (!lecture) return null;
                  return (
                    <Link
                      key={id}
                      to="/lectures/$id"
                      params={{ id }}
                      className="inline-flex min-h-11 items-center rounded-lg bg-paper px-3 text-sm font-semibold text-accent"
                    >
                      {lecture.no}. {lecture.en}
                    </Link>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl">Lectures</h2>
          <label className="block w-full max-w-sm text-sm">
            <span className="text-muted">Search a term or formula</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Apriori, 64MB, 2.5"
              className="mt-1 min-h-11 w-full rounded-lg border border-line bg-card px-3"
            />
          </label>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {visible.map(({ lecture, hit }) => (
            <Link
              key={lecture.id}
              to="/lectures/$id"
              params={{ id: lecture.id }}
              className="rounded-lg border border-line bg-card p-4 hover:border-accent"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-display text-4xl tabular-nums text-accent">{lecture.no}</p>
                {read.includes(lecture.id) ? (
                  <span className="text-xs font-semibold text-accent">Read</span>
                ) : (
                  <span className="text-xs text-muted">Unread</span>
                )}
              </div>
              <h3 lang="en" className="mt-2 font-display text-2xl">{lecture.en}</h3>
              {parallel ? <p lang="zh-Hant" className="text-sm leading-[1.75] text-muted">{lecture.zh}</p> : null}
              <p className="mt-3 text-sm">{gloss[lecture.id]?.blurb}</p>
              {needle ? <p className="mt-2 text-sm text-stamp">Match: {hit}</p> : null}
            </Link>
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="mt-6 text-muted">No lecture contains that. Try TF-IDF, CAP, or softmax.</p>
        ) : null}
      </section>
    </Shell>
  );
}
