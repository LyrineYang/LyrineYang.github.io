/**
 * Single source of truth for Junqi Yang's personal homepage.
 * Synced with the December 2026 EN/ZH CV & Research CV (no GPA, email lyrineyang@gmail.com).
 */

export const PROFILE = {
  en: {
    lang: "en",
    title: "Junqi Yang — Undergraduate Researcher in CS & Physics",
    blogPageTitle: "Blog & Notes — Junqi Yang",
    brand: "Junqi Yang",
    skipToContent: "Skip to content",
    langToggleLabel: "中文",
    langToggleAria: "Switch language to Chinese",
    cvHref: "assets/cv/Junqi_Yang_CV_en.pdf",
    cvLabel: "CV",
    cvAriaLabel: "Curriculum Vitae (PDF)",
    nav: [
      { id: "about", label: "About" },
      { id: "publications", label: "Publications" },
      { id: "projects", label: "Projects" },
      { id: "education", label: "Education" },
      { id: "skills", label: "Skills" },
      { id: "writing", label: "Blog", page: "blog" },
      { id: "contact", label: "Contact" },
    ],
    hero: {
      eyebrow: "Undergraduate Researcher · Computer Science & Physics",
      name: "Junqi Yang",
      portrait: "assets/avatar.jpg",
      portraitAlt: "Portrait of Junqi Yang",
      affiliation: "Huazhong University of Science and Technology (HUST)",
      advisorLine: [
        "Collaborating closely with ",
        { link: "Dongping Chen", href: "https://dongping-chen.github.io/" },
        ". Previously a summer visitor at UC Berkeley, and an undergraduate researcher at ",
        { link: "ONE Lab", href: "https://oneslab.github.io/" },
        " (advised by Prof. ",
        { link: "Yao Wan", href: "http://wanyao.me/" },
        ").",
      ],
      statusLine: [
        "Actively seeking ",
        { strong: "research & algorithm internships" },
        " in foundation models and embodied AI.",
      ],
      visionLabel: "Research Vision",
      visionAnchor: "From foundation models to physical-world intelligence.",
      visionSegments: [
        "At the intersection of generative AI, multimodal learning, and embodied intelligence, I believe advances in foundation models are opening a new frontier: ",
        {
          hi: "building agents that can perceive, reason, imagine, and act reliably in the physical world.",
        },
        " My research aims to advance more general and adaptive intelligent systems that ",
        {
          hiItalic: "create meaningful impact for humanity.",
        },
      ],
      pillarsHeading: "Research Focus",
      pillars: [
        {
          index: "01",
          title: "Physical AI & Embodied Control",
          description:
            "Bridging high-level reasoning with high-rate physical execution for dexterous manipulation and humanoid control.",
          image: "assets/visuals/pillar-embodied.jpg",
          imageAlt: "Abstract editorial artwork evoking embodied intelligence and physical equilibrium",
        },
        {
          index: "02",
          title: "Visual Generation & World Modeling",
          description:
            "Understanding and advancing how generative models capture physical structure, dynamics, and visual reasoning.",
          image: "assets/visuals/pillar-multimodal.jpg",
          imageAlt: "Abstract editorial artwork evoking multimodal synthesis and optical perception",
        },
        {
          index: "03",
          title: "Agentic Systems & AI Infrastructure",
          description:
            "Building verifiable coding-agent runtimes and multimodal serving infrastructure that accelerate research itself.",
          image: "assets/visuals/pillar-trustworthy.jpg",
          imageAlt: "Abstract editorial artwork evoking calibrated analysis and agentic convergence",
        },
      ],
    },
    publications: {
      kicker: "01 / Research",
      heading: "Publications & Manuscripts",
      aside: "* Equal contribution · † Corresponding author",
      preprintsHeading: "Preprints",
      featured: [
        {
          visualKey: "case",
          venue: "In Preparation",
          badge: { text: "Targeting ICML 2027", kind: "status" },
          title:
            "CaSE: Code as Shared Experience — Turning Better Reasoning into Better Robot Autonomy",
          authors: [{ self: "Junqi Yang" }, " (Lead Student Researcher)"],
          summary: [
            "Studies how general reasoning models move from guiding robots online to improving how robots make decisions on their own while underlying action policies remain frozen. Keeps deployed code as a compact, auditable ",
            { strong: "runtime reference" },
            " revised via paired counterexamples, lets regression suites shrink obsolete code as models improve, and separates compact runtime ports from an external ",
            { strong: "physical authoring harness" },
            " for hidden-contact active probing.",
          ],
          links: [
            {
              label: "Interactive Blog",
              href: "blog/code-as-runtime-reference/",
              internal: true,
              accent: true,
            },
          ],
        },
        {
          visualKey: "sys05",
          venue: "arXiv Preprint",
          badge: { text: "Targeting RSS 2027", kind: "status" },
          title:
            "Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation",
          authors: [{ self: "Junqi Yang" }, ", Dongping Chen†"],
          summary: [
            "Introduced a 319k-parameter model-external executor trained via Asymmetric PPO with 20 Hz proprioception and effort feedback in 16-DoF LEAP Hand simulation; lifts 250 ms success by ",
            { strong: "+17.6 pp" },
            " with ",
            { strong: "45% fewer" },
            " queries, leads on ",
            { strong: "15/16" },
            " measured policy/cloud-API latency traces, and scales frozen 1 s success from 2.6% to 36.3% with stronger upstream policies.",
          ],
          links: [
            {
              label: "arXiv",
              href: "https://arxiv.org/abs/2612.19876",
              accent: true,
            },
            {
              label: "Project Page",
              href: "sys0.5/",
              internal: true,
            },
            {
              label: "Paper (PDF)",
              href: "assets/papers/Sys0.5.pdf",
            },
            {
              label: "Interactive Blog",
              href: "blog/sys05-execution-gap/",
              internal: true,
            },
          ],
        },
        {
          visualKey: "abstention",
          venue: "EMNLP 2026 · Main Conference",
          badge: { text: "Oral", kind: "oral" },
          title:
            "LLM Abstention Can Be a Prompt Artifact, in Addition to Genuine Uncertainty",
          authors: [
            "Zipeng Ling*, Shuliang Liu*, Yuehao Tang*, ",
            { self: "Junqi Yang*" },
            ", et al.",
          ],
          summary: [
            "Applied logit-lens analysis across pretrained, SFT, and RL variants of OLMo 3 to isolate how \"unknown\" prompt options induce artificial abstention distinct from genuine epistemic uncertainty.",
          ],
          links: [
            {
              label: "Paper",
              href: "https://aclanthology.org/2026.emnlp-main.549/",
            },
            {
              label: "Code",
              href: "https://github.com/v-zipengling/Abstention-Inflation",
            },
            {
              label: "arXiv",
              href: "https://arxiv.org/pdf/2507.16199v6",
            },
          ],
        },
        {
          visualKey: "vgibench",
          venue: "CVPR 2026 Findings",
          badge: null,
          title:
            "On Path to Visual Intelligence: Measuring Visual Generative Intelligence with VGI-bench",
          authors: [
            "Dongping Chen*, ",
            { self: "Junqi Yang*" },
            ", Ruoxi Chen*, et al.",
          ],
          summary: [
            "Built a video-generation visual reasoning benchmark that decomposes tasks into fine-grained rubrics, scores outputs via multimodal judges, and validates alignment with human ratings.",
          ],
          links: [
            {
              label: "Paper (PDF)",
              href: "assets/papers/VGI-Bench.pdf",
              accent: true,
            },
          ],
        },
      ],
      preprints: [
        {
          venue: "Preprint",
          title:
            "Quantifying LLM Biases Across Instruction Boundary in Mixed Question Forms",
          authors: [
            "Zipeng Ling, Shuliang Liu, Yuehao Tang, …, ",
            { self: "Junqi Yang" },
            ", et al.",
          ],
          summary: [
            "Constructed the BiasDetector benchmark by mixing single-answer, multi-answer, and unanswerable questions in controlled ratios to quantify how instruction boundaries bias LLM annotations.",
          ],
          links: [
            {
              label: "arXiv",
              href: "https://arxiv.org/abs/2509.20278",
            },
          ],
        },
      ],
    },
    projects: {
      kicker: "02 / Engineering",
      heading: "Selected Projects & Open Source",
      aside: "Open-source inference, coding-agent runtimes & embodied systems",
      moreHeading: "More Projects",
      items: [
        {
          title: "vLLM-Omni",
          subtitle: "Open-Source Multimodal Inference Framework Contributor",
          date: "Nov 2026",
          description: [
            "Navigated the official vLLM multimodal serving codebase to trace diffusion inference execution paths and isolate a core bug; implemented the fix with reproducible verification and landed a PR into ",
            { strong: "main" },
            " after community code review.",
          ],
          tags: ["vLLM", "Diffusion Serving", "Open Source"],
          href: "https://github.com/vllm-project/vllm-omni",
          linkLabel: "GitHub",
        },
        {
          title: "AutoPipeline",
          subtitle: "Coding-Agent Runtime for PyTorch/GPU Optimization",
          date: "2026",
          description: [
            "Integrated Codex into a task-agnostic tree-search runtime that explores and refines PyTorch/GPU implementations across isolated branches with call-budget control and resumable runs; verifies numerical accuracy and forward latency against a fixed reference before export.",
          ],
          tags: ["Coding Agents", "Tree Search", "PyTorch"],
          href: "https://github.com/LyrineYang/Autopipeline",
          linkLabel: "GitHub",
        },
        {
          title: "EgoWorld",
          subtitle: "Egocentric Embodied Video Annotation Pipeline",
          date: "2026",
          description: [
            "Unified hand/object pose estimation with robot joint retargeting and stage-level intermediate caching; outperformed Data-Juicer in ",
            { strong: "4 of 5 paired runs" },
            " (12 clips per run) under identical models and output targets.",
          ],
          tags: ["Egocentric Video", "Pose Retargeting", "Pipeline"],
          href: "https://github.com/LyrineYang/egoworld",
          linkLabel: "GitHub",
        },
        {
          title: "HumanMimic",
          subtitle: "Video-to-Humanoid Motion Imitation",
          date: "2026",
          description: [
            "Built an end-to-end video-to-humanoid simulation workflow combining motion estimation, target pose retargeting, and a frozen simulation controller to reproduce diverse human motions with frame-synchronized source playback.",
          ],
          tags: ["Humanoid Control", "MuJoCo", "Imitation"],
          href: "https://github.com/LyrineYang/humanmimic",
          linkLabel: "GitHub",
        },
      ],
      more: [
        {
          title: "UnionMimic",
          subtitle: "SuperMimic policy training with WM-Craftnet visuotactile representations for dexterous manipulation.",
          date: "2026",
          links: [
            { label: "GitHub", href: "https://github.com/LyrineYang/unionmimic", external: true },
          ],
        },
        {
          title: "aitube",
          subtitle: "Structured CS & AI self-study platform with prerequisite routes, search, progress tracking, and notes.",
          date: "2026",
          links: [
            { label: "Open Site", href: "aitube/", external: false, accent: true },
            { label: "Read Note", href: "blog/#post/aitube", external: false },
          ],
        },
        {
          title: "GitLet",
          subtitle: "Content-addressed version control system in Java implementing branching, merging, checkout, and remote ops.",
          date: "2025",
          links: [
            { label: "GitHub", href: "https://github.com/LyrineYang/gitLet", external: true },
          ],
        },
      ],
    },
    education: {
      kicker: "03 / Education",
      heading: "Education",
      items: [
        {
          logo: "assets/logos/hust.svg",
          logoAlt: "Huazhong University of Science and Technology emblem",
          logoClass: "edu-logo--wide",
          org: "Huazhong University of Science and Technology (HUST)",
          period: "Sep 2024 – Jun 2028 (expected)",
          location: "Wuhan, China",
          degree: "Undergraduate in Computer Science and Physics",
          details: null,
        },
        {
          logo: "assets/logos/berkeley.svg",
          logoAlt: "University of California, Berkeley seal",
          logoClass: "edu-logo--seal",
          org: "University of California, Berkeley",
          period: "Jun 2025 – Aug 2025",
          location: "Berkeley, CA",
          degree: "Summer Visiting Student",
          details: null,
        },
        {
          logo: "assets/logos/sms.png",
          logoAlt: "Shenzhen Middle School emblem",
          logoClass: "edu-logo--diamond",
          org: "Shenzhen Middle School",
          period: "Sep 2021 – Jun 2024",
          location: "Shenzhen, China",
          degree: "High School",
          details: null,
        },
      ],
    },
    skills: {
      kicker: "04 / Foundations",
      heading: "Capabilities & Coursework",
      aside: "Selected university curriculum & engineering foundations",
      groups: [
        {
          index: "01",
          title: "Agentic Engineering",
          description:
            "Coding Agent systems and harness engineering: multi-agent orchestration, context management, Tool/MCP/Skill workflow automation, and closed-loop verifiable evaluation.",
          courses: [
            { label: "Berkeley CS294/194-196", href: "https://rdi.berkeley.edu/llm-agents/f24" },
          ],
        },
        {
          index: "02",
          title: "LLM & Generative AI",
          description:
            "Transformers, pre/mid-training, data mixtures, scaling laws, visual representations, and Diffusion / Flow Matching generative modeling.",
          courses: [
            { label: "Stanford CS336", href: "https://cs336.stanford.edu/" },
            { label: "CS224N", href: "https://cs224n.stanford.edu/" },
            { label: "CS231n", href: "https://cs231n.stanford.edu/" },
            { label: "CS236", href: "https://deepgenerativemodels.github.io/" },
            { label: "MIT 6.S184", href: "https://diffusion.csail.mit.edu/" },
          ],
        },
        {
          index: "03",
          title: "RL & Post-Training",
          description:
            "Policy gradients, actor–critic methods, supervised learning foundations, and LLM post-training paradigms including SFT, PPO, and GRPO.",
          courses: [
            { label: "Berkeley CS285", href: "https://www2.eecs.berkeley.edu/Courses/CS285/" },
            { label: "Berkeley CS189", href: "https://www2.eecs.berkeley.edu/Courses/CS189/" },
          ],
        },
        {
          index: "04",
          title: "Systems & Engineering",
          description:
            "OS and database internals alongside distributed ML infrastructure and reproducible experimentation (Python, C/C++, PyTorch, Ray, Linux & Docker).",
          courses: [
            { label: "MIT 6.S081", href: null },
            { label: "Berkeley CS162", href: null },
            { label: "CMU 15-445", href: null },
          ],
        },
      ],
    },
    writing: {
      kicker: "05 / Writing",
      heading: "Blog & Interactive Notes",
      viewAll: "View all posts",
    },
    contact: {
      kicker: "06 / Contact",
      heading: "Always open to thoughtful research conversations.",
      body:
        "Actively seeking research & algorithm internships in foundation models and embodied AI — always glad to connect on generative AI, multimodal learning, or physical-world agents.",
      email: "lyrineyang@gmail.com",
      copyLabel: "Copy email",
      copiedLabel: "Copied",
      cvEnLabel: "CV (EN PDF)",
      cvZhLabel: "CV (ZH PDF)",
    },
    footer: {
      copyright: "© 2026 Junqi Yang. All rights reserved.",
      updated: "Last updated: December 2026",
    },
  },

  zh: {
    lang: "zh-CN",
    title: "杨竣淇 · 个人主页",
    blogPageTitle: "博客与笔记 · 杨竣淇",
    brand: "杨竣淇 · Junqi Yang",
    skipToContent: "跳至正文",
    langToggleLabel: "EN",
    langToggleAria: "Switch language to English",
    cvHref: "assets/cv/Junqi_Yang_CV_zh.pdf",
    cvLabel: "简历 PDF",
    cvAriaLabel: "个人简历（中文 PDF）",
    nav: [
      { id: "about", label: "简介" },
      { id: "publications", label: "论文" },
      { id: "projects", label: "项目" },
      { id: "education", label: "教育" },
      { id: "skills", label: "能力" },
      { id: "writing", label: "博客", page: "blog" },
      { id: "contact", label: "联系" },
    ],
    hero: {
      eyebrow: "本科生研究者 · 计算机科学与物理学",
      name: "杨竣淇",
      portrait: "assets/avatar.jpg",
      portraitAlt: "杨竣淇头像",
      affiliation: "华中科技大学（HUST）",
      advisorLine: [
        "目前与",
        { link: "陈东平", href: "https://dongping-chen.github.io/" },
        "保持密切合作；曾赴加州大学伯克利分校暑期访学，并曾在 ",
        { link: "ONE Lab", href: "https://oneslab.github.io/" },
        " 参与科研（导师：",
        { link: "万瑶教授", href: "http://wanyao.me/" },
        "）。",
      ],
      statusLine: [
        "正在积极寻找大模型与具身智能方向的",
        { strong: "研究型及算法实习" },
        "机会，欢迎联系交流。",
      ],
      visionLabel: "研究愿景",
      visionAnchor: "从基础模型迈向物理世界智能。",
      visionSegments: [
        "在生成式 AI、多模态学习与具身智能的交汇处，我相信基础模型的演进正在开启一片新的前沿：",
        {
          hi: "构建能够在物理世界中可靠地感知、推理、想象并行动的智能体。",
        },
        "我的研究致力于推进更通用、更具适应性的智能系统，",
        {
          hi: "为人类创造真正有意义的影响。",
        },
      ],
      pillarsHeading: "研究方向",
      pillars: [
        {
          index: "01",
          title: "具身智能与物理控制",
          description:
            "打通高层推理与高频物理执行，推进灵巧操作与人形控制。",
          image: "assets/visuals/pillar-embodied.jpg",
          imageAlt: "具身智能与物理平衡主题的极简抽象视觉插画",
        },
        {
          index: "02",
          title: "视觉生成与世界建模",
          description:
            "探索并度量生成模型如何刻画物理结构、动力学规律与视觉推理。",
          image: "assets/visuals/pillar-multimodal.jpg",
          imageAlt: "多模态合成与光学感知主题的极简抽象视觉插画",
        },
        {
          index: "03",
          title: "智能体系统与 AI 基础设施",
          description:
            "构建可验证的 Coding Agent 运行时与多模态推理基础设施，反向加速科研迭代。",
          image: "assets/visuals/pillar-trustworthy.jpg",
          imageAlt: "校准分析与智能体收敛主题的极简抽象视觉插画",
        },
      ],
    },
    publications: {
      kicker: "01 / 研究成果",
      heading: "论文与研究稿",
      aside: "* 共同一作 · † 通讯作者",
      preprintsHeading: "预印本",
      featured: [
        {
          visualKey: "case",
          venue: "在研课题",
          badge: { text: "拟投 ICML 2027", kind: "status" },
          title:
            "CaSE: Code as Shared Experience — 从指导机器人到改善机器人自主行动",
          authors: [{ self: "Junqi Yang" }, "（主研）"],
          summary: [
            "研究在底层动作策略保持冻结的前提下，通用推理模型如何从“在线指导机器人”走向“改善机器人自己做决定的方式”。将端侧代码保持为短小可审计的 ",
            { strong: "Runtime Reference" },
            "，用同起点配对反例修订边界并随上下层变强让代码库变薄、回归测试集变厚；在隐藏接触场景下，通过主动试探与外部",
            { strong: "物理写作护栏" },
            "把在线救场沉淀为常驻经验。",
          ],
          links: [
            {
              label: "交互研究随笔",
              href: "blog/code-as-runtime-reference/",
              internal: true,
              accent: true,
            },
          ],
        },
        {
          visualKey: "sys05",
          venue: "arXiv 预印本",
          badge: { text: "拟投 RSS 2027", kind: "status" },
          title:
            "Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation",
          authors: [{ self: "Junqi Yang" }, ", Dongping Chen†"],
          summary: [
            "提出 319k 模型外部执行器，在 16-DoF LEAP Hand 仿真中以 Asymmetric PPO 结合 20 Hz 本体/力矩反馈弥合远程延迟；250 ms 下成功率提升 ",
            { strong: "+17.6 pp" },
            " 且请求减少 ",
            { strong: "45%" },
            "，领先 ",
            { strong: "15/16" },
            " 条真实模型/API 轨迹，冻结后 1 s 成功率随上游增强由 2.6% 升至 36.3%。",
          ],
          links: [
            {
              label: "arXiv",
              href: "https://arxiv.org/abs/2612.19876",
              accent: true,
            },
            {
              label: "项目主页",
              href: "sys0.5/",
              internal: true,
            },
            {
              label: "论文 PDF",
              href: "assets/papers/Sys0.5.pdf",
            },
            {
              label: "交互研究随笔",
              href: "blog/sys05-execution-gap/",
              internal: true,
            },
          ],
        },
        {
          visualKey: "abstention",
          venue: "EMNLP 2026 · 主会",
          badge: { text: "Oral", kind: "oral" },
          title:
            "LLM Abstention Can Be a Prompt Artifact, in Addition to Genuine Uncertainty",
          authors: [
            "Zipeng Ling*, Shuliang Liu*, Yuehao Tang*, ",
            { self: "Junqi Yang*" },
            ", et al.",
          ],
          summary: [
            "用 Logit Lens 逐层比较 OLMo 3 的预训练、SFT 与 RL 版本，分析“未知”选项如何诱发模型拒答并与真实不确定性区分。",
          ],
          links: [
            {
              label: "论文",
              href: "https://aclanthology.org/2026.emnlp-main.549/",
            },
            {
              label: "代码",
              href: "https://github.com/v-zipengling/Abstention-Inflation",
            },
            {
              label: "arXiv",
              href: "https://arxiv.org/pdf/2507.16199v6",
            },
          ],
        },
        {
          visualKey: "vgibench",
          venue: "CVPR 2026 Findings",
          badge: null,
          title:
            "On Path to Visual Intelligence: Measuring Visual Generative Intelligence with VGI-bench",
          authors: [
            "Dongping Chen*, ",
            { self: "Junqi Yang*" },
            ", Ruoxi Chen*, et al.",
          ],
          summary: [
            "构建视频生成视觉推理评测集，将任务拆解为细粒度评分项，用多模态模型逐项打分并验证与人工评分的一致性。",
          ],
          links: [
            {
              label: "论文 PDF",
              href: "assets/papers/VGI-Bench.pdf",
              accent: true,
            },
          ],
        },
      ],
      preprints: [
        {
          venue: "预印本",
          title:
            "Quantifying LLM Biases Across Instruction Boundary in Mixed Question Forms",
          authors: [
            "Zipeng Ling, Shuliang Liu, Yuehao Tang, …, ",
            { self: "Junqi Yang" },
            ", et al.",
          ],
          summary: [
            "按比例混合单解、多解与无解题构建 BiasDetector 评测集，量化不同指令边界对大模型标注结果的影响。",
          ],
          links: [
            {
              label: "arXiv",
              href: "https://arxiv.org/abs/2509.20278",
            },
          ],
        },
      ],
    },
    projects: {
      kicker: "02 / 工程与开源",
      heading: "核心项目与开源贡献",
      aside: "多模态开源推理、Coding Agent 运行时与具身系统",
      moreHeading: "更多项目",
      items: [
        {
          title: "vLLM-Omni",
          subtitle: "开源多模态推理框架 Contributor",
          date: "2026.11",
          description: [
            "深入剖析 vLLM 官方多模态推理引擎源码架构，跟踪扩散模型推理执行链路并精准定位核心缺陷；独立完成代码修复、回归验证与规范化 PR 提交，经社区 Code Review 后合入 ",
            { strong: "main" },
            " 主分支。",
          ],
          tags: ["vLLM", "扩散推理", "开源贡献"],
          href: "https://github.com/vllm-project/vllm-omni",
          linkLabel: "GitHub",
        },
        {
          title: "AutoPipeline",
          subtitle: "Coding Agent 驱动的 PyTorch/GPU 代码优化框架",
          date: "2026",
          description: [
            "将 Codex 接入任务无关的树搜索运行时，在隔离分支中自动探索与迭代优化候选实现，支持调用预算控制与断点恢复；对照固定 PyTorch 参考实现自动验证数值精度并测量前向耗时，导出前复验最优代码。",
          ],
          tags: ["Coding Agent", "树搜索", "PyTorch"],
          href: "https://github.com/LyrineYang/Autopipeline",
          linkLabel: "GitHub",
        },
        {
          title: "EgoWorld",
          subtitle: "第一视角具身视频标注流水线",
          date: "2026",
          description: [
            "整合手部与物体位姿估计及机器人关节重定向，按阶段缓存复用中间结果；在相同模型与输出条件下对比 Data-Juicer（每组 12 段视频），",
            { strong: "5 组测试中有 4 组耗时更短" },
            "。",
          ],
          tags: ["第一视角视频", "姿态重定向", "数据流水线"],
          href: "https://github.com/LyrineYang/egoworld",
          linkLabel: "GitHub",
        },
        {
          title: "HumanMimic",
          subtitle: "从人类视频到人形机器人动作模仿",
          date: "2026",
          description: [
            "打通从人类视频到人形机器人仿真控制的端到端流程：集成视频动作估计、目标姿态重定向与冻结参数控制器，在仿真环境中复现多类人类动作，并与源视频逐帧同步回放对比。",
          ],
          tags: ["人形机器人", "MuJoCo", "动作模仿"],
          href: "https://github.com/LyrineYang/humanmimic",
          linkLabel: "GitHub",
        },
      ],
      more: [
        {
          title: "UnionMimic",
          subtitle: "接入 SuperMimic 策略训练流程，探索 WM-Craftnet 视触觉表征在灵巧操作策略学习中的应用。",
          date: "2026",
          links: [
            { label: "GitHub", href: "https://github.com/LyrineYang/unionmimic", external: true },
          ],
        },
        {
          title: "aitube",
          subtitle: "按先修关系编排的计算机与 AI 自学平台，支持检索、进度追踪与学习笔记。",
          date: "2026",
          links: [
            { label: "打开站点", href: "aitube/", external: false, accent: true },
            { label: "查看介绍", href: "blog/#post/aitube", external: false },
          ],
        },
        {
          title: "GitLet",
          subtitle: "基于内容哈希与提交图实现的 Java 版本控制系统，支持分支、合并、检出与远程操作。",
          date: "2025",
          links: [
            { label: "GitHub", href: "https://github.com/LyrineYang/gitLet", external: true },
          ],
        },
      ],
    },
    education: {
      kicker: "03 / 教育背景",
      heading: "教育经历",
      items: [
        {
          logo: "assets/logos/hust.svg",
          logoAlt: "华中科技大学校徽",
          logoClass: "edu-logo--wide",
          org: "华中科技大学",
          period: "2024.09 – 2028.06（预计）",
          location: "中国武汉",
          degree: "计算机科学与物理学 · 本科在读",
          details: null,
        },
        {
          logo: "assets/logos/berkeley.svg",
          logoAlt: "加州大学伯克利分校校徽",
          logoClass: "edu-logo--seal",
          org: "加州大学伯克利分校",
          period: "2025.06 – 2025.08",
          location: "美国伯克利",
          degree: "暑期访学",
          details: null,
        },
        {
          logo: "assets/logos/sms.png",
          logoAlt: "深圳中学校徽",
          logoClass: "edu-logo--diamond",
          org: "深圳中学",
          period: "2021.09 – 2024.06",
          location: "中国深圳",
          degree: "高中",
          details: null,
        },
      ],
    },
    skills: {
      kicker: "04 / 知识体系",
      heading: "核心能力与课程背景",
      aside: "代表性体系课程与工程基础",
      groups: [
        {
          index: "01",
          title: "Agent 工程",
          description:
            "Coding Agent 系统与 Harness 工程：多 Agent 任务编排、上下文管理、Tool/MCP/Skill 自动化工作流与可验证闭环评测。",
          courses: [
            { label: "Berkeley CS294/194-196", href: "https://rdi.berkeley.edu/llm-agents/f24" },
          ],
        },
        {
          index: "02",
          title: "大模型与生成",
          description:
            "熟悉 Transformer、预训练/中期训练、数据配比与 Scaling Laws，掌握视觉表征、Diffusion 与 Flow Matching 生成建模。",
          courses: [
            { label: "Stanford CS336", href: "https://cs336.stanford.edu/" },
            { label: "CS224N", href: "https://cs224n.stanford.edu/" },
            { label: "CS231n", href: "https://cs231n.stanford.edu/" },
            { label: "CS236", href: "https://deepgenerativemodels.github.io/" },
            { label: "MIT 6.S184", href: "https://diffusion.csail.mit.edu/" },
          ],
        },
        {
          index: "03",
          title: "强化学习与后训练",
          description:
            "掌握策略梯度、Actor–Critic 与机器学习基础，熟悉 LLM 后训练 SFT、PPO 与 GRPO 范式。",
          courses: [
            { label: "Berkeley CS285", href: "https://www2.eecs.berkeley.edu/Courses/CS285/" },
            { label: "Berkeley CS189", href: "https://www2.eecs.berkeley.edu/Courses/CS189/" },
          ],
        },
        {
          index: "04",
          title: "系统与工程基础",
          description:
            "具备操作系统与数据库底层基础，熟悉分布式训练与可复现实验工程栈（Python、C/C++、PyTorch、Ray、Linux 与 Docker）。",
          courses: [
            { label: "MIT 6.S081", href: null },
            { label: "Berkeley CS162", href: null },
            { label: "CMU 15-445", href: null },
          ],
        },
      ],
    },
    writing: {
      kicker: "05 / 写作与站点",
      heading: "博客与交互式笔记",
      viewAll: "查看全部博客",
    },
    contact: {
      kicker: "06 / 联系交流",
      heading: "欢迎科研交流与合作探讨。",
      body:
        "目前正在积极寻找大模型与具身智能方向的研究型及算法实习机会；也随时欢迎就生成式 AI、多模态学习与具身智能展开交流。",
      email: "lyrineyang@gmail.com",
      copyLabel: "复制邮箱",
      copiedLabel: "已复制",
      cvEnLabel: "英文简历 (PDF)",
      cvZhLabel: "中文简历 (PDF)",
    },
    footer: {
      copyright: "© 2026 杨竣淇（Junqi Yang）",
      updated: "最后更新：2026 年 12 月",
    },
  },
};
