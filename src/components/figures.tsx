import type { ReactNode } from "react";
import { MathText } from "@/components/formula-math";
import { useGlossMode } from "@/lib/gloss-mode";

const stroke = "currentColor";

function Frame({ children, label, height = 150 }: { children: ReactNode; label: string; height?: number }) {
  return (
    <svg viewBox={`0 0 320 ${height}`} role="img" aria-label={label} className="h-auto w-full max-w-lg text-ink">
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
  xnor: {
    en: "Filled points are class 1, open points are class 0. No single straight line keeps both 1s on one side.",
    zh: "實心是類別 1，空心是類別 0。沒有一條直線可以把它們分開。",
    node: (
      <Frame label="XNOR cannot be cut by one straight line" height={168}>
        <line x1="70" y1="132" x2="250" y2="132" stroke={stroke} strokeWidth="1" />
        <line x1="70" y1="132" x2="70" y2="28" stroke={stroke} strokeWidth="1" />
        <circle cx="70" cy="132" r="8" fill="var(--color-accent)" />
        <circle cx="220" cy="132" r="8" fill="none" stroke={stroke} strokeWidth="2" />
        <circle cx="70" cy="40" r="8" fill="none" stroke={stroke} strokeWidth="2" />
        <circle cx="220" cy="40" r="8" fill="var(--color-accent)" />
        <text x="84" y="128" fontSize="12">1</text>
        <text x="204" y="128" fontSize="12">0</text>
        <text x="84" y="36" fontSize="12">0</text>
        <text x="204" y="36" fontSize="12">1</text>
        <text x="28" y="148" fontSize="12">(0,0)</text>
        <text x="200" y="148" fontSize="12">(1,0)</text>
        <line x1="48" y1="88" x2="248" y2="88" stroke="var(--color-stamp)" strokeDasharray="4 3" />
        <text x="168" y="82" fontSize="12" fill="var(--color-stamp)">no line works</text>
      </Frame>
    ),
  },
  softmax: {
    en: "Scores 0 and 2. The larger probability equals σ(2) ≈ 0.881. That number is not the fraud entropy.",
    zh: "分數 0 同 2。較大的概率等於 σ(2) ≈ 0.881。這個數不是詐騙那題的 entropy。",
    node: (
      <Frame label="Softmax of scores 0 and 2" height={160}>
        <text x="48" y="22" fontSize="12">score 0</text>
        <text x="168" y="22" fontSize="12">score 2</text>
        <rect x="56" y="118" width="36" height="8" fill="var(--color-line)" />
        <rect x="176" y="36" width="36" height="90" fill="var(--color-accent)" />
        <text x="44" y="148" fontSize="12">0.119</text>
        <text x="168" y="148" fontSize="12">0.881</text>
        <text x="230" y="88" fontSize="12">sum 1</text>
      </Frame>
    ),
  },
  costs: {
    en: "One-hot y is (1, 0). Prediction 0.8 on the right class gives −ln(0.8) ≈ 0.223. log₂ would be about 0.322.",
    zh: "one-hot 的 y 是 (1, 0)。正確類概率 0.8 時，−ln(0.8) ≈ 0.223。若用 log₂ 約是 0.322。",
    node: (
      <Frame label="Cross-entropy of probability 0.8" height={160}>
        <text x="36" y="24" fontSize="12">y</text>
        <rect x="36" y="36" width="28" height="70" fill="var(--color-ink)" />
        <rect x="72" y="96" width="28" height="10" fill="var(--color-line)" />
        <text x="36" y="122" fontSize="12">1</text>
        <text x="76" y="122" fontSize="12">0</text>
        <text x="150" y="24" fontSize="12">h</text>
        <rect x="150" y="50" width="28" height="56" fill="var(--color-accent)" />
        <rect x="186" y="92" width="28" height="14" fill="var(--color-stamp)" />
        <text x="146" y="122" fontSize="12">0.8</text>
        <text x="186" y="122" fontSize="12">0.2</text>
        <text x="36" y="148" fontSize="13">−ln(0.8) ≈ 0.223</text>
      </Frame>
    ),
  },
  chain: {
    en: "Three factors multiply: −0.5 × 0.25 × 2 = −0.25. With α = 0.1 the weight moves from 0 to 0.025.",
    zh: "三個因數相乘：−0.5 × 0.25 × 2 = −0.25。α = 0.1 時，權重由 0 變成 0.025。",
    node: (
      <Frame label="One backpropagation step" height={150}>
        <rect x="12" y="36" width="88" height="44" rx="6" fill="none" stroke={stroke} />
        <rect x="116" y="36" width="88" height="44" rx="6" fill="none" stroke="var(--color-accent)" />
        <rect x="220" y="36" width="88" height="44" rx="6" fill="none" stroke={stroke} />
        <text x="28" y="54" fontSize="12">a − y</text>
        <text x="36" y="70" fontSize="12">−0.5</text>
        <text x="136" y="54" fontSize="12">σ'(z)</text>
        <text x="140" y="70" fontSize="12">0.25</text>
        <text x="244" y="54" fontSize="12">x</text>
        <text x="248" y="70" fontSize="12">2</text>
        <text x="104" y="62" fontSize="14">×</text>
        <text x="208" y="62" fontSize="14">×</text>
        <text x="16" y="118" fontSize="13">product −0.25</text>
        <text x="160" y="118" fontSize="13">w := 0.025</text>
      </Frame>
    ),
  },
  pool: {
    en: "The 2×2 window 1, 3, 2, 0. Max pooling keeps 3. Average pooling keeps 1.5. No weights are learned.",
    zh: "2×2 窗口是 1、3、2、0。Max pooling 留下 3，average pooling 留下 1.5。這裡沒有要學的權重。",
    node: (
      <Frame label="Max and average pooling" height={150}>
        <rect x="28" y="28" width="36" height="36" fill="none" stroke={stroke} />
        <rect x="64" y="28" width="36" height="36" fill="var(--color-accent)" />
        <rect x="28" y="64" width="36" height="36" fill="none" stroke={stroke} />
        <rect x="64" y="64" width="36" height="36" fill="none" stroke={stroke} />
        <text x="40" y="51" fontSize="14">1</text>
        <text x="76" y="51" fontSize="14" fill="var(--color-accent-fg)">3</text>
        <text x="40" y="87" fontSize="14">2</text>
        <text x="76" y="87" fontSize="14">0</text>
        <path d="M112 64 L150 48" fill="none" stroke={stroke} />
        <path d="M112 64 L150 96" fill="none" stroke={stroke} />
        <text x="158" y="52" fontSize="14">max 3</text>
        <text x="158" y="104" fontSize="14">avg 1.5</text>
      </Frame>
    ),
  },
  ganfight: {
    en: "The discriminator wants the real score 0.9 up and the fake score 0.2 down. The generator wants 0.2 up. GPT and diffusion are not this picture.",
    zh: "Discriminator 想把真圖的 0.9 推高、假圖的 0.2 推低。Generator 想把 0.2 推高。GPT 同 diffusion 不是這張圖。",
    node: (
      <Frame label="GAN scores on one real and one fake sample" height={160}>
        <rect x="24" y="28" width="120" height="64" rx="8" fill="none" stroke={stroke} />
        <rect x="176" y="28" width="120" height="64" rx="8" fill="none" stroke="var(--color-stamp)" />
        <text x="60" y="52" fontSize="13">real</text>
        <text x="60" y="74" fontSize="16">0.9</text>
        <text x="210" y="52" fontSize="13">fake</text>
        <text x="210" y="74" fontSize="16">0.2</text>
        <text x="24" y="120" fontSize="12">D: 0.9 → 1, 0.2 → 0</text>
        <text x="24" y="142" fontSize="12">G: push 0.2 upward</text>
      </Frame>
    ),
  },
  graphkinds: {
    en: "Friendship has no arrow. A flight does. Same idea, two edge types.",
    zh: "朋友關係沒有箭頭。航班有。同一種想法，兩種邊。",
    node: (
      <Frame label="Undirected friendship and a directed flight" height={160}>
        <circle cx="36" cy="70" r="14" fill="var(--color-ink)" />
        <circle cx="96" cy="70" r="14" fill="var(--color-ink)" />
        <circle cx="66" cy="28" r="14" fill="var(--color-ink)" />
        <line x1="48" y1="62" x2="84" y2="62" stroke={stroke} strokeWidth="1.5" />
        <line x1="46" y1="60" x2="60" y2="40" stroke={stroke} strokeWidth="1.5" />
        <line x1="86" y1="60" x2="74" y2="40" stroke={stroke} strokeWidth="1.5" />
        <text x="30" y="74" fontSize="11" fill="var(--color-paper)">A</text>
        <text x="90" y="74" fontSize="11" fill="var(--color-paper)">B</text>
        <text x="60" y="32" fontSize="11" fill="var(--color-paper)">C</text>
        <text x="28" y="120" fontSize="12">undirected</text>
        <circle cx="190" cy="70" r="16" fill="var(--color-accent)" />
        <circle cx="276" cy="70" r="16" fill="var(--color-accent)" />
        <path d="M208 70 L254 70" stroke={stroke} strokeWidth="1.5" />
        <path d="M246 64 L258 70 L246 76" fill="none" stroke={stroke} strokeWidth="1.5" />
        <text x="174" y="108" fontSize="12">HKG</text>
        <text x="262" y="108" fontSize="12">TPE</text>
        <text x="174" y="132" fontSize="12">directed</text>
      </Frame>
    ),
  },
  adjlist: {
    en: "Ann–Bo–Cy. The matrix and the list store the same graph. Bo’s degree is 2.",
    zh: "Ann–Bo–Cy。矩陣同鄰接表記的是同一張圖。Bo 的度是 2。",
    node: (
      <Frame label="Adjacency matrix and adjacency list" height={160}>
        <circle cx="28" cy="36" r="12" fill="var(--color-ink)" />
        <circle cx="78" cy="36" r="12" fill="var(--color-accent)" />
        <circle cx="128" cy="36" r="12" fill="var(--color-ink)" />
        <line x1="40" y1="36" x2="66" y2="36" stroke={stroke} />
        <line x1="90" y1="36" x2="116" y2="36" stroke={stroke} />
        <text x="22" y="40" fontSize="11" fill="var(--color-paper)">A</text>
        <text x="72" y="40" fontSize="11" fill="var(--color-accent-fg)">B</text>
        <text x="122" y="40" fontSize="11" fill="var(--color-paper)">C</text>
        <text x="170" y="28" fontSize="12">A B C</text>
        <text x="156" y="48" fontSize="12">A 0 1 0</text>
        <text x="156" y="66" fontSize="12">B 1 0 1</text>
        <text x="156" y="84" fontSize="12">C 0 1 0</text>
        <text x="16" y="110" fontSize="12">list: A:[B]  B:[A,C]  C:[B]</text>
        <text x="16" y="136" fontSize="12">degree(B) = 2</text>
      </Frame>
    ),
  },
  bfs: {
    en: "BFS from A uses a queue. The first visit fixes the distance: B and C are 1, D is 2.",
    zh: "由 A 做 BFS，用隊列。第一次到達就定距離：B 同 C 是 1，D 是 2。",
    node: (
      <Frame label="BFS layers from A" height={170}>
        <circle cx="160" cy="28" r="14" fill="var(--color-accent)" />
        <circle cx="80" cy="84" r="14" fill="var(--color-ink)" />
        <circle cx="240" cy="84" r="14" fill="var(--color-ink)" />
        <circle cx="80" cy="140" r="14" fill="var(--color-stamp)" />
        <line x1="150" y1="40" x2="90" y2="72" stroke={stroke} />
        <line x1="170" y1="40" x2="230" y2="72" stroke={stroke} />
        <line x1="80" y1="98" x2="80" y2="126" stroke={stroke} />
        <text x="154" y="32" fontSize="12" fill="var(--color-accent-fg)">A</text>
        <text x="74" y="88" fontSize="12" fill="var(--color-paper)">B</text>
        <text x="234" y="88" fontSize="12" fill="var(--color-paper)">C</text>
        <text x="74" y="144" fontSize="12" fill="var(--color-paper)">D</text>
        <text x="148" y="18" fontSize="11">dist 0</text>
        <text x="48" y="78" fontSize="12">1</text>
        <text x="248" y="78" fontSize="12">1</text>
        <text x="96" y="124" fontSize="12">2</text>
      </Frame>
    ),
  },
  closeness: {
    en: "The slide gives the six distances. Add them: 1+1+2+2+1+2 = 9, so C(2) = 1/9. The edge list is not printed.",
    zh: "投影片給了這六個距離。加起來是 9，所以 C(2) = 1/9。邊的清單沒有印出來。",
    node: (
      <Frame label="Closeness distances from vertex 2" height={150}>
        <circle cx="160" cy="78" r="18" fill="var(--color-accent)" />
        <text x="154" y="83" fontSize="14" fill="var(--color-accent-fg)">2</text>
        <text x="20" y="36" fontSize="13">1</text>
        <text x="70" y="28" fontSize="13">1</text>
        <text x="150" y="28" fontSize="13">2</text>
        <text x="230" y="28" fontSize="13">2</text>
        <text x="270" y="70" fontSize="13">1</text>
        <text x="230" y="124" fontSize="13">2</text>
        <text x="70" y="140" fontSize="13">sum = 9</text>
        <text x="150" y="140" fontSize="13">C = 1/9</text>
      </Frame>
    ),
  },
  dijkstra: {
    en: "Non-negative weights. After A, B, C, D are extracted, the distances are 0, 1, 2, 3. The direct edge of 4 is not used.",
    zh: "邊權非負。抽出 A、B、C、D 之後，距離是 0、1、2、3。那條權重 4 的直接邊沒有被用。",
    node: (
      <Frame label="Dijkstra on four vertices" height={160}>
        <circle cx="40" cy="90" r="14" fill="var(--color-accent)" />
        <circle cx="130" cy="36" r="14" fill="var(--color-ink)" />
        <circle cx="210" cy="90" r="14" fill="var(--color-ink)" />
        <circle cx="280" cy="36" r="14" fill="var(--color-stamp)" />
        <path d="M54 82 L116 46" stroke={stroke} />
        <path d="M54 96 L196 96" stroke={stroke} />
        <path d="M144 46 L196 82" stroke={stroke} />
        <path d="M224 82 L266 48" stroke={stroke} />
        <text x="34" y="94" fontSize="12" fill="var(--color-accent-fg)">A</text>
        <text x="124" y="40" fontSize="12" fill="var(--color-paper)">B</text>
        <text x="204" y="94" fontSize="12" fill="var(--color-paper)">C</text>
        <text x="274" y="40" fontSize="12" fill="var(--color-paper)">D</text>
        <text x="78" y="58" fontSize="12">1</text>
        <text x="110" y="112" fontSize="12">4</text>
        <text x="164" y="58" fontSize="12">1</text>
        <text x="240" y="58" fontSize="12">1</text>
        <text x="16" y="140" fontSize="12">dist 0, 1, 2, 3</text>
      </Frame>
    ),
  },
  jaccard: {
    en: "Intersection {b, c} has size 2. Union {a, b, c, d} has size 4. Jaccard is 0.5.",
    zh: "交集 {b, c} 有 2 個。聯集 {a, b, c, d} 有 4 個。Jaccard 是 0.5。",
    node: (
      <Frame label="Jaccard of two neighbour sets" height={160}>
        <ellipse cx="120" cy="70" rx="78" ry="48" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
        <ellipse cx="200" cy="70" rx="78" ry="48" fill="none" stroke="var(--color-stamp)" strokeWidth="2" />
        <text x="70" y="74" fontSize="14">a</text>
        <text x="148" y="64" fontSize="14">b</text>
        <text x="148" y="86" fontSize="14">c</text>
        <text x="230" y="74" fontSize="14">d</text>
        <text x="70" y="140" fontSize="13">|∩| = 2, |∪| = 4, J = 0.5</text>
      </Frame>
    ),
  },
  components: {
    en: "Ann–Bo and Cy–Di are two components. With k = 4 neighbours and 3 edges among them, the coefficient is 3/6 = 0.5.",
    zh: "Ann–Bo 同 Cy–Di 是兩個分量。k = 4 個鄰居、鄰居之間 3 條邊，係數是 3/6 = 0.5。",
    node: (
      <Frame label="Two components and a local clustering coefficient" height={160}>
        <circle cx="28" cy="40" r="10" fill="var(--color-ink)" />
        <circle cx="78" cy="40" r="10" fill="var(--color-ink)" />
        <line x1="38" y1="40" x2="68" y2="40" stroke={stroke} />
        <text x="22" y="64" fontSize="11">Ann</text>
        <text x="70" y="64" fontSize="11">Bo</text>
        <circle cx="140" cy="40" r="10" fill="var(--color-stamp)" />
        <circle cx="190" cy="40" r="10" fill="var(--color-stamp)" />
        <line x1="150" y1="40" x2="180" y2="40" stroke={stroke} />
        <text x="136" y="64" fontSize="11">Cy</text>
        <text x="184" y="64" fontSize="11">Di</text>
        <circle cx="250" cy="108" r="8" fill="var(--color-accent)" />
        <circle cx="226" cy="78" r="6" fill="var(--color-ink)" />
        <circle cx="274" cy="78" r="6" fill="var(--color-ink)" />
        <circle cx="226" cy="136" r="6" fill="var(--color-ink)" />
        <circle cx="274" cy="136" r="6" fill="var(--color-ink)" />
        <line x1="226" y1="84" x2="274" y2="84" stroke={stroke} />
        <line x1="274" y1="84" x2="274" y2="130" stroke={stroke} />
        <line x1="226" y1="84" x2="226" y2="130" stroke={stroke} />
        <text x="214" y="154" fontSize="11">3/6 = 0.5</text>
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
        <span lang="en"><MathText text={fig.en} /></span>
        {mode === "parallel" ? (
          <span lang="zh-Hant" className="mt-1 block leading-[1.75]"><MathText text={fig.zh} /></span>
        ) : null}
      </figcaption>
    </figure>
  );
}
