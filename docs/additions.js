// Sources checked 2026-11-02. Full-text materials remain on their original sites.
export const additions = [
{
  "id": "mit-discrete",
  "topic": "离散数学",
  "title": "MIT 6.042J · 计算机数学",
  "original": "Mathematics for Computer Science",
  "author": "MIT · Albert R. Meyer / Adam Chlipala",
  "stage": "foundation",
  "year": "2015",
  "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
  "description": "从证明、图论和计数开始，建立理解算法所需的数学语言。",
  "prereq": "高中代数与函数；愿意动笔写证明，不要求先学机器学习。",
  "outcome": "写出归纳证明，运用图、计数和离散概率分析小问题。",
  "guide": [
    "先读逻辑与证明，练习区分命题、假设和结论。",
    "随后学习归纳法与图论，配合教材习题。",
    "概率章节按算法学习需要推进。"
  ],
  "task": "用数学归纳法证明前 n 个奇数之和为 n²。",
  "links": [
    [
      "教材、视频与习题",
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/"
    ]
  ],
  "type": "course",
  "level": "需要基础",
  "time": "按单元学习",
  "art": "network",
  "color": "sage",
  "related": [
    "algorithms",
    "cs229"
  ],
  "access": "官网提供公开阅读或练习入口；校内提交、评分与服务可能要求登录。请按对应学期使用资料。",
  "lessons": [
    {
      "title": "官方课程与学习资料",
      "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/"
    }
  ]
},
{
  "id": "mit-software",
  "topic": "程序设计",
  "title": "MIT 6.031 · 软件构造",
  "original": "Software Construction",
  "author": "MIT · 6.031 教学团队",
  "stage": "advanced",
  "year": "2022",
  "url": "https://web.mit.edu/6.031/www/sp22/",
  "description": "通过规格、测试与抽象，学习把能运行的程序写成可靠的软件。",
  "prereq": "完成 CS61A 或同等程序设计训练；能阅读 TypeScript，熟悉 Git 与递归。",
  "outcome": "为模块写规格和测试，用不变量与抽象屏障组织程序。",
  "guide": [
    "从静态检查和测试开始，先实现小模块。",
    "学习规格、抽象数据类型和表示不变量。",
    "按公开阅读材料与练习推进，给自己的项目补充测试。"
  ],
  "task": "为一个集合接口写出规格，设计覆盖边界情况的测试。",
  "links": [
    [
      "静态检查入门",
      "https://web.mit.edu/6.031/www/sp22/classes/01-static-checking/"
    ]
  ],
  "type": "course",
  "level": "专题进阶",
  "time": "按单元学习",
  "art": "network",
  "color": "sage",
  "related": [
    "cs61a",
    "cs61b"
  ],
  "access": "官网提供公开阅读或练习入口；校内提交、评分与服务可能要求登录。请按对应学期使用资料。",
  "lessons": [
    {
      "title": "官方课程与学习资料",
      "url": "https://web.mit.edu/6.031/www/sp22/"
    }
  ]
},
{
  "id": "mit-os",
  "topic": "计算机系统",
  "title": "MIT 6.1810 · 操作系统工程",
  "original": "Operating System Engineering",
  "author": "MIT · 6.1810 教学团队",
  "stage": "advanced",
  "year": "2025",
  "url": "https://pdos.csail.mit.edu/6.1810/2025/",
  "description": "阅读 xv6 并修改内核，理解系统调用、虚拟内存、锁与文件系统。",
  "prereq": "C、指针、RISC-V 与计算机系统基础；建议先学 CS61C 或 CSAPP。",
  "outcome": "跟踪用户程序进入内核的路径，完成 xv6 的小型功能扩展。",
  "guide": [
    "先按实验说明配置环境并运行 xv6。",
    "配合教材阅读系统调用、页表与进程。",
    "逐个完成实验，先复现现象，再修改内核。"
  ],
  "task": "添加一个简单系统调用，解释参数如何从用户态传到内核。",
  "links": [
    [
      "课程安排",
      "https://pdos.csail.mit.edu/6.1810/2025/schedule.html"
    ],
    [
      "系统调用实验",
      "https://pdos.csail.mit.edu/6.1810/2025/labs/syscall.html"
    ]
  ],
  "type": "course",
  "level": "专题进阶",
  "time": "按单元学习",
  "art": "network",
  "color": "sage",
  "related": [
    "cs61c",
    "csapp"
  ],
  "access": "官网提供公开阅读或练习入口；校内提交、评分与服务可能要求登录。请按对应学期使用资料。",
  "lessons": [
    {
      "title": "官方课程与学习资料",
      "url": "https://pdos.csail.mit.edu/6.1810/2025/"
    }
  ]
},
{
  "id": "cmu-database",
  "topic": "计算机系统",
  "title": "CMU 15-445 · 数据库系统",
  "original": "Introduction to Database Systems",
  "author": "Carnegie Mellon · Andy Pavlo",
  "stage": "advanced",
  "year": "2025",
  "url": "https://15445.courses.cs.cmu.edu/fall2025/",
  "description": "从存储、索引到查询执行，亲手理解数据库内部怎样工作。",
  "prereq": "C++、数据结构和基础系统知识；SQL 可先补入门。",
  "outcome": "解释缓冲池、索引与事务的作用，并实现数据库组件。",
  "guide": [
    "先掌握关系模型与 SQL，再进入存储。",
    "沿课程顺序学习缓冲池、索引和查询执行。",
    "使用对应学期的项目说明与代码，逐个完成检查。"
  ],
  "task": "解释缓冲池与操作系统缓存的区别，并设计一个页面替换实验。",
  "links": [
    [
      "讲义与课程安排",
      "https://15445.courses.cs.cmu.edu/fall2025/schedule.html"
    ],
    [
      "作业与项目",
      "https://15445.courses.cs.cmu.edu/fall2025/assignments.html"
    ],
    [
      "官网列出的公开视频目录",
      "https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5"
    ]
  ],
  "type": "course",
  "level": "专题进阶",
  "time": "按单元学习",
  "art": "network",
  "color": "sage",
  "related": [
    "cs61b",
    "csapp"
  ],
  "access": "官网提供公开阅读或练习入口；校内提交、评分与服务可能要求登录。请按对应学期使用资料。",
  "lessons": [
    {
      "title": "官方课程与学习资料",
      "url": "https://15445.courses.cs.cmu.edu/fall2025/"
    }
  ]
},
{
  "id": "cs188",
  "topic": "人工智能入门",
  "title": "CS188 · 人工智能导论",
  "original": "Introduction to Artificial Intelligence",
  "author": "UC Berkeley · CS188 教学团队",
  "stage": "foundation",
  "year": "2025",
  "url": "https://inst.eecs.berkeley.edu/~cs188/archive/fa25/",
  "description": "用搜索、概率推断和决策，理解智能体如何解决问题。",
  "prereq": "Python、数据结构与基础概率；建议已完成 CS61A。",
  "outcome": "实现搜索算法，解释不确定环境中的推断与决策。",
  "guide": [
    "从图搜索和启发式开始，配合 Pacman 项目。",
    "再学对抗搜索、概率模型和推断。",
    "把每个算法放到小例子上手算，再写实现。"
  ],
  "task": "比较 BFS 与 A* 在同一迷宫中的扩展节点数。",
  "links": [
    [
      "开放教材",
      "https://inst.eecs.berkeley.edu/~cs188/textbook/"
    ],
    [
      "课程项目",
      "https://inst.eecs.berkeley.edu/~cs188/fa25/projects/"
    ],
    [
      "官网列出的公开视频目录",
      "https://www.youtube.com/playlist?list=PLp8QV47qJEg614q1L8avhmWQPyIR5QOWq"
    ]
  ],
  "type": "course",
  "level": "需要基础",
  "time": "按单元学习",
  "art": "network",
  "color": "sage",
  "related": [
    "cs50ai",
    "cs229"
  ],
  "access": "官网提供公开阅读或练习入口；校内提交、评分与服务可能要求登录。请按对应学期使用资料。",
  "lessons": [
    {
      "title": "官方课程与学习资料",
      "url": "https://inst.eecs.berkeley.edu/~cs188/archive/fa25/"
    }
  ]
},
{
  "id": "cs224n",
  "topic": "深度学习",
  "title": "CS224N · 深度学习与自然语言处理",
  "original": "Natural Language Processing with Deep Learning",
  "author": "Stanford · Christopher Manning 等",
  "stage": "advanced",
  "year": "2024 公开课程",
  "url": "https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1246/",
  "description": "从词向量到注意力与语言模型，通过作业理解神经网络如何处理语言。",
  "prereq": "Python / PyTorch、线性代数、概率和神经网络基础。",
  "outcome": "实现并分析语言任务中的神经模型，理解表示、注意力与评估。",
  "guide": [
    "先复习词向量与神经网络，完成相应作业。",
    "再进入序列建模与注意力，结合图解 Transformer。",
    "配合 2024 公开资料与录像推进；作业使用相同学期版本。"
  ],
  "task": "实现一个小型词向量或注意力模块，并检查输入输出形状。",
  "links": [
    [
      "课程、讲义与作业",
      "https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1246/"
    ],
    [
      "2024 年完整课程录像",
      "https://www.youtube.com/playlist?list=PLoROMvodv4rOaMFbaqxPDoLWjDaRAdP9D"
    ]
  ],
  "type": "course",
  "level": "专题进阶",
  "time": "按单元学习",
  "art": "network",
  "color": "sage",
  "related": [
    "zero",
    "transformer"
  ],
  "access": "本页使用 2024 公开讲义、作业与官网所列公开录像。校内提交与评分服务需要课程访问权限。",
  "lessons": [
    {
      "title": "官方课程与学习资料",
      "url": "https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1246/"
    }
  ]
},
{
  "id": "cmu-dlsys",
  "topic": "机器学习系统",
  "title": "CMU 10-414/714 · 深度学习系统",
  "original": "Deep Learning Systems",
  "author": "Carnegie Mellon · DLSys 教学团队",
  "stage": "advanced",
  "year": "2026 资料 / 2022 录像",
  "url": "https://dlsyscourse.org/",
  "description": "从自动求导到张量算子，动手搭建一个小型深度学习框架。",
  "prereq": "Python、C++、线性代数、反向传播和基础系统知识。",
  "outcome": "连接计算图、自动求导、张量计算和训练循环，理解框架实现。",
  "guide": [
    "先复习神经网络与反向传播，再实现自动求导。",
    "跟随作业完成张量操作和神经网络模块。",
    "最后分析 CPU / GPU 算子与内存开销，硬件不足时先完成 CPU 部分。"
  ],
  "task": "实现带广播操作的梯度计算，并与数值梯度比较。",
  "links": [
    [
      "讲义与公开录像",
      "https://dlsyscourse.org/lectures/"
    ],
    [
      "作业与实现练习",
      "https://dlsyscourse.org/assignments/"
    ],
    [
      "HW0",
      "https://github.com/dlsyscourse/hw0"
    ]
  ],
  "type": "course",
  "level": "专题进阶",
  "time": "按单元学习",
  "art": "network",
  "color": "sage",
  "related": [
    "zero",
    "csapp"
  ],
  "access": "官网公开当前讲义和作业入口，并另列 2022 录像。两者版本有差异；mugrade 自动评分需课程账号。",
  "lessons": [
    {
      "title": "官方课程与学习资料",
      "url": "https://dlsyscourse.org/"
    }
  ]
},
{
  "id": "mit-robotics",
  "topic": "具身智能",
  "title": "MIT · 欠驱动机器人学",
  "original": "Underactuated Robotics",
  "author": "MIT · Russ Tedrake",
  "stage": "advanced",
  "year": "2024 开放讲义",
  "url": "https://underactuated.mit.edu/",
  "description": "从单摆与倒立摆出发，连接机器人动力学、规划和最优控制。",
  "prereq": "线性代数、微积分、微分方程与 Python；具备基础力学知识。",
  "outcome": "建立简单机器人动力学模型，理解稳定性、轨迹优化与反馈控制。",
  "guide": [
    "先学习单摆和倒立摆，用仿真理解系统状态。",
    "再进入线性化、LQR 与动态规划。",
    "把练习与在线代码配合使用，先掌握小系统再看机器人全身控制。"
  ],
  "task": "画出单摆的相图，解释能量与稳定平衡点之间的关系。",
  "links": [
    [
      "在线教材",
      "https://underactuated.mit.edu/"
    ],
    [
      "Spring 2024 作业",
      "https://underactuated.csail.mit.edu/Spring2024/assignments.html"
    ],
    [
      "Notebook 示例与实验代码",
      "https://github.com/RussTedrake/underactuated/tree/master/book"
    ],
    [
      "Drake/Colab 运行说明",
      "https://underactuated.mit.edu/drake.html"
    ]
  ],
  "type": "course",
  "level": "专题进阶",
  "time": "按单元学习",
  "art": "network",
  "color": "sage",
  "related": [
    "linear",
    "cs285"
  ],
  "access": "官网提供公开阅读或练习入口；校内提交、评分与服务可能要求登录。请按对应学期使用资料。",
  "lessons": [
    {
      "title": "官方课程与学习资料",
      "url": "https://underactuated.mit.edu/"
    }
  ]
},
  {
    id:'cs229',type:'course',topic:'机器学习',title:'CS229 · 机器学习',original:'Machine Learning',author:'Stanford · Andrew Ng 等',level:'需要基础',stage:'foundation',time:'按学期学习',year:'2022 公开讲义',art:'network',color:'sage',
    description:'从线性模型、概率建模到聚类，系统理解机器学习的核心方法。',
    prereq:'Python / NumPy、线性代数、多变量微积分和概率论；不适合作为第一门编程课。',
    outcome:'推导并实现基本学习算法，区分训练误差、泛化误差与模型假设。',
    guide:['先复习线性代数、概率和梯度，再读线性回归与逻辑回归。','按讲义顺序学习，每个模型配一个小型 NumPy 实现。','先理解偏差与方差，再进入无监督学习；神经网络可搭配 Zero to Hero。'],
    task:'用 NumPy 实现线性回归的梯度下降，比较训练集与验证集误差。',
    url:'https://cs229.stanford.edu/syllabus-fall2022.html',source:'https://csdiy.wiki/机器学习/CS229/',
    links:[['2022 公开课程讲义','https://cs229.stanford.edu/notes2022fall/main_notes.pdf'],['当前课程官网','https://cs229.stanford.edu/']],
    access:'本站使用 2022 公开讲义入口。当前学期的作业、课程文档与校内服务可能需要 Stanford 登录；公开阅读不等于开放许可。',
    lessons:[{title:'课程讲义与自学入口',url:'https://cs229.stanford.edu/notes2022fall/main_notes.pdf'}],related:['linear','calculus-multi','zero','recipe']
  },
  {
    "id": "calculus",
    "type": "course",
    "topic": "数学基础",
    "title": "MIT 18.01SC · 单变量微积分",
    "original": "Single Variable Calculus",
    "author": "MIT · David Jerison",
    "level": "入门",
    "time": "2010 自学版 · 按单元推进",
    "year": "2010",
    "art": "matrix",
    "color": "clay",
    "description": "从变化率与面积出发，理解极限、导数和积分。",
    "prereq": "熟悉高中代数、函数、三角函数与基本解析几何；不要求学过微积分。",
    "outcome": "用导数描述变化，用积分计算累积，并解释两者的联系。",
    "guide": [
      "按官网单元顺序学习：导数、应用、积分，再到级数。",
      "每节先看讲课视频，再做例题和配套习题；答案用来检查思路。",
      "学完单变量后进入 18.02SC；线性代数可作为独立数学主线并行学习。"
    ],
    "task": "画出 f(x)=x² 在 x=2 附近的割线，用差商估计斜率，再与导数比较。",
    "url": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
    "source": "https://csdiy.wiki/数学基础/MITmaths/",
    "links": [
      [
        "2010 完整视频、笔记与习题目录",
        "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/"
      ],
      [
        "课程说明与先修",
        "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/syllabus/"
      ],
      [
        "下一步：18.02SC 多变量微积分",
        "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/"
      ]
    ],
    "lessons": [
      {
        "title": "2010 自学版 · 完整课程与习题目录",
        "url": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
        "video": null,
        "materials": []
      }
    ],
    "related": [
      "linear",
      "calculus-multi"
    ]
  },
  {
    "id": "calculus-multi",
    "type": "course",
    "topic": "数学基础",
    "title": "MIT 18.02SC · 多变量微积分",
    "original": "Multivariable Calculus",
    "author": "MIT · Denis Auroux",
    "level": "需要基础",
    "time": "2010 自学版 · 18.01 后续",
    "year": "2010",
    "art": "matrix",
    "color": "lavender",
    "description": "把微积分扩展到多维空间，理解偏导数、梯度与多重积分。",
    "prereq": "掌握单变量微积分，熟悉向量与三维坐标。线性代数基础会帮助理解矩阵和线性变换。",
    "outcome": "解释梯度的方向，用偏导数与多重积分描述多变量问题。",
    "guide": [
      "先复习向量与矩阵，再学习偏导数和多变量链式法则。",
      "配合图形理解梯度和约束优化，亲手做小例子。",
      "继续学习多重积分与向量场；视频、练习与答案均按官网单元使用。"
    ],
    "task": "对 f(x,y)=x²+2y² 求梯度，在 (1,1) 画出梯度方向并解释它的意义。",
    "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
    "source": "https://csdiy.wiki/数学基础/MITmaths/",
    "links": [
      [
        "2010 完整视频、笔记与习题目录",
        "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/"
      ],
      [
        "课程说明与先修",
        "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/syllabus/"
      ],
      [
        "先修：18.01SC 单变量微积分",
        "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/"
      ]
    ],
    "lessons": [
      {
        "title": "2010 自学版 · 完整课程与习题目录",
        "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
        "video": null,
        "materials": []
      }
    ],
    "related": [
      "calculus",
      "linear",
      "zero"
    ]
  },
  {
    "id": "cs61b",
    "type": "course",
    "topic": "计算机进阶",
    "title": "CS61B · 数据结构与算法",
    "original": "Data Structures",
    "author": "UC Berkeley · Josh Hug",
    "level": "需要基础",
    "time": "Spring 2021 稳定归档",
    "year": "2021",
    "art": "tree",
    "color": "sage",
    "description": "从 Java 与数据结构开始，练习设计、测试和组织更大的程序。",
    "prereq": "掌握一门编程语言、函数、递归与基本抽象；建议完成 CS61A。Java 可从课程前几周补起。",
    "outcome": "实现常用数据结构，比较复杂度，并完成较完整的编程项目。",
    "guide": [
      "从 Spring 2021 的 Java 入门与 Lab 环境配置开始。",
      "将每讲视频、Hug61B 教材与 Discussion 配合使用。",
      "按同一学期规范完成 Project 0、Deque、Gitlet 等项目；自行运行测试，不依赖校内评分。"
    ],
    "task": "用数组或链表实现一个队列，测试空队列、单个元素和连续入队出队。",
    "url": "https://sp21.datastructur.es/",
    "source": "https://csdiy.wiki/数据结构与算法/CS61B/",
    "links": [
      [
        "Spring 2021 完整课表与录像",
        "https://sp21.datastructur.es/#cal"
      ],
      [
        "Hug61B 在线教材",
        "https://joshhug.gitbooks.io/hug61b/content/"
      ],
      [
        "Project 0 · 2048",
        "https://sp21.datastructur.es/materials/proj/proj0/proj0"
      ]
    ],
    "lessons": [
      {
        "title": "Spring 2021 · 官方课表、录像与作业",
        "url": "https://sp21.datastructur.es/#cal",
        "video": null,
        "materials": []
      }
    ],
    "related": [
      "cs61a",
      "missing",
      "algorithms"
    ]
  },
  {
    "id": "cs61c",
    "type": "course",
    "topic": "计算机进阶",
    "title": "CS61C · 计算机体系结构",
    "original": "Great Ideas in Computer Architecture",
    "author": "UC Berkeley · CS61C 教学团队",
    "level": "需要基础",
    "time": "2026 秋资料 · 公开笔记与实验",
    "year": "2026",
    "art": "chip",
    "color": "blue",
    "description": "从 C 与 RISC-V 出发，连接程序、处理器和内存。",
    "prereq": "CS61A、CS61B 或相当编程能力。需要熟悉递归、数据结构与调试；课程会介绍 C。",
    "outcome": "解释程序如何变成指令，并理解处理器、缓存和性能之间的关系。",
    "guide": [
      "以 Fall 2026 课程目录和同年的官方笔记为主，先学数字表示与 C。",
      "配合当前学期 Lab 和项目，逐步学习 RISC-V、CPU 与缓存。",
      "2026 课堂录像在校内 bCourses；官网另有明确标年的 2024 补充视频，不与新课表逐讲混用。"
    ],
    "task": "用 C 写一个数组求和函数，用纸笔画出数组与指针指向的内存位置。",
    "url": "https://cs61c.org/fa26/",
    "source": "https://csdiy.wiki/体系结构/CS61C/",
    "links": [
      [
        "Fall 2026 完整官网入口",
        "https://cs61c.org/fa26/"
      ],
      [
        "2026 官方课程笔记",
        "https://notes.cs61c.org/"
      ],
      [
        "Lab 0 · 环境配置",
        "https://cs61c.org/fa26/labs/lab00/"
      ],
      [
        "Project 1 · C 语言项目",
        "https://cs61c.org/fa26/projects/proj1/"
      ]
    ],
    "lessons": [
      {
        "title": "Fall 2026 · 公开课表、笔记与实验（课堂录像需校内访问）",
        "url": "https://cs61c.org/fa26/",
        "video": null,
        "materials": []
      }
    ],
    "related": [
      "cs61b",
      "cs61a",
      "missing",
      "csapp"
    ]
  },
  {
    "id": "cs144",
    "type": "course",
    "topic": "计算机进阶",
    "title": "CS144 · 计算机网络",
    "original": "Introduction to Computer Networking",
    "author": "Stanford · Keith Winstein",
    "level": "进阶",
    "time": "2026 秋 · 资料持续发布",
    "year": "2026",
    "art": "network",
    "color": "sand",
    "description": "理解不可靠的网络如何提供可靠通信，并通过实验实现关键机制。",
    "prereq": "熟练编程，具备 C++、内存管理、Linux 与调试基础。建议先学习 CS61C 或 CSAPP，再补 C++。",
    "outcome": "解释分层、数据报与可靠传输，并用测试验证网络组件。",
    "guide": [
      "先学习数据报、封装和可靠传输，配合官网推荐的在线教材。",
      "从 Checkpoint 0 开始，严格使用所选学期的实验框架和测试。",
      "Fall 2026 资料仍在发布；公开页只有部分补充录像，不能当作完整视频课。"
    ],
    "task": "画出发送端与接收端，列出丢包、重复和乱序三种情况，解释可靠传输应保留什么状态。",
    "url": "https://cs144.github.io/",
    "source": "https://csdiy.wiki/计算机网络/CS144/",
    "links": [
      [
        "Fall 2026 官网与已发布课件",
        "https://cs144.github.io/"
      ],
      [
        "Checkpoint 0 · 网络热身",
        "https://cs144.github.io/assignments/check0.pdf"
      ],
      [
        "官方推荐在线教材",
        "https://book.systemsapproach.org/"
      ],
      [
        "官网补充录像：Why congestion control?",
        "https://www.youtube.com/watch?v=5YzdwZwRvqM"
      ]
    ],
    "lessons": [
      {
        "title": "Fall 2026 · 官网课件与实验入口（非完整录像课）",
        "url": "https://cs144.github.io/",
        "video": null,
        "materials": []
      }
    ],
    "related": [
      "cs61c",
      "csapp",
      "missing"
    ]
  },
  {
    "id": "bitter-lesson",
    "type": "blog",
    "title": "The Bitter Lesson · 苦涩的教训",
    "original": "The Bitter Lesson",
    "author": "Rich Sutton",
    "year": "2019",
    "topic": "AI 基础",
    "stage": "starter",
    "level": "无需技术先修",
    "time": "经典短文 · 建议 15 分钟",
    "description": "从搜索与学习的历史案例，思考什么方法能持续受益于更多计算。",
    "prereq": "无需公式或编程先修。把它当作理解 AI 研究路线的起点，而不是免学基础的结论。",
    "outcome": "能够概括作者关于通用方法、计算规模和人为设计知识的论点，并提出自己的问题。",
    "guide": [
      "先读全文，抓住作者在棋类、语音和视觉中比较的两类思路。",
      "用自己的话解释为什么“搜索和学习”能够利用持续增长的计算。",
      "读完再看神经网络与后续课程；带着问题判断具体方法如何扩大规模，而非把文章当作万能结论。"
    ],
    "task": "选一个你熟悉的任务，比较“手写规则”和“从数据学习”两种方案：随着数据与计算增加，它们各有什么收益和局限？",
    "url": "http://www.incompleteideas.net/IncIdeas/BitterLesson.html",
    "links": [],
    "lessons": [],
    "related": [
      "neural-intuition",
      "zero",
      "cv-bitter-lesson"
    ],
    "keywords": [
      "Rich Sutton",
      "Richard Sutton",
      "The Bitter Lesson",
      "苦涩的教训",
      "苦涩教训",
      "AI基础",
      "搜索",
      "学习"
    ],
    "topicPath": [
      "AI",
      "共同基础"
    ],
    "format": "经典观点"
  },
  {
    "id": "neural-intuition",
    "type": "blog",
    "title": "神经网络究竟是什么？",
    "original": "But what is a Neural Network?",
    "author": "3Blue1Brown · Grant Sanderson",
    "year": "2017",
    "topic": "AI 基础",
    "stage": "foundation",
    "level": "入门导读",
    "time": "交互图解 · 建议 25 分钟",
    "description": "从手写数字出发，用图和交互认识神经元、权重与激活。",
    "prereq": "理解函数和简单代数即可先读；不要求先写训练代码。",
    "outcome": "能画出输入、隐藏层和输出，解释权重改变了什么。",
    "guide": [
      "先试页面中的手写数字识别，观察失败案例。",
      "沿着一层到下一层的图，理解加权求和与激活。",
      "再进入 micrograd，把这里的计算与代码连接起来。"
    ],
    "task": "画出一个有两个输入的神经元，改变一项权重，说明输出为何变化。",
    "url": "https://www.3blue1brown.com/lessons/neural-networks/",
    "links": [
      [
        "3Blue1Brown 神经网络系列",
        "https://www.3blue1brown.com/topics/neural-networks"
      ]
    ],
    "lessons": [],
    "related": [
      "zero",
      "backprop",
      "linear"
    ],
    "keywords": [
      "AI",
      "神经网络",
      "3Blue1Brown",
      "可视化",
      "入门"
    ],
    "topicPath": [
      "AI",
      "共同基础"
    ],
    "format": "交互图解"
  },
  {
    "id": "llm-agents",
    "topics": ["大语言模型"],
    "type": "blog",
    "title": "LLM Agents · 规划、记忆与工具",
    "original": "LLM Powered Autonomous Agents",
    "author": "Lilian Weng",
    "year": "2023",
    "topic": "大语言模型",
    "stage": "foundation",
    "level": "入门导读",
    "time": "经典综述 · 建议先读概览",
    "description": "用一张系统图理解语言模型如何与规划、记忆和工具组合。",
    "prereq": "知道语言模型按上下文生成文本，理解函数调用。文章中的工具案例具有历史背景。",
    "outcome": "区分语言模型本身与围绕它构建的 Agent 系统。",
    "guide": [
      "先读 Agent System Overview，只抓住规划、记忆、工具三部分。",
      "选择一个实际小任务，标出每部分的输入和输出。",
      "再读 Challenges；不必先复现文中的历史框架。"
    ],
    "task": "设计一个查课程资料的小助手：哪些信息应检索，哪些操作需要工具，怎样检查结果？",
    "url": "https://lilianweng.github.io/posts/2023-06-23-agent/",
    "links": [],
    "lessons": [],
    "related": [
      "hf-llm",
      "transformer",
      "cs336"
    ],
    "keywords": [
      "LLM",
      "Agent",
      "智能体",
      "Lilian Weng",
      "工具调用"
    ],
    "topicPath": [
      "AI",
      "生成式 AI",
      "语言模型"
    ],
    "format": "综述博客"
  },
  {
    "id": "diffusion-explained",
    "type": "blog",
    "title": "扩散模型：从图解走向公式",
    "original": "What are Diffusion Models?",
    "author": "Lilian Weng",
    "year": "2021 · 更新至 2024",
    "topic": "生成模型",
    "stage": "advanced",
    "level": "专题进阶",
    "time": "推导导读 · 建议分两次阅读",
    "description": "把逐步加噪、反向去噪和训练目标联系起来，作为扩散论文的伴读。",
    "prereq": "基础概率、微积分和神经网络；先读本站 Stable Diffusion 图解。",
    "outcome": "区分正向加噪过程、学到的反向过程与采样。",
    "guide": [
      "先看整体流程与 Forward / Reverse diffusion 两节。",
      "跟着一个一维高斯例子理解加噪；第一遍可跳过变分界推导。",
      "再对照 DDPM 的训练与采样过程，按需阅读条件生成。"
    ],
    "task": "写出训练时已知的量、预测的量，以及采样时从什么状态开始。",
    "url": "https://lilianweng.github.io/posts/2021-07-11-diffusion-models/",
    "links": [],
    "lessons": [],
    "related": [
      "stable-diffusion",
      "mit-diffusion",
      "ddpm"
    ],
    "keywords": [
      "扩散",
      "diffusion",
      "生成式AI",
      "Lilian Weng",
      "DDPM"
    ],
    "topicPath": [
      "AI",
      "生成式 AI",
      "图像与视频生成"
    ],
    "format": "推导博客"
  },
  {
    "id": "clip",
    "type": "paper",
    "title": "CLIP · 连接图像与文字",
    "original": "Learning Transferable Visual Models From Natural Language Supervision",
    "author": "Alec Radford et al.",
    "year": "2021",
    "topic": "视觉与多模态",
    "stage": "advanced",
    "level": "专题进阶",
    "time": "论文导读 · 先看方法图与概览",
    "description": "理解图像和文本如何通过对比学习进入可比较的表示空间。",
    "prereq": "神经网络、向量相似度和基本训练流程；先读官方介绍。",
    "outcome": "解释图文匹配训练和零样本分类的关系。",
    "guide": [
      "先读官方博客，弄清图像编码器、文本编码器和匹配目标。",
      "读论文的模型方法与零样本迁移部分，画出训练和推理的区别。",
      "再看局限性：文本提示和数据分布如何影响结果。"
    ],
    "task": "为三张图片和三段描述画出相似度矩阵，指出训练希望提高哪些格子的分数。",
    "url": "https://arxiv.org/abs/2103.00020",
    "links": [
      [
        "官方图文介绍",
        "https://openai.com/index/clip/"
      ],
      [
        "官方代码与模型",
        "https://github.com/openai/CLIP"
      ]
    ],
    "lessons": [],
    "related": [
      "cs231n",
      "transformer",
      "openvla"
    ],
    "keywords": [
      "CLIP",
      "多模态",
      "对比学习",
      "视觉",
      "zero-shot"
    ],
    "topicPath": [
      "AI",
      "视觉与多模态"
    ],
    "format": "经典论文"
  },
  {
    "id": "ddpm",
    "type": "paper",
    "title": "DDPM · 学会从噪声生成图像",
    "original": "Denoising Diffusion Probabilistic Models",
    "author": "Jonathan Ho · Ajay Jain · Pieter Abbeel",
    "year": "2020",
    "topic": "生成模型",
    "stage": "advanced",
    "level": "专题进阶",
    "time": "论文导读 · 先看训练与采样",
    "description": "扩散模型的经典起点：从逐步加噪，理解预测噪声与反向生成。",
    "prereq": "概率、微积分和神经网络；建议配合扩散博客与 MIT 6.S184。",
    "outcome": "分清训练一个去噪模型和多步生成样本是两件事。",
    "guide": [
      "先看项目页中的加噪与生成示意，再读摘要。",
      "对照训练和采样算法，写出每一步需要哪些变量。",
      "最后再回看目标函数推导，不要求第一遍重做全部证明。"
    ],
    "task": "用伪代码分别描述训练一步与采样一步，并说明噪声预测器在哪里被调用。",
    "url": "https://arxiv.org/abs/2006.11239",
    "links": [
      [
        "作者项目页与示意",
        "https://hojonathanho.github.io/diffusion/"
      ]
    ],
    "lessons": [],
    "related": [
      "stable-diffusion",
      "diffusion-explained",
      "mit-diffusion",
      "dit"
    ],
    "keywords": [
      "DDPM",
      "扩散",
      "去噪",
      "生成模型"
    ],
    "topicPath": [
      "AI",
      "生成式 AI",
      "图像与视频生成"
    ],
    "format": "经典论文"
  },
  {
    "id": "dit",
    "type": "paper",
    "title": "DiT · 用 Transformer 做扩散",
    "original": "Scalable Diffusion Models with Transformers",
    "author": "William Peebles · Saining Xie",
    "year": "2022 预印本 / ICCV 2023",
    "topic": "生成模型",
    "stage": "advanced",
    "level": "专题进阶",
    "time": "论文导读 · 先看模型结构",
    "description": "把已学的 Transformer 与扩散模型连接起来，理解架构替换和规模实验。",
    "prereq": "先理解 Transformer、DDPM，以及把图像切成 patch 的想法。",
    "outcome": "说明 DiT 改变的是扩散模型中的骨干网络，并读懂其规模实验。",
    "guide": [
      "从作者项目页开始，找出潜空间 patch 如何进入 Transformer。",
      "对照 DDPM，区分生成过程与实现去噪的网络结构。",
      "再读规模实验，观察作者比较了哪些计算量与生成质量指标。"
    ],
    "task": "画出“图像潜变量 → patch → Transformer → 去噪预测”的流程，指出与语言模型相同和不同的部分。",
    "url": "https://arxiv.org/abs/2212.09748",
    "links": [
      [
        "作者项目页与代码入口",
        "https://www.wpeebles.com/DiT"
      ]
    ],
    "lessons": [],
    "related": [
      "ddpm",
      "transformer",
      "xiaojun-saining"
    ],
    "keywords": [
      "DiT",
      "Diffusion Transformer",
      "Saining Xie",
      "谢赛宁",
      "生成模型"
    ],
    "topicPath": [
      "AI",
      "生成式 AI",
      "图像与视频生成"
    ],
    "format": "方法论文"
  },
  {
    "id": "openvla",
    "type": "paper",
    "title": "OpenVLA · 从看懂到行动",
    "original": "OpenVLA: An Open-Source Vision-Language-Action Model",
    "author": "Moo Jin Kim · Karl Pertsch · Siddharth Karamcheti et al.",
    "year": "2024",
    "topic": "具身智能",
    "stage": "advanced",
    "level": "专题进阶",
    "time": "论文导读 · 先看项目页与架构",
    "description": "用一个开放的视觉语言动作模型，认识图像、语言和机器人动作如何连接。",
    "prereq": "理解 Transformer、基本视觉编码器和监督学习；先看具身智能项目解读。",
    "outcome": "能解释 VLA 的输入、动作表示与机器人数据的作用。",
    "guide": [
      "先看官方项目演示，区分输入指令、视觉观测和动作输出。",
      "读模型结构：视觉编码器、投影层和语言模型怎样连接。",
      "再看评估与局限；入门阶段先读懂实验，不要求购买机器人或复现完整训练。"
    ],
    "task": "画出一次机器人动作预测的数据流，说明动作 token 为什么还需要解码。",
    "url": "https://arxiv.org/abs/2406.09246",
    "links": [
      [
        "官方项目与演示",
        "https://openvla.github.io/"
      ],
      [
        "官方代码与使用说明",
        "https://github.com/openvla/openvla"
      ]
    ],
    "lessons": [],
    "related": [
      "pi0-intro",
      "clip",
      "hf-llm",
      "whynot-danfei"
    ],
    "keywords": [
      "OpenVLA",
      "VLA",
      "机器人",
      "具身智能",
      "视觉语言动作"
    ],
    "topicPath": [
      "AI",
      "具身智能"
    ],
    "access": "论文公开阅读；代码仓库与模型权重的具体许可请分别查看官方发布说明。",
    "format": "方法论文",
    "topics": [
      "视觉与多模态",
      "大语言模型"
    ]
  },
  {
    "id": "pi0-intro",
    "type": "blog",
    "title": "π₀ · 机器人为什么需要基础模型",
    "original": "π₀: Our First Generalist Policy",
    "author": "Physical Intelligence",
    "year": "2024",
    "topic": "具身智能",
    "stage": "foundation",
    "level": "入门导读",
    "time": "项目解读 · 建议 25 分钟",
    "description": "从真实机器人任务进入，了解通用策略、机器人数据与动作生成。",
    "prereq": "知道机器学习通过数据学习即可先读；模型细节可在学过多模态与流匹配后回看。",
    "outcome": "说清视觉、语言和动作之间的关系，以及为什么需要机器人示范数据。",
    "guide": [
      "先看演示，记录每项任务需要哪些观测和动作。",
      "读训练数据与模型介绍，区分通用预训练和任务微调。",
      "最后读开放问题，把项目结果与长期愿景分开。"
    ],
    "task": "选“叠衣服”任务，列出视觉输入、语言指令和动作输出，并指出失败时需要怎样重新观察。",
    "url": "https://www.pi.website/blog/pi0",
    "links": [
      [
        "官方论文",
        "https://www.pi.website/download/pi0.pdf"
      ]
    ],
    "lessons": [],
    "related": [
      "openvla",
      "mit-diffusion",
      "whynot-danfei"
    ],
    "keywords": [
      "pi0",
      "π0",
      "Physical Intelligence",
      "具身智能",
      "机器人",
      "VLA"
    ],
    "topicPath": [
      "AI",
      "具身智能"
    ],
    "format": "项目解读",
    "topics": [
      "图像与视频生成"
    ]
  },
  {
    "id": "xiaojun-saining",
    "type": "talk",
    "title": "张小珺 × 谢赛宁 · 表征学习与世界模型",
    "original": "133. 对谢赛宁的7小时马拉松访谈：世界模型、逃出硅谷、AMI Labs、两次拒绝Ilya、杨立昆、李飞飞和42",
    "author": "张小珺 · 嘉宾 Saining Xie（谢赛宁）",
    "year": "2026",
    "topic": "具身智能",
    "stage": "advanced",
    "level": "专题进阶",
    "time": "6 小时 45 分 · 建议按章节观看",
    "description": "从视觉研究、DiT 与表征学习，了解谢赛宁对世界模型和研究问题的思考。",
    "prereq": "研究者长访谈，不是零基础课程。建议先理解基本神经网络、Transformer 与 DiT；人物经历部分可先听。",
    "outcome": "区分生成、表征与预测等不同目标，把研究判断转化成可追问的问题。",
    "guide": [
      "先听 01:58:30“表征的世界”，对应视觉与表示学习。",
      "再听 04:11:07“世界模型是什么？”，记录访谈使用的定义。",
      "结合 DiT 论文阅读，将作者的技术结果、个人经验与未来判断分别记录。"
    ],
    "task": "分别写出一个已在论文中验证的结果、一个访谈中的研究主张，以及你会查找的证据。",
    "url": "https://www.youtube.com/watch?v=rIwgZWzUKm8",
    "links": [
      [
        "官方小宇宙单集与章节",
        "https://www.xiaoyuzhoufm.com/episode/69b77577f8b8079bfa8eb837"
      ],
      [
        "张小珺官方 YouTube 频道",
        "https://www.youtube.com/@xiaojunpodcast"
      ],
      [
        "从“表征的世界”开始",
        "https://www.youtube.com/watch?v=rIwgZWzUKm8&t=7110s"
      ],
      [
        "从“世界模型是什么”开始",
        "https://www.youtube.com/watch?v=rIwgZWzUKm8&t=15067s"
      ]
    ],
    "lessons": [],
    "related": [
      "dit",
      "clip",
      "openvla",
      "whynot-danfei"
    ],
    "keywords": [
      "张小珺",
      "张小郡",
      "谢赛宁",
      "Saining Xie",
      "世界模型",
      "表征学习",
      "访谈"
    ],
    "topicPath": [
      "AI",
      "具身智能"
    ],
    "video": "rIwgZWzUKm8",
    "embeddable": true,
    "playerLabel": "张小珺商业访谈录 · 第 133 期",
    "access": "可在 YouTube 观看或在小宇宙收听；原站提供完整章节。",
    "format": "研究者访谈",
    "topics": [
      "视觉与多模态",
      "图像与视频生成"
    ]
  },
  {
    "id": "cv-bitter-lesson",
    "type": "blog",
    "title": "计算机视觉的苦涩教训",
    "original": "The flavor of the bitter lesson for computer vision",
    "author": "Vincent Sitzmann",
    "year": "2026",
    "topic": "视觉与多模态",
    "stage": "advanced",
    "level": "观点导读",
    "time": "研究观点 · 建议 25 分钟",
    "description": "从感知到行动的闭环出发，讨论视觉任务、显式 3D 表示与世界模型的未来。",
    "prereq": "先读 The Bitter Lesson；了解图像分类、3D 重建和机器人策略的大意即可。文中包含作者的预测与立场。",
    "outcome": "能够区分“完成视觉子任务”和“帮助智能体采取行动”，并识别论证中的假设。",
    "guide": [
      "先读开头与 How we arrived at today’s scope of computer vision，理解作者如何界定问题。",
      "再读感知—行动闭环与世界模型部分，关注数据不足和未解决问题。",
      "最后回看关于 3D 表示的预测；结合反方讨论，区分现有证据与未来推断。"
    ],
    "task": "选出文章中一个可检验的预测，写出什么实验结果会支持它，什么结果会让你修改判断。",
    "url": "https://www.vincentsitzmann.com/blog/bitter_lesson_of_cv/",
    "links": [
      [
        "另一种研究者视角 · Brown IVL",
        "https://ivl.cs.brown.edu/blogs/bittersweet_lesson_cv.html"
      ]
    ],
    "lessons": [],
    "related": [
      "bitter-lesson",
      "world-models",
      "xiaojun-saining",
      "pi0-intro"
    ],
    "keywords": [
      "Vincent Sitzmann",
      "计算机视觉",
      "苦涩教训",
      "世界模型",
      "空间智能",
      "具身智能",
      "3D",
      "感知行动"
    ],
    "topicPath": [
      "AI",
      "具身智能"
    ],
    "format": "研究观点",
    "topics": [
      "具身智能",
      "图像与视频生成"
    ]
  },
  {
    "id": "world-models",
    "type": "paper",
    "title": "World Models · 在想象的环境中学习",
    "original": "World Models",
    "author": "David Ha · Jürgen Schmidhuber",
    "year": "2018",
    "topic": "具身智能",
    "stage": "advanced",
    "level": "经典导读",
    "time": "交互论文 · 先看模型图与演示",
    "description": "通过视觉、记忆和控制三个组件，认识预测环境与学习行动之间的关系。",
    "prereq": "基础神经网络和强化学习中的状态、动作、奖励；第一遍先看图和演示，再按需补 VAE、RNN。",
    "outcome": "解释环境模型与策略的区别，以及在学到的环境中训练为何需要面对模型误差。",
    "guide": [
      "先试交互演示，再看 Vision、Memory、Controller 的结构图。",
      "沿一次交互写出观测、压缩表示、预测与动作之间的关系。",
      "再读梦境环境实验，关注策略利用模型缺陷的问题，不把视频生成直接等同于智能。"
    ],
    "task": "用三只方框画出 V、M、C，分别说明哪个负责表示观测、哪个预测变化、哪个选择动作。",
    "url": "https://worldmodels.github.io/",
    "links": [
      [
        "2018 World Models 原论文",
        "https://arxiv.org/abs/1803.10122"
      ],
      [
        "作者实验代码",
        "https://github.com/hardmaru/WorldModelsExperiments"
      ]
    ],
    "lessons": [],
    "related": [
      "cs285",
      "xiaojun-saining",
      "cv-bitter-lesson",
      "lstm"
    ],
    "keywords": [
      "World Models",
      "世界模型",
      "David Ha",
      "Jürgen Schmidhuber",
      "模型强化学习",
      "空间智能",
      "具身智能"
    ],
    "topicPath": [
      "AI",
      "具身智能"
    ],
    "access": "交互文章公开，原论文可在 arXiv 阅读；旧版实验环境可能需要适配，初学阶段以模型理解为主。",
    "format": "交互论文",
    "topics": [
      "强化学习",
      "图像与视频生成"
    ]
  },
{
  "id": "hf-agents",
  "type": "course",
  "title": "Hugging Face · 智能体入门",
  "original": "The Hugging Face Agents Course",
  "author": "Hugging Face",
  "year": "2025",
  "topic": "智能体与工具",
  "topics": [],
  "stage": "foundation",
  "level": "Python 与语言模型基础",
  "time": "先学 Unit 1",
  "description": "跟踪模型调用工具的完整过程，做一个能执行小任务的智能体。",
  "prereq": "会写 Python，理解语言模型的输入和输出。实践部分可能需要 Hugging Face 账号及外部模型服务。",
  "outcome": "区分模型、工具和运行程序的责任，完成一次可检查的工具调用。",
  "guide": [
    "先读 Unit 1，区分思考、行动、观察三个环节。",
    "跟踪一次工具调用的参数、返回值和失败处理。",
    "完成第一个智能体后，再选一个框架继续，不必同时学完三个框架。"
  ],
  "task": "为计算器工具写出输入、输出与失败条件，解释工具失败后程序应该如何处理。",
  "url": "https://huggingface.co/learn/agents-course/en/unit0/introduction",
  "links": [
    [
      "Unit 1",
      "https://huggingface.co/learn/agents-course/en/unit1/introduction"
    ],
    [
      "课程仓库",
      "https://github.com/huggingface/agents-course"
    ]
  ],
  "access": "教材公开阅读。课程仓库为 Apache-2.0；Hub 和 Spaces 实践需要账号，外部模型或服务可能收费，许可另行适用。",
  "lessons": [
    {
      "title": "Unit 1 · 智能体与工具调用",
      "url": "https://huggingface.co/learn/agents-course/en/unit1/introduction"
    }
  ],
  "related": [
    "hf-llm",
    "llm-agents",
    "evals"
  ]
},
{
  "id": "evals",
  "type": "blog",
  "title": "Your AI Product Needs Evals",
  "original": "Your AI Product Needs Evals",
  "author": "Hamel Husain",
  "year": "2024",
  "topic": "模型评估",
  "stage": "foundation",
  "level": "做过一个 LLM 小项目",
  "time": "建议 30 分钟",
  "description": "从失败案例出发，为语言模型应用建立可检查的质量标准。",
  "prereq": "用过 LLM，最好做过一个简单的问答或工具调用程序，不要求复杂数学。",
  "outcome": "为自己的应用定义测试样例和通过条件，区分模型能力与产品质量。",
  "guide": [
    "先读案例里的失败，写下什么样的回答算正确。",
    "读 Level 1、Level 2，理解日志与人工检查如何帮助建立评估。",
    "按自己的项目选读 RAG 部分；有真实用户以后再研究 A/B 测试。"
  ],
  "task": "给学习助手写 10 个测试问题及通过条件，覆盖错误前提、资料缺失和工具失败。",
  "url": "https://hamel.dev/blog/posts/evals/",
  "links": [],
  "access": "作者原文免费公开、无需登录；未标为开放转载许可。本文讨论 LLM 应用评估，不代表覆盖全部机器学习评估。",
  "lessons": [],
  "related": [
    "hf-agents",
    "recipe",
    "fsdl"
  ]
},
{
  "id": "fsdl",
  "type": "course",
  "title": "Full Stack Deep Learning · 从模型到应用",
  "original": "Full Stack Deep Learning — 2022 Course",
  "author": "Charles Frye · Sergey Karayev · Josh Tobin",
  "year": "2022",
  "topic": "AI 系统工程",
  "stage": "advanced",
  "level": "已完成深度学习入门",
  "time": "先选第 1、3、5 讲",
  "description": "把数据、实验、测试、部署和监控连接起来，构建可维护的 AI 应用。",
  "prereq": "学过一门深度学习课，熟悉 Python、Git 和 Unix；官方进一步建议约一年 Python 经历。",
  "outcome": "解释模型上线前后需要哪些检查，以及如何发现数据变化并回退。",
  "guide": [
    "从第 1 讲判断一个问题是否需要机器学习。",
    "选读第 3、5 讲，把数据、测试和应用需求联系起来。",
    "先理解部署与监控的责任；2022 年工具示例需对照当前官方文档运行。"
  ],
  "task": "为一个小模型画出数据、预测、测试、部署与监控流程，说明数据变化时怎样发现问题和回退。",
  "url": "https://fullstackdeeplearning.com/course/2022/",
  "links": [
    [
      "课程介绍与先修",
      "https://fullstackdeeplearning.com/course/2022/announcement/"
    ]
  ],
  "access": "官方讲座与实验资料免费公开。本站提供课程目录入口，未收录完整视频；不把所有视频、代码和依赖宣称为同一开源许可。",
  "lessons": [
    {
      "title": "2022 官方课程目录",
      "url": "https://fullstackdeeplearning.com/course/2022/"
    }
  ],
  "related": [
    "zero",
    "recipe",
    "evals"
  ]
},
{
  "id": "interpretability",
  "type": "blog",
  "title": "The Building Blocks of Interpretability",
  "original": "The Building Blocks of Interpretability",
  "author": "Chris Olah et al.",
  "year": "2018",
  "topic": "可解释性",
  "stage": "foundation",
  "level": "神经网络与 CNN 基础",
  "time": "建议先读隐藏层与特征可视化",
  "description": "用交互图理解隐藏层、特征与归因，并认识这些解释的局限。",
  "prereq": "理解神经网络的层、激活与图像分类；先了解 CNN 更容易阅读。",
  "outcome": "区分特征可视化和预测归因，知道直观图像不能直接证明模型可靠。",
  "guide": [
    "先看隐藏层与语义字典，观察模型表示了什么。",
    "区分检测到什么特征，以及什么影响了这一次预测。",
    "阅读可靠性与局限讨论，不把可视化结果当作安全证明。"
  ],
  "task": "解释为什么一个神经元看起来像狗耳朵检测器，仍不足以证明整个模型可靠。",
  "url": "https://distill.pub/2018/building-blocks/",
  "links": [],
  "access": "正文与交互图公开。原文文本和图解采用 CC BY 4.0，另注明的第三方图片除外；这是一篇可解释性导读，不是完整 AI 安全课。",
  "lessons": [],
  "related": [
    "cs231n",
    "backprop",
    "resnet"
  ]
}
];
