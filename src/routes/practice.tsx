import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { MathText } from "@/components/formula-math";
import { Shell } from "@/components/shell";
import { comprehensive, quiz, shortAnswers } from "@/content/quiz";
import { useGlossMode } from "@/lib/gloss-mode";
import { loadProgress, saveProgress } from "@/lib/progress";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/practice")({ component: PracticePage });

function PracticePage() {
  const [tab, setTab] = useState<"calc" | "s1" | "s2" | "s3">("s1");
  const { mode } = useGlossMode();
  const parallel = mode === "parallel";
  return (
    <Shell>
      <p className="text-sm font-semibold text-accent">Compute it once</p>
      <h1 lang="en" className="font-display text-[clamp(1.85rem,1.2rem+2vw,2.5rem)] leading-[1.1]">Practice</h1>
      {parallel ? <p lang="zh-Hant" className="text-sm leading-[1.75] text-muted">練習台</p> : null}
      <p lang="en" className="mt-2 max-w-2xl">
        A new set in the same three sections as the sample paper. The task in each question is the one in the paper. The documents, tables, and numbers are different. An answer follows the paper’s own working, and nothing is added.
      </p>
      {parallel ? (
        <p lang="zh-Hant" className="mt-1 max-w-2xl text-[0.95rem] leading-[1.75] text-muted">
          新的一套，三個 section 同 sample paper。每題考的還是卷上那一題，文件、表同數字換了。答案只跟卷的做法，不加卷上沒有的內容。
        </p>
      ) : null}
      <div className="no-print mt-5 flex flex-wrap gap-2">
        {(
          [
            ["s1", "1 · Select"],
            ["s2", "2 · Short"],
            ["s3", "3 · Calculation"],
            ["calc", "Calculators"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "min-h-11 rounded-lg px-4 font-semibold",
              tab === id ? "bg-accent text-accent-fg" : "border border-line bg-card",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tab === "s1" ? <Quiz /> : null}
        {tab === "s2" ? (
          <Worked
            items={shortAnswers}
            note="Section 2 of the sample paper. Give the description or the calculation the question asks for. The working is the paper’s working."
          />
        ) : null}
        {tab === "s3" ? (
          <Worked
            items={comprehensive}
            note="Section 3 of the sample paper. Two parts share one setting. Round each activation to the nearest integer before the next layer, as the paper does."
          />
        ) : null}
        {tab === "calc" ? <Calculators /> : null}
      </div>
    </Shell>
  );
}

function Panel({ title, zh, children }: { title: string; zh?: string; children: ReactNode }) {
  const { mode } = useGlossMode();
  return (
    <section className="min-w-0 max-w-full rounded-lg border border-line bg-card p-4">
      <h2 lang="en" className="font-display text-2xl">{title}</h2>
      {mode === "parallel" && zh ? (
        <p lang="zh-Hant" className="text-sm leading-[1.75] text-muted">{zh}</p>
      ) : null}
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const { mode } = useGlossMode();
  return (
    <label className="block text-sm">
      <span className="text-muted">
        {label}
        {hint && mode === "parallel" ? (
          <span lang="zh-Hant" className="ml-2 text-[0.95rem] leading-[1.75]">{hint}</span>
        ) : null}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 min-h-11 w-full rounded-lg border border-line bg-paper px-3 tabular-nums"
      />
    </label>
  );
}

function parseNums(raw: string) {
  const parts = raw
    .split(/[\s,]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map(Number);
  if (parts.length === 0 || parts.some((value) => Number.isNaN(value))) return null;
  return parts;
}

function fmt(value: number) {
  if (!Number.isFinite(value)) return "—";
  return value.toFixed(4).replace(/\.?0+$/, "");
}

function Calculators() {
  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      <VectorLab />
      <TfidfLab />
      <AssociationLab />
      <GainLab />
      <GradientLab />
      <AmdahlLab />
      <ForecastLab />
      <BowleyLab />
    </div>
  );
}

function VectorLab() {
  const [a, setA] = useState("2, 0, 1");
  const [b, setB] = useState("1, 3, 0");
  const result = useMemo(() => {
    const va = parseNums(a);
    const vb = parseNums(b);
    if (!va || !vb || va.length !== vb.length) return null;
    const dot = va.reduce((sum, value, index) => sum + value * vb[index], 0);
    const na = Math.hypot(...va);
    const nb = Math.hypot(...vb);
    const manhattan = va.reduce((sum, value, index) => sum + Math.abs(value - vb[index]), 0);
    const euclid = Math.hypot(...va.map((value, index) => value - vb[index]));
    return { dot, cosine: na && nb ? dot / (na * nb) : NaN, manhattan, euclid };
  }, [a, b]);

  return (
    <Panel title="Inner product, cosine, distance" zh="內積、cosine、距離">
      <Field label="Vector a" hint="向量 a" value={a} onChange={setA} />
      <Field label="Vector b" hint="向量 b" value={b} onChange={setB} />
      {result ? (
        <p className="text-sm tabular-nums">
          inner product {fmt(result.dot)} · cosine {fmt(result.cosine)} · Euclidean {fmt(result.euclid)} · Manhattan{" "}
          {fmt(result.manhattan)}
        </p>
      ) : (
        <p className="text-sm text-stamp">Separate both vectors with commas. They must be the same length.</p>
      )}
    </Panel>
  );
}

const TERMS = ["bus", "rain", "late", "seat"];

function TfidfLab() {
  const [tf, setTf] = useState([
    [2, 1, 0, 1],
    [0, 2, 1, 0],
    [1, 0, 1, 2],
  ]);
  const [query, setQuery] = useState([1, 1, 0, 1]);

  const model = useMemo(() => {
    const n = tf.length;
    const df = TERMS.map((_, term) => tf.filter((row) => row[term] > 0).length);
    const idf = df.map((value) => (value === 0 ? 0 : Math.log2(n / value)));
    const weights = tf.map((row) => row.map((value, term) => value * idf[term]));
    const scores = weights.map((row) => {
      const dot = row.reduce((sum, value, index) => sum + value * query[index], 0);
      const nq = Math.hypot(...query);
      const nd = Math.hypot(...row);
      return nq && nd ? dot / (nq * nd) : 0;
    });
    return { df, idf, weights, scores };
  }, [tf, query]);

  return (
    <Panel title="TF-IDF, three documents" zh="三份文件">
      <p className="text-sm leading-[2.2] text-muted">
        <MathText text="$idf = log_2(N / df)$. The default counts are a new example, not the lecture’s hotel table. Edit a cell and the weights update." />
      </p>
      <div className="min-w-0 max-w-full overflow-x-auto">
        <table className="w-full text-sm tabular-nums">
          <thead>
            <tr>
              <th className="px-2 py-1 text-left">tf</th>
              {TERMS.map((term) => (
                <th key={term} className="px-2 py-1 text-left font-medium">
                  {term}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tf.map((row, doc) => (
              <tr key={doc}>
                <td className="px-2 py-1">Doc {doc + 1}</td>
                {row.map((value, term) => (
                  <td key={term} className="px-1 py-1">
                    <input
                      value={value}
                      onChange={(event) => {
                        const next = tf.map((line) => [...line]);
                        next[doc][term] = Number(event.target.value);
                        setTf(next);
                      }}
                      className="w-14 min-h-11 rounded-lg border border-line bg-paper px-2"
                    />
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="px-2 py-1">Query</td>
              {query.map((value, term) => (
                <td key={term} className="px-1 py-1">
                  <input
                    value={value}
                    onChange={(event) => {
                      const next = [...query];
                      next[term] = Number(event.target.value);
                      setQuery(next);
                    }}
                    className="w-14 min-h-11 rounded-lg border border-line bg-paper px-2"
                  />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm tabular-nums">
        idf: {model.idf.map((value, index) => `${TERMS[index]} ${fmt(value)}`).join(" · ")}
      </p>
      <p className="text-sm tabular-nums">
        cosine:
        {model.scores.map((score, index) => ` Doc ${index + 1} ${fmt(score)}`).join(" · ")}
      </p>
    </Panel>
  );
}

function AssociationLab() {
  const { mode } = useGlossMode();
  const [raw, setRaw] = useState("p,q\np,q,r\nq,r\np,s");
  const [left, setLeft] = useState("p,q");
  const [right, setRight] = useState("r");
  const result = useMemo(() => {
    const tx = raw
      .split("\n")
      .map((line) =>
        line
          .split(/[, ]+/)
          .map((item) => item.trim())
          .filter(Boolean),
      )
      .filter((line) => line.length > 0);
    const x = left.split(/[, ]+/).map((item) => item.trim()).filter(Boolean);
    const y = right.split(/[, ]+/).map((item) => item.trim()).filter(Boolean);
    if (tx.length === 0 || x.length === 0 || y.length === 0) return null;
    const has = (row: string[], items: string[]) => items.every((item) => row.includes(item));
    const both = [...new Set([...x, ...y])];
    const countX = tx.filter((row) => has(row, x)).length;
    const countBoth = tx.filter((row) => has(row, both)).length;
    return {
      total: tx.length,
      countX,
      countBoth,
      support: countBoth / tx.length,
      confidence: countX === 0 ? NaN : countBoth / countX,
    };
  }, [raw, left, right]);

  return (
    <Panel title="Support and confidence" zh="支持度同置信度">
      <label className="block text-sm">
        <span className="text-muted">
          One transaction per line
          {mode === "parallel" ? <span lang="zh-Hant"> · 每行一筆交易</span> : null}
        </span>
        <textarea
          value={raw}
          onChange={(event) => setRaw(event.target.value)}
          rows={4}
          className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2"
        />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <Field label="X" value={left} onChange={setLeft} />
        <Field label="Y" value={right} onChange={setRight} />
      </div>
      {result ? (
        <p className="text-sm tabular-nums">
          count(X∪Y) {result.countBoth} / {result.total} · support {fmt(result.support)} · confidence{" "}
          {fmt(result.confidence)}
        </p>
      ) : (
        <p className="text-sm text-stamp">Transactions, X, and Y each need at least one item.</p>
      )}
    </Panel>
  );
}

function entropy(yes: number, no: number) {
  const total = yes + no;
  if (total <= 0) return 0;
  return [yes, no].reduce((sum, count) => {
    if (count <= 0) return sum;
    const p = count / total;
    return sum - p * Math.log2(p);
  }, 0);
}

function GainLab() {
  const [parent, setParent] = useState({ yes: 4, no: 4 });
  const [kids, setKids] = useState([
    { name: "Red", yes: 3, no: 1 },
    { name: "Blue", yes: 1, no: 3 },
  ]);

  const parentH = entropy(parent.yes, parent.no);
  const parentN = parent.yes + parent.no;
  const weighted = kids.reduce((sum, kid) => {
    const n = kid.yes + kid.no;
    return sum + (parentN === 0 ? 0 : (n / parentN) * entropy(kid.yes, kid.no));
  }, 0);

  return (
    <Panel title="Entropy and information gain" zh="熵同信息增益">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="min-h-11 rounded-lg border border-line px-3 text-sm"
          onClick={() => {
            setParent({ yes: 3, no: 7 });
            setKids([
              { name: "Refund Yes", yes: 0, no: 3 },
              { name: "Refund No", yes: 3, no: 4 },
            ]);
          }}
        >
          Load Refund
        </button>
        <button
          type="button"
          className="min-h-11 rounded-lg border border-line px-3 text-sm"
          onClick={() => {
            setParent({ yes: 3, no: 7 });
            setKids([
              { name: "Single", yes: 2, no: 2 },
              { name: "Married", yes: 0, no: 4 },
              { name: "Divorced", yes: 1, no: 1 },
            ]);
          }}
        >
          Load Marital
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Parent Yes" value={String(parent.yes)} onChange={(value) => setParent({ ...parent, yes: Number(value) })} />
        <Field label="Parent No" value={String(parent.no)} onChange={(value) => setParent({ ...parent, no: Number(value) })} />
      </div>
      {kids.map((kid, index) => (
        <div key={kid.name} className="grid grid-cols-3 gap-2">
          <Field
            label="Child"
            hint="子節點"
            value={kid.name}
            onChange={(value) => {
              const next = [...kids];
              next[index] = { ...kid, name: value };
              setKids(next);
            }}
          />
          <Field
            label="Yes"
            value={String(kid.yes)}
            onChange={(value) => {
              const next = [...kids];
              next[index] = { ...kid, yes: Number(value) };
              setKids(next);
            }}
          />
          <Field
            label="No"
            value={String(kid.no)}
            onChange={(value) => {
              const next = [...kids];
              next[index] = { ...kid, no: Number(value) };
              setKids(next);
            }}
          />
        </div>
      ))}
      <p className="text-sm tabular-nums">
        H(parent) {fmt(parentH)} · weighted H {fmt(weighted)} · IG {fmt(parentH - weighted)}
      </p>
    </Panel>
  );
}

function GradientLab() {
  const { mode } = useGlossMode();
  const [rows, setRows] = useState("1,3\n2,2\n4,6");
  const [theta0, setTheta0] = useState("0");
  const [theta1, setTheta1] = useState("0");
  const [alpha, setAlpha] = useState("0.1");
  const result = useMemo(() => {
    const points = rows
      .split("\n")
      .map((line) => parseNums(line))
      .filter((line): line is number[] => !!line && line.length === 2);
    const t0 = Number(theta0);
    const t1 = Number(theta1);
    const a = Number(alpha);
    if (points.length === 0 || [t0, t1, a].some((value) => Number.isNaN(value))) return null;
    const m = points.length;
    let sum0 = 0;
    let sum1 = 0;
    let cost = 0;
    points.forEach(([x, y]) => {
      const h = t0 + t1 * x;
      const err = h - y;
      sum0 += err;
      sum1 += err * x;
      cost += err * err;
    });
    return {
      m,
      j: cost / (2 * m),
      next0: t0 - a * (sum0 / m),
      next1: t1 - a * (sum1 / m),
    };
  }, [rows, theta0, theta1, alpha]);

  return (
    <Panel title="One gradient step" zh="一元回歸走一步">
      <label className="block text-sm">
        <span className="text-muted">
          One x, y pair per line
          {mode === "parallel" ? <span lang="zh-Hant"> · 每行 x, y</span> : null}
        </span>
        <textarea
          value={rows}
          onChange={(event) => setRows(event.target.value)}
          rows={3}
          className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2"
        />
      </label>
      <div className="grid grid-cols-3 gap-2">
        <Field label="θ0" value={theta0} onChange={setTheta0} />
        <Field label="θ1" value={theta1} onChange={setTheta1} />
        <Field label="α" value={alpha} onChange={setAlpha} />
      </div>
      {result ? (
        <p className="text-sm tabular-nums">
          m {result.m} · J {fmt(result.j)} · next θ0 {fmt(result.next0)} · θ1 {fmt(result.next1)}
        </p>
      ) : (
        <p className="text-sm text-stamp">Each line needs exactly two numbers.</p>
      )}
    </Panel>
  );
}

function AmdahlLab() {
  const [serial, setSerial] = useState("0.1");
  const [processors, setProcessors] = useState("5");
  const s = Number(serial);
  const p = Number(processors);
  const speed = s >= 0 && s <= 1 && p > 0 ? 1 / (s + (1 - s) / p) : NaN;
  return (
    <Panel title="Amdahl">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Serial fraction s" hint="不能並行的比例" value={serial} onChange={setSerial} />
        <Field label="Processors p" hint="處理器" value={processors} onChange={setProcessors} />
      </div>
      <button type="button" className="min-h-11 text-sm font-semibold text-accent" onClick={() => { setSerial("0.2"); setProcessors("4"); }}>
        Load the lecture case: 80% parallel, 4 cores
      </button>
      <p className="text-sm tabular-nums">speedup {fmt(speed)}</p>
    </Panel>
  );
}

function ForecastLab() {
  const [series, setSeries] = useState("8, 11, 9, 14, 12");
  const [window, setWindow] = useState("3");
  const values = parseNums(series);
  const k = Number(window);
  const forecasts =
    values && k > 0
      ? values.map((_, index) => {
          if (index < k) return null;
          const slice = values.slice(index - k, index);
          return slice.reduce((sum, value) => sum + value, 0) / k;
        })
      : null;
  return (
    <Panel title="Moving average" zh="移動平均">
      <Field label="Actual values" hint="實際值" value={series} onChange={setSeries} />
      <Field label="Window k" hint="窗長" value={window} onChange={setWindow} />
      {forecasts ? (
        <p className="text-sm tabular-nums">
          Next period uses the mean of the last {k}
          {values && k <= values.length ? `: ${fmt(values.slice(-k).reduce((sum, value) => sum + value, 0) / k)}` : ""}
          . By period:
          {forecasts.map((value, index) => (value === null ? "" : ` t${index + 1}=${fmt(value)}`)).join("")}
        </p>
      ) : (
        <p className="text-sm text-stamp">The series or the window is not valid.</p>
      )}
    </Panel>
  );
}

function BowleyLab() {
  const [q1, setQ1] = useState("2");
  const [q2, setQ2] = useState("3");
  const [q3, setQ3] = useState("7");
  const a = Number(q1);
  const b = Number(q2);
  const c = Number(q3);
  const value = c !== a ? (c + a - 2 * b) / (c - a) : NaN;
  return (
    <Panel title="Bowley skewness" zh="Bowley 偏度">
      <div className="grid grid-cols-3 gap-2">
        <Field label="Q1" value={q1} onChange={setQ1} />
        <Field label="Q2" value={q2} onChange={setQ2} />
        <Field label="Q3" value={q3} onChange={setQ3} />
      </div>
      <p className="text-sm tabular-nums">
        (Q3 + Q1 − 2 Q2) / (Q3 − Q1) = {fmt(value)}
        {value > 0 ? " · positive skew" : value < 0 ? " · negative skew" : ""}
      </p>
    </Panel>
  );
}

function sameAnswers(picked: number[] | undefined, answers: number[]) {
  if (!picked || picked.length !== answers.length) return false;
  const left = [...picked].sort((a, b) => a - b);
  const right = [...answers].sort((a, b) => a - b);
  return left.every((value, index) => value === right[index]);
}

function Quiz() {
  const [picked, setPicked] = useState<Record<string, number[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [best, setBest] = useState(0);
  const { mode } = useGlossMode();
  const parallel = mode === "parallel";

  useEffect(() => {
    const stored = loadProgress().quizBest;
    setBest(stored > quiz.length ? 0 : stored);
  }, []);

  const score = quiz.reduce((sum, item) => sum + (sameAnswers(picked[item.id], item.answers) ? 1 : 0), 0);
  const ready = quiz.every((item) => (picked[item.id]?.length ?? 0) > 0);

  function toggle(id: string, optionIndex: number) {
    const current = picked[id] ?? [];
    const next = current.includes(optionIndex)
      ? current.filter((value) => value !== optionIndex)
      : [...current, optionIndex];
    setPicked({ ...picked, [id]: next });
  }

  function finish() {
    const current = loadProgress();
    const prior = current.quizBest > quiz.length ? 0 : current.quizBest;
    const nextBest = Math.max(prior, score);
    saveProgress({ ...current, quizBest: nextBest, quizAttempts: current.quizAttempts + 1 });
    setBest(nextBest);
    setSubmitted(true);
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">
        {quiz.length} questions. One or more options can be correct. The question scores only when every correct option is ticked and no wrong option is ticked. Best {best}/{quiz.length}
        {submitted ? `. This try ${score}/${quiz.length}` : ""}
      </p>
      {quiz.map((item, index) => {
        const choice = picked[item.id] ?? [];
        const letters = item.answers.map((optionIndex) => "ABCD"[optionIndex]).join("");
        return (
          <fieldset key={item.id} className="rounded-lg border border-line bg-card p-4">
            <legend className="px-1 text-sm font-semibold">
              {index + 1}. Multiple-select
            </legend>
            <p className="mt-2 leading-[2.2]"><MathText text={item.prompt} /></p>
            <div className="mt-3 space-y-2">
              {item.options.map((option, optionIndex) => {
                const selected = choice.includes(optionIndex);
                const correct = item.answers.includes(optionIndex);
                return (
                  <label
                    key={option}
                    className={cn(
                      "flex min-h-11 items-start gap-3 rounded-lg border px-3 py-2",
                      submitted && correct && "border-accent bg-paper",
                      submitted && selected && !correct && "border-stamp",
                      !submitted && "border-line",
                    )}
                  >
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={selected}
                      onChange={() => toggle(item.id, optionIndex)}
                      disabled={submitted}
                    />
                    <span className="leading-[2.2]">
                      <span className="mr-2 font-semibold">{"ABCD"[optionIndex]}.</span>
                      <MathText text={option} />
                    </span>
                  </label>
                );
              })}
            </div>
            {submitted ? (
              <div className="mt-3 space-y-2 text-sm">
                <p className="font-semibold">Answer {letters}</p>
                <p lang="en" className="leading-[2.2]"><MathText text={item.why} /></p>
                {parallel ? (
                  <p lang="zh-Hant" className="text-[0.95rem] leading-[1.75] text-muted"><MathText text={item.whyZh} /></p>
                ) : null}
              </div>
            ) : null}
          </fieldset>
        );
      })}
      {!submitted ? (
        <button
          type="button"
          onClick={finish}
          disabled={!ready}
          className="min-h-11 rounded-lg bg-accent px-4 font-semibold text-accent-fg disabled:opacity-50"
        >
          Check answers
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            setPicked({});
            setSubmitted(false);
          }}
          className="min-h-11 rounded-lg border border-line bg-card px-4 font-semibold"
        >
          Try again
        </button>
      )}
    </div>
  );
}

function Worked({ items, note }: { items: typeof shortAnswers; note: string }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const { mode } = useGlossMode();
  const parallel = mode === "parallel";
  return (
    <div className="space-y-4">
      <p className="max-w-2xl text-sm text-muted">{note}</p>
      {items.map((item, index) => (
        <article key={item.id} className="rounded-lg border border-line bg-card p-4">
          <p className="text-sm font-semibold">
            {index + 1}. {item.title}
          </p>
          <p className="mt-2 leading-[2.2]"><MathText text={item.prompt} /></p>
          <button
            type="button"
            className="mt-3 min-h-11 rounded-lg border border-line px-3 text-sm font-semibold"
            onClick={() => setOpen({ ...open, [item.id]: !open[item.id] })}
          >
            {open[item.id] ? "Hide steps" : "Show steps"}
          </button>
          {open[item.id] ? (
            <div className="mt-3 space-y-2 text-sm">
              <p lang="en" className="leading-[2.2]"><MathText text={item.steps} /></p>
              {parallel ? (
                <p lang="zh-Hant" className="text-[0.95rem] leading-[1.75] text-muted"><MathText text={item.stepsZh} /></p>
              ) : null}
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}
