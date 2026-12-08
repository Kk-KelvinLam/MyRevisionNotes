import { writeFileSync } from "node:fs";
import katex from "katex";

const eq = (tex) =>
  katex.renderToString(tex, { throwOnError: true, displayMode: false, output: "html" });

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>COMP5434 one-sheet</title>
<link rel="stylesheet" href="file:///workspace/node_modules/katex/dist/katex.min.css" />
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
    color: #1c1915;
    font-size: 8.45pt;
    line-height: 1.34;
  }
  .page {
    width: 210mm;
    height: 297mm;
    padding: 6.2mm 6.4mm 5.4mm;
    page-break-after: always;
    position: relative;
  }
  .page:last-child { page-break-after: auto; }
  header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    border-bottom: 1.4pt solid #0f6e5c;
    padding-bottom: 1mm;
    margin-bottom: 2.2mm;
  }
  header h1 {
    margin: 0;
    font-size: 12.2pt;
    letter-spacing: -0.02em;
    line-height: 1;
  }
  header h1 span { color: #0f6e5c; }
  header p { margin: 0; font-size: 7pt; color: #5c564e; }
  .cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 3.6mm;
    align-items: start;
  }
  h2 {
    margin: 2.15mm 0 0.75mm;
    font-size: 9.1pt;
    letter-spacing: 0.01em;
    color: #0f6e5c;
    border-bottom: 0.4pt solid #c9ddd6;
    line-height: 1.2;
  }
  h2:first-child { margin-top: 0; }
  p { margin: 0.5mm 0; }
  ul { margin: 0.45mm 0 0.6mm; padding: 0 0 0 3.2mm; }
  li { margin: 0.28mm 0; }
  .eq { margin: 0.45mm 0 0.2mm; line-height: 1.45; }
  .katex { font-size: 1.02em; }
  .warn {
    color: #7a3e16;
  }
  b { font-weight: 700; }
  .foot {
    position: absolute;
    left: 6.4mm;
    right: 6.4mm;
    bottom: 3.2mm;
    border-top: 0.4pt solid #ddd4c6;
    padding-top: 0.7mm;
    font-size: 6.6pt;
    color: #6e675e;
    display: flex;
    justify-content: space-between;
  }
</style>
</head>
<body>
<section class="page">
  <header>
    <h1><span>COMP5434</span> · one A4, both sides</h1>
    <p>Side A · print double-sided, flip on the long edge</p>
  </header>
  <div class="cols">
    <div>
      <h2>1 · What the words mean</h2>
      <p><b>4V</b> Volume, Velocity, Variety, Veracity. Stuck data: scale <b>up</b> (bigger machine), scale <b>out</b> (more machines), or a better algorithm.</p>
      <p>Pipeline: Acquire → Prepare → Analyze → Report → Act.</p>
      <ul>
        <li>Nominal: no order. Binary: two states. Ordinal: order, but gaps are not distances. <b>Timestamp is ordinal on the slide.</b></li>
        <li>Numerical: you may do arithmetic. Do not average letter grades.</li>
        <li>JSON is semi-structured. An image is unstructured. They are not the same bin.</li>
      </ul>

      <h2>2 · Similarity, then clustering</h2>
      <p class="eq">${eq("q\\cdot x=\\sum_i q_i x_i")} &nbsp; ${eq("\\cos=\\dfrac{q\\cdot x}{|q|\\,|x|}")}</p>
      <p class="eq">${eq("w(i,j)=\\mathrm{tf}(i,j)\\cdot\\log_2\\dfrac{N}{\\mathrm{df}(i)}")}</p>
      <ul>
        <li>Base is 2. ${eq("\\log_2(3/2)\\approx 0.585")}, ${eq("\\log_2 3\\approx 1.585")}, ${eq("\\log_2 1=0")}.</li>
        <li>Hotel is in every document, so idf = 0 and the weight stays 0 even if tf is large.</li>
        <li><b>Query stays raw</b> (1,1,1,0,1). Only documents are multiplied by tf-idf. The 0.585 cancels: Doc1 ${eq("\\sqrt{3}/2\\approx 0.866")}, Doc2 ${eq("1/\\sqrt{2}\\approx 0.707")}, Doc3 ${eq("\\approx 0.173")}.</li>
        <li class="warn">Raw cosine, same query: Doc2 ${eq("\\approx 0.866")} beats Doc1 ${eq("\\approx 0.756")}. TF-IDF flips the ranking. Two questions, two answers. If you also weight the query, cosine becomes 1. That reading is wrong.</li>
      </ul>
      <p class="eq">${eq("d_1=\\sum |x_i-y_i|")} &nbsp; ${eq("d_2=\\sqrt{\\sum (x_i-y_i)^2}")}</p>
      <p>Centroid is the coordinate-wise mean, not necessarily one of the points. Slide asks for (2,6,1), (3,9,4), (8,3,7). The mean is ${eq("(13/3,\\,6,\\,4)")}.</p>
      <p>Single link chains. Complete link stays compact. k-means needs k in advance: assign every point to the nearest centre, then move the centre to the mean, until the centres barely move. Outliers pull a centre. The clusters come out roughly round and similar in size. DBSCAN slide: MinPts 4, Eps 2. Cluster {z,y,r,s,p,t}. Core y, s. Border z, r, p, t. Outlier u.</p>

      <h2>3 · Rules, trees, Bayes</h2>
      <p class="eq">${eq("\\mathrm{sup}=\\dfrac{\\mathrm{count}(X\\cup Y)}{|D|}")} &nbsp; ${eq("\\mathrm{conf}=\\dfrac{\\mathrm{count}(X\\cup Y)}{\\mathrm{count}(X)}")}</p>
      <p class="warn">Confidence’s denominator is count(X), not |D|. Rules from one itemset share support and differ in confidence.</p>
      <p>Apriori: an infrequent set kills every superset. Example prunes {a,b,c} because {b,c} is not in L2, not because you already counted it.</p>
      <p>Slide counts, 4 transactions, min count 2 so minsup = 2/4 = 0.5. Drop {4} (count 1). Kept pairs: {1,3}:2, {2,3}:2, {2,5}:3, {3,5}:2. Triple {2,3,5}:2. If the only frequent pairs are {AB,AD,BF,BD,DF}, {ADF} cannot be frequent, because {AF} is missing.</p>
      <p class="eq">${eq("H=-\\sum_i p_i\\log_2 p_i")} &nbsp; ${eq("\\mathrm{IG}=H(\\mathrm{parent})-\\sum_c \\dfrac{|c|}{|\\mathrm{parent}|}H(c)")}</p>
      <ul>
        <li>Pure node: H = 0. Fraud 3 Yes / 7 No: ${eq("H\\approx 0.881")}.</li>
        <li>Marital: Single 2 Yes+2 No (H=1), Married 0+4 (H=0), Divorced 1+1 (H=1). Weighted H = 0.600. IG = 0.881 − 0.600 = <b>0.281</b>.</li>
        <li>Refund IG 0.191 is smaller, so the root is Marital. Write the Yes/No counts, not “2/2”.</li>
      </ul>
      <p class="eq">${eq("P(Y|X)=\\dfrac{P(X|Y)\\,P(Y)}{P(X)}")}</p>
      <p>Naive: given the class, multiply the feature probabilities. P(X) is the same for every class, so drop it when you only rank. Slide prior on the fraud table: P(Yes)=3/10, P(No)=7/10. An unseen combo such as (No, Divorced, Low) can have likelihood 0.</p>
    </div>
    <div>
      <h2>4–5 · MapReduce, HDFS, Spark</h2>
      <p>Four pieces: <b>MapReduce</b> computes, <b>HDFS</b> stores, <b>YARN</b> schedules, <b>Common</b> is the shared library.</p>
      <p>Map emits (key, value). Shuffle groups one key. Reduce sees only that list. Word count: map (w → 1), reduce sums. Male GPA by year: WHERE gender goes in the map, the key is year, AVG is the reduce. One mapper must not average globally.</p>
      <p class="warn">Block size on this slide is <b>64MB</b>, replication <b>3</b>: one replica on the local rack, two on a remote rack on different nodes. Do not write 128MB.</p>
      <p>Secondary NameNode is not a hot standby. An RDD is immutable; recompute it from lineage. Transformations (including groupByKey) are recorded. An action (count, collect, save) runs the DAG.</p>

      <h2>6 · One neuron, then a cost</h2>
      <p class="eq">${eq("a=1 \\text{ if } w\\cdot x\\ge 0,\\text{ else } 0")} &nbsp; ${eq("\\sigma(z)=\\dfrac{1}{1+e^{-z}}")}</p>
      <p>${eq("\\sigma(0)=0.5")}. ${eq("\\sigma(2)=1/(1+e^{-2})\\approx 0.881")}. ${eq("e^{10}\\approx 22026")}, so ${eq("\\sigma(10)\\approx 0.99995")} and ${eq("\\sigma(-10)\\approx 0.000045")}. The slide therefore writes ≈0 and ≈1.</p>
      <p><b>AND, on the slide:</b> ${eq("z=-30+20x_1+20x_2")}. (0,0)→−30, (0,1) and (1,0)→−10, (1,1)→10. Only (1,1) outputs 1.</p>
      <p class="warn">OR’s three weights are question marks on the slide. −10, 20, 20 is a working example, not the slide’s answer. XNOR is not linearly separable.</p>
      <p><b>XNOR net.</b> a1 is AND (−30, 20, 20). a2 is “both inputs 0”: ${eq("z_2=10-20x_1-20x_2")}. Output ORs them: ${eq("z_h=-10+20a_1+20a_2")}. Table 0/1 is the sign of z. Sigmoid of ±10 or ±30 is only very close to 0 or 1.</p>
      <ul>
        <li>(0,0): z1=−30 → a1=0, z2=10 → a2=1, zh=10 → h=1.</li>
        <li>(0,1) and (1,0): all zero. (1,1): a1=1, a2=0, h=1.</li>
      </ul>
      <p class="eq">${eq("s_i=\\dfrac{e^{a_i}}{\\sum_j e^{a_j}}")}</p>
      <p>Scores worked, not printed: (0, 2) gives e^0=1, e^2≈7.389, sum≈8.389 → <b>0.119 and 0.881</b>. The larger one equals σ(2). Slide’s 0.2, 0.1, 0.05, 0.3: pick 0.3. They sum to 0.65, so they are not probabilities yet.</p>
      <p class="eq">${eq("L_{\\mathrm{MSE}}=\\dfrac{1}{2}\\sum_j (h_j-y_j)^2")} &nbsp; ${eq("L_{\\mathrm{CE}}=-\\sum_j y_j\\log h_j")}</p>
      <p>No 1/m in this MSE. Worked y=(1,0), h=(0.8,0.2): squares 0.04+0.04=0.08, times 1/2 = <b>0.04</b>. The cross-entropy slide writes log and does <b>not name the base</b>. One-hot keeps only −log(true class). A numeric answer on this sheet uses ln: ${eq("-\\ln 0.8\\approx 0.223")}. Entropy’s ${eq("-\\log_2 0.8\\approx 0.322")} is a different base. Do not put 0.04, 0.223, and 0.322 in the same box.</p>
      <p class="warn"><b>Three different 0.881s.</b> Fraud entropy. σ(2). The larger softmax entry of (0, 2), which equals σ(2). Not one question.</p>

      <h2>6 · The step, and what is not the loss</h2>
      <p class="eq">${eq("w:=w-\\alpha\\,\\partial J/\\partial w")} &nbsp; ${eq("\\partial J/\\partial w=(\\partial J/\\partial a)(\\partial a/\\partial z)(\\partial z/\\partial w)")}</p>
      <p>Chain-rule drill, no neuron: ${eq("\\tfrac{d}{dx}\\big[\\tfrac12(x-5)^2\\big]=x-5")}. At x=7 the slope is 2. At 7.1 the rise is 0.205, and 0.205/0.1≈2.05.</p>
      <p>One weight, old value 0. z=0 so a=0.5, y=1, x=2, α=0.1, cost ${eq("\\tfrac12(a-y)^2")}. ∂J/∂a=−0.5, σ′=a(1−a)=0.25, ∂z/∂w=2. Product (−0.5)(0.25)(2)=<b>−0.25</b>. New w = 0−0.1(−0.25)=<b>0.025</b>. The three factors multiply. Use the old weights together.</p>
      <p>Fully connected 1000×1000×1000 = 10^9 weights. Each unit seeing 100×100: 10^7. A 3×3 worked window (not the unreadable slide pixels) sums to 3. Pool of 1,3,2,0: max 3, mean 1.5.</p>
      <p class="eq">${eq("L=\\mathbb{E}_x[\\log D(x)]+\\mathbb{E}_z[\\log(1-D(G(z)))]")}</p>
      <p>D wants L up, G wants L down. <b>G cannot change the first term.</b> Worked pair, not on the slide: D(real)=0.9, D(fake)=0.2, L≈−0.328. Nash is not a number you compute. GPT and diffusion are other models, not this L.</p>
      <p class="warn"><b>Underfit, follow the slide:</b> more data, and a more powerful model. Both are listed. <b>Overfit:</b> feature selection, or regularization. Do not swap those remedies.</p>
    </div>
  </div>
  <div class="foot"><span>Exam sheet. Unlabelled numbers are the slide’s. Worked examples are labelled.</span><span>Side A · lectures 1–6</span></div>
</section>

<section class="page">
  <header>
    <h1><span>COMP5434</span> · graphs, cost, cloud</h1>
    <p>Side B · exam follows the slide when it conflicts with outside habit</p>
  </header>
  <div class="cols">
    <div>
      <h2>7 · Graphs</h2>
      <p>Undirected: vertex 2 has neighbours {1,3,4}, degree 3. Directed: in-degree 1, out-degree 2. A walk may repeat vertices; a path does not. Weighted 0 means no edge.</p>
      <p>Unweighted shortest path: <b>BFS</b>. Non-negative weights: <b>Dijkstra</b>. Do not run Dijkstra on a negative weight. Slide BFS from vertex 1, by distance: {1}, then {2,7}, then {3,6}, then {4,5}. Queues in dequeue order: 2,7 → 7,3,6 → 3,6 → 6,4 → 4,5. One DFS order from 1 is 1, 2, 3, 4, 6, 5, 7. Other DFS trees are possible.</p>
      <p class="eq">${eq("C(v)=\\dfrac{1}{\\sum_{u\\neq v}\\mathrm{dist}(v,u)}")}</p>
      <p>Slide distances from vertex 2 to 1,3,4,5,6,7 are 1,1,2,2,1,2. Sum 9, so <b>C(2)=1/9</b>. The edge list is not printed. Do not invent a graph and call it the slide.</p>
      <p class="eq">${eq("\\mathrm{PR}'(v)=\\dfrac{1-d}{n}+d\\sum_{u\\to v}\\dfrac{\\mathrm{PR}(u)}{\\mathrm{outdeg}(u)}")}</p>
      <p>Every node needs an out-edge. Scores still sum to 1. Slide iteration: n=4, d=0.8, start 1/4, (1−d)/n=<b>0.05</b>. By vertex v1, v2, v3, v4. Iter 1: 1.4/12, 2.6/12, 4.2/12, 3.8/12. Iter 2: 1.72/12, 2.28/12, 4.2/12, 3.8/12 ≈ <b>0.1433, 0.19, 0.35, 0.3167</b>. The figure’s decimal column is 0.1433, 0.19, 0.3167, 0.35. That column is v1, v2, v4, v3. Do not read it as v1 to v4.</p>
      <p class="eq">${eq("J=\\dfrac{|N(v)\\cap N(u)|}{|N(v)\\cup N(u)|}")} &nbsp; ${eq("C_{\\mathrm{undirected}}=\\dfrac{2e}{k(k-1)}")}</p>
      <p>Slide local clustering: k=4, m=2, undirected ${eq("C(2)=2\\cdot 2/(4\\cdot 3)=1/3")}. Directed drops the 2: ${eq("C(2)=1/6")}. The 3/6=0.5 drawing is a separate example, not that slide.</p>
      <p>No community-detection algorithm is taught. You are given components: SCCs {1,2}, {3}, {4,5,8}, {6}, {7}. WCCs {1,2,3,6,7} and {4,5,8}.</p>

      <h2>8 · Speedup, CAP, 2PC</h2>
      <p class="eq">${eq("\\mathrm{speedup}=\\dfrac{1}{s+(1-s)/p}")}</p>
      <p><b>s is the serial fraction.</b> 80% parallel means s=0.2, not 0.8. p=4: serial 0.2 stays 0.2, parallel 0.8/4=0.2, total 0.4, speedup <b>2.5</b>. As p→∞, speedup → 1/s = <b>5</b>.</p>
      <p>CAP: pick two of CA, CP, AP. This C is agreement between replicas, not the C in ACID. The slide says Google and Amazon designed for 24/7 availability (Dynamo). Not every Google system is AP. Eventual consistency allows delay. It is not “never consistent”.</p>
      <p><b>2PC.</b> All yes → commit. Any no → abort. After a participant has voted yes, a failed coordinator can <b>block</b> it. A lost participant is not an automatic abort.</p>
      <p><b>BASE</b> is not a second commit protocol. Basically Available, Soft state, Eventual consistency: a read can still see the old value, then both replicas match. NoSQL is grouped by shape, not by speed: key-value (Dynamo), document (MongoDB), wide-column (Bigtable, Cassandra, HBase), graph (Neo4j).</p>
      <p>The three named papers: Bigtable stores structured data by column. Dynamo prefers availability. Gilbert and Lynch make CAP a proved limit, not only a slogan.</p>

      <h2>11 · Cloud, as the slide classifies it</h2>
      <p>Deployment: Public, Private, Hybrid, Community. Hybrid still pays for network, compliance, and complexity.</p>
      <p>IaaS: you manage the OS and the app. PaaS: you manage the app. SaaS: you only use the software. IDaaS and NaaS sit beside that line. They are not three more steps above IaaS.</p>
      <p class="warn">Type 1 sits on bare metal (Oracle VM, Sun xVM Server, VirtualLogic VLX). The slide’s Type 2 list is containers, Microsoft Hyper-V, VMware Fusion, Virtual Server, Windows Virtual PC, and VMware Workstation. Outside this course Hyper-V is usually Type 1, and a container is not a hypervisor. In the exam, follow the slide.</p>
      <p>Bill by time, volume, or bandwidth. A worked plan, not a slide table: 20×24×30=14400 server-hours at peak, versus 2×24×30+18×3=1494, about 10%.</p>
    </div>
    <div>
      <h2>9 · Regression is not Lecture 6’s MSE</h2>
      <p class="eq">${eq("h=\\theta_0+\\theta_1 x")} &nbsp; ${eq("J=\\dfrac{1}{2m}\\sum_{i=1}^{m}(h(x_i)-y_i)^2")}</p>
      <p class="eq">${eq("\\theta_0:=\\theta_0-\\alpha\\dfrac{1}{m}\\sum (h-y)")} &nbsp; ${eq("\\theta_1:=\\theta_1-\\alpha\\dfrac{1}{m}\\sum (h-y)x_i")}</p>
      <p>Lecture 6’s MSE is (1/2) times the sum and has <b>no 1/m</b>. These match only when m=1. The 1/2 cancels the 2 from differentiation, so the gradient keeps 1/m and drops the 1/2. Update θ0 and θ1 from the <b>same old values</b>.</p>
      <p>One point, worked, not a slide table: x=2, y=4, both θ start at 0, α=0.1, m=1. h=0, error=−4. θ0 → 0.4, θ1 → 0.8. Extra inputs: one weight each, and θ0 multiplies x0=1. Example 1+2·3+0.5·4=9.</p>

      <h2>9 · Forecasts</h2>
      <p>Naive: ${eq("F_t=Y_{t-1}")}. Bias ${eq("\\sum(Y-F)/n")} can cancel. Accuracy is MAD ${eq("\\sum|Y-F|/n")}.</p>
      <p class="eq">${eq("F_t=\\alpha Y_{t-1}+(1-\\alpha)F_{t-1}")}</p>
      <p class="warn">The slide forecasts period t from the <b>previous</b> actual. Do not write ${eq("\\alpha Y_t")}. It is the old forecast plus α times the previous error.</p>
      <p>Shed sales 10, 12, 16, 13, 17, 19, 15, 20, 22, 19, 21, 19. Three-period MA, first window (10+12+16)/3=<b>12.67</b>. Next period on that slide: <b>19.667</b>. Weights 0.222, 0.593, 0.185 (sum 1): month 4 = <b>12.296</b>. Next period: <b>20.186</b>. Naive on the same series: bias <b>0.818</b>, MAD <b>3</b>, MSE <b>10.091</b>, MAPE <b>17.76%</b>.</p>
      <p>SES α=0.1 starting at forecast 10: 10, then 10.2, then 10.78, and after the November actual 21 the slide prints <b>15.322</b>. A separate fit, α=0.419: next forecast 19.574, MAD 2.608, MSE 9.841, MAPE 14.70%. The row Y=10, old forecast 8, α=0.2 → 8.4 is only a one-step check.</p>
      <p><b>Seasonal index, slide method:</b> divide by the year mean, <b>round each ratio, then average</b>. 2016 mean 40.75, 2017 mean 36.25. Indexes: Q1 <b>1.256</b>, Q2 <b>0.710</b> (23/36.25 is printed ≈0.635, not 0.634), Q3 <b>1.093</b>, Q4 <b>0.941</b>. Deseasonalise by dividing: 54/1.256≈43, 32/0.710≈45, 43/1.093≈39, 34/0.941≈36. 2017 → about 34, 32, 38, 40. A toy whose indexes sum to 4 is a different question.</p>

      <h2>10 · Shape, then PCA</h2>
      <p>68 / 95 / 99.7 is the <b>area</b> inside μ±σ, μ±2σ, μ±3σ. The density ${eq("\\varphi(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\dfrac{(x-\\mu)^2}{2\\sigma^2}\\right)")} is only the height. Do not report a φ(x) decimal as the probability.</p>
      <p class="eq">${eq("\\mathrm{Bowley}=\\dfrac{Q_3+Q_1-2Q_2}{Q_3-Q_1}")}</p>
      <p>Positive skew: the tail is on the right, the large values. The peak is not “on the right”. Boxplot min and max already exclude outliers. The slide does not give a 1.5 IQR fence.</p>
      <p><b>PCA:</b> subtract the mean, covariance uses <b>n−1</b>, then eigenvectors, <b>largest eigenvalue first</b>, then project. The characteristic equation numbers the <b>small</b> root λ1≈1.74, vector ≈(−0.714, 0.700), and the <b>large</b> root λ2≈102.86, vector ≈(0.700, 0.714). The first principal component is λ2, after you reorder. Do not call λ1 the large one.</p>
      <p>Height-only drill, five heights, sum 848, mean 169.6, sum of squares 213.2, variance 213.2/4=<b>53.3</b>. Five equal ages have variance 0. Image covariance 32768×32768 has 32768²=1,073,741,824 entries. Mean-centre into X, then ${eq("X=U A V^{T}")}. First k columns of V are the k components. PLS uses labels. It is not unsupervised PCA.</p>

      <h2>Do not swap these</h2>
      <ul>
        <li>L6 MSE has no 1/m. L9’s J divides by 2m. Same algebra only if m=1.</li>
        <li>Entropy’s log is base 2. Cross-entropy on the slide is log, and the base is not named. A numeric CE answer on this sheet uses ln.</li>
        <li>Confidence / count(X). Support / |D|. Closeness is 1/(sum of distances), here 1/9.</li>
        <li>Serial fraction s, not the parallel fraction. Hyper-V and containers: Type 2 <b>on the slide</b>.</li>
        <li>First PC is the large eigenvalue, which the slide numbers λ2.</li>
      </ul>
    </div>
  </div>
  <div class="foot"><span>Exam sheet. Unlabelled numbers are the slide’s. Worked examples are labelled.</span><span>Side B · lectures 7–11</span></div>
</section>
</body>
</html>
`;

writeFileSync("/workspace/artifacts/crib-sheet.html", html);
console.log("html bytes", html.length);
