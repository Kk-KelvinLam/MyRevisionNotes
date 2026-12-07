import type { Lecture } from "./types";

export const earlyLectures: Lecture[] = [
  {
    id: "1",
    no: 1,
    en: "Introduction to Big Data",
    zh: "大數據導論",
    blurb: "4V、擴展策略、屬性類型、數據模型，以及五步分析流程。後面每一課都掛在這條骨架上。",
    threads: ["骨架", "監督/非監督"],
    revisionNote: "Revision 直接重考 4V、scale-up/out、屬性、數據模型、結構/非結構、五步流程。",
    sections: [
      {
        id: "assess",
        title: "考核你要記住的數字",
        paragraphs: [
          "期末佔 70%。允許一張 A4 雙面 reference，並要帶計算機。兩份 written assignment 共 15%，project（code、report、presentation，一組 3–4 人）15%。",
          "遲交：24 小時內扣 20%，24 至 48 小時扣 40%，之後 0 分。所有評估禁止抄襲，亦禁止用生成式 AI。",
        ],
        bullets: [
          "Learning objectives：理解 big data 的挑戰；管理、儲存、查詢不同形態的數據；熟悉經典分析同機器學習；熟悉大規模工具；分析真實應用。",
          "課序：1 導論，2–3 經典分析，4 Hadoop/MapReduce，5 HDFS/Spark，6 神經網路，7 圖，8 儲存，9 更多分析，10 視覺化，11 雲端同 revision，12–13 project 報告。",
        ],
        tables: [
          {
            caption: "Example. A paper marked 80, handed in 30 hours late, loses 40%: 80 × 0.6 = 48. After 48 hours the same paper is 0. 遲交 30 小時扣四成，80 變 48。",
            headers: ["Hand-in", "Penalty", "Score"],
            rows: [
              ["on time", "none", "80"],
              ["10 hours late", "20%", "64"],
              ["30 hours late", "40%", "48"],
              ["3 days late", "100%", "0"],
            ],
          },
        ],
      },
      {
        id: "4v",
        title: "4V，不是 5V",
        exam: true,
        paragraphs: [
          "這科說的 big data，是一部普通電腦儲存不了、或者掃不完的數據。用來形容這種搞不定的，只有四個 V。考試如果見到 Value 或 Variability，那是其他教材，不是這份大綱。",
        ],
        cards: [
          { name: "Volume", zhName: "量", en: "One machine cannot store it or scan it.", zh: "單一機器放唔落、掃唔完。" },
          { name: "Velocity", zhName: "速度", en: "How fast data arrives, and how fast you must process it.", zh: "數據產生得有幾快，以及你要處理得有幾快。" },
          { name: "Variety", zhName: "形態", en: "Tables, text, graphs, images, audio, and spatial data can show up together.", zh: "關聯表、文字、圖、影像、聲音、時空數據可以同時出現。" },
          { name: "Veracity", zhName: "可信度", en: "Records can be wrong, missing, or contradictory.", zh: "數據可以錯、缺、互相矛盾，唔好假設全部可信。" },
        ],
        tables: [
          {
            caption: "Example. One ride-hailing city, not a slide. 叫車 App：四個 V 同時出現。",
            headers: ["V", "What you actually see"],
            rows: [
              ["Volume", "200 million GPS points a day, one laptop cannot scan them"],
              ["Velocity", "a location ping every second, the map must update now"],
              ["Variety", "GPS, chat text, a payment table, and a driver photo"],
              ["Veracity", "the GPS jumps 2 km inside a tunnel, so that point is wrong"],
            ],
          },
        ],
      },
      {
        id: "towards",
        title: "Towards big data：三條高層策略",
        exam: true,
        cards: [
          { name: "Scale up", zhName: "向上", en: "One stronger machine.", zh: "一部更勁的機器。" },
          { name: "Scale out", zhName: "向外", en: "More machines.", zh: "更多機器。" },
          { name: "Better algorithms", zhName: "更好的算法", en: "Efficiency means faster and cheaper. Effectiveness means a more useful result.", zh: "Efficiency 是更快、更省。Effectiveness 是結果更有用。" },
        ],
        paragraphs: [
          "數據搞不定時，只有三條路：換一部更勁的機器、加多幾部普通機器、或者換一個更快更有用的算法。技術清單包括大規模並行、海量儲存、高速網絡、高效能計算、task/thread 管理、數據挖掘、檢索、機器學習、視覺化。挖掘、機器學習、視覺化由 Lec 2、3、6、10 開始；並行同儲存由 Lec 4 起。",
        ],
        tables: [
          {
            caption: "Example. A 10-hour scan on one machine. 同一份工，三條策略分別點做。",
            headers: ["Strategy", "What changes", "Rough result"],
            rows: [
              ["Scale up", "replace the CPU", "maybe 6 hours, then you hit one box’s limit"],
              ["Scale out", "10 ordinary machines", "ideal about 1 hour, plus network cost"],
              ["Better algorithm", "index instead of a full scan", "2 hours on the original machine"],
            ],
          },
        ],
      },
      {
        id: "attr",
        title: "屬性類型",
        exam: true,
        paragraphs: [
          "每一欄先要分類，因為類型決定你可不可以排序、做加減，或者只可以當標籤。定性同定量要分開。定性裡，nominal 冇有意義的次序（髮色、城市）；binary 只有兩個狀態（0/1、有/無、真/假）。定量裡，numerical 可以做算術（年齡、溫度）；ordinal 有次序但距離唔可以當數字相減（等級 A/B/C）。時間戳在投影片放在 ordinal。考試跟投影片。課程以外，時間差可以加減，通常當 interval。",
        ],
        table: {
          headers: ["Type", "Order", "Arithmetic", "Example"],
          rows: [
            ["Nominal", "none", "none", "hair colour, city"],
            ["Binary", "two states", "treat as a category", "Yes/No"],
            ["Ordinal", "yes", "no", "Grade A/B/C"],
            ["Numerical", "yes", "yes", "age, temperature, GPA"],
          ],
        },
        tables: [
          {
            caption: "How a short exam prompt is answered.",
            headers: ["You are given", "Write"],
            rows: [
              ["hair colour, city", "nominal"],
              ["Yes/No", "binary"],
              ["grade A/B/C", "ordinal; do not average the letters"],
              ["age, GPA, temperature", "numerical"],
              ["a relational table", "structured"],
              ["JSON or XML", "semi-structured"],
              ["pixels before features", "unstructured"],
              ["one faster machine", "scale up"],
              ["more machines", "scale out"],
              ["wrong or missing fields", "veracity"],
            ],
          },
        ],
      },
      {
        id: "models",
        title: "數據模型同結構",
        exam: true,
        cards: [
          { name: "Structured", zhName: "結構", en: "A model exists in advance, such as a relational table.", zh: "有預先模型，例如關聯表。" },
          { name: "Semi-structured", zhName: "半結構", en: "JSON and XML have tags, but not a fixed table schema.", zh: "JSON 同 XML 有標籤，但唔係固定欄位的表。" },
          { name: "Unstructured", zhName: "非結構", en: "Pixels have no queryable meaning until feature extraction turns them into vectors.", zh: "像素冇可以直接查詢的語意，要先抽特徵變成向量。" },
        ],
        paragraphs: [
          "模型是數據的擺法，擺法決定你可不可以直接用欄位去查。課程列出的模型：relational、text、graph、images/videos、audio、spatial、XML、JSON。",
        ],
        tables: [
          {
            caption: "Example. The same bus delay, stored three ways. 同一件事，三種結構。",
            headers: ["Store it as", "What a row looks like"],
            rows: [
              ["Structured", "table (route, stop, delay_min) = (A1, Central, 4)"],
              ["Semi-structured", "JSON {route: A1, stops: [Central, Admiralty]}"],
              ["Unstructured", "a CCTV frame; pixels mean nothing until you extract features"],
            ],
          },
        ],
      },
      {
        id: "five",
        title: "五步分析流程",
        exam: true,
        paragraphs: [
          "任何分析都是這五步。後面每一課只是把其中一步換成具體方法。特徵是把原始輸入變成後面方法用得着的數字，例如詞的次數。縮放是免得單位很大的那一欄主宰距離。",
        ],
        pipeline: [
          {
            name: "Acquire",
            zhName: "取得",
            en: "Collect the data, then store it, retrieve it, and query it.",
            zh: "收集數據，再儲存、檢索、查詢。",
          },
          {
            name: "Prepare",
            zhName: "準備",
            en: "The revision deck stresses this step: integration, cleaning, feature extraction, and feature scaling. Clustering, TF-IDF, and regression all assume it is already done.",
            zh: "Revision 強調呢步：整合、清洗、抽特徵、縮放特徵。後面的聚類、TF-IDF、回歸都假定已經做完。",
          },
          {
            name: "Analyze",
            zhName: "分析",
            en: "Run the method on the prepared data. Association rules, classification, clustering, and regression in this course sit here.",
            zh: "在準備好的數據上做分析。呢科的關聯規則、分類、聚類、回歸都係呢步。",
          },
          {
            name: "Report",
            zhName: "報告",
            en: "Turn the result into something a person can read: a table, a plot, or a short conclusion. Lecture 10 is the visualization part of this step.",
            zh: "把結果變成睇得明的表、圖或一句結論。Lecture 10 的視覺化就係呢步。",
          },
          {
            name: "Act",
            zhName: "行動",
            en: "Use the result to decide or to change what you do next. The course names the step; it does not set a formula for it.",
            zh: "用結果做決定，或者改變下一步。課程有呢個名字，冇一條公式。",
          },
        ],
        tables: [
          {
            caption: "Example. One question walked through all five steps: why is bus A1 late in the rain? 一條問題走完五步。",
            headers: ["Step", "This example"],
            rows: [
              ["Acquire", "collect GPS logs and store them"],
              ["Prepare", "drop duplicate pings, extract hour and rainfall"],
              ["Analyze", "regress delay on rainfall"],
              ["Report", "the plot says rain adds about 4 minutes"],
              ["Act", "dispatch one extra bus when the forecast is rain"],
            ],
          },
        ],
      },
      {
        id: "learn",
        title: "監督 vs 非監督",
        exam: true,
        paragraphs: [
          "監督是訓練時你已經知道正確答案 y。分類的 y 是標籤，回歸的 y 是數字。非監督沒有 y，你只是在找隱藏的組，或者經常一起出現的東西。",
        ],
        cards: [
          { name: "Supervised", zhName: "監督", en: "There is a target y. Classification returns a label. Regression returns a number.", zh: "有目標 y。分類回傳離散標籤，回歸回傳實數。" },
          { name: "Unsupervised", zhName: "非監督", en: "No labels. Clustering and association rules sit here.", zh: "冇標籤。聚類、關聯規則屬這一邊。" },
        ],
        bullets: [
          "一般監督流程：用訓練例子學一個模型，再拿到未見過的輸入上預測。",
        ],
        tables: [
          {
            caption: "Example. Four short emails. 有標籤就係監督，冇標籤就係非監督。",
            headers: ["Text", "If a label y exists", "What you can do"],
            rows: [
              ["win a free prize", "spam", "classification"],
              ["see you at 3", "ham", "classification"],
              ["GPA 3.6", "salary 18k", "regression, y is a number"],
              ["win, free, prize, meet", "no labels", "cluster, or mine association rules"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "4V", expr: "Volume, Velocity, Variety, Veracity" },
      { name: "Strategies", expr: "scale up | scale out | better algorithms" },
      { name: "Pipeline", expr: "Acquire → Prepare → Analyze → Report → Act" },
    ],
    pitfalls: [
      "Ordinal 有次序，但唔好對 A/B/C 做平均，除非題目明確把它編成交數字。",
      "JSON 是半結構，唔好寫成同影像一樣的非結構。",
    ],
  },
  {
    id: "2",
    no: 2,
    en: "Classic Data Analytics I",
    zh: "文字、相似度、聚類",
    blurb: "由文件變成向量，再用 cosine / TF-IDF 搵相似文件；然後用 k-means、DBSCAN、層次聚類分組。",
    threads: ["相似度", "分群"],
    revisionNote: "Revision 重做 TF-IDF 三份文件的 cosine，以及三種聚類的定義。",
    sections: [
      {
        id: "text",
        title: "文字點樣變成數字",
        paragraphs: [
          "電腦不識讀句子，所以先把句子變成一列數字。文字冇固定欄位。典型前處理：tokenization（切開 token）、去掉 stopwords、stemming（Porter stemmer 把詞幹收短）。一整批文件叫 corpus，所有保留下來的相異詞叫 vocabulary。",
          "Bag-of-words 忽略次序，只記每個詞出現次數。它是 vector space model 的一個例子：每份文件是詞彙空間裡的一點。幾何上，相似文件方向接近。",
        ],
        tables: [
          {
            caption: "Example. “The hotels are running.” Drop the/are, then Porter-style stems. 次序丟掉，只留次數。",
            headers: ["Stage", "Result"],
            rows: [
              ["Tokens", "the, hotels, are, running"],
              ["Drop stopwords", "hotels, running"],
              ["Stem", "hotel, run"],
              ["Bag-of-words", "hotel: 1, run: 1"],
            ],
          },
        ],
      },
      {
        id: "cos",
        title: "內積同 cosine",
        exam: true,
        figure: "cosine",
        paragraphs: [
          "兩份文件變成兩條箭嘴之後，相似是指它們差不多指向同一個方向，而不是哪條比較長。內積是對應座標相乘再相加。長度會把內積抬高，所以長文件會看起來更相似。",
          "Cosine 除以長度，量的是夾角。非負詞向量上，結果在 0 到 1。",
        ],
        tables: [
          {
            caption: "Lecture example. The products are 1, 1, 5, 0, 1.",
            headers: ["", "c1", "c2", "c3", "c4", "c5", "sum"],
            rows: [
              ["q", "1", "1", "1", "0", "1", ""],
              ["x", "1", "1", "5", "0", "1", ""],
              ["q · x", "1", "1", "5", "0", "1", "8"],
            ],
          },
          {
            caption: "Same q and x, finished. |q| = √4 = 2, |x| = √28 ≈ 5.29, so cosine = 8 / (2 × 5.29) ≈ 0.756. The raw inner product 8 looked larger only because x is long. 長度除走之後先係夾角。",
            headers: ["Quantity", "Value"],
            rows: [
              ["|q|", "2"],
              ["|x|", "√28 ≈ 5.29"],
              ["cosine", "≈ 0.756"],
            ],
          },
        ],
        bullets: [
          "$|x| = sqrt{x_1^2 + … + x_p^2}$",
          "$cos(q, x) = (q · x) / (|q| |x|)$",
        ],
      },
      {
        id: "tfidf",
        title: "TF-IDF：課堂三份文件",
        exam: true,
        paragraphs: [
          "tf 是這個詞在這份文件出現幾次。idf 懲罰幾乎每份文件都有的詞，因為那些詞幫你分辨不了文件。tf(i,j) 是詞 i 在文件 j 的次數。df(i) 是包含詞 i 的文件數。$idf(i) = log_2(N / df(i))$，N = 3。權重 $w = tf × idf$。詞要喺呢份文件密、喺其他文件稀，權重先高。",
          "三個 cosine 是 query 維持原始次數 (1, 1, 1, 0, 1)，文件先乘 TF-IDF。hotel 的 idf 是 0，所以 Doc 1 的權重是 0.585 × (1, 1, 0, 0, 1)。query 本身不是 0.585。0.585 在 cosine 裡會消掉，剩下 $√3 / 2 ≈ 0.866$。Doc 2 只剩 quiet 同 nice，cosine 是 $1/√2 ≈ 0.707$。Doc 3 只在 cheap 同 query 重疊，約 0.173。若把 query 也寫成全是 0.585，cosine 會變成 1，那就錯。",
        ],
        tables: [
          {
            caption: "Term frequency. Order is quiet, cheap, hotel, noise, nice.",
            headers: ["", "quiet", "cheap", "hotel", "noise", "nice"],
            rows: [
              ["Doc 1", "1", "1", "5", "0", "1"],
              ["Doc 2", "1", "0", "1", "0", "1"],
              ["Doc 3", "0", "1", "2", "1", "0"],
              ["Query", "1", "1", "1", "0", "1"],
            ],
          },
          {
            caption: "$idf = log_2(3 / df)$. Hotel is in every document, so its weight stays 0.",
            headers: ["Term", "df", "idf"],
            rows: [
              ["quiet", "2", "0.585"],
              ["cheap", "2", "0.585"],
              ["nice", "2", "0.585"],
              ["hotel", "3", "0"],
              ["noise", "1", "1.585"],
            ],
          },
          {
            caption: "Cosine of the query against each TF-IDF vector. Document 1 is the top hit.",
            headers: ["Document", "cosine"],
            rows: [
              ["1", "0.866"],
              ["2", "0.707"],
              ["3", "0.173"],
            ],
          },
          {
            caption: "Why those three cosines. Query stays as raw counts (1, 1, 1, 0, 1). Document weights are tf × idf, and hotel drops out.",
            headers: ["Document", "Overlap that survives", "Cosine"],
            rows: [
              ["1", "document weights 0.585 on quiet, cheap, and nice; the query stays 1, 1, 1", "√3 / 2 ≈ 0.866"],
              ["2", "quiet and nice only", "1 / √2 ≈ 0.707"],
              ["3", "cheap only; noise is absent from the query", "≈ 0.173"],
            ],
          },
        ],
      },
      {
        id: "dist",
        title: "數值距離同 centroid",
        exam: true,
        paragraphs: [
          "相似度愈高愈似。距離相反：數字愈大，兩點愈遠。每個維度可以再乘權重 wi。",
        ],
        shown: [
          { name: "Minkowski", expr: "(Σ_{i=1}^{p} |x_i − y_i|^N)^{1/N}", en: "N = 1 is Manhattan. N = 2 is Euclidean.", zh: "N = 1 是 Manhattan。N = 2 是 Euclidean。" },
          { name: "Manhattan", expr: "Σ_{i=1}^{p} |x_i − y_i|", en: "Minkowski with N = 1: the sum of absolute coordinate gaps.", zh: "Minkowski 的 N = 1：座標差的絕對值之和。" },
          { name: "Euclidean", expr: "sqrt{Σ_{i=1}^{p} (x_i − y_i)^2}", en: "N = 2. Non-negative, zero from a point to itself, symmetric, and it obeys the triangle inequality.", zh: "N = 2。非負、自己到自己是 0、對稱、符合三角不等式。" },
          { name: "Centroid", expr: "(x_1 + … + x_n) / n", en: "The coordinate-wise mean of n points. k-means moves each centre to this.", zh: "n 個點的座標平均。k-means 每輪都把中心搬到這裡。" },
        ],
        tables: [
          {
            caption: "Example. A = (1, 2), B = (4, 6). 兩點計三種數。",
            headers: ["Measure", "Arithmetic", "Value"],
            rows: [
              ["Manhattan", "|4−1| + |6−2|", "7"],
              ["Euclidean", "√(3² + 4²)", "5"],
              ["Centroid of A and B", "((1+4)/2, (2+6)/2)", "(2.5, 4)"],
            ],
          },
        ],
      },
      {
        id: "kmeans",
        title: "k-means",
        exam: true,
        figure: "kmeans",
        paragraphs: [
          "你先講想分幾堆。算法重複兩步：每點交給最近的中心，再把中心搬到那堆點的平均，直到中心幾乎不動。分割法：n 個點分成 k 堆，每點剛好屬於一堆，每堆用 centroid 代表（MacQueen 1967 這一支）。",
        ],
        pipeline: [
          { name: "Choose", zhName: "選定", en: "Pick k and initialise k centres.", zh: "選 k，並初始化 k 個中心。" },
          { name: "Assign", zhName: "分派", en: "Give every point to the nearest centre.", zh: "每點分給最近的中心。" },
          { name: "Update", zhName: "更新", en: "Move each centre to the mean of its points.", zh: "每個中心改成所屬點的平均。" },
          { name: "Stop", zhName: "停止", en: "Repeat until the centres barely move.", zh: "重複分派同更新，直到中心不再明顯移動。" },
        ],
        bullets: [
          "限制：要預先給 k；受初始中心影響；離群點會拉走中心；傾向球形、大小相近的簇。",
        ],
        tables: [
          {
            caption: "One iteration. Centres start at (1, 1) and (7, 6). Worked method, not a slide figure. Distance is Euclidean.",
            headers: ["Point", "Distance to (1,1)", "Distance to (7,6)", "Assigned"],
            rows: [
              ["A (1, 1)", "0", "√61 ≈ 7.81", "(1, 1)"],
              ["B (2, 1)", "1", "√50 ≈ 7.07", "(1, 1)"],
              ["C (6, 5)", "√41 ≈ 6.40", "√2 ≈ 1.41", "(7, 6)"],
              ["D (7, 6)", "√61 ≈ 7.81", "0", "(7, 6)"],
            ],
          },
          {
            caption: "Update. A new centre is the mean of the points just assigned to it.",
            headers: ["Centre", "Points", "New centre"],
            rows: [
              ["first", "A, B", "((1+2)/2, (1+1)/2) = (1.5, 1)"],
              ["second", "C, D", "((6+7)/2, (5+6)/2) = (6.5, 5.5)"],
            ],
          },
        ],
      },
      {
        id: "dbscan",
        title: "DBSCAN",
        exam: true,
        paragraphs: [
          "今次你不用預先講分幾堆。哪裡的點夠密，就長成一堆；太疏的點是噪音。密度法：鄰域夠密就繼續長大，簇形可以不規則。不夠密的點是 noise。參數是 Eps 同 MinPts。",
        ],
        cards: [
          { name: "Core", zhName: "核心", en: "At least MinPts points lie inside the Eps-neighbourhood.", zh: "Eps 鄰域內的點數達到 MinPts。" },
          { name: "Border", zhName: "邊界", en: "Not a core, but inside some core’s neighbourhood.", zh: "自己不是 core，但落在某個 core 的鄰域。" },
          { name: "Outlier", zhName: "離群", en: "Neither a core nor inside a core’s neighbourhood.", zh: "兩者都不是。" },
        ],
        bullets: [
          "揀一個未處理的點 p，搵它的 Eps 鄰域。",
          "若 p 是 core，開一個簇，把鄰域裡未處理的點放進隊列，逐個檢查：新的 core 就擴張，否則標成 border。",
          "若 p 不是 core，先標未歸簇；之後如果被別的 core 掃到就變成 border，算法結束仍無簇則是 outlier。",
        ],
        tables: [
          {
            caption: "Points on a line: 0, 1, 1.2, 8. Eps = 1.5, MinPts = 3, counting the point itself. Worked method, not a slide figure.",
            headers: ["Point", "Points inside Eps", "Count", "Label"],
            rows: [
              ["0", "0, 1, 1.2", "3", "core"],
              ["1", "0, 1, 1.2", "3", "core"],
              ["1.2", "0, 1, 1.2", "3", "core"],
              ["8", "8 only", "1", "outlier"],
            ],
          },
        ],
      },
      {
        id: "hier",
        title: "凝聚式層次聚類",
        exam: true,
        paragraphs: [
          "一開始每個點自己一堆。每一步把最近的兩堆合併，直到剩下一堆。不同的「近」會合併出不同的樹。由下而上：每個點自己一簇，重複合併最近的兩簇，直到剩一簇。過程就是 dendrogram。簇與簇的距離有四種常見定義。",
        ],
        table: {
          headers: ["Linkage", "Distance between two clusters"],
          rows: [
            ["Single link", "the nearest pair across the two clusters"],
            ["Complete link", "the furthest pair across the two clusters"],
            ["Average link", "the mean of every cross-cluster pair"],
            ["Centroid", "the distance between the two centroids"],
          ],
        },
        tables: [
          {
            caption: "A at 0, B at 1, C at 4, D at 5. Merge A–B and C–D first (both distance 1). The next height depends on the linkage. Worked method, not a slide figure.",
            headers: ["Linkage", "Distance of {A,B} to {C,D}", "Which pair sets it"],
            rows: [
              ["Single", "3", "nearest pair is B–C"],
              ["Complete", "5", "furthest pair is A–D"],
              ["Average", "(4+5+3+4)/4 = 4", "mean of A–C, A–D, B–C, B–D"],
              ["Centroid", "4", "centres are 0.5 and 4.5"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "Inner product", expr: "q · x = Σ_{i=1}^{p} q_i x_i" },
      { name: "Cosine", expr: "cos(q, x) = (q · x) / (|q| |x|)" },
      { name: "TF-IDF", expr: "w(i,j) = tf(i,j) · log_2(N / df(i))" },
      { name: "Euclidean", expr: "d = sqrt{Σ_{i=1}^{p} (x_i − y_i)^2}" },
      { name: "Manhattan", expr: "d = Σ_{i=1}^{p} |x_i − y_i|" },
      { name: "Centroid", expr: "c = (x_1 + … + x_n) / n" },
    ],
    pitfalls: [
      "idf 的底是 2，因為 $log_2(3/2) ≈ 0.585$、$log_2(3) ≈ 1.585$，同投影片數字對得上。",
      "hotel 的 idf 是 0，tf 再大權重都是 0。",
      "Single link 容易拉成鍊，complete link 偏向緊湊的簇。",
    ],
  },
  {
    id: "3",
    no: 3,
    en: "Classic Data Analytics II",
    zh: "關聯規則同分類",
    blurb: "Apriori 剪枝、決策樹的 information gain、樸素貝葉斯，以及 kNN 的弱點。",
    threads: ["規則", "分類"],
    revisionNote: "Revision 有 support/confidence、Apriori 剪枝圖、Fraud 數據的 IG、Bayes 定理。",
    sections: [
      {
        id: "ar",
        title: "關聯規則",
        exam: true,
        paragraphs: [
          "規則是「有了 X 的人，很多也有 Y」。Support 是這組東西有幾常見。Confidence 是已經有 X 的人裡面，有幾多也有 Y。規則寫成 X ⇒ Y。X 是 antecedent，Y 是 consequent。兩者都要非空，而且不相交。一條規則的 support 就是 itemset X ∪ Y 的 support，所以同一 itemset 拆出來的規則 support 一樣，confidence 可以不同。",
          "考試要你做的是：給定交易表、min_sup、min_conf，找出所有達標的規則。暴力列舉所有 itemset 是指數級，所以先用 Apriori 只留下頻繁集，再由頻繁集產生規則。",
        ],
        shown: [
          {
            name: "Support",
            expr: "count(X ∪ Y) / |D|",
            en: "Share of all transactions that contain both X and Y. The denominator is every transaction.",
            zh: "全部交易裡，同時有 X 同 Y 的比例。分母是所有交易。",
          },
          {
            name: "Confidence",
            expr: "count(X ∪ Y) / count(X)",
            en: "Among transactions that already contain X, how often Y is there too. The denominator is count(X), not |D|. It can be high while support is low.",
            zh: "已有 X 的交易裡，有幾多亦有 Y。分母是 count(X)，不是 |D|。Support 低時，confidence 仍可以高。",
          },
        ],
        tables: [
          {
            caption: "Same numerator, two denominators. Not a slide example: it only shows which count goes where.",
            headers: ["Count", "Value", "Where it goes"],
            rows: [
              ["|D|", "5", "support denominator"],
              ["count(X)", "3", "confidence denominator"],
              ["count(X ∪ Y)", "2", "numerator of both"],
              ["support", "2/5 = 0.4", "2 out of every transaction"],
              ["confidence", "2/3 ≈ 0.67", "2 out of the transactions that have X"],
            ],
          },
        ],
      },
      {
        id: "apriori",
        title: "兩步挖掘同 Apriori",
        exam: true,
        paragraphs: [
          "全部商品組合多到數不完。Apriori 的想法是：一個組合本身不夠常見，任何包含它的更大組合都不用再數。下面用 4 筆交易把整條 Mining Association Rules 走一次。min support count = 2（即 support ≥ 2/4），min confidence = 0.6。這是把課堂步驟算完的例子，不是投影片那張表。",
        ],
        pipeline: [
          { name: "L1", zhName: "單項", en: "Count every item. Keep those whose count is at least min_sup. That set is L1.", zh: "數每個單項。次數達 min_sup 的留下，就是 L1。" },
          { name: "Join", zhName: "連接", en: "Sort items. Two frequent (k−1)-sets join into a k-candidate only when their first k−2 items are the same.", zh: "項目先排序。兩個頻繁的 (k−1) 集，前 k−2 項相同才合成一個 k 候選。" },
          { name: "Prune", zhName: "剪枝", en: "Drop the candidate if any of its (k−1)-subsets is missing from L(k−1). Do this before counting.", zh: "候選的任一 (k−1) 子集不在上一層，就先丟掉，不用再掃描交易。" },
          { name: "Count", zhName: "計數", en: "Count the survivors. Those still at least min_sup form Lk. Stop when Lk is empty.", zh: "再數剩下的候選。仍然達標的是 Lk。Lk 空了就停。" },
          { name: "Rules", zhName: "出規則", en: "For a frequent itemset I and each nonempty proper subset A, keep A ⇒ I without A when count(I) / count(A) ≥ min_conf.", zh: "對頻繁集 I 的每個非空真子集 A，若 count(I) / count(A) ≥ min_conf，就留下 A ⇒ I\\A。" },
        ],
        cards: [
          { name: "Itemsets", zhName: "集合", en: "Support only falls as an itemset grows. An infrequent set kills every superset. A frequent set has only frequent subsets.", zh: "集合愈大 support 只會跌。不頻繁的集合，超集全部不頻繁。頻繁集的子集一定頻繁。" },
          { name: "Rules", zhName: "規則", en: "Moving an item from the left to the right never raises confidence, because the denominator count(left) can only stay or grow.", zh: "把左邊的項搬到右邊，confidence 不會上升：分母 count(左邊) 只會不變或變大。" },
        ],
        tables: [
          {
            caption: "Four transactions. An itemset is frequent when its count is at least 2.",
            headers: ["TID", "Items"],
            rows: [
              ["1", "a, b, c"],
              ["2", "a, b"],
              ["3", "a, c"],
              ["4", "b, d"],
            ],
          },
          {
            caption: "L1. d is infrequent, so no later candidate may contain d.",
            headers: ["Item", "Count", "Keep"],
            rows: [
              ["a", "3", "yes"],
              ["b", "3", "yes"],
              ["c", "2", "yes"],
              ["d", "1", "no"],
            ],
          },
          {
            caption: "C2 is every pair from L1. {b,c} dies at the count, so it is not in L2.",
            headers: ["Candidate", "Count", "In L2"],
            rows: [
              ["{a,b}", "2 (T1, T2)", "yes"],
              ["{a,c}", "2 (T1, T3)", "yes"],
              ["{b,c}", "1 (T1 only)", "no"],
            ],
          },
          {
            caption: "The only 3-candidate is {a,b,c}. Prune it: {b,c} is not in L2. There is no L3.",
            headers: ["Candidate", "Missing subset", "Action"],
            rows: [["{a,b,c}", "{b,c}", "prune, do not count"]],
          },
          {
            caption: "Rules from L2. Support of each is 2/4. Confidence uses the left-hand count.",
            headers: ["Rule", "Confidence", "Keep at 0.6"],
            rows: [
              ["a ⇒ b", "2/3 ≈ 0.67", "yes"],
              ["b ⇒ a", "2/3 ≈ 0.67", "yes"],
              ["a ⇒ c", "2/3 ≈ 0.67", "yes"],
              ["c ⇒ a", "2/2 = 1", "yes"],
            ],
          },
        ],
      },
      {
        id: "tree",
        title: "決策樹點樣分",
        exam: true,
        figure: "tree",
        paragraphs: [
          "決策樹是一連串是非題。答完一條就去下一條，直到得出類別。課堂用 10 筆 Fraud 數據：Refund（Yes/No）、Marital Status（Single/Married/Divorced）、Taxable Income（連續）、類別 Fraud（3 Yes、7 No）。樹由上而下選屬性，葉節點給類別。抽出來的 if-then 規則要跟樹的路徑。",
          "Nominal 可以一個值一枝，或分組。Ordinal 可以分段，但唔好打亂原有次序。連續屬性要揀一個門檻，變成 ≤ 同 > 兩邊。",
        ],
        tables: [
          {
            caption: "Example path from the fraud split. Married was pure No, so one rule is immediate. 一條路徑就係一條 if-then。",
            headers: ["Path", "Rule"],
            rows: [
              ["Marital = Married", "Fraud = No"],
              ["Marital = Single, then a later test", "keep splitting; do not stop at the root"],
              ["Taxable income, threshold 80k", "income ≤ 80k goes left, income > 80k goes right"],
            ],
          },
        ],
      },
      {
        id: "ig",
        title: "Entropy 同 information gain",
        exam: true,
        paragraphs: [
          "Entropy 量這一堆有幾混。全部同一類就是 0，一半一半就最高。Information gain 是分完之後，混雜下降了幾多。下降最多的問題就放在樹的最上面。Entropy 量不純度：$H = − Σ_{i=1}^{k} p_i log_2(p_i)$。全部同一類則 H = 0。10 筆裡 3 Yes、7 No：$−(0.3 log_2 0.3 + 0.7 log_2 0.7) ≈ −(0.3·(−1.737) + 0.7·(−0.515)) ≈ 0.881$。",
          "$IG(A) = H(parent) − Σ_{c} (|c| / |parent|) H(c)$。愈大表示分完愈純。根節點揀 Marital Status。",
        ],
        tables: [
          {
            caption: "Parent is 10 rows, H ≈ 0.881.",
            headers: ["Split", "Children", "Weighted H", "IG"],
            rows: [
              ["Refund", "Yes: 3 rows, all class No (H = 0). No: 3 Yes and 4 No (H ≈ 0.985).", "0.690", "0.191"],
              ["Marital", "Single: 2 Yes and 2 No (4 rows, H = 1). Married: 0 Yes and 4 No (H = 0). Divorced: 1 Yes and 1 No (2 rows, H = 1).", "0.600", "0.281"],
            ],
          },
        ],
      },
      {
        id: "nb",
        title: "樸素貝葉斯",
        exam: true,
        paragraphs: [
          "目標是後驗 $P(Y|X)$。Bayes：$P(Y|X) = (P(X|Y) P(Y)) / P(X)$。Prior $P(Y)$ 唔睇特徵；likelihood $P(X|Y)$ 是類別已知時見到這堆特徵的概率；$P(X)$ 對所有類別一樣，比較大小時可以不計。",
          "樸素假設：給定類別後特徵獨立，所以給定類別之後，$P(X|Y)$ 是每個 $P(x_i|Y)$ 相乘。比較類別時 P(X) 大家一樣，可以不除。投影片強調它訓練數據可以很少、算得快，但獨立假設往往不成立。",
          "計一次排名（不是 Fraud 表的格數）。10 筆裡 Spam 4、Ham 6。出現 free 的有 3 個 Spam、1 個 Ham。見到 free：Spam 的分數是 $(3/4)·(4/10) = 0.30$，Ham 是 $(1/6)·(6/10) = 0.10$。揀 Spam。",
        ],
      },
      {
        id: "knn",
        title: "kNN 同三種方法的取捨",
        exam: true,
        paragraphs: [
          "kNN 不先背一個公式。新的一點來了，就看離它最近的 k 個舊點多數是哪一類。kNN 是懶惰學習：不先建模型，預測時用距離（Minkowski 家族，包括 Euclidean、Manhattan）搵 k 個最近鄰，用多數類別做決定。",
        ],
        bullets: [
          "決策樹：容易解釋，而且可以並行計算。",
          "kNN：只睇少數鄰居，對 noise 同 outlier 非常敏感。",
          "樸素貝葉斯：數據少都做得，速度快；代價是獨立假設。",
        ],
        tables: [
          {
            caption: "Query (0.2, 0.2), k = 3, Euclidean. The three nearest votes are Y, Y, N, so the prediction is Y. Worked method, not a slide figure.",
            headers: ["Neighbour", "Class", "Distance", "In the k"],
            rows: [
              ["(0, 0)", "Y", "√0.08 ≈ 0.28", "yes"],
              ["(0, 1)", "Y", "√0.68 ≈ 0.82", "yes"],
              ["(1, 0)", "N", "√0.68 ≈ 0.82", "yes"],
              ["(5, 5)", "N", "much larger", "no"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "Support", expr: "count(X ∪ Y) / |D|" },
      { name: "Confidence", expr: "count(X ∪ Y) / count(X)" },
      { name: "Rule confidence", expr: "count(I) / count(A)" },
      { name: "Entropy", expr: "H = − Σ_{i=1}^{k} p_i log_2(p_i)" },
      { name: "Information gain", expr: "IG = H(parent) − Σ_{c} (|c| / |parent|) H(c)" },
      { name: "Bayes", expr: "P(Y|X) = (P(X|Y) P(Y)) / P(X)" },
    ],
    pitfalls: [
      "Confidence 的分母是 count(X)，不是總交易數。同一頻繁集拆出的規則 support 相同。",
      "{a,b,c} 在例子裡要剪掉，因為 {b,c} 不在 L2，不是因為你已經數過它。",
      "IG 要先算 parent entropy，再減加權子節點。Refund 的 0.191 細過 Marital 的 0.281。",
      "log 的底在 entropy 是 2。",
    ],
  },
  {
    id: "4",
    no: 4,
    en: "MapReduce and Hadoop",
    zh: "MapReduce 同 Hadoop",
    blurb: "用 map、shuffle、reduce 表達可以分而治之的大數據工作，避免手寫鎖同失敗處理。",
    threads: ["分散式"],
    revisionNote: "Revision 考 Hadoop 四件套、WordCount，以及男性學生按 year 計平均 GPA 的 MapReduce。",
    sections: [
      {
        id: "hadoop",
        title: "Hadoop 在解決兩件事",
        exam: true,
        paragraphs: [
          "Hadoop 是一組程式，讓很多部普通電腦一起做一件大工作。它要答兩條問題：工作點分，檔案點放。Hadoop 是 Apache 的開源分散式基礎設施，目標是處理同儲存超大數據。兩條主線：點樣分散處理，點樣分散儲存。",
        ],
        bullets: [
          "MapReduce：並行處理。",
          "HDFS：分散儲存。細節在 Lec 5。",
          "YARN：資源同作業排程。",
          "Common：其他組件共用的工具。",
        ],
        tables: [
          {
            caption: "Example. Which piece answers the question. 問邊樣嘢，就搵邊件。",
            headers: ["Question", "Component"],
            rows: [
              ["Sum these keys on 20 machines", "MapReduce"],
              ["Where are the bytes of this file stored?", "HDFS"],
              ["Which machine has free CPU for the job?", "YARN"],
              ["A library every component imports", "Common"],
            ],
          },
        ],
      },
      {
        id: "why",
        title: "點解唔好自己寫並行",
        paragraphs: [
          "自己寫並行，很容易兩個人同時改同一個數，結果少計一次。MapReduce 不准你自己管鎖。你只寫兩段函數，框架負責把相同的 key 送去同一處。Word count 一離開單機就碰到鎖、記憶體、失敗、工人之間點樣分工。MapReduce 把程式收成兩段純函數，中間的排序、分組、重試由框架做。Google 當年用它做大量索引類工作；這門課用它做大數據程式的基本抽象。",
          "適合的問題是可以分而治之、用鍵把相同物件送到同一部 reducer 的工作。",
        ],
        tables: [
          {
            caption: "Example. Two workers both count the word “a”. Hand-written shared memory loses a count. MapReduce does not. 自己寫鎖會丟數。",
            headers: ["Way", "What happens", "Final count of a"],
            rows: [
              ["Shared counter", "both read 0, both write 1", "1, one update is lost"],
              ["MapReduce", "each emits (a, 1); reduce sums the list", "2"],
            ],
          },
        ],
      },
      {
        id: "model",
        title: "Map、Shuffle、Reduce",
        exam: true,
        paragraphs: [
          "把工作想成三步。Map 每人讀自己的一份，寫下 (關鍵字, 數值)。Shuffle 把相同關鍵字搬到一起。Reduce 只看見一個關鍵字和它的一列數值，然後把它們總結。",
        ],
        pipeline: [
          { name: "Map", zhName: "映射", en: "Read one split and emit zero or more (key, value) pairs. Mappers ignore each other.", zh: "讀一份輸入，吐出零個或多個 (key, value)。Mapper 之間互不理會。" },
          { name: "Shuffle", zhName: "洗牌", en: "Group by key. Values that share a key become one list for one reducer.", zh: "按 key 分組。相同 key 的 value 變成一個列表，送到同一個 reducer。" },
          { name: "Reduce", zhName: "彙總", en: "Aggregate that list and write the output.", zh: "對一個 key 同它的 value 列表做聚合，再輸出。" },
        ],
        code: {
          title: "Word count",
          text: "Map:    每個詞 w → emit(w, 1)\nReduce: 對同一個 w，把所有 1 相加 → emit(w, 總數)",
        },
        tables: [
          {
            caption: "Input line “a b a”. Trace the pairs. The reducer never sees a word that belongs to another key.",
            headers: ["Stage", "What you write down"],
            rows: [
              ["Map", "(a, 1), (b, 1), (a, 1)"],
              ["Shuffle", "a → [1, 1]; b → [1]"],
              ["Reduce", "(a, 2), (b, 1)"],
            ],
          },
        ],
      },
      {
        id: "sql",
        title: "課堂 SQL：男性按年份的平均 GPA",
        exam: true,
        paragraphs: [
          "這條 SQL 是用來練習 MapReduce 怎麼對應 WHERE 同 GROUP BY，不是叫你在考試寫 SQL。表 Student(id, name, year, gpa, gender)，10TB。查詢是 SELECT year, AVG(gpa) FROM Student WHERE gender = 'Male' GROUP BY year。過濾放在 map，聚合放在 reduce。",
        ],
        code: {
          title: "MapReduce sketch",
          text: "Map(key, row):\n  if gender == Male:\n    emit(year, gpa)\n\nReduce(year, gpas):\n  avg = sum(gpas) / count(gpas)\n  emit(year, avg)",
        },
        tables: [
          {
            caption: "Example. Four students. The female row is dropped in map, so it never enters the 2024 average. 女學生唔會入 reducer。",
            headers: ["Row", "Map emits", "Reduce"],
            rows: [
              ["2024, Male, 3.0", "(2024, 3.0)", "2024 sees 3.0 and 4.0"],
              ["2024, Male, 4.0", "(2024, 4.0)", "avg = 7/2 = 3.5"],
              ["2024, Female, 3.5", "nothing", "ignored"],
              ["2025, Male, 2.0", "(2025, 2.0)", "avg = 2.0"],
            ],
          },
        ],
      },
      {
        id: "limit",
        title: "限制",
        paragraphs: [
          "MapReduce 適合「掃一次、總結一次」。如果同一個數據要反覆掃很多輪，每輪都要寫碟，就會很慢，也不適合要立刻回答的查詢。每輪 map 同 reduce 之間通常要落地，迭代算法（例如很多圖算法、重複的梯度下降）會很貴。它亦不是低延遲查詢引擎。表達能力被 key-value 聚合限制住，所以先有後面的 Spark。",
        ],
        tables: [
          {
            caption: "Example. k-means for 4 iterations is 4 full jobs, each writing the new centres to disk. A page that must answer in 50 ms cannot wait for that. 迭代要落碟，就唔係即時查詢。",
            headers: ["Iteration", "Disk write between map and reduce"],
            rows: [
              ["1", "yes"],
              ["2", "yes"],
              ["3", "yes"],
              ["4", "yes, four scans of the same points"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "Word count", expr: "map: (w → 1) ; reduce: sum" },
      { name: "Group average", expr: "map filters and emits (group, value); reduce averages" },
    ],
    pitfalls: [
      "WHERE 放 map，GROUP BY 的鍵就是 emit 的 key，AVG 放 reduce。",
      "唔好在 map 裡就計算全局平均，因為一個 mapper 睇唔到全部男性。",
    ],
  },
  {
    id: "5",
    no: 5,
    en: "HDFS and Spark",
    zh: "HDFS 同 Spark",
    blurb: "塊、三副本、NameNode；然後用 RDD 的 lineage 同懶惰轉換取代反覆落碟。",
    threads: ["分散式", "儲存"],
    revisionNote: "Revision 有 HDFS 同副本示意。Spark 本身在 revision 大綱裡著墨較少，但 Lec 5 後半是考試範圍。",
    sections: [
      {
        id: "whyhdfs",
        title: "儲存點解要分散",
        paragraphs: [
          "一部電腦的硬碟會壞。檔案若只有一份，壞了就沒有了。HDFS 把大檔切成固定大小的塊，每塊複製幾份，放在不同的機器。機器會壞，這是常態，不是例外。HDFS 用普通機器，把大檔切塊、複製，讓單一磁碟或單一節點壞掉時檔案仍在。",
        ],
        tables: [
          {
            caption: "Example. One block, two copies. Disk 2 dies at noon. The file is still readable from disk 1. 一部機壞，檔案仲在。",
            headers: ["Time", "Disk 1", "Disk 2", "Can you read the block?"],
            rows: [
              ["10:00", "copy A", "copy A", "yes"],
              ["12:00", "copy A", "dead", "yes, from disk 1"],
            ],
          },
        ],
      },
      {
        id: "block",
        title: "塊同副本放置",
        exam: true,
        figure: "hdfs",
        paragraphs: [
          "塊是檔案被切開之後的一片。這科的預設是 64MB，不是你在別處見到的 128MB。每一塊預設有 3 個副本，而且故意不要放在同一個機架，免得整個機架停電就三份一起沒有。投影片寫的預設塊大小是 64MB（可設定）。每個塊有多個 replica，預設 replication factor = 3。",
          "三副本的 rack-aware 放法：一個在本地 rack 的某節點，一個在另一個 rack，第三個在那個遠端 rack 的另一個節點。第 4 個及以後隨機。客戶端讀最近的副本，減少跨 rack 流量。",
        ],
        tables: [
          {
            caption: "Example. A 150 MB file with 64 MB blocks is three blocks: 64 + 64 + 22. Block 0’s three copies. 150MB 切三塊。",
            headers: ["Copy", "Where"],
            rows: [
              ["1", "rack A, node 1 (local)"],
              ["2", "rack B, node 4"],
              ["3", "rack B, node 5 (same remote rack, different node)"],
            ],
          },
        ],
      },
      {
        id: "roles",
        title: "NameNode、DataNode、Secondary NameNode",
        exam: true,
        paragraphs: [
          "NameNode 像目錄，只知道「這個檔由哪些塊組成、塊在哪幾部機」。它不存放檔案內容。DataNode 才存放那些塊。Secondary NameNode 只是定期幫目錄做備份整理，不是壞了就立刻接手的替補。",
        ],
        bullets: [
          "NameNode 是 master，只存 metadata：檔案由哪些塊組成、塊在哪些 DataNode。它不存檔案內容。",
          "DataNode 是 slave，存塊本身，用 heartbeat 報活。心跳停了就當節點壞掉，複製引擎再補副本。",
          "Secondary NameNode 定期把 FsImage 同 EditLog 合併，再傳回 NameNode，縮短重啟時重放 EditLog 的時間。它可以提供一份副本，但不是最新狀態，亦不是即時接管的熱備。",
        ],
        tables: [
          {
            caption: "Example. The client asks “where is block 2 of /data/a?”. 問邊個，邊個答。",
            headers: ["Who", "Answer"],
            rows: [
              ["NameNode", "DataNodes 4 and 9, no file bytes"],
              ["DataNode 4", "the 64 MB itself"],
              ["Secondary NameNode", "a checkpoint from an hour ago, not a live takeover"],
            ],
          },
        ],
      },
      {
        id: "rw",
        title: "讀寫、本地性、失敗",
        paragraphs: [
          "讀的時候客戶端先問 NameNode 塊的位置，再直接同 DataNode 傳數據，內容不經過 NameNode。寫亦是先向 NameNode 拿安排，再沿副本管道寫。",
          "MapReduce 跑在 HDFS 上時會盡量把 map 派到塊所在的節點（locality）。負載不均時，已經完成的任務可以開冗餘執行去追上落後的工人。失敗靠重新執行，而不是靠你自己寫鎖。",
        ],
        pipeline: [
          { name: "Ask", zhName: "問位置", en: "The client asks the NameNode which DataNodes hold the block.", zh: "客戶端問 NameNode 這個塊在哪些 DataNode。" },
          { name: "Read", zhName: "直接讀", en: "Bytes come from the nearest DataNode. File bytes do not pass through the NameNode.", zh: "位元組從最近的 DataNode 來。檔案內容不經過 NameNode。" },
          { name: "Retry", zhName: "換副本", en: "If that DataNode fails, read another replica of the same block.", zh: "這個 DataNode 壞了，就改讀同一個塊的另一個副本。" },
        ],
      },
      {
        id: "spark",
        title: "Spark：RDD、窄轉換、寬轉換、action",
        exam: true,
        paragraphs: [
          "Spark 是為了「同一份數據要算很多輪」。它盡量把數據留在記憶體，不用每輪都寫回磁碟。記憶體不夠仍然可以寫一部分到碟。RDD 是一份不可改、已經切開、分散在多部機的數據。丟了一片就按配方重算，而不是事先複製每一步的結果。Spark 把資料留在記憶體，迭代工作不用每步寫回磁碟。記憶體不夠時，一個分割仍然可以 spill 到碟，唔好讀成永不落碟。RDD 不可變、分散、有分割。失敗時用 lineage 重算，而不是每步複製結果。",
          "Action 先觸發 DAG：count、collect、take/show、saveAsTextFile。DataFrame 是帶欄位的更高層 API。",
        ],
        cards: [
          { name: "Narrow", zhName: "窄", en: "map and filter do not move equal keys together.", zh: "map、filter 唔使把相同 key 搬到一起。" },
          { name: "Wide", zhName: "寬", en: "groupByKey and reduceByKey shuffle.", zh: "groupByKey、reduceByKey 要 shuffle。" },
        ],
        tables: [
          {
            caption: "Name the stage before you name the speed. An action is what makes the DAG run.",
            headers: ["Call", "Kind", "Moves data across partitions?"],
            rows: [
              ["map, filter", "narrow transformation", "no"],
              ["reduceByKey, groupByKey", "wide transformation", "yes, a shuffle"],
              ["count, collect, saveAsTextFile", "action", "runs the recorded DAG"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "HDFS defaults", expr: "block 64MB, replication factor 3" },
      { name: "Three replicas", expr: "1 on the local rack + 2 on a remote rack (different nodes)" },
      { name: "RDD", expr: "immutable + distributed + recompute from lineage" },
      { name: "Lazy", expr: "transformations are recorded; an action runs the DAG" },
    ],
    pitfalls: [
      "Secondary NameNode 不是熱備援，合併完的映像可以落後。",
      "groupByKey 是 transformation，唔是 action。collect 先是 action。",
      "塊大小跟這份投影片寫 64MB，唔好背成現時 Hadoop 常見的 128MB。",
    ],
  },
  {
    id: "6",
    no: 6,
    en: "Neural Networks",
    zh: "神經網路",
    blurb: "由線性神經元到 sigmoid、softmax、反向傳播，再到 CNN、GAN 同過擬合。",
    threads: ["優化", "分類"],
    revisionNote: "Revision 停在 logistic neuron、MSE，以及一層網絡點樣對 w 做梯度。",
    sections: [
      {
        id: "neuron",
        title: "線性神經元同 logistic neuron",
        exam: true,
        figures: ["sigmoid", "xnor"],
        paragraphs: [
          "一個神經元是一個很小的計算單位：把輸入乘上權重，加起來，再決定輸出。線性版本的輸出是一條直線，所以只分得開一條直線分得開的類別。一個神經元吃向量 x（常常再加一維常數 1 做偏置），參數是 θ 或 w。線性輸出 h = w · x，只能做線性可分的決定。",
          "Logistic neuron 在外面套 sigmoid：$h = 1 / (1 + e^{(−z)})$，$z = w · x$。底是 $e ≈ 2.718$。輸出落在 (0, 1)，可以當成二元分類的概率。AND、OR 可以用一條直線分開；XNOR 不行，所以要多層先可以組合出非線性。",
        ],
        tables: [
          {
            caption: "Example. Bias w0 = −1, w1 = 0.5, x1 = 2, and the constant input x0 = 1. z = −1 + 0.5×2 = 0, so h = 0.5. XNOR cannot be that one line. 一層直線分唔到 XNOR。",
            headers: ["Input", "XNOR label", "One straight cut"],
            rows: [
              ["(0, 0)", "1", "same side as (1, 1)"],
              ["(0, 1)", "0", "the other side"],
              ["(1, 0)", "0", "the other side"],
              ["(1, 1)", "1", "no single line keeps both 1s together and both 0s out"],
            ],
          },
        ],
      },
      {
        id: "multi",
        title: "多層同 softmax",
        exam: true,
        figures: ["softmax"],
        paragraphs: [
          "一層不夠時就疊多層。前一層的輸出變成下一層的輸入，這樣就可以組合出彎曲的決定。多過兩個類別時，最後一層先給每個類別一個分數，再用 softmax 把分數變成加起來等於 1 的概率。多層網絡：前一層的啟動值是下一層的輸入。多類分類時，最後一層 k 個分數 a，用 softmax 變成概率。",
          "$s_i = exp(a_i) / Σ_{j=1}^{k} exp(a_j)$。分母保證 k 個數加總是 1。如果某個 $a_i$ 遠大於其他，對應概率趨向 1。",
        ],
        tables: [
          {
            caption: "Example. Two class scores a = (0, 2). e^0 = 1, e^2 ≈ 7.389, sum ≈ 8.389. Class B ≈ 0.881 is this probability, not σ(2) and not the fraud entropy. 三個 0.881 是不同的量。",
            headers: ["Class", "Score", "Probability"],
            rows: [
              ["A", "0", "1 / 8.389 ≈ 0.119"],
              ["B", "2", "7.389 / 8.389 ≈ 0.881"],
              ["Sum", "", "1"],
            ],
          },
        ],
      },
      {
        id: "loss",
        title: "兩種 cost",
        exam: true,
        figures: ["costs"],
        paragraphs: [
          "Cost 是「預測離正確答案有幾遠」。訓練就是改權重，令這個數變小。MSE 直接量數字差了幾多。Cross-entropy 用在分類：正確那一類的概率愈低，損失愈大。這裡的 log 是自然對數 ln，不是 entropy 的 log₂。",
        ],
        bullets: [
          "MSE：$L = (1/2) Σ_{i=1}^{m} (h_i − y_i)^2$。預測愈貼近標籤，損失愈小。分類也可以用。",
          "Cross-entropy：$L = − Σ_{i=1}^{k} y_i ln(h_i)$。one-hot 標籤只有一維是 1，所以就是 −ln(正確類的概率)。正確類概率愈低，損失愈大。底是自然對數，不是 entropy 那個 log₂。−ln(0.8) ≈ 0.223；−log₂(0.8) ≈ 0.322。",
          "訓練就是改 θ，令 cost 下降。",
        ],
        tables: [
          {
            caption: "Numbers you should be able to recompute. Sigmoid uses e ≈ 2.718. Softmax of scores (2, 1). Cross-entropy of a correct-class probability 0.8.",
            headers: ["Quantity", "Plug-in", "Value"],
            rows: [
              ["σ(0)", "1 / (1 + e^0)", "0.5"],
              ["σ(2), sigmoid, not the fraud entropy", "1 / (1 + e^(−2))", "≈ 0.881"],
              ["softmax of 2", "e^2 / (e^2 + e) ≈ 7.389 / 10.107", "≈ 0.731"],
              ["softmax of 1", "e / (e^2 + e)", "≈ 0.269"],
              ["cross-entropy", "−ln(0.8), natural log, not log₂", "≈ 0.223"],
            ],
          },
          {
            caption: "One gradient step. One example, x = 2, y = 4, θ0 = 0, θ1 = 0, α = 0.1. h = 0, so h − y = −4. Update both parameters from these old values.",
            headers: ["Parameter", "Update", "New value"],
            rows: [
              ["θ0", "0 − 0.1 × (−4)", "0.4"],
              ["θ1", "0 − 0.1 × (−4) × 2", "0.8"],
              ["next h", "0.4 + 0.8 × 2", "2, closer to 4"],
            ],
          },
          {
            caption: "One 3×3 convolution at the single position where the window fits. Each output is a multiply-add, then the window would step by the stride.",
            headers: ["Input window", "Filter", "Output"],
            rows: [["1 2 0 / 0 1 3 / 2 0 1", "1 0 0 / 0 1 0 / 0 0 1", "1×1 + 1×1 + 1×1 = 3"]],
          },
        ],
      },
      {
        id: "bp",
        title: "梯度下降同反向傳播",
        exam: true,
        figures: ["chain"],
        paragraphs: [
          "你知道 cost 要變小，但權重有很多個。梯度告訴你每個權重應該加一點還是減一點。學習率 α 是每次改多大幅度。反向傳播只是用鏈鎖規則，由輸出一層一層乘回去。最簡單的一層：$z = w_0 + w_1 x$，$a = f(z)$，J 是 a 同 y 的 cost。更新 $w := w − α ∂J/∂w$。α 是學習率。",
          "J 是複合函數，梯度要用鏈鎖規則：先對損失對 a 的導數，再乘啟動函數對 z 的導數，再乘 z 對該權重的導數。多層時由輸出層逐層乘回去，這就是 backprop。多個訓練例子就把梯度累積或平均。",
        ],
        tables: [
          {
            caption: "Example. One unit, z = 0 so a = sigmoid(0) = 0.5, label y = 1, x = 2, α = 0.1. J = ½(a−y)². 三個導數乘埋先更新 w。",
            headers: ["Factor", "Value", "Why"],
            rows: [
              ["∂J/∂a", "0.5 − 1 = −0.5", "MSE without the ½ after differentiating"],
              ["σ'(z)", "0.5 × 0.5 = 0.25", "sigmoid derivative a(1−a)"],
              ["∂z/∂w", "2", "this weight multiplies x"],
              ["∂J/∂w", "−0.5 × 0.25 × 2 = −0.25", "chain rule"],
              ["new w", "0 − 0.1 × (−0.25) = 0.025", "step moves toward the label 1"],
            ],
          },
        ],
      },
      {
        id: "cnn",
        title: "影像：卷積同池化",
        figures: ["pool"],
        paragraphs: [
          "影像如果每個像素都連到每一個輸出，權重會多到不切實際。卷積只用一個小窗口在畫面上滑，每一步做乘法再相加。池化再把一小格收成一個數，畫面變小，計算也變少。全連接用在影像上參數太多。卷積層只把每個輸出接上局部區域：一個小濾波器（課堂例子 3×3）在輸入上滑動，每步做對應位置相乘再相加。Stride 是每次滑幾多個像素。",
          "池化在每張 activation map 上獨立做，把表示變小。常用 max pooling 同 average pooling，亦可以加快訓練。",
        ],
        tables: [
          {
            caption: "Example. A 2×2 window. Max keeps the strongest pixel, average keeps the mean. 池化唔使學參數。",
            headers: ["Window", "Max pool", "Average pool"],
            rows: [["1  3 / 2  0", "3", "(1+3+2+0)/4 = 1.5"]],
          },
        ],
      },
      {
        id: "gan",
        title: "GAN 同擬合",
        figures: ["ganfight"],
        paragraphs: [
          "GAN 是兩個人對著幹。一個人製造假樣本，另一個人分辨真假。製造的人想騙過分辨的人，分辨的人想識破。GAN 是一個 min-max 博弈：generator 製造樣本，discriminator 分辨真假。平衡用 Nash equilibrium 理解。GPT 同 diffusion 在附近幾頁，是其他生成模型，不是 GAN，亦不是計算題。",
        ],
        cards: [
          { name: "Underfit", zhName: "欠擬合", en: "The slide lists more data, or a higher-capacity model. Outside this course, more data is more often the remedy for high variance. In the exam, follow the slide.", zh: "投影片寫更多數據，或者更有容量的模型。課程以外，更多數據較常用來處理高 variance。考試跟投影片。" },
          { name: "Overfit", zhName: "過擬合", en: "Feature selection drops useless features. Regularization keeps them but shrinks the parameters.", zh: "Feature selection 丟掉沒用的特徵。Regularization 保留特徵，但把參數壓小。" },
        ],
        tables: [
          {
            caption: "Example. Discriminator scores: real photo 0.9, generated photo 0.2. 一邊想升，一邊想降。",
            headers: ["Player", "What it wants on this step"],
            rows: [
              ["Discriminator", "push 0.9 toward 1 and 0.2 toward 0"],
              ["Generator", "push its own 0.2 upward so the fake looks real"],
              ["Underfit", "a straight line on a U-shaped cloud, training error stays high"],
              ["Overfit", "a curve through 5 noisy points, training error 0, the next point is wrong"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "Sigmoid", expr: "σ(z) = 1 / (1 + e^{(−z)})" },
      { name: "Softmax", expr: "s_i = exp(a_i) / Σ_{j=1}^{k} exp(a_j)" },
      { name: "MSE", expr: "L = (1/2) Σ_{i=1}^{m} (h_i − y_i)^2" },
      { name: "Cross-entropy", expr: "L = − Σ_{i=1}^{k} y_i ln(h_i)" },
      { name: "Gradient step", expr: "w := w − α ∂J/∂w" },
    ],
    pitfalls: [
      "Softmax 的分母是所有類別，不是只同最大的比。",
      "Underfitting 的投影片寫 more data 同 more powerful model；overfitting 先是 feature selection 同 regularization。",
      "XNOR 不是線性可分，一層線性神經元做不到。",
    ],
  },
];
