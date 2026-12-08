import type { Gloss } from "./types";

export const earlyGloss: Record<string, Gloss> = {
  "1": {
    blurb: "The 4Vs, scaling strategies, attribute types, data models, and the five-step analysis process. Every later lecture hangs on this frame.",
    revision: "The revision deck retests the 4Vs, scale-up/out, attributes, data models, structured vs unstructured data, and the five steps.",
    pitfalls: [
      "Ordinal values have an order. Do not average A/B/C unless the question explicitly turns them into numbers.",
      "JSON is semi-structured. Do not treat it as unstructured in the same way as an image.",
    ],
    sections: {
      assess: {
        title: "Numbers you must remember",
        paragraphs: [
          "The final exam is 70%. One double-sided A4 sheet of reference material is allowed, and you need a calculator. Two written assignments are 15% together. The project (code, report, presentation, groups of 3–4) is 15%.",
          "Late policy: within 24 hours, 20% off; from 24 to 48 hours, 40% off; after that, zero. Plagiarism is forbidden on every assessment, and so is generative AI.",
        ],
        bullets: [
          "Objectives: understand the challenge of big data; manage, store, and query different forms of data; know classical analysis and machine learning; know large-scale tools; discuss real applications.",
          "Order: 1 introduction, 2–3 classical analytics, 4 Hadoop/MapReduce, 5 HDFS/Spark, 6 neural networks, 7 graphs, 8 storage, 9 more analytics, 10 visualization, 11 cloud and revision, 12–13 project presentations.",
        ],
      },
      "4v": {
        title: "4Vs, not 5Vs",
        paragraphs: [
          "In this course, big data means data one ordinary computer cannot store or cannot scan. Only four Vs name that failure. If an option says Value or Variability, that is another syllabus, not this one.",
        ],
      },
      towards: {
        title: "Three high-level strategies",
        paragraphs: [
          "When one machine cannot cope, there are three moves: a stronger machine, more ordinary machines, or a faster and more useful algorithm. The technique list includes massive parallelism, huge storage, high-speed networks, high-performance computing, task and thread management, data mining, retrieval, machine learning, and visualization. Mining, machine learning, and visualization start in Lectures 2, 3, 6, and 10. Parallelism and storage start at Lecture 4.",
        ],
      },
      attr: {
        title: "Attribute types",
        paragraphs: [
          "Classify each column first. The type decides whether you may sort it, do arithmetic, or only treat it as a label. Separate qualitative from quantitative. Among qualitative attributes, nominal has no meaningful order (hair colour, city) and binary has only two states (0/1, present/absent, true/false). Among quantitative attributes, numerical supports arithmetic (age, temperature) and ordinal has an order but the gaps are not distances (grades A/B/C). The slide places timestamps under ordinal. Follow that in the exam. Outside this course a time difference can be added and subtracted, so a timestamp is usually an interval.",
        ],
      },
      models: {
        title: "Data models and structure",
        paragraphs: [
          "A model is how the data is laid out, and the layout decides whether you can query it by columns. Models listed in the course: relational, text, graph, images/videos, audio, spatial, XML, and JSON.",
        ],
      },
      five: {
        title: "Five-step analysis process",
        paragraphs: [
          "Every analysis in this course is these five steps. Later lectures only fill one step with a concrete method. A feature is a number the later method can use, such as a word count. Scaling stops a column with large units from dominating a distance.",
        ],
      },
      learn: {
        title: "Supervised vs unsupervised",
        paragraphs: [
          "Supervised means that, while training, you already know the correct answer y. For classification, y is a label. For regression, y is a number. Unsupervised has no y. You are looking for a hidden group, or for things that occur together.",
        ],
        bullets: [
          "A typical supervised pipeline learns a model from training examples, then predicts on inputs it has not seen.",
        ],
      },
    },
  },
  "2": {
    blurb: "Turn documents into vectors, then use cosine and TF-IDF to find similar documents. Then group points with k-means, DBSCAN, and hierarchical clustering.",
    revision: "The revision deck recomputes cosine on the three-document TF-IDF example and restates the three clustering families.",
    pitfalls: [
      "The IDF base is 2, because $log_2(3/2) ≈ 0.585$ and $log_2(3) ≈ 1.585$ match the slide.",
      "The IDF of hotel is 0, so a large tf still gives weight 0.",
      "Single-link tends to form chains. Complete-link prefers compact clusters.",
      "On raw counts, Document 2’s cosine ≈ 0.866 beats Document 1’s ≈ 0.756. After TF-IDF, Document 1 is the highest, at 0.866.",
    ],
    sections: {
      text: {
        title: "How text becomes numbers",
        paragraphs: [
          "A computer cannot read a sentence, so the first job is to turn the sentence into a list of numbers. Text has no fixed columns. Typical preprocessing: tokenization, stopword removal, and stemming (the Porter stemmer shortens words to stems). A batch of documents is a corpus. The distinct kept terms are the vocabulary.",
          "Bag-of-words ignores order and keeps only counts. It is one vector-space model: each document is a point in vocabulary space. Similar documents point in similar directions.",
        ],
      },
      cos: {
        title: "Inner product and cosine",
        paragraphs: [
          "Once two documents are arrows, similar means they point nearly the same way, not that one arrow is longer. The inner product multiplies matching coordinates and sums them. Length inflates it, so a long document looks more similar.",
          "Cosine divides by the lengths, so it measures the angle. On non-negative term vectors it falls between 0 and 1.",
          "The slide’s exercise keeps the same query (1, 1, 1, 0, 1) and asks for Document 2 (1, 0, 1, 0, 1) and Document 3 (0, 1, 2, 1, 0) before TF-IDF. Document 2 has dot product 1+0+1+0+1 = 3 and length √3, so the cosine is 3/(2√3) = √3/2 ≈ 0.866. Document 3 has dot product 3 and length √6, so the cosine is 3/(2√6) ≈ 0.612. On raw counts, Document 2’s 0.866 beats Document 1’s 0.756. After TF-IDF the ranking flips and Document 1 becomes 0.866. Do not reuse one answer for both questions.",
        ],
        bullets: [
          "$|x| = sqrt{x_1^2 + … + x_p^2}$",
          "$cos(q, x) = (q · x) / (|q| |x|)$",
        ],
      },
      tfidf: {
        title: "TF-IDF: the three documents",
        paragraphs: [
          "tf is how often the word appears in this document. idf penalises a word that appears in almost every document, because that word cannot tell the documents apart. tf(i, j) is how often term i occurs in document j. df(i) is how many documents contain term i. $idf(i) = log_2(N / df(i))$ with N = 3. The weight is $w = tf × idf$. A term scores high when it is frequent here and rare elsewhere.",
          "The three cosines keep the query as raw counts (1, 1, 1, 0, 1) and weight only the documents by TF-IDF. Hotel has idf 0, so document 1 is 0.585 × (1, 1, 0, 0, 1). The query itself is not 0.585. The 0.585 cancels in the cosine and leaves $√3 / 2 ≈ 0.866$. Document 2 keeps only quiet and nice, so the cosine is $1/√2 ≈ 0.707$. Document 3 overlaps the query only on cheap, about 0.173. If the query were also all 0.585s, the cosine would be 1, which is the wrong reading.",
        ],
      },
      dist: {
        title: "Numeric distance and the centroid",
        paragraphs: [
          "A larger similarity means more alike. Distance runs the other way: a larger number means the points are farther apart. A weight wi can scale each dimension.",
          "The slide’s centroid exercise is three vectors in three dimensions, not the two points above. x1 = (2, 6, 1), x2 = (3, 9, 4), x3 = (8, 3, 7). Average each coordinate: (2+3+8)/3 = 13/3 ≈ 4.333, (6+9+3)/3 = 6, (1+4+7)/3 = 4. The centre is (13/3, 6, 4). It does not have to equal any of the three points.",
        ],
      },
      kmeans: {
        title: "k-means",
        paragraphs: [
          "You choose how many groups you want. The method repeats two steps: give each point to the nearest centre, then move that centre to the average of its points, until the centres almost stop. A partitioning method: n points go into k groups, each point in exactly one group. Each group is represented by its centroid (the MacQueen 1967 version used here).",
        ],
        bullets: [
          "Limits: k must be chosen; the start matters; outliers pull centres; clusters tend to be spherical and similar in size.",
        ],
      },
      dbscan: {
        title: "DBSCAN",
        paragraphs: [
          "This time you do not choose the number of groups. Where points are dense enough, a cluster grows. A point that is too sparse is noise. A density method: a cluster keeps growing while the neighbourhood is dense, so the shape need not be round. Points that never get dense enough are noise. The parameters are Eps and MinPts.",
          "The slide has a second exercise. The coordinates are drawn, not printed as a number table, but the result is printed. MinPts = 4 and Eps = 2. The order is z, then y, then r, s, p, t, and finally u. One cluster remains: {z, y, r, s, p, t}. The cores are y and s. The border points are z, r, p, and t. The only outlier is u. The line 0, 1, 1.2, 8 below is a different example, so you can count a neighbourhood yourself. It is not that picture.",
        ],
        bullets: [
          "Pick an unprocessed point p and find its Eps-neighbourhood.",
          "If p is core, start a cluster, queue the unprocessed neighbours, and expand through any new core. Non-cores become border.",
          "If p is not core, leave it unassigned. It becomes border if a later core reaches it; otherwise it is an outlier at the end.",
        ],
      },
      hier: {
        title: "Agglomerative hierarchical clustering",
        paragraphs: [
          "Each point starts as its own group. Each step merges the two closest groups until one group remains. A different meaning of “close” builds a different tree. Bottom-up: each point starts as its own cluster. Repeatedly merge the closest pair until one cluster remains. The record of merges is the dendrogram. Four common definitions of “closest” are below.",
          "The slide’s single-link example has six points: p1 (0.40, 0.53), p2 (0.22, 0.38), p3 (0.35, 0.32), p4 (0.26, 0.19), p5 (0.08, 0.41), p6 (0.45, 0.30). The smallest cell is C3 against C6, 0.11, so that pair merges first. Next is C2 against C5 at 0.14. Then {C3,C6} against {C2,C5} is 0.15. C4 joins that cluster at 0.15. C1 joins last at 0.22. The A, B, C, D example compares the four linkages. It is not these six points.",
        ],
      },
    },
  },
  "3": {
    blurb: "Apriori pruning, information gain for decision trees, naïve Bayes, and why kNN is fragile.",
    revision: "The revision deck has support and confidence, the Apriori pruning picture, information gain on the fraud table, and Bayes’ theorem.",
    pitfalls: [
      "The denominator of confidence is count(X), not the number of transactions. Rules from one frequent itemset share its support.",
      "In the worked pass, {a,b,c} is pruned because {b,c} is not in L2. You do not count it first.",
      "Compute the parent entropy first, then subtract the weighted children. Refund’s 0.191 is smaller than Marital’s 0.281.",
      "Entropy uses log base 2.",
    ],
    sections: {
      ar: {
        title: "Association rules",
        paragraphs: [
          "A rule says “people who already have X often also have Y”. Support is how common that pair is. Confidence is, among people who have X, how often they also have Y. A rule is X ⇒ Y. X is the antecedent and Y the consequent. Both are nonempty and they are disjoint. The support of the rule is the support of the itemset X ∪ Y, so every split of one itemset shares one support and can have different confidences.",
          "The exam task is: given the transactions, min_sup and min_conf, list every rule that passes both. Listing every itemset is exponential, so Apriori keeps only the frequent itemsets and rules are generated from those.",
        ],
      },
      apriori: {
        title: "Two-step mining and Apriori",
        paragraphs: [
          "There are too many item combinations to count them all. Apriori’s idea is that if a combination is not common enough, you need not count any larger combination that contains it. The four transactions below run the whole mining procedure once. The minimum support count is 2 (support at least 2/4) and the minimum confidence is 0.6. This is the lecture procedure with numbers filled in, not the slide’s table.",
          "The slide’s own table uses items 1 to 5, and the minimum count is also 2, so the minimum support is 2/4 = 0.5. The single-item counts are {1}: 2, {2}: 3, {3}: 3, {4}: 1, {5}: 3. {4} fails, so nothing that contains 4 is counted later. The pairs that reach 2 are {1,3}, {2,3}, {2,5}, and {3,5}. {1,2} and {1,5} occur once and are dropped. The 3-itemset the slide counts is {2,3,5}, with count 2. A separate question: if the only frequent pairs are {AB}, {AD}, {BF}, {BD}, and {DF}, then {ADF} cannot be frequent, because {AF} is not in that list. Every subset of a frequent itemset must itself be frequent.",
        ],
      },
      tree: {
        title: "How a decision tree splits",
        paragraphs: [
          "A decision tree is a sequence of yes-or-no questions. Each answer sends you to the next question until you reach a class. The lecture uses 10 fraud rows: Refund (Yes/No), Marital Status (Single/Married/Divorced), Taxable Income (continuous), and the class Fraud (3 Yes, 7 No). The tree picks an attribute at each node. An if-then rule is one path from the root to a leaf.",
          "A nominal attribute can branch on one value or on a group of values. An ordinal attribute can be cut into ranges, but the original order must not be scrambled. A continuous attribute needs a threshold, producing ≤ and >.",
        ],
      },
      ig: {
        title: "Entropy and information gain",
        paragraphs: [
          "Entropy measures how mixed a group is. All one class means 0. A half-and-half group is as mixed as it gets. Information gain is how much that mixture falls after a split. The question with the largest fall sits at the top of the tree. Entropy measures impurity: $H = − Σ_{i=1}^{k} p_i log_2(p_i)$. A pure node has H = 0. For 3 Yes and 7 No out of 10: $−(0.3 log_2 0.3 + 0.7 log_2 0.7) ≈ 0.881$.",
          "$IG(A) = H(parent) − Σ_{c} (|c| / |parent|) H(c)$. Larger gain means purer children. The root is Marital Status.",
        ],
      },
      nb: {
        title: "Naïve Bayes",
        paragraphs: [
          "Naïve Bayes ranks a class by asking how reasonable the features would be if that class were true. The target is the posterior $P(Y|X)$. Bayes: $P(Y|X) = (P(X|Y) P(Y)) / P(X)$. The prior $P(Y)$ ignores the features. The likelihood $P(X|Y)$ is the probability of the features when the class is known. $P(X)$ is the same for every class, so it can be dropped when only the ranking matters.",
          "The naïve assumption says features are independent given the class, so $P(X|Y)$ is the product of each $P(x_i|Y)$. When you only rank classes, dividing by P(X) does not change the winner. The slides stress that it needs little training data and is fast, but the independence assumption often fails.",
          "One ranking, not the fraud table. Of 10 messages, 4 are spam and 6 are ham. The word free appears in 3 spam and 1 ham. Given free, the spam score is $(3/4)·(4/10) = 0.30$ and the ham score is $(1/6)·(6/10) = 0.10$. Predict spam.",
        ],
      },
      knn: {
        title: "kNN and the three trade-offs",
        paragraphs: [
          "kNN does not memorise a formula first. When a new point arrives, look at the k old points nearest to it and take the majority class. kNN is lazy: there is no model in advance. At prediction time, a distance from the Minkowski family (including Euclidean and Manhattan) finds k neighbours, and the majority class wins.",
        ],
        bullets: [
          "A decision tree is easy to explain and can be computed in parallel.",
          "kNN looks only at a few neighbours, so noise and outliers move the decision.",
          "Naïve Bayes can train on little data and is fast. The price is the independence assumption.",
        ],
      },
    },
  },
  "4": {
    blurb: "Express a large job as map, shuffle, and reduce, instead of writing locks and failure handling by hand.",
    revision: "The revision deck tests the four Hadoop pieces, word count, and the MapReduce program for average GPA of male students by year.",
    pitfalls: [
      "Put WHERE in map. The GROUP BY key is the emitted key. Put AVG in reduce.",
      "Do not compute the global average inside map. One mapper cannot see every male student.",
    ],
    sections: {
      hadoop: {
        title: "Hadoop answers two questions",
        paragraphs: [
          "Hadoop is a set of programs that lets many ordinary computers share one large job. It answers two questions: how to split the work, and how to split the files. Hadoop is Apache’s open-source distributed stack for processing and storing very large data. The two questions are how to process it across machines, and how to store it across machines.",
        ],
        bullets: [
          "MapReduce: parallel processing.",
          "HDFS: distributed storage. Details are in Lecture 5.",
          "YARN: resources and job scheduling.",
          "Common: utilities shared by the other pieces.",
        ],
      },
      why: {
        title: "Why not write the parallelism yourself",
        paragraphs: [
          "If you write the parallelism yourself, two workers can update the same count and one update is lost. MapReduce does not let you manage the lock. You write two functions. The framework sends equal keys to the same place. Word count leaves a single machine and immediately meets locks, memory, failures, and how workers share the job. MapReduce keeps the program as two functions. The framework sorts, groups, and retries.",
          "A good fit is a divide-and-conquer job where the same key can be sent to the same reducer.",
        ],
      },
      model: {
        title: "Map, shuffle, reduce",
        paragraphs: [
          "Think of the job as three steps. Map reads one share and writes (key, value) pairs. Shuffle moves equal keys together. Reduce sees one key and its list of values, then summarises that list.",
        ],
      },
      sql: {
        title: "The lecture SQL: average GPA of males by year",
        paragraphs: [
          "This SQL is practice for how MapReduce matches WHERE and GROUP BY. You are not being asked to write SQL in the exam. Table Student(id, name, year, gpa, gender), 10TB. The query is SELECT year, AVG(gpa) FROM Student WHERE gender = 'Male' GROUP BY year. Filter in map. Aggregate in reduce.",
        ],
      },
      limit: {
        title: "Limits",
        paragraphs: [
          "MapReduce fits “scan once, summarise once”. If the same data must be scanned again and again, every round writes to disk, so it is slow and it is a poor fit for a question that must be answered immediately. Each map/reduce round usually writes to disk, so iterative algorithms (many graph algorithms, repeated gradient descent) are expensive. It is also not a low-latency query engine. The key-value pattern is a narrow language, which is why Spark comes next.",
        ],
      },
    },
  },
  "5": {
    blurb: "Blocks, three replicas, and the NameNode; then RDD lineage and lazy transforms instead of writing to disk every step.",
    revision: "The revision deck shows HDFS and replication. Spark is lighter there, but the second half of Lecture 5 is still examinable.",
    pitfalls: [
      "The Secondary NameNode is not a hot standby. The merged image can lag.",
      "groupByKey is a transformation, not an action. collect is an action.",
      "These slides say 64MB blocks. Do not replace that with the later Hadoop default of 128MB.",
    ],
    sections: {
      whyhdfs: {
        title: "Why storage is distributed",
        paragraphs: [
          "A disk fails. If the file has only one copy, it is gone. HDFS cuts a large file into fixed-size blocks and keeps several copies of each block on different machines. Machines fail. That is normal. HDFS uses ordinary machines, cuts a large file into blocks, and replicates them so one disk or one node can die and the file remains.",
        ],
      },
      block: {
        title: "Blocks and replica placement",
        paragraphs: [
          "A block is one slice of a file. This course’s default is 64MB, not the 128MB you may have seen elsewhere. Each block has 3 copies by default, and they are deliberately not all on one rack, so a rack power failure does not destroy every copy. The slides say the default block size is 64MB (configurable). Each block has replicas. The default replication factor is 3.",
          "Rack-aware placement of three replicas: one on a node in the local rack, one on a node in another rack, and the third on a different node in that remote rack. Replica 4 and later are random. Clients read the nearest replica.",
        ],
      },
      roles: {
        title: "NameNode, DataNode, Secondary NameNode",
        paragraphs: [
          "The NameNode is a directory. It knows which blocks make a file and which machines hold them. It does not store the file bytes. DataNodes store the blocks. The Secondary NameNode only tidies a checkpoint of that directory. It is not a standby that takes over the moment the NameNode dies.",
        ],
        bullets: [
          "The NameNode is the master. It stores only metadata: which blocks form a file, and which DataNodes hold them. It does not store file bytes.",
          "A DataNode is a slave. It stores blocks and reports liveness with heartbeats. A missed heartbeat means the node is dead, and the replication engine replaces the lost copies.",
          "The Secondary NameNode periodically merges FsImage and the EditLog, then sends the image back. That shortens restart. It can keep a copy, but the copy is not the latest state and it does not take over live.",
        ],
      },
      rw: {
        title: "Reads, writes, locality, failure",
        paragraphs: [
          "On a read, the client asks the NameNode where the blocks are, then talks to the DataNodes directly. File bytes do not pass through the NameNode. A write also asks the NameNode for a plan, then writes along the replica pipeline.",
          "MapReduce on HDFS tries to place a map task on the node that already holds the block (locality). If the load is uneven, a finished worker can speculatively re-run a straggler. Failure is handled by re-execution, not by locks you write.",
        ],
      },
      spark: {
        title: "Spark: RDDs, narrow and wide transforms, actions",
        paragraphs: [
          "Spark is for jobs that scan the same data many times. It tries to keep that data in memory instead of writing it to disk every round. If memory runs out, part of it can still spill to disk. An RDD is data that cannot be edited in place, is already split, and sits on many machines. A lost piece is recomputed from the recipe, rather than copying every intermediate result in advance. Spark keeps data in memory, so iterative jobs need not write to disk every step. A partition can still spill to disk when memory is short. An RDD is immutable, distributed, and partitioned. A lost partition is recomputed from lineage.",
          "An action triggers the DAG: count, collect, take/show, saveAsTextFile. A DataFrame is a higher-level API with columns.",
        ],
      },
    },
  },
  "6": {
    blurb: "Start from a weighted sum. AND uses −30, 20, 20. Two layers build XNOR. Then softmax, both costs, the chain rule, a billion convolution weights, and the GAN loss.",
    revision: "The revision deck stops at the logistic neuron, MSE, and how a one-layer net takes a gradient in w. You should be able to substitute all four AND rows.",
    pitfalls: [
      "The AND weights −30, 20, 20 are on the slide. The OR weights are left blank. The −10, 20, 20 on this page is only a set that works.",
      "The 0s and 1s in the XNOR table are the sign of z. Sigmoid at ±10 or ±30 is only very close to 0 or 1.",
      "The larger softmax entry for scores (0, 2) equals σ(2) ≈ 0.881. The fraud entropy 0.881 is a different question.",
      "The cross-entropy slide writes log. The numbers here use ln. −ln(0.8) ≈ 0.223, not −log₂(0.8) ≈ 0.322, and not the MSE 0.04.",
      "The GAN generator cannot change the first term, log D(x). It only moves the second term.",
      "Underfitting, as on the slide: more data, or a more powerful model. Overfitting is feature selection or regularization.",
    ],
    sections: {
      neuron: {
        title: "One neuron: a threshold, AND, and the sigmoid",
        paragraphs: [
          "A neuron does one piece of arithmetic. Multiply each input by its weight, add them, and add a bias. That sum is z. The old wording was “output 1 when the weighted sum is at least −b”. You can write b as a weight w0 on an input that is always 1, so there is no separate threshold. The rule becomes: a = 1 if w·x ≥ 0, otherwise a = 0. One straight cut like this can only separate classes that a straight line can separate.",
          "The lecture’s AND is this formula with numbers filled in. The inputs x1 and x2 are each 0 or 1. The weights are w1 = 20 and w2 = 20, and the bias is w0 = −30. Every row starts by computing z = −30 + 20 x1 + 20 x2. Substitute the four rows. Do not memorise the results.",
          "(0, 0): z = −30. (0, 1) and (1, 0): z = −30 + 20 = −10. (1, 1): z = −30 + 20 + 20 = 10. Read with the threshold: a negative z outputs 0 and a positive z outputs 1, so only (1, 1) is 1. Both inputs must be 1. That is AND.",
          "A logistic neuron does not chop z into 0 or 1. It applies a sigmoid: σ(z) = 1 / (1 + e^{−z}), with e ≈ 2.71828. σ(0) = 1/(1+1) = 0.5. A large positive z is near 1 and a large negative z is near 0, so the output can be read as a probability. e^{10} ≈ 22026, so σ(10) = 1/(1 + 1/22026) ≈ 0.99995 and σ(−10) ≈ 1/22026 ≈ 0.000045. σ(−30) is even closer to 0. The slide therefore writes ≈0 and ≈1.",
        ],
      },
      xnor: {
        title: "The OR question marks, and how two layers make XNOR",
        paragraphs: [
          "OR should output 0 for (0,0) and 1 for the other three rows. The slide leaves the three weights as question marks. It does not print numbers. One set that works, which you must not treat as the slide’s answer, is w0 = −10, w1 = 20, w2 = 20, so z = −10 + 20 x1 + 20 x2. (0,0) gives −10. The other three rows give 10 or 30. After the sigmoid those are near 0 and near 1.",
          "XNOR’s targets sit on the diagonal: (0,0)→1, (0,1)→0, (1,0)→0, (1,1)→1. The two 1s are in opposite corners. Any straight line that keeps both 1s on the same side also keeps a 0 on that side. One linear neuron cannot do XNOR. The dashed line in the figure only says that one cut fails.",
          "One extra layer can. Two hidden neurons, then one output. a1 is the AND above: bias −30, weights 20 and 20. a2 is 1 only when both inputs are 0: bias +10, weights −20 and −20, so z2 = 10 − 20 x1 − 20 x2. The output ORs a1 and a2: bias −10, weights 20 and 20, so zh = −10 + 20 a1 + 20 a2. The 0s and 1s in the table are the sign of z. Sigmoid of the same z is only very close to 0 or 1.",
          "Walk (0,0) in full, then do the other three rows yourself and check the table. z1 = −30 + 20×0 + 20×0 = −30, so a1 = 0. z2 = 10 − 0 − 0 = 10, so a2 = 1. zh = −10 + 20×0 + 20×1 = 10, so h = 1. The XNOR label at (0,0) is also 1.",
        ],
      },
      multi: {
        title: "Layer notation, then softmax",
        paragraphs: [
          "The layer notation only says which layer and which output. a_i^{(j)} is the output of neuron i in layer j. The weight on an arrow is multiplied by the previous output and then added into this z. Every neuron does the same arithmetic as AND: z = bias + Σ weight × previous output, then the activation. Learn the arithmetic before the subscripts.",
          "A matrix is the same arithmetic on one line. Put a 1 in front of the input so the bias has something to multiply. a^{(1)} = f(W^{(1)} x). Put another 1 in front before the next layer: a^{(2)} = f(W^{(2)} a^{(1)}). The network is the outer function wrapped around the inner one. Check one AND row: x = (1, 0, 1), weights (−30, 20, 20), z = −30 + 0 + 20 = −10. That is the row (x1, x2) = (0, 1).",
          "With more than two classes, the last layer gives one score per class and the prediction is the largest score. The slide draws 0.2, 0.1, 0.05, and 0.3 and asks which class. The largest is 0.3, so you pick that class. The four numbers add to 0.65, not 1, so they are not probabilities yet.",
          "Softmax is what turns scores into probabilities that add to 1. s_i = e^{a_i} / Σ_j e^{a_j}. The worked scores are (0, 2), not the four numbers on the slide: e^0 = 1, e^2 ≈ 7.389, the denominator is ≈ 8.389, and the probabilities are about 0.119 and 0.881. The larger one equals σ(2) = 1/(1+e^{−2}), because e^2 / (1 + e^2) is the sigmoid. It is not the Lecture 3 fraud entropy of 0.881. Same digits, three sources. Do not write them as one question.",
        ],
      },
      loss: {
        title: "MSE and cross-entropy",
        paragraphs: [
          "After the forward pass you have a prediction h and a true answer y. The cost is one number. It is larger when h is more wrong. Training does one thing: change the weights so this number falls. Classification may use either formula below. They do not produce the same number, so do not put both answers in one box.",
          "The MSE on the slide is L = (1/2) Σ_j (h_j − y_j)^2. The 1/2 is there so it cancels the 2 from differentiation. Example: y = (1, 0) and h = (0.8, 0.2). The two errors are −0.2 and 0.2. The sum of squares is 0.04 + 0.04 = 0.08, and half of that is 0.04. If h is exactly (1, 0), L = 0.",
          "The cross-entropy on the slide is L = −Σ_j y_j log h_j. A one-hot label has a single 1, so only −log(probability of the true class) remains. An h whose y is 0 does not enter. The slide writes log and does not name the base. The numbers here use the natural log ln, because that is the base in the sigmoid derivative later. −ln(0.8) ≈ 0.223. If you use the log₂ from entropy by mistake, −log₂(0.8) ≈ 0.322. For this same y and h, the cross-entropy is 0.223, not the MSE 0.04.",
        ],
        bullets: [
          "MSE: $L = (1/2) Σ_j (h_j − y_j)^2$. The numbers above give 0.04.",
          "Cross-entropy: $L = −Σ_j y_j ln(h_j)$. For a one-hot label this is −ln(probability of the true class). The numbers above give −ln(0.8) ≈ 0.223.",
          "σ(0) = 0.5. σ(2) = 1/(1+e^{−2}) ≈ 0.881, and that equals the larger softmax entry of scores (0, 2). The fraud entropy 0.881 is a different question.",
        ],
      },
      bp: {
        title: "The gradient: one calculus line, then one neuron",
        paragraphs: [
          "Gradient descent takes a small step from the current weights in the direction that lowers the cost. The slide’s update is w := w − α ∂J/∂w. The minus sign walks against the slope. α is the step size, called the learning rate. In one round, every weight is computed from the old values, and then they all change together. Do not update one weight and then use the new value for the next weight.",
          "Before any network, the slide does one calculus line so you can see “outside derivative times inside derivative”. z = (1/2)(x − 5)^2. Split it into y = x − 5 and z = (1/2) y^2. The outside derivative in y is y. The inside derivative in x is 1. So dz/dx = x − 5. At x = 7, y = 2, z = (1/2)×2² = 2, and the slope is 2. At x = 7.1, y = 2.1 and z = (1/2)×2.1² = 2.205, a rise of 0.205. Then 0.205 / 0.1 ≈ 2.05, close to the slope 2. There is no neuron here. This is only the chain rule.",
          "One neuron is three functions stacked: J depends on a, a = σ(z), and z = w0 + w x. So ∂J/∂w = (∂J/∂a) × (∂a/∂z) × (∂z/∂w). The three factors multiply. They are not added. ∂J/∂a is the derivative of the cost, ∂a/∂z is the derivative of the activation, and ∂z/∂w is the input sitting next to that weight.",
          "Substitute the numbers. z = 0, so a = σ(0) = 0.5. The label is y = 1. The input this weight multiplies is x = 2. α = 0.1. The cost is (1/2)(a − y)^2. ∂J/∂a = a − y = 0.5 − 1 = −0.5, because the leading 1/2 cancels the 2 from differentiation. The sigmoid derivative is a(1 − a) = 0.5 × 0.5 = 0.25. ∂z/∂w = x = 2. The product is (−0.5) × 0.25 × 2 = −0.25. The new weight is 0 − 0.1 × (−0.25) = 0.025. A negative gradient means this weight should increase. z rises, and a moves from 0.5 toward the label 1.",
          "With two layers, do not recompute J from scratch for every earlier weight. The output layer first computes ∂J/∂z. A weight in the previous layer reaches that number by multiplying the weight on the arrow that connects them, then its own activation derivative, then its own input. The output’s ∂J/∂z is reused. That is what the slide means by avoiding repeated calculation. Walking from the output back toward the input is backpropagation. For several training examples: go forward to get a, go backward to get the gradient, add the gradients, and only then take one step.",
        ],
      },
      cnn: {
        title: "Images: a billion weights, convolution, pooling",
        paragraphs: [
          "A 1000×1000 picture has 1,000,000 pixels. If the next layer has 1000 neurons and every neuron connects to the whole picture, the number of weights is 1000 × 1000 × 1000 = 1,000,000,000. The slide’s “1B parameters” is this product. A fully connected layer is expensive on an image because of this multiplication.",
          "Edges and corners usually occupy a small patch, and they can appear anywhere. So each neuron looks at a patch, and every position shares one set of filter weights. The slide first cuts the view down to 100×100: one neuron has 10,000 weights, and 1000 neurons have 10,000,000, which is 100 times smaller than a billion. Convolution goes further: the whole picture shares one small filter, instead of each position keeping its own 100×100.",
          "The convolution step itself is small. Lay the window on the picture, multiply matching cells, add, then move by the stride. The slide draws a 3×3 filter with stride 1. Stride is how many pixels the window moves. The cells below are not the pixels in the slide’s picture (those numbers are not readable). They are the same multiplication. The window is 1 2 0 / 0 1 3 / 2 0 1 and the filter is 1 0 0 / 0 1 0 / 0 0 1. Only the three diagonal cells are nonzero: 1×1, 1×1, and 1×1, and the sum is 3.",
          "Pooling has no weights to learn. On each activation map, independently, it turns a small patch into one number. The picture gets smaller, so the next layer is cheaper, which is why the slide says pooling can speed up training. Max keeps the largest number. Average keeps the mean. A 2×2 patch of 1, 3, 2, 0 has max 3 and average (1+3+2+0)/4 = 1.5.",
        ],
      },
      gan: {
        title: "The GAN loss, and fit",
        paragraphs: [
          "Two networks train together. The generator takes a random noise z and returns a fake image G(z). The discriminator looks at an image and returns a number from 0 to 1. Closer to 1 means it thinks the image is real. D wants to catch the fake. G wants D to give the fake a high score.",
          "The loss on the slide is L = E_x[log D(x)] + E_z[log(1 − D(G(z)))]. E_x is an average over real images. E_z is an average over noise. D(x) is how real D thinks a real image is. D(G(z)) is how real D thinks a fake image is. D wants L to rise. G wants L to fall. The first term only sees real images, so G cannot change it. G can only push the second term.",
          "Substitute one pair. This pair is a worked example, not a table on the slide. D(real) = 0.9 and D(fake) = 0.2. Using ln: ln(0.9) ≈ −0.105 and ln(1 − 0.2) = ln(0.8) ≈ −0.223, so L ≈ −0.328. D wants 0.9 closer to 1 and 0.2 closer to 0. Both logs then rise toward ln(1) = 0. G wants 0.2 closer to 1. Then 1 − D(fake) goes toward 0, the log goes toward negative infinity, and L falls. One player wants the loss up and the other wants it down. That is the min-max game.",
          "The point where neither player wants to move is a Nash equilibrium: if the other player freezes, changing your own strategy does not help. The slide says every finite game has at least one. This course does not ask you to compute a Nash number. GPT and diffusion are other generative models on nearby slides. They are not this L, and they are not calculation questions.",
          "Underfitting means the training data is not fitted and the training error stays high. Overfitting means the training fit is too tight and a new point is wrong. Bias is a wrong assumption, such as insisting on a straight line. Variance means a small change in the training set makes the model change a lot. The two cards are the slide’s remedies. For underfitting, the exam follows the slide: more data, or a more powerful model. Outside this course, more data is more often the remedy for high variance. Do not rewrite that in the exam.",
        ],
      },
    },
  },
};
