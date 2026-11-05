// Official sources verified 2026-11-02. Editorial guides are written for this site.
export const modernResources = [
  {
    "id": "cs336",
    "type": "course",
    "title": "CS336 · 从零训练语言模型",
    "original": "Language Modeling from Scratch",
    "author": "Stanford · Percy Liang / Tatsunori Hashimoto",
    "year": "2026",
    "topic": "大语言模型",
    "level": "进阶",
    "time": "2026 课件与录像 · 精选第 1 讲",
    "description": "从分词、训练到数据与后训练，理解语言模型的完整实现。",
    "prereq": "熟练 Python、PyTorch、深度学习，以及线性代数、微积分和概率。建议完成 Zero to Hero 后学习；完整训练作业可能需要付费 GPU。",
    "outcome": "亲手实现并训练一个小型 Transformer，理解训练链路。",
    "guide": [
      "先完成 Zero to Hero，再从 2026 第 1 讲与 Assignment 1 开始。",
      "先在 CPU 上验证实现，再决定是否运行需要 GPU 的实验。",
      "此处提供精选第 1 讲，视频仅支持在 YouTube 原站观看；完整 2026 课纲与作业见官网。"
    ],
    "task": "比较字符分词与 BPE：用同一句话观察 token 数量，并说明词表大小的影响。",
    "url": "https://cs336.stanford.edu/",
    "links": [
      [
        "2026 完整课纲",
        "https://cs336.stanford.edu/"
      ],
      [
        "2026 官方录像列表",
        "https://www.youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV"
      ],
      [
        "Assignment 1 · 基础实现",
        "https://github.com/stanford-cs336/assignment1-basics/tree/main"
      ]
    ],
    "lessons": [
      {
        "title": "2026 第 1 讲 · 概览与分词（在 YouTube 观看）",
        "url": "https://www.youtube.com/watch?v=JuoVZkPBiKk",
        "video": "JuoVZkPBiKk",
        "materials": [
          {
            "title": "2026 第 1 讲交互讲义",
            "url": "https://cs336.stanford.edu/lectures/?trace=lecture_01"
          },
          {
            "title": "Assignment 1 代码与说明",
            "url": "https://github.com/stanford-cs336/assignment1-basics/tree/main"
          }
        ],
        "embeddable": false
      }
    ],
    "related": [
      "zero",
      "transformer",
      "attention",
      "recipe"
    ],
    "stage": "advanced",
    "keywords": [
      "CS 336",
      "LLM",
      "大模型",
      "Stanford"
    ],
    "access": "课件与录像公开；Assignment 1 代码采用 MIT 许可。录像在 YouTube 原站观看。"
  },
  {
    "id": "mit-diffusion",
    "type": "course",
    "title": "MIT 6.S184 · 流匹配与扩散模型",
    "original": "Introduction to Flow Matching and Diffusion Models",
    "author": "MIT · Peter Holderrieth",
    "year": "2026",
    "topic": "生成模型",
    "level": "进阶",
    "time": "2026 课件与录像 · 精选第 1 讲",
    "description": "理解图像生成背后的流与扩散，从数学直觉走向亲手实现。",
    "prereq": "线性代数、多元微积分、基础概率，熟悉 Python 与 PyTorch。可先读 Stable Diffusion 图解，再进入数学推导。",
    "outcome": "理解采样、流匹配与去噪，并逐步搭建生成模型。",
    "guide": [
      "先读图解建立直觉，再看 2026 第 1 讲。",
      "课程讲义是主线；每学一部分配合 Lab 实现。",
      "这里收录精选视频入口；官网提供完整 2026 录像、三项 Lab 与离散扩散内容。"
    ],
    "task": "画出从噪声到样本的多步过程，分别说明训练与采样在做什么。",
    "url": "https://diffusion.csail.mit.edu/2026/index.html",
    "links": [
      [
        "2026 完整课程",
        "https://diffusion.csail.mit.edu/2026/index.html"
      ],
      [
        "2026 自包含讲义",
        "https://diffusion.csail.mit.edu/2026/docs/lecture_notes.pdf"
      ],
      [
        "2026 Lab 代码",
        "https://github.com/eje24/iap-diffusion-labs/tree/2026"
      ]
    ],
    "lessons": [
      {
        "title": "2026 第 1 讲 · Flow and Diffusion Models（精选入口）",
        "url": "https://www.youtube.com/watch?v=9eJQQVrUUoI",
        "video": "9eJQQVrUUoI",
        "materials": [
          {
            "title": "2026 第 1 讲幻灯片",
            "url": "https://diffusion.csail.mit.edu/2026/docs/20260120_Lecture_01.pdf"
          },
          {
            "title": "2026 课程讲义",
            "url": "https://diffusion.csail.mit.edu/2026/docs/lecture_notes.pdf"
          }
        ],
        "embeddable": true
      }
    ],
    "related": [
      "stable-diffusion",
      "linear",
      "zero"
    ],
    "stage": "advanced",
    "keywords": [
      "6S184",
      "6.S184",
      "diffusion",
      "扩散",
      "flow matching",
      "流匹配"
    ],
    "access": "讲义与录像公开；2026 Lab 代码采用 MIT 许可。课程网站内容采用 CC BY-NC-SA 许可。"
  },
  {
    "id": "cs285",
    "type": "course",
    "title": "CS285 · 深度强化学习",
    "original": "Deep Reinforcement Learning",
    "author": "UC Berkeley · Sergey Levine",
    "year": "2026 资料 / 2023 录像",
    "topic": "强化学习",
    "level": "进阶",
    "time": "2026 课件与作业 · 2023 录像入口",
    "description": "从模仿学习到强化学习，认识机器人与智能体怎样通过行动学习。",
    "prereq": "熟悉 Python、深度学习、线性代数、微积分与概率。建议先训练过一个模型，再学习策略与价值函数。",
    "outcome": "区分模仿学习和强化学习，并解释策略、奖励与交互数据。",
    "guide": [
      "先看官网推荐的 2023 录像，建立强化学习基本概念。",
      "2026 课件与作业另行标注；内容与 2023 录像不完全一一对应。",
      "此处是精选入口；按官网完整目录学习，并使用所选年份对应的作业说明。"
    ],
    "task": "为一个简单机器人任务列出状态、动作和奖励，再说明模仿学习需要什么数据。",
    "url": "https://rail.eecs.berkeley.edu/deeprlcourse/",
    "links": [
      [
        "2026 课件与作业目录",
        "https://rail.eecs.berkeley.edu/deeprlcourse/"
      ],
      [
        "官方推荐的 2023 录像",
        "https://www.youtube.com/playlist?list=PL_iWQOsE6TfVYGEGiAOMaOzzv41Jfm_Ps"
      ],
      [
        "2026 作业代码",
        "https://github.com/berkeleydeeprlcourse/homework_spring2026"
      ]
    ],
    "lessons": [
      {
        "title": "2023 第 1 讲 · Introduction, Part 1（精选录像）",
        "url": "https://www.youtube.com/watch?v=SupFHGbytvA",
        "video": "SupFHGbytvA",
        "materials": [
          {
            "title": "2023 官方录像完整列表",
            "url": "https://www.youtube.com/playlist?list=PL_iWQOsE6TfVYGEGiAOMaOzzv41Jfm_Ps"
          }
        ],
        "embeddable": true
      },
      {
        "title": "2026 第 1 讲 · Introduction（课件）",
        "url": "https://rail.eecs.berkeley.edu/deeprlcourse/static/slides/lec-1.pdf",
        "video": null,
        "materials": [
          {
            "title": "2026 课程目录",
            "url": "https://rail.eecs.berkeley.edu/deeprlcourse/"
          }
        ]
      }
    ],
    "related": [
      "zero",
      "linear",
      "whynot-danfei",
      "whynot-jiayi"
    ],
    "stage": "advanced",
    "keywords": [
      "CS 285",
      "RL",
      "reinforcement learning"
    ],
    "access": "课件与录像公开；2026 作业代码采用 MIT 许可。官网推荐的录像版本为 2023 年。"
  },
  {
    "id": "hf-llm",
    "type": "course",
    "title": "Hugging Face · LLM Course",
    "original": "Hugging Face LLM Course",
    "author": "Hugging Face",
    "year": "持续更新",
    "topic": "大语言模型",
    "level": "入门进阶",
    "time": "持续更新教材 · 2021 导览视频",
    "description": "使用 Transformers 与 Datasets，从预训练模型上手语言模型实践。",
    "prereq": "较好的 Python 基础，建议学过深度学习入门。无需预先掌握所有 Hugging Face 工具。",
    "outcome": "加载预训练模型，理解 tokenizer、数据集与微调流程。",
    "guide": [
      "先学第 1–4 章，运行小例子，观察输入输出。",
      "以持续更新的在线教材和代码为准；官网配套导览视频发布于 2021 年，仅用于认识课程。",
      "数据整理、微调与推理模型内容放在后续阶段，不必一次学完。"
    ],
    "task": "运行一个文本分类 pipeline，换三条输入，并记录一个模型判断不合理的例子。",
    "url": "https://huggingface.co/learn/llm-course/chapter1/1",
    "links": [
      [
        "在线教材与课程结构",
        "https://huggingface.co/learn/llm-course/chapter1/1"
      ],
      [
        "课程源码与 Notebooks",
        "https://github.com/huggingface/course"
      ]
    ],
    "lessons": [
      {
        "title": "2021 课程导览 · Introduction（官网配套视频）",
        "url": "https://huggingface.co/learn/llm-course/chapter1/1",
        "video": "00GKzGyWFEs",
        "materials": [
          {
            "title": "持续更新的课程正文",
            "url": "https://huggingface.co/learn/llm-course/chapter1/1"
          },
          {
            "title": "官方 Notebooks 入口",
            "url": "https://github.com/huggingface/course#-jupyter-notebooks"
          }
        ],
        "embeddable": true
      }
    ],
    "related": [
      "zero",
      "transformer",
      "cs336"
    ],
    "stage": "foundation",
    "keywords": [
      "LLM",
      "大模型",
      "HuggingFace",
      "Transformers"
    ],
    "access": "在线课程免费阅读；课程仓库采用 Apache-2.0 许可，模型和数据集另有各自许可。"
  },
  {
    "id": "stable-diffusion",
    "type": "blog",
    "title": "The Illustrated Stable Diffusion",
    "original": "The Illustrated Stable Diffusion",
    "author": "Jay Alammar",
    "year": "2022",
    "topic": "生成模型",
    "level": "入门进阶",
    "time": "建议 35 分钟",
    "description": "用图理解文本编码、逐步去噪与图像解码，建立生成模型的直觉。",
    "prereq": "了解向量和神经网络即可先读整体流程。文中以早期 Stable Diffusion 为例，不代表所有新模型架构。",
    "outcome": "说清文本编码器、去噪模型与解码器分别做什么。",
    "guide": [
      "先看三个组件如何连接，不急着记住张量尺寸。",
      "重点区分给图像加噪声与从噪声生成图像。",
      "再进入 MIT 6.S184，补足流匹配与扩散的数学基础。"
    ],
    "task": "用三只方框画出文本到图像的流程，并在每条箭头上写出传递的信息。",
    "url": "https://jalammar.github.io/illustrated-stable-diffusion/",
    "links": [],
    "lessons": [],
    "related": [
      "mit-diffusion",
      "transformer",
      "zero"
    ],
    "stage": "foundation",
    "keywords": [
      "图解",
      "扩散",
      "diffusion"
    ]
  },
  {
    "id": "whynot-danfei",
    "type": "talk",
    "title": "WhyNotTV × Danfei Xu · 机器人如何向人学习",
    "original": "Danfei Xu：人类数据，行为克隆，机器人GPT-3，全栈，EgoMimic，遥操作，UMI，斯坦福 | WhynotTV Podcast #5",
    "author": "WhynotTV · 嘉宾 Danfei Xu（徐丹飞）",
    "year": "2026",
    "topic": "机器人",
    "level": "研究者视角",
    "time": "2 小时 17 分 · 可按章节观看",
    "description": "从人类数据、行为克隆与真实机器人系统，了解机器人学习的问题。",
    "prereq": "长篇研究者访谈，不是零基础教程。建议先了解监督学习与模仿学习；人物经历部分可先听。",
    "outcome": "区分研究愿景、现有方法和仍待验证的问题。",
    "guide": [
      "先从 38:57 的行为克隆介绍和 59:24 的 robot learning 定义进入。",
      "再听人类数据与机器人系统讨论；术语不懂时回到基础课程。",
      "把访谈当作选择方向的参考，具体技术结论再查原论文与实验。"
    ],
    "task": "记下一个你想进一步验证的研究判断，以及需要寻找的实验或论文。",
    "url": "https://www.youtube.com/watch?v=__P5yygfRRQ",
    "video": "__P5yygfRRQ",
    "links": [
      [
        "WhynotTV 官方频道",
        "https://www.youtube.com/@whynottv1999"
      ],
      [
        "含章节时间戳的原视频",
        "https://www.youtube.com/watch?v=__P5yygfRRQ"
      ]
    ],
    "lessons": [],
    "related": [
      "cs285",
      "mit-diffusion"
    ],
    "stage": "advanced",
    "keywords": [
      "WhyNotTV",
      "tairanhe",
      "Tairan He",
      "何泰然",
      "徐丹飞",
      "robotics"
    ],
    "embeddable": true
  },
  {
    "id": "whynot-jiayi",
    "type": "talk",
    "title": "WhyNotTV × 翁家翌 · 强化学习与后训练",
    "original": "翁家翌：OpenAI，GPT，强化学习，Infra，后训练，天授，tuixue，开源，CMU，清华｜WhynotTV Podcast #4",
    "author": "WhynotTV · 嘉宾 翁家翌",
    "year": "2026",
    "topic": "强化学习",
    "level": "研究者视角",
    "time": "2 小时 02 分 · 可按章节观看",
    "description": "从研究与工程经历出发，了解强化学习、后训练和训练基础设施。",
    "prereq": "长篇研究者访谈，不是零基础教程。先理解语言模型训练与强化学习的基本概念更容易跟上。",
    "outcome": "区分研究愿景、现有方法和仍待验证的问题。",
    "guide": [
      "可先听 1:13:13 的强化学习与后训练介绍。",
      "再听研究、工程与训练基础设施的关系，记录不熟悉的概念。",
      "把经验和判断与技术事实分开；学习实现仍回到课程与代码。"
    ],
    "task": "记下一个你想进一步验证的研究判断，以及需要寻找的实验或论文。",
    "url": "https://www.youtube.com/watch?v=I0DrcsDf3Os",
    "video": "I0DrcsDf3Os",
    "links": [
      [
        "WhynotTV 官方频道",
        "https://www.youtube.com/@whynottv1999"
      ],
      [
        "含章节时间戳的原视频",
        "https://www.youtube.com/watch?v=I0DrcsDf3Os"
      ]
    ],
    "lessons": [],
    "related": [
      "cs336",
      "hf-llm",
      "cs285"
    ],
    "stage": "advanced",
    "keywords": [
      "WhyNotTV",
      "tairanhe",
      "Tairan He",
      "何泰然",
      "后训练",
      "RL"
    ],
    "embeddable": true
  }
];
