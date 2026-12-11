import type { QuizItem, WorkedItem } from "./types";

export const quiz: QuizItem[] = [
  {
    id: "s1",
    lecture: "1",
    prompt: "Which statements about feature scaling are TRUE?",
    options: [
      "Normalization rescales values into a similar range, for example [0, 1].",
      "Scaling to a range, as on the salary slide, can leave a negative result.",
      "Log scaling is meant for values that vary over a wide or exponential range.",
      "Clipping sets a minimum and a maximum so an outlier does not dominate.",
    ],
    answers: [0, 2, 3],
    why: "The slide’s scaled salaries are 0, 0.333, and 1, so that range method does not produce negatives. Log scaling is exactly for a wide range. Clipping is the min/max cut.",
    whyZh: "投影片把薪金縮到 0、0.333、1，這種 range 方法不會得出負數。Log scaling 就是為闊範圍而設。Clipping 是用最小同最大值切走離群。",
  },
  {
    id: "s2",
    lecture: "1",
    prompt: "A timestamp on these slides is which attribute type?",
    options: ["Nominal", "Binary", "Ordinal", "Numerical, because you may subtract two times"],
    answers: [2],
    why: "The slide treats a timestamp as ordinal: there is an order, but the gap is not an arithmetic distance you may average.",
    whyZh: "投影片把 timestamp 當 ordinal：有次序，但間距不是可以拿來平均的算術距離。",
  },
  {
    id: "s3",
    lecture: "6",
    prompt: "Which statements about underfitting and overfitting are FALSE?",
    options: [
      "Deleting columns is a way to fix underfitting.",
      "Underfitting means the trained model does not fit the data well enough.",
      "Overfitting is fixed by switching to a more complex model.",
      "The slide’s remedies for overfitting are feature selection or regularization.",
    ],
    answers: [0, 2],
    why: "Underfitting on the slide is fixed by more data or a more powerful model. Deleting columns makes the fit worse, and a more complex model makes overfitting worse.",
    whyZh: "投影片對 underfitting 的做法是更多數據，或者更強的模型。刪欄會更欠擬合；更複雜的模型會加重 overfitting。",
  },
  {
    id: "s4",
    lecture: "2",
    prompt: "Which statements about TF-IDF are TRUE?",
    options: [
      "TF is about one document. It is not the count of the word across the whole collection.",
      "If idf = $log_2(N / df)$ and the word is in every document, IDF is 0.",
      "A small IDF means the word is rare.",
      "TF-IDF is the only acceptable way to weight words.",
    ],
    answers: [0, 1],
    why: "A small IDF means df is close to N, so the word is common. TF-IDF is one weighting, not the only one. The count inside one document is only one way to write TF.",
    whyZh: "IDF 小表示 df 接近 N，詞很常見。TF-IDF 只是其中一種加權。TF 也可以有別的計法，而且是對一份文件，不是對全庫。",
  },
  {
    id: "s5",
    lecture: "3",
    prompt: "Which statements are TRUE?",
    options: [
      "One training table can produce more than one decision tree.",
      "kNN is sensitive to the choice of k.",
      "Naïve Bayes cannot handle more than two classes.",
      "kNN can handle more than two classes, by a majority vote.",
    ],
    answers: [0, 1, 3],
    why: "Several trees can fit one table. Both naïve Bayes and kNN are multi-class methods. kNN’s vote is why k matters.",
    whyZh: "同一張表可以長出多過一棵樹。Naïve Bayes 同 kNN 都做得多類。kNN 靠多數票，所以 k 很影響結果。",
  },
  {
    id: "s6",
    lecture: "3",
    prompt: "Which statements about association rules are TRUE?",
    options: [
      "confidence(X ⇒ Y) uses count(X) as the denominator.",
      "support uses |D| as the denominator.",
      "If one pair is infrequent, a larger set that contains that pair can be pruned before it is counted.",
      "Every rule from one frequent itemset has the same confidence.",
    ],
    answers: [0, 1, 2],
    why: "Rules from one itemset share support, count(I)/|D|, and differ in confidence, count(I)/count(left side).",
    whyZh: "同一個頻繁項集出來的規則，support 都是 count(I)/|D|，confidence 跟左邊變，是 count(I)/count(左邊)。",
  },
  {
    id: "s7",
    lecture: "5",
    prompt: "Which statements are FALSE?",
    options: [
      "The NameNode manages HDFS metadata.",
      "DataNodes store the blocks.",
      "A heartbeat is how Hadoop notices that a node has failed.",
      "A heartbeat is how Hadoop detects load imbalance.",
    ],
    answers: [3],
    why: "Heartbeat detects failure, not load imbalance. On these slides the block size is 64MB and the replication factor is 3.",
    whyZh: "Heartbeat 用來發現節點失效，不是用來發現負載不均。這份投影片的 block 是 64MB，副本數是 3。",
  },
  {
    id: "s8",
    lecture: "4",
    prompt: "Which statements are FALSE?",
    options: [
      "The JobTracker is the master that hands out tasks.",
      "A TaskTracker runs map and reduce.",
      "Load balance is there to reduce the risk of a system failure.",
      "A heartbeat is a failure detector.",
    ],
    answers: [2],
    why: "Load balance is about finishing the job sooner, not about surviving a crash. Failure detection is the heartbeat.",
    whyZh: "Load balance 是為了縮短整體運行時間，不是為了降低當機風險。發現失效的是 heartbeat。",
  },
  {
    id: "s9",
    lecture: "5",
    prompt: "Which statements about Spark are TRUE?",
    options: [
      "map and filter are narrow transformations.",
      "groupByKey is a wide transformation.",
      "count is a transformation, so calling it does not run the job.",
      "In a narrow transformation, one input partition contributes to only one output partition.",
    ],
    answers: [0, 1, 3],
    why: "count, collect, and save are actions. A wide transformation sends one input partition to several output partitions, which is the shuffle.",
    whyZh: "count、collect、save 是 action。Wide transformation 把一個輸入分區送到多個輸出分區，也就是 shuffle。",
  },
  {
    id: "s10",
    lecture: "6",
    prompt: "Which statements are TRUE?",
    options: [
      "A sigmoid output lies in (0, 1).",
      "The larger softmax entry of the scores (0, 2) is a different number from σ(2).",
      "XNOR is not linearly separable.",
      "On the slide, underfitting is fixed only by deleting features.",
    ],
    answers: [0, 2],
    why: "$e^2 / (1 + e^2)$ is exactly σ(2), about 0.881. That is not the fraud entropy, which is also about 0.881 but uses $log_2$. Underfitting on the slide is more data, or a more powerful model.",
    whyZh: "$e^2 / (1 + e^2)$ 就等於 σ(2)，約 0.881。這不是欺詐那題的 entropy，雖然那個也約 0.881，但用的是 $log_2$。投影片對 underfitting 是更多數據，或者更強的模型。",
  },
  {
    id: "s11",
    lecture: "7",
    prompt: "Which statements are TRUE?",
    options: [
      "An unweighted shortest path is computed by BFS.",
      "Dijkstra may be run on a negative edge weight.",
      "Closeness of a vertex is 1 divided by the sum of its distances to the others.",
      "In 2PC, a participant that cannot be reached is an automatic abort.",
    ],
    answers: [0, 2],
    why: "Dijkstra needs non-negative weights. After a participant has voted yes, a lost coordinator can block the others. A missing vote is not by itself an abort.",
    whyZh: "Dijkstra 不能用於負權。參與者投了 yes 之後，協調者失聯可以令其他人堵住。聯絡不上並不自動等於 abort。",
  },
  {
    id: "s12",
    lecture: "8",
    prompt: "Which statements are TRUE?",
    options: [
      "Once a partition has happened, a system can still guarantee both consistency and availability.",
      "CAP’s C is agreement between replicas. It is not ACID’s C.",
      "Eventual consistency allows a delay. It does not mean the copies never agree.",
      "The slide says every Google system is AP.",
    ],
    answers: [1, 2],
    why: "The slide says Google and Amazon designed large systems with 24/7 availability as a goal, naming Dynamo. It does not say every Google system is AP.",
    whyZh: "投影片說 Google 同 Amazon 把 24/7 可用性當重點來設計大型庫，並點名 Dynamo。不是說每一個 Google 系統都是 AP。",
  },
  {
    id: "s13",
    lecture: "9",
    prompt: "Which statements are TRUE?",
    options: [
      "Lecture 9’s cost J divides by 2m. Lecture 6’s MSE does not divide by m.",
      "The slide’s simple exponential smoothing uses the previous actual: $F_t = α Y_{t−1} + (1 − α) F_{t−1}$.",
      "Accuracy should be read from the bias, because positive and negative errors cancel.",
      "θ0 and θ1 must be updated together from the old values.",
    ],
    answers: [0, 1, 3],
    why: "Bias can cancel. Accuracy on the slide is MAD. The two parameters of one gradient step share the same old θ.",
    whyZh: "Bias 會正負抵消。投影片的準確度看 MAD。同一步的 θ0 同 θ1 要用同一組舊值。",
  },
  {
    id: "s14",
    lecture: "10",
    prompt: "Which statements are TRUE?",
    options: [
      "The first principal component is the eigenvector of the largest eigenvalue.",
      "Positive skew means the peak sits on the right.",
      "On the slide, a boxplot’s min and max already leave outliers off the whisker.",
      "PLS is unsupervised PCA under another name.",
    ],
    answers: [0, 2],
    why: "Positive skew is a long tail on the large-value side, the right, not a peak on the right. PLS uses labels. PCA does not.",
    whyZh: "正偏是大值那邊、也就是右邊的長尾，不是高峰在右邊。PLS 用標籤。PCA 不用。",
  },
  {
    id: "s15",
    lecture: "11",
    prompt: "Which statements are TRUE on these slides?",
    options: [
      "A hypervisor manages virtual machines.",
      "A Type 2 hypervisor runs on the host operating system.",
      "The slide lists Hyper-V and containers with the Type 1 hypervisors.",
      "With IaaS you still manage the guest operating system. With SaaS you do not.",
    ],
    answers: [0, 1, 3],
    why: "The slide’s Type 1 examples are Oracle VM, Sun xVM, and VirtualLogic VLX. Hyper-V and containers are on the Type 2 page. Follow the slide in the exam.",
    whyZh: "投影片的 Type 1 例子是 Oracle VM、Sun xVM、VirtualLogic VLX。Hyper-V 同 containers 寫在 Type 2 那頁。考試跟投影片。",
  },
];

export const worked: WorkedItem[] = [
  {
    id: "w1",
    lecture: "4",
    title: "MapReduce word count",
    prompt:
      "Three notes. Count each word with one mapper per note and one reducer per distinct word. D1: tea milk tea bread. D2: milk milk bread. D3: tea bread bread water. Write each mapper’s output, each reducer’s input, and each reducer’s output.",
    steps:
      "Mapper 1 emits (tea, 1), (milk, 1), (tea, 1), (bread, 1). Mapper 2 emits (milk, 1), (milk, 1), (bread, 1). Mapper 3 emits (tea, 1), (bread, 1), (bread, 1), (water, 1). Shuffle groups by key. Tea was emitted three times, so the tea reducer outputs (tea, 3). Milk three times, (milk, 3). Bread four times, (bread, 4). Water once, (water, 1).",
    stepsZh:
      "Mapper 1：(tea, 1)、(milk, 1)、(tea, 1)、(bread, 1)。Mapper 2：(milk, 1)、(milk, 1)、(bread, 1)。Mapper 3：(tea, 1)、(bread, 1)、(bread, 1)、(water, 1)。按 key 歸併後，tea 三個 1，輸出 (tea, 3)；milk 三個 1，(milk, 3)；bread 四個 1，(bread, 4)；water 一個 1，(water, 1)。",
  },
  {
    id: "w2",
    lecture: "3",
    title: "Apriori on a new basket",
    prompt:
      "Four baskets: {p, q}, {p, q, r}, {q, r}, {p, s}. Minimum count is 2, so minsup = 2/4 = 0.5. List the frequent pairs, and say why {p, q, r} is not counted.",
    steps:
      "Singles: p in 3, q in 3, r in 2, s in 1. Drop {s}. Pairs from the remaining items: {p, q} in baskets 1 and 2, count 2; {p, r} only in basket 2, count 1; {q, r} in baskets 2 and 3, count 2. Keep {p, q} and {q, r}. Drop {p, r}. The candidate {p, q, r} contains {p, r}, which is not frequent, so Apriori prunes it and does not count it.",
    stepsZh:
      "單項：p 三次、q 三次、r 兩次、s 一次，丟掉 {s}。配對：{p, q} 兩次、{p, r} 一次、{q, r} 兩次。留下 {p, q} 同 {q, r}。{p, q, r} 包含不頻繁的 {p, r}，所以剪掉，不用再數。",
  },
  {
    id: "w3",
    lecture: "3",
    title: "kNN with Manhattan distance",
    prompt:
      "Predict q = [2, 4, 1, 3] with k = 3 and Manhattan distance. The labelled rows are v1 [1, 4, 2, 3] Yes, v2 [5, 1, 1, 0] No, v3 [2, 5, 3, 2] Yes, v4 [4, 4, 1, 6] No, v5 [0, 0, 1, 4] No.",
    steps:
      "d(v1) = |2−1| + |4−4| + |1−2| + |3−3| = 2, Yes. d(v2) = 3 + 3 + 0 + 3 = 9, No. d(v3) = 0 + 1 + 2 + 1 = 4, Yes. d(v4) = 2 + 0 + 0 + 3 = 5, No. d(v5) = 2 + 4 + 0 + 1 = 7, No. The three nearest are v1, v3, and v4: Yes, Yes, No. The majority is Yes.",
    stepsZh:
      "距離：v1 = 2（Yes）、v2 = 9（No）、v3 = 4（Yes）、v4 = 5（No）、v5 = 7（No）。最近三個是 v1、v3、v4，票是 Yes、Yes、No。多數是 Yes。",
  },
  {
    id: "w4",
    lecture: "2",
    title: "Centroid distance",
    prompt:
      "Cluster 1 holds (1, 2), (3, 4), (5, 0). Cluster 2 holds (7, 6), (9, 2). Give each centroid, then the Euclidean distance between the centroids, to 2 decimal places.",
    steps:
      "Centroid 1 is ((1+3+5)/3, (2+4+0)/3) = (3, 2). Centroid 2 is ((7+9)/2, (6+2)/2) = (8, 4). Distance $sqrt((3 − 8)^2 + (2 − 4)^2) = sqrt(29) ≈ 5.39$.",
    stepsZh:
      "中心 1 是 (3, 2)。中心 2 是 (8, 4)。距離 $sqrt((3 − 8)^2 + (2 − 4)^2) = sqrt(29) ≈ 5.39$。",
  },
  {
    id: "w5",
    lecture: "6",
    title: "One forward pass, then the loss",
    prompt:
      "Two inputs, two hidden units, one output. Every unit is a sigmoid. Round each activation to the nearest integer before it is used by the next layer. For x1 = 1 and x2 = 1 the weights are: hidden 1, bias −1, weights 2 and 1; hidden 2, bias 1, weights −3 and 0; output, bias 0, weights 1 and 2. The label is 0. Give the rounded activations and the mean squared error $(1/2)(h − y)^2$.",
    steps:
      "Hidden 1: z = −1 + 2·1 + 1·1 = 2, σ(2) ≈ 0.881, rounds to 1. Hidden 2: z = 1 + (−3)·1 + 0·1 = −2, σ(−2) ≈ 0.119, rounds to 0. Output: z = 0 + 1·1 + 2·0 = 1, σ(1) ≈ 0.731, rounds to 1. With y = 0, $J = (1/2)(1 − 0)^2 = 0.5$. This is Lecture 6’s MSE: one half outside the square, and no 1/m.",
    stepsZh:
      "隱藏 1：z = 2，σ(2) ≈ 0.881，捨入到 1。隱藏 2：z = −2，σ(−2) ≈ 0.119，捨入到 0。輸出：z = 1，σ(1) ≈ 0.731，捨入到 1。y = 0，所以 $J = (1/2)(1 − 0)^2 = 0.5$。這是 Lecture 6 的 MSE，外面有 1/2，沒有再除 m。",
  },
  {
    id: "w6",
    lecture: "9",
    title: "One SES forecast",
    prompt:
      "Actual sales are 8, 11, 9. α = 0.2. The forecast for the first period is 8. Using the slide formula $F_t = α Y_{t−1} + (1 − α) F_{t−1}$, give the forecast for period 4, the period after 9.",
    steps:
      "F1 = 8. F2 = 0.2·8 + 0.8·8 = 8. F3 = 0.2·11 + 0.8·8 = 8.6. F4 = 0.2·9 + 0.8·8.6 = 1.8 + 6.88 = 8.68. The new actual is the previous one, Y_{t−1}, not the period you are forecasting.",
    stepsZh:
      "F1 = 8。F2 = 0.2·8 + 0.8·8 = 8。F3 = 0.2·11 + 0.8·8 = 8.6。F4 = 0.2·9 + 0.8·8.6 = 8.68。用的是上一期實際值，不是你正在預測的那一期。",
  },
  {
    id: "w7",
    lecture: "1",
    title: "Clip, then a z-score",
    prompt:
      "The values are 80, 40, 900, 1100, 260. Keep only values smaller than 1000, then standardise 900 with the population z-score $(x − μ) / σ$. Give μ, σ, and the z-score to 3 decimal places.",
    steps:
      "1100 is dropped. The four values are 80, 40, 900, 260. μ = (80 + 40 + 900 + 260) / 4 = 320. The squared deviations are 57600, 78400, 336400, and 3600, summing to 476000. The population variance divides by 4, so 119000, and σ = $sqrt(119000) ≈ 344.964$. z(900) = (900 − 320) / 344.964 ≈ 1.681.",
    stepsZh:
      "丟掉 1100。剩下 80、40、900、260。μ = 320。平方離差和是 476000，總體變異數除以 4 得 119000，σ = $sqrt(119000) ≈ 344.964$。z(900) = (900 − 320) / 344.964 ≈ 1.681。",
  },
  {
    id: "w8",
    lecture: "10",
    title: "Project onto the larger eigenvector",
    prompt:
      "Five pairs (hours, score): (4, 8), (2, 5), (6, 9), (1, 3), (5, 7). You are given the eigenvalues and vectors already: 0.40 with [−0.5, 1], and 8.20 with [0.6, 1]. Produce the five 1-dimensional values. Do not rescale the printed vector, and do not subtract the mean. Keep 2 decimal places.",
    steps:
      "8.20 is larger than 0.40, so the direction is [0.6, 1]. Dot each pair with that vector. 4·0.6 + 8 = 10.40. 2·0.6 + 5 = 6.20. 6·0.6 + 9 = 12.60. 1·0.6 + 3 = 3.60. 5·0.6 + 7 = 10.00. The small eigenvalue is not the first component.",
    stepsZh:
      "8.20 比 0.40 大，方向用 [0.6, 1]。逐點做內積：10.40、6.20、12.60、3.60、10.00。小的特徵值不是第一主成分。題目叫你直接用印出來的向量，不要再單位化，也不要先減平均。",
  },
  {
    id: "w9",
    lecture: "8",
    title: "Amdahl with a new serial fraction",
    prompt: "10% of a program is serial and 5 processors are used. Give the speedup, and the speedup as the processor count goes to infinity.",
    steps:
      "s = 0.1 and the parallel fraction is 0.9. Speedup = 1 / (0.1 + 0.9/5) = 1 / 0.28 ≈ 3.57. As p → ∞ the parallel term vanishes, so the limit is 1/s = 10. s is the serial fraction, not the 90% that runs in parallel.",
    stepsZh:
      "s = 0.1，並行部分是 0.9。加速比 = 1 / (0.1 + 0.9/5) = 1 / 0.28 ≈ 3.57。p → ∞ 時上限是 1/s = 10。s 是串行比例，不是那 90%。",
  },
  {
    id: "w10",
    lecture: "3",
    title: "Information gain on a new split",
    prompt:
      "Eight rows: 4 Yes and 4 No. A colour split puts 3 Yes and 1 No on red, and 1 Yes and 3 No on blue. Give the parent entropy, the entropy of one child, and the information gain.",
    steps:
      "The parent is balanced, so H = 1. One child has probabilities 3/4 and 1/4. $H = −(3/4) log_2(3/4) − (1/4) log_2(1/4) ≈ 0.311 + 0.500 = 0.811$. The other child has the same entropy. Both children have 4 of the 8 rows, so the weighted entropy is 0.811 and IG ≈ 1 − 0.811 = 0.189.",
    stepsZh:
      "父節點一半一半，H = 1。子節點概率 3/4 同 1/4，$H ≈ 0.811$。兩邊人數相同，加權後仍是 0.811。IG ≈ 1 − 0.811 = 0.189。",
  },
];
