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
    blurb: "From a linear neuron to sigmoid, softmax, and backpropagation, then CNN, GAN, and overfitting.",
    revision: "The revision deck stops at the logistic neuron, MSE, and how a one-layer net takes a gradient in w.",
    pitfalls: [
      "The softmax denominator is the sum over all classes, not a comparison with the largest score only.",
      "For underfitting the slides say more data and a more powerful model. Overfitting is feature selection or regularization.",
      "XNOR is not linearly separable. One linear neuron cannot do it.",
    ],
    sections: {
      neuron: {
        title: "Linear neuron and logistic neuron",
        paragraphs: [
          "A neuron is a small calculation: multiply the inputs by weights, add them, then decide the output. A linear output is a straight cut, so it can only separate classes that a straight line can separate. A neuron takes a vector x, often with an extra constant 1 for the bias. The parameters are θ or w. A linear output h = w · x can only make a linearly separable decision.",
          "A logistic neuron wraps a sigmoid: $h = 1 / (1 + e^{(−z)})$, $z = w · x$. The base is $e ≈ 2.718$. The output lies in (0, 1) and can be read as a probability for binary classification. AND and OR are linearly separable. XNOR is not, so more than one layer is required.",
        ],
      },
      multi: {
        title: "Multiple layers and softmax",
        paragraphs: [
          "When one layer is not enough, stack layers. One layer’s output becomes the next layer’s input, so the decision can bend. With more than two classes, the last layer first gives each class a score. Softmax turns those scores into probabilities that add up to 1. In a multilayer net, one layer’s activations are the next layer’s inputs. For k classes, the last layer produces k scores a, and softmax turns them into probabilities.",
          "$s_i = exp(a_i) / Σ_{j=1}^{k} exp(a_j)$. The denominator makes the k numbers sum to 1. If one $a_i$ is much larger than the others, its probability goes toward 1.",
        ],
      },
      loss: {
        title: "Two costs",
        paragraphs: [
          "The cost measures how far the prediction is from the correct answer. Training changes the weights so this number falls. MSE measures a numeric gap. Cross-entropy is for classification: a low probability on the correct class makes a large loss. The log here is the natural log, not the log₂ used for entropy.",
        ],
        bullets: [
          "MSE: $L = (1/2) Σ_{i=1}^{m} (h_i − y_i)^2$. Closer predictions give a smaller loss. Classification can use it too.",
          "Cross-entropy: $L = − Σ_{i=1}^{k} y_i ln(h_i)$. A one-hot label has a single 1, so this is −ln(probability of the true class). The base is the natural log, not the log₂ of entropy. −ln(0.8) ≈ 0.223, while −log₂(0.8) ≈ 0.322.",
          "Training changes θ so the cost falls.",
        ],
      },
      bp: {
        title: "Gradient descent and backpropagation",
        paragraphs: [
          "You know the cost should fall, but there are many weights. The gradient says whether each weight should go up or down. The learning rate α is how large that step is. Backpropagation is the chain rule, multiplied backward from the output one layer at a time. The simplest one-layer case is $z = w_0 + w_1 x$, $a = f(z)$, and J is the cost between a and y. The update is $w := w − α ∂J/∂w$. α is the learning rate.",
          "J is a composition, so the chain rule multiplies the derivative of the loss w.r.t. a, the derivative of the activation w.r.t. z, and the derivative of z w.r.t. that weight. In a deeper net the product runs backward from the output. That is backpropagation. Several training examples accumulate or average the gradient.",
        ],
      },
      cnn: {
        title: "Images: convolution and pooling",
        paragraphs: [
          "If every pixel connected to every output, an image would need an unrealistic number of weights. Convolution slides a small window and, at each step, multiplies and adds. Pooling then collapses a small patch into one number, so the picture and the computation both shrink. A fully connected layer on an image has too many parameters. A convolutional layer connects each output only to a local region. A small filter (the lecture uses 3×3) slides over the input, and each step is a sum of element-wise products. Stride is how many pixels the filter moves.",
          "Pooling runs independently on each activation map and makes the representation smaller. Max pooling and average pooling are the common ones. Pooling can also speed up training.",
        ],
      },
      gan: {
        title: "GANs and fit",
        paragraphs: [
          "A GAN is two players working against each other. One makes fake samples. The other tells real from fake. The maker wants to fool the judge. The judge wants to catch the fake. A GAN is a min-max game: the generator makes samples and the discriminator tells real from fake. The balance is a Nash equilibrium. GPT and diffusion appear on nearby slides as other generative models. They are not GANs and they are not calculation questions.",
        ],
      },
    },
  },
};
