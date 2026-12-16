window.PAPERS = [
  {
    "title": "An adaptive inertial proximal ADMM for nonconvex composite optimization",
    "authors": "Jiachen Jin, Kangkang Deng, Hongxia Wang",
    "published": "2026-12-08",
    "venue": "预印本",
    "id": "2612.12654",
    "url": "https://arxiv.org/abs/2612.12654",
    "source": "arXiv",
    "topics": [
      "optimization"
    ],
    "methods": [
      "ADMM",
      "Inertial",
      "Proximal"
    ],
    "kind": "curated",
    "level": "core",
    "added": "2026-12-16",
    "guide": "针对非凸复合优化，提出同时在原始与对偶变量引入惯性外推的自适应近端 ADMM，并通过投影及折扣式乘子更新控制对偶迭代差。文中给出达到 ε-驻点的复杂度分析。",
    "why": "涉及研究方向：非凸与近端优化；请结合原文判断适用范围。"
  },
  {
    "title": "A Parallel Adaptive Proximal ADMM for Linearly Constrained Separable Composite Optimization Problems",
    "authors": "Leandro F. Maia, Renato D. C. Monteiro, Gilson N. Silva",
    "published": "2026-10-31",
    "venue": "预印本",
    "id": "2611.00570",
    "url": "https://arxiv.org/abs/2611.00570",
    "source": "arXiv",
    "topics": [
      "optimization"
    ],
    "methods": [
      "ADMM",
      "Parallel",
      "Proximal"
    ],
    "kind": "curated",
    "level": "related",
    "added": "2026-12-16",
    "guide": "使用 Jacobi 型并行分块近端更新求解线性约束复合优化，容许子问题非精确求解，并通过自适应测试更新对偶变量和罚参数。",
    "why": "涉及研究方向：非凸与近端优化；请结合原文判断适用范围。"
  },
  {
    "title": "Sparsity in control problems: Recent trends and open challenges",
    "authors": "Luca Ballotta, Geethu Joseph, Waseem Abbas, Sophie M. Fosson, et al.",
    "published": "2026-10-07",
    "venue": "综述 / 预印本",
    "id": "2610.09787",
    "url": "https://arxiv.org/abs/2610.09787",
    "source": "arXiv",
    "topics": [
      "sparse",
      "network",
      "budget"
    ],
    "methods": [
      "Survey"
    ],
    "kind": "curated",
    "level": "core",
    "added": "2026-12-16",
    "guide": "这篇综述从有限传感、执行与控制资源出发，统一讨论控制问题中的稀疏性，包括执行器调度、最小能量可控性、最大无动作控制和在线凸优化。文章尤其强调现有研究的分散性，以及理论条件如何转化为有效算法。",
    "why": "涉及研究方向：稀疏与结构化控制、网络化与分布式控制、输出反馈与测量预算；请结合原文判断适用范围。"
  },
  {
    "title": "Sparse State Feedback Control for Industrial Applications",
    "authors": "Alba Gurpegui Ramón, Frida Norlund, Kristian Soltesz, Anders Rantzer",
    "published": "2026-07-03",
    "venue": "应用 / 预印本",
    "id": "2607.03159",
    "url": "https://arxiv.org/abs/2607.03159",
    "source": "arXiv",
    "topics": [
      "sparse",
      "gain",
      "network"
    ],
    "methods": [
      "Coordinate search"
    ],
    "kind": "curated",
    "level": "core",
    "added": "2026-12-16",
    "guide": "针对工业浮选过程的液位控制，在预设稀疏结构内优化反馈增益。方法采用保持闭环稳定的坐标搜索，能够处理非零增益的范围限制，并以 IAE 指标考虑负荷扰动。",
    "why": "涉及研究方向：稀疏与结构化控制、增益约束与稳定性、网络化与分布式控制；请结合原文判断适用范围。"
  },
  {
    "title": "Sparse Feedback Implementation for Sender-Receiver Transportation Linear-Quadratic Control",
    "authors": "Anders Hansson, Johan Löfberg（后续版本）",
    "published": "2026-06-22",
    "venue": "预印本",
    "id": "2606.23250",
    "url": "https://arxiv.org/abs/2606.23250",
    "source": "arXiv",
    "topics": [
      "sparse",
      "network"
    ],
    "methods": [
      "Factorization",
      "LQR"
    ],
    "kind": "curated",
    "level": "related",
    "added": "2026-12-16",
    "guide": "利用运输网络结构，将通常稠密的最优反馈增益通过稀疏矩阵因子表示，降低直接乘法的计算成本，并支持分布式实现。",
    "why": "涉及研究方向：稀疏与结构化控制、网络化与分布式控制；请结合原文判断适用范围。"
  },
  {
    "title": "Just Few States are Enough: Randomized Sparse Feedback for Stability of Dynamical Systems",
    "authors": "Zaid Hadach, Hajar El Hammouti, El Houcine Bergou, Adnane Saoud",
    "published": "2025-11-17",
    "venue": "预印本",
    "id": "2511.13870",
    "url": "https://arxiv.org/abs/2511.13870",
    "source": "arXiv",
    "topics": [
      "budget",
      "network",
      "resilience"
    ],
    "methods": [
      "LMI",
      "Randomized"
    ],
    "kind": "curated",
    "level": "related",
    "added": "2026-12-16",
    "guide": "考虑反馈控制器每一步只能随机测量部分状态的问题，联合设计反馈矩阵和测量概率，在均方稳定要求下减少期望测量坐标数量。",
    "why": "涉及研究方向：输出反馈与测量预算、网络化与分布式控制、鲁棒性与链路失效；请结合原文判断适用范围。"
  },
  {
    "title": "Nonconvex Optimization Framework for Group-Sparse Feedback Linear-Quadratic Optimal Control. II: Non-Penalty Approach",
    "authors": "Lechen Feng, Xun Li, Yuan-Hua Ni",
    "published": "2025-07-26",
    "venue": "预印本",
    "id": "2507.19895",
    "url": "https://arxiv.org/abs/2507.19895",
    "source": "arXiv",
    "topics": [
      "sparse",
      "network",
      "optimization"
    ],
    "methods": [
      "ADMM",
      "DC",
      "L₀"
    ],
    "kind": "curated",
    "level": "core",
    "added": "2026-12-16",
    "guide": "作为罚函数篇的后续工作，直接求解含约束的组稀疏 LQ 设计问题，讨论 ADMM 在一定条件下的聚点性质，以及次梯度与 DC 松弛的替代途径。",
    "why": "涉及研究方向：稀疏与结构化控制、网络化与分布式控制、非凸与近端优化；请结合原文判断适用范围。"
  },
  {
    "title": "Nonconvex Optimization Framework for Group-Sparse Feedback Linear-Quadratic Optimal Control. I: Penalty Approach",
    "authors": "Lechen Feng, Xun Li, Yuan-Hua Ni",
    "published": "2025-07-24",
    "venue": "预印本",
    "id": "2507.18114",
    "url": "https://arxiv.org/abs/2507.18114",
    "source": "arXiv",
    "topics": [
      "sparse",
      "network",
      "optimization"
    ],
    "methods": [
      "PALM",
      "L₀"
    ],
    "kind": "curated",
    "level": "core",
    "added": "2026-12-16",
    "guide": "把固定通信拓扑的分布式 LQ 与组稀疏反馈 LQ 统一为非凸有限维优化问题，直接采用组 ℓ₀ 正则化。罚函数框架下设计 PALM 算法，并在相应假设下分析临界点收敛。",
    "why": "涉及研究方向：稀疏与结构化控制、网络化与分布式控制、非凸与近端优化；请结合原文判断适用范围。"
  },
  {
    "title": "An Adaptive Proximal ADMM for Nonconvex Linearly-Constrained Composite Programs",
    "authors": "Leandro Farias Maia, David H. Gutman, Renato D. C. Monteiro, Gilson N. Silva",
    "published": "2024-07-13",
    "venue": "Mathematical Programming · 2026",
    "id": "2407.09927",
    "url": "https://arxiv.org/abs/2407.09927",
    "source": "期刊",
    "topics": [
      "optimization"
    ],
    "methods": [
      "ADMM",
      "Proximal"
    ],
    "kind": "curated",
    "level": "related",
    "added": "2026-12-16",
    "guide": "研究线性约束下光滑弱凸项与块可分凸非光滑项的复合问题。方法允许近端子问题不精确求解，并对乘子与罚参数进行自适应更新。",
    "why": "涉及研究方向：非凸与近端优化；请结合原文判断适用范围。"
  },
  {
    "title": "Design of Optimal Sparse Feedback Gains via the Alternating Direction Method of Multipliers",
    "authors": "Fu Lin, Makan Fardad, Mihailo R. Jovanović",
    "published": "2013-09",
    "venue": "IEEE TAC · 2013",
    "id": "1111.6188",
    "url": "https://arxiv.org/abs/1111.6188",
    "source": "期刊",
    "topics": [
      "sparse",
      "network",
      "optimization"
    ],
    "methods": [
      "ADMM",
      "H₂",
      "L₁"
    ],
    "kind": "curated",
    "level": "related",
    "added": "2026-12-16",
    "guide": "经典两阶段稀疏 H₂ 反馈设计：首先通过稀疏促进惩罚和 ADMM 识别通信结构，其次在确定的支撑上精化反馈增益。",
    "why": "涉及研究方向：稀疏与结构化控制、网络化与分布式控制、非凸与近端优化；请结合原文判断适用范围。"
  },
  {
    "title": "Sparse Data-Driven LQR via Augmented Lagrangian-Based Policy Search",
    "authors": "Lorenzo Sforni, Ivano Notarnicola, Giuseppe Notarstefano",
    "published": "2025-10-10",
    "venue": "IEEE TCNS · 2026 卷",
    "id": "10.1109/tcns.2025.3620245",
    "url": "https://doi.org/10.1109/tcns.2025.3620245",
    "source": "期刊",
    "topics": [
      "sparse",
      "optimization",
      "network"
    ],
    "methods": [
      "ALM",
      "Policy search",
      "LQR"
    ],
    "kind": "curated",
    "level": "related",
    "added": "2026-12-16",
    "guide": "在系统动力学部分未知时，从系统轨迹学习满足预设稀疏零模式的 LQR 控制策略，将策略迭代与增广拉格朗日方法结合，并用 LMI 正则处理噪声数据。",
    "why": "涉及研究方向：稀疏与结构化控制、非凸与近端优化、网络化与分布式控制；请结合原文判断适用范围。"
  },
  {
    "title": "A bottom-up approach for searching for sparse controllers with a budget",
    "authors": "Vasanth Reddy, Suat Gumussoy, Almuatazbellah Boker, Hoda Eldardiry",
    "published": "2025-06",
    "venue": "IFAC Journal of Systems and Control",
    "id": "10.1016/j.ifacsc.2025.100308",
    "url": "https://doi.org/10.1016/j.ifacsc.2025.100308",
    "source": "期刊",
    "topics": [
      "sparse",
      "budget",
      "optimization"
    ],
    "methods": [
      "H₂",
      "Gradient",
      "Greedy"
    ],
    "kind": "curated",
    "level": "core",
    "added": "2026-12-16",
    "guide": "在已有稀疏控制器基础上，通过梯度预测逐步添加反馈通道，在预设预算范围内优化闭环 H₂ 性能。相比从集中控制器逐条删除链路的策略，该方法采取自底向上的搜索思路。",
    "why": "涉及研究方向：稀疏与结构化控制、输出反馈与测量预算、非凸与近端优化；请结合原文判断适用范围。"
  },
  {
    "title": "H₂/H∞ state and output feedback control with sparse actuation",
    "authors": "Vedang M. Deshpande, Raktim Bhattacharya",
    "published": "2026-01",
    "venue": "Automatica · Vol. 183",
    "id": "10.1016/j.automatica.2025.112581",
    "url": "https://doi.org/10.1016/j.automatica.2025.112581",
    "source": "期刊",
    "topics": [
      "sparse",
      "budget",
      "gain"
    ],
    "methods": [
      "L₁",
      "LMI",
      "H₂",
      "H∞"
    ],
    "kind": "curated",
    "level": "core",
    "added": "2026-12-16",
    "guide": "提出具有稀疏执行通道的状态与输出反馈设计，将各执行通道的扰动到控制信号 H₂ 范数作为稀疏促进对象，同时对闭环输出采用指定的 H₂ 或 H∞ 性能约束，形成凸优化问题。",
    "why": "涉及研究方向：稀疏与结构化控制、输出反馈与测量预算、增益约束与稳定性；请结合原文判断适用范围。"
  }
];
