/**
 * Single source of truth for Junqi Yang's personal homepage.
 * Synced with the December 2026 one-page EN/ZH CV.
 */

export const PROFILE = {
  en: {
    lang: "en",
    title: "Junqi Yang — CS & Physics Researcher",
    blogPageTitle: "Blog & Notes — Junqi Yang",
    brand: "Junqi Yang",
    skipToContent: "Skip to content",
    langToggleLabel: "中文",
    langToggleAria: "Switch language to Chinese",
    cvHref: "assets/cv/Junqi_Yang_CV_en.pdf",
    cvLabel: "CV",
    cvAriaLabel: "Curriculum Vitae (PDF)",
    nav: [
      { id: "home", label: "Home" },
      { id: "publications", label: "Publications" },
      { id: "projects", label: "Projects" },
      { id: "blog", label: "Blog", page: "blog" },
      { id: "research", label: "Research" },
      { id: "education", label: "Education" },
      { id: "skills", label: "Skills" },
    ],
    hero: {
      name: "Junqi Yang",
      portrait: "assets/avatar.jpg",
      portraitAlt: "Portrait of Junqi Yang",
      role: "Undergraduate Researcher · CS & Physics",
      affiliation: "Huazhong University of Science and Technology",
      contacts: [
        {
          icon: "mail",
          label: "yangjq@hust.edu.cn",
          href: "mailto:yangjq@hust.edu.cn",
          external: false,
        },
        {
          icon: "github",
          label: "LyrineYang",
          href: "https://github.com/LyrineYang",
          external: true,
        },
        {
          icon: "linkedin",
          label: "lyrineyang",
          href: "https://www.linkedin.com/in/lyrineyang",
          external: true,
        },
        {
          icon: "fileText",
          label: "Curriculum Vitae (PDF)",
          href: "assets/cv/Junqi_Yang_CV_en.pdf",
          external: true,
        },
      ],
      interestsHeading: "Research Interests",
      interestsLead: "I study ",
      interestsHighlight: "Physical AI, Multimodal Generation, and Agentic Systems",
      interestsTail: ".",
      bio: [
        [
          "I am an undergraduate student in Computer Science and Physics at ",
          { strong: "Huazhong University of Science and Technology (HUST)" },
          " (expected Jun. 2028) and a former summer visiting student at ",
          { strong: "UC Berkeley" },
          " (GPA 4.00/4.00). I am an undergraduate research assistant at ",
          { link: "ONE Lab", href: "https://oneslab.github.io/" },
          ", advised by Prof. ",
          { link: "Yao Wan", href: "http://wanyao.me/" },
          ", and collaborate closely with ",
          { link: "Dongping Chen", href: "https://dongping-chen.github.io/" },
          ".",
        ],
        [
          "My research sits at the intersection of ",
          { strong: "Physical AI" },
          ", ",
          { strong: "multimodal generative intelligence" },
          ", and ",
          { strong: "reliable foundation model evaluation" },
          ". Recent work spans decoupling asynchronous action generation from high-rate sensorimotor execution for dexterous manipulation (Sys0.5), rubric-based visual reasoning benchmarks for video generation (CVPR 2026 Findings), and mechanistic logit-lens analysis of LLM abstention (EMNLP 2026 Oral).",
        ],
        [
          "On the engineering side, I build verifiable research systems and inference tooling — contributing diffusion serving fixes to ",
          { link: "vLLM-Omni", href: "https://github.com/vllm-project/vllm-omni" },
          ", designing coding-agent tree-search runtimes for PyTorch/GPU optimization (",
          { link: "AutoPipeline", href: "https://github.com/LyrineYang/Autopipeline" },
          "), and building egocentric embodied data and humanoid imitation pipelines (",
          { link: "EgoWorld", href: "https://github.com/LyrineYang/egoworld" },
          ", ",
          { link: "HumanMimic", href: "https://github.com/LyrineYang/humanmimic" },
          "). I also share notes and interactive tools in my ",
          { link: "Blog", href: "blog/" },
          ".",
        ],
      ],
    },
    publications: {
      heading: "Publications & Manuscripts",
      aside: "* Equal contribution · † Corresponding author",
      groups: [
        {
          label: "Conference Proceedings",
          items: [
            {
              featured: true,
              venue: "EMNLP 2026, Main Conference",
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
                  icon: "fileText",
                },
                {
                  label: "Code",
                  href: "https://github.com/v-zipengling/Abstention-Inflation",
                  icon: "code",
                },
                {
                  label: "arXiv",
                  href: "https://arxiv.org/pdf/2507.16199v6",
                  icon: "externalLink",
                },
              ],
            },
            {
              featured: true,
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
              links: [],
            },
          ],
        },
        {
          label: "Manuscripts & Preprints",
          items: [
            {
              featured: true,
              venue: "Manuscript",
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
              links: [],
            },
            {
              featured: false,
              venue: "Preprint",
              badge: null,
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
                  icon: "externalLink",
                },
              ],
            },
          ],
        },
      ],
    },
    projects: {
      heading: "Selected Projects",
      aside: "Open-source contributions & research systems",
      items: [
        {
          title: "vLLM-Omni",
          subtitle: "Open-Source Multimodal Inference Framework Contributor",
          date: "Nov 2026",
          description: [
            "Navigated the official vLLM multimodal serving codebase to trace diffusion inference execution paths and isolate a core bug; implemented the fix with reproducible verification and landed a PR into main after community code review.",
          ],
          tags: ["vLLM", "Diffusion Serving", "Python", "Open Source"],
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
          tags: ["Coding Agents", "Tree Search", "PyTorch", "GPU Perf"],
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
          tags: ["Egocentric Video", "Pose & Retargeting", "Data Pipeline"],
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
          tags: ["Humanoid Control", "MuJoCo", "Motion Retargeting"],
          href: "https://github.com/LyrineYang/humanmimic",
          linkLabel: "GitHub",
        },
      ],
    },
    writing: {
      heading: "Blog & Interactive Notes",
      viewAll: "View all posts",
    },
    research: {
      heading: "Research Experience",
      items: [
        {
          org: "ONE Lab, Huazhong University of Science and Technology",
          period: "Apr 2025 – Present",
          location: "Wuhan, China",
          role: [
            "Undergraduate Research Assistant · Advisor: ",
            { link: "Prof. Yao Wan", href: "http://wanyao.me/" },
          ],
          body: [
            "Researched LLM abstention and epistemic uncertainty. Built ",
            { link: "WakenLLM", href: "https://github.com/LyrineYang/WakenLLM-toolkit" },
            ", the early experimental codebase for our ",
            { strong: "EMNLP 2026 Oral" },
            " paper, automating prompt construction, batch inference, and abstention metric aggregation.",
          ],
        },
      ],
    },
    education: {
      heading: "Education",
      items: [
        {
          org: "Huazhong University of Science and Technology (HUST)",
          period: "Sep 2024 – Jun 2028 (expected)",
          location: "Wuhan, China",
          degree: "B.S. Candidate in Computer Science and Physics",
          details: null,
        },
        {
          org: "University of California, Berkeley",
          period: "Jun 2025 – Aug 2025",
          location: "Berkeley, CA",
          degree: "Summer Visiting Student · GPA 4.00 / 4.00",
          details:
            "Coursework: CS 188 Introduction to Artificial Intelligence (A), CS 61BL Data Structures & Programming Methodology (A).",
        },
      ],
    },
    skills: {
      heading: "Core Capabilities & Coursework",
      aside: "Selected self-study & university curriculum",
      groups: [
        {
          icon: "cpu",
          title: "Agentic Engineering",
          description:
            "Coding Agent systems and harness engineering: multi-agent orchestration, context management, Tool/MCP/Skill workflow automation, and closed-loop verifiable evaluation (see AutoPipeline).",
          courseLabel: "Coursework",
          courses: [
            { label: "Berkeley CS294/194-196", href: "https://rdi.berkeley.edu/llm-agents/f24" },
          ],
          tags: [],
        },
        {
          icon: "sparkles",
          title: "LLM & Generative AI",
          description:
            "Transformers, pre/mid-training, data mixtures, scaling laws, visual representations, and Diffusion / Flow Matching generative modeling.",
          courseLabel: "Coursework",
          courses: [
            { label: "Stanford CS336", href: "https://cs336.stanford.edu/" },
            { label: "CS224N", href: "https://cs224n.stanford.edu/" },
            { label: "CS231n", href: "https://cs231n.stanford.edu/" },
            { label: "CS236", href: "https://deepgenerativemodels.github.io/" },
            { label: "MIT 6.S184", href: "https://diffusion.csail.mit.edu/" },
          ],
          tags: [],
        },
        {
          icon: "layers",
          title: "RL & Post-Training",
          description:
            "Policy gradients, actor–critic methods, supervised learning foundations, and LLM post-training paradigms including SFT, PPO, and GRPO.",
          courseLabel: "Coursework",
          courses: [
            { label: "Berkeley CS285", href: "https://www2.eecs.berkeley.edu/Courses/CS285/" },
            { label: "Berkeley CS189", href: "https://www2.eecs.berkeley.edu/Courses/CS189/" },
          ],
          tags: [],
        },
        {
          icon: "wrench",
          title: "Systems & Engineering Stack",
          description:
            "Operating systems and database internals alongside end-to-end ML training, distributed compute, and reproducible testing infrastructure.",
          courseLabel: "Systems & Tools",
          courses: [
            { label: "MIT 6.S081", href: null },
            { label: "Berkeley CS162", href: null },
            { label: "CMU 15-445", href: null },
          ],
          tags: [
            "Python",
            "C/C++",
            "PyTorch",
            "Hugging Face",
            "Ray",
            "Linux",
            "Slurm",
            "Docker",
            "Git",
            "pytest",
          ],
        },
      ],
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
      { id: "home", label: "首页" },
      { id: "publications", label: "论文" },
      { id: "projects", label: "项目" },
      { id: "blog", label: "博客", page: "blog" },
      { id: "research", label: "科研" },
      { id: "education", label: "教育" },
      { id: "skills", label: "能力" },
    ],
    hero: {
      name: "杨竣淇",
      portrait: "assets/avatar.jpg",
      portraitAlt: "杨竣淇头像",
      role: "本科研究助理 · 计算机科学与物理学",
      affiliation: "华中科技大学（HUST）",
      contacts: [
        {
          icon: "mail",
          label: "yangjq@hust.edu.cn",
          href: "mailto:yangjq@hust.edu.cn",
          external: false,
        },
        {
          icon: "github",
          label: "LyrineYang",
          href: "https://github.com/LyrineYang",
          external: true,
        },
        {
          icon: "linkedin",
          label: "lyrineyang",
          href: "https://www.linkedin.com/in/lyrineyang",
          external: true,
        },
        {
          icon: "fileText",
          label: "个人简历（中文 PDF）",
          href: "assets/cv/Junqi_Yang_CV_zh.pdf",
          external: true,
        },
      ],
      interestsHeading: "研究方向",
      interestsLead: "关注 ",
      interestsHighlight: "Physical AI、多模态生成与 Agent 工程",
      interestsTail: "。",
      bio: [
        [
          "我是",
          { strong: "华中科技大学" },
          "计算机科学与物理学本科生（预计 2028 年 6 月毕业），曾赴",
          { strong: "加州大学伯克利分校" },
          "暑期访学（GPA 4.00/4.00）。目前在华中科技大学 ",
          { link: "ONE Lab", href: "https://oneslab.github.io/" },
          " 担任本科研究助理，导师为",
          { link: "万瑶教授", href: "http://wanyao.me/" },
          "，并与",
          { link: "陈东平", href: "https://dongping-chen.github.io/" },
          "保持密切科研合作。",
        ],
        [
          "我的研究聚焦于 ",
          { strong: "Physical AI" },
          "、",
          { strong: "多模态视觉生成评测" },
          " 以及 ",
          { strong: "大语言模型不确定性与拒答机制" },
          "：包括面向灵巧操作异步延迟问题的模型外部感知运动执行器（Sys0.5）、视频生成视觉推理细粒度评测基准（CVPR 2026 Findings），以及用 Logit Lens 逐层分析提示诱发拒答的工作（EMNLP 2026 主会 Oral）。",
        ],
        [
          "工程实践上，我热衷于构建可验证的科研系统与推理工具链——曾向 ",
          { link: "vLLM-Omni", href: "https://github.com/vllm-project/vllm-omni" },
          " 贡献扩散模型推理缺陷修复并合入主分支，开发了 Coding Agent 驱动的 PyTorch/GPU 树搜索优化框架 ",
          { link: "AutoPipeline", href: "https://github.com/LyrineYang/Autopipeline" },
          "，并搭建了第一视角具身标注与人形机器人模仿流水线（",
          { link: "EgoWorld", href: "https://github.com/LyrineYang/egoworld" },
          "、",
          { link: "HumanMimic", href: "https://github.com/LyrineYang/humanmimic" },
          "）。我也把学习站点与技术随笔整理在 ",
          { link: "博客", href: "blog/" },
          " 中。",
        ],
      ],
    },
    publications: {
      heading: "论文与研究稿",
      aside: "* 共同一作 · † 通讯作者",
      groups: [
        {
          label: "会议论文",
          items: [
            {
              featured: true,
              venue: "EMNLP 2026 主会",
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
                  icon: "fileText",
                },
                {
                  label: "代码",
                  href: "https://github.com/v-zipengling/Abstention-Inflation",
                  icon: "code",
                },
                {
                  label: "arXiv",
                  href: "https://arxiv.org/pdf/2507.16199v6",
                  icon: "externalLink",
                },
              ],
            },
            {
              featured: true,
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
              links: [],
            },
          ],
        },
        {
          label: "研究稿与预印本",
          items: [
            {
              featured: true,
              venue: "研究稿",
              badge: { text: "拟投 RSS 2027", kind: "status" },
              title:
                "Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation",
              authors: [{ self: "Junqi Yang" }, ", Dongping Chen†"],
              summary: [
                "提出 319k 模型外部执行器，在 16-DoF LEAP Hand 仿真中以 Asymmetric PPO 结合 20 Hz 本体/力矩反馈弥合远程延迟；250 ms 下成功率提升 ",
                { strong: "17.6 pp" },
                " 且请求减少 ",
                { strong: "45%" },
                "，领先 ",
                { strong: "15/16" },
                " 条真实模型/API 轨迹，冻结后 1 s 成功率随上游增强由 2.6% 升至 36.3%。",
              ],
              links: [],
            },
            {
              featured: false,
              venue: "预印本",
              badge: null,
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
                  icon: "externalLink",
                },
              ],
            },
          ],
        },
      ],
    },
    projects: {
      heading: "核心项目",
      aside: "开源贡献与科研工程系统",
      items: [
        {
          title: "vLLM-Omni",
          subtitle: "开源多模态推理框架 Contributor",
          date: "2026.11",
          description: [
            "深入剖析 vLLM 官方多模态推理引擎源码架构，跟踪扩散模型推理执行链路并精准定位核心缺陷；独立完成代码修复、回归验证与规范化 PR 提交，经社区 Code Review 迭代后合入主分支。",
          ],
          tags: ["vLLM", "扩散推理", "Python", "开源贡献"],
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
          tags: ["Coding Agent", "树搜索", "PyTorch", "GPU 优化"],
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
    },
    writing: {
      heading: "博客与交互式笔记",
      viewAll: "查看全部博客",
    },
    research: {
      heading: "科研经历",
      items: [
        {
          org: "One Lab，华中科技大学",
          period: "2025.04 – 至今",
          location: "中国武汉",
          role: [
            "本科研究助理 · 导师：",
            { link: "万瑶", href: "http://wanyao.me/" },
          ],
          body: [
            "参与大模型拒答与不确定性研究，为上述 ",
            { strong: "EMNLP 2026 Oral" },
            " 论文开发早期实验代码 ",
            { link: "WakenLLM", href: "https://github.com/LyrineYang/WakenLLM-toolkit" },
            "，实现提示构造、批量推理与拒答指标自动化统计。",
          ],
        },
      ],
    },
    education: {
      heading: "教育经历",
      items: [
        {
          org: "华中科技大学",
          period: "2024.09 – 2028.06（预计）",
          location: "中国武汉",
          degree: "计算机科学与物理学，本科",
          details: null,
        },
        {
          org: "加州大学伯克利分校",
          period: "2025.06 – 2025.08",
          location: "美国伯克利",
          degree: "暑期访学 · GPA 4.00 / 4.00",
          details: "修读课程：CS 188 人工智能（A）、CS 61BL 数据结构与编程（A）。",
        },
      ],
    },
    skills: {
      heading: "核心能力与课程背景",
      aside: "代表性体系课程与技术栈",
      groups: [
        {
          icon: "cpu",
          title: "Agent 工程",
          description:
            "Coding Agent 系统与 Harness 工程：多 Agent 任务编排、上下文管理、Tool/MCP/Skill 自动化工作流与可验证闭环评测（见 AutoPipeline）。",
          courseLabel: "相关课程",
          courses: [
            { label: "Berkeley CS294/194-196", href: "https://rdi.berkeley.edu/llm-agents/f24" },
          ],
          tags: [],
        },
        {
          icon: "sparkles",
          title: "大模型与生成",
          description:
            "熟悉 Transformer、预训练/中期训练、数据配比与 Scaling Laws，掌握视觉表征、Diffusion 与 Flow Matching 生成建模。",
          courseLabel: "相关课程",
          courses: [
            { label: "Stanford CS336", href: "https://cs336.stanford.edu/" },
            { label: "CS224N", href: "https://cs224n.stanford.edu/" },
            { label: "CS231n", href: "https://cs231n.stanford.edu/" },
            { label: "CS236", href: "https://deepgenerativemodels.github.io/" },
            { label: "MIT 6.S184", href: "https://diffusion.csail.mit.edu/" },
          ],
          tags: [],
        },
        {
          icon: "layers",
          title: "强化学习与后训练",
          description:
            "掌握策略梯度、Actor–Critic 与机器学习基础，熟悉 LLM 后训练 SFT、PPO 与 GRPO 范式。",
          courseLabel: "相关课程",
          courses: [
            { label: "Berkeley CS285", href: "https://www2.eecs.berkeley.edu/Courses/CS285/" },
            { label: "Berkeley CS189", href: "https://www2.eecs.berkeley.edu/Courses/CS189/" },
          ],
          tags: [],
        },
        {
          icon: "wrench",
          title: "系统与工程栈",
          description:
            "具备操作系统与数据库系统底层基础，熟练使用分布式训练、评测与工程协作工具链。",
          courseLabel: "课程与技术栈",
          courses: [
            { label: "MIT 6.S081", href: null },
            { label: "Berkeley CS162", href: null },
            { label: "CMU 15-445", href: null },
          ],
          tags: [
            "Python",
            "C/C++",
            "PyTorch",
            "Hugging Face",
            "Ray",
            "Linux",
            "Slurm",
            "Docker",
            "Git",
            "pytest",
          ],
        },
      ],
    },
    footer: {
      copyright: "© 2026 杨竣淇（Junqi Yang）",
      updated: "最后更新：2026 年 12 月",
    },
  },
};
