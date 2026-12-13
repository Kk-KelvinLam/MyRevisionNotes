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
          "圖用點和線描述關係。人是點，朋友是線。路口是點，路是線。G = (V, E)。V 是頂點，E 是邊。有向邊是有序對，無向邊是無序對。除非題目另說，課程假設簡單圖：無自環、無平行邊。",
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
        paragraphs: [
          "鄰居是有線直接相連的點。度是鄰居的數目。路徑通常不重複經過同一個點。圖可以寫成矩陣，也可以寫成每個點的鄰居清單。點少、線多時用矩陣。點多、線少時用清單，否則矩陣大部分是 0。",
          "投影片的無向例子：點 2 的鄰居是 {1, 3, 4}，所以度是 3。同一點若改成有向，入鄰居只有 {1}，入度是 1；出鄰居是 {3, 4}，出度是 2。Walk 可以重複點：1–2–4–2–3 長度是 4。Path 不重複：1–2–3 長度是 2，而且這是 1 到 3 的一條最短路。有向的 1→2→4 長度 2，是 1 到 4 的最短路；4 走不回 1。",
          "帶權的四點圖，矩陣對角是 0，沒有邊也寫 0。印出來的權重是 1–2 為 1.2，1–3 為 4.3，2–3 為 0.8，3–4 為 2.6。鄰接表就是把同一組數改寫成「每個點後面跟誰、權重幾多」。1 的清單是 2 (1.2)、3 (4.3)。4 的清單只有 3 (2.6)。",
        ],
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
        paragraphs: [
          "遍歷是有系統地走遍圖上的點，而且每個點只處理一次。BFS 像水波，一層一層向外，所以在沒有權重的圖上，第一次走到某個點就是最短路。DFS 是先走到底再回頭，不保證最短。",
          "投影片從點 1 做 BFS。按距離分層：距離 0 是 1；距離 1 是 2 和 7；距離 2 是 3 和 6；距離 3 是 4 和 5。按出隊次序，投影片印出的隊列是 2, 7；然後 7, 3, 6；然後 3, 6；然後 6, 4；最後 4, 5。DFS 從 1 的其中一個次序是 1, 2, 3, 4, 6, 5, 7。投影片寫明同一張圖可以走出不同的 DFS 樹，所以這串不是唯一答案。下面 A、B、C、D 是另一張小圖。",
        ],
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
          "中心性是問「哪個點比較重要」。度中心性只數有幾多條線。Closeness 看去其他所有點的最短路加起來短不短。PageRank 再看連過來的那些點本身重不重要。Degree centrality 就是度（有向圖要講明 in 或 out）。Closeness：$C(v) = 1 / Σ_{u ≠ v} dist(v, u)$，dist 是最短路。課程例子：頂點 2 到 1,3,4,5,6,7 的距離是 1,1,2,2,1,2，所以 $C(2) = 1/9$。投影片給的是這六個距離，文字沒有邊的清單，不要自己畫一張圖再當係原圖。要交的是和：1+1+2+2+1+2 = 9。適用於連通無向圖，n > 1。",
          "PageRank 量全局重要性。頁可以因為很多頁指向它而高，也可以因為少數高分頁把分數集中傳給它而高。課堂例子：C 的入鏈少過 E，但 B 只指向 C，所以 C 分到 B 的大部分分數，C 可以高過 E。",
          "n 個點，初始 PR = 1/n。假設每點都有出邊。迭代：$PR'(v) = (1−d)/n + d Σ_{u → v} (PR(u) / outdeg(u))$。每一輪所有 PR 加總仍是 1；(1−d) 那一份平均分給每個點。",
          "下面用 d = 0.85 走一輪，方便對公式。三點：1→2，2→3，3→1 同 3→2。出度是 1、1、2。初始每個 1/3。(1−d)/n = 0.05。這不是投影片裡 C 同 E 那張圖，也不是下面 n = 4 那題。",
          "投影片的迭代是 4 個點、d = 0.8。每人一開始是 1/4。(1−d)/n = 0.2/4 = 0.05。公式裡的分數告訴你誰連過來、對方出度是幾。v1 只收到一個出度為 3 的點，那就是 v3。v2 收到 v1（出度 2）和 v3（出度 3）。v3 收到 v1（出度 2）和 v4（出度 1）。v4 收到 v2（出度 1）和 v3（出度 3）。第一輪印成 1.4/12、2.6/12、4.2/12、3.8/12。四個加起來是 12/12 = 1。第二輪用第一輪的分數再代一次，得到 1.72/12、2.28/12、4.2/12、3.8/12。",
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
          {
            caption: "Slide PageRank. n = 4, d = 0.8, every score starts at 1/4. (1−d)/n = 0.05. Iteration 1 is the four fractions over 12. They sum to 1.",
            headers: ["Vertex", "Iteration 1", "Iteration 2"],
            rows: [
              ["v1", "0.05 + 0.8×(1/4)/3 = 1.4/12 ≈ 0.1167", "1.72/12 ≈ 0.1433"],
              ["v2", "0.05 + 0.8×((1/4)/2 + (1/4)/3) = 2.6/12 ≈ 0.2167", "2.28/12 = 0.19"],
              ["v3", "0.05 + 0.8×((1/4)/2 + 1/4) = 4.2/12 = 0.35", "4.2/12 = 0.35"],
              ["v4", "0.05 + 0.8×(1/4 + (1/4)/3) = 3.8/12 ≈ 0.3167", "3.8/12 ≈ 0.3167"],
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
          "最短路是由起點到終點、邊權加起來最小的一條路。Dijkstra 只適用於邊權不是負數。它每次鎖定目前距離最小、尚未鎖定的點，再用這個點試著縮短鄰居的距離。邊權要非負。",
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
          "Jaccard 只比較兩個點的鄰居有幾多重疊，所以是局部的。Personalized PageRank 則看整張圖，但重啟時不隨機跳去任意點，而是跳回你指定的那幾個起點，所以適合推薦「跟這個人有關」的點。Personalized PageRank 把重啟概率集中在一小組起點，用來做推薦同鏈路預測。重啟回到這些起點，而不是均勻跳到任意點。",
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
        paragraphs: [
          "連通分量是「互相走得到」的一組點。聚類係數不是另一種分組方法，它只是一個分數：一個點的朋友之間，實際有幾多也是朋友。大綱的標題有 Community，但這裡沒有教一個找出社群的算法。",
          "投影片的無向例子是點 2：k = 4 個鄰居，鄰居之間 m = 2 條邊。C(2) = 2×2 / (4×3) = 4/12 = 1/3。有向版本改成不乘 2，分母仍是 k(k−1)，所以 C(2) = 2 / (4×3) = 1/6。下面 3 條邊、C = 0.5 是另一組算法示範，不是這題。投影片的連通分量練習直接給了答案：強連通是 {1,2}、{3}、{4,5,8}、{6}、{7}；忽略方向之後的弱連通是 {1,2,3,6,7} 和 {4,5,8}。",
        ],
        bullets: [
          "無向圖的 connected component：分量內任意兩點有路徑，分量之間沒有。",
          "有向圖的 strongly connected component：沿有向邊互相可達。",
          "Weakly connected：忽略方向後的無向連通分量。",
          "局部聚類係數看一個點的鄰居之間實際有幾多邊，相對它們可以有的邊。k 個鄰居在無向圖最多 k(k−1)/2 條邊，係數就是實際邊數除以這個上限。全圖係數是各點的平均。",
          "大綱把這一節叫 Community and Clustering Concepts。社群偵測只在應用列表出現，這裡沒有算法。連通分量是可達性，聚類係數是一個局部密度分數，兩者都不是分群算法。",
        ],
        tables: [
          {
            caption: "Separate worked method, not the slide. Four neighbours and 3 edges among them. The slide’s own example is k = 4 and m = 2, so C(2) = 1/3.",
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
          {
            caption: "Slide exercise answers. Strong components respect direction. Weak components ignore it. k = 4 and m = 2 is the slide’s clustering example.",
            headers: ["Question", "Answer"],
            rows: [
              ["SCCs", "{1,2}, {3}, {4,5,8}, {6}, {7}"],
              ["WCCs", "{1,2,3,6,7} and {4,5,8}"],
              ["Undirected C(2)", "2×2 / (4×3) = 1/3"],
              ["Directed C(2)", "2 / (4×3) = 1/6"],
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
          "先看數據長什麼樣子，再決定用哪一種資料庫。結構化：有預先模型，例如關聯表。非結構化：文字、影像、聲音；JSON/XML 仍叫半結構。動態數據經常改（交易、辦公文檔）；靜態數據寫入後很少改（醫學影像、媒體檔案庫）。",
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
        paragraphs: [
          "一筆轉帳不可以只扣一邊。交易就是把幾次讀寫捆成一件事：要麼全部留下（commit），要麼全部當作沒做過（abort）。ACID 是這一件事要守的四個性質。下面用同一筆帳：A 原本 500、B 原本 200、轉 100，總和一直是 700。",
        ],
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
          "一部機器不夠時就加機器，這叫橫向擴展：同一件工作拆開並行做。分片是把數據切開放到不同機器。複製是同一份數據存多份，讀的人多、壞一部仍然讀得到。有了多份之後，要它們一起說「這筆帳成立」就變難。兩階段提交讓一個協調者先問每一個參與者能否提交，全部答 yes 才真正提交。有人答 no 就全部放棄。大家已經答 yes 之後，如果協調者當機，參與者會停在那裡等。這個等待叫 block，不是失聯就自動 abort。",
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
          "加機器不會按機器數倍加速，因為總有一部分工作拆不開。拆不開的那一份叫 s。這道例題 80% 可以並行，所以 s = 0.2，處理器 p = 4。不可並行的 0.2 仍然要 0.2 的時間；可並行的 0.8 被 4 部分掉，變成 0.2。總時間 0.2 + 0.2 = 0.4，加速比 1/0.4 = 2.5，不是 4。處理器無限多時，可並行的部分趨近 0，加速比停在 1/s = 5。公式是 1 / (s + (1−s)/p)。",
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
          "兩間店共用一個庫存。中間的網絡斷了之後，你不能同時做到「兩間店都繼續賣」和「兩間店見到的數字永遠一樣」。共享數據的分散式資料庫，C、A、P 最多同時保證兩個。C（consistency）：大家同時見到同一份數據。A（availability）：每個請求都有回應。P（partition tolerance）：網絡被切開仍然繼續運作。",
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
        paragraphs: [
          "ACID 要每一步都嚴格一致。副本很多時，這常常做不到，系統就改用 BASE：大部分時間仍然開着，副本可以暫時不一樣，稍後才追到同一個值。BASE 不是另一套提交步驟，是三句放寬了的描述。NoSQL 是配合這種放寬的資料庫，按資料的形狀分成四類，不是按「哪一類最快」來分。",
        ],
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
          "三篇論文各答一個設計問題，不是要你背頁碼。Bigtable 答「結構化數據怎樣按欄存到很大」；Dynamo 答「寧可一直可用，容許稍後才一致」；Gilbert and Lynch 把 CAP 寫成可以證明的上限，而不只是一句口號。考試通常問取捨。若要寫參考文獻，用下面的 IEEE 格式即可。",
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
          "回歸是預測一個數字，不是一個類別。最簡單的模型是一條直線：截距 θ0，加上斜率 θ1 乘 x。這是監督式學習，因為每個訓練例子都有正確的 y。例子：用 GPA x 估第一份人工 y。m 是訓練樣本數，n 是輸入個數；一元就是 n = 1。模型 $h(x) = θ_0 + θ_1 x$。",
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
          "直線還未貼近數據時，就看 cost J 往哪邊下降，然後 θ0 和 θ1 從同一個舊值各走一小步。梯度是 J 對這兩個參數的偏導數。例子只有一點：x = 2、y = 4、θ0 = θ1 = 0、α = 0.1、m = 1。這時 h = 0，誤差 h − y = −4。θ0 變成 0 − 0.1×(−4) = 0.4，θ1 變成 0 − 0.1×(−4)×2 = 0.8。兩步都用舊的 0。如果先把 θ0 改成 0.4，再拿 0.4 去算 θ1，就不是這一課的更新。",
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
          "一個輸入是一條直線。多一個輸入就多一個權重，仍然是把每項加起來。公式是 $h = θ_0 + θ_1 x_1 + … + θ_n x_n$。θ0 是偏置，計算時當成乘上 x0 = 1。例子：θ0 = 1、θ1 = 2、θ2 = 0.5，而 x1 = 3、x2 = 4，所以 h = 1 + 2×3 + 0.5×4 = 9。每個 $θ_j$ 的梯度多乘對應的 $x_j$。流程仍是同一條梯度下降，而且仍然要用舊值同時更新。",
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
          "時間序列是按時間先後記下的一串數字，例如每季銷量。預測是用已經見到的數字估下一個。序列可以拆成三樣東西：慢慢上升或下降的趨勢、每年重複的季節，以及剩下來、沒有固定形狀的波動。預測先看圖，再選模型，再用誤差檢討。",
          "Bias（mean error）= $(Σ_{t=1}^{n} (Y_t − F_t)) / n$。正負會抵消，所以偏差小不代表準。MAD 或 MAE = $(Σ_{t=1}^{n} |Y_t − F_t|) / n$，先取絕對值。",
          "三個誤差 +3、−1、−2：和是 0，所以 bias 是 0；絕對值之和是 6，MAD 是 2。偏差為 0 不代表每次都準。",
        ],
      },
      {
        id: "stat",
        title: "平穩模型：naïve、MA、SES",
        exam: true,
        paragraphs: [
          "如果序列沒有明顯一直向上或一直向下的趨勢，下一期大概還在最近的水平附近。這時用平穩模型就夠。Naïve 直接抄上一期的實際值。移動平均抄最近幾期的平均。指數平滑用新的觀察輕輕推一下舊預測。三種都是在估一個水平，不是在估一條上升的直線。",
          "投影片的貨倉銷量是 10、12、16、13、17、19、15、20、22、19、21、19。三期移動平均的第一窗是 (10+12+16)/3 = 12.67。加權那一題的權重是 0.222、0.593、0.185，加起來是 1。用來預測第 4 期：10×0.222 + 12×0.593 + 16×0.185 = 2.22 + 7.116 + 2.96 = 12.296。簡單指數平滑的投影片寫成「第 t 期的預測用上一期」：F_t = α Y_{t−1} + (1−α) F_{t−1}，也就是舊預測加上 α 乘上一期的誤差。α = 0.1 時，由預測 10 開始：10 + 0.1×(10−10) = 10，然後 10 + 0.1×(12−10) = 10.2，然後 10.2 + 0.1×(16−10.2) = 10.78。同一條式一直做，投影片做到 11 月的實際值 21 之後是 15.322。另一組分開的例子把 α 調成 0.419，下一期預測是 19.574，MAD 是 2.608，MSE 是 9.841，MAPE 是 14.70%。上面 Y = 10、舊預測 8、α = 0.2 得到 8.4，只是一步的算法檢查，不是這張銷量表。",
        ],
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
          {
            caption: "Slide shed sales. Weighted window uses 0.222, 0.593, 0.185. SES uses α = 0.1 and the recurrence F := F + α(Y − F). The 8.4 row above is not this series.",
            headers: ["Step", "Arithmetic", "Result"],
            rows: [
              ["3-period mean", "(10+12+16)/3", "12.67"],
              ["weighted month 4", "10×0.222 + 12×0.593 + 16×0.185", "12.296"],
              ["SES after 10", "10 + 0.1×(10−10)", "10"],
              ["SES after 12", "10 + 0.1×(12−10)", "10.2"],
              ["SES after 16", "10.2 + 0.1×(16−10.2)", "10.78"],
              ["SES after 21, as printed", "same recurrence", "15.322"],
            ],
          },
        ],
      },
      {
        id: "season",
        title: "季節指數",
        exam: true,
        paragraphs: [
          "季節指數回答「這一季比起該年的平均，是旺還是淡」。先把該季的值除以所屬那一年的平均，得到比率，再把不同年份同一季的比率平均。下面兩年的年平均是 5 和 6。Q2 的兩個比率是 4/5 和 5/6，平均是 49/60 ≈ 0.817。Q3 是 71/60 ≈ 1.183。四個指數加起來是 4，因為一年有四季，平均比率是 1。這組數字是示範算法，不是投影片上的表。",
          "投影片的表是 2016 年四季 54、32、43、34，2017 年 43、23、41、38。年平均是 (54+32+43+34)/4 = 163/4 = 40.75，以及 (43+23+41+38)/4 = 145/4 = 36.25。Q1 的比率是 54/40.75 ≈ 1.325 和 43/36.25 ≈ 1.186，平均 ≈ 1.256。Q2 是 32/40.75 ≈ 0.785 和 23/36.25 ≈ 0.635，平均 ≈ 0.710。Q3 是 43/40.75 ≈ 1.055 和 41/36.25 ≈ 1.131，平均 ≈ 1.093。Q4 是 34/40.75 ≈ 0.834 和 38/36.25 ≈ 1.048，平均 ≈ 0.941。投影片是先四捨五入成這些比率，再平均。去掉季節是用原值除以指數：54/1.256 ≈ 43，32/0.710 ≈ 45，43/1.093 ≈ 39，34/0.941 ≈ 36；2017 年同樣得到約 34、32、38、40。",
        ],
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
          {
            caption: "Slide seasonal index. Year means are 40.75 and 36.25. The slide rounds each ratio, then averages. Deseasonalised values use those rounded indexes.",
            headers: ["Quarter", "2016 ratio", "2017 ratio", "Index", "2016 / index"],
            rows: [
              ["Q1", "54/40.75 ≈ 1.325", "43/36.25 ≈ 1.186", "≈ 1.256", "54/1.256 ≈ 43"],
              ["Q2", "32/40.75 ≈ 0.785", "23/36.25 ≈ 0.635", "≈ 0.710", "32/0.710 ≈ 45"],
              ["Q3", "43/40.75 ≈ 1.055", "41/36.25 ≈ 1.131", "≈ 1.093", "43/1.093 ≈ 39"],
              ["Q4", "34/40.75 ≈ 0.834", "38/36.25 ≈ 1.048", "≈ 0.941", "34/0.941 ≈ 36"],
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
      { name: "SES", expr: "slide: F_t = α Y_{t−1} + (1−α) F_{t−1}. Level after Y_t forecasts t+1: α Y_t + (1−α) F_{t−1}" },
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
          "很多測量值會堆在平均附近，左右大致對稱，這就是正態分佈的鐘形。它只是一個參考形狀，不是每組數據都一定如此。一個區間的概率是曲線下面的面積，不是曲線有多高。μ 是平均，σ 是標準差，也就是典型離開平均有多遠。約 68% 的值在 μ±σ，約 95% 在 μ±2σ，約 99.7% 在 μ±3σ。身高例子 μ = 170 cm、σ = 5 cm：165 到 175 約佔 68%，160 到 180 約佔 95%。",
          "曲線的高度才是密度。投影片的式是 φ(x) = 1 / (σ √(2π)) 乘上 e 的 −(x−μ)²/(2σ²)。σ 愈大，峰愈矮，因為整條曲線下面的面積仍要接近 1。考試用的是上面三個區間佔多少面積，不是把 φ(x) 算成一個小數再當成那個區間的概率。",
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
        figures: ["boxplot", "histshape", "samebox", "quantileplot", "qqplot", "scattercorr"],
        paragraphs: [
          "五張圖回答不同的問題，不要用錯。箱線圖看分散和離群。直方圖看形狀：一個峰、是否對稱、尾巴偏哪一邊。分位數圖看「有百分之幾的數據不大於這個值」。Q-Q 圖把兩組的分位數對着畫，看是否接近一條直線。散點圖看兩個變數是否一起變，以及往右上還是往右下。",
        ],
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
        figure: "skewboxes",
        paragraphs: [
          "偏度看的是長尾巴在哪一邊，不是高峰在哪一邊。正偏：尾巴在右，也就是大值那側。負偏：尾巴在左。箱線圖的盒子和鬚可以一眼看出哪一邊比較長。",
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
        figures: ["parallel", "scattermatrix", "pixels", "stacking"],
        paragraphs: [
          "兩個變數可以畫一張散點圖。欄位再多，一張平面圖就畫不完，所以改成每一對變數一小張，或者每個變數一條豎軸。這些圖要識得認。考試通常不會叫你背繪圖步驟。",
        ],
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
        figure: "widematrix",
        paragraphs: [
          "欄位上千時你畫不出來，兩個點的距離也容易被雜訊欄拉歪。降維是把高維數據變到低維，同時留下有用的結構。用途：畫得出來、省計算同儲存、避開高維稀疏、減噪、做下一步分析之前的中間步。",
          "投影片用乘法說明欄位有多貴。50000 份文件、字典 10000 個詞，TF-IDF 是 50000 × 10000 = 500,000,000 個數。每個實數 4 bytes，就要 2,000,000,000 bytes。每個數讀一次，就是 5 億次讀取。一張 1920×1080 的圖有 2,073,600 個像素。n 個點的鄰接矩陣是 n×n，其中只有 m 個位置非零。",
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
        figures: ["heightvar", "pcapoints"],
        paragraphs: [
          "PCA 找數據拉得最長的方向，把每個點投影到那條線上，兩個數字就變成一個。它是無監督的：不用標籤。它是線性的：只做加權相加，不做彎曲。目標是用盡量少的維度解釋變異，也就是點散開的程度。下面五步要按次序做：先減平均，再算共變異，再由大到細排特徵值，留下最大的那條方向，最後才投影。",
          "投影片先用身高 160、165、170、175、178 教變異。和是 848，平均是 848/5 = 169.6。離差是 −9.6、−4.6、0.4、5.4、8.4。平方和是 92.16 + 21.16 + 0.16 + 29.16 + 70.56 = 213.2。樣本變異除以 n−1 = 4，所以 213.2/4 = 53.3。五個年齡若都是 21，離差全是 0，變異是 0。53.3 會再出現在共變異矩陣的右下角，但年齡不是下面那組 (X1, X2)。",
          "特徵值先用一條沒有數據的 2×2 練手。A = [[0, 1], [−2, −3]]。λ1 = −1：A 乘 (1, −1) 得 (−1, 1)，等於 −1 乘 (1, −1)。(1/2, −1/2) 是同一方向。λ2 = −2：A 乘 (1, −2) 得 (−2, 4)，等於 −2 乘 (1, −2)。",
          "PCA 那組先解特徵方程，投影片把較小的根編號成 λ1 ≈ 1.74，單位向量約 (−0.714, 0.700)；較大的根編號成 λ2 ≈ 102.86，單位向量約 (0.700, 0.714)。選主成分時再按大小重排。第一主成分是較大的 λ2，不是編號叫 λ1 的小根。S 是樣本共變異，除以 n−1 = 4。除以 n 會得到另一組特徵值。",
          "例子五點的 (X1, X2)：(55,160)、(59,165)、(68,170)、(70,175)、(71,178)。",
          "數據更大時，課上用 SVD 做 PCA。投影片的例子：圖像的共變異矩陣是 32768×32768，元素個數是 32768² = 1,073,741,824，超過十億，直接求特徵向量會很慢。做法是先把數據減平均，得到矩陣 X，再分解 X = U × A × Vᵀ。V 的直行由大到小排，取前 k 行就是 k 個主成分。PLS 是另一種線性方法，會用到標籤，不要同無監督的 PCA 混成同一個算法。",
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
          "雲是別人機房裡的機器。忙的時候多租幾部，忙完就退回。雲端計算指在線配置、操作同存取應用，同時提供在線的儲存、基礎設施同軟件。",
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
        paragraphs: [
          "搬上雲沒有把問題取消，只是你開始依賴供應商。安全同私隱仍然要處理。各家平台語言不同，就難以搬走，這叫 vendor lock-in。要呼叫另一家的服務通常很麻煩。大量數據的頻寬很貴。供應商停機，你的服務也停。",
        ],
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
          "一部實體機可以同時跑幾個互相看不見的系統，這就是虛擬化。虛擬化把一份實體資源分給多個租戶，邏輯上隔離，各自好像擁有自己的實例。實體機是 host，虛擬機是 guest。Hypervisor 是管理虛擬機的低層程式。",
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
        paragraphs: [
          "四種部署的分別是「誰可以用這些機器」，不是產品名稱。公眾可以用的是 public。只給一個機構的是 private。平常的工作放 public、關鍵數據留在 private，就是 hybrid。幾間相似的機構共用同一套機器，是 community。",
        ],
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
        paragraphs: [
          "服務模型的分別是「哪一層仍然由你管」。IaaS 你仍要管作業系統同應用，供應商管機器。PaaS 你主要管自己的應用，運行環境由供應商管。SaaS 你只是使用軟件。IDaaS、NaaS 同 AIaaS 是旁邊的專門服務，不要把它們背成 IaaS 上面再多三級。",
        ],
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
          "兩個租戶可以在同一部實體機上，但任何一方都不可以讀到另一方的數據。重點是隔離存取：加密、控制誰能碰到哪一份數據、不要假設同一部實體機上的其他租戶可以信任。公有雲的低安全、混合雲的合規，都要連回這一節。",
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
