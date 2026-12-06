import type { ReactNode } from "react";
import { useGlossMode } from "@/lib/gloss-mode";

const stroke = "currentColor";

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label={label} className="h-auto w-full max-w-lg text-ink">
      {children}
    </svg>
  );
}

const figures: Record<string, { en: string; zh: string; node: React.ReactNode }> = {
  cosine: {
    en: "Cosine uses the angle. A longer document does not win just because its vector is longer.",
    zh: "Cosine 量夾角。文件長，只會把向量拉長，不會自動更相似。",
    node: (
      <Frame label="Two vectors and the angle between them">
        <line x1="36" y1="124" x2="290" y2="124" stroke={stroke} strokeWidth="1.5" />
        <line x1="36" y1="124" x2="250" y2="28" stroke="var(--color-accent)" strokeWidth="2.5" />
        <line x1="36" y1="124" x2="200" y2="78" stroke={stroke} strokeWidth="2.5" />
        <path d="M78 124 A 42 42 0 0 1 70 100" fill="none" stroke="var(--color-stamp)" strokeWidth="1.5" />
        <text x="214" y="26" fontSize="14">q</text>
        <text x="204" y="74" fontSize="14">x</text>
        <text x="78" y="112" fontSize="13" fill="var(--color-stamp)">θ</text>
      </Frame>
    ),
  },
  kmeans: {
    en: "Assign each point to the nearest centre, then move the centre to the mean of its points.",
    zh: "每點歸最近的中心，再把中心搬到這堆點的平均。",
    node: (
      <Frame label="Points assigned to two centres">
        <circle cx="70" cy="48" r="5" fill="var(--color-accent)" />
        <circle cx="96" cy="70" r="5" fill="var(--color-accent)" />
        <circle cx="58" cy="86" r="5" fill="var(--color-accent)" />
        <rect x="78" y="62" width="12" height="12" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
        <circle cx="230" cy="40" r="5" fill="var(--color-stamp)" />
        <circle cx="250" cy="78" r="5" fill="var(--color-stamp)" />
        <circle cx="210" cy="96" r="5" fill="var(--color-stamp)" />
        <rect x="220" y="64" width="12" height="12" fill="none" stroke="var(--color-stamp)" strokeWidth="2" />
        <text x="40" y="140" fontSize="13">cluster A</text>
        <text x="200" y="140" fontSize="13">cluster B</text>
      </Frame>
    ),
  },
  hdfs: {
    en: "Three replicas: one on the local rack, two on a remote rack, on different nodes.",
    zh: "三個副本：本地 rack 一個，遠端 rack 兩個不同節點。",
    node: (
      <Frame label="HDFS replica placement across two racks">
        <rect x="16" y="24" width="130" height="100" rx="8" fill="none" stroke={stroke} />
        <rect x="174" y="24" width="130" height="100" rx="8" fill="none" stroke={stroke} />
        <text x="28" y="44" fontSize="13">Rack A</text>
        <text x="186" y="44" fontSize="13">Rack B</text>
        <rect x="36" y="64" width="36" height="28" rx="4" fill="var(--color-accent)" />
        <rect x="190" y="60" width="36" height="28" rx="4" fill="var(--color-accent)" />
        <rect x="246" y="78" width="36" height="28" rx="4" fill="var(--color-accent)" />
        <text x="44" y="83" fontSize="12" fill="var(--color-accent-fg)">1</text>
        <text x="198" y="79" fontSize="12" fill="var(--color-accent-fg)">2</text>
        <text x="254" y="97" fontSize="12" fill="var(--color-accent-fg)">3</text>
      </Frame>
    ),
  },
  cap: {
    en: "During a partition you keep two. CA only holds while the network stays whole.",
    zh: "網絡切開時只能留兩個。CA 只在沒有分割時成立。",
    node: (
      <Frame label="CAP triangle">
        <polygon points="160,22 48,124 272,124" fill="none" stroke={stroke} strokeWidth="1.5" />
        <circle cx="160" cy="22" r="16" fill="var(--color-accent)" />
        <circle cx="48" cy="124" r="16" fill="var(--color-ink)" />
        <circle cx="272" cy="124" r="16" fill="var(--color-stamp)" />
        <text x="153" y="27" fontSize="13" fill="var(--color-accent-fg)">C</text>
        <text x="41" y="129" fontSize="13" fill="var(--color-paper)">A</text>
        <text x="265" y="129" fontSize="13" fill="var(--color-paper)">P</text>
        <text x="78" y="70" fontSize="13">CP</text>
        <text x="214" y="70" fontSize="13">CA</text>
        <text x="146" y="146" fontSize="13">AP</text>
      </Frame>
    ),
  },
  amdahl: {
    en: "Four processors and 20% serial work give 2.5×, not 4×.",
    zh: "四部處理器、兩成不能並行，加速比是 2.5，不是 4。",
    node: (
      <Frame label="Ideal speedup 4 against Amdahl speedup 2.5">
        <rect x="70" y="30" width="28" height="96" fill="var(--color-line)" />
        <rect x="146" y="54" width="28" height="72" fill="var(--color-accent)" />
        <rect x="222" y="102" width="28" height="24" fill="var(--color-stamp)" />
        <text x="64" y="22" fontSize="13">4×</text>
        <text x="136" y="46" fontSize="13">2.5×</text>
        <text x="222" y="96" fontSize="13">1×</text>
        <text x="48" y="146" fontSize="12">if all parallel</text>
        <text x="130" y="146" fontSize="12">s = 0.2</text>
        <text x="214" y="146" fontSize="12">serial</text>
      </Frame>
    ),
  },
  sigmoid: {
    en: "Sigmoid squashes w · x into (0, 1). A linear neuron has no bend, so XNOR stays impossible.",
    zh: "Sigmoid 把 w · x 壓進 (0, 1)。線性神經元沒有這個彎，做不到 XNOR。",
    node: (
      <Frame label="Sigmoid curve">
        <line x1="24" y1="75" x2="300" y2="75" stroke={stroke} strokeWidth="1" />
        <line x1="160" y1="16" x2="160" y2="136" stroke={stroke} strokeWidth="1" />
        <path d="M24 118 C 100 118, 130 118, 160 75 C 190 32, 220 32, 296 32" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" />
        <text x="286" y="20" fontSize="12">1</text>
        <text x="286" y="90" fontSize="12">0</text>
      </Frame>
    ),
  },
  normal: {
    en: "Area under the curve: about 68% within one σ, 95% within two, 99.7% within three.",
    zh: "曲線下面積：約 68% 在一個 σ 內，95% 在兩個內，99.7% 在三個內。",
    node: (
      <Frame label="Normal curve with one, two, and three standard deviations">
        <path d="M20 120 C 70 120, 90 118, 120 100 C 145 78, 155 28, 160 24 C 165 28, 175 78, 200 100 C 230 118, 250 120, 300 120" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" />
        <line x1="160" y1="24" x2="160" y2="120" stroke={stroke} strokeWidth="1.5" />
        <line x1="122" y1="96" x2="122" y2="120" stroke="var(--color-stamp)" />
        <line x1="198" y1="96" x2="198" y2="120" stroke="var(--color-stamp)" />
        <text x="148" y="140" fontSize="12">μ</text>
        <text x="108" y="140" fontSize="12">−σ</text>
        <text x="190" y="140" fontSize="12">+σ</text>
      </Frame>
    ),
  },
  tree: {
    en: "One split. Marital Status wins because its information gain is 0.281, against Refund’s 0.191.",
    zh: "一次分裂。Marital Status 的 IG 是 0.281，高過 Refund 的 0.191。",
    node: (
      <Frame label="A decision tree split on marital status">
        <rect x="118" y="16" width="84" height="28" rx="6" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" />
        <text x="132" y="35" fontSize="12">Marital</text>
        <line x1="160" y1="44" x2="50" y2="78" stroke={stroke} />
        <line x1="160" y1="44" x2="160" y2="78" stroke={stroke} />
        <line x1="160" y1="44" x2="270" y2="78" stroke={stroke} />
        <text x="8" y="112" fontSize="12">Single 2Y+2N</text>
        <text x="124" y="112" fontSize="12">Married No</text>
        <text x="214" y="112" fontSize="12">Divorced 1Y+1N</text>
      </Frame>
    ),
  },
  pagerank: {
    en: "C has fewer in-links than E, but B points only at C, so C can outrank E.",
    zh: "C 的入鏈少過 E，但 B 只指向 C，所以 C 可以高過 E。",
    node: (
      <Frame label="A small PageRank graph">
        <circle cx="70" cy="78" r="16" fill="var(--color-ink)" />
        <circle cx="170" cy="40" r="16" fill="var(--color-accent)" />
        <circle cx="250" cy="100" r="16" fill="var(--color-stamp)" />
        <text x="64" y="83" fontSize="13" fill="var(--color-paper)">B</text>
        <text x="164" y="45" fontSize="13" fill="var(--color-accent-fg)">C</text>
        <text x="244" y="105" fontSize="13" fill="var(--color-paper)">E</text>
        <path d="M86 70 L150 46" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M120 100 L234 104" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M200 40 L238 86" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M210 24 L248 84" fill="none" stroke={stroke} strokeWidth="1.5" />
        <text x="40" y="140" fontSize="12">B → C only</text>
        <text x="180" y="140" fontSize="12">several → E</text>
      </Frame>
    ),
  },
};

export function SectionFigure({ id }: { id: string }) {
  const fig = figures[id];
  const { mode } = useGlossMode();
  if (!fig) return null;
  return (
    <figure className="mt-5 max-w-lg">
      <div className="rounded-lg border border-line bg-paper px-2 py-2">{fig.node}</div>
      <figcaption className="mt-2 text-sm leading-relaxed text-muted">
        <span lang="en">{fig.en}</span>
        {mode === "parallel" ? (
          <span lang="zh-Hant" className="mt-1 block leading-[1.75]">{fig.zh}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
