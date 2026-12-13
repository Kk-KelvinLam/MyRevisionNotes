import { writeFileSync } from "node:fs";
import katex from "katex";

const eq = (tex) =>
  katex.renderToString(tex, { throwOnError: true, displayMode: false, output: "html" });

const lec = (n, title, terms, concept, formula, steps) => `<article>
  <h2>${n} · ${title}</h2>
  <p><b>Terms.</b> ${terms}</p>
  <p><b>Concept.</b> ${concept}</p>
  <p class="eq"><b>Formula.</b> ${formula}</p>
  <p><b>Steps.</b> ${steps}</p>
</article>`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>COMP5434 by lecture v2</title>
<link rel="stylesheet" href="file:///workspace/node_modules/katex/dist/katex.min.css" />
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
    color: #1c1915;
    font-size: 7.15pt;
    line-height: 1.26;
  }
  .page {
    width: 210mm; height: 297mm;
    padding: 5.2mm 5.4mm 4.4mm;
    page-break-after: always;
    position: relative; overflow: hidden;
  }
  .page:last-child { page-break-after: auto; }
  header {
    display: flex; justify-content: space-between; align-items: baseline;
    border-bottom: 1.3pt solid #0f6e5c; padding-bottom: 0.7mm; margin-bottom: 1.4mm;
  }
  header h1 { margin: 0; font-size: 11pt; letter-spacing: -0.02em; line-height: 1; }
  header h1 span { color: #0f6e5c; }
  header p { margin: 0; font-size: 6.5pt; color: #5c564e; }
  .cols { columns: 2; column-gap: 3.2mm; }
  article { margin: 0 0 1.45mm; break-inside: avoid; }
  h2 {
    margin: 0 0 0.35mm; font-size: 8.1pt; color: #0f6e5c;
    border-bottom: 0.35pt solid #c9ddd6; line-height: 1.12;
  }
  p { margin: 0.22mm 0; }
  b { font-weight: 700; }
  .eq .katex { font-size: 0.96em; }
  .warn { color: #7a3e16; }
  .foot {
    position: absolute; left: 5.4mm; right: 5.4mm; bottom: 2.2mm;
    border-top: 0.35pt solid #ddd4c6; padding-top: 0.45mm;
    font-size: 6.1pt; color: #6e675e;
    display: flex; justify-content: space-between;
  }
</style>
</head>
<body>
<section class="page">
  <header>
    <h1><span>COMP5434</span> · v2 steps</h1>
    <p>Side A · calculations are the order you write, not a stored answer</p>
  </header>
  <div class="cols">
      ${lec(
        1,
        "Introduction and scaling",
        "Volume, Velocity, Variety, Veracity. Nominal, binary, ordinal, numerical. Scale up, scale out.",
        "Only four V’s. Value is not one. A timestamp is ordinal on the slide. JSON is semi-structured. Pixels are unstructured until feature extraction. Supervised has a label. Extra storage does not fix Veracity.",
        `Range ${eq("(x-\\min)/(\\max-\\min)")}. &nbsp; ${eq("z=(x-\\mu)/\\sigma")}.<br/>Population ${eq("\\sigma=\\sqrt{\\sum(x-\\mu)^2/n}")}. Sample ${eq("s=\\sqrt{\\sum(x-\\bar x)^2/(n-1)}")}.`,
        "1) Name the V. Size of the store is Volume. Arrival rate is Velocity. Mixed types are Variety. Wrong readings are Veracity. Adding disks does not fix Veracity. 2) One stronger machine is scale up. Adding machines is scale out. 3) Match the five steps by the verb: retrieve = Acquire, merge or deduplicate = Prepare, train = Analyze, charts = Report, change an action = Act. 4) Matrix: write the nodes in the stated order along both axes. Diagonal is 0. A missing edge is 0. An undirected edge is written twice, symmetrically. 5) Min-max: write (x − min) / (max − min). Show the subtraction and the width. 6) Standard deviation, in this order: count the values you kept; μ = sum / n, show the sum; write every x − μ; square each; add the squares; divide by n if the question says population, or by n−1 if it says sample or it is Lecture 10’s covariance; square root. The square root is σ. The quantity before the root is the variance. 7) z = (x − μ) / σ, using that same μ and σ. If σ is given, skip step 6. On the paper: a column x, a column x−μ, a column of squares, the sum, the division, the square root, then one line for z. For a matrix, draw the grid in the stated order, enter the given edges, mirror them if the graph is undirected, and fill every other cell with 0. Log scaling is for a wide range: replace x by log(x). Clipping: if x is below the floor write the floor, if above the ceiling write the ceiling, then continue. Prepare order is integrate, clean, extract features, then scale. Extraction makes the numbers. Scaling does not.",
      )}
      ${lec(
        2,
        "Similarity and clustering",
        "tf, df, idf, cosine, centroid, k-means, DBSCAN, single / complete / average / centroid link.",
        "idf is log base 2. A word in every document has idf 0. The query stays raw. Only documents are multiplied by tf-idf. Outliers pull a k-means centre. Single-link chains. Complete-link stays compact. Slide DBSCAN: MinPts 4, Eps 2.",
        `${eq("w=\\mathrm{tf}\\cdot\\log_2(N/\\mathrm{df})")} &nbsp; ${eq("q\\cdot x=\\sum q_i x_i")} &nbsp; ${eq("\\cos=(q\\cdot x)/(|q|\\,|x|)")}<br/>${eq("\\mathrm{Manhattan}=\\sum_i|x_i-y_i|")} &nbsp; ${eq("\\mathrm{Euclidean}=\\sqrt{\\sum_i(x_i-y_i)^2}")} &nbsp; ${eq("c=(\\sum x)/n")}`,
        "1) idf = log₂(N/df). Write N and df. If df = N, log₂ 1 = 0 and that term stays 0. Multiply tf by idf for document cells only. Leave the query as raw counts. If the question prints another TF or IDF, use the printed one. 2) Cosine: write the dot product term by term, add it, then divide by |q| and |x|. Each length is the square root of the sum of squares of that vector. Use the weighted document, not the raw one. 3) Manhattan adds the absolute gaps. Euclidean squares the gaps, adds, then one square root. Do not stop at the sum of squares. 4) Centroid of a group: sum of x / count, sum of y / count. Do this separately for each coordinate. 5) Distance between groups, after every pairwise distance is known: single takes the minimum, complete takes the maximum, average takes the mean of those pairwise distances, centroid-link takes the distance between the two centroids from step 4. 6) k-means, one iteration: for every point, distance to centre 1, centre 2, …. Assign the smallest. If two distances tie, the smaller centre index wins. Then, for each centre, the new coordinates are the mean of the points just assigned to it. The next iteration uses these new centres, not the old ones. Stop at the iteration count they give. 7) DBSCAN: count neighbours inside Eps, including the rule the question states for the point itself. Count ≥ MinPts means core. Walk from core to core. A point reached but not core is border. Unreached is an outlier. On the paper for distances: one row per point and one column per centre. If Euclidean, show the sum of squares and then the root. Mark the smallest entry in the row. For the update, list the members, add each coordinate, and divide by the count.",
      )}
      ${lec(
        3,
        "Rules, trees, Bayes, kNN",
        "support, confidence, Apriori, entropy, information gain, naïve Bayes, kNN.",
        "Rules from one itemset share support and differ in confidence. An infrequent set kills every superset. A pure node has entropy 0. P(X) is the same for every class. kNN is a lazy learner: it stores the points.",
        `${eq("\\mathrm{sup}=\\mathrm{count}(X\\cup Y)/|D|")} &nbsp; ${eq("\\mathrm{conf}=\\mathrm{count}(X\\cup Y)/\\mathrm{count}(X)")}<br/>${eq("H=-\\sum p_i\\log_2 p_i")} &nbsp; ${eq("\\mathrm{IG}=H(\\mathrm{parent})-\\sum(|c|/|\\mathrm{parent}|)H(c)")}<br/>${eq("P(Y|X)=P(X|Y)P(Y)/P(X)")}`,
        "1) Support of a set = how many transactions contain it, divided by |D|. Write the count before the fraction. 2) A rule X→Y: confidence = count(X∪Y) / count(X). The denominator is the antecedent only. Every rule from the same itemset has the same support and a different confidence. 3) Apriori: count every single item. Delete those under minsup. Build a pair only from survivors, count it, delete again. A larger set is allowed only when every one of its subsets survived the previous round. If one pair is missing, throw the triple away before counting it. After the frequent sets are known, emit every split X→Y and delete rules under min confidence. 4) Entropy of a node: p = count / node size for each class, then H = −Σ p log₂ p. A node with one class has H = 0. 5) Information gain: compute H of the parent. For each branch, compute H, multiply by (branch size / parent size), add those. IG = parent H − that sum. Split on the largest IG. 6) Naïve Bayes: rows in the class / all rows = P(Y). For each feature, rows in the class with that value / rows in the class = P(x|Y). Multiply P(Y) by every P(x|Y). Do this for each class. The larger product wins. Do not divide by P(X). If one feature count is 0, that product is 0. 7) kNN: distance from the query to every stored point. Sort. Keep k. Count labels among those k only. The majority label is the answer. On the paper: an L1 count table, cross out cells under minsup, then a pair table. Next to a rejected triple write the subset that was missing. For a tree, write H on the parent and on every branch before subtracting. For Bayes, one column per class: the prior, one fraction per feature, then the product. Circle the larger product. For kNN, a distance column, sort it, and draw a line under the k-th.",
      )}
      ${lec(
        4,
        "MapReduce",
        "map, shuffle, reduce, JobTracker, TaskTracker, heartbeat.",
        "Map is the filter. Reduce sees one key’s list and is the aggregate. One mapper must not compute a global average. Heartbeat finds a dead node, not load imbalance. Many iterations, or a millisecond answer, are the wrong job.",
        "map emits (key, value). Reduce folds one list.",
        "1) Decide the key. Word count: each token is (word, 1). A group average: drop the unwanted rows in the map, emit (group, value). 2) Shuffle gathers one key. 3) Reduce sums that list, or averages that list only. 4) Write the reduce output. Do not update a global total inside the map. On the paper: name the input row, the key you emit, what the map drops, and the single aggregate the reducer returns for that key. A group mean is the sum of the list divided by the length of that list, not by the whole file.",
      )}
      ${lec(
        5,
        "HDFS and Spark",
        "NameNode, DataNode, block, replica, RDD, narrow, wide, action, lineage.",
        "NameNode keeps metadata. The working copy is in memory. FsImage is the copy on disk, and merging it with the edit log shortens a restart. DataNodes store bytes. Secondary NameNode is not a hot standby. A lost partition is recomputed from lineage. Spark can still spill to disk.",
        "Block 64MB. Replication 3.",
        "1) Cut the file into 64MB blocks. The last block may be short. Do not write 128MB. 2) Three replicas: one on the local rack, two on a remote rack on different nodes. 3) Read the nearest DataNode. If it fails, read another replica. A slow task is rerun. 4) map and filter are narrow. groupByKey and reduceByKey are wide, and they are still transformations. count, collect, and save are the actions that run the job. On the paper for the file: divide the size by 64MB. The integer part is full blocks. A remainder is one more short block. Do not round the block size up to 128. Replicas = 3 times the number of blocks. A read uses the closest replica. Failure moves to another replica. A slow copy is recomputed, not waited on forever.",
      )}
      ${lec(
        6,
        "Networks, loss, backprop, convolution",
        "threshold, sigmoid, softmax, MSE, cross-entropy, chain rule, pooling.",
        "XNOR is not one straight line, so it needs a hidden layer. Lecture 6 MSE has 1/2 and no 1/m. The slide’s cross-entropy writes log and does not name the base. A number here uses ln. Underfit: more data or a stronger model. Overfit: drop features, or shrink the weights.",
        `${eq("\\sigma(z)=1/(1+e^{-z})")} &nbsp; ${eq("\\sigma'=a(1-a)")} &nbsp; ${eq("s_i=e^{a_i}/\\sum_j e^{a_j}")}<br/>${eq("L_{\\mathrm{MSE}}=\\tfrac12\\sum_j(h_j-y_j)^2")} &nbsp; ${eq("L_{\\mathrm{CE}}=-\\sum_j y_j\\log h_j")} &nbsp; ${eq("w:=w-\\alpha\\,\\partial J/\\partial w")}<br/>${eq("\\partial J/\\partial w=(\\partial J/\\partial a)(\\partial a/\\partial z)(\\partial z/\\partial w)")} &nbsp; ${eq("\\tfrac{d}{dx}[\\tfrac12(x-5)^2]=x-5")}<br/>${eq("L=\\mathbb{E}_x[\\log D(x)]+\\mathbb{E}_z[\\log(1-D(G(z)))]")} &nbsp; ${eq("a=1\\text{ if }w\\cdot x\\ge 0")} &nbsp; output side ${eq("(n-k)/s+1")}`,
        "1) z = w0 + w1 x1 + …. Write every product. 2) Threshold: if z ≥ 0 output 1, else 0. The table’s 0/1 is this test, not a sigmoid. 3) Sigmoid: a = 1/(1+e^{−z}). If you need the slope later, write a(1−a). Do not differentiate e^{−z} from scratch. 4) Softmax: e to each score, add those, divide each by the sum. They must add to 1. 5) MSE: for each output, (h−y), square, add the squares, multiply by 1/2. There is no division by m. 6) Cross-entropy: keep only the outputs whose y is 1. Each contributes −log(h). A numeric answer uses ln, so −ln(h). −log₂(h) is the entropy base and is the wrong number. 7) Chain, one weight: write the three factors on one line and multiply them. ∂J/∂a from the loss, ∂a/∂z from the activation, ∂z/∂w from the input sitting on that weight. For ½(a−y)² the ½ cancels, leaving a−y. For a sigmoid, ∂a/∂z = a(1−a). For z = w0 + w x, ∂z/∂w = x and ∂z/∂w0 = 1. 8) New weight = old weight − α × that product. A negative product means the weight increases. Compute every weight from the old weights, then change them all. 9) More than one row: forward and backward on each row, add the products, then one update. 10) A layer below the output: take the output’s ∂J/∂z, multiply by the weight on the arrow, then by this unit’s activation derivative, then by this unit’s own input. Do not recompute J from scratch. 11) Convolution: output length = (input length − filter length) / stride + 1 when there is no padding. Lay the filter on each window. Multiply cell by cell, including a minus sign in the filter, add, add the bias if it is not zero. Do not flip the filter. 12) Pooling is a second pass on that matrix. A 2×2 window with stride 2 does not overlap. Max takes the largest entry. Mean takes their average. If the question says to round each activation to an integer before the next layer, round before you continue. On the paper: three forward lines, z then a then J. Three backward factors, their product, then old weight minus α times that product. For a window, copy the filter under the cells, multiply, add. For pooling, box the windows and write max or mean inside each box. GAN, if asked: L = average of log D(real) plus average of log(1 − D(fake)). D wants L larger. G wants L smaller and cannot change the first average.",
      )}
      <article>
        <h2>6 · AND and XNOR, as written</h2>
        <p><b>Formula.</b> AND ${eq("z=-30+20x_1+20x_2")}. Both inputs 0: ${eq("z=10-20x_1-20x_2")}. Output ${eq("z_h=-10+20a_1+20a_2")}.</p>
        <p><b>Steps.</b> 1) AND is one threshold unit. The four rows are −30, −10, −10, +10. Only (1,1) has z ≥ 0, so only that row is 1. 2) XNOR is not one line. a1 is that AND. a2 is 1 only when both inputs are 0. The output is 1 when a1 or a2 is 1, which is (0,0) and (1,1). 3) The 0/1 in the table is the sign of z. A sigmoid of ±10 or ±30 is only very close to 0 or 1. If they asked for the table, write 0 or 1, not 0.999. 4) OR’s three weights are blank on the slide. Do not fill them in and call that the slide. 5) Fully connected 1000×1000×1000 = 10⁹ weights. One unit on a 100×100 patch is 10⁷ weights. 6) Softmax must sum to 1. If the given numbers sum to something else, they are still scores: exponentiate, then divide. The largest score is the class only when they did not ask for the probability. 7) Convolution multiplies cell by cell. An identity filter keeps the window’s diagonal, and the output is the sum of that diagonal. Do not multiply the sum of the window by the sum of the filter. 8) Write (0,0), (0,1), (1,0), (1,1) before the XNOR lines. a2’s four values of z are +10, −10, −10, −30. The output z is +10, −10, −10, +10. 9) At x = 7 the derivative x−5 equals 2. A step to 7.1 raises the function by 0.205, and 0.205 / 0.1 ≈ 2.05. The slope and that rise-over-run are the same idea.</p>
      </article>
  </div>
  <div class="foot"><span>v2. Procedures only. v1 still has the worked numbers.</span><span>Side A · lectures 1–6</span></div>
</section>
<section class="page">
  <header>
    <h1><span>COMP5434</span> · v2 steps</h1>
    <p>Side B · follow the slide when it conflicts with outside habit</p>
  </header>
  <div class="cols">
      ${lec(
        7,
        "Graphs",
        "BFS, DFS, Dijkstra, closeness, PageRank, Jaccard, SCC, WCC.",
        "Unweighted shortest path is BFS. Non-negative weights use Dijkstra. A walk may repeat a vertex. A path does not. Weighted 0 means no edge. PageRank assumes every vertex has an out-edge, and the scores still sum to 1. No community-detection algorithm is taught.",
        `${eq("C(v)=1/\\sum_{u\\neq v}\\mathrm{dist}(v,u)")} &nbsp; ${eq("J=|N(v)\\cap N(u)|/|N(v)\\cup N(u)|")}<br/>${eq("\\mathrm{PR}'(v)=(1-d)/n+d\\sum_{u\\to v}\\mathrm{PR}(u)/\\mathrm{outdeg}(u)")}<br/>${eq("C_{\\mathrm{und}}=2e/(k(k-1))")} &nbsp; ${eq("C_{\\mathrm{dir}}=e/(k(k-1))")}`,
        "1) Closeness: list dist to every other vertex, add, then C = 1 / that sum. 2) Jaccard: write N(u) and N(v) without u or v themselves. Write the intersection, write the union, divide the two sizes. 3) Clustering coefficient: k = degree, e = edges among the neighbours. Undirected: 2e / (k(k−1)). Directed: e / (k(k−1)). 4) PageRank: write n and d. Start at 1/n unless a start vector is given. (1−d)/n is the same addend for every vertex. For one vertex, list who points at it. Each contributes oldPR(u) / outdeg(u). Multiply that sum by d and add (1−d)/n. Use the old scores for the whole round, then replace them all. The new column must sum to 1. Do as many rounds as asked. Personalized: the restart mass goes to the named sources, not split by n. 5) Dijkstra: dist(source) = 0, others ∞. Repeat: pick the smallest dist not yet extracted, mark it final, and for each outgoing edge try dist(u)+weight. Replace a neighbour only when that sum is smaller. Stop at the target if you only need one distance. A negative weight: do not start. Unweighted: use BFS by layers instead. 6) SCC: follow the arrows both ways inside the set. WCC: ignore the arrows, then the same test. On the paper for PageRank: a column of old scores and a column of old/out-degree. One line per vertex, all from that old column, then replace the column. For Dijkstra: one column per vertex. A row is one extraction. Underline the distance when you extract it, and never change an underlined cell. BFS: a queue, visit a vertex once, write the layer. DFS: a stack, write the order you first enter. Degree: undirected, count the neighbours. Directed, count arrows in and arrows out separately. A printed 0 in a weighted matrix is no edge, not a real weight of zero.",
      )}
      ${lec(
        8,
        "CAP, Amdahl, 2PC",
        "ACID, shard, replica, Amdahl, serial fraction, CAP, BASE.",
        "ACID’s C keeps one transfer’s two balances summing to the same total. CAP’s C means the replicas agree now. They are not the same C. NoSQL also stores unstructured data. The four families are shapes, not a speed ranking. After a partition you drop the current consistent value, or one side looks down. BASE: a read may still see the old value, then the copies match.",
        `${eq("time=s+(1-s)/p")} &nbsp; ${eq("speedup=1/time")} &nbsp; limit ${eq("1/s")}.`,
        "1) Read off s, the fraction that stays serial. “80% can be split” means s = 0.2. 2) Write time = s + (1−s)/p. Show (1−s)/p as its own number. 3) Speedup = 1 / time. 4) The ceiling is 1/s, when p is unlimited. Say that communication would make a real run slower than this. 5) Transfer: write both balances before, the amount, and both balances after. Their sum must be unchanged. If the question is atomicity, the only legal endings are both updated or neither. Isolation: no reader sees a mix. 6) 2PC: collect every vote. All yes → commit. One no → abort. After a participant has voted yes, it waits. A dead coordinator leaves it blocked. Do not abort just because one participant has not answered. A product name is not a calculation: key-value is Dynamo or DynamoDB, document is MongoDB or CouchDB, wide-column is Bigtable, Cassandra, or HBase, graph is Neo4j. Bigtable is the column layout. Dynamo is the system that keeps answering during a partition. Gilbert and Lynch is the proof of the CAP limit, not a third protocol. Sharding splits the rows. Replication copies them. 2PC is the protocol that can block. BASE is what you get after you give up the current consistent read.",
      )}
      ${lec(
        11,
        "Cloud",
        "Type 1, Type 2, IaaS, PaaS, SaaS, public, private, hybrid.",
        "Type 1 has no host operating system. On the slide its list is Oracle VM, Sun xVM, VirtualLogic VLX. The Type 2 list includes containers and Hyper-V. In the exam, follow that list. IaaS: you still manage the guest OS. PaaS: you manage the application. SaaS: you only use it. IDaaS and NaaS are not steps above IaaS.",
        "Bill by time, volume, or bandwidth.",
        "1) Owning the peak: machines × hours × days, for the whole peak. 2) Cloud: the small base runs all month, and the extra machines run only for the peak hours. Add those two hour-counts. 3) Cost = that quantity times the stated price. 4) Encryption stops the other guest reading the bytes. A separate virtual network stops it opening the port. Do not trust a neighbour because it shares the host. On the paper for a bill: owned hours = peak machines × hours per day × days. Cloud hours = base machines × hours × days, plus only the extra machines × peak hours. Multiply by the price they state. Compare the two totals. Do not treat three peak hours as three full days. IDaaS: one credential, and disable it on the authentication server when the person leaves. OpenID is one external account used on many sites. NaaS hands over routing, a virtual network, and bandwidth. Vendor lock-in is an API that exists only here. Interoperability is calling the other vendor through a web service. Bandwidth, not the hourly rate, dominates moving a large training set.",
      )}
      <article>
        <h2>11 · Which one is it</h2>
        <p><b>Steps.</b> 1) Deployment is who may use it. Public is open and cheaper, and harder to change. Private is one organisation. Hybrid puts ordinary work on the public side and critical work on the private side, and you still pay for the link and the extra complexity. Community is shared by organisations of the same kind. 2) The service model is the layer you still manage. IaaS: guest OS and the application. PaaS: the application only. SaaS: you only use the software. 3) Type 1 has no host operating system under it. Type 2 runs on one. In the exam, copy the slide’s lists, even where a container or Hyper-V would be classified differently outside this course. 4) If this vendor is down, you are down. Two guests on one host still must not read each other.</p>
      </article>
      ${lec(
        9,
        "Regression and forecasts",
        "θ, J, naïve, bias, MAD, SES, seasonal index.",
        "Lecture 9’s J divides by 2m. Lecture 6’s MSE does not divide by m. They match only when m = 1. Bias can cancel, so accuracy is MAD. Naïve, a moving average, and SES estimate a level. They do not fit a rising line.",
        `${eq("h=\\theta_0+\\sum_j\\theta_j x_j")} &nbsp; ${eq("J=\\tfrac{1}{2m}\\sum_i(h(x_i)-y_i)^2")}<br/>${eq("\\theta_0:=\\theta_0-\\alpha\\tfrac1m\\sum_i(h-y)")} &nbsp; ${eq("\\theta_j:=\\theta_j-\\alpha\\tfrac1m\\sum_i(h-y)x_{ij}")}<br/>${eq("F_t=Y_{t-1}")} &nbsp; ${eq("F_t=\\alpha Y_{t-1}+(1-\\alpha)F_{t-1}")} &nbsp; ${eq("\\mathrm{Bias}=\\tfrac1n\\sum(Y-F)")} &nbsp; ${eq("\\mathrm{MAD}=\\tfrac1n\\sum|Y-F|")}`,
        "1) h on one row = θ0 + θ1 x1 + θ2 x2 + …. Write each product. 2) Error = h − y on every training row, still with the old θ. 3) Square the errors, add, multiply by 1/(2m). That is J. 4) ∂J/∂θ0 = (1/m) × sum of errors. ∂J/∂θj = (1/m) × sum of (error × xj). The 1/2 is already gone. Do not also divide by 2. 5) New θj = old θj − α × that partial. α is the step size: a large step can pass the minimum, a tiny step barely moves. Write all the new θ from the old ones before any new θ is used. 6) A later J or a test prediction uses the new θ. A test row has no y in the prediction: just h. 7) Naïve forecast of this period = the actual of the previous period. 8) Bias: (Y−F) for each t, add, divide by n. Signs may cancel. MAD: absolute value first, then the same average. Accuracy is MAD. 9) SES, one period: previous actual × α, previous forecast × (1−α), add. Equivalently, previous forecast + α × (previous actual − previous forecast). Never use Y_t and Y_{t−1} in the same line. Slide index uses Y_{t−1}. The other sentence calls that same level the forecast of t+1 after Y_t is seen. Do not put both Y_t and Y_{t−1} in one line. Walk one step at a time from the given start. 10) Simple moving average: add the last k actuals, divide by k. The window then steps forward by one. Weighted: actual × its weight, add. Check the weights add to 1. 11) Seasonal index: mean of each year. Each quarter ÷ that year’s mean. Then the index is the average of those ratios across years, for the same quarter. Round each ratio first only if the question, or the slide’s method, says to round first. The indexes of four quarters sum to about 4. Deseasonalise: actual ÷ index. Reseasonalise: a deseasonalised forecast × that quarter’s index. On the paper for regression: one row per training sample, columns for each x, for h, for y, for h−y, and for (h−y) times each x. Sum the error column and each (h−y)x column. Divide those sums by m. Subtract α times the result from the old θ. For forecasts: column Y, column F, column Y−F, column |Y−F|. Bias averages the third. MAD averages the fourth. For a seasonal table: year mean, then a ratio row, then the mean of the ratio rows of the same quarter.",
      )}
      ${lec(
        10,
        "PCA, determinant, pictures",
        "boxplot, Bowley, covariance, eigenvalue, SVD. PCA is unsupervised and linear.",
        "68 / 95 / 99.7 is area under the curve, not the height. Positive skew: the long tail is on the right. The slide gives no 1.5 IQR fence. PLS uses labels. It is not PCA. The first component is the large eigenvalue, even when the slide’s small root is numbered λ1. Why reduce: a thousand axes cannot be drawn, noisy columns pull a distance, rare columns make two rows look unlike, and a later analysis stores less.",
        `${eq("\\mathrm{Bowley}=(Q_3+Q_1-2Q_2)/(Q_3-Q_1)")} &nbsp; ${eq("\\mu\\pm\\sigma,\\ \\mu\\pm 2\\sigma,\\ \\mu\\pm 3\\sigma")}<br/>2×2 ${eq("ad-bc")} &nbsp; 3×3 ${eq("a(ei-fh)-b(di-fg)+c(dh-eg)")} &nbsp; ${eq("\\det(A-\\lambda I)=0")}<br/>${eq("s_{ij}=\\sum(x_i-\\bar x_i)(x_j-\\bar x_j)/(n-1)")} &nbsp; ${eq("X=UAV^{T}")}`,
        "1) Bowley: Q3−Q2 is the upper half, Q2−Q1 the lower half. Numerator is upper − lower, which is Q3 + Q1 − 2 Q2. Divide by Q3 − Q1. Positive means the upper half is longer, so the tail is on the right. 2) Given μ and σ, the intervals are μ±σ, μ±2σ, μ±3σ, with areas about 68%, 95%, 99.7%. Do not compute the height of the bell. 3) PCA. Column mean first, then every entry minus its column mean. 4) Sample covariance, divisor n−1: a variance is the sum of squared centred values, divided by n−1. A covariance is the sum of the products of the two centred columns, divided by n−1. Dividing by n is a different matrix. 5) Eigenvalues: build A−λI, zero the diagonal by subtracting λ. Determinant = 0. For 2×2, (a−λ)(d−λ) − bc = λ² − (a+d)λ + (ad−bc) = 0. Solve the quadratic. 6) 3×3 determinant, first row: a times the determinant of the lower right 2×2, minus b times its 2×2, plus c times its 2×2. The middle sign is minus. Delete the row and the column of the entry you are expanding. 7) Sort the roots from large to small. The first principal component is the large one, whatever number the algebra gave it. 8) Eigenvector: (A−λI)v = 0, or check by Av = λv. A multiplied vector that is a scalar times v is the same direction. Divide by its length if a unit vector is required. 9) Project one centred point: multiply coordinate by coordinate with the unit vector, then add. That sum is the coordinate on the component. 10) If the question prints the eigenvectors, do not recompute λ. Still subtract each column mean unless it says the columns are already centred. Divide the given vector by its length, then one dot product per row. 11) When the covariance would be enormous, centre X and factor X = U A Vᵀ. Take the first k columns of V. Do not build the covariance. On the paper: the centred table first. Sum of squares of each centred column, and sum of their products. Divide each by n−1 and write the symmetric matrix. Write A−λI. Expand. For 2×2 set λ² − (trace)λ + det = 0. Roots of aλ²+bλ+c = 0 are (−b ± sqrt(b²−4ac)) / (2a). Order the roots largest first. A unit vector divides every entry by the square root of the sum of squares. One projection is one dot product. A boxplot question stops at the five-number picture the slide drew. Do not invent a 1.5 IQR fence. Pictures, before any number: a boxplot is spread and outliers, a histogram is shape, a quantile plot is the share of values at or below a point, a Q-Q plot is two quantile sets against each other and you ask if they are nearly a straight line, a scatter plot is the direction of the cloud.",
      )}
      <article>
        <h2>Numbers you will need mid-step</h2>
        <p><b>log₂.</b> log₂ 1 = 0. log₂ 2 = 1. log₂ 3 ≈ 1.585. log₂(3/2) ≈ 0.585. Entropy uses this base. A numeric cross-entropy uses ln, so −ln 0.8 ≈ 0.223, not −log₂ 0.8 ≈ 0.322.</p>
        <p><b>Sigmoid.</b> e⁰ = 1, so σ(0) = 0.5. σ(2) ≈ 0.881. The fraud entropy is also about 0.881, and so is the larger softmax entry of scores (0, 2). They are three different results. Do not copy one into another question.</p>
        <p><b>Which L.</b> Lecture 6 squares the errors, multiplies by 1/2, and does not divide by m. Lecture 9 divides by 2m. The 1/2 disappears in both gradients. Confidence divides by count(X). Support divides by the number of rows. Closeness divides by the sum of distances, not by the mean.</p>
      </article>
  </div>
  <div class="foot"><span>v2. Steps, not a stored answer. v1 keeps the worked numbers.</span><span>Side B · lectures 7–11</span></div>
</section>
</body>
</html>
`;

writeFileSync("/workspace/artifacts/crib-v2.html", html);
console.log("html bytes", html.length);
