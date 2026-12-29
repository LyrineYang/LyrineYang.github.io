/**
 * Blog & Interactive Notes Registry.
 *
 * Adding a new blog post:
 * 1. Drop a Markdown file into `blog/posts/<slug>.md` (or `.en.md` / `.zh.md`).
 * 2. Append an entry below with `kind: "article"` (or `"app"` / `"external"`).
 */

export const BLOG_UI = {
  en: {
    heading: "Blog & Notes",
    intro:
      "Research notes, engineering write-ups, and interactive learning tools built alongside my studies and research.",
    allCategory: "All",
    searchPlaceholder: "Search titles, summaries, or tags…",
    emptySearch: "No posts match the current filter.",
    backToBlog: "Back to Blog",
    readMore: "Read note",
    readInteractive: "Read interactive essay",
    readAndPreview: "Note & Live Preview",
    openApp: "Open Site",
    openFullscreen: "Open Fullscreen",
    hidePreview: "Hide Live Preview",
    showPreview: "Show Live Preview",
    livePreviewLabel: "Interactive Preview",
    loading: "Loading post…",
    loadError: "Could not load this post. Please try opening via a local or hosted HTTP server.",
    notFound: "Post not found.",
    pinnedLabel: "Featured",
    appBanner: "This entry includes a full interactive web app hosted directly inside this site.",
  },
  zh: {
    heading: "博客与笔记",
    intro: "记录科研思考、工程实践与交互式学习工具，新文章可直接以 Markdown 形式持续扩充。",
    allCategory: "全部",
    searchPlaceholder: "搜索标题、摘要或标签…",
    emptySearch: "没有符合当前筛选条件的文章。",
    backToBlog: "返回博客列表",
    readMore: "阅读全文",
    readInteractive: "阅读交互全文",
    readAndPreview: "介绍与在线预览",
    openApp: "打开站点",
    openFullscreen: "全屏打开",
    hidePreview: "收起在线预览",
    showPreview: "展开在线预览",
    livePreviewLabel: "交互式预览",
    loading: "正在加载正文…",
    loadError: "正文加载失败，请通过 HTTP 服务访问页面。",
    notFound: "未找到对应文章。",
    pinnedLabel: "置顶",
    appBanner: "本条目内置完整的可交互网页应用，可直接在线预览或全屏打开。",
  },
};

export const BLOG_POSTS = [
  {
    slug: "code-as-runtime-reference",
    kind: "essay",
    featured: true,
    pinned: false,
    date: "2026-12-29",
    categoryKey: "research",
    category: {
      en: "Research Essay",
      zh: "研究随笔",
    },
    title: {
      en: "Code as Runtime Reference: From Guiding Robots to Improving How They Act",
      zh: "Code as Runtime Reference：从指导机器人到改善机器人自己做决定的方式",
    },
    summary: {
      en: "As coding agents step into the physical world and compile compact control reflexes, how should a robot with a frozen action policy keep inheriting advances from stronger foundation models? This interactive note lays out the problem and ideas behind CaSE: Bottom-Up capability gaps, executable code as a runtime reference that defers decisions to future physical evidence, why the value of experience changes as intelligence improves, and why living regression tests outlive any single intervention.",
      zh: "当 Coding Agent 走进物理世界、代码也能把推理蒸馏成局部条件反射时，一台底层动作策略冻结的机器人该如何持续承接更强基础模型的进步？这篇交互随笔梳理了 CaSE 背后的核心问题与思考：自下而上的三类能力缺口、将代码作为延迟决策的 Runtime Reference、为什么经验的价值会随系统智能而变，以及为什么活的回归测试比某一代干预代码活得更久。",
    },
    readingTime: {
      en: "8 min · Interactive EN/ZH",
      zh: "约 8 分钟 · 交互双语",
    },
    tags: {
      en: ["CaSE", "Runtime Reference", "Robot-Use Agents", "Coding Agents", "Interactive Essay"],
      zh: ["CaSE", "Runtime Reference", "Robot-Use Agent", "代码经验", "交互随笔"],
    },
    essayUrl: "code-as-runtime-reference/",
    essayUrlFromRoot: "blog/code-as-runtime-reference/",
  },
  {
    slug: "sys05-execution-gap",
    kind: "essay",
    featured: true,
    pinned: false,
    date: "2026-12-09",
    categoryKey: "research",
    category: {
      en: "Research Essay",
      zh: "研究随笔",
    },
    title: {
      en: "Sys0.5: The Physical Execution Gap Below System 1 and the Limits of Action Chunks",
      zh: "Sys0.5：System 1 之下的物理执行缺口与动作块接口观察",
    },
    summary: {
      en: "As Agentic Robotics and System 2–System 1 fusion advance, high-rate physical contact execution remains an open gap. Using a controlled 319k proprioceptive experiment (Sys0.5) with interactive charts, this note explains why local execution scales independently and examines four structural limits of pure joint action chunks.",
      zh: "在 Agentic Robotics 与 System 2–System 1 融合加速的背景下，高频接触物理的执行缺口依然存在。本文基于 319k 受控实验（Sys0.5）与交互数据图，讨论底层物理执行的独立扩展价值，以及纯关节动作块作为接口的四个结构局限。",
    },
    readingTime: {
      en: "7 min · Interactive EN/ZH",
      zh: "约 7 分钟 · 交互双语",
    },
    tags: {
      en: ["Sys0.5", "Physical Alignment", "Action Chunks", "Dexterous Manipulation", "Interactive Essay"],
      zh: ["Sys0.5", "物理对齐", "动作块接口", "灵巧操作", "交互随笔"],
    },
    essayUrl: "sys05-execution-gap/",
    essayUrlFromRoot: "blog/sys05-execution-gap/",
  },
  {
    slug: "intelligence-mapping-and-last-question",
    kind: "article",
    featured: true,
    pinned: false,
    date: "2026-12-09",
    categoryKey: "essays",
    category: {
      en: "Essays",
      zh: "随笔与思考",
    },
    title: {
      en: "Beyond the Peak of Intelligence: Mapping, the Edge of Control, and the Last Question (中文)",
      zh: "当智能越过山峰：关于 Mapping、失控的边缘，与最后一个问题",
    },
    summary: {
      en: "Frontier models now assist in formally proving the Riemann Hypothesis and expose mathematical weaknesses in classical cryptography, yet companies still hesitate to let agents run payroll and general robotics remains unsolved. Beyond staring at intelligence as a 1D score, this essay explores the intelligence-to-task mapping — and what the last question humans and AI think about together might be.",
      zh: "前沿模型已经协助证明了黎曼猜想、触碰经典密码学的底盘，现实里的公司却连发工资都不敢放心交给 AI，通用机器人也仍未解决。比起继续盯着 intelligence 还能涨多高，这篇文章把视角转向 intelligence 到 task 的 mapping，沿着它去想象机器人、AGI、自迭代改进，以及人类和 AI 共同思考的最后一个问题。",
    },
    readingTime: {
      en: "7 min read · ZH",
      zh: "约 7 分钟阅读",
    },
    tags: {
      en: ["Intelligence & Mapping", "AGI", "RSI", "Robotics", "Reflections"],
      zh: ["Intelligence 与 Mapping", "AGI", "自迭代改进", "通用机器人", "随笔"],
    },
    markdown: "posts/intelligence-mapping-and-last-question.md",
  },
  {
    slug: "ai-era-growth-and-connection",
    kind: "article",
    featured: true,
    pinned: false,
    date: "2026-12-06",
    categoryKey: "essays",
    category: {
      en: "Essays",
      zh: "随笔与思考",
    },
    title: {
      en: "In the AI Era, Invest More Energy in Growth and Connection (中文)",
      zh: "AI 时代，把更多精力分给成长和交流",
    },
    summary: {
      en: "Reflections prompted by discussions on LLMs and aesthetic agency: when agents handle execution, how do we avoid becoming passive \"approve\" buttons — and instead redirect our freed attention toward curiosity-driven learning and sincere public writing?",
      zh: "看到微调老师（@yzhao010）关于大模型时代审美与“点击 approve 机器”的讨论有感而发：当 Agent 接管越来越多执行工作，我们如何把省下来的精力重新分配给真正让自己眼睛发亮的学习，以及真诚的输出与交流。",
    },
    readingTime: {
      en: "4 min read · ZH",
      zh: "约 4 分钟阅读",
    },
    tags: {
      en: ["AI Era", "Growth", "Writing", "Agents"],
      zh: ["AI 时代", "个人成长", "公开表达", "Agent"],
    },
    markdown: "posts/ai-era-growth-and-connection.md",
  },
  {
    slug: "model-generation-chaser-perspective",
    kind: "article",
    featured: true,
    pinned: false,
    date: "2026-11-30",
    categoryKey: "essays",
    category: {
      en: "Essays",
      zh: "随笔与思考",
    },
    title: {
      en: "Re: The Model Generation — A Chaser's Perspective (中文)",
      zh: "Re: 模型一代 —— 追赶者的视角",
    },
    summary: {
      en: "A candid response to 'The Model Generation': why most students in the AI wave feel less like standing at a new solar center and more like sprinting behind an accelerating train — stepping away to rediscover physics for its own sake, and returning with both pragmatism and wonder.",
      zh: "回应《模型一代》：绝大多数身处 AI 浪潮里的学生从未觉得自己站在中心，而更像在飞驰列车后狂奔的追赶者——关于周期疲惫、退出半年重拾物理的纯粹乐趣，以及怀着功利与向往再度归来的真实心境。",
    },
    readingTime: {
      en: "6 min read · ZH",
      zh: "约 6 分钟阅读",
    },
    tags: {
      en: ["Model Generation", "AI Era", "Physics", "Reflections"],
      zh: ["模型一代", "追赶者", "物理与学习", "随笔"],
    },
    markdown: "posts/model-generation-chaser-perspective.md",
  },
  {
    slug: "aitube",
    kind: "app",
    featured: true,
    pinned: true,
    date: "2026-11-05",
    categoryKey: "interactive",
    category: {
      en: "Interactive Site",
      zh: "交互式站点",
    },
    title: {
      en: "aitube — A Structured CS & AI Self-Study Platform",
      zh: "aitube：面向自学者的计算机与人工智能学习站点",
    },
    summary: {
      en: "A prerequisite-aware self-study hub organizing open CS/AI courses, classic papers, engineering blogs, and curated lecture videos into guided learning paths — complete with chapter playback, personalized route recommendations, local progress tracking, bookmarks, notes, and JSON export.",
      zh: "面向计算机与 AI 自学者的公开课程、经典阅读与视频导读平台：按先修关系编排从 Python 入门到深度学习与世界模型的学习路线，打通章节播放、个性化路线推荐、学习进度、收藏笔记与本地备份导出。",
    },
    readingTime: {
      en: "Interactive App · 2 min note",
      zh: "交互站点 · 2 分钟导读",
    },
    tags: {
      en: ["CS Self-Study", "AI Curriculum", "Interactive Web", "Zero-Build JS"],
      zh: ["CS 自学路线", "AI 课程", "交互式前端", "零构建静态站"],
    },
    // Relative to `blog/index.html`
    appUrl: "../aitube/",
    // Relative to site root `index.html`
    appUrlFromRoot: "aitube/",
    markdown: {
      en: "posts/aitube.en.md",
      zh: "posts/aitube.zh.md",
    },
  },
];
