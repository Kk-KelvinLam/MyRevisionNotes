import type { Gloss } from "./types";

export const lateGloss: Record<string, Gloss> = {
  "7": {
    blurb: "Graph representation, BFS/DFS, centrality, PageRank, Dijkstra, Jaccard, and connected components.",
    revision: "The revision outline names Community and Clustering Concepts. The definitions in the lecture are connected components and the clustering coefficient, not a community-detection algorithm.",
    pitfalls: [
      "Unweighted shortest paths use BFS. Non-negative weights use Dijkstra. Do not use Dijkstra on negative weights.",
      "Closeness divides by the sum of distances. Match the lecture example 1/9.",
      "The PageRank update assumes every vertex has an outgoing edge.",
    ],
    sections: {
      model: {
        title: "The graph model",
        paragraphs: [
          "A graph describes relationships with dots and lines. A person is a dot and a friendship is a line. A junction is a dot and a road is a line. G = (V, E). V is the vertex set and E is the edge set. A directed edge is an ordered pair. An undirected edge is an unordered pair. Unless the question says otherwise, the course assumes a simple graph: no self-loops and no parallel edges.",
          "Examples: junctions and road segments, people and friendships, computers and links. An undirected unweighted edge can be a friendship. A weight can be a road length or a bandwidth. On a directed graph, separate in-edges from out-edges.",
          "Applications on the slides: social networks, user–item bipartite graphs for recommendation, web hyperlinks, transaction networks, telecom networks, airlines (airports as vertices, flights as directed edges with time and fare), and protein interaction.",
        ],
      },
      rep: {
        title: "Neighbours, paths, representation",
        paragraphs: [
          "A neighbour is a vertex joined by an edge. Degree is how many neighbours a vertex has. A path usually does not repeat a vertex. A graph can be written as a matrix or as a list of neighbours for each vertex. Use a matrix when there are few vertices and many edges. Use a list when there are many vertices and few edges, or the matrix is mostly zeros.",
          "On the slide’s undirected example, vertex 2 has neighbours {1, 3, 4}, so its degree is 3. If the same vertex is directed, the only in-neighbour is {1}, so the in-degree is 1, and the out-neighbours are {3, 4}, so the out-degree is 2. A walk may repeat a vertex: 1–2–4–2–3 has length 4. A path does not: 1–2–3 has length 2, and it is a shortest path from 1 to 3. The directed path 1→2→4 has length 2 and is a shortest path from 1 to 4. There is no path from 4 back to 1.",
          "The weighted four-vertex graph prints 0 on the diagonal, and 0 also means no edge. The printed weights are 1–2 = 1.2, 1–3 = 4.3, 2–3 = 0.8, and 3–4 = 2.6. The adjacency list is the same numbers written as “who follows this vertex, and with what weight”. Vertex 1’s list is 2 (1.2) and 3 (4.3). Vertex 4’s list is only 3 (2.6).",
        ],
        bullets: [
          "In an undirected graph, degree is the number of neighbours. A directed graph splits in-degree and out-degree.",
          "A walk may repeat vertices. A path usually does not.",
          "A complete graph has an edge between every pair of vertices.",
          "An adjacency matrix stores 1 for an edge and 0 otherwise. It suits dense graphs and wastes space on sparse ones.",
          "An adjacency list stores each vertex’s neighbours. Sparse graphs use less space.",
        ],
      },
      trav: {
        title: "BFS and DFS",
        paragraphs: [
          "A traversal visits the vertices in a systematic order and handles each vertex once. BFS moves outward one layer at a time, like a ripple, so on a graph with no weights the first time you reach a vertex is a shortest path. DFS goes to the end of a branch before it turns back, and it does not guarantee a shortest path.",
          "The slide runs BFS from vertex 1. By distance: distance 0 is 1; distance 1 is 2 and 7; distance 2 is 3 and 6; distance 3 is 4 and 5. In dequeue order, the queues printed on the slide are 2, 7; then 7, 3, 6; then 3, 6; then 6, 4; then 4, 5. One DFS order from 1 is 1, 2, 3, 4, 6, 5, 7. The slide says the same graph can produce different DFS trees, so that order is not the only answer. The A, B, C, D trace below is a different small graph.",
        ],
        bullets: [
          "BFS uses a queue (FIFO) and moves outward one layer at a time. On an unweighted graph, the first time a node is reached is a shortest path.",
          "DFS uses a stack or recursion. It goes deep before it backtracks. It does not guarantee a shortest path.",
          "Both need a visited set, or a cycle makes the search infinite.",
        ],
      },
      cent: {
        title: "Centrality and PageRank",
        paragraphs: [
          "Centrality asks which vertex matters more. Degree centrality only counts edges. Closeness asks whether the shortest paths to everyone else add up to a small number. PageRank also asks whether the vertices that point here are themselves important. Degree centrality is the degree (say in or out on a directed graph). Closeness is $C(v) = 1 / Σ_{u ≠ v} dist(v, u)$, where dist is shortest-path distance. In the example, vertex 2’s distances to 1, 3, 4, 5, 6, 7 are 1, 1, 2, 2, 1, 2, so $C(2) = 1/9$. The slide states those six distances and does not print the edge list, so do not invent a drawing and treat it as the original. The sum you need is 1+1+2+2+1+2 = 9. This form is for a connected undirected graph with n > 1.",
          "PageRank measures global importance. A page can rank high because many pages point to it, or because a few high-rank pages send it a large share. In the lecture example, C has fewer in-links than E, but B points only to C, so C receives most of B’s rank and can outrank E.",
          "With n nodes, start from PR = 1/n. Assume every node has an out-edge. The update is $PR'(v) = (1−d)/n + d Σ_{u → v} (PR(u) / outdeg(u))$. Each round the scores still sum to 1. The (1−d) mass is shared evenly.",
          "One iteration below uses d = 0.85 so the formula can be checked. Three vertices: 1→2, 2→3, and 3→1 together with 3→2. Out-degrees are 1, 1, and 2. Each score starts at 1/3. (1−d)/n = 0.05. This is not the slide’s picture of C and E, and it is not the n = 4 example below.",
          "The slide’s iteration has 4 vertices and d = 0.8. Everyone starts at 1/4. (1−d)/n = 0.2/4 = 0.05. The fractions in the update tell you who points here and what that vertex’s out-degree is. v1 receives only a vertex of out-degree 3, which is v3. v2 receives v1 (out-degree 2) and v3 (out-degree 3). v3 receives v1 (out-degree 2) and v4 (out-degree 1). v4 receives v2 (out-degree 1) and v3 (out-degree 3). Iteration 1 is printed as 1.4/12, 2.6/12, 4.2/12, and 3.8/12. Those four add to 12/12 = 1. Iteration 2 substitutes those scores again and gets 1.72/12, 2.28/12, 4.2/12, and 3.8/12.",
        ],
      },
      short: {
        title: "Dijkstra",
        paragraphs: [
          "A shortest path is a route from the start to the end whose edge weights add up to the smallest total. Dijkstra applies only when no edge weight is negative. Each step locks the unsettled vertex with the smallest distance so far, then tries to shorten the distances of its neighbours. Edge weights must be non-negative.",
        ],
        bullets: [
          "Set dist[s] = 0 and every other distance to infinity. Parents start as NIL. Use a min-priority queue.",
          "Extract the vertex u with the smallest dist. That distance is then final.",
          "Relax each outgoing edge to a vertex still in the queue: if dist[u] + w(u, v) is smaller, update dist and parent and decrease-key.",
          "If the extracted distance is already infinity, the remaining vertices are unreachable.",
        ],
      },
      sim: {
        title: "Jaccard and Personalized PageRank",
        paragraphs: [
          "Jaccard only compares how much two vertices’ neighbours overlap, so it is local. Personalized PageRank looks at the whole graph, but a restart does not jump to a random vertex. It jumps back to the sources you named, which is why it recommends vertices related to a person. Personalized PageRank puts the restart probability on a small set of source nodes, for recommendation and link prediction. Restart returns to those sources, not uniformly to any node.",
        ],
      },
      cc: {
        title: "Components and clustering coefficient",
        paragraphs: [
          "A connected component is a group of vertices that can reach one another. The clustering coefficient is not another way to form groups. It is a score: among a vertex’s friends, how many are also friends with each other. The outline title says Community, but this lecture does not teach an algorithm that finds communities.",
          "The slide’s undirected example is vertex 2: k = 4 neighbours and m = 2 edges among them. C(2) = 2×2 / (4×3) = 4/12 = 1/3. The directed version does not multiply by 2, and the denominator is still k(k−1), so C(2) = 2 / (4×3) = 1/6. The 3-edge example with C = 0.5 below is a separate method, not this question. The slide’s component exercise prints the answers: the strong components are {1,2}, {3}, {4,5,8}, {6}, and {7}. Ignoring direction, the weak components are {1,2,3,6,7} and {4,5,8}.",
        ],
        bullets: [
          "An undirected connected component: every pair inside it has a path, and nothing leaves the component.",
          "A strongly connected component of a directed graph: every pair can reach each other along directed edges.",
          "A weakly connected component ignores direction and then uses ordinary connectivity.",
          "The local clustering coefficient compares how many edges exist among a vertex’s neighbours with how many could exist. k neighbours have at most k(k−1)/2 undirected edges, and the coefficient divides the actual edges by that maximum. The graph coefficient averages the local ones.",
          "The outline calls this block Community and Clustering Concepts. Community detection is named as an application and no algorithm is given. A connected component is about reachability. The clustering coefficient is a local density score. Neither is a grouping algorithm.",
        ],
      },
    },
  },
  "8": {
    blurb: "Why ACID gives way to BASE at large scale, why 4 cores give only a 2.5× Amdahl speedup, and the four NoSQL families.",
    revision: "The revision deck uses the ideal-versus-actual Amdahl picture, CAP, and the trade-off from strict consistency to loose consistency.",
    pitfalls: [
      "s is the fraction that cannot be parallelised, not the fraction that can. 80% parallel means s = 0.2.",
      "CAP’s C is agreement across replicas. It is not the C in ACID. Do not mix the two.",
      "Eventual consistency is not permanent disagreement. It allows a delay.",
    ],
    sections: {
      kinds: {
        title: "Classify the data, then choose storage",
        paragraphs: [
          "Decide what the data looks like before you pick a database. Structured data has a model in advance, such as a relational table. Unstructured data includes text, images, and audio. JSON and XML are still called semi-structured. Dynamic data changes often (transactions, office documents). Static data rarely changes after it is written (medical images, media archives).",
          "The four boxes are a design hint: transaction systems are often dynamic and structured; warehouses lean static and structured; media production leans dynamic and unstructured; medical image archives lean static and unstructured. Relational databases suit structured data. NoSQL also handles changing structured data and unstructured data.",
        ],
      },
      acid: {
        title: "ACID",
        paragraphs: [
          "A bank transfer must not debit one account and forget the other. A transaction bundles several reads and writes into one unit: either every change is kept (commit), or none of them is kept (abort). ACID is the four properties that unit has to keep. The table uses one transfer: A starts at 500, B starts at 200, you move 100, and the sum stays 700.",
        ],
        bullets: [
          "A transaction is a group of reads and writes that commit together or abort together.",
          "Atomicity: all of the changes happen, or none of them do.",
          "Consistency: constraints hold before the transaction and after it. In a transfer, the sum of the two accounts is unchanged.",
          "Isolation: nobody else sees your intermediate state.",
          "Durability: after commit, logs and backups keep the change across a crash.",
        ],
      },
      scale: {
        title: "Scale-out, sharding, replication, two-phase commit",
        paragraphs: [
          "When one machine is not enough, you add machines. That is horizontal scaling: the same job is split and run in parallel. Sharding cuts the data across machines. Replication stores extra copies so more readers can be served and one failure does not lose the data. The hard part is getting every copy to agree that a change is final. Two-phase commit uses one coordinator. It first asks every participant whether it can commit, and only a unanimous yes becomes a real commit. Any no aborts everyone. After the yes votes, if the coordinator crashes, the participants wait. That wait is blocking, not an automatic abort.",
        ],
      },
      amdahl: {
        title: "Amdahl",
        paragraphs: [
          "Adding machines does not multiply speed by the number of machines, because some work cannot be split. That leftover fraction is s. In this example 80% can run in parallel, so s = 0.2, and there are p = 4 processors. The unsplit 0.2 still takes 0.2 of the original time. The parallel 0.8 is shared by 4 machines and becomes 0.2. Total time is 0.2 + 0.2 = 0.4, so the speedup is 1/0.4 = 2.5, not 4. With infinitely many processors the parallel part shrinks toward 0 and the speedup stops at 1/s = 5. The formula is 1 / (s + (1−s)/p).",
          "That is an ideal fixed workload. Real runs also pay for communication and load imbalance, so the speedup is lower.",
        ],
      },
      cap: {
        title: "CAP",
        paragraphs: [
          "Two shops share one stock count. After the link between them breaks, you cannot keep both shops open and also have both shops show the same number. A distributed database with shared data can guarantee at most two of C, A, and P. C (consistency): everyone sees the same data at the same time. A (availability): every request receives a response. P (partition tolerance): the system keeps working when the network splits.",
          "The slide says that when companies such as Google and Amazon designed large-scale databases, 24/7 availability was a key. Dynamo is the example on that side. Not every Google system gives up consistency. With thousands of machines a partition is almost certain, so those designs give up strict consistency.",
        ],
      },
      base: {
        title: "BASE and four NoSQL families",
        paragraphs: [
          "ACID wants every step strictly consistent. With many copies that often cannot be done, so the system switches to BASE: stay up most of the time, let the copies disagree for a while, and catch up later. BASE is not a new sequence of commit steps. It is three relaxed phrases. NoSQL stores fit that relaxation. They are grouped by the shape of the data, not by which family is fastest.",
        ],
        bullets: [
          "Basically available: the database appears to work most of the time.",
          "Soft state: replicas need not be write-consistent at every moment.",
          "Eventual consistency: they agree at some later time.",
          "Key-value: DynamoDB, Voldemort, Scalaris.",
          "Document: MongoDB, CouchDB.",
          "Column / wide-column: Bigtable, Cassandra, HBase.",
          "Graph: Neo4j, InfoGrid.",
        ],
      },
      papers: {
        title: "Three papers named on the slides",
        paragraphs: [
          "Each paper answers one design question. You are not memorising page numbers. Bigtable answers how structured data can be stored by column at Google scale. Dynamo answers how to stay available and agree later. Gilbert and Lynch turn CAP into a proved limit, not only a slogan. The exam usually asks for the trade-off. If you need a reference, the IEEE forms below match the papers the lecture names.",
        ],
        bullets: [
          'F. Chang et al., "Bigtable: A distributed storage system for structured data," in Proc. 7th USENIX Symp. Operating Systems Design and Implementation, 2006, pp. 205–218.',
          'G. DeCandia et al., "Dynamo: Amazon\'s highly available key-value store," in Proc. 21st ACM Symp. Operating Systems Principles, 2007, pp. 205–220.',
          'S. Gilbert and N. Lynch, "Brewer\'s conjecture and the feasibility of consistent, available, partition-tolerant web services," ACM SIGACT News, vol. 33, no. 2, pp. 51–59, 2002.',
        ],
      },
    },
  },
  "9": {
    blurb: "Gradients for univariate linear regression, forecast error, and naïve, moving-average, exponential-smoothing, and seasonal-index forecasts.",
    revision: "The revision outline puts regression, gradient descent, forecasting, stationary models, and trend plus seasonality on one page.",
    pitfalls: [
      "J has a 1/2. The gradient has 1/m and no 1/2, because differentiation cancels the 2.",
      "θ0 and θ1 must be updated together from the old values.",
      "Bias lets positive and negative errors cancel. Accuracy looks at MAD.",
    ],
    sections: {
      lin: {
        title: "Univariate linear regression",
        paragraphs: [
          "Regression predicts a number, not a class. The simplest model is a straight line: an intercept θ0 plus a slope θ1 times x. This is supervised learning, because every training example already has the correct y. Example: estimate first salary y from GPA x. m is the number of training examples and n is the number of inputs. Univariate means n = 1. The model is $h(x) = θ_0 + θ_1 x$.",
          "The best line makes each estimate close to y. The cost is $J = (1/(2m)) Σ_{i=1}^{m} (h(x_i) − y_i)^2$. The square keeps the error non-negative. The 1/2 cancels the 2 that appears when you differentiate. This lecture also divides by m. Lecture 6’s MSE is (1/2) times the sum and has no 1/m. The one-point updates match only when m = 1.",
        ],
      },
      gd: {
        title: "Gradient descent",
        paragraphs: [
          "While the line is still a poor fit, look at which way the cost J decreases, then move both parameters one small step from the same old values. The gradient is the pair of partial derivatives of J with respect to θ0 and θ1. One point: x = 2, y = 4, θ0 = θ1 = 0, α = 0.1, m = 1. Then h = 0 and the error h − y = −4. θ0 becomes 0 − 0.1×(−4) = 0.4. θ1 becomes 0 − 0.1×(−4)×2 = 0.8. Both steps use the old 0. If you first set θ0 to 0.4 and then use that new value to update θ1, that is not this lecture’s update.",
          "α is the learning rate and sets the step size. Stop when the drop in J is below a small threshold (the example uses 0.001), or when the iteration count hits a cap.",
        ],
      },
      multi: {
        title: "Several inputs",
        paragraphs: [
          "One input is a straight line. Each extra input gets its own weight, and you still add the terms. The formula is $h = θ_0 + θ_1 x_1 + … + θ_n x_n$. θ0 is the bias, and when you compute it you treat it as multiplied by x0 = 1. Example: θ0 = 1, θ1 = 2, θ2 = 0.5, with x1 = 3 and x2 = 4, so h = 1 + 2×3 + 0.5×4 = 9. The gradient for $θ_j$ is multiplied by the matching $x_j$. The procedure is still the same gradient descent, and the parameters are still updated together from the old values.",
        ],
      },
      ts: {
        title: "Forecasting process and error",
        paragraphs: [
          "A time series is a number written down in time order, such as sales each quarter. A forecast guesses the next number from the ones already seen. A series can be split into three pieces: a slow trend up or down, a season that repeats each year, and whatever fluctuation is left with no fixed shape. Look at the plot, choose a model, then check the errors.",
          "Bias (mean error) = $(Σ_{t=1}^{n} (Y_t − F_t)) / n$. Signs cancel, so a small bias does not mean the forecast is accurate. MAD or MAE = $(Σ_{t=1}^{n} |Y_t − F_t|) / n$.",
          "Errors +3, −1, and −2 sum to 0, so the bias is 0. The absolute values sum to 6, so MAD is 2. Zero bias does not mean every forecast was exact.",
        ],
      },
      stat: {
        title: "Stationary models: naïve, MA, SES",
        paragraphs: [
          "If the series has no strong upward or downward trend, the next value stays near the recent level. A stationary model is enough. Naïve copies the previous actual. A moving average copies the mean of the last few actuals. Exponential smoothing nudges the old forecast a little toward the new observation. All three estimate a level, not a rising straight line.",
          "The slide’s shed sales are 10, 12, 16, 13, 17, 19, 15, 20, 22, 19, 21, 19. The first three-period mean is (10+12+16)/3 = 12.67. The weighted example uses 0.222, 0.593, and 0.185, which add to 1. The forecast for month 4 is 10×0.222 + 12×0.593 + 16×0.185 = 2.22 + 7.116 + 2.96 = 12.296. The slide writes the forecast for period t from the previous period: F_t = α Y_{t−1} + (1−α) F_{t−1}, which is the old forecast plus α times the previous error. With α = 0.1, start from a forecast of 10: 10 + 0.1×(10−10) = 10, then 10 + 0.1×(12−10) = 10.2, then 10.2 + 0.1×(16−10.2) = 10.78. The same line continues, and after the November actual 21 the slide prints 15.322. A separate fit uses α = 0.419. Its next forecast is 19.574, with MAD 2.608, MSE 9.841, and MAPE 14.70%. The row Y = 10, old forecast 8, α = 0.2, result 8.4 is only a one-step check. It is not this sales table.",
        ],
        bullets: [
          "Naïve: Ft = Y_{t−1}. Last period’s actual value is this period’s forecast.",
          "A k-period moving average forecasts the next period with the mean of the last k actuals. In the shed example, three periods: (10+12+16)/3 = 12.67, then (12+16+13)/3 = 13.67. A longer window is steadier and slower to react.",
          "A weighted moving average usually gives recent periods larger weights. You choose the weights.",
          "Simple exponential smoothing: Ft = α Y_t + (1−α) F_{t−1}. Ft is the level updated after Y_t is seen, and it is the forecast for t+1. A larger α follows new data. A smaller α is smoother. It suits a stable series without a strong trend.",
        ],
      },
      season: {
        title: "Seasonal index",
        paragraphs: [
          "A seasonal index answers whether this quarter is busy or quiet compared with that year’s own average. Divide the quarter’s value by the mean of its year, then average those ratios across years. Below, the year means are 5 and 6. Q2’s ratios are 4/5 and 5/6, and their average is 49/60 ≈ 0.817. Q3 is 71/60 ≈ 1.183. The four indexes sum to 4, because a year has four quarters and the average ratio is 1. These numbers show the method. They are not a table from the slides.",
          "The slide’s table is 2016: 54, 32, 43, 34, and 2017: 43, 23, 41, 38. The year means are (54+32+43+34)/4 = 163/4 = 40.75 and (43+23+41+38)/4 = 145/4 = 36.25. Q1’s ratios are 54/40.75 ≈ 1.325 and 43/36.25 ≈ 1.186, and the average is ≈ 1.256. Q2 is 32/40.75 ≈ 0.785 and 23/36.25 ≈ 0.635, average ≈ 0.710. Q3 is 43/40.75 ≈ 1.055 and 41/36.25 ≈ 1.131, average ≈ 1.093. Q4 is 34/40.75 ≈ 0.834 and 38/36.25 ≈ 1.048, average ≈ 0.941. The slide rounds each ratio first, then averages. Deseasonalising divides the raw value by the index: 54/1.256 ≈ 43, 32/0.710 ≈ 45, 43/1.093 ≈ 39, 34/0.941 ≈ 36. The same indexes turn 2017 into about 34, 32, 38, and 40.",
        ],
        bullets: [
          "For each cycle (for example a year), compute that cycle’s mean.",
          "Divide each season’s value by the mean of its cycle. That gives a ratio.",
          "Average the ratios of the same season across cycles. That average is the seasonal index.",
          "Dividing by the index deseasonalises the series. Multiply the index back after forecasting.",
        ],
      },
    },
  },
  "10": {
    blurb: "Distributions, boxplots, skew, scatter plots, and the five PCA steps with the 2×5 numerical example.",
    revision: "The revision deck defines dimensionality reduction and its uses: visualisation, cost, sparsity, noise, and a step before other analysis.",
    pitfalls: [
      "A positive skew has the tail on the large values, the right side, not the peak on the right.",
      "PCA subtracts the mean before projecting, and the projection uses the eigenvector of the largest eigenvalue.",
      "A boxplot’s min and max need not be the raw minimum and maximum, because outliers are drawn separately.",
    ],
    sections: {
      normal: {
        title: "The normal distribution as a baseline",
        paragraphs: [
          "Many measurements pile up near the average and are roughly symmetric. That bell shape is the normal distribution. It is only a reference shape, not a shape every dataset has. The probability of an interval is the area under the curve, not how tall the curve is. μ is the mean and σ is the standard deviation, a typical distance from the mean. About 68% of the values lie in μ±σ, about 95% in μ±2σ, and about 99.7% in μ±3σ. For heights with μ = 170 cm and σ = 5 cm, about 68% lie from 165 to 175, and about 95% from 160 to 180.",
          "The height of the curve is the density. The slide writes φ(x) = 1 / (σ √(2π)) times e to the power −(x−μ)²/(2σ²). A larger σ makes the peak shorter, because the area under the whole curve still has to stay near 1. The exam uses the three areas above. Do not compute φ(x) as a decimal and call that the probability of an interval.",
        ],
      },
      plots: {
        title: "Five basic plots",
        paragraphs: [
          "These five pictures answer different questions. A boxplot shows spread and outliers. A histogram shows shape: one peak, symmetry, or which side has the tail. A quantile plot says what percent of the data is at or below a value. A Q-Q plot asks whether two sets of quantiles lie near a straight line. A scatter plot shows whether two variables move together, and whether that direction is up to the right or down to the right.",
        ],
        bullets: [
          "Boxplot: the five-number summary. Minimum, Q1 (25%), median Q2, Q3 (75%), and maximum, plus outliers. On the slide, min and max already exclude outliers. This slide does not give a fence formula.",
          "Histogram: cut the values into adjacent bins. Height is the count in each bin. It shows unimodal, symmetric, left-skewed, or right-skewed shapes.",
          "Quantile plot: each xi is paired with an fi such that about 100·fi% of the data are ≤ xi.",
          "Q-Q plot: quantiles of one distribution against quantiles of another.",
          "Scatter plot: one pair of values is one point. Up to the right is positive correlation. Down to the right is negative correlation.",
        ],
      },
      skew: {
        title: "Skew and Bowley",
        paragraphs: [
          "Skew names which side has the long tail, not where the peak sits. Positive skew: the tail is on the right, the large-value side. Negative skew: the tail is on the left. A boxplot shows which side is longer in the box and the whiskers.",
        ],
      },
      moreviz: {
        title: "High dimensions and complex relations",
        paragraphs: [
          "Two variables fit on one scatter plot. With more columns, one flat picture is not enough, so you draw one small plot for every pair, or one vertical axis for every variable. You should recognise these plots. The exam usually does not ask you to memorise the drawing steps.",
        ],
        bullets: [
          "Scatterplot matrix: one small scatter plot for every pair of variables.",
          "Parallel coordinates: one vertical axis per dimension, and one point becomes a polyline.",
          "Hierarchical methods include dimensional stacking and the InfoCube.",
          "Text can use a tag cloud. Flows can use a circular migration plot. Recognise them. You do not need the drawing procedure.",
        ],
      },
      why: {
        title: "Why reduce dimensions",
        paragraphs: [
          "With a thousand columns you cannot draw the data, and a distance is easily pulled around by noisy columns. Move high-dimensional data to a lower dimension while keeping useful structure. Uses: you can plot it, you save computation and storage, you avoid high-dimensional sparsity, you reduce noise, and you prepare a later analysis.",
          "The slide uses multiplications to show how expensive the columns are. 50,000 documents and a dictionary of 10,000 words give a TF-IDF matrix of 50,000 × 10,000 = 500,000,000 numbers. At 4 bytes each, storage is 2,000,000,000 bytes. One read per number is 500 million reads. A 1920×1080 image has 2,073,600 pixels. The adjacency matrix of n vertices is n×n, and only m of those entries are nonzero.",
        ],
      },
      pca: {
        title: "Five PCA steps, with the lecture numbers",
        paragraphs: [
          "PCA looks for the direction in which the points are most spread out, then projects every point onto that line, so two numbers become one. It is unsupervised: there are no labels. It is linear: only weighted sums, no curves. The goal is to explain the variance, which is how spread out the points are, with as few dimensions as possible. The five steps below must stay in order: subtract the mean, compute the covariance, order the eigenvalues from large to small, keep the direction of the largest one, then project.",
          "The slide first teaches variance with heights 160, 165, 170, 175, and 178. The sum is 848 and the mean is 848/5 = 169.6. The deviations are −9.6, −4.6, 0.4, 5.4, and 8.4. The sum of squares is 92.16 + 21.16 + 0.16 + 29.16 + 70.56 = 213.2. The sample variance divides by n−1 = 4, so 213.2/4 = 53.3. If all five ages are 21, every deviation is 0 and the variance is 0. The 53.3 reappears as the bottom-right entry of the covariance matrix, but age is not the (X1, X2) example below.",
          "Eigenvalues are practised on a 2×2 matrix with no data. A = [[0, 1], [−2, −3]]. λ1 = −1, because A times (1, −1) is (−1, 1), which is −1 times (1, −1). (1/2, −1/2) is the same direction. λ2 = −2: A times (1, −2) is (−2, 4), which is −2 times (1, −2).",
          "On the PCA data, the characteristic equation is solved first. The slide numbers the smaller root λ1 ≈ 1.74, with unit vector about (−0.714, 0.700), and the larger root λ2 ≈ 102.86, with unit vector about (0.700, 0.714). Principal components are then reordered by size. The first principal component is the larger root, λ2, not the small root that the slide numbered λ1. S is the sample covariance, divided by n−1 = 4. Dividing by n produces different eigenvalues.",
          "The five points (X1, X2) are (55, 160), (59, 165), (68, 170), (70, 175), (71, 178).",
          "For larger data the lecture uses SVD for PCA. The slide’s example is an image covariance of 32768×32768. That is 32768² = 1,073,741,824 entries, which the slide calls over a billion, so finding eigenvectors directly is slow. Mean-centre the data into a matrix X, then factor X = U × A × Vᵀ. The columns of V are ordered from the largest component to the smallest, and the first k columns are the k principal components. PLS is another linear method and it uses labels. Do not treat it as the same algorithm as unsupervised PCA.",
        ],
      },
    },
  },
  "11": {
    blurb: "Elasticity, virtualisation, four deployment models, and IaaS / PaaS / SaaS, plus IDaaS and security.",
    revision: "The last revision slide is the cloud outline: applications, advantages and challenges, technology, infrastructure, deployment, service models, and security.",
    pitfalls: [
      "Hybrid is not a free lunch of “secure and cheap”. The slides list networking, compliance, and complexity.",
      "Type 1 versus Type 2 is about whether the hypervisor sits on a host operating system. The slide puts Hyper-V and containers on the Type 2 page. Outside this course Hyper-V is usually Type 1, and a container is not a hypervisor. Follow the slide in the exam.",
      "With SaaS you do not manage the runtime. With IaaS you do.",
    ],
    sections: {
      idea: {
        title: "What the cloud is for",
        paragraphs: [
          "The cloud is machines in someone else’s data centre. You rent extra ones for a busy hour and give them back when the rush ends. Cloud computing means configuring, operating, and accessing applications online, together with online storage, infrastructure, and software.",
          "The old choice: buy for the average day and crash at the peak, or buy for the peak and leave most of that capacity idle. The cloud adds machines for the peak and removes them when the peak ends. That is elasticity. The worked hours below are about 10% of the peak plan, not 1%.",
        ],
      },
      hard: {
        title: "Challenges",
        paragraphs: [
          "Moving to the cloud does not remove the problems. You start depending on the vendor. Security and privacy are still yours to handle. Different platform languages make it hard to leave, which is vendor lock-in. Calling another vendor’s service is usually awkward. Bandwidth for large data is expensive. If the vendor is down, your service is down.",
        ],
        bullets: [
          "Security and privacy are the largest challenge. Encryption, secure hardware, and security software are the countermeasures. Moving to the cloud does not make data safe by itself.",
          "Portability: ideally you can change provider, but platforms use different languages, so vendor lock-in remains.",
          "Interoperability: calling a service on another platform usually means a complicated web service.",
          "Data-intensive applications need high bandwidth, and that bandwidth is expensive.",
          "Reliability and availability: the business depends on a third party, so the cloud itself has to stay up.",
        ],
      },
      virt: {
        title: "Virtualisation, hypervisors, pay-per-use",
        paragraphs: [
          "One physical machine can run several systems that cannot see each other. That is virtualisation. Virtualisation shares one physical resource among tenants with logical isolation. Each tenant appears to have its own instance. The physical machine is the host. The virtual machine is the guest. A hypervisor is the low-level program that manages virtual machines.",
          "A Type 1 hypervisor is installed on bare hardware and has no host operating system. Slide examples: Oracle VM, Sun xVM Server, VirtualLogic VLX. A Type 2 hypervisor runs on an operating system and emulates the devices a machine normally sees. The slide places VMware Workstation, Virtual PC, Virtual Server, and also Containers and Hyper-V on that page. In the exam, follow the slide’s classification rather than the usual outside classification.",
          "Utility computing is pay-per-use: you are charged by time, amount, or bandwidth.",
        ],
      },
      deploy: {
        title: "Four deployment models",
        paragraphs: [
          "The four deployments differ by who may use the machines, not by a product name. Public means the public may use them. Private means one organisation. Hybrid puts ordinary work on the public cloud and keeps critical data on the private one. Community means a group of similar organisations shares the same machines.",
        ],
      },
      service: {
        title: "Service models",
        paragraphs: [
          "Service models differ by which layer you still operate. With IaaS you still run the operating system and the applications, and the provider runs the machines. With PaaS you mainly run your own application, and the provider runs the runtime. With SaaS you only use the software. IDaaS, NaaS, and AIaaS sit beside that ladder as specialised services. Do not memorise them as three extra rungs above IaaS.",
        ],
        bullets: [
          "IaaS: machines, virtual machines, virtual storage, VLANs, load balancers, and IP addresses, delivered by server virtualisation. You manage the system and the applications.",
          "PaaS: a runtime plus development and deployment tools, sometimes point-and-click tools so a non-developer can build a web application. You mainly manage your own application.",
          "SaaS: software hosted as a service and used over the network. Examples: billing, CRM, help desk, HR.",
          "IDaaS: identity. SSO lets an employee use one credential for many internal systems. When someone leaves, disabling the account on the authentication server removes access. OpenID uses one external account to sign in to many websites.",
          "NaaS: use network infrastructure directly and securely, for example custom routing, a virtual network, or bandwidth. The provider maintains it.",
          "AIaaS / MLaaS / MaaS: the slides call these specialised forms of SaaS. AIaaS leans toward calling AI functions. MLaaS leans toward training and deploying models.",
        ],
      },
      sec: {
        title: "Security",
        paragraphs: [
          "Two tenants can share one physical machine, but neither may read the other’s data. The point is isolated access: encrypt, control who can touch which data, and do not trust other tenants on the same physical machine. The lower security of a public cloud and the compliance issues of a hybrid cloud both come back to this section.",
        ],
      },
    },
  },
};
