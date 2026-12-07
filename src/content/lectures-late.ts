import type { Lecture } from "./types";

export const lateLectures: Lecture[] = [
  {
    id: "7",
    no: 7,
    en: "Graph Analytics",
    zh: "圖分析",
    blurb: "圖的表示、BFS/DFS、中心性、PageRank、Dijkstra、Jaccard，以及連通分量。",
    threads: ["圖", "相似度"],
    revisionNote: "Revision 的圖大綱有 Community and Clustering Concepts 這個標題。正文定義的是連通分量同聚類係數，沒有社群偵測算法。",
    sections: [
      {
        id: "model",
        title: "圖模型",
        exam: true,
        figures: ["graphkinds"],
        paragraphs: [
          "G = (V, E)。V 是頂點，E 是邊。有向邊是有序對，無向邊是無序對。除非題目另說，課程假設簡單圖：無自環、無平行邊。",
          "例子：路口/路段、人/朋友、電腦/連線。無向無權可以是朋友關係；有權可以是路長或頻寬。有向圖先分清入邊同出邊。",
          "應用場景課上提過：社交網、用戶–物品的二分圖（推薦）、網頁超連結、交易網、電信、航空（機場是點，航班是帶時間同票價的有向邊）、蛋白質交互。",
        ],
        tables: [
          {
            caption: "Example. Three people. Undirected friendship has no arrow. A flight does. 同一班人，兩種邊。",
            headers: ["Graph", "Vertices", "Edges"],
            rows: [
              ["Friendship", "Ann, Bo, Cy", "Ann–Bo, Bo–Cy, undirected"],
              ["Flights", "HKG, TPE, NRT", "HKG→TPE, fare 800, directed"],
            ],
          },
        ],
      },
      {
        id: "rep",
        title: "鄰居、路徑、表示",
        figures: ["adjlist"],
        bullets: [
          "無向圖的 degree 是鄰居數。有向圖分 in-degree 同 out-degree。",
          "Walk 可以重複頂點；path 通常不重複。",
          "完全圖：每對頂點都有邊。",
          "鄰接矩陣：有邊是 1，否則 0，稠密圖方便，稀疏圖浪費。",
          "鄰接表：每個點存鄰居列表，稀疏圖省空間。",
        ],
        tables: [
          {
            caption: "Example. Undirected edges Ann–Bo and Bo–Cy. Bo’s degree is 2. Path Ann–Bo–Cy does not repeat a vertex. 矩陣同列表記同一張圖。",
            headers: ["View", "Ann", "Bo", "Cy"],
            rows: [
              ["Matrix row", "0, 1, 0", "1, 0, 1", "0, 1, 0"],
              ["List", "[Bo]", "[Ann, Cy]", "[Bo]"],
            ],
          },
        ],
      },
      {
        id: "trav",
        title: "BFS 同 DFS",
        exam: true,
        figures: ["bfs"],
        bullets: [
          "BFS 用隊列（FIFO），一層一層向外。在無權圖上，第一次抵達的距離就是最短路。",
          "DFS 用堆疊或遞歸，先走到底再回溯。它不保證最短路。",
          "兩者都要用 visited，避免循環圖無限走。",
        ],
        tables: [
          {
            caption: "Undirected edges A–B, A–C, B–D. BFS from A. Worked order, not a slide figure. The first time a vertex is reached is its distance.",
            headers: ["Dequeue", "Queue after", "Distance just fixed"],
            rows: [
              ["start", "A", "dist(A) = 0"],
              ["A", "B, C", "dist(B) = dist(C) = 1"],
              ["B", "C, D", "dist(D) = 2"],
              ["C", "D", "D is already seen"],
            ],
          },
        ],
      },
      {
        id: "cent",
        title: "中心性同 PageRank",
        exam: true,
        figures: ["pagerank", "closeness"],
        paragraphs: [
          "Degree centrality 就是度（有向圖要講明 in 或 out）。Closeness：$C(v) = 1 / Σ_{u ≠ v} dist(v, u)$，dist 是最短路。課程例子：頂點 2 到 1,3,4,5,6,7 的距離是 1,1,2,2,1,2，所以 $C(2) = 1/9$。投影片給的是這六個距離，文字沒有邊的清單，不要自己畫一張圖再當係原圖。要交的是和：1+1+2+2+1+2 = 9。適用於連通無向圖，n > 1。",
          "PageRank 量全局重要性。頁可以因為很多頁指向它而高，也可以因為少數高分頁把分數集中傳給它而高。課堂例子：C 的入鏈少過 E，但 B 只指向 C，所以 C 分到 B 的大部分分數，C 可以高過 E。",
          "n 個點，初始 PR = 1/n。假設每點都有出邊。迭代：$PR'(v) = (1−d)/n + d Σ_{u → v} (PR(u) / outdeg(u))$。每一輪所有 PR 加總仍是 1；(1−d) 那一份平均分給每個點。",
          "下面用 d = 0.85 走一輪，方便對公式。三點：1→2，2→3，3→1 同 3→2。出度是 1、1、2。初始每個 1/3。(1−d)/n = 0.05。這不是投影片裡 C 同 E 那張圖。",
        ],
        tables: [
          {
            caption: "One PageRank iteration. Sum of the new scores is 1.",
            headers: ["Vertex", "Incoming terms", "PR'"],
            rows: [
              ["1", "only 3, and 3 splits its score in half", "0.05 + 0.85 × (1/3) / 2 ≈ 0.192"],
              ["2", "all of 1, plus half of 3", "0.05 + 0.85 × (1/3 + 1/6) = 0.475"],
              ["3", "all of 2", "0.05 + 0.85 × (1/3) ≈ 0.333"],
            ],
          },
        ],
      },
      {
        id: "short",
        title: "Dijkstra",
        exam: true,
        figures: ["dijkstra"],
        paragraphs: [
          "邊權要非負。",
        ],
        bullets: [
          "dist[s] = 0，其他是無限大，parent 是 NIL。用最小優先隊列。",
          "每次抽出 dist 最小的 u。這時 dist[u] 已經最終。",
          "對仍在隊列裡的出邊鄰居做鬆弛：若 dist[u] + w(u, v) 更小，就更新 dist 同 parent，並 decrease-key。",
          "若抽出的點已經是無限大，剩下的都不可達。",
        ],
        tables: [
          {
            caption: "Edges A→B 1, A→C 4, B→C 1, C→D 1. Start at A. Worked method, not a slide figure. After a vertex is extracted, its distance is final.",
            headers: ["Extract", "dist A", "dist B", "dist C", "dist D"],
            rows: [
              ["—", "0", "∞", "∞", "∞"],
              ["A", "0", "1", "4", "∞"],
              ["B", "0", "1", "2", "∞"],
              ["C", "0", "1", "2", "3"],
              ["D", "0", "1", "2", "3"],
            ],
          },
        ],
      },
      {
        id: "sim",
        title: "Jaccard 同 Personalized PageRank",
        figures: ["jaccard"],
        paragraphs: [
          "Personalized PageRank 把重啟概率集中在一小組起點，用來做推薦同鏈路預測。重啟回到這些起點，而不是均勻跳到任意點。",
        ],
        shown: [
          { name: "Jaccard", expr: "|N(v) ∩ N(u)| / |N(v) ∪ N(u)|", en: "Local: it only compares the neighbour sets of two vertices. PageRank looks at the whole graph.", zh: "只比較兩個點的鄰居集合，所以是局部的。PageRank 先看全圖。" },
        ],
        tables: [
          {
            caption: "N(u) = {a, b, c}, N(v) = {b, c, d}. Intersection has 2, union has 4.",
            headers: ["Piece", "Set", "Size"],
            rows: [
              ["intersection", "{b, c}", "2"],
              ["union", "{a, b, c, d}", "4"],
              ["Jaccard", "2/4", "0.5"],
            ],
          },
          {
            caption: "Example. Personalized PageRank. Damping mass 0.15 all restarts at Ann, not spread over every vertex. 重啟只回到起點。",
            headers: ["Restart", "Where 0.15 goes"],
            rows: [
              ["Ordinary PageRank", "0.15 / n to every vertex"],
              ["Personalized, source = Ann", "all 0.15 returns to Ann"],
            ],
          },
        ],
      },
      {
        id: "cc",
        title: "連通分量同聚類係數",
        figures: ["components"],
        bullets: [
          "無向圖的 connected component：分量內任意兩點有路徑，分量之間沒有。",
          "有向圖的 strongly connected component：沿有向邊互相可達。",
          "Weakly connected：忽略方向後的無向連通分量。",
          "局部聚類係數看一個點的鄰居之間實際有幾多邊，相對它們可以有的邊。k 個鄰居在無向圖最多 k(k−1)/2 條邊，係數就是實際邊數除以這個上限。全圖係數是各點的平均。",
          "大綱把這一節叫 Community and Clustering Concepts。社群偵測只在應用列表出現，這裡沒有算法。連通分量是可達性，聚類係數是一個局部密度分數，兩者都不是分群算法。",
        ],
        tables: [
          {
            caption: "Vertex v has 4 neighbours and those neighbours have 3 edges between them. Maximum is 4×3/2 = 6.",
            headers: ["Count", "Value"],
            rows: [
              ["k", "4"],
              ["edges among neighbours", "3"],
              ["C(v)", "3/6 = 0.5"],
            ],
          },
          {
            caption: "Example. Edges Ann–Bo and, separately, Cy–Di. Two undirected components. Directed: Ann→Bo→Cy→Ann, plus Di→Ann. {Ann, Bo, Cy} is one strong component. Di can reach them but they cannot reach Di, so Di is its own strong component. 有向要互相行到。",
            headers: ["Graph", "Components"],
            rows: [
              ["Undirected, two edges", "{Ann, Bo} and {Cy, Di}"],
              ["Directed cycle Ann→Bo→Cy→Ann, plus Di→Ann", "strong: {Ann, Bo, Cy}; Di alone"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "Closeness", expr: "C(v) = 1 / Σ_{u ≠ v} dist(v, u)" },
      { name: "Example", expr: "C(2) = 1 / (1+1+2+2+1+2) = 1/9" },
      { name: "PageRank", expr: "PR'(v) = (1−d)/n + d Σ_{u → v} (PR(u) / outdeg(u))" },
      { name: "Jaccard", expr: "|N(v) ∩ N(u)| / |N(v) ∪ N(u)|" },
      { name: "Clustering", expr: "C(v) = 2e / (k(k−1))" },
    ],
    pitfalls: [
      "無權最短路用 BFS，有非負權重用 Dijkstra。負權不要用 Dijkstra。",
      "Closeness 的分母是距離之和，不是平均之後再取倒數的另一種寫法；跟課堂例子 1/9。",
      "PageRank 公式假設每個點都有出邊。",
    ],
  },
  {
    id: "8",
    no: 8,
    en: "Big Data Storage",
    zh: "大數據儲存",
    blurb: "ACID 點解在大規模會讓路給 BASE，Amdahl 點解 4 核只得 2.5 倍，以及四類 NoSQL。",
    threads: ["儲存", "分散式"],
    revisionNote: "Revision 用 Amdahl 的理想/實際圖、CAP，以及一致性由緊到鬆的取捨。",
    sections: [
      {
        id: "kinds",
        title: "先分類數據，再揀儲存",
        paragraphs: [
          "結構化：有預先模型，例如關聯表。非結構化：文字、影像、聲音；JSON/XML 仍叫半結構。動態數據經常改（交易、辦公文檔）；靜態數據寫入後很少改（醫學影像、媒體檔案庫）。",
          "四格只是設計提示：交易系統多是動態+結構；倉儲偏靜態+結構；媒體製作偏動態+非結構；醫學影像檔案偏靜態+非結構。關聯庫擅長結構數據；NoSQL 同時應付會變的結構數據同非結構數據。",
        ],
        tables: [
          {
            caption: "Example. Put the dataset in a cell before you pick a store. 先歸格，再揀庫。",
            headers: ["Dataset", "Cell"],
            rows: [
              ["today’s bank transfers", "dynamic + structured"],
              ["last year’s invoices, never edited", "static + structured"],
              ["a film still being cut", "dynamic + unstructured"],
              ["an X-ray archive", "static + unstructured"],
            ],
          },
        ],
      },
      {
        id: "acid",
        title: "ACID",
        exam: true,
        bullets: [
          "交易是一組讀寫，要一起 commit 或一起 abort。",
          "Atomicity：全部做完，或者全部不做。",
          "Consistency：交易前後數據都滿足約束。轉帳例子：兩個戶口總和不變。",
          "Isolation：別人睇唔到你進行中的中間狀態。",
          "Durability：commit 之後靠日誌同備份留下，當機也不會消失。",
        ],
        tables: [
          {
            caption: "Example. Transfer 100. A starts at 500, B at 200, sum 700. 四個性質對住同一筆轉帳。",
            headers: ["Property", "What a correct transfer looks like"],
            rows: [
              ["Atomicity", "A=400 and B=300, or both unchanged. Never only one side."],
              ["Consistency", "the two balances still sum to 700"],
              ["Isolation", "nobody observes A=400 while B is still 200"],
              ["Durability", "after commit, a crash still shows 400 and 300"],
            ],
          },
        ],
      },
      {
        id: "scale",
        title: "橫向擴展、分片、複製、兩階段提交",
        paragraphs: [
          "橫向擴展是加機器並行做。分片把數據切開，複製用來增加讀容量同可用性。複製之後，多個副本要一致就變難。兩階段提交用協調者先問所有人能否提交，全部答應才真正提交；有人失敗或網絡切開，就會卡住或要放棄可用性。",
        ],
        pipeline: [
          { name: "Prepare", zhName: "詢問", en: "The coordinator asks every participant whether it can commit.", zh: "協調者問每一個參與者能否提交。" },
          { name: "Vote", zhName: "投票", en: "Each participant answers yes or no. A yes means it can finish; it must not forget that promise.", zh: "每個參與者答 yes 或 no。答 yes 就要能完成，不能反悔。" },
          { name: "Decide", zhName: "決定", en: "All yes: commit. Any no: abort. After a yes, a coordinator failure can block the participants. That wait is the availability cost. A lost participant is not an automatic abort.", zh: "全部 yes 才 commit。有人 no 就 abort。投了 yes 之後，協調者失效可以令參與者卡住。這個等待才是可用性的代價，不是失聯就自動 abort。" },
        ],
      },
      {
        id: "amdahl",
        title: "Amdahl",
        exam: true,
        figure: "amdahl",
        paragraphs: [
          "80% 可並行、4 部處理器。s = 0.2。",
          "這是理想、固定工作量。真實還有通訊開銷同負載不均，加速比更低。",
        ],
        tables: [
          {
            caption: "speedup = 1 / (s + (1−s)/p)",
            headers: ["s", "p", "(1−s)/p", "denominator", "speedup"],
            rows: [
            ["0.2", "4", "0.2", "0.4", "2.5"],
            ["0.2", "∞", "0", "0.2", "5 = 1/s"],
          ],
          },
        ],
      },
      {
        id: "cap",
        title: "CAP",
        exam: true,
        figure: "cap",
        paragraphs: [
          "共享數據的分散式資料庫，C、A、P 最多同時要兩個。C：大家同時見到同一份數據。A：每個請求都有回應。P：網絡被切開仍然繼續運作。",
          "投影片寫 Google、Amazon 設計大規模資料庫時把 24/7 可用性放很前。Dynamo 是這一邊的例子。不是每一個 Google 系統都放棄一致。機器上千之後分割幾乎一定會發生，所以這些設計放棄嚴格一致。",
        ],
        cards: [
          { name: "A + P", zhName: "可用且容忍分割", en: "Give up the current consistent value.", zh: "放棄當下的一致。" },
          { name: "C + P", zhName: "一致且容忍分割", en: "One side has to look unavailable.", zh: "其中一邊看起來不可用。" },
          { name: "C + A", zhName: "一致且可用", en: "Only while the network stays whole. That gives up P.", zh: "只在沒有分割時成立，等於放棄 P。" },
        ],
        tables: [
          {
            caption: "Example. Two shops share one stock count of 1. The link between them breaks. 條線斷咗之後你只能揀一邊。",
            headers: ["Choice", "What the customer sees"],
            rows: [
              ["A + P", "both shops sell the last item; you fix the conflict later"],
              ["C + P", "one shop refuses to sell until the link returns"],
              ["C + A", "only possible if the link never breaks"],
            ],
          },
        ],
      },
      {
        id: "base",
        title: "BASE 同四類 NoSQL",
        exam: true,
        bullets: [
          "Basically Available：大部分時間看起來可用。",
          "Soft state：副本不必時刻寫入一致。",
          "Eventual consistency：之後某個時刻會一致。",
          "Key-value：DynamoDB、Voldemort、Scalaris。",
          "Document：MongoDB、CouchDB。",
          "Column / wide-column：Bigtable、Cassandra、HBase。",
          "Graph：Neo4j、InfoGrid。",
        ],
        tables: [
          {
            caption: "Example. Write balance 100 on replica 1. Read replica 2 at once and it still says 80. A minute later both say 100. 暫時唔同，之後先一致。",
            headers: ["When", "Replica 1", "Replica 2"],
            rows: [
              ["before", "80", "80"],
              ["just after the write", "100", "80"],
              ["later", "100", "100"],
            ],
          },
        ],
      },
      {
        id: "papers",
        title: "投影片點名的三篇",
        paragraphs: [
          "考試通常問取捨，不會叫你背頁碼。若要寫參考文獻，用下面的 IEEE 格式即可。",
        ],
        bullets: [
          'F. Chang et al., "Bigtable: A distributed storage system for structured data," in Proc. 7th USENIX Symp. Operating Systems Design and Implementation, 2006, pp. 205–218.',
          'G. DeCandia et al., "Dynamo: Amazon\'s highly available key-value store," in Proc. 21st ACM Symp. Operating Systems Principles, 2007, pp. 205–220.',
          'S. Gilbert and N. Lynch, "Brewer\'s conjecture and the feasibility of consistent, available, partition-tolerant web services," ACM SIGACT News, vol. 33, no. 2, pp. 51–59, 2002.',
        ],
        tables: [
          {
            caption: "Example of what each paper is for, not a page to memorise. 三篇各自答一個設計問題。",
            headers: ["Paper", "The idea you are allowed to use it for"],
            rows: [
              ["Bigtable, 2006", "a wide-column store for structured data at Google scale"],
              ["Dynamo, 2007", "a key-value store that prefers availability"],
              ["Gilbert and Lynch, 2002", "CAP as a proved limit, not only a slogan"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "Amdahl", expr: "speedup = 1 / (s + (1−s)/p)" },
      { name: "Lecture example", expr: "s=0.2, p=4 → 2.5" },
      { name: "CAP", expr: "pick two: CA, CP, or AP" },
    ],
    pitfalls: [
      "s 是不能並行的比例，不是已經並行的比例。80% 可並行代表 s=0.2。",
      "CAP 的 C 是副本之間的一致，不是 ACID 裡那個約束一致。兩個 C 不要混。",
      "Eventual consistency 不是永遠不一致，是允許延遲。",
    ],
  },
  {
    id: "9",
    no: 9,
    en: "More Data Analytics",
    zh: "回歸同時間序列",
    blurb: "一元線性回歸的梯度、預測誤差，以及 naïve、移動平均、指數平滑、季節指數。",
    threads: ["優化", "預測"],
    revisionNote: "Revision 把回歸、梯度、時間序列預測、平穩模型、趨勢同季節放在同一頁大綱。",
    sections: [
      {
        id: "lin",
        title: "一元線性回歸",
        exam: true,
        paragraphs: [
          "監督、輸出是實數。例子：用 GPA x 估第一份人工 y。m 是訓練樣本數，n 是輸入個數；一元就是 n = 1。模型 $h(x) = θ_0 + θ_1 x$。",
          "最好的直線令每點的估計貼近 y。Cost：$J = (1/(2m)) Σ_{i=1}^{m} (h(x_i) − y_i)^2$。平方令誤差非負；前面的 1/2 是為了求導時同後面的 2 抵消。這一課多除了 m。Lec 6 的 MSE 是 (1/2) 乘總和，沒有 1/m。只有 m = 1 時，兩課的一步更新先同形。",
        ],
        tables: [
          {
            caption: "Example. Two points (1, 2) and (2, 4). m = 2. The line h = 2x fits both, so J = 0. The line h = x does not. 貼住數據的線，J 先細。",
            headers: ["Model", "Errors", "J"],
            rows: [
              ["h = 2x", "0 and 0", "0"],
              ["h = x", "2−1 = 1, 4−2 = 2", "(1² + 2²) / (2×2) = 1.25"],
            ],
          },
        ],
      },
      {
        id: "gd",
        title: "梯度下降",
        exam: true,
        paragraphs: [
          "梯度是兩個偏導數組成的向量。更新時兩個參數要用同一輪的舊值同時改，不能先改 θ0 再拿新 θ0 去算 θ1。",
          "α 是學習率，決定步長。停的條件：J 的下降小於一個小門檻（例子 0.001），或者迭代次數到達上限。",
        ],
        code: {
          title: "Update both at once",
          text: "h = θ_0 + θ_1 x\nθ_0 := θ_0 − α (1/m) Σ_{i=1}^{m} (h(x_i) − y_i)\nθ_1 := θ_1 − α (1/m) Σ_{i=1}^{m} (h(x_i) − y_i) x_i",
        },
        tables: [
          {
            caption: "One step, one point. x = 2, y = 4, θ0 = 0, θ1 = 0, α = 0.1, m = 1. Same arithmetic as the neural-net step: h − y = −4.",
            headers: ["Parameter", "Update", "Result"],
            rows: [
              ["θ0", "0 − 0.1 × (−4)", "0.4"],
              ["θ1", "0 − 0.1 × (−4) × 2", "0.8"],
            ],
          },
        ],
      },
      {
        id: "multi",
        title: "多元",
        paragraphs: [
          "多過一個輸入時 $h = θ_0 + θ_1 x_1 + … + θ_n x_n$。每個 $θ_j$ 的梯度多乘對應的 $x_j$；$θ_0$ 的 $x_0$ 當成 1。流程仍是同一條梯度下降。",
        ],
        tables: [
          {
            caption: "Example. θ0 = 1, θ1 = 2, θ2 = 0.5, and one row x1 = 3, x2 = 4. 偏置當 x0 = 1。",
            headers: ["Term", "Product"],
            rows: [
              ["θ0", "1"],
              ["θ1 x1", "2 × 3 = 6"],
              ["θ2 x2", "0.5 × 4 = 2"],
              ["h", "9"],
            ],
          },
        ],
      },
      {
        id: "ts",
        title: "時間序列預測流程同誤差",
        exam: true,
        paragraphs: [
          "序列可以拆成趨勢、季節、以及剩餘的波動。預測先看圖，再選模型，再用誤差檢討。",
          "Bias（mean error）= $(Σ_{t=1}^{n} (Y_t − F_t)) / n$。正負會抵消，所以偏差小不代表準。MAD 或 MAE = $(Σ_{t=1}^{n} |Y_t − F_t|) / n$，先取絕對值。",
          "三個誤差 +3、−1、−2：和是 0，所以 bias 是 0；絕對值之和是 6，MAD 是 2。偏差為 0 不代表每次都準。",
        ],
      },
      {
        id: "stat",
        title: "平穩模型：naïve、MA、SES",
        exam: true,
        bullets: [
          "Naïve：Ft = Y_{t−1}。上一期的實際值就是今期預測。",
          "k 期移動平均：用最近 k 個實際值的平均預測下一期。課堂貨倉例子，三期：(10+12+16)/3 = 12.67，下一窗 (12+16+13)/3 = 13.67。窗愈長愈穩、愈慢反應。",
          "加權移動平均：近期通常權重更大，權重由你指定。",
          "簡單指數平滑：Ft = α Y_t + (1−α) F_{t−1}。Ft 是見到 Y_t 之後更新的 level，用來預測 t+1，不是「今期已經發生的預測」再套一次。α 愈大愈跟新數據，愈小愈平滑。適合相對穩定、沒有明顯趨勢的序列。",
        ],
        tables: [
          {
            caption: "One SES step. Latest observation Y = 10, previous forecast F = 8, α = 0.2.",
            headers: ["Term", "Value"],
            rows: [
              ["α Y", "0.2 × 10 = 2"],
              ["(1−α) F", "0.8 × 8 = 6.4"],
              ["new forecast", "8.4"],
            ],
          },
        ],
      },
      {
        id: "season",
        title: "季節指數",
        exam: true,
        bullets: [
          "每個週期（例如一年）先算該週期的平均。",
          "該季的值除以所屬週期的平均，得到比率。",
          "把不同週期裡同一季的比率再平均，就是該季的 seasonal index。",
          "除以指數可以 deseasonalize，預測完再乘回指數。",
        ],
        tables: [
          {
            caption: "Two years, four quarters. Year means are 5 and 6. Average the exact ratios, then round. Q2 is 49/60 and Q3 is 71/60. The four indexes sum to 4. Worked method, not a slide table.",
            headers: ["Quarter", "Year 1", "Ratio", "Year 2", "Ratio", "Index"],
            rows: [
              ["Q1", "2", "2/5 = 0.40", "3", "3/6 = 0.50", "0.45"],
              ["Q2", "4", "4/5", "5", "5/6", "49/60 ≈ 0.817"],
              ["Q3", "6", "6/5", "7", "7/6", "71/60 ≈ 1.183"],
              ["Q4", "8", "8/5 = 1.60", "9", "9/6 = 1.50", "1.55"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "Line", expr: "h = θ_0 + θ_1 x" },
      { name: "J", expr: "J = (1/(2m)) Σ_{i=1}^{m} (h(x_i) − y_i)^2" },
      { name: "θ0", expr: "θ_0 := θ_0 − α (1/m) Σ_{i=1}^{m} (h(x_i) − y_i)" },
      { name: "θ1", expr: "θ_1 := θ_1 − α (1/m) Σ_{i=1}^{m} (h(x_i) − y_i) x_i" },
      { name: "Naïve", expr: "F_t = Y_{t−1}" },
      { name: "Bias", expr: "(Σ_{t=1}^{n} (Y_t − F_t)) / n" },
      { name: "MAD", expr: "(Σ_{t=1}^{n} |Y_t − F_t|) / n" },
      { name: "SES", expr: "F_t = α Y_t + (1 − α) F_{t−1}" },
    ],
    pitfalls: [
      "J 有 1/2，梯度裡的 1/m 沒有 1/2，因為導數把 2 消掉。",
      "θ0 同 θ1 必須用舊值同時更新。",
      "Bias 會正負抵消；準確度看 MAD。",
    ],
  },
  {
    id: "10",
    no: 10,
    en: "Visualization",
    zh: "視覺化同降維",
    blurb: "分佈、箱線圖、偏度、散點，以及 PCA 的五步同那組 2×5 數字。",
    threads: ["視覺", "降維"],
    revisionNote: "Revision 對降維的定義同用途寫得很明確：視覺化、省成本、避免稀疏、減噪、做其他分析的中間步。",
    sections: [
      {
        id: "normal",
        title: "正態分佈當基準",
        figure: "normal",
        paragraphs: [
          "μ 是平均，σ 是標準差。約 68% 的值在 μ±σ，約 95% 在 μ±2σ，約 99.7% 在 μ±3σ。區間概率是密度曲線下面的面積。",
        ],
        tables: [
          {
            caption: "Example. Heights with μ = 170 cm and σ = 5 cm. 區間係曲線下面的面積。",
            headers: ["Band", "From", "To", "About this share"],
            rows: [
              ["μ ± σ", "165", "175", "68%"],
              ["μ ± 2σ", "160", "180", "95%"],
              ["μ ± 3σ", "155", "185", "99.7%"],
            ],
          },
        ],
      },
      {
        id: "plots",
        title: "五種基本圖",
        exam: true,
        bullets: [
          "箱線圖：五數概括。最小值、Q1（25%）、中位數 Q2、Q3（75%）、最大值，並標出離群。投影片的 min/max 是剔除離群之後的端點。這一頁沒有給 fence 公式。",
          "直方圖：把值切成相鄰的 bin，高度是落入的次數。可看出單峰、對稱、左偏或右偏。",
          "分位數圖：每個 xi 配一個 fi，大約 100·fi% 的數據 ≤ xi。",
          "Q-Q 圖：一組分位數對另一組分位數。",
          "散點圖：一對數當平面上一點。往右上是正相關，往右下是負相關。",
        ],
        tables: [
          {
            caption: "Example. Five numbers: 2, 4, 7, 9, 11. For n = 5, Q1 and Q3 are the medians of the halves that include the median, so Q1 = 4 and Q3 = 9. No point sits past a 1.5 IQR fence, so the slide’s min and max are the raw ends. 這組沒有離群，所以 max 就是 11，不是先剔除再寫 20。",
            headers: ["Summary", "Value"],
            rows: [
              ["min, Q1, Q2, Q3, max", "2, 4, 7, 9, 11"],
              ["histogram bins of width 5", "two in 0–5, two in 5–10, one in 10–15"],
              ["scatter (2, 1) and (9, 8)", "up to the right, positive association"],
            ],
          },
        ],
      },
      {
        id: "skew",
        title: "偏度同 Bowley",
        exam: true,
        paragraphs: [
          "正偏：尾巴在右（大值那側）。負偏：尾巴在左。箱線圖的盒子同鬚可以一眼看出。",
        ],
        shown: [
          { name: "Bowley", expr: "(Q_3 + Q_1 − 2 Q_2) / (Q_3 − Q_1)", en: "The numerator is (Q3 − Q2) − (Q2 − Q1). A longer upper half is positive.", zh: "分子就是上半段減下半段。上半段較長就是正偏。" },
        ],
        tables: [
          {
            caption: "Q1 = 10, Q2 = 12, Q3 = 20. Upper half is 8, lower half is 2, so the skew is positive.",
            headers: ["Piece", "Value"],
            rows: [
              ["Q3 − Q2", "8"],
              ["Q2 − Q1", "2"],
              ["numerator Q3 + Q1 − 2 Q2", "6"],
              ["denominator Q3 − Q1", "10"],
              ["Bowley", "0.6"],
            ],
          },
        ],
      },
      {
        id: "moreviz",
        title: "高維同複雜關係",
        bullets: [
          "散點圖矩陣：每對變數一張小散點。",
          "平行座標：每個維度一條豎軸，一個點連成一條折線。",
          "層次方法例如 dimensional stacking、InfoCube。",
          "文字可用 tag cloud；流動關係可用圓形遷移圖。這些要識認，不必背繪圖步驟。",
        ],
        tables: [
          {
            caption: "Example. Three students, math and English. Parallel coordinates: one axis each subject, one polyline each student. 高分數學、低分英文會係一條交叉線。",
            headers: ["Student", "Math", "English", "What the line does"],
            rows: [
              ["A", "90", "40", "high then low"],
              ["B", "50", "50", "flat"],
              ["C", "30", "95", "low then high, crosses A"],
            ],
          },
        ],
      },
      {
        id: "why",
        title: "點解降維",
        exam: true,
        paragraphs: [
          "把高維數據變到低維，同時留下有用的結構。用途：畫得出來、省計算同儲存、避開高維稀疏、減噪、做下一步分析之前的中間步。",
        ],
        tables: [
          {
            caption: "Example. 50 patients and 1,000 lab tests. Most columns are noise or empty. Cut to 10 components before a classifier. 人少、欄多，先降維。",
            headers: ["Why cut", "In this table"],
            rows: [
              ["Draw it", "1,000 axes cannot be a scatter plot"],
              ["Cost", "a distance uses all 1,000 columns"],
              ["Sparsity", "two patients rarely share the same unusual tests"],
              ["Noise", "a shaky assay should not dominate the distance"],
            ],
          },
        ],
      },
      {
        id: "pca",
        title: "PCA 五步（課堂數字）",
        exam: true,
        paragraphs: [
          "PCA 是無監督的線性降維：用線性投影，用盡量少的維度解釋變異。",
          "例子五點的 (X1, X2)：(55,160)、(59,165)、(68,170)、(70,175)、(71,178)。",
          "數據更大時，課上亦提到用 SVD 做 PCA。PLS 是另一種線性方法，會用到標籤，不要同無監督的 PCA 混成同一個算法。",
        ],
        pipeline: [
          { name: "Center", zhName: "中心化", en: "Subtract each dimension’s mean. Centred points are about (−9.6, −9.6), (−5.6, −4.6), (3.4, 0.4), (5.4, 5.4), (6.4, 8.4).", zh: "每維減自己的平均。中心化後大約是 (−9.6,−9.6)、(−5.6,−4.6)、(3.4,0.4)、(5.4,5.4)、(6.4,8.4)。平均不影響變異。" },
          { name: "Covariance", zhName: "共變異", en: "The lecture matrix is S = [[51.3, 50.55], [50.55, 53.3]].", zh: "課堂結果 S = [[51.3, 50.55], [50.55, 53.3]]。" },
          { name: "Eigen", zhName: "特徵值", en: "Order by size. The large one is about 102.86 with unit vector about (0.700, 0.714). The small one is about 1.74 with unit vector about (−0.714, 0.700). They are orthogonal. Do not label the small one as the first.", zh: "由大到細排。大的約 102.86，單位向量約 (0.700, 0.714)。小的約 1.74，單位向量約 (−0.714, 0.700)。兩者垂直。不要把小的記成第一個。" },
          { name: "Keep", zhName: "保留", en: "Project onto the large eigenvector, about (0.700, 0.714). S is the sample covariance, divided by n−1 = 4. Dividing by n gives different eigenvalues.", zh: "投影到大約 (0.700, 0.714) 這個大特徵向量。S 是樣本共變異，除以 n−1 = 4。除以 n 會得到另一組特徵值。" },
          { name: "Project", zhName: "投影", en: "Onto that eigenvector the points are about −13.57, −7.20, 2.67, 7.64, 10.48.", zh: "第一點約 −13.57，其餘約 −7.20、2.67、7.64、10.48。" },
        ],
      },
    ],
    formulas: [
      { name: "68-95-99.7", expr: "μ±σ, μ±2σ, μ±3σ" },
      { name: "Bowley", expr: "(Q_3 + Q_1 − 2 Q_2) / (Q_3 − Q_1)" },
      { name: "PCA", expr: "center → covariance → eigenvalues, largest first → project" },
    ],
    pitfalls: [
      "正偏的尾巴在大值，也就是右邊，不是高峰在右邊。",
      "PCA 先減平均，再投影；投影用的是最大特徵值的向量。",
      "箱線圖的 min/max 可以不是原始數據的絕對最小最大，因為離群點被單獨標出。",
    ],
  },
  {
    id: "11",
    no: 11,
    en: "Cloud Computing",
    zh: "雲端計算",
    blurb: "彈性、虛擬化、四種部署、IaaS/PaaS/SaaS，以及 IDaaS 同安全。",
    threads: ["分散式", "雲"],
    revisionNote: "Revision 最後一頁就是雲端大綱：應用、優缺、技術、基礎設施、部署、服務模型、安全。",
    sections: [
      {
        id: "idea",
        title: "雲在解決什麼",
        exam: true,
        paragraphs: [
          "雲是遠端的資源。雲端計算指在線配置、操作同存取應用，同時提供在線的儲存、基礎設施同軟件。",
          "舊做法：機器按日常流量買，大促就崩潰；或者按峰值買，平日大部分時間閒置。雲的做法：峰值臨時加機器，峰值結束就收掉。這就是彈性。下面的例子大約用了峰值方案 10% 的 server-hours，不是 1%。",
        ],
        tables: [
          {
            caption: "Example. A shop needs 2 servers on a normal day and 20 for a 3-hour sale. Owning 20 all month wastes them. 峰值先加，完咗就收。",
            headers: ["Plan", "Server-hours in a 30-day month"],
            rows: [
              ["Buy the peak", "20 × 24 × 30 = 14400"],
              ["Cloud", "2 × 24 × 30 + 18 × 3 = 1494"],
            ],
          },
        ],
      },
      {
        id: "hard",
        title: "挑戰",
        exam: true,
        bullets: [
          "安全同私隱是最大挑戰。對策包括加密、安全硬件同安全軟件，不是「上雲就自動安全」。",
          "可移植性：理想是可以換供應商，但各家平台語言不同，vendor lock-in 仍然存在。",
          "互操作性：一個平台要呼叫另一個平台的服務，通常靠很複雜的 web service。",
          "數據密集應用要高頻寬，成本高。",
          "可靠性同可用性：業務依賴第三方，雲本身必須穩。",
        ],
        tables: [
          {
            caption: "Example. One app, five ways it hurts. 挑戰係具體嘅，唔係一句「上雲有風險」。",
            headers: ["Challenge", "This app"],
            rows: [
              ["Security", "customer photos sit on someone else’s disks"],
              ["Lock-in", "the queue API exists only on this vendor"],
              ["Interoperability", "calling the other vendor needs a custom web service"],
              ["Bandwidth", "training on 10 TB of images is the expensive part"],
              ["Reliability", "if the vendor is down, the shop is down"],
            ],
          },
        ],
      },
      {
        id: "virt",
        title: "虛擬化、hypervisor、按量計費",
        exam: true,
        paragraphs: [
          "虛擬化把一份實體資源分給多個租戶，邏輯上隔離，各自好像擁有自己的實例。實體機是 host，虛擬機是 guest。Hypervisor 是管理虛擬機的低層程式。",
          "Type 1 直接裝在裸機，沒有宿主作業系統。投影片例子：Oracle VM、Sun xVM Server、VirtualLogic VLX。Type 2 跑在作業系統之上，模擬機器平常接觸的裝置。投影片把 VMware Workstation、Virtual PC、Virtual Server，以及 Containers、Hyper-V 放在這一頁；考試跟投影片的分類，不要改用外面的習慣分類。",
          "Utility computing 是 pay-per-use：按時間、用量或頻寬計價，用多少算多少。",
        ],
        tables: [
          {
            caption: "Example. One physical host runs two guests. They do not see each other’s disks. Bill 3 hours at 2 dollars. 隔離同計價。",
            headers: ["Piece", "In this example"],
            rows: [
              ["Host", "the physical machine"],
              ["Type 1 hypervisor", "installed on the bare metal, no host OS"],
              ["Guest A / Guest B", "web server and database, isolated"],
              ["Bill", "3 hours × $2 = $6"],
            ],
          },
        ],
      },
      {
        id: "deploy",
        title: "四種部署",
        exam: true,
        table: {
          headers: ["Model", "Who can use it", "Trade-off on the slide"],
          rows: [
            ["Public", "the public", "cheap, reliable, elastic, location-free, pay per use, easy to scale; weaker security and harder to customise"],
            ["Private", "one organisation", "run it yourself or give it to a third party; stays inside the organisation"],
            ["Hybrid", "public plus private", "ordinary work on the public cloud, critical work on the private one; you pay in network, compliance, and complexity"],
            ["Community", "a group of similar organisations", "shared infrastructure, managed internally or by a third party"],
          ],
        },
        tables: [
          {
            caption: "Example. A hospital, not a slide definition. 邊類數據放邊種雲。",
            headers: ["Workload", "Deployment"],
            rows: [
              ["patient records", "private"],
              ["the public website", "public"],
              ["records stay private, the site is public", "hybrid"],
              ["three clinics share one imaging archive", "community"],
            ],
          },
        ],
      },
      {
        id: "service",
        title: "服務模型",
        exam: true,
        bullets: [
          "IaaS：機、虛擬機、虛擬儲存、VLAN、負載均衡、IP。靠伺服器虛擬化交出來，用戶好像擁有這些資源，自己管系統同應用。",
          "PaaS：提供運行環境同開發部署工具，甚至 point-and-click 讓非開發者做網頁應用。用戶主要管自己的應用。",
          "SaaS：軟件裝在宿主服務上，經網絡使用。例子：帳單、CRM、help desk、HR。",
          "IDaaS：身份服務。SSO 讓員工一組憑證進多個內部系統；人離職時只要在認證伺服器停用帳戶。OpenID 則是用一個外部帳戶登入多個網站。",
          "NaaS：直接、安全地用網絡基礎設施，例如自訂路由、虛擬網絡、頻寬，供應商負責維護。",
          "AIaaS / MLaaS / MaaS：投影片把它們寫成 SaaS 的專門形式。AIaaS 偏呼叫 AI 功能；MLaaS 偏訓練同部署模型。",
        ],
        tables: [
          {
            caption: "Who operates what. The exam contrast is the boundary, not a product name.",
            headers: ["Model", "You manage", "The provider manages"],
            rows: [
              ["IaaS", "OS and applications", "machines, VMs, storage, network"],
              ["PaaS", "your application", "the runtime and deploy tools"],
              ["SaaS", "using the software", "the software and everything under it"],
            ],
          },
        ],
      },
      {
        id: "sec",
        title: "安全",
        paragraphs: [
          "重點是隔離存取：加密、控制誰能碰到哪一份數據、不要假設同一部實體機上的其他租戶可以信任。公有雲的低安全、混合雲的合規，都要連回這一節。",
        ],
        tables: [
          {
            caption: "Example. Guest A and Guest B share one host. A’s disk is encrypted, and B has no route to it. 同機唔等於可以互相讀。",
            headers: ["Control", "Effect"],
            rows: [
              ["Encryption", "B cannot read A’s bytes"],
              ["Separate virtual network", "B cannot open A’s private port"],
              ["Do not trust the neighbour", "compromise of B is not a reason to trust B"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "Deployment", expr: "Public / Private / Hybrid / Community" },
      { name: "Services", expr: "IaaS → PaaS → SaaS, plus IDaaS and NaaS" },
      { name: "Billing", expr: "pay per use: time, volume, or bandwidth" },
    ],
    pitfalls: [
      "Hybrid 不是「又安全又便宜」的無代價選項，投影片寫了網絡、合規同複雜度。",
      "Type 1 / Type 2 以宿主在不在作業系統上做區分。投影片把 Hyper-V 同 containers 放在 Type 2。課程以外 Hyper-V 通常是 Type 1，container 亦不是 hypervisor。考試跟投影片。",
      "SaaS 你不用管運行環境；IaaS 你要管。",
    ],
  },
];
