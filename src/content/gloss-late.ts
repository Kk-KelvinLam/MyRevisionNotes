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
          "G = (V, E). V is the vertex set and E is the edge set. A directed edge is an ordered pair. An undirected edge is an unordered pair. Unless the question says otherwise, the course assumes a simple graph: no self-loops and no parallel edges.",
          "Examples: junctions and road segments, people and friendships, computers and links. An undirected unweighted edge can be a friendship. A weight can be a road length or a bandwidth. On a directed graph, separate in-edges from out-edges.",
          "Applications on the slides: social networks, user–item bipartite graphs for recommendation, web hyperlinks, transaction networks, telecom networks, airlines (airports as vertices, flights as directed edges with time and fare), and protein interaction.",
        ],
      },
      rep: {
        title: "Neighbours, paths, representation",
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
        bullets: [
          "BFS uses a queue (FIFO) and moves outward one layer at a time. On an unweighted graph, the first time a node is reached is a shortest path.",
          "DFS uses a stack or recursion. It goes deep before it backtracks. It does not guarantee a shortest path.",
          "Both need a visited set, or a cycle makes the search infinite.",
        ],
      },
      cent: {
        title: "Centrality and PageRank",
        paragraphs: [
          "Degree centrality is the degree (say in or out on a directed graph). Closeness is $C(v) = 1 / Σ_{u ≠ v} dist(v, u)$, where dist is shortest-path distance. In the example, vertex 2’s distances to 1, 3, 4, 5, 6, 7 are 1, 1, 2, 2, 1, 2, so $C(2) = 1/9$. The slide states those six distances and does not print the edge list, so do not invent a drawing and treat it as the original. The sum you need is 1+1+2+2+1+2 = 9. This form is for a connected undirected graph with n > 1.",
          "PageRank measures global importance. A page can rank high because many pages point to it, or because a few high-rank pages send it a large share. In the lecture example, C has fewer in-links than E, but B points only to C, so C receives most of B’s rank and can outrank E.",
          "With n nodes, start from PR = 1/n. Assume every node has an out-edge. The update is $PR'(v) = (1−d)/n + d Σ_{u → v} (PR(u) / outdeg(u))$. Each round the scores still sum to 1. The (1−d) mass is shared evenly.",
          "One iteration below uses d = 0.85 so the formula can be checked. Three vertices: 1→2, 2→3, and 3→1 together with 3→2. Out-degrees are 1, 1, and 2. Each score starts at 1/3. (1−d)/n = 0.05. This is not the slide’s picture of C and E.",
        ],
      },
      short: {
        title: "Dijkstra",
        paragraphs: [
          "Edge weights must be non-negative.",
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
          "Personalized PageRank puts the restart probability on a small set of source nodes, for recommendation and link prediction. Restart returns to those sources, not uniformly to any node.",
        ],
      },
      cc: {
        title: "Components and clustering coefficient",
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
          "Structured data has a model in advance, such as a relational table. Unstructured data includes text, images, and audio. JSON and XML are still called semi-structured. Dynamic data changes often (transactions, office documents). Static data rarely changes after it is written (medical images, media archives).",
          "The four boxes are a design hint: transaction systems are often dynamic and structured; warehouses lean static and structured; media production leans dynamic and unstructured; medical image archives lean static and unstructured. Relational databases suit structured data. NoSQL also handles changing structured data and unstructured data.",
        ],
      },
      acid: {
        title: "ACID",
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
          "Horizontal scaling adds machines and runs work in parallel. Sharding splits the data. Replication adds read capacity and availability. Once there are copies, keeping them consistent is the hard part. Two-phase commit asks every participant whether it can commit; only a unanimous yes becomes a real commit. A failure or a partition can stall the protocol or force you to give up availability.",
        ],
      },
      amdahl: {
        title: "Amdahl",
        paragraphs: [
          "80% can run in parallel on 4 processors, so s = 0.2.",
          "That is an ideal fixed workload. Real runs also pay for communication and load imbalance, so the speedup is lower.",
        ],
      },
      cap: {
        title: "CAP",
        paragraphs: [
          "A distributed database with shared data can guarantee at most two of C, A, and P. C: everyone sees the same data at the same time. A: every request receives a response. P: the system keeps working when the network splits.",
          "The slide says that when companies such as Google and Amazon designed large-scale databases, 24/7 availability was a key. Dynamo is the example on that side. Not every Google system gives up consistency. With thousands of machines a partition is almost certain, so those designs give up strict consistency.",
        ],
      },
      base: {
        title: "BASE and four NoSQL families",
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
          "The exam usually asks for the trade-off, not a page number. If you need a reference, the IEEE forms below match the papers the lecture names.",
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
          "This is supervised learning with a real-valued output. Example: estimate first salary y from GPA x. m is the number of training examples and n is the number of inputs. Univariate means n = 1. The model is $h(x) = θ_0 + θ_1 x$.",
          "The best line makes each estimate close to y. The cost is $J = (1/(2m)) Σ_{i=1}^{m} (h(x_i) − y_i)^2$. The square keeps the error non-negative. The 1/2 cancels the 2 that appears when you differentiate. This lecture also divides by m. Lecture 6’s MSE is (1/2) times the sum and has no 1/m. The one-point updates match only when m = 1.",
        ],
      },
      gd: {
        title: "Gradient descent",
        paragraphs: [
          "The gradient is the vector of the two partial derivatives. Both parameters must be updated from the same round’s old values. Do not update θ0 and then use the new θ0 to compute θ1.",
          "α is the learning rate and sets the step size. Stop when the drop in J is below a small threshold (the example uses 0.001), or when the iteration count hits a cap.",
        ],
      },
      multi: {
        title: "Several inputs",
        paragraphs: [
          "With more than one input, $h = θ_0 + θ_1 x_1 + … + θ_n x_n$. The gradient for $θ_j$ is multiplied by the matching $x_j$. For $θ_0$, treat $x_0$ as 1. The procedure is still the same gradient descent.",
        ],
      },
      ts: {
        title: "Forecasting process and error",
        paragraphs: [
          "A series can be split into trend, seasonality, and whatever fluctuation remains. Look at the plot, choose a model, then check the errors.",
          "Bias (mean error) = $(Σ_{t=1}^{n} (Y_t − F_t)) / n$. Signs cancel, so a small bias does not mean the forecast is accurate. MAD or MAE = $(Σ_{t=1}^{n} |Y_t − F_t|) / n$.",
          "Errors +3, −1, and −2 sum to 0, so the bias is 0. The absolute values sum to 6, so MAD is 2. Zero bias does not mean every forecast was exact.",
        ],
      },
      stat: {
        title: "Stationary models: naïve, MA, SES",
        bullets: [
          "Naïve: Ft = Y_{t−1}. Last period’s actual value is this period’s forecast.",
          "A k-period moving average forecasts the next period with the mean of the last k actuals. In the shed example, three periods: (10+12+16)/3 = 12.67, then (12+16+13)/3 = 13.67. A longer window is steadier and slower to react.",
          "A weighted moving average usually gives recent periods larger weights. You choose the weights.",
          "Simple exponential smoothing: Ft = α Y_t + (1−α) F_{t−1}. Ft is the level updated after Y_t is seen, and it is the forecast for t+1. A larger α follows new data. A smaller α is smoother. It suits a stable series without a strong trend.",
        ],
      },
      season: {
        title: "Seasonal index",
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
          "μ is the mean and σ is the standard deviation. About 68% of the values lie in μ±σ, about 95% in μ±2σ, and about 99.7% in μ±3σ. The probability of an interval is the area under the density curve.",
        ],
      },
      plots: {
        title: "Five basic plots",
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
          "Positive skew: the tail is on the right, the large-value side. Negative skew: the tail is on the left. A boxplot shows this in the box and the whiskers.",
        ],
      },
      moreviz: {
        title: "High dimensions and complex relations",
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
          "Move high-dimensional data to a lower dimension while keeping useful structure. Uses: you can plot it, you save computation and storage, you avoid high-dimensional sparsity, you reduce noise, and you prepare a later analysis.",
        ],
      },
      pca: {
        title: "Five PCA steps, with the lecture numbers",
        paragraphs: [
          "PCA is unsupervised linear dimensionality reduction: a linear projection that explains the variance with as few dimensions as possible.",
          "The five points (X1, X2) are (55, 160), (59, 165), (68, 170), (70, 175), (71, 178).",
          "For larger data the lecture also mentions SVD for PCA. PLS is another linear method and it uses labels. Do not treat it as the same algorithm as unsupervised PCA.",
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
          "The cloud is remote resources. Cloud computing means configuring, operating, and accessing applications online, together with online storage, infrastructure, and software.",
          "The old choice: buy for the average day and crash at the peak, or buy for the peak and leave most of that capacity idle. The cloud adds machines for the peak and removes them when the peak ends. That is elasticity. The worked hours below are about 10% of the peak plan, not 1%.",
        ],
      },
      hard: {
        title: "Challenges",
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
          "Virtualisation shares one physical resource among tenants with logical isolation. Each tenant appears to have its own instance. The physical machine is the host. The virtual machine is the guest. A hypervisor is the low-level program that manages virtual machines.",
          "A Type 1 hypervisor is installed on bare hardware and has no host operating system. Slide examples: Oracle VM, Sun xVM Server, VirtualLogic VLX. A Type 2 hypervisor runs on an operating system and emulates the devices a machine normally sees. The slide places VMware Workstation, Virtual PC, Virtual Server, and also Containers and Hyper-V on that page. In the exam, follow the slide’s classification rather than the usual outside classification.",
          "Utility computing is pay-per-use: you are charged by time, amount, or bandwidth.",
        ],
      },
      deploy: {
        title: "Four deployment models",
      },
      service: {
        title: "Service models",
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
          "The point is isolated access: encrypt, control who can touch which data, and do not trust other tenants on the same physical machine. The lower security of a public cloud and the compliance issues of a hybrid cloud both come back to this section.",
        ],
      },
    },
  },
};
