import { writeFileSync } from "node:fs";
import katex from "katex";

const eq = (tex) =>
  katex.renderToString(tex, { throwOnError: true, displayMode: false, output: "html" });

const lec = (n, title, terms, concept, formula, example) => `<article>
  <h2>${n} · ${title}</h2>
  <p><b>Terms.</b> ${terms}</p>
  <p><b>Concept.</b> ${concept}</p>
  <p class="eq"><b>Formula.</b> ${formula}</p>
  <p><b>Example.</b> ${example}</p>
</article>`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>COMP5434 by lecture</title>
<link rel="stylesheet" href="file:///workspace/node_modules/katex/dist/katex.min.css" />
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
    color: #1c1915;
    font-size: 7.15pt;
    line-height: 1.28;
  }
  .page {
    width: 210mm;
    height: 297mm;
    padding: 5.4mm 5.6mm 4.6mm;
    page-break-after: always;
    position: relative;
    overflow: hidden;
  }
  .page:last-child { page-break-after: auto; }
  header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    border-bottom: 1.3pt solid #0f6e5c;
    padding-bottom: 0.8mm;
    margin-bottom: 1.6mm;
  }
  header h1 { margin: 0; font-size: 11pt; letter-spacing: -0.02em; line-height: 1; }
  header h1 span { color: #0f6e5c; }
  header p { margin: 0; font-size: 6.6pt; color: #5c564e; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; column-gap: 3.2mm; align-items: start; }
  article { margin: 0 0 1.7mm; }
  h2 {
    margin: 0 0 0.45mm;
    font-size: 8.3pt;
    color: #0f6e5c;
    border-bottom: 0.35pt solid #c9ddd6;
    line-height: 1.15;
  }
  p { margin: 0.28mm 0; }
  b { font-weight: 700; }
  .eq .katex { font-size: 0.98em; }
  .warn { color: #7a3e16; }
  .foot {
    position: absolute;
    left: 5.6mm; right: 5.6mm; bottom: 2.4mm;
    border-top: 0.35pt solid #ddd4c6;
    padding-top: 0.5mm;
    font-size: 6.2pt;
    color: #6e675e;
    display: flex;
    justify-content: space-between;
  }
</style>
</head>
<body>
<section class="page">
  <header>
    <h1><span>COMP5434</span> · by lecture</h1>
    <p>Side A · one A4, both sides, flip on the long edge</p>
  </header>
  <div class="cols">
    <div>
      ${lec(
        1,
        "Introduction",
        "Volume, Velocity, Variety, Veracity. Nominal, binary, ordinal, numerical. Structured, semi-structured, unstructured. Supervised, unsupervised. Scale up, scale out.",
        "Only four V’s. Value is not one of them. Scale up is one stronger machine. Scale out is more machines. Efficiency is faster or cheaper. Effectiveness is a more useful result. A timestamp is ordinal on the slide: ordered, but the gap is not a distance. JSON is semi-structured. An image is unstructured. Supervised has a label y. Unsupervised does not.",
        "Acquire → Prepare → Analyze → Report → Act.",
        "A 10-hour scan. Scale up might cut it to about 6 hours. Ten ordinary machines, ideally about 1 hour, plus network cost. An index on the same machine might take 2 hours. Do not average letter grades A / B / C. Feature scaling, Week 1: normalization puts values into a similar range. Scaling to a range does not produce a negative result. Log scaling is for data that varies over a wide range, not a method that fails on a wide range. Clipping sets a minimum and a maximum so an outlier cannot dominate.",
      )}
      ${lec(
        2,
        "Similarity and clustering",
        "tf, df, idf, inner product, cosine, centroid, k-means, DBSCAN, single / complete / average / centroid link.",
        "idf uses log base 2. A word in every document has idf 0, so its weight stays 0. The query stays raw. Only documents are multiplied by tf-idf. k-means needs k first, then assigns each point to the nearest centre and moves the centre to the mean. Outliers pull a centre. Single-link chains. Complete-link stays compact. DBSCAN on the slide: MinPts 4, Eps 2.",
        `${eq("w=\\mathrm{tf}\\cdot\\log_2(N/\\mathrm{df})")} &nbsp; ${eq("\\cos=(q\\cdot x)/(|q|\\,|x|)")} &nbsp; ${eq("d_1=\\sum|x_i-y_i|")} &nbsp; ${eq("d_2=\\sqrt{\\sum(x_i-y_i)^2}")}`,
        `Hotel is in every document, so its weight is 0. ${eq("\\log_2(3/2)\\approx 0.585")}, ${eq("\\log_2 3\\approx 1.585")}, ${eq("\\log_2 1=0")}. Query (1,1,1,0,1). After TF-IDF, Doc1 ${eq("\\sqrt{3}/2\\approx 0.866")} beats Doc2 ${eq("1/\\sqrt{2}\\approx 0.707")}. <span class="warn">Raw cosine reverses them: Doc2 ≈ 0.866, Doc1 ≈ 0.756.</span> Centroid of (2,6,1), (3,9,4), (8,3,7) is ${eq("(13/3,\\,6,\\,4)")}. The k-means example uses Euclidean. DBSCAN on the slide: cluster {z, y, r, s, p, t}. Core y, s. Border z, r, p, t. Outlier u. A at 0, B at 1, C at 4, D at 5: single-link of {A,B} to {C,D} is 3 (nearest is B–C). Complete-link is 5 (farthest is A–D). Average is (4+5+3+4)/4 = 4. Centroid-link is 4, the centres being 0.5 and 4.5. Slide single-link heights, a different figure: 0.11, 0.14, 0.15, 0.15, 0.22.`,
      )}
      ${lec(
        3,
        "Rules, trees, Bayes, kNN",
        "support, confidence, Apriori, entropy, information gain, prior, naïve Bayes, kNN, lazy learner.",
        "Confidence’s denominator is count(X), not |D|. Rules from one itemset share support and differ in confidence. An infrequent set kills every superset. A pure node has entropy 0. Naïve Bayes multiplies feature probabilities given the class. P(X) is the same for every class, so drop it when you only rank. kNN stores the points and votes with the k nearest. It is sensitive to k and to outliers.",
        `${eq("\\mathrm{sup}=\\mathrm{count}(X\\cup Y)/|D|")} &nbsp; ${eq("\\mathrm{conf}=\\mathrm{count}(X\\cup Y)/\\mathrm{count}(X)")}<br/>${eq("H=-\\sum p_i\\log_2 p_i")} &nbsp; ${eq("\\mathrm{IG}=H(\\mathrm{parent})-\\sum (|c|/|\\mathrm{parent}|)H(c)")} &nbsp; ${eq("P(Y|X)\\propto P(X|Y)P(Y)")}`,
        "Four transactions, min count 2, so minsup = 2/4 = 0.5. Drop {4} because its count is 1. Kept pairs: {1,3}:2, {2,3}:2, {2,5}:3, {3,5}:2. Triple {2,3,5}:2. {a,b,c} is pruned because {b,c} is not in L2, not because you already counted the triple. If the only frequent pairs are {AB, AD, BF, BD, DF}, then {ADF} cannot be frequent, because {AF} is missing. Fraud parent 3 Yes / 7 No: H ≈ 0.881. Write the counts, not “2/2”. Marital: Single 2 Yes + 2 No (H = 1), Married 0 + 4 (H = 0), Divorced 1 + 1 (H = 1). Weighted H = 0.600. IG = 0.881 − 0.600 = 0.281. Refund IG = 0.191, so the root is Marital. Prior P(Yes) = 3/10, P(No) = 7/10. An unseen combo such as (No, Divorced, Low) can have likelihood 0. One training table can grow more than one tree. kNN, worked and not a slide figure: query (0.2, 0.2), k = 3, Euclidean. Distances to (0,0) Y ≈ 0.28, to (0,1) Y ≈ 0.82, to (1,0) N ≈ 0.82. The votes are Y, Y, N, so the label is Y. (5,5) is too far to vote.",
      )}
      <article>
        <h2>1 · Scale a number</h2>
        <p><b>Formula.</b> Range: ${eq("(x-\\min)/(\\max-\\min)")}. Z-score: ${eq("(x-\\mu)/\\sigma")}.</p>
        <p><b>Example.</b> Sample paper, not a slide table. Values 300, 200, 1400, 1700, 750. Keep only values smaller than 1500, so drop 1700. Left: 300, 200, 1400, 750. μ = 662.5. The question asks for the population σ, so divide by n = 4, not by n−1. σ = 473.5174. z(1400) = (1400 − 662.5) / 473.5174 = 1.557.</p>
        <p class="warn">Lecture 10’s variance divides by n−1. This z-score divides by n. Use the divisor the question names.</p>
        <p><b>Concept.</b> A tree is easy to read and can be grown in parallel. kNN looks at a few neighbours only, so noise and outliers move the vote. Naïve Bayes still runs when the table is small, and it is fast. The cost is the independence assumption.</p>
      </article>
      <article>
        <h2>2 · One k-means step</h2>
        <p><b>Example.</b> Worked, not a slide figure. Centres start at (1, 1) and (7, 6). Euclidean. A (1, 1) and B (2, 1) stay with the first centre. C (6, 5) and D (7, 6) go to the second. New centres: (1.5, 1) and (6.5, 5.5). Stop when the centres barely move. You must give k first. The first centres change the result. The clusters come out roughly round and similar in size.</p>
      </article>
    </div>
    <div>
      ${lec(
        4,
        "MapReduce",
        "JobTracker, TaskTracker, map, shuffle, reduce, load balance, heartbeat.",
        "Map emits (key, value) and is where a filter belongs. Shuffle groups one key. Reduce sees only that key’s list and is where the aggregate belongs. One mapper must not compute a global average. The four pieces: MapReduce computes, HDFS stores, YARN schedules, Common is the shared library. Load balance cuts the running time of a task. The heartbeat detects a failed node. It does not detect load imbalance. MapReduce writes to disk between rounds, so many iterations, and any answer needed in milliseconds, are the wrong job for it.",
        "map: (w → 1) ; reduce: sum the list. &nbsp; Group average: map emits (group, value); reduce averages.",
        "Word count: each token becomes (word, 1). The reducer for that word outputs the count. Male GPA by year: the map drops non-males and emits (year, GPA). 2024 sees 3.0 and 4.0, so the reduce writes 3.5. 2025 sees 2.0 only.",
      )}
      ${lec(
        5,
        "HDFS and Spark",
        "NameNode, DataNode, Secondary NameNode, block, replica, RDD, narrow, wide, transformation, action, lineage.",
        "The NameNode keeps metadata. DataNodes store bytes. The Secondary NameNode merges FsImage and the EditLog so a restart is shorter. It is not a hot standby, and the saved image can lag. An RDD is immutable and split across machines. A lost partition is recomputed from lineage, not copied in advance. If memory is short, a partition may spill to disk. Spark does not mean “never touches disk”. Transformations are recorded. An action runs the DAG. Narrow: one input partition feeds one output partition. Wide: one input partition feeds several, which is a shuffle.",
        "Block 64MB. Replication factor 3: one replica on the local rack, two on a remote rack on different nodes.",
        "<span class=\"warn\">Do not write 128MB.</span> map and filter are narrow. groupByKey and reduceByKey are wide, and they are still transformations. count, collect, and save are actions. groupByKey does not run the job by itself.",
      )}
      ${lec(
        6,
        "Neural networks",
        "threshold unit, sigmoid, softmax, AND, OR, XNOR, MSE, cross-entropy, chain rule, underfit, overfit.",
        "A threshold unit outputs 1 when the weighted sum is at least 0. Sigmoid outputs a value in (0, 1). Softmax turns a vector of scores into probabilities. XNOR is not linearly separable, so it needs a hidden layer. Lecture 6’s MSE has a 1/2 and no 1/m. The slide’s cross-entropy writes log and does not name the base. A numeric answer here uses ln. Underfit on the slide: more data, or a more powerful model. Overfit: feature selection, or regularization.",
        `${eq("\\sigma(z)=1/(1+e^{-z})")} &nbsp; ${eq("s_i=e^{a_i}/\\sum_j e^{a_j}")}<br/>${eq("L_{\\mathrm{MSE}}=\\tfrac12\\sum_j(h_j-y_j)^2")} &nbsp; ${eq("w:=w-\\alpha\\,\\partial J/\\partial w")}<br/>${eq("L=\\mathbb{E}_x[\\log D(x)]+\\mathbb{E}_z[\\log(1-D(G(z)))]")} `,
        `AND on the slide: ${eq("z=-30+20x_1+20x_2")}. (0,0)→−30, (0,1) and (1,0)→−10, (1,1)→10. Only (1,1) outputs 1. <span class="warn">OR’s three weights are blank. −10, 20, 20 is a working example, not the slide’s answer.</span> XNOR is not one line. a1 is that AND. a2 is “both inputs 0”: ${eq("z_2=10-20x_1-20x_2")}. The output ORs them: ${eq("z_h=-10+20a_1+20a_2")}. (0,0) gives h = 1. (0,1) and (1,0) give h = 0. (1,1) gives h = 1. The 0/1 in the table is the sign of z. A sigmoid of ±10 or ±30 is only very close to 0 or 1. ${eq("\\sigma(0)=0.5")}, ${eq("\\sigma(2)\\approx 0.881")}, ${eq("\\sigma(10)\\approx 1")}, ${eq("\\sigma(-10)\\approx 0")}. Softmax of scores (0, 2): e^0 = 1, e^2 ≈ 7.389, sum ≈ 8.389, so about 0.119 and 0.881. The larger entry equals σ(2). <span class="warn">It is not the fraud entropy 0.881.</span> Slide scores 0.2, 0.1, 0.05, 0.3: pick 0.3. They sum to 0.65, so they are not probabilities yet. y = (1, 0), h = (0.8, 0.2): squares 0.04 + 0.04 = 0.08, times 1/2 is MSE = 0.04. One-hot cross-entropy ${eq("-\\ln 0.8\\approx 0.223")}. One weight, old value 0, z = 0 so a = 0.5, y = 1, x = 2, α = 0.1, cost ${eq("\\tfrac12(a-y)^2")}. ∂J/∂a = −0.5, σ′ = a(1−a) = 0.25, ∂z/∂w = 2. Product = −0.25. New w = 0.025. Use the old weights together. Fully connected 1000×1000×1000 = 10^9 weights. Each unit seeing a 100×100 patch: 10^7 weights. A 3×3 window can sum to 3. Pool of 1, 3, 2, 0: max 3, mean 1.5. GAN, a worked pair not on the slide: D(real) = 0.9, D(fake) = 0.2, ln(0.9) ≈ −0.105, ln(0.8) ≈ −0.223, L ≈ −0.328. D wants both logs to rise toward 0. G wants the fake score toward 1, which drives the second log down. G cannot change log D(x). Nash equilibrium is not a number you compute. GPT and diffusion are other models. They are not this L. If a question says to round each activation to the nearest integer before the next layer, do that. Do not pass 0.018 on.`,
      )}
      <article>
        <h2>6 · The derivative with no neuron</h2>
        <p><b>Formula.</b> ${eq("\\tfrac{d}{dx}\\big[\\tfrac12(x-5)^2\\big]=x-5")}.</p>
        <p><b>Example.</b> At x = 7 the slope is 2. Step to 7.1 and the function rises by 0.205, and 0.205 / 0.1 ≈ 2.05. The slope and the rise-over-run are the same idea.</p>
      </article>
      <article>
        <h2>6 · The slide’s graph</h2>
        <p><b>Forward.</b> ${eq("w_0,\\,w_1,\\,x_1 \\xrightarrow{g} z \\xrightarrow{f} a \\xrightarrow{L} J")}, and ${eq("y")} also enters ${eq("L")}. ${eq("g")} is the sum: ${eq("z=w_0+w_1 x_1")}. ${eq("f")} is the activation: ${eq("a=\\sigma(z)")}. ${eq("L")} is the cost of ${eq("a")} and ${eq("y")}.</p>
        <p><b>Backward.</b> ${eq("\\partial J/\\partial w_1=(\\partial J/\\partial a)(\\partial a/\\partial z)(\\partial z/\\partial w_1)")}. Multiply. Do not add. ${eq("\\partial z/\\partial w_1=x_1")}, ${eq("\\partial z/\\partial w_0=1")}. For ${eq("\\tfrac12(a-y)^2")}, ${eq("\\partial J/\\partial a=a-y")}. Sigmoid: ${eq("\\partial a/\\partial z=a(1-a)")}. Two layers: reuse ${eq("\\partial J/\\partial z")} from the output. The slide calls that “avoid repeated calculation”.</p>
      </article>
      <article>
        <h2>5 · Read the nearest copy</h2>
        <p><b>Example.</b> A 150MB file, 64MB blocks: 64 + 64 + 22. Bytes come from the nearest DataNode, not through the NameNode. If it fails, read another replica. A slow task is rerun. You do not write the lock.</p>
      </article>
    </div>
  </div>
  <div class="foot"><span>Exam sheet. Slide numbers are unlabelled. A worked example says so.</span><span>Side A · lectures 1–6</span></div>
</section>

<section class="page">
  <header>
    <h1><span>COMP5434</span> · by lecture</h1>
    <p>Side B · follow the slide when it conflicts with outside habit</p>
  </header>
  <div class="cols">
    <div>
      ${lec(
        7,
        "Graphs",
        "degree, walk, path, BFS, DFS, Dijkstra, closeness, PageRank, Jaccard, clustering coefficient, SCC, WCC.",
        "Unweighted shortest path is BFS. Non-negative weights use Dijkstra. Do not run Dijkstra on a negative weight. A walk may repeat a vertex. A path does not. Weighted 0 means no edge. Closeness is 1 over the sum of distances, not 1 over the mean. PageRank needs an out-edge on every node, and the scores still sum to 1. Jaccard compares two neighbour sets only. No community-detection algorithm is taught. You are given the components.",
        `${eq("C(v)=1/\\sum_{u\\neq v}\\mathrm{dist}(v,u)")} &nbsp; ${eq("J=|N(v)\\cap N(u)|/|N(v)\\cup N(u)|")}<br/>${eq("\\mathrm{PR}'(v)=(1-d)/n+d\\sum_{u\\to v}\\mathrm{PR}(u)/\\mathrm{outdeg}(u)")} &nbsp; ${eq("C_{\\mathrm{undirected}}=2e/(k(k-1))")}`,
        "Distances from vertex 2 are 1, 1, 2, 2, 1, 2. The sum is 9, so C(2) = 1/9. The edge list is not printed. Do not invent a graph and call it the slide. Undirected: vertex 2 has neighbours {1, 3, 4}, degree 3. Directed: in-degree 1, out-degree 2. Slide BFS from vertex 1, by distance: {1}, then {2,7}, then {3,6}, then {4,5}. Queues in dequeue order: 2, 7 → 7, 3, 6 → 3, 6 → 6, 4 → 4, 5. One DFS order from 1 is 1, 2, 3, 4, 6, 5, 7. Other DFS trees are possible. Local clustering, k = 4 and m = 2: undirected C(2) = 2·2/(4·3) = 1/3. Directed drops the 2, so C(2) = 1/6. A drawing that shows 3/6 = 0.5 is a different example. PageRank n = 4, d = 0.8, start 1/4, (1−d)/n = 0.05. Iteration 1, by v1 to v4: 1.4/12, 2.6/12, 4.2/12, 3.8/12. Iteration 2: 1.72/12, 2.28/12, 4.2/12, 3.8/12 ≈ 0.1433, 0.19, 0.35, 0.3167. <span class=\"warn\">The figure’s decimal column is v1, v2, v4, v3. Do not read it as v1 to v4.</span> SCCs: {1,2}, {3}, {4,5,8}, {6}, {7}. WCCs: {1,2,3,6,7} and {4,5,8}.",
      )}
      ${lec(
        8,
        "Storage, CAP, NoSQL",
        "ACID, shard, replica, 2PC, Amdahl, serial fraction, CAP, BASE, key-value, document, wide-column, graph.",
        "Atomicity is all or nothing. Consistency on the transfer keeps the two balances summing to the same total. Isolation hides the middle. Durability survives a crash after commit, by the log. CAP’s C means the replicas agree now. It is not ACID’s C. After a partition you give up the current consistent value, or one side looks unavailable. You cannot keep both. BASE is not a second commit protocol: Basically Available, Soft state, Eventual consistency. A read may still see the old value, then the copies match. NoSQL is grouped by shape, not by which one is fastest.",
        `${eq("\\mathrm{speedup}=1/(s+(1-s)/p)")} &nbsp; limit ${eq("1/s")}.`,
        "s is the part that cannot be split. 80% parallel means s = 0.2, not 0.8. With p = 4 the serial 0.2 stays, the parallel 0.8/4 = 0.2, total time 0.4, speedup = 2.5. As p → ∞ the speedup stops at 1/s = 5. Real speedup is lower once you add communication and imbalance. Transfer 100, A starts at 500 and B at 200, sum 700. Atomicity: 400 and 300, or both unchanged. Never only one side. Isolation: nobody sees A = 400 while B is still 200. 2PC: all yes commits, any no aborts. After a yes, a failed coordinator can block the participants. A lost participant is not an automatic abort. Key-value: Dynamo, DynamoDB. Document: MongoDB, CouchDB. Wide-column: Bigtable, Cassandra, HBase. Graph: Neo4j. Bigtable answers how to store structured data by column. Dynamo prefers staying available. Gilbert and Lynch make CAP a proved limit.",
      )}
      ${lec(
        11,
        "Cloud",
        "host, guest, hypervisor, Type 1, Type 2, public, private, hybrid, community, IaaS, PaaS, SaaS, pay-per-use.",
        "A hypervisor manages virtual machines. The host is the physical machine. A guest is a virtual machine. Type 1 sits on the bare metal, with no host operating system. Type 2 runs on the host operating system. Deployment is who may use the machines. The service model is which layer you still manage. IaaS: you manage the guest OS and the application. PaaS: you manage the application, the provider manages the runtime. SaaS: you only use the software. IDaaS and NaaS sit beside that line. They are not three more steps above IaaS. Public is open to the public and is cheaper, but harder to customise. Private is one organisation. Hybrid keeps ordinary work public and critical work private, and still pays for network, compliance, and complexity. Community is shared by similar organisations. Two guests on one host must not read each other.",
        "Bill by time, volume, or bandwidth.",
        "<span class=\"warn\">On the slide, Type 1 is Oracle VM, Sun xVM, VirtualLogic VLX. The Type 2 list includes containers, Microsoft Hyper-V, VMware Fusion, Virtual Server, Windows Virtual PC, and VMware Workstation.</span> Outside this course Hyper-V is usually Type 1, and a container is not a hypervisor. In the exam, follow the slide. IDaaS: SSO is one credential for several internal systems. Disable the account on the authentication server when the person leaves. OpenID uses one external account on many sites. NaaS hands you routing, a virtual network, and bandwidth. The provider maintains them. The largest challenge is security and privacy. Encryption stops the other guest reading your bytes. A separate virtual network stops it opening your port. Do not trust the neighbour because it shares the host. Vendor lock-in is an API that exists only on this vendor. Interoperability means calling the other vendor through a complicated web service. Bandwidth is the expensive part of moving a large training set. If the vendor is down, you are down. A worked bill, not a slide table: owning the peak is 20×24×30 = 14400 server-hours. The cloud plan is 2×24×30 + 18×3 = 1494, about 10%, not 1%. Three hours at 2 dollars is 6 dollars.",
      )}
      <article>
        <h2>7 · Jaccard, restart, Dijkstra</h2>
        <p><b>Example.</b> N(u) = {a, b, c}, N(v) = {b, c, d}. Intersection 2, union 4, Jaccard = 0.5. Ordinary PageRank spreads the restart over every vertex. Personalized PageRank sends that whole restart back to the source you named. Dijkstra, worked and not a slide figure: A→B 1, A→C 4, B→C 1, C→D 1. From A the final distances are 0, 1, 2, 3. A distance is final when that vertex is extracted. A negative edge: do not use Dijkstra.</p>
      </article>
    </div>
    <div>
      ${lec(
        9,
        "Regression and forecasts",
        "θ0, θ1, cost J, naïve forecast, bias, MAD, SES, seasonal index.",
        "Lecture 9’s J divides by 2m. Lecture 6’s MSE does not divide by m. They match only when m = 1. The 1/2 cancels when you differentiate, so the gradient keeps 1/m and drops the 1/2. Update θ0 and θ1 together from the same old values. Do not plug the new θ0 into the θ1 update. One extra input gets one extra weight. θ0 multiplies x0 = 1. The naïve forecast of this period is the previous actual. Bias can cancel, so it is not the accuracy measure. Accuracy is MAD. SES on the slide forecasts period t from the previous actual. It is the old forecast plus α times the previous error. Do not write α Y_t.",
        `${eq("h=\\theta_0+\\theta_1 x")} &nbsp; ${eq("J=\\tfrac{1}{2m}\\sum(h-y)^2")}<br/>${eq("F_t=Y_{t-1}")} &nbsp; ${eq("F_t=\\alpha Y_{t-1}+(1-\\alpha)F_{t-1}")} &nbsp; ${eq("\\mathrm{MAD}=\\tfrac{1}{n}\\sum|Y-F|")}`,
        "Worked one point, not a slide table: x = 2, y = 4, both θ start at 0, α = 0.1, m = 1. Then θ0 → 0.4 and θ1 → 0.8. Extra input: 1 + 2·3 + 0.5·4 = 9. Three-period MA, first window 12.67, next period 19.667. Weights 0.222, 0.593, 0.185: month 4 = 12.296, next 20.186. Naïve: bias 0.818, MAD 3, MSE 10.091, MAPE 17.76%. SES α = 0.1 from forecast 10: 10, 10.2, 10.78, then 15.322 after the actual 21. α = 0.419: next 19.574, MAD 2.608. Check: Y = 10, old forecast 8, α = 0.2 → 8.4. Seasonal, round each ratio then average. Year means 40.75 and 36.25. Indexes 1.256, 0.710, 1.093, 0.941. 23/36.25 prints ≈ 0.635. Deseasonalise 2016 ≈ 43, 45, 39, 36. 2017 ≈ 34, 32, 38, 40.",
      )}
      ${lec(
        10,
        "Pictures, then skew",
        "boxplot, histogram, quantile plot, Q-Q plot, scatter plot, Bowley.",
        "Five pictures, five questions. A boxplot is spread and outliers. A histogram is shape. A quantile plot says what share is at most this value. A Q-Q plot asks if two quantile sets are nearly a straight line. A scatter plot is up to the right or down to the right. 68 / 95 / 99.7 is area, not the height φ(x). Positive skew: the long tail is on the right. The peak is not “on the right”. Boxplot min and max already leave outliers off. The slide gives no 1.5 IQR fence.",
        `${eq("\\mathrm{Bowley}=(Q_3+Q_1-2Q_2)/(Q_3-Q_1)")}`,
        "μ = 170, σ = 5: 165 to 175 is about 68%, 160 to 180 about 95%. Q1 = 10, Q2 = 12, Q3 = 20: upper half 8, lower half 2, Bowley = 0.6. Five numbers 2, 4, 7, 9, 11 have no outlier, so max is 11.",
      )}
      <article>
        <h2>10 · PCA, five steps</h2>
        <p><b>Terms.</b> Centre, covariance, eigenvalue, eigenvector, SVD, PLS. Unsupervised. Linear. No labels.</p>
        <p><b>Concept.</b> Find the direction the points are most spread out, then project onto that line. A component explains variance. Why cut: you cannot draw 1,000 axes, a distance uses every noisy column, and two rows rarely share a rare column. 50,000 documents × 10,000 words = 500,000,000 numbers. At 4 bytes each, that is 2,000,000,000 bytes. A 1920×1080 image has 2,073,600 pixels.</p>
        <p><b>Formula.</b> Order: subtract the mean, covariance with divisor n−1, eigenvalues, keep the largest, project. Projection is the dot product with that unit vector. If the question prints the eigenvectors and says to use them, do not recompute them and do not subtract the mean. PLS uses labels. It is not PCA. Large data: mean-centre into X, then ${eq("X=U A V^{T}")}. The first k columns of V are the k components.</p>
        <p><b>Example.</b> Heights 160, 165, 170, 175, 178. Sum 848, mean 169.6. Deviations −9.6, −4.6, 0.4, 5.4, 8.4. Sum of squares 213.2. Sample variance 213.2/4 = 53.3. Five ages all 21: variance 0. Points (55,160), (59,165), (68,170), (70,175), (71,178). Centred: (−9.6, −9.6), (−5.6, −4.6), (3.4, 0.4), (5.4, 5.4), (6.4, 8.4). S = [[51.3, 50.55], [50.55, 53.3]], divisor n−1 = 4. Dividing by n gives different eigenvalues. Drill with no data: A = [[0, 1], [−2, −3]]. λ = −1 sends (1, −1) to (−1, 1). λ = −2 sends (1, −2) to (−2, 4). On the real matrix the small root is numbered λ1 ≈ 1.74, vector ≈ (−0.714, 0.700). The large root is λ2 ≈ 102.86, vector ≈ (0.700, 0.714). They are orthogonal. <span class="warn">The first principal component is λ2, after you reorder.</span> Dot the centred points with (0.700, 0.714): about −13.57, −7.20, 2.67, 7.64, 10.48. An image covariance of 32768×32768 has 1,073,741,824 entries, so use the SVD instead of that matrix.</p>
      </article>
      <article>
        <h2>Do not swap</h2>
        <p><b>L6 vs L9.</b> MSE has no 1/m. J divides by 2m. Same algebra only if m = 1.</p>
        <p><b>Three 0.881s.</b> Fraud entropy. σ(2). The larger softmax entry of (0, 2), which equals σ(2).</p>
        <p><b>Logs.</b> Entropy is base 2. A numeric cross-entropy here uses ln. −ln 0.8 ≈ 0.223, not −log₂ 0.8 ≈ 0.322, and not the MSE 0.04.</p>
        <p><b>Denominators.</b> Confidence / count(X). Support / |D|. Closeness is 1 / (sum of distances) = 1/9. idf uses log₂. log₂(3/2) ≈ 0.585, log₂ 3 ≈ 1.585, log₂ 1 = 0.</p>
        <p><b>s and the first PC.</b> s is the serial fraction, not the parallel fraction. The first component is the large eigenvalue, which the slide numbers λ2.</p>
        <p><b>Heartbeat</b> detects a failed node. It does not detect load imbalance. Load balance cuts running time. The Secondary NameNode checkpoints. It is not a hot standby.</p>
        <p><b>TF-IDF query</b> stays raw. Weighting the query as well makes every cosine 1. That reading is wrong.</p>
        <p><b>Bias 0 is not accuracy.</b> Errors +3, −1, −2 sum to 0, so bias is 0. The absolute sum is 6, so MAD is 2. A series is a trend, a repeating season, and an irregular leftover. Naïve, moving average, and SES estimate a level. They do not fit a rising line.</p>
      </article>
      <article>
        <h2>10 · Determinant</h2>
        <p><b>Formula.</b> For ${eq("[[a,b],[c,d]]")}, ${eq("\\det=ad-bc")}. Eigenvalues solve ${eq("\\det(A-\\lambda I)=0")}, which for 2×2 is ${eq("\\lambda^2-(a+d)\\lambda+(ad-bc)=0")}.</p>
        <p><b>Example.</b> Drill matrix [[0, 1], [−2, −3]]. Then det(A−λI) = (−λ)(−3−λ) − (1)(−2) = λ² + 3λ + 2 = 0, so λ = −1 or −2. On the covariance, λ² − 104.6λ + 178.9875 = 0. Roots stay ≈ 1.74 and 102.86. The first component is the larger root.</p>
      </article>
    </div>
  </div>
  <div class="foot"><span>Exam sheet. Slide numbers are unlabelled. A worked example says so.</span><span>Side B · lectures 7–11</span></div>
</section>
</body>
</html>
`;

writeFileSync("/workspace/artifacts/crib-by-lecture.html", html);
console.log("html bytes", html.length);
