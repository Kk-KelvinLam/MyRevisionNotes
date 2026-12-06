import type { Gloss, Lecture, Thread } from "./types";
import { earlyLectures } from "./lectures-early";
import { lateLectures } from "./lectures-late";
import { earlyGloss } from "./gloss-early";
import { lateGloss } from "./gloss-late";

export const lectures: Lecture[] = [...earlyLectures, ...lateLectures];
export const gloss: Record<string, Gloss> = { ...earlyGloss, ...lateGloss };

export const threads: Thread[] = [
  {
    id: "pipe",
    title: "由原始數據到一個模型",
    titleEn: "From raw data to a model",
    text: "Lec 1 先決定屬性同五步流程。Lec 2 把文字切成向量。Lec 3 在向量或交易上做規則同分類。Lec 6 同 Lec 9 把「找一組參數令 cost 下降」寫成梯度。Lec 10 把結果畫出來，並用 PCA 收維。",
    textEn: "Lecture 1 fixes attribute types and the five steps. Lecture 2 turns text into vectors. Lecture 3 builds rules and classifiers. Lectures 6 and 9 write “change the parameters so the cost falls” as a gradient. Lecture 10 draws the result and reduces dimension with PCA.",
    lectures: ["1", "2", "3", "6", "9", "10"],
  },
  {
    id: "sim",
    title: "相似度是同一件事的幾種寫法",
    titleEn: "Similarity, written several ways",
    text: "文件用內積同 cosine。點的距離可以是 Euclidean 或 Manhattan。k-means 的例子用 Euclidean 找最近中心，不要記成它一定用 Manhattan。kNN 用同一族距離找鄰居。圖上的 Jaccard 改看鄰居集合，不再看座標。",
    textEn: "Documents use the inner product and cosine. A point distance may be Euclidean or Manhattan. The k-means example uses Euclidean to find the nearest centre; do not memorise Manhattan as the one it always uses. kNN uses the same family to find neighbours. Jaccard on a graph compares neighbour sets instead of coordinates.",
    lectures: ["2", "3", "7"],
  },
  {
    id: "dist",
    title: "分散式一條線",
    titleEn: "One distributed line",
    text: "Scale out 之後要面對失敗同通訊。MapReduce 把計算收成 key-value，HDFS 用 64MB 塊同三副本放數據，Spark 用 lineage 避免每步落碟。機器一多，Amdahl 解釋加速比有上限，CAP 解釋不能同時強一致、永遠有回應、又容忍分割。雲端把這些機器變成按量租用。",
    textEn: "After scale-out you meet failure and communication. MapReduce turns the job into key-value pairs. HDFS stores 64MB blocks with three replicas. Spark uses lineage so every step need not hit disk. Amdahl caps the speedup. CAP says you cannot have strict consistency, a response to every request, and partition tolerance together. The cloud rents those machines by usage.",
    lectures: ["1", "4", "5", "8", "11"],
  },
  {
    id: "group",
    title: "分群有兩套語言",
    titleEn: "Two languages for grouping",
    text: "表格式的點用 k-means、DBSCAN、層次聚類。圖上教的是連通分量（可達）同聚類係數（局部密度分數）。大綱有 Community 這個標題，但沒有社群偵測算法。不要把這三樣寫成同一種分群。",
    textEn: "Points in a table use k-means, DBSCAN, and hierarchical clustering. On graphs the lecture defines connected components (reachability) and the clustering coefficient (a local density score). The outline names Community, but it does not teach a community-detection algorithm. Do not treat those as one kind of grouping.",
    lectures: ["2", "7"],
  },
  {
    id: "exam",
    title: "要會用手算的數字",
    titleEn: "Numbers you should compute by hand",
    text: "TF-IDF 的 0.585 / 0，query 保持 (1,1,1,0,1)，cosine 0.866。Entropy 0.881 是 3 Yes / 7 No。σ(2) ≈ 0.881 是 sigmoid。softmax 類別 B ≈ 0.881 是另一個數。IG 0.191 對 0.281。Closeness 1/9。Amdahl：s = 0.2、p = 4，得 2.5；p → ∞ 得 5。三期移動平均 12.67。PCA 投影用約 102.86 那個向量。",
    textEn: "TF-IDF 0.585 / 0, with the query kept as (1, 1, 1, 0, 1), cosine 0.866. Entropy 0.881 is 3 Yes and 7 No. σ(2) ≈ 0.881 is the sigmoid. Softmax class B ≈ 0.881 is a third number. IG 0.191 versus 0.281. Closeness 1/9. Amdahl: s = 0.2 and p = 4 give 2.5; as p → ∞ the speedup is 5. A three-period moving average 12.67. PCA projects onto the eigenvector for about 102.86.",
    lectures: ["2", "3", "6", "7", "8", "9", "10"],
  },
];

export function getLecture(id: string) {
  return lectures.find((lecture) => lecture.id === id);
}

export function lectureText(lecture: Lecture) {
  const english = gloss[lecture.id];
  return [
    lecture.zh,
    lecture.en,
    lecture.blurb,
    english?.blurb ?? "",
    lecture.revisionNote,
    english?.revision ?? "",
    ...lecture.threads,
    ...lecture.pitfalls,
    ...(english?.pitfalls ?? []),
    ...lecture.formulas.flatMap((formula) => [formula.name, formula.expr, formula.note ?? ""]),
    ...lecture.sections.flatMap((section) => {
      const side = english?.sections[section.id];
      return [
        section.title,
        side?.title ?? "",
        ...(section.paragraphs ?? []),
        ...(side?.paragraphs ?? []),
        ...(section.bullets ?? []),
        ...(side?.bullets ?? []),
        ...(section.pipeline?.flatMap((step) => [step.name, step.zhName, step.en, step.zh]) ?? []),
        ...(section.cards?.flatMap((card) => [card.name, card.zhName, card.en, card.zh]) ?? []),
        ...(section.table ? [section.table.caption ?? "", ...section.table.headers, ...section.table.rows.flat()] : []),
        ...(section.tables?.flatMap((item) => [item.caption ?? "", ...item.headers, ...item.rows.flat()]) ?? []),
        ...(section.shown?.flatMap((item) => [item.name, item.expr, item.en, item.zh]) ?? []),
        section.code?.text ?? "",
      ];
    }),
  ]
    .join("\n")
    .toLowerCase();
}
