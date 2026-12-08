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
          "投影片的練習用同一條 query (1, 1, 1, 0, 1)，再算尚未乘 TF-IDF 的 Document 2 (1, 0, 1, 0, 1) 和 Document 3 (0, 1, 2, 1, 0)。Doc 2 的內積是 1+0+1+0+1 = 3，長度是 √3，cosine = 3/(2√3) = √3/2 ≈ 0.866。Doc 3 的內積是 0+1+2+0+0 = 3，長度是 √6，cosine = 3/(2√6) ≈ 0.612。原始次數下 Doc 2 的 0.866 高過 Doc 1 的 0.756。乘完 TF-IDF 之後排名反過來，Doc 1 先變成 0.866。兩題不要用同一組答案。",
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
          {
            caption: "Slide exercise, still raw counts, not TF-IDF. Query (1, 1, 1, 0, 1), |q| = 2. Doc 2 ranks above Doc 1 until IDF is applied.",
            headers: ["Document", "Vector", "Dot", "Length", "Cosine"],
            rows: [
              ["1", "(1, 1, 5, 0, 1)", "8", "√28 ≈ 5.29", "8/(2×5.29) ≈ 0.756"],
              ["2", "(1, 0, 1, 0, 1)", "3", "√3 ≈ 1.732", "3/(2√3) ≈ 0.866"],
              ["3", "(0, 1, 2, 1, 0)", "3", "√6 ≈ 2.449", "3/(2√6) ≈ 0.612"],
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
          "投影片的 centroid 練習是三個三維向量，不是上面那兩個二維點。x1 = (2, 6, 1)，x2 = (3, 9, 4)，x3 = (8, 3, 7)。每一維自己平均：(2+3+8)/3 = 13/3 ≈ 4.333，(6+9+3)/3 = 6，(1+4+7)/3 = 4。中心是 (13/3, 6, 4)。它不必等於資料庫裡任何一個點。",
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
          {
            caption: "Slide exercise. Three vectors, one mean per coordinate. The centre is not one of the three points.",
            headers: ["Coordinate", "Sum", "Divide by 3"],
            rows: [
              ["first", "2+3+8 = 13", "13/3 ≈ 4.333"],
              ["second", "6+9+3 = 18", "6"],
              ["third", "1+4+7 = 12", "4"],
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
          "投影片另有一題。點的座標在圖上，沒有印成數字表，但處理結果印了出來。MinPts = 4，Eps = 2。次序是先處理 z，再開 y，然後 r、s、p、t，最後 u。結果只有一簇 {z, y, r, s, p, t}。Core 是 y 和 s。Border 是 z、r、p、t。Outlier 只有 u。下面直線上的 0、1、1.2、8 是另一組，用來自己數鄰域，不是這張圖。",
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
          {
            caption: "Slide result, MinPts = 4 and Eps = 2. The picture is not printed as coordinates. These are the labels the slide writes down.",
            headers: ["Role", "Points"],
            rows: [
              ["Cluster", "{z, y, r, s, p, t}"],
              ["Core", "y, s"],
              ["Border", "z, r, p, t"],
              ["Outlier", "u"],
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
          "投影片的 single-link 有六點：p1 (0.40, 0.53)，p2 (0.22, 0.38)，p3 (0.35, 0.32)，p4 (0.26, 0.19)，p5 (0.08, 0.41)，p6 (0.45, 0.30)。距離矩陣最小的一格是 C3 對 C6，0.11，先合併。下一步最小是 C2 對 C5，0.14。然後 {C3,C6} 對 {C2,C5} 是 0.15。C4 再以 0.15 加入那一堆。最後 C1 以 0.22 併入。下面 A、B、C、D 是另一組，用來對四種 linkage，不是這六點。",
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
          {
            caption: "Slide single-link on six points. Each height is the nearest cross-pair at that step. 0.11 is C3–C6. The A–B / C–D table above is a different example.",
            headers: ["Step", "Merge", "Height"],
            rows: [
              ["1", "C3 with C6", "0.11"],
              ["2", "C2 with C5", "0.14"],
              ["3", "{C3,C6} with {C2,C5}", "0.15"],
              ["4", "C4 into that cluster", "0.15"],
              ["5", "C1 last", "0.22"],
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
      "原始次數的 cosine，Doc 2 ≈ 0.866 高過 Doc 1 ≈ 0.756。TF-IDF 之後 Doc 1 才變成最高的 0.866。",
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
          "投影片自己那張表用項目 1 到 5，最小次數也是 2，所以 min support = 2/4 = 0.5。單項次數：{1} 是 2，{2} 是 3，{3} 是 3，{4} 是 1，{5} 是 3。{4} 不夠，以後任何包含 4 的組合都不用數。兩項裡夠 2 次的是 {1,3}、{2,3}、{2,5}、{3,5}。{1,2} 和 {1,5} 只有 1 次，丟掉。三項裡投影片數到的是 {2,3,5}，次數 2。另一題：若頻繁二項只有 {AB}、{AD}、{BF}、{BD}、{DF}，{ADF} 不能頻繁，因為 {AF} 不在那張表。頻繁集的每個子集都必須頻繁。",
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
          {
            caption: "Slide Apriori counts. Items 1 to 5, minimum count 2, so minimum support is 2/4 = 0.5. {4} dies at the first pass.",
            headers: ["Itemset", "Count", "Keep"],
            rows: [
              ["{1}, {2}, {3}, {4}, {5}", "2, 3, 3, 1, 3", "drop {4}"],
              ["{1,2}, {1,3}, {1,5}", "1, 2, 1", "keep only {1,3}"],
              ["{2,3}, {2,5}, {3,5}", "2, 3, 2", "keep all three"],
              ["{2,3,5}", "2", "the 3-itemset the slide counts"],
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
    blurb: "由一個加權和開始。AND 用 −30、20、20。兩層疊出 XNOR。然後 softmax、兩種 cost、鏈鎖規則、10 億個卷積權重，同 GAN 的損失。",
    threads: ["優化", "分類"],
    revisionNote: "Revision 停在 logistic neuron、MSE，以及一層網絡點樣對 w 做梯度。AND 的四格要會代。",
    sections: [
      {
        id: "neuron",
        title: "一個神經元：門檻、AND、sigmoid",
        exam: true,
        figures: ["sigmoid"],
        paragraphs: [
          "一個神經元只做一件算術。每個輸入乘自己的權重，全部加起來，再加上一個偏置，這個和叫 z。舊寫法是「加權和 ≥ −b 才輸出 1」。b 可以改寫成一條永遠等於 1 的輸入上的權重 w0，所以不用另外留一個門檻。輸出的規則就變成：a = 1 若 w·x ≥ 0，否則 a = 0。一層這樣的直線，只分得開一條直線分得開的兩類。",
          "課堂的 AND 就是把數字代進這條式。兩個輸入 x1、x2 只會是 0 或 1。權重 w1 = 20、w2 = 20，偏置 w0 = −30。所以每一格都先算 z = −30 + 20 x1 + 20 x2。四格要逐個代入，不要背結果。",
          "(0, 0)：z = −30。(0, 1) 和 (1, 0)：z = −30 + 20 = −10。(1, 1)：z = −30 + 20 + 20 = 10。用門檻來讀，z 是負就輸出 0，z 是正就輸出 1，所以只有 (1, 1) 是 1。兩個輸入都要是 1 才輸出 1，這就是 AND。",
          "Logistic neuron 不把 z 直接砍成 0 或 1。它套上 sigmoid：σ(z) = 1 / (1 + e^{−z})，e ≈ 2.71828。σ(0) = 1/(1+1) = 0.5。z 很大時接近 1，z 很負時接近 0，所以可以讀成「是這一類的概率」。e^{10} ≈ 22026，因此 σ(10) = 1/(1 + 1/22026) ≈ 0.99995，σ(−10) ≈ 1/22026 ≈ 0.000045。σ(−30) 更接近 0。投影片因此把這四格寫成 ≈0 和 ≈1。",
        ],
        tables: [
          {
            caption: "Slide weights for AND. w0 = −30, w1 = 20, w2 = 20. z = −30 + 20 x1 + 20 x2. 四格都係代入，不是背。",
            headers: ["x1", "x2", "z", "σ(z)", "Slide writes"],
            rows: [
              ["0", "0", "−30", "≈ 0", "g(−30) ≈ 0"],
              ["0", "1", "−10", "≈ 0.000045", "g(−10) ≈ 0"],
              ["1", "0", "−10", "≈ 0.000045", "g(−10) ≈ 0"],
              ["1", "1", "10", "≈ 0.99995", "g(10) ≈ 1"],
            ],
          },
        ],
      },
      {
        id: "xnor",
        title: "OR 的問號，同兩層點樣做出 XNOR",
        exam: true,
        figures: ["xnor"],
        paragraphs: [
          "OR 的目標是 (0,0)→0，其餘三格→1。投影片把三個權重留成問號，沒有印出數字。下面一組做得到，但不要當成投影片的答案：w0 = −10，w1 = 20，w2 = 20，z = −10 + 20 x1 + 20 x2。(0,0) 得 −10，其餘三格是 10 或 30。套 sigmoid 之後分別接近 0 和 1。",
          "XNOR 的目標在對角：(0,0)→1，(0,1)→0，(1,0)→0，(1,1)→1。兩個 1 各佔一個角。任何一條直線若把這兩個 1 留在同一邊，就一定把一個 0 也圈進來。所以一個線性神經元做不到 XNOR。圖上的虛線只是在說「一刀切不開」。",
          "多一層就可以。隱藏層兩個神經元，再加一個輸出。a1 就是上面的 AND：偏置 −30，兩個權重 20、20。a2 只在兩個輸入都是 0 時為 1：偏置 +10，兩個權重 −20、−20，z2 = 10 − 20 x1 − 20 x2。輸出把 a1 和 a2 做 OR：偏置 −10，兩個權重 20、20，zh = −10 + 20 a1 + 20 a2。表上的 0 和 1 是看 z 正還是負。同一組 z 若走 sigmoid，±10 和 ±30 只是非常接近 0 或 1。",
          "先把 (0,0) 走完，其餘三行用同一條式自己算，再對表。z1 = −30 + 20×0 + 20×0 = −30，所以 a1 = 0。z2 = 10 − 0 − 0 = 10，所以 a2 = 1。zh = −10 + 20×0 + 20×1 = 10，所以 h = 1。XNOR 在 (0,0) 的標籤也是 1。",
        ],
        pipeline: [
          { name: "a1", zhName: "AND", en: "z1 = −30 + 20 x1 + 20 x2. This hidden unit is 1 only when both inputs are 1.", zh: "z1 = −30 + 20 x1 + 20 x2。兩個輸入都是 1 才是 1。" },
          { name: "a2", zhName: "兩個都是 0", en: "z2 = 10 − 20 x1 − 20 x2. This hidden unit is 1 only when both inputs are 0.", zh: "z2 = 10 − 20 x1 − 20 x2。兩個輸入都是 0 才是 1。" },
          { name: "h", zhName: "OR", en: "zh = −10 + 20 a1 + 20 a2. The output is 1 when a1 or a2 is 1. That is XNOR of the original inputs.", zh: "zh = −10 + 20 a1 + 20 a2。a1 或 a2 是 1，輸出就是 1。對原來的輸入來說這就是 XNOR。" },
        ],
        tables: [
          {
            caption: "A working OR, not printed on the slide. The slide leaves the three weights as question marks. w0 = −10, w1 = w2 = 20.",
            headers: ["x1", "x2", "z", "About σ(z)", "Target"],
            rows: [
              ["0", "0", "−10", "≈ 0", "0"],
              ["0", "1", "10", "≈ 1", "1"],
              ["1", "0", "10", "≈ 1", "1"],
              ["1", "1", "30", "≈ 1", "1"],
            ],
          },
          {
            caption: "Slide network for XNOR. a1, a2, and h are 1 when their z is ≥ 0. Sigmoid of these z values is only a rounding away from 0 or 1.",
            headers: ["x1", "x2", "z1", "a1", "z2", "a2", "zh", "h"],
            rows: [
              ["0", "0", "−30", "0", "10", "1", "10", "1"],
              ["0", "1", "−10", "0", "−10", "0", "−10", "0"],
              ["1", "0", "−10", "0", "−10", "0", "−10", "0"],
              ["1", "1", "10", "1", "−30", "0", "10", "1"],
            ],
          },
        ],
      },
      {
        id: "multi",
        title: "層的符號，同 softmax",
        exam: true,
        figures: ["softmax"],
        paragraphs: [
          "層的符號只是在說「第幾層、第幾個輸出」。a_i^{(j)} 是第 j 層第 i 個神經元的輸出。箭嘴上的權重，是上一層那個輸出乘完之後加進這個 z。每個神經元的算法都和 AND 一樣：z = 偏置 + Σ 權重 × 上一層輸出，然後再過啟動函數。先會算，再理會下標。",
          "矩陣是同一件事寫成一行。輸入前面補一個 1，給偏置用。a^{(1)} = f(W^{(1)} x)。進下一層之前再補一個 1，a^{(2)} = f(W^{(2)} a^{(1)})。整個網絡就是外層函數包住內層函數。用 AND 的一格對一下：x = (1, 0, 1)，權重 (−30, 20, 20)，z = −30 + 0 + 20 = −10。這就是 (x1, x2) = (0, 1) 那一格。",
          "多過兩個類別時，最後一層每個類別一個分數，預測取最大的那個。投影片畫了 0.2、0.1、0.05、0.3，問 which class。最大是 0.3，所以選對應那一類。四個數加起來是 0.65，不是 1，所以它們還沒有變成概率。",
          "Softmax 才把分數變成加總為 1 的概率。s_i = e^{a_i} / Σ_j e^{a_j}。示範用分數 (0, 2)，不是投影片那四個數：e^0 = 1，e^2 ≈ 7.389，分母 ≈ 8.389，概率約 0.119 和 0.881。較大那個在代數上等於 σ(2) = 1/(1+e^{−2})，因為 e^2 / (1 + e^2) 就是 sigmoid。它不是 Lec 3 詐騙 entropy 的 0.881。同一個數字，三個來源，不要寫成同一題。",
        ],
        tables: [
          {
            caption: "Worked softmax of scores (0, 2), not the slide’s four numbers. The 0.881 equals σ(2). The fraud entropy is a different 0.881.",
            headers: ["Class", "Score a", "e^a", "Probability"],
            rows: [
              ["A", "0", "1", "1 / 8.389 ≈ 0.119"],
              ["B", "2", "≈ 7.389", "7.389 / 8.389 ≈ 0.881"],
              ["Sum", "", "≈ 8.389", "1"],
            ],
          },
        ],
      },
      {
        id: "loss",
        title: "MSE 同 cross-entropy",
        exam: true,
        figures: ["costs"],
        paragraphs: [
          "向前算完，你有預測 h 和正確答案 y。Cost 是一個數字，錯得愈遠愈大。訓練只做一件事：改權重，令這個數字變小。分類可以用下面任何一條。兩條式算出來的數不一樣，不要填進同一格。",
          "MSE 的投影片寫 L = (1/2) Σ_j (h_j − y_j)^2。前面的 1/2 是為了求導時和後面的 2 抵消。例：y = (1, 0)，h = (0.8, 0.2)。兩項誤差是 −0.2 和 0.2，平方和是 0.04 + 0.04 = 0.08，再乘 1/2 得 0.04。若 h 正好是 (1, 0)，L = 0。",
          "Cross-entropy 的投影片寫 L = −Σ_j y_j log h_j。one-hot 只有正確那一維是 1，所以只剩下 −log(正確類的概率)，y = 0 的那些 h 不會入帳。投影片只寫 log，沒有指定底。這裡的數字用自然對數 ln，因為後面 sigmoid 的導數用這個底。−ln(0.8) ≈ 0.223。若誤用 entropy 的 log₂，−log₂(0.8) ≈ 0.322。同一組 y、h，cross-entropy 是 0.223，不是 MSE 的 0.04。",
        ],
        bullets: [
          "MSE：$L = (1/2) Σ_j (h_j − y_j)^2$。上面那組數是 0.04。",
          "Cross-entropy：$L = −Σ_j y_j ln(h_j)$。one-hot 時就是 −ln(正確類的概率)。上面那組數是 −ln(0.8) ≈ 0.223。",
          "σ(0) = 0.5。σ(2) = 1/(1+e^{−2}) ≈ 0.881，而且等於分數 (0, 2) 的 softmax 較大項。詐騙 entropy 的 0.881 是另一題。",
        ],
        tables: [
          {
            caption: "Same y = (1, 0) and h = (0.8, 0.2) in both costs. Do not mix the answers. Sigmoid rows are there so the three 0.881s stay separate.",
            headers: ["Quantity", "Plug-in", "Value"],
            rows: [
              ["MSE", "(1/2)((0.8−1)² + (0.2−0)²)", "0.04"],
              ["cross-entropy", "−ln(0.8), natural log", "≈ 0.223"],
              ["if you used log₂ by mistake", "−log₂(0.8)", "≈ 0.322"],
              ["σ(0)", "1 / (1 + e^0)", "0.5"],
              ["σ(2)", "1 / (1 + e^{−2}) = e^2 / (1 + e^2)", "≈ 0.881"],
            ],
          },
        ],
      },
      {
        id: "bp",
        title: "梯度：先一條微積分，再一個神經元",
        exam: true,
        figures: ["chain"],
        paragraphs: [
          "梯度下降是從現在的權重往 cost 下降的方向走一小步。投影片的更新是 w := w − α ∂J/∂w。減號表示往斜率的反方向走。α 是步長，叫 learning rate。同一輪裡每個權重都用舊值算完，才一起改。不要先改一個，再拿新值去算下一個。",
          "投影片在進網絡之前先做一條純微積分，讓你看見「外層導數乘內層導數」。z = (1/2)(x − 5)^2。拆成 y = x − 5，以及 z = (1/2) y^2。外層對 y 的導數是 y，內層對 x 的導數是 1，所以 dz/dx = (x − 5)。x = 7 時 y = 2，z = (1/2)×2² = 2，斜率是 2。x 改成 7.1 時 y = 2.1，z = (1/2)×2.1² = 2.205，上升了 0.205。0.205 / 0.1 ≈ 2.05，接近斜率 2。這條沒有神經元，只是鏈鎖規則。",
          "一個神經元是三個函數疊住：J 依賴 a，a = σ(z)，z = w0 + w x。所以 ∂J/∂w = (∂J/∂a) × (∂a/∂z) × (∂z/∂w)。三個相乘，不是相加。∂J/∂a 是 cost 的導數，∂a/∂z 是啟動函數的導數，∂z/∂w 就是這個權重旁邊的輸入。",
          "把數字代進去。z = 0，所以 a = σ(0) = 0.5。標籤 y = 1。這條權重乘的輸入 x = 2。α = 0.1。Cost 用 (1/2)(a − y)^2。∂J/∂a = a − y = 0.5 − 1 = −0.5，因為前面的 1/2 和求導出來的 2 抵消了。Sigmoid 的導數是 a(1 − a) = 0.5 × 0.5 = 0.25。∂z/∂w = x = 2。乘積 (−0.5) × 0.25 × 2 = −0.25。新權重 = 0 − 0.1 × (−0.25) = 0.025。負的梯度表示這個權重應該加大。z 上升，a 就會從 0.5 走向標籤 1。",
          "兩層時不要為每一條舊權重從頭再算一次 J。輸出層先算出 ∂J/∂z。上一層的權重要拿到這個數，就乘上連住它的那條箭嘴的權重，再乘上自己的啟動函數導數，再乘上它自己的輸入。輸出層的 ∂J/∂z 被重複使用，這就是投影片說的 avoid repeated calculation。由輸出往輸入走，叫反向傳播。多個訓練例子的做法是：每個先向前算 a，再向後算梯度，把梯度加起來，然後才做一次更新。",
        ],
        tables: [
          {
            caption: "One weight, from the old value 0. z = 0, a = 0.5, y = 1, x = 2, α = 0.1. The three factors multiply.",
            headers: ["Factor", "Value", "Why"],
            rows: [
              ["∂J/∂a", "0.5 − 1 = −0.5", "derivative of (1/2)(a−y)²"],
              ["σ'(z)", "0.5 × 0.5 = 0.25", "sigmoid derivative a(1−a)"],
              ["∂z/∂w", "2", "this weight multiplies x"],
              ["∂J/∂w", "−0.5 × 0.25 × 2 = −0.25", "product, not a sum"],
              ["new w", "0 − 0.1 × (−0.25) = 0.025", "minus the gradient"],
            ],
          },
        ],
      },
      {
        id: "cnn",
        title: "影像：10 億個權重、卷積、池化",
        figures: ["pool"],
        paragraphs: [
          "一張 1000×1000 的圖有 1,000,000 個像素。若下一層有 1000 個神經元，而且每個神經元都連接整張圖，權重數目是 1000 × 1000 × 1000 = 1,000,000,000。投影片寫的 1B parameters 就是這個乘積。全連接在影像上貴，是因為這個乘法。",
          "邊和角通常只佔一小塊，而且可以出現在畫面任何位置。所以每個神經元只看一塊，並且各位置共用同一組濾波權重。投影片先把視線收到 100×100：一個神經元 10,000 個權重，1000 個神經元是 10,000,000，比 10 億少 100 倍。卷積再進一步：整張圖共用一個小濾波，而不是每個位置各備一組 100×100。",
          "卷積的算法本身很小。窗口對着畫面，對應格子相乘再相加，然後按 stride 挪走。投影片畫的是 3×3 濾波、stride = 1。Stride 是每次挪幾個像素。下面這組格子不是投影片那張圖裡的像素（那張圖讀不到數字），只是同一條乘法。窗口是 1 2 0 / 0 1 3 / 2 0 1，濾波是 1 0 0 / 0 1 0 / 0 0 1。只有對角三格不是 0：1×1、1×1、1×1，和是 3。",
          "池化沒有權重要學。它在每一張 activation map 上獨立把一小塊收成一個數，圖變小，下一層就便宜，所以投影片說 pooling 可以加快訓練。Max 留下最大的數。Average 留下平均。一塊 2×2 是 1、3、2、0：最大是 3，平均是 (1+3+2+0)/4 = 1.5。",
        ],
        tables: [
          {
            caption: "Parameter count from the slide, then one 3×3 step and one 2×2 pool. The pixel values are a worked example, not numbers read off the slide figure.",
            headers: ["Step", "Arithmetic", "Result"],
            rows: [
              ["Fully connected", "1000 × 1000 × 1000", "1,000,000,000"],
              ["Each unit sees 100×100", "1000 × 10,000", "10,000,000"],
              ["3×3 at one position", "1×1 + 1×1 + 1×1", "3"],
              ["2×2 pool of 1, 3, 2, 0", "max, and the mean", "3, and 1.5"],
            ],
          },
        ],
      },
      {
        id: "gan",
        title: "GAN 的損失，同擬合",
        figures: ["ganfight"],
        paragraphs: [
          "兩個網絡一起訓練。Generator 吃一個隨機噪音 z，吐出一張假圖 G(z)。Discriminator 看一張圖，輸出 0 到 1：愈接近 1，它愈覺得這張是真的。D 想識破假圖，G 想把假圖做到讓 D 打高分。",
          "投影片的損失是 L = E_x[log D(x)] + E_z[log(1 − D(G(z)))]。E_x 是對真實圖片取平均。E_z 是對噪音取平均。D(x) 是 D 覺得真圖有多真。D(G(z)) 是 D 覺得假圖有多真。D 想 L 變大。G 想 L 變小。第一項只看真圖，G 改不到它。G 只能推動第二項。",
          "用一對數字把式代進去。這對數字是示範，不是投影片上的表。D(真) = 0.9，D(假) = 0.2。用 ln：ln(0.9) ≈ −0.105，ln(1 − 0.2) = ln(0.8) ≈ −0.223，所以 L ≈ −0.328。D 想 0.9 再靠近 1，也想 0.2 再靠近 0，兩項都會上升、靠近 ln(1) = 0。G 想 0.2 靠近 1。那時 1 − D(假) 靠近 0，ln 走向負無窮，L 變小。一個想升、一個想降，就是 min-max。",
          "雙方都不想再改策略的那一點叫 Nash equilibrium：如果對方凍結，自己單方面換策略不會更好。投影片說任何有限博弈都至少有一個。這科不要求你算出一個 Nash 的數字。GPT 和 diffusion 在附近幾頁，是其他生成模型，不是這條 L，也不是計算題。",
          "欠擬合是訓練數據都貼不住，訓練誤差仍然高。過擬合是訓練貼得太貼，新的點就錯。Bias 是假設本身錯，例如硬要用一條直線。Variance 是訓練集稍為改動，模型就跟着大改。下面兩張卡是投影片的對策。欠擬合那張，考試跟投影片寫 more data 或更強的模型。課程以外，更多數據較常用來處理高 variance，不要在考試裡改寫。",
        ],
        cards: [
          { name: "Underfit", zhName: "欠擬合", en: "The slide lists more data, or a more powerful model such as a neural net instead of a straight line. Follow the slide in the exam.", zh: "投影片寫更多數據，或者更有容量的模型，例如用神經網路而不是直線。考試跟投影片。" },
          { name: "Overfit", zhName: "過擬合", en: "Feature selection drops useless features. Regularization keeps every feature but shrinks θ.", zh: "Feature selection 丟掉沒用的特徵。Regularization 保留特徵，但把 θ 壓小。" },
        ],
        tables: [
          {
            caption: "One pair plugged into the GAN loss. Not a slide table. ln(0.9) + ln(0.8) ≈ −0.328.",
            headers: ["Term", "Plug-in", "Value"],
            rows: [
              ["log D(real)", "ln(0.9)", "≈ −0.105"],
              ["log(1 − D(fake))", "ln(0.8)", "≈ −0.223"],
              ["L for this pair", "sum", "≈ −0.328"],
              ["What D wants", "0.9 → 1 and 0.2 → 0", "both logs rise toward 0"],
              ["What G wants", "0.2 → 1", "the second log falls"],
            ],
          },
        ],
      },
    ],
    formulas: [
      { name: "Threshold", expr: "a = 1 if w·x ≥ 0, else 0" },
      { name: "Sigmoid", expr: "σ(z) = 1 / (1 + e^{(−z)})" },
      { name: "AND", expr: "z = −30 + 20 x_1 + 20 x_2" },
      { name: "XNOR output", expr: "z_h = −10 + 20 a_1 + 20 a_2" },
      { name: "Softmax", expr: "s_i = exp(a_i) / Σ_j exp(a_j)" },
      { name: "MSE", expr: "L = (1/2) Σ_j (h_j − y_j)^2" },
      { name: "Cross-entropy", expr: "L = − Σ_j y_j ln(h_j)" },
      { name: "Chain-rule example", expr: "d/dx [(1/2)(x−5)^2] = x−5" },
      { name: "Gradient step", expr: "w := w − α ∂J/∂w" },
      { name: "One-neuron gradient", expr: "∂J/∂w = (∂J/∂a)(∂a/∂z)(∂z/∂w)" },
      { name: "Fully connected image", expr: "1000 × 1000 × 1000 = 10^9" },
      { name: "GAN", expr: "L = E_x[log D(x)] + E_z[log(1 − D(G(z)))]" },
    ],
    pitfalls: [
      "AND 的 −30、20、20 是投影片給的。OR 的權重投影片留空，頁上的 −10、20、20 只是一組做得到的例子。",
      "XNOR 表上的 0 和 1 是看 z 的正負。Sigmoid 在 ±10、±30 只是非常接近 0 或 1。",
      "分數 (0, 2) 的 softmax 較大項等於 σ(2) ≈ 0.881。詐騙 entropy 的 0.881 是另一題。",
      "Cross-entropy 投影片寫 log。這頁的數字用 ln。−ln(0.8) ≈ 0.223，不是 −log₂(0.8) ≈ 0.322，也不是 MSE 的 0.04。",
      "GAN 的 generator 改不到第一項 log D(x)。它只拉第二項。",
      "欠擬合跟投影片：more data，或更強的模型。過擬合才是 feature selection 或 regularization。",
    ],
  },
];
