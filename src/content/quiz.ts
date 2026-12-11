import type { QuizItem, WorkedItem } from "./types";

export const quiz: QuizItem[] = [
  {
    id: "s1",
    lecture: "1",
    prompt: "Which of the following about feature scaling is/are TRUE?",
    options: [
      "Normalization rescales values so that they lie in a similar range.",
      "Scaling to a range does not produce negative results.",
      "Log scaling is a poor method when the values cover a wide range.",
      "Clipping avoids outliers by fixing a minimum and a maximum.",
    ],
    answers: [0, 1, 3],
    why: "Answer ABD. Log scaling is used to process data that varies over a wide range, so C is false. The paper refers this point to the Week 1 slides.",
    whyZh: "答案 ABD。Log scaling 是用來處理變化範圍很大的數據，所以 C 不對。卷上這點叫你看 Week 1 的投影片。",
  },
  {
    id: "s2",
    lecture: "1",
    prompt: "Which of the following about overfitting and underfitting is/are FALSE?",
    options: [
      "Deleting some columns is a way to fix underfitting.",
      "With overfitting, test error falls at first and then rises as the model becomes more complex.",
      "Underfitting means the trained model does not fit the data well enough.",
      "A more complex model is a way to fix overfitting.",
    ],
    answers: [0, 3],
    why: "Answer AD. The paper says underfitting means the training data is not sufficient, so deleting columns removes still more data and A is false. Overfitting means the model is already too complex, so a more complex model does not fix it and D is false.",
    whyZh: "答案 AD。卷上寫 underfitting 是訓練數據不夠，刪欄會再減少數據，所以 A 錯。Overfitting 是模型已經太複雜，不能再用更複雜的模型去解，所以 D 錯。",
  },
  {
    id: "s3",
    lecture: "2",
    prompt: "Which of the following about TF-IDF is/are TRUE?",
    options: [
      "TF of a word is how many times it occurs in the whole collection.",
      "TF-IDF states how important a word is in one document and in the collection.",
      "A small IDF means the word is not rare in the collection.",
      "TF-IDF is the best weighting for the words in a collection.",
    ],
    answers: [1, 2],
    why: "Answer BC. The paper says TF is the importance of a word in a document, not in the collection, and a count inside one document is only one way to calculate it, so A is false. TF-IDF is one way to build a document vector, not the only way, so D is false.",
    whyZh: "答案 BC。卷上寫 TF 是一個詞在一份文件裡的重要程度，不是在整個文集裡，而且文件內的次數只是其中一種計法，所以 A 錯。TF-IDF 只是產生文件向量的其中一種方法，所以 D 錯。",
  },
  {
    id: "s4",
    lecture: "3",
    prompt: "Which of the following statements is/are TRUE?",
    options: [
      "One training set can produce only one decision tree.",
      "kNN is very sensitive to k.",
      "Naïve Bayes cannot classify more than two classes.",
      "kNN is only for two classes.",
    ],
    answers: [1],
    why: "Answer B. The paper says one training set can produce more than one decision tree, so A is false. Naïve Bayes can handle more than two classes, so C is false. kNN can also handle more than two classes, by majority vote, so D is false.",
    whyZh: "答案 B。卷上寫同一組訓練數據可以做出多過一棵決策樹，所以 A 錯。Naïve Bayes 可以做多類，所以 C 錯。kNN 也可以做多類，用多數票，所以 D 錯。",
  },
  {
    id: "s5",
    lecture: "5",
    prompt: "Which of the following is/are FALSE?",
    options: [
      "The NameNode is the master that keeps HDFS metadata.",
      "DataNodes store the data blocks.",
      "The machines in one cluster may have different specifications.",
      "Hadoop uses the heartbeat to find load imbalance.",
    ],
    answers: [3],
    why: "Answer D. The paper says Hadoop uses the heartbeat to detect the failure of a node, so D is false.",
    whyZh: "答案 D。卷上寫 Hadoop 用 heartbeat 發現節點失效，所以 D 錯。",
  },
  {
    id: "s6",
    lecture: "4",
    prompt: "Which of the following is/are FALSE?",
    options: [
      "The JobTracker is the master that hands tasks out.",
      "A TaskTracker runs Map and Reduce.",
      "Load balance is there to lower the chance that the system fails.",
      "The heartbeat is how a failure is detected.",
    ],
    answers: [2],
    why: "Answer C. The paper says load balance is there to reduce the overall running time of a task, so C is false.",
    whyZh: "答案 C。卷上寫 load balance 是為了縮短一個任務的整體運行時間，所以 C 錯。",
  },
];

export const shortAnswers: WorkedItem[] = [
  {
    id: "a1",
    title: "Hypervisor",
    prompt:
      "What does a hypervisor do in virtualization? What is the difference between a Type-1 hypervisor and a Type-2 hypervisor?",
    steps:
      "A hypervisor is software that manages virtual machines. The difference given in the sample answer is that a Type-2 hypervisor must run on the operating system of the host machine.",
    stepsZh:
      "Hypervisor 是管理虛擬機的軟件。Sample 的答案只寫了一個分別：Type-2 hypervisor 必須跑在 host 機器的操作系統之上。",
  },
  {
    id: "a2",
    title: "Velocity",
    prompt: "In the big-data V’s, what does velocity mean?",
    steps: "Velocity is the speed of data generation in big data.",
    stepsZh: "Velocity 是大數據裡數據產生的速度。",
  },
  {
    id: "a3",
    title: "Two kinds of Spark transformation",
    prompt:
      "By the number of output partitions, Spark transformations fall into two types. Name them and state the difference.",
    steps:
      "Narrow transformation and wide transformation. The difference is the number of output partitions. In a narrow transformation, each input partition contributes to one output partition. In a wide transformation, each input partition contributes to multiple output partitions.",
    stepsZh:
      "Narrow transformation 同 wide transformation。分別是輸出分區的數目。Narrow：每個輸入分區只貢獻一個輸出分區。Wide：每個輸入分區貢獻多個輸出分區。",
  },
  {
    id: "a4",
    title: "MapReduce word count",
    prompt:
      "Count the distinct words with MapReduce. There are enough mappers and reducers. Note 1: tea milk tea bread. Note 2: milk milk bread. Note 3: tea bread bread water. Give each mapper’s output, each reducer’s input, and each reducer’s output.",
    steps:
      "Mapper 1: (tea, 1), (milk, 1), (tea, 1), (bread, 1). Mapper 2: (milk, 1), (milk, 1), (bread, 1). Mapper 3: (tea, 1), (bread, 1), (bread, 1), (water, 1). Reducer tea receives (tea, 1), (tea, 1), (tea, 1) and outputs (tea, 3). Reducer milk receives three (milk, 1) and outputs (milk, 3). Reducer bread receives four (bread, 1) and outputs (bread, 4). Reducer water receives (water, 1) and outputs (water, 1).",
    stepsZh:
      "Mapper 1：(tea, 1)、(milk, 1)、(tea, 1)、(bread, 1)。Mapper 2：(milk, 1)、(milk, 1)、(bread, 1)。Mapper 3：(tea, 1)、(bread, 1)、(bread, 1)、(water, 1)。Reducer tea 收到三個 (tea, 1)，輸出 (tea, 3)。milk 三個，輸出 (milk, 3)。bread 四個，輸出 (bread, 4)。water 一個，輸出 (water, 1)。",
  },
  {
    id: "a5",
    title: "Two attributes, one picture",
    prompt:
      "Each row is one person, with hours of exercise in a week and resting heart rate. We want to see whether those two attributes are correlated. Name one visualization and say why it helps.",
    steps:
      "A scatter plot. The sample’s reason is that one point shows two attributes of one record, and the trend of the points shows the correlation.",
    stepsZh: "用 scatter plot。卷上的理由是：一個點畫出一條記錄的兩個屬性，所有點的走勢可以看出相關。",
  },
  {
    id: "a6",
    title: "PCA with the given vectors",
    prompt:
      "Five items, written as (hours, mark): (4, 8), (6, 3), (2, 5), (8, 7), (1, 4). Use the eigenvalues and eigenvectors below. Do not recompute them. Eigenvalue 0.45 has vector [−1.1, 1]. Eigenvalue 8.20 has vector [0.65, 1]. Give the five 1-dimensional values after PCA, to 2 decimal places.",
    steps:
      "8.20 is the larger eigenvalue, so use [0.65, 1]. Item 1: 4×0.65 + 8 = 10.60. Item 2: 6×0.65 + 3 = 6.90. Item 3: 2×0.65 + 5 = 6.30. Item 4: 8×0.65 + 7 = 12.20. Item 5: 1×0.65 + 4 = 4.65.",
    stepsZh:
      "8.20 比較大，用 [0.65, 1]。五個值是 10.60、6.90、6.30、12.20、4.65。跟卷一樣，只用題目給的向量，不要自己再算。",
  },
  {
    id: "a7",
    title: "Filter, then the z-score",
    prompt:
      "The values are 100, 250, 400, 1300 and 550. Keep only values smaller than 1000, then give the z-score of 400. Use (x − μ) / σ, where μ is the mean and σ is the population standard deviation.",
    steps:
      "1300 is removed. The remaining values are 100, 250, 400 and 550. μ = (100 + 250 + 400 + 550) / 4 = 325. The population standard deviation is σ = 167.7051. The z-score of 400 is (400 − 325) / 167.7051 = 0.447.",
    stepsZh:
      "去掉 1300。剩下 100、250、400、550。μ = 325。總體標準差 σ = 167.7051。400 的 z-score 是 (400 − 325) / 167.7051 = 0.447。",
  },
];

export const comprehensive: WorkedItem[] = [
  {
    id: "c1",
    title: "Sigmoid network, then the loss",
    prompt:
      "Two inputs, three hidden units and two outputs. Every one of those five units uses a sigmoid. w(j, i) is the weight from unit i in the previous layer to unit j, and w(j, 0) is the bias of unit j. An input counts as layer 0. For x1 = 2 and x2 = 1 the weights are: hidden 1, bias 1, weights 8 and 12; hidden 2, bias 1, weights −6 and −10; hidden 3, bias 1, weights 5 and −15; output 1, bias 1, weights 15, 8 and −6; output 2, bias 1, weights 10, 4 and −3. Part 1: find the two outputs. Round each activation to the nearest integer before the next layer uses it. Part 2: the ground truth is [1, 0]. Give the mean squared error, (sum of squared errors) / 2.",
    steps:
      "Hidden 1: z = 1 + 8×2 + 12×1 = 29, sigmoid ≈ 1. Hidden 2: z = 1 + (−6)×2 + (−10)×1 = −21, sigmoid ≈ 0. Hidden 3: z = 1 + 5×2 + (−15)×1 = −4, sigmoid ≈ 0. Output 1: z = 1 + 15×1 + 8×0 + (−6)×0 = 16, sigmoid ≈ 1. Output 2: z = 1 + 10×1 + 4×0 + (−3)×0 = 11, sigmoid ≈ 1. The outputs are 1 and 1. Loss = ((1 − 1)^2 + (1 − 0)^2) / 2 = 0.5.",
    stepsZh:
      "隱藏層捨入後是 1、0、0。兩個輸出是 1 同 1。標籤是 [1, 0]，損失 = ((1 − 1)^2 + (1 − 0)^2) / 2 = 0.5。",
  },
  {
    id: "c2",
    title: "kNN, then two centroids",
    prompt:
      "Six attributes and one class. v1 [2, 3, 1, 1, 4, 2] Positive. v2 [5, 1, 4, 3, 2, 6] Negative. v3 [1, 4, 3, 2, 5, 1] Positive. v4 [4, 3, 6, 1, 2, 4] Negative. v5 [2, 6, 4, 5, 5, 3] Negative. Part 1: classify q = [2, 3, 4, 1, 5, 2] by 3-nearest neighbours. The distance is Manhattan, the sum of absolute differences. Part 2: put v1, v2 and v3 in cluster 1, and v4 and v5 in cluster 2. Give the two centroids and the Euclidean distance between them, to 2 decimal places.",
    steps:
      "d(v1) = 0 + 0 + 3 + 0 + 1 + 0 = 4, Positive. d(v2) = 3 + 2 + 0 + 2 + 3 + 4 = 14, Negative. d(v3) = 1 + 1 + 1 + 1 + 0 + 1 = 5, Positive. d(v4) = 2 + 0 + 2 + 0 + 3 + 2 = 9, Negative. d(v5) = 0 + 3 + 0 + 4 + 0 + 1 = 8, Negative. The three nearest are v1, v3 and v5: Positive, Positive, Negative. The majority is Positive. Centroid 1 is (2.67, 2.67, 2.67, 2, 3.67, 3). Centroid 2 is (3, 4.5, 5, 3, 3.5, 3.5). The Euclidean distance is 3.19.",
    stepsZh:
      "距離：v1 = 4（Positive）、v2 = 14（Negative）、v3 = 5（Positive）、v4 = 9（Negative）、v5 = 8（Negative）。最近三個是 Positive、Positive、Negative，多數是 Positive。中心 1 是 (2.67, 2.67, 2.67, 2, 3.67, 3)，中心 2 是 (3, 4.5, 5, 3, 3.5, 3.5)。歐氏距離是 3.19。",
  },
];
