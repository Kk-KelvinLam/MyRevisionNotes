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
    text: "Lec 1 先決定屬性同五步流程。Lec 2 把文字切成向量。Lec 3 在向量或交易上做規則同分類。Lec 6 同 Lec 9 把「找一組參數令 cost 下降」寫成梯度。",
    textEn: "Lecture 1 fixes attribute types and the five steps. Lecture 2 turns text into vectors. Lecture 3 builds rules and classifiers. Lectures 6 and 9 write “change the parameters so the cost falls” as a gradient.",
    lectures: ["1", "2", "3", "6", "9"],
  },
  {
    id: "sim",
    title: "相似度是同一件事的幾種寫法",
    titleEn: "Similarity, written several ways",
    text: "文件用內積同 cosine。點用 Euclidean 或 Manhattan，k-means 用它找最近中心，kNN 用它找鄰居。圖上的 Jaccard 改看鄰居集合，不再看座標。",
    textEn: "Documents use the inner product and cosine. Points use Euclidean or Manhattan distance: k-means finds the nearest centre, kNN finds neighbours. Jaccard on a graph compares neighbour sets instead of coordinates.",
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
    text: "表格式的點用 k-means、DBSCAN、層次聚類。圖用連通分量、聚類係數同社群：邊密的一組，而不是座標接近的一組。",
    textEn: "Points in a table use k-means, DBSCAN, and hierarchical clustering. Graphs use connected components, the clustering coefficient, and communities: a group that is dense in edges, not a group that is close in coordinates.",
    lectures: ["2", "7"],
  },
  {
    id: "exam",
    title: "要會用手算的數字",
    titleEn: "Numbers you should compute by hand",
    text: "TF-IDF 的 0.585 / 0 同 cosine 0.866。Centroid。Support 同 confidence。Entropy 0.881、IG 0.191 對 0.281。Sigmoid。Closeness 1/9。Amdahl 2.5。三期移動平均 12.67。PCA 大特徵值約 102.86。",
    textEn: "TF-IDF 0.585 / 0 and cosine 0.866. Centroid. Support and confidence. Entropy 0.881, IG 0.191 versus 0.281. Sigmoid. Closeness 1/9. Amdahl 2.5. A three-period moving average 12.67. PCA’s large eigenvalue about 102.86.",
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
