/**
 * Bilingual content for /blog/code-as-runtime-reference/
 * Direct, plain, idea-first research prose echoing the Sys0.5 interactive essay style.
 */

export const ESSAY_CONTENT = {
  zh: {
    pageTitle: "Code as Runtime Reference：从指导机器人到改善机器人自己做决定的方式 — Junqi Yang",
    breadcrumbBlog: "博客",
    breadcrumbKind: "研究随笔",
    date: "2026-12-29",
    readingTime: "约 8 分钟阅读",
    authorPrefix: "作者",
    authorName: "Junqi Yang",
    scopeBadge: "研究随笔 · Edge Intelligence / CaSE 思考笔记",
    title: "Code as Runtime Reference：从指导机器人到改善机器人自己做决定的方式",
    lead:
      "当通用基础模型与 Coding Agent 开始直接控制机器人，使用一个机器人与培养一个机器人之间的差别变得清晰起来。这篇文章记录我们在 Edge Intelligence / CaSE 研究中逐步收敛出的几个核心问题：如果底层动作策略保持冻结，通用模型如何从每局在线替机器人做决定，走向通过端侧运行时参考代码改善机器人自己做决定的方式；为什么物理世界里的经验并不是越多越好；以及代码与神经网络之间的分工为什么应当由活的回归测试动态重划。",
    tocHeading: "目录",
    toc: [
      { id: "sec-problem", label: "一、从指导到改善" },
      { id: "sec-bottomup", label: "二、自下而上的缺口" },
      { id: "sec-runtime-ref", label: "三、Code as Runtime Reference" },
      { id: "sec-dynamic-value", label: "四、经验的动态价值" },
      { id: "sec-spectrum", label: "五、代码与神经的边界" },
      { id: "sec-probing", label: "六、主动试探与外部护栏" },
      { id: "sec-takeaways", label: "小结与开放问题" },
      { id: "sec-refs", label: "参考线索" },
    ],
    glanceHeading: "核心命题",
    glanceStats: [
      { val: "Runtime Ref", label: "代码是冻结动作层旁的运行时参考，而非取代运动先验", accent: true },
      { val: "Bottom-Up", label: "从端侧缺什么计算出发，而非假设大脑说了就能落地" },
      { val: "Dynamic Value", label: "经验的价值会随使用它的上下层智能提升而改变", accent: true },
      { val: "Living Tests", label: "配对反例回归测试比某一代具体干预代码活得更久" },
    ],
    glanceJumpHeading: "交互图示",
    glanceJumps: [
      { href: "#hero-runtime-ref", label: "Hero · 延迟决策时间轴" },
      { href: "#fig-1", label: "Fig 1 · 三类缺口与持久化" },
      { href: "#fig-2", label: "Fig 2 · 动态价值与退役" },
      { href: "#fig-3", label: "Fig 3 · 代码–神经谱系" },
      { href: "#sec-probing", label: "Trace · 主动试探闭环" },
    ],
    hero: {
      kicker: "INTERACTIVE DIAGRAM · DELEGATING DECISIONS TO THE FUTURE",
      title: "把决定留到未来物理证据出现时：静态预设 vs. 云端轮询 vs. 运行时参考",
      scenarios: [
        { id: "pickup", label: "轻拿（出发架松动）" },
        { id: "place", label: "轻放（接收台易碎）" },
        { id: "lag", label: "未知执行滞后 (+25 步)" },
        { id: "contact", label: "接触振荡 / 倾倒风险" },
      ],
      modes: [
        { id: "static", label: "固定时间窗 / 静态参数" },
        { id: "cloud", label: "云端轮询 (>1.3s 往返)" },
        { id: "runtime", label: "Code as Runtime Reference (20 Hz)" },
      ],
      caption:
        "切换不同物理场景与决策位置，观察当决定下一步所需的关键证据在出发后才出现时，为什么运行时参考能在无事时保持沉默、在证据抵达时立即介入并在风险出现时立刻撤回。",
      hint: "点击切换场景与机制",
    },
    sec1: {
      heading: "一、问题起点：如果明天换了一个更聪明的大脑，机器人能多做对几件事？",
      paragraphs: [
        "2026 年底，具身智能正在同时被两股力量推着往前走。一边是 Robot-Use Agent 的迅速收敛：通用基础模型开始直接复用成熟的 Coding Agent 脚手架，通过极简、无特权信息的工具接口和 <code>Code Mode</code> 操控机器人，不再为每个物理任务从零搭一套专用控制栈。另一边，像 Jiayi Weng 在《<em>Beating Neural Nets with Code</em>》中展示的那样，前沿编码模型结合仿真反馈，甚至能把复杂控制蒸馏成极小的纯代码条件反射——例如一段 365 字节的灵巧手转笔程序。",
        "这两条线索合在一起，让我们回头审视一个比单次榜单分数更基础的问题：<strong>假设未来的机器人能够随时接入不断换代的通用基础模型，而机器人的相机、机械臂与底层动作生成策略一旦部署就很少重训，今天应当如何设计这两者之间的接口？</strong>",
        "在上一阶段的工作 <a href=\"../sys05-execution-gap/\">Sys0.5</a> 里，我们处理的是更靠近电机的一层：<em>计算解耦，智能协同</em>。当远端模型存在几百毫秒到一秒多的延迟时，端侧必须凭借本地 20 Hz 本体反馈守住物理执行主权。沿着同一条哲学再往上一层走，研究目标自然推进为<strong>计算解耦，智能协同成长</strong>：我们不试图用端侧小模型去和下一代基础模型比拼世界知识，也不去重做大规模底层运动预训练，而是研究如何让一台动作层冻结的机器人持续承接上层智能的进步，并把每一次外部帮助沉淀为自身更强的自主能力。",
        "考虑一个极日常的桌面搬运场景：机械臂要把同一个细长瓶子从出发架搬到接收台。昨天工位记录写着出发架松动，需要<strong>轻拿</strong>；今天接收托盘换成了易碎材质，需要<strong>轻放</strong>；其余阶段保持正常节奏。出发前的初始画面完全相同。更聪明的大脑一眼就能读懂两天的区别，但把这份判断落到动作上，立刻会遇到两道现实阻碍：",
        "第一，<strong>决定如何落实要求的关键物理证据，往往在上层说完话之后才出现。</strong>大脑出发前知道今天要轻放，却无法提前猜中机械臂将在未来第几帧抓稳抬起、又在第几帧进入下降接触——瓶子可能微滑、执行器可能滞后、策略采样节奏也会漂移。把时间窗写死会随物理变化错位；等机械臂动起来再跨网轮询云端模型（实测单次往返超过 1.3 秒，相当于 20 Hz 下的二十多步），最佳时机早已错过。",
        "第二，<strong>单次救场不等于持久能力。</strong>就算大模型今天一步步盯着画面把任务救回来，明天遇到类似物理变化依然要从头求助；反过来，如果把昨天替弱模型救场的激进规则盲目固化下来，明天换上一个本来就能独立规划成功的更强大脑时，这条旧规则反而可能在不该插手的地方强行接管，把原本能做对的任务弄坏。",
      ],
      callout:
        "整条研究线只围绕一个核心判断展开：<strong>一个更强的通用模型，不仅能替机器人做更好的决定，也能通过编写和修订端侧运行时代码，改善机器人自己做决定的方式</strong>；但由于经验的价值会随系统智能提升而改变，代码必须与同起点配对反例和活的回归测试绑定。",
    },
    sec2: {
      heading: "二、为什么必须自下而上：木桶效应与冻结动作层的三类缺口",
      beforeFig: [
        "研究初期，我们曾自然地站在大模型一侧思考：大模型已经这么强，它究竟应该对机器人编程什么？但在真实冻结动作策略上跑了几轮诊断之后，我们很快意识到这种自上而下的视角忽略了更直接的约束——<strong>木桶效应</strong>。",
        "<strong>外部指导的价值，不取决于上层输出包含多少智能，而取决于能力受限的端侧能把其中多少智能转化为可靠的物理行为。</strong>把问题翻转过来，起点就变成了自下而上的追问：<em>一个能力有限的端侧动作生成层，究竟缺少什么计算？</em>",
        "在这里，我们不把底层动作策略限定为某一种特定网络结构——无论是流匹配、扩散策略、世界-动作模型还是视觉-语言条件策略，它在系统里都承担同一个清晰职责：冻结的 <code>Action Generation Layer</code>，负责提供经过大规模训练习得的连续视觉-运动先验。跨越 0.45B、3B 与 7B 三档开源动作策略做完零泄漏闭环体检后，失败清晰地收束为三类缺口：",
      ],
      fig1: {
        kicker: "FIGURE 1 · BOTTOM-UP DIAGNOSIS & PERSISTENCE",
        title: "冻结动作层的三类机制缺口，以及一次指导后真正值得保存的对象",
        tabA: "三类能力缺口 (Bottom-Up)",
        tabB: "什么经验值得持久保存？",
        captionA:
          "基于 0.45B / 3B / 7B 三档冻结动作策略的诊断归类：扩大参数量解锁了表层同义改写，却没有自动解锁放慢速度或保持直立等物理方式控制；多分支采样余量取决于流匹配还是确定性回归头，而非单纯参数大小。悬浮或点击各节点查看诊断细节。",
        captionB:
          "对比五种跨局持久化对象：轨迹、标量参数、语言提示与单次结论在物体位置、动力学或任务意图变化后都会迅速失效；运行时程序保留的是在新物理条件下重新做决定的能力，而配对反例守住它的适用边界。",
      },
      afterFig: [
        "真实权重微调实验进一步标清了 <strong>Learn vs. Offload</strong> 的现实边界。我们在小样本微调对照中观察到：只要动到连续动作解码器，就容易损伤原有运动手感并拉低外部协同；冻住动作解码器、仅调视觉-语言接口并配对正常速度对比样本，确实能在已见任务上唤出慢速与直立控制，但放到未见任务上，硬塞进自然语言通道的物理修饰词仍会干扰紧凑模型的目标寻址。相反，把物理方式从文本通道拆出来、改走独立结构化通道或外部运行时控制，就能避开这种寻址耦合。",
      ],
      callout:
        "由此得到贯穿我们接口设计的一条基本公理：<strong>好的智能接口，今天应当说小模型听得懂、用得上的语言；明天应当帮助小模型拥有更丰富的能力语言。</strong>",
    },
    sec3: {
      heading: "三、为什么是 Code as Runtime Reference",
      paragraphs: [
        "讨论架构时，我们反复追问过一个问题：端侧已经有视觉感知、语言条件和连续动作神经网络，用代码取代自然语言显得无聊，用代码取代视觉又不合理——那在视觉、语言与神经网络之外，代码究竟应该站在什么位置？",
        "我们的定位很明确：<strong>Code as Missing Computation</strong>。代码不去取代视觉或连续运动先验，而是站在通用模型推理空间与端侧物理执行空间的交集上，哪里是端侧当前的计算短板，就在哪里补上一段可审计、可修订的轻量程序。更准确地说，我们主张将这段端侧程序定义为冻结动作层身旁的 <strong>Runtime Reference</strong>。",
        "刻意强调 <code>Runtime Reference</code> 这两个词，包含三层互相扣紧的设计边界：",
      ],
      pillars: [
        {
          kicker: "01 · DEFERRED DECISIONS",
          title: "把判断留到未来证据出现时",
          desc: "上层拥有工位规则与任务意图，端侧拥有 20–50 Hz 的实时本体与局部视觉。代码让上层一次性交出判断函数，等接近、抓稳或接触滑移的公开证据真正出现时，由端侧当场执行。",
        },
        {
          kicker: "02 · SILENT BY DEFAULT",
          title: "是参考，而非强行接管",
          desc: "冻结动作生成层本身具备宝贵的连续运动先验。只要底层策略自己能顺利完成，运行时参考就应当保持沉默；只在公开证据显示需要协助时按条件介入，一旦引发振荡或接触异常立刻撤回。",
        },
        {
          kicker: "03 · PERSIST THE DECISION RULE",
          title: "保存重新做决定的能力",
          desc: "轨迹在换位后失效，固定参数在滞后变化时漂移，单次结论在意图翻转后归零。应当持久保存的不是某一次的答案，而是在新物理条件下重新作出判断的程序，以及提醒何时不该照做的反例。",
        },
      ],
      afterPillars: [
        "这与 Jiayi Weng 把条件反射理解为“智能的 cache”高度共鸣：通用推理慢且昂贵，不应把每一次高频重复的物理判断都留在云端在线完成；把它编译为端侧可独立运行的参考程序，相当于将秒级推理沉淀为亚毫秒、零 token 消耗、且下一代模型仍能直接读懂和修改的本地能力。",
      ],
    },
    sec4: {
      heading: "四、经验的动态价值与活的回归测试",
      beforeFig: [
        "如果故事停在“让大模型写代码、不断往库里攒规则”，很快就会在真实物理环境里碰壁。我们在无特权仿真冷启动中观察到两条很清醒的负边界：第一，在开放几何接口上放任大模型自由重写整段 Python，哪怕提供反例，在零误伤门控下也很难稳定晋升；第二，把历史成功过的指令不带适用条件原样缓存到跨扰动场景，会引发大面积误伤。原因很简单：物理世界的接触后果不可逆，一条只管“救回当前失败”的单向修补，往往会把失败转移到另一种约束上。",
        "真正打通安全演化的关键，是把反馈从粗粒度的成败标签升级为<strong>同起点配对反例</strong>：在同一个物理起点上同时对照关闭程序与启用程序的后果，把挽回与误伤成对交给模型修订适用边界。在受控验证中，用配对反例修订出的运行时代码不仅反超了每局直接重问同一模型的表现、把上层调用压缩了一个多数量级，而且把换用更强独立大脑时的物理升级收益明显放大。",
        "但继续往跨模型代际走一步，我们遇到了整项研究中最关键的一条规律：<strong>经验的价值会随着使用它的智能系统而变化。</strong>",
      ],
      fig2: {
        kicker: "FIGURE 2 · DYNAMIC VALUE OF EXPERIENCE",
        title: "当上层大脑或底层动作层升级时，旧经验为何必须学会退让与退役",
        tabA: "上层升级 (U₀ → U₁) 与自动退让",
        tabB: "底层升级 (E₀ → E₁) 与选择性退役",
        captionA:
          "左：接口放大换脑红利取决于上层改对的场景与端侧可响应场景的对齐程度；右：为弱脑演化的激进规则若盲迁给强脑会产生过干预失配，而用同一套活反例回归测试逐条留一门控，可在不按模型名硬编码上限的前提下自动退让。",
        captionB:
          "当同家族底座从无记忆 pi0.5 升级为原生记忆增强 MME-VLA 时，模块化运行时代码依托同一套活回归测试自动退役过时的记忆规则 C_mem、保留跨代有效的高频物理护栏 C_phys；而黑盒非代码分类器则陷入全开误伤或全关失护的两难。",
      },
      afterFig: [
        "这把“经验积累”的重点从单一的规则库转向了另一项更耐久的资产：<strong>反例回归测试可以活得比某一代具体代码更久。</strong>今天它挡住会破坏旧能力的莽撞改动；明天换上更强的大脑，它客观决定哪条激进接管规则应当保持沉默；后天底座本身学会了记忆或更稳的技能，同一套测试又会在零重训的情况下告诉系统哪一段外置代码可以安全退役，而把真正跨代有效的物理护栏留下来。",
        "这也正面回答了为什么非得是模块化代码而不是直接拿同样特征训一个轻量分类器：在静态分布上，非代码黑盒未必输给代码；但一旦系统跨代演进，黑盒把不同职责耦合在同一组参数里，零重训迁移只能全开或全关，而模块化代码天然支持逐条审计、局部手术与选择性退役。",
      ],
    },
    sec5: {
      heading: "五、代码与神经网络的动态边界：对话纯代码学习与 RUA Code Mode",
      beforeFig: [
        "放回 2026 年底社区正在发生的两场讨论，我们所处的位置其实非常清晰：",
        "一端是以 Jiayi Weng《<em>Beating Neural Nets with Code</em>》为代表的<strong>纯代码启发式学习</strong>。它有力地证明了代码绝不只是玩具级的离散路由——借助仿真交互与无梯度搜索，编码模型可以直接把控制策略编译成极紧凑的原子代码。但拆解其前提同样能看清边界：它建立在白盒仿真与低维状态输入之上；一旦进入没有特权物体坐标的开放世界原始 RGB 场景，纯代码缺少大规模预训练神经网络带来的开放视觉-运动泛化能力。",
        "另一端是以腾讯混元 <strong>Hypa</strong> 及其 <code>Code Mode</code> 为代表的<strong>极简无特权 RUA 脚手架</strong>。它复用成熟的 Coding Agent 框架，让模型在单轮内写代码批量组织观测与动作调用，显著压缩了交互轮次与成本。沿着这条路继续往前，自然会浮现出两个下一阶段的核心问题：单局临时写出的代码如何跨越多次执行沉淀为可回归校验的共享经验；以及在运动目标接口之下、面对高频接触卡阻与动态扰动时，端侧如何维持低延迟闭环。",
      ],
      fig3: {
        kicker: "FIGURE 3 · DYNAMIC CODE–NEURAL SPECTRUM",
        title: "三级代码谱系与冻结神经动作层之间的动态边界",
        regimes: [
          { id: "whitebox", label: "白盒低维状态 (Heuristic Learning)" },
          { id: "hybrid", label: "无特权开放 RGB (CaSE Hybrid)" },
          { id: "future", label: "更强未来底座 (E₁+ 演化)" },
        ],
        caption:
          "切换三种系统设定，查看认知状态机 C_mem、高频物理护栏 C_phys、编译型原子基元 C_act 与神经动作层 E 之间的职责边界如何移动。核心主张不是非此即彼，而是让活的回归测试动态重划边界。",
      },
      afterFig: [
        "因此，我们不把端侧代码预设为“替代神经网络”或“极薄标签路由”中的任何一端，而是将其展开为冻结动作层 <code>E</code> 身旁的三级连续谱系：<code>C_mem</code> 负责跨时间状态机与按需查图编排，<code>C_phys</code> 负责 20 Hz 高频滞后补偿、静摩擦突破与接触证伪回滚，<code>C_act</code> 允许在低维精确原子子段（如按键、复位、卡阻脱困）直接输出动作并随后交回神经动作层 <code>E</code>。",
        "在合成机制上，为了避免大模型凭空硬猜物理阈值，我们采用清晰的两层分工：<strong>大模型负责编写可审计的算法拓扑与条件结构，连续阈值与控制参数交由验证集上的轻量无梯度校准去贴合真实物理</strong>，再按失败签名做单模块局部手术，彻底避开整库重写带来的逻辑遗忘。",
      ],
    },
    sec6: {
      heading: "六、当物理证据不会主动出现时：主动试探与 Harness, Not Handcuffs",
      beforeTrace: [
        "把 <code>Runtime Reference</code> 从跨局经验拉回单次执行之内，还有一个纯机器人原生的难题：<strong>如果机械臂发出动作后物体没有按预期移动，而仅靠被动等待新画面永远分不清病因，怎么办？</strong>",
        "同样的静止画面背后，可能藏着完全不同的隐藏状态：执行器滞后衰减（加大补偿即可救回）、接触几何卡阻（硬推只会破坏物体，必须卸载换位），或是已经落出底层动作策略的能力支撑边界（反复重推只是徒劳撞墙）。这时，端侧代码必须向前迈出一小步——用低风险的主动物理试探获取因果位移证据，在本地消化掉 20–50 Hz 的脏遥测；能本地脱困就安静完成，确认兜不住时才把浓缩后的最小因果诊断包上报给上层大脑。",
      ],
      trace: {
        title: "单局解剖 · 当等待无法分辨病因时的端侧主动试探与最小因果上报",
        tag: "基于 ManiSkill3 冻结 7B VLA 零混淆试探设计整理（净外力矩 ||F₁+F₂|| 消除夹爪内力）",
        cols: ["阶段", "公开物理现场", "被动等待 / 粗故障码", "主动试探 + 最小因果上报"],
        rows: [
          {
            t: "t₀",
            cue: "出发画面完全一致；动作发出后物体未产生预期位移",
            ow: "无法区分滞后、卡阻或越界；继续按原策略盲目重试",
            sys: "识别推进停滞，准备发起 2 步低风险有界试探",
          },
          {
            t: "t₀ + 1",
            cue: "施加小幅受限试探激励；观测净外力矩 ||F₁+F₂|| 与位移增量",
            ow: "缺少主动激励，重复把单帧画面或粗报错传给慢速云端",
            sys: "高冲量 + 零位移指向几何卡阻；低冲量 + 小位移指向滞后",
            alert: true,
          },
          {
            t: "t₀ + 2",
            cue: "依据实时因果响应分流",
            ow: "在接触卡阻下硬推引发碰撞违例，在越界工况下反复撞墙",
            sys: "滞后则本地小步补偿；卡阻则立即卸载回滚；越界则提前止损",
            alert: true,
          },
          {
            t: "受阻时",
            cue: "确认本地恢复失败或落出动作支撑边界",
            ow: "上传原始遥测堆或孤立单帧，上层难以判断物理变化率",
            sys: "仅回传 4 字段纯客观最小因果包：前后对比帧、激励与响应增量、安全余量、结构化选项",
          },
        ],
        foot:
          "设计原则：上层提供判断力，端侧参与决定什么问题值得问；避免把预设命名结论塞进上行包导致强模型盲从。",
      },
      afterTrace: [
        "沿着这条线再往前看，还会触及一个长期的工程与科学张力：物理冷启动迫使今天的系统使用紧凑、结构化的运行时接口，因为开放自由写 Python 极易撞上零退化回归门控。但我们很清楚，<strong>人为缩窄语法的手铐不是终极形态</strong>——基础编码模型越强，死板的手铐就越容易成为压死能力上限的瓶颈。",
        "因此，长期上我们更相信的原则是 <strong>Harness, Not Handcuffs</strong>：把纪律从“限制代码怎么写”转移到三道外部硬边界上。",
      ],
      frameworkBadge: "DESIGN PRINCIPLE · HARNESS, NOT HANDCUFFS",
      boundaries: [
        {
          title: "01 · 物理安全沙箱",
          desc: "只锁死硬件与物理红线（接触冲量、工作空间包络、急停与安全回滚兜底），保证任何探索不损毁设备，而不强行规定内部控制逻辑的写法。",
        },
        {
          title: "02 · 盲视野反作弊契约",
          desc: "彻底切断特权物体真值、任务词硬编码与早停时间泄漏，确保沉淀下来的经验是可迁移的物理与交互逻辑。",
        },
        {
          title: "03 · 活的回归测试与字典序可核验反馈",
          desc: "以安全零破坏为最高硬否决、不可伪造的因果物理位移为过程燃料、配对反例回归测试集为总闸门；守住这三道门，代码结构可随更强模型自由演进。",
        },
      ],
      bridgeLabel: "Long-Term Horizon · Edge Action Agent",
      bridgeDesc: "让机器人既能在熟悉的物理问题上越来越独立，又能把通用智能的新判断转化为真实的物理表现。",
    },
    takeaways: {
      heading: "小结与开放问题",
      items: [
        "<strong>从指导到改善：</strong>在底层动作策略冻结时，通用模型的价值不只在于每一步替机器人做决定，更在于把判断编译成端侧可复用的 <code>Runtime Reference</code>，改善机器人独立做决定的方式。",
        "<strong>自下而上的接口观：</strong>扩尺与纯文本微调都绕不开物理执行与寻址断层；好的接口必须先贴合今天受限端侧的真实能力边界，再随两端演进扩展能力语言。",
        "<strong>经验的价值随智能而变：</strong>单向修补会伤旧能力，弱脑规则会打断强脑规划；真正比某一代代码更持久的资产，是驱动自动退让与同底座退役的活反例回归测试集。",
        "<strong>动态边界而非二选一：</strong>在无特权开放视觉世界里，代码谱系（<code>C_mem</code> / <code>C_phys</code> / <code>C_act</code>）与冻结神经动作层互补共生，边界随模型升级而流动。",
      ],
      openHeading: "我们正在检验与仍在思考的三个开放问题",
      openIntro:
        "目前这条主线已完成前期跨尺度诊断、真实延迟下的本地编译对比、受控配对反例演化与独立上层放大验证，以及 ManiSkill3 冻结 7B VLA 上的主动试探探针；当前正推进 RoboMME 同底座受控退役（<code>pi0.5 → MME-VLA</code>）与纯代码边界探针。比起阶段性分数，更期待和同行一起探讨三件事：",
      openItems: [
        "<strong>无手铐进化的临界点：</strong>随着编码基座与过程可核验奖励变强，何时可以安全撤除结构化语法约束，让代理仅凭外部物理护栏长出更通用的探索与交接程序？",
        "<strong>无回档真机上的反例沉淀：</strong>真实物理世界没有仿真快照回档键，如何结合在线证伪回滚与低成本配对复位，在真机上积累干净可靠的回归测试集？",
        "<strong>可教性（Teachability）：</strong>除了为现有冻结策略编写更好的外置接口，下一代端侧动作模型自身应当如何训练，才能天生更容易被代码和通用大脑指导、核验与编程？",
      ],
    },
    refs: {
      heading: "相关工作与思考线索",
      items: [
        "Junqi Yang, Dongping Chen. <em>Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation</em>. <a href=\"https://arxiv.org/abs/2612.19876\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2612.19876</a>, 2026. (<a href=\"../sys05-execution-gap/\">Interactive Essay</a> · <a href=\"../../sys0.5/\">Project Page</a>)",
        "Jiayi Weng. <em>Beating Neural Nets with Code</em>. Heuristic learning and compiling executable code reflexes across games, vision, and dexterous manipulation, Dec 2026.",
        "Tencent Hunyuan Hypa Team. <em>Hypa: Scaling Agents to the Physical World</em>. Minimalist privilege-free 5-tool Robot-Use Agent harness, Code Mode, and AutoRoboTask, <a href=\"https://hy.tencent.com/research/hypa\" target=\"_blank\" rel=\"noopener noreferrer\">hy.tencent.com/research/hypa</a>, Dec 2026.",
        "Streaming & coding-agent Robot-Use Agents: <em>Skydive</em>, <em>StreamRUA</em>, <em>Kinex</em>, <em>X-Harness</em>, <em>Code as DAgger</em>, and <em>CoEvoDAgger</em>, 2026.",
        "Memory and physical benchmarks for frozen action layers: <em>RoboMME</em> (ICML 2026 Oral), <em>ManiSkill3</em>, and <em>LIBERO-PRO</em>.",
      ],
    },
  },

  en: {
    pageTitle: "Code as Runtime Reference: From Guiding Robots to Improving How They Act — Junqi Yang",
    breadcrumbBlog: "Blog",
    breadcrumbKind: "Research Essay",
    date: "2026-12-29",
    readingTime: "8 min read",
    authorPrefix: "By",
    authorName: "Junqi Yang",
    scopeBadge: "Research Note · Edge Intelligence / CaSE",
    title: "Code as Runtime Reference: From Guiding Robots to Improving How They Act",
    lead:
      "As general foundation models and coding agents begin operating physical robots directly, the gap between using a robot and improving a robot becomes sharp. This note lays out the core questions behind our Edge Intelligence / CaSE research: when an underlying action policy remains frozen, how can a smarter model move from making single-episode decisions for a robot to improving how the robot makes decisions on its own via executable runtime code — and why living regression tests outlive any single code patch.",
    tocHeading: "Contents",
    toc: [
      { id: "sec-problem", label: "1. Guiding to Improving" },
      { id: "sec-bottomup", label: "2. Bottom-Up Gaps" },
      { id: "sec-runtime-ref", label: "3. Runtime Reference" },
      { id: "sec-dynamic-value", label: "4. Dynamic Value" },
      { id: "sec-spectrum", label: "5. Code–Neural Boundary" },
      { id: "sec-probing", label: "6. Probing & Harness" },
      { id: "sec-takeaways", label: "Takeaways & Open Qs" },
      { id: "sec-refs", label: "References" },
    ],
    glanceHeading: "Core Ideas",
    glanceStats: [
      { val: "Runtime Ref", label: "Code as an on-device reference beside frozen policies, not a replacement", accent: true },
      { val: "Bottom-Up", label: "Start from what a bounded action layer lacks, not what a brain can say" },
      { val: "Dynamic Value", label: "The value of experience changes as upper and lower intelligence improve", accent: true },
      { val: "Living Tests", label: "Paired counterexample regression tests outlive individual patches" },
    ],
    glanceJumpHeading: "Interactive Figures",
    glanceJumps: [
      { href: "#hero-runtime-ref", label: "Hero · Deferred Decisions" },
      { href: "#fig-1", label: "Fig 1 · Gaps & Persistence" },
      { href: "#fig-2", label: "Fig 2 · Dynamic Value" },
      { href: "#fig-3", label: "Fig 3 · Code–Neural Split" },
      { href: "#sec-probing", label: "Trace · Active Probing" },
    ],
    hero: {
      kicker: "INTERACTIVE DIAGRAM · DELEGATING DECISIONS TO THE FUTURE",
      title: "Delegating Decisions to Future Evidence: Static vs. Cloud Polling vs. Runtime Reference",
      scenarios: [
        { id: "pickup", label: "Gentle Pickup (Loose Rack)" },
        { id: "place", label: "Gentle Placement (Fragile Tray)" },
        { id: "lag", label: "Unknown Actuator Lag (+25 ticks)" },
        { id: "contact", label: "Contact Oscillation / Tip Risk" },
      ],
      modes: [
        { id: "static", label: "Static Window / Fixed Param" },
        { id: "cloud", label: "Cloud Polling (>1.3s RTT)" },
        { id: "runtime", label: "Code as Runtime Reference (20 Hz)" },
      ],
      caption:
        "Switch physical scenarios and execution locations to inspect why static schedules miss shifted phases, cloud polling misses contact windows during >1.3 s round trips, and a local Runtime Reference stays silent when unperturbed yet intervenes or backs off immediately on live evidence.",
      hint: "Click scenarios & modes",
    },
    sec1: {
      heading: "1. The Starting Question: If a Smarter Brain Arrives Tomorrow, How Much Better Does Yesterday's Robot Act?",
      paragraphs: [
        "Late 2026 has brought two converging shifts in embodied AI. On one side, Robot-Use Agents are rapidly consolidating: general foundation models now reuse mature coding-agent harnesses and minimalist, privilege-free tool layers with <code>Code Mode</code> to pilot robots directly rather than rebuilding a separate robotics-only stack. On the other side, work like Jiayi Weng's <em>Beating Neural Nets with Code</em> shows that strong coding models paired with simulation feedback can distill complex control into remarkably small executable reflexes — down to a 365-byte dexterous pen-spinning program.",
        "Together, they sharpen a question that matters more than chasing a few points on one static benchmark: <strong>if future robots can continuously plug into stronger foundation models while their cameras, arms, and underlying action policies remain frozen in deployment, what should sit between them?</strong>",
        "In our previous work, <a href=\"../sys05-execution-gap/\">Sys0.5</a>, we studied the lower boundary under the motto <em>Decouple Computation, Coordinate Intelligence</em>: when remote models take hundreds of milliseconds or more, a local 20 Hz proprioceptive loop must retain physical execution sovereignty. Moving one layer up turns that philosophy into <strong>Decouple Computation, Co-evolve Intelligence</strong>. Rather than training a monolithic edge policy to compete with frontier models on world knowledge, we ask how a frozen physical body can keep inheriting upgrades from general intelligence while turning repeated external help into lasting local autonomy.",
        "Take a simple tabletop pick-and-place task: moving the same slender bottle from a rack to a tray. Yesterday's station log notes a loose rack, requiring a <strong>gentle pickup</strong>; today's log notes a fragile tray, requiring a <strong>gentle placement</strong>; all other phases should move at normal pace. The initial camera frame is identical on both days. A stronger foundation model immediately reads the difference, yet translating that judgment into action hits two walls:",
        "First, <strong>the physical evidence needed to execute the judgment arrives after the upper model finishes speaking.</strong> Knowing today requires a gentle placement before motion begins does not tell you which future frame the grasp will settle or descent will start — objects slip, actuators lag, and flow policies drift in tempo. Fixed timetables misalign under lag; polling a cloud model mid-motion (over 1.3 seconds median round-trip, roughly 28 ticks at 20 Hz) arrives after the contact window has already passed.",
        "Second, <strong>a single rescue does not equal lasting autonomy.</strong> Even if an upper model coaches the robot through today's trial step by step, tomorrow's perturbation starts from scratch. Worse, blindly freezing an aggressive rule that rescued a weak upper model can actively break plans when a stronger upper model takes over.",
      ],
      callout:
        "Our central thesis is simple: <strong>a stronger model can make better decisions for a robot; it can also improve how the robot makes decisions on its own</strong> by writing and revising executable runtime code. Yet because the value of experience changes as intelligence improves, that code must stay bound to same-start paired counterexamples and living regression tests.",
    },
    sec2: {
      heading: "2. Why Start Bottom-Up: The Barrel Effect and Three Capability Gaps",
      beforeFig: [
        "Early on, we approached the problem top-down: given how capable foundation models are becoming, <em>what should a foundation model program in a robot?</em> Running controlled diagnostics on real frozen policies quickly forced a reversal rooted in the <strong>Barrel Effect</strong>.",
        "<strong>The value of guidance depends not on how much intelligence an upper model outputs, but on how much of it a bounded edge policy can convert into reliable physical behavior.</strong> Flipping the subject turns the starting question bottom-up: <em>what does a bounded embodied model actually need to be programmed with?</em>",
        "We treat the underlying neural policy abstractly as a frozen <code>Action Generation Layer</code> — whether instantiated as flow matching, diffusion, a world-action model, or deterministic regression — whose job is providing continuous visuomotor priors. Across 0.45B, 3B, and 7B open-weight action policies, zero-leakage diagnostics cleanly separated failures into three distinct gaps:",
      ],
      fig1: {
        kicker: "FIGURE 1 · BOTTOM-UP DIAGNOSIS & PERSISTENCE",
        title: "Three Capability Gaps of a Frozen Action Layer, and What Should Persist",
        tabA: "Three Capability Gaps (Bottom-Up)",
        tabB: "What Should Persist?",
        captionA:
          "Diagnostic split across 0.45B / 3B / 7B frozen action layers: scaling parameters unlocks surface paraphrasing but does not automatically unlock physical manner control (slow / upright); multi-branch sampling headroom depends on flow-matching vs. deterministic decoding rather than size alone. Hover or click nodes to inspect.",
        captionB:
          "Comparing five persistence candidates: trajectories, fixed scalars, language prompts, and single-shot answers break when poses, dynamics, or intents change. Runtime code preserves the ability to decide again under new physical conditions, while paired counterexamples guard its boundaries.",
      },
      afterFig: [
        "Controlled weight fine-tuning experiments sharpened the <strong>Learn vs. Offload</strong> boundary. Updating the continuous action decoder on small rescue batches degraded motor fluency and hurt synergy with external logic; freezing the action decoder and tuning only the vision-language interface with contrastive normal-speed pairs did unlock conditional slow and upright control on seen tasks, yet stuffing physical modifiers into the natural-language channel still triggered target-addressing drift on unseen tasks. Separating physical modulation into a structured control channel or external runtime logic avoids that coupling altogether.",
      ],
      callout:
        "This leads to the interface axiom behind our work: <strong>a good interface should speak the language of the small model today, and expand that language tomorrow.</strong>",
    },
    sec3: {
      heading: "3. Why Code as Runtime Reference",
      paragraphs: [
        "We repeatedly pressed ourselves on one architectural question: given vision encoders, language conditioning, and continuous neural action policies, replacing language with code is dull and replacing vision with code makes little sense — so where exactly does code belong?",
        "Our answer is <strong>Code as Missing Computation</strong>: wherever the edge model falls short, program the missing computation. Sitting at the intersection of the foundation model's reasoning space and the robot's execution space, code neither replaces neural visuomotor priors nor acts as a thin synonym wrapper. We formulate it as a <strong>Code as Runtime Reference</strong> running beside the frozen action generation layer.",
        "Calling it a <code>Runtime Reference</code> encodes three deliberate design commitments:",
      ],
      pillars: [
        {
          kicker: "01 · DEFERRED DECISIONS",
          title: "Delegating Decisions to the Future",
          desc: "The upper model holds task intent and station rules; the edge holds live 20–50 Hz proprioception and local vision. Code lets the upper model hand down a decision function once, evaluated locally the millisecond physical evidence arrives.",
        },
        {
          kicker: "02 · SILENT BY DEFAULT",
          title: "A Reference, Not a Takeover",
          desc: "A frozen action layer already carries rich continuous visuomotor priors. When the base policy succeeds on its own, the runtime reference stays silent — intervening only on public evidence of need and backing off immediately if oscillation or contact risk spikes.",
        },
        {
          kicker: "03 · PERSIST THE DECISION RULE",
          title: "Keep the Ability to Decide Again",
          desc: "Trajectories break on pose shifts; fixed scalars drift with lag; single-shot conclusions fail when intent flips. What should persist is not yesterday's answer, but the ability to make the decision again under new physical conditions — alongside counterexamples marking when not to act.",
        },
      ],
      afterPillars: [
        "This echoes Jiayi Weng's framing of reflexes as a cache of intelligence: slow, expensive reasoning should not repeat at every physical tick. Compiling recurring judgment into a lightweight local reference turns second-scale reasoning into sub-millisecond, zero-token, human- and model-auditable runtime logic.",
      ],
    },
    sec4: {
      heading: "4. The Dynamic Value of Experience and Living Regression Tests",
      beforeFig: [
        "Stopping at \"have an LLM write code and accumulate a skill library\" collides quickly with physical reality. Two sobering cold-start boundaries showed up early in privilege-free simulation: unconstrained free-form Python rewriting failed to clear zero-regression gating across repeated rounds, and naively caching past winning commands caused widespread damage under perturbations. Physical contact is irreversible — a one-sided fix that rescues one failure routinely pushes the failure into another constraint.",
        "What unlocks safe revision is replacing coarse pass/fail labels with <strong>same-start paired counterexamples</strong>: comparing execution from the exact same physical state with the code off versus on, handing both rescued and damaged episodes back to revise applicability boundaries. In controlled tests on frozen policies, paired-counterexample revision outperformed per-episode re-querying of the same model while reducing LLM calls by more than an order of magnitude, and amplified physical gains when paired with stronger independent upper models.",
        "Looking across model generations exposed a deeper, more general law: <strong>the value of experience changes as intelligence improves.</strong>",
      ],
      fig2: {
        kicker: "FIGURE 2 · DYNAMIC VALUE OF EXPERIENCE",
        title: "Why Old Experience Must Abstain or Retire as Upper Brains and Action Layers Improve",
        tabA: "Upper Brain Upgrade (U₀ → U₁)",
        tabB: "Action Layer Upgrade (E₀ → E₁)",
        captionA:
          "Left: upgrade payoff depends on how well the tasks an improved brain newly solves align with the physical situations the interface can execute reliably. Right: aggressive rescue rules evolved for a weak brain can over-intervene on a strong brain; replaying living regression tests per rule enables automatic abstention without hardcoding caps by model name.",
        captionB:
          "When upgrading a same-family policy from memoryless pi0.5 to native-memory MME-VLA, modular runtime code paired with living tests selectively retires obsolete memory rules (C_mem) while retaining high-frequency physical guards (C_phys). A coupled non-code black box faces an all-on interference vs. all-off vulnerability trap.",
      },
      afterFig: [
        "This shifts what the lasting asset actually is: <strong>the tests can outlive the intervention.</strong> Today, paired counterexample tests block unsafe edits; tomorrow, when a stronger upper model arrives, the same tests identify aggressive rules that should stand down; later, when the underlying action policy gains native memory or stronger skills, the same tests retire obsolete code modules without retraining while keeping cross-generation physical safety guards intact.",
        "It also answers why modular code matters beyond fitting a small classifier on the same features. On a stationary distribution, a black-box classifier can be competitive; across model upgrades, its parameters entangle obsolete cognitive logic with still-essential physical guards, leaving zero-retrain transfer stuck between all-on interference and all-off fragility.",
      ],
    },
    sec5: {
      heading: "5. The Dynamic Boundary Between Code and Neural Policies",
      beforeFig: [
        "Two contemporary threads frame our exact design space:",
        "On one side sits <strong>pure-code heuristic learning</strong>, exemplified by Jiayi Weng's <em>Beating Neural Nets with Code</em>. It demonstrates vividly that code is far more than thin routing glue — paired with simulation rollouts and gradient-free search, coding models can compile compact, ultra-fast control reflexes directly. At the same time, its assumptions reveal the boundary: white-box simulators and low-dimensional physical states. In open-world raw RGB manipulation without privileged object poses, pure code lacks the visuomotor generalization of pretrained neural policies.",
        "On the other side sits <strong>minimalist privilege-free Robot-Use Agent harnesses</strong>, exemplified by Tencent Hunyuan's <strong>Hypa</strong> and its <code>Code Mode</code>. By reusing coding-agent scaffolds over a minimal five-tool bridge, a model writes single-turn scripts batching perception checks and motion commands, sharply cutting turns and cost. Pushing that paradigm forward naturally raises two next-stage questions: how per-episode scripts turn into reusable, regression-tested shared experience across runs, and how high-frequency contact recovery operates beneath the <code>/act</code> motion-target boundary.",
      ],
      fig3: {
        kicker: "FIGURE 3 · DYNAMIC CODE–NEURAL SPECTRUM",
        title: "A Three-Tier Code Spectrum Beside a Frozen Neural Action Layer",
        regimes: [
          { id: "whitebox", label: "White-Box Low-Dim (Heuristic Learning)" },
          { id: "hybrid", label: "Privilege-Free Open RGB (CaSE Hybrid)" },
          { id: "future", label: "Stronger Future Backbone (E₁+)" },
        ],
        caption:
          "Switch operating regimes to inspect how responsibilities shift across stateful memory (C_mem), high-frequency physical guards (C_phys), compiled atomic motion primitives (C_act), and the neural action layer (E). The boundary is redrawn dynamically by living tests rather than hardcoded.",
      },
      afterFig: [
        "Rather than treating code as either replacing neural policies or acting as a trivial discrete router, we organize runtime code beside a frozen action layer <code>E</code> along a three-tier spectrum: <code>C_mem</code> handles stateful temporal memory and event-triggered orchestration; <code>C_phys</code> handles 20 Hz lag compensation, stiction breakaway, and contact rollback; and <code>C_act</code> compiles atomic motion primitives for precise low-dimensional subphases (pressing buttons, resets, unjamming) before seamlessly handing control back to <code>E</code> for open-world visual grasping.",
        "To prevent LLMs from guessing fragile physical thresholds blindly, synthesis splits cleanly into two levels: <strong>the LLM writes auditable algorithmic structure, while lightweight gradient-free calibration on validation rollouts tunes continuous thresholds</strong>, followed by counterexample-localized single-module surgery so existing capabilities never regress.",
      ],
    },
    sec6: {
      heading: "6. When Physical Evidence Does Not Arrive Passively: Active Probing and Harness, Not Handcuffs",
      beforeTrace: [
        "Pushing <code>Runtime Reference</code> inside a single episode raises a distinctly physical question: <strong>what if the robot has to act to obtain the evidence it needs to act correctly?</strong>",
        "When the arm stalls with identical initial images, passive waiting cannot tell actuator lag (recoverable with bounded gain) apart from a geometric contact jam (pushing harder damages the object; must unload and re-approach) or a hard support limit (repeated retries waste budget and collide). Extending runtime code with low-risk active physical probing lets the edge digest noisy 20–50 Hz telemetry locally — recovering quietly when possible, and escalating only a compact, objective causal blocked pack upward when genuinely stuck.",
      ],
      trace: {
        title: "Episode Anatomy · Active Physical Probing and Minimal Causal Escalation",
        tag: "Grounded in zero-confound ManiSkill3 frozen 7B VLA probes (net external impulse ||F₁+F₂|| cancels internal pinch)",
        cols: ["Phase", "Public Physical State", "Passive Wait / Coarse Code", "Active Probe + Minimal Escalation"],
        rows: [
          {
            t: "t₀",
            cue: "Identical initial RGB; commanded motion yields no expected object displacement",
            ow: "Cannot separate lag, contact jam, or support limit; retries blindly",
            sys: "Detects stall; prepares a bounded 2-step low-risk probe",
          },
          {
            t: "t₀ + 1",
            cue: "Applies small bounded excitation; reads net external impulse ||F₁+F₂|| and delta pose",
            ow: "No active excitation; repeatedly sends single frames or coarse error strings to cloud",
            sys: "High external impulse + zero motion isolates jam; low impulse + partial motion isolates lag",
            alert: true,
          },
          {
            t: "t₀ + 2",
            cue: "Branches on live causal physical response",
            ow: "Forces through contact jams (violations) or bangs walls under support limits",
            sys: "Compensates lag locally; unloads & backs off on jam; halts early on support limit",
            alert: true,
          },
          {
            t: "Blocked",
            cue: "Local recovery exhausted or outside policy support",
            ow: "Dumps raw telemetry or an isolated frame; upper VLM lacks motion-rate context",
            sys: "Escalates a 4-field objective causal pack: before/after frames, excitation-response deltas, safety headroom, structured choices",
          },
        ],
        foot:
          "Design principle: the upper model supplies judgment while the edge helps decide what question is worth asking — omitting pre-baked causal labels so strong VLMs reason over objective evidence.",
      },
      afterTrace: [
        "This points directly to a long-term tension we keep revisiting: physical cold start currently requires compact structured interfaces because open-ended Python struggles against zero-regression gates. Yet <strong>tight syntax handcuffs are a pragmatic starting compromise, not the end state</strong> — as coding foundation models improve, rigid handcuffs cap the ceiling.",
        "Over the long run, the principle we trust is <strong>Harness, Not Handcuffs</strong>: shift discipline away from restricting how code is written and onto three external boundaries.",
      ],
      frameworkBadge: "DESIGN PRINCIPLE · HARNESS, NOT HANDCUFFS",
      boundaries: [
        {
          title: "01 · Runtime Safety Sandbox",
          desc: "Enforce hard physical invariants (impulse limits, workspace envelopes, emergency stop and safe rollback) so exploration never damages hardware, without dictating internal logic.",
        },
        {
          title: "02 · Blind Anti-Cheat Contract",
          desc: "Block privileged simulator object poses, task-name hardcoding, and early-termination leaks so evolved code captures transferable physical and interaction logic.",
        },
        {
          title: "03 · Living Regression Tests & Lexicographic Feedback",
          desc: "Rank zero physical damage first, unfakeable causal object displacement second, and paired counterexample regression tests as the final admission gate — leaving the ceiling open as coding models scale.",
        },
      ],
      bridgeLabel: "Long-Term Horizon · Edge Action Agent",
      bridgeDesc: "More autonomous in execution. More responsive to intelligence.",
    },
    takeaways: {
      heading: "Takeaways & Open Questions",
      items: [
        "<strong>From guiding to improving:</strong> When underlying action policies are frozen, foundation models do more than decide step by step — they can compile judgment into a reusable <code>Runtime Reference</code> that improves how the robot acts on its own.",
        "<strong>Bottom-up interface design:</strong> Neither scaling policy size nor stuffing constraints into text bypasses physical execution and addressing gaps; interfaces must speak the small model's language today while expanding it tomorrow.",
        "<strong>Experience has dynamic value:</strong> One-sided patches hurt prior wins and weak-brain rules disrupt strong brains; the asset that endures across generations is the living paired-counterexample test suite driving abstention and retirement.",
        "<strong>A moving code–neural boundary:</strong> In privilege-free RGB manipulation, a three-tier code spectrum (<code>C_mem</code> / <code>C_phys</code> / <code>C_act</code>) complements frozen neural policies, with living tests redrawing boundaries as models improve.",
      ],
      openHeading: "Three Open Questions We Are Exploring",
      openIntro:
        "We have completed cross-scale capability diagnostics, real-latency local compilation comparisons, controlled counterexample revision and independent upper-model amplification, and zero-confound active probing on frozen 7B VLAs in ManiSkill3; ongoing work evaluates controlled same-backbone retirement (<code>pi0.5 → MME-VLA</code>) and pure-code boundary probes on RoboMME. More than interim scores, three open questions are what I am most excited to discuss:",
      openItems: [
        "<strong>The unhandcuffed tipping point:</strong> As coding models and verifiable process rewards improve, when can syntax constraints be lifted so agents evolve rich probing and handoff routines purely behind external physical harnesses?",
        "<strong>Snapshot-free counterexamples on real robots:</strong> Physical hardware has no rewind button; how cleanly can online falsification rollbacks plus low-cost paired resets build living regression suites in the real world?",
        "<strong>Teachability:</strong> Beyond writing better external interfaces for today's frozen policies, how should future edge action models themselves be trained so they are natively easier to guide, verify, and program with code?",
      ],
    },
    refs: {
      heading: "Related Threads & References",
      items: [
        "Junqi Yang, Dongping Chen. <em>Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation</em>. <a href=\"https://arxiv.org/abs/2612.19876\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2612.19876</a>, 2026. (<a href=\"../sys05-execution-gap/\">Interactive Essay</a> · <a href=\"../../sys0.5/\">Project Page</a>)",
        "Jiayi Weng. <em>Beating Neural Nets with Code</em>. Heuristic learning and compiling executable code reflexes across games, vision, and dexterous manipulation, Dec 2026.",
        "Tencent Hunyuan Hypa Team. <em>Hypa: Scaling Agents to the Physical World</em>. Minimalist privilege-free 5-tool Robot-Use Agent harness, Code Mode, and AutoRoboTask, <a href=\"https://hy.tencent.com/research/hypa\" target=\"_blank\" rel=\"noopener noreferrer\">hy.tencent.com/research/hypa</a>, Dec 2026.",
        "Streaming & coding-agent Robot-Use Agents: <em>Skydive</em>, <em>StreamRUA</em>, <em>Kinex</em>, <em>X-Harness</em>, <em>Code as DAgger</em>, and <em>CoEvoDAgger</em>, 2026.",
        "Memory and physical benchmarks for frozen action layers: <em>RoboMME</em> (ICML 2026 Oral), <em>ManiSkill3</em>, and <em>LIBERO-PRO</em>.",
      ],
    },
  },
};
