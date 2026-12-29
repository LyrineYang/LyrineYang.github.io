/**
 * Bilingual content for /blog/code-as-runtime-reference/
 * Direct, idiomatic research prose — no translationese, clear logical transitions,
 * idea-first with crisp, low-density interactive visuals.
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
      "当通用基础模型与 Coding Agent 开始直接操控机器人，“使用机器人”和“培养机器人”之间的差别就浮出了水面。这篇文章梳理了我们在 Edge Intelligence / CaSE 里一直在追问的几个核心问题：如果底层动作策略保持冻结，更强的通用模型如何不只是替机器人做一次决定，而是通过端侧运行时参考代码改善它自己做决定的方式；为什么物理世界里经验并不是越攒越多就好；以及代码与神经网络之间的边界应当如何随着系统变强动态移动。",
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
      { val: "Bottom-Up", label: "先看端侧缺什么计算，再决定上层该给什么指导" },
      { val: "Dynamic Value", label: "经验值不值钱，取决于用它的上下层系统有多强", accent: true },
      { val: "Test Suite", label: "具体代码早晚会迭代退场，反例测试集才是跨代资产" },
    ],
    glanceJumpHeading: "交互图示",
    glanceJumps: [
      { href: "#hero-runtime-ref", label: "Hero · 现场决策时间轴" },
      { href: "#fig-1", label: "Fig 1 · 三类缺口与持久化" },
      { href: "#fig-2", label: "Fig 2 · 动态价值与退役" },
      { href: "#fig-3", label: "Fig 3 · 代码–神经边界" },
      { href: "#sec-probing", label: "Trace · 主动试探闭环" },
    ],
    hero: {
      kicker: "INTERACTIVE DIAGRAM · DEFERRED PHYSICAL DECISIONS",
      title: "把判断留到现场证据出现时：静态预设 vs. 云端轮询 vs. 运行时参考",
      scenarios: [
        { id: "pickup", label: "轻拿（出发架松动）" },
        { id: "place", label: "轻放（托盘易碎）" },
        { id: "lag", label: "执行滞后 (+25 步)" },
        { id: "contact", label: "接触振荡 / 倾倒" },
      ],
      modes: [
        { id: "static", label: "固定时间窗" },
        { id: "cloud", label: "云端轮询 (>1.3s)" },
        { id: "runtime", label: "Runtime Reference (20 Hz)" },
      ],
      caption:
        "切换场景与决策方式：当决定下一步的物理证据在出发后才出现，运行时参考在无事时保持沉默、在证据到达时介入，遇险立刻撤回。",
      hint: "点击切换",
    },
    sec1: {
      heading: "一、问题起点：如果明天换了一个更聪明的大脑，机器人能多做对几件事？",
      paragraphs: [
        "2026 年底，具身智能正被两股非常清晰的力量往前推。一边是 Robot-Use Agent 的迅速收敛：通用大模型开始直接复用 Coding Agent 的脚手架，通过极简、无特权信息的工具接口和 <code>Code Mode</code> 操控机器人，不再为每个物理任务从零搭一套专用控制栈。另一边，像 Jiayi Weng 在《<em>Beating Neural Nets with Code</em>》里展示的那样，前沿编码模型结合仿真反馈，甚至能把复杂控制蒸馏成极小的纯代码条件反射——比如一段 365 字节的灵巧手转笔程序。",
        "这两条线索合在一起，让我们回头面对一个比单次刷榜更本质的问题：<strong>如果未来的机器人可以随时接入不断升级的通用基础模型，而它的相机、机械臂与底层动作策略一旦部署就很少重训，今天我们该在两者之间放一个怎样的接口？</strong>",
        "在上一阶段的工作 <a href=\"../sys05-execution-gap/\">Sys0.5</a> 里，我们处理的是更靠近电机的一层：<em>计算解耦，智能协同</em>。当远端模型有几百毫秒甚至一秒多的延迟时，端侧要靠本地 20 Hz 本体反馈守住物理执行主权。顺着同一条思路往上一层走，目标自然变成<strong>计算解耦，智能协同成长</strong>：我们不去和下一代基础模型拼世界知识，也不重做大规模底层运动预训练，而是研究如何让一台动作层冻结的机器人持续吃下上层智能的升级红利，并把每一次外部帮助沉淀成自己的自主能力。",
        "设想一个很普通的桌面搬运任务：机械臂要把同一个细长瓶子从出发架搬到接收台。昨天工位记录写着出发架松动，需要<strong>轻拿</strong>；今天接收托盘换成了易碎材质，需要<strong>轻放</strong>；其余阶段保持正常节奏。出发前的初始画面完全一样。更聪明的大脑一眼就能分辨出两天的区别，但想把这份判断落成真实动作，立刻会撞上两堵墙：",
        "第一，<strong>决定怎么落实要求的关键证据，往往在上层说完话之后才出现。</strong>大脑出发前知道今天要轻放，但不可能提前猜中机械臂将在未来第几帧抓稳抬起、又在第几帧开始下降接触——瓶子会微滑、执行器会滞后、策略采样节奏也会漂移。提前写死时间窗会全面错位；等机械臂动起来再跨网轮询云端模型（实测单次往返超 1.3 秒，相当于 20 Hz 下的二十多步），最佳时机早就过去了。",
        "第二，<strong>救回一次不等于拥有持久能力。</strong>哪怕大模型今天盯着画面一步步把机器人扶过了关，明天遇到类似物理变化还是得重头求助；反过来，如果把昨天替弱模型救场的一条激进规则盲目固定下来，明天换上一个本来就能独立走通的更强大脑时，旧规则反而会在不该插手的地方强行接管，把原本能做对的任务弄坏。",
      ],
      callout:
        "整项研究只押注一个判断：<strong>更强的通用模型不只替机器人做决定，也能通过编写和修订端侧运行时代码，改善机器人自己做决定的方式</strong>；同时，经验的价值会随系统变强而变化，因此代码必须与同起点配对反例和回归测试集绑定在一起。",
    },
    sec2: {
      heading: "二、为什么必须自下而上：木桶效应与冻结动作层的三类缺口",
      beforeFig: [
        "一开始，我们也习惯站在大模型一侧采用自上而下的视角：大模型这么强，它究竟应该对机器人编程什么？但在真实冻结策略上做过几轮实验后，一个更现实的约束把我们的视角彻底翻了过来——<strong>木桶效应</strong>。",
        "<strong>外部指导有没有价值，不取决于上层输出里包含多少智能，而取决于能力受限的端侧能把其中多少转化为真实动作。</strong>于是起点变成了自下而上的追问：<em>一个能力有限的端侧动作层，究竟缺少什么计算？</em>",
        "这里我们把底层神经网络统一抽象为冻结的 <code>Action Generation Layer</code>——不管是流匹配、扩散策略、世界-动作模型还是确定性回归，它的职责都是提供连续视觉-运动先验。在 0.45B、3B 和 7B 三档开源动作策略上做完零泄漏闭环体检后，失败原因清晰地落成三类缺口：",
      ],
      fig1: {
        kicker: "FIGURE 1 · BOTTOM-UP GAPS & PERSISTENCE",
        title: "冻结动作层的三类缺口，以及一次指导后真正值得存下来的东西",
        tabA: "三类能力缺口",
        tabB: "什么值得持久保存？",
        captionA:
          "悬浮或点击三个模块查看诊断细节：把策略做大解锁了表层改写，但没自动解锁物理方式控制；多分支潜能取决于解码头架构（流匹配 vs. 回归）而非单纯参数规模。",
        captionB:
          "实心圆点代表跨条件稳健，空心圆环代表容易失效。悬浮每行查看具体失效原因。",
      },
      afterFig: [
        "真实权重微调实验帮我们进一步划清了<strong>该学进权重还是该留在外部</strong>的边界。小样本微调一旦动到连续动作解码器，就会破坏原有运动手感；冻住动作解码器、只调视觉-语言接口并配对正常速度对比样本，虽能在已见任务上教会慢速和直立，但放到未见任务上，塞进自然语言通道的物理修饰词仍会干扰紧凑模型的目标定位。把物理调制从文本通道拆出来、改走独立结构化通道或外部运行时控制，就能避开这种干扰。",
      ],
      callout:
        "这引出了一条贯穿我们接口设计的基本原则：<strong>好的智能接口，今天要说小模型听得懂、用得上的语言；明天则要帮小模型拥有更丰富的能力语言。</strong>",
    },
    sec3: {
      heading: "三、为什么是 Code as Runtime Reference",
      paragraphs: [
        "讨论系统架构时，我们反复问过自己一个问题：端侧已经有视觉感知、语言条件和连续动作神经网络，用代码取代自然语言很无聊，用代码取代视觉又不合理——那在视觉、语言与神经网络之外，代码究竟该站在什么位置？",
        "我们的答案是 <strong>Code as Missing Computation</strong>。代码不去替代视觉或连续运动先验，而是站在通用模型推理空间与端侧物理执行空间的交集上，端侧缺哪一块计算，就用一段清晰、可修订的小程序补哪一块。具体来说，我们将这段代码定位为冻结动作层身旁的 <strong>Runtime Reference</strong>。",
        "刻意用 <code>Runtime Reference</code> 这个称呼，代表三层设计边界：",
      ],
      pillars: [
        {
          kicker: "01 · 现场再决策",
          title: "把判断留到证据出现时",
          desc: "上层懂工位规则和任务意图，端侧握有 20–50 Hz 的实时本体与局部画面。代码让上层一次性交出判断函数，等接近、抓稳或接触滑移的公开信号真正出现时，由端侧当场执行。",
        },
        {
          kicker: "02 · 默认保持沉默",
          title: "是参考，而非强行接管",
          desc: "冻结动作层本身已经学到了丰富的连续运动先验。底层策略自己能顺利做完时，运行时参考应当完全沉默；只在公开证据表明需要协助时按条件介入，一旦引发振荡或碰撞苗头立刻撤回。",
        },
        {
          kicker: "03 · 存逻辑不存答案",
          title: "保留重新做决定的能力",
          desc: "轨迹换个位置就废，固定参数遇到滞后就漂，单次结论意图一翻就错。真正该存下来的不是上一次用过的答案，而是换个场景还能重新判断一遍的程序，以及标明何时不该照做的反例。",
        },
      ],
      afterPillars: [
        "这与 Jiayi Weng 把条件反射比作“智能的 cache”很契合：慢且贵的通用推理不该在每个控制周期反复调用；把它编译成端侧可独立运行的参考程序，相当于将秒级推理沉淀为亚毫秒、零 token 开销，且下一代大模型依然能直接读懂和修改的本地逻辑。",
      ],
    },
    sec4: {
      heading: "四、经验的动态价值与跨代留存的回归测试",
      beforeFig: [
        "如果只停留在“让大模型不断写代码、往技能库里攒规则”，很快就会在物理世界里撞墙。我们在不暴露仿真真值的冷启动实验里踩过两个很实在的坑：第一，在开放几何接口上放任模型自由重写整段 Python，哪怕给了反例，在零误伤门控下也很难晋升；第二，把过去成功的指令原样缓存复用到跨扰动场景，会引发大面积误伤。原因很直接——物理接触不可逆，一条只管救回当前失败的单向补丁，常常会把问题转移到另一条约束上。",
        "真正打通安全修订的信号，不是粗粒度的成败标签，而是<strong>同起点配对反例</strong>：从完全相同的物理起点出发，对照关闭程序与启用程序的后果，把救回与误伤成对交给模型收缩适用条件。在受控测试中，经配对反例修订的运行时代码反超了每局直接重问同一模型的表现、把上层调用压低了一个多数量级，并明显放大了换用更强独立大脑时的物理升级收益。",
        "再往跨代演进走一步，我们碰到了整项研究里最核心的一条规律：<strong>同一条经验值不值钱，取决于用它的系统有多强。</strong>",
      ],
      fig2: {
        kicker: "FIGURE 2 · DYNAMIC VALUE OF EXPERIENCE",
        title: "上层大脑或底层动作层升级后，旧经验为何必须学会退让与退役",
        tabA: "上层升级 (U₀ → U₁)",
        tabB: "底层升级 (E₀ → E₁)",
        captionA:
          "左：换脑收益取决于强脑改对的场景与接口杠杆是否对齐；右：弱脑规则盲迁给强脑会引发过干预，按回归测试逐条留一门控则可自动退让（悬浮查看细节）。",
        captionB:
          "底座从无记忆 pi0.5 升级为原生记忆 MME-VLA 后，模块化代码借回归测试自动退役 C_mem、保留物理护栏 C_phys；非代码黑盒则陷入全开误伤或全关失护的两难。",
      },
      afterFig: [
        "这件事改变了我们对“经验沉淀”的理解：<strong>具体哪段干预代码早晚会被替代，真正能跨代留下来的是那套反例回归测试集。</strong>今天它拦住会改坏旧能力的莽撞修改；明天换上更强的大脑，它客观决定哪条激进接管规则应该退让沉默；后天底座本身具备了记忆或更稳的运动技能，同一套测试又能在零重训的前提下标出哪段外置代码可以安全退场，只把跨代仍有效的物理护栏留下来。",
        "这也直接回答了为什么非得是模块化代码，而不是拿同样特征训一个黑盒小分类器：在固定分布上，黑盒分类器完全可能追平代码；但一旦系统跨代升级，黑盒把过时的记忆逻辑和仍有用的物理护栏耦合在同一组参数里，不重采数据重训就只能全开或全关，而模块化代码天然支持逐条审计、局部修改与按需退役。",
      ],
    },
    sec5: {
      heading: "五、代码与神经网络的动态边界：对话纯代码学习与 RUA Code Mode",
      beforeFig: [
        "放回 2026 年底社区的两股潮流里，我们所处的位置其实很清楚：",
        "一端是以 Jiayi Weng《<em>Beating Neural Nets with Code</em>》为代表的<strong>纯代码启发式学习</strong>。它有力地证明了代码绝不只是高层胶水——配合仿真反馈和无梯度搜索，编码模型可以直接把控制逻辑蒸馏成极紧凑的原子代码。但拆开它的前提也能看到边界：它依赖白盒仿真和低维物理状态输入；进入不暴露物体真值坐标的开放世界原始 RGB 场景后，纯代码缺少预训练神经网络的开放视觉-运动先验。",
        "另一端是以腾讯混元 <strong>Hypa</strong> 及其 <code>Code Mode</code> 为代表的<strong>极简无特权 RUA 脚手架</strong>。它直接复用 Coding Agent 框架，让模型在单轮里写代码批量组合观测与动作调用，大幅压低交互轮次与成本。顺着这条路再往前走，自然会浮现两个新问题：单局临时写出的代码如何沉淀为跨局可复用、可做回归校验的共享经验；以及在运动目标接口之下、面对高频接触卡阻与动态扰动时，端侧如何维持低延迟闭环。",
      ],
      fig3: {
        kicker: "FIGURE 3 · DYNAMIC CODE–NEURAL SPECTRUM",
        title: "三级代码谱系与冻结神经动作层之间的流动边界",
        regimes: [
          { id: "whitebox", label: "白盒低维 (Heuristic Learning)" },
          { id: "hybrid", label: "无特权开放 RGB (CaSE)" },
          { id: "future", label: "更强未来底座 (E₁+)" },
        ],
        caption:
          "切换三种设定，看认知状态机 C_mem、高频物理护栏 C_phys、编译原子基元 C_act 与神经动作层 E 的职责占比如何移动。悬浮色块查看边界说明。",
      },
      afterFig: [
        "因此，我们既不主张用纯代码取代神经网络，也不把代码压缩成薄薄一层离散路由，而是将冻结动作层 <code>E</code> 身旁的代码展开为三级连续谱系：<code>C_mem</code> 承担跨时间状态机与按需查图编排，<code>C_phys</code> 承担 20 Hz 滞后补偿、静摩擦突破与接触证伪回滚，<code>C_act</code> 允许在低维精确动作子段（如按键、复位、卡阻脱困）直接输出动作，完成后无缝交回神经动作层 <code>E</code> 处理开放视觉抓放。",
        "在代码合成与修订上，我们发现一个很实际的痛点：让大模型自己写一段控制程序并不难，比如“自由空间里前进迟滞就加大增益，靠近接触且物体旋转突增就立刻撤回”——大模型非常擅长写出这种<strong>清晰、可审计的判断骨架和分支条件</strong>；它真正不擅长的是<strong>凭空猜准物理常数</strong>，比如迟滞阈值该设 0.42 还是 0.58、防抖窗口要连续几帧、增益上限拉到多少才不会把细长瓶碰倒。硬逼模型一次猜对这些数，往往就是冷启动反复撞墙的根源。",
        "因此我们把演化拆成清晰的两层分工：<strong>大模型只负责写结构和参数化接口，具体的连续阈值与控制参数则交给验证集上的轻量无梯度校准去贴合真实物理</strong>——也就是在几十秒的本地仿真回放里微调这几个标量，完全不动神经网络权重、也不接触测试集，标定完再写回纯 Python 代码。随后，我们把失败轨迹按物理或记忆失效类型分桶，每次只对相关的那一个小模块做局部修订并通过反例回归门控，彻底避免整库推倒重写时修好一处、改坏旧能力的退化。",
      ],
    },
    sec6: {
      heading: "六、当被动观测分不清病因时：主动试探与 Harness, Not Handcuffs",
      beforeTrace: [
        "前面讨论的三级代码谱系（<code>C_mem</code>、<code>C_phys</code>、<code>C_act</code>）以及与冻结动作层 <code>E</code> 的分工，其实都隐含了一个前提：<strong>只要端侧认真读取公开视觉和本体信号，就足以判断当前发生了什么。</strong>",
        "但在真实物理交互里，这个前提常常并不成立。设想机械臂发出动作后物体没有按预期移动，此时摄像头拍到的画面在三种截然不同的病因下几乎一模一样：它可能是执行器滞后衰减（适当加大补偿就能救回），可能是物体被几何卡阻（继续硬推只会碰坏，必须卸载换位），也可能是目标已经落出底层动作策略的能力边界（反复重推只是徒劳撞墙）。只靠被动等待下一帧画面，无论把状态机或代码边界划得多细，都永远分不清这三种情况。",
        "这就自然把 <code>Runtime Reference</code> 往前再推了一步：<strong>当决定下一步所需的物理证据不会主动出现时，端侧必须先迈出一小步主动试探，把隐藏的物理状态“问”出来。</strong>端侧用低风险的有界试探获取因果位移反馈，在本地把 20–50 Hz 的高频脏遥测消化掉；能本地脱困就安静完成，确认本地兜不住时，才把浓缩后的最小因果证据交给上层大脑做重规划。",
      ],
      trace: {
        title: "单局解剖 · 被动观测失灵时的端侧主动试探与最小因果上报",
        tag: "ManiSkill3 冻结 7B VLA 零混淆探针（净外力矩 ||F₁+F₂|| 消除夹爪对夹内力）",
        cols: ["阶段", "物理现场", "被动等待 / 粗报错", "主动试探 + 最小因果上报"],
        rows: [
          {
            t: "t₀",
            cue: "初帧相同；发出动作后物体停滞",
            ow: "分不清滞后、卡阻或越界，盲目重试",
            sys: "检测到停滞，发起 2 步低风险有界试探",
          },
          {
            t: "t₀ + 1",
            cue: "施加小幅激励，读净外力矩与位移",
            ow: "无主动激励，反复把单帧发给云端",
            sys: "高力矩零位移→卡阻；低力矩小位移→滞后",
            alert: true,
          },
          {
            t: "t₀ + 2",
            cue: "按因果物理响应分流动作",
            ow: "卡阻硬推违规，越界下反复撞墙",
            sys: "滞后本地补偿；卡阻卸载回滚；越界早停",
            alert: true,
          },
          {
            t: "受阻",
            cue: "确认本地兜不住或落出动作支撑",
            ow: "灌入原始遥测或孤立单帧，缺乏变化率",
            sys: "仅上报 4 字段客观包：前后帧、激励/响应、余量、选项",
          },
        ],
        foot:
          "原则：上层提供判断力，端侧帮上层把问题问准；上行包只给客观物理增量，不预写结论避免强模型盲从。",
      },
      afterTrace: [
        "一旦端侧代码开始承担主动试探、安全回滚和结构化上报，另一个长期张力也跟着浮了出来：冷启动阶段，我们不得不把代码收紧在紧凑的结构化语法里，否则开放写 Python 很难过零误伤门控。但随着编码模型越来越强，<strong>靠缩窄语法防出错终究只是一副临时手铐</strong>，久而久之反而会卡死系统能长出的能力上限。",
        "长远来看，我们更认可的原则是 <strong>Harness, Not Handcuffs</strong>——不靠语法手铐限制代码怎么写，而是把纪律全部建在三道外部硬边界上。",
      ],
      frameworkBadge: "DESIGN PRINCIPLE · HARNESS, NOT HANDCUFFS",
      boundaries: [
        {
          title: "01 · 物理安全沙箱",
          desc: "锁死接触冲量、工作空间包络与急停回滚底线，保证探索不损毁硬件，不干涉内部控制逻辑怎么写。",
        },
        {
          title: "02 · 盲视野反作弊契约",
          desc: "彻底切断特权物体真值、任务词硬编码与早停时间泄漏，确保沉淀下来的是可迁移的物理交互逻辑。",
        },
        {
          title: "03 · 反例回归与字典序反馈",
          desc: "安全零破坏一票否决，不可伪造的因果物理位移作过程信号，配对反例回归集守总闸——守住三道门，代码结构随强模型自由演进。",
        },
      ],
      bridgeLabel: "Long-Term Horizon · Edge Action Agent",
      bridgeDesc: "让机器人既能在熟悉的物理问题上越来越独立，又能把通用智能的新判断转化为真实的物理表现。",
    },
    takeaways: {
      heading: "小结与开放问题",
      items: [
        "<strong>从指导到改善：</strong>在底层动作策略冻结时，通用模型的价值不只是每步替机器人做决定，更在于把判断编译成端侧可复用的 <code>Runtime Reference</code>，改善机器人独立做决定的方式。",
        "<strong>自下而上的接口观：</strong>扩尺与纯文本微调都绕不开物理执行与寻址断层；好的接口必须先贴合受限端侧今天的能力边界，再随两端演进扩展能力语言。",
        "<strong>经验的价值随系统变强而变：</strong>单向修补会伤旧能力，弱脑规则会打断强脑规划；具体代码早晚会退场，跨代留存的资产是驱动自动退让与退役的反例回归测试集。",
        "<strong>动态边界而非二选一：</strong>在开放视觉世界里，代码谱系（<code>C_mem</code> / <code>C_phys</code> / <code>C_act</code>）与冻结神经动作层互补共生，边界由回归测试动态重划。",
      ],
      openHeading: "仍在探索的三个开放问题",
      openIntro:
        "目前这条主线已完成跨尺度诊断、真实延迟下的本地编译对比、受控配对反例演化与独立上层放大验证，以及 ManiSkill3 冻结 7B VLA 上的主动试探探针；当前正推进 RoboMME 同底座受控退役（<code>pi0.5 → MME-VLA</code>）与纯代码边界探针。比起阶段性分数，更期待和同行讨论三件事：",
      openItems: [
        "<strong>无手铐进化的临界点：</strong>随着编码基座与过程可核验反馈变强，何时能安全撤除结构化语法限制，仅靠外部物理护栏让模型长出更通用的试探与交接程序？",
        "<strong>真机无回档的反例沉淀：</strong>真实硬件没有仿真快照回档键，如何用在线证伪回滚叠加低成本配对复位，在真机上攒出足够干净的回归测试集？",
        "<strong>可教性（Teachability）：</strong>除了给今天的冻结策略写更好的外置接口，下一代端侧动作模型自身该怎么训练，才能天生更容易被代码和通用大脑指导、核验与编程？",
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
      "As general foundation models and coding agents begin operating physical robots directly, the gap between using a robot and improving a robot becomes sharp. This note lays out the core questions behind our Edge Intelligence / CaSE research: when an underlying action policy remains frozen, how can a smarter model move from making single-episode decisions for a robot to improving how the robot makes decisions on its own via executable runtime code — and why counterexample regression suites endure longer than any individual patch.",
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
      { val: "Dynamic Value", label: "The value of experience shifts as upper and lower intelligence improve", accent: true },
      { val: "Test Suite", label: "Individual code patches retire; paired counterexample suites endure" },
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
      kicker: "INTERACTIVE DIAGRAM · DEFERRED PHYSICAL DECISIONS",
      title: "Delegating Decisions to Future Evidence: Static vs. Cloud Polling vs. Runtime Reference",
      scenarios: [
        { id: "pickup", label: "Gentle Pickup (Loose Rack)" },
        { id: "place", label: "Gentle Placement (Fragile Tray)" },
        { id: "lag", label: "Actuator Lag (+25 ticks)" },
        { id: "contact", label: "Contact Oscillation / Tip" },
      ],
      modes: [
        { id: "static", label: "Static Window" },
        { id: "cloud", label: "Cloud Polling (>1.3s)" },
        { id: "runtime", label: "Runtime Reference (20 Hz)" },
      ],
      caption:
        "Switch scenarios and execution modes: when decisive physical evidence arrives mid-run, a local Runtime Reference stays silent when unperturbed, intervenes on live signals, and rolls back immediately on risk.",
      hint: "Click to switch",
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
        "Our central thesis is simple: <strong>a stronger model can make better decisions for a robot; it can also improve how the robot makes decisions on its own</strong> by writing and revising executable runtime code. Yet because the value of experience shifts as intelligence improves, that code must stay bound to same-start paired counterexamples and regression tests.",
    },
    sec2: {
      heading: "2. Why Start Bottom-Up: The Barrel Effect and Three Capability Gaps",
      beforeFig: [
        "Early on, we approached the problem top-down: given how capable foundation models are becoming, <em>what should a foundation model program in a robot?</em> Running controlled diagnostics on real frozen policies quickly forced a reversal rooted in the <strong>Barrel Effect</strong>.",
        "<strong>The value of guidance depends not on how much intelligence an upper model outputs, but on how much of it a bounded edge policy can convert into reliable physical behavior.</strong> Flipping the subject turns the starting question bottom-up: <em>what does a bounded embodied model actually need to be programmed with?</em>",
        "We treat the underlying neural policy abstractly as a frozen <code>Action Generation Layer</code> — whether instantiated as flow matching, diffusion, a world-action model, or deterministic regression — whose job is providing continuous visuomotor priors. Across 0.45B, 3B, and 7B open-weight action policies, zero-leakage diagnostics cleanly separated failures into three distinct gaps:",
      ],
      fig1: {
        kicker: "FIGURE 1 · BOTTOM-UP GAPS & PERSISTENCE",
        title: "Three Capability Gaps of a Frozen Action Layer, and What Should Persist",
        tabA: "Three Capability Gaps",
        tabB: "What Should Persist?",
        captionA:
          "Hover or click each stage for diagnostic details: scaling parameters unlocks surface paraphrasing without unlocking physical manner control; multi-branch headroom follows decoding architecture (flow vs. regression) rather than size alone.",
        captionB:
          "Solid dots indicate robustness across shifts; hollow rings indicate breakdown. Hover any row for the concrete failure mode.",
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
          title: "Decide When Evidence Arrives",
          desc: "The upper model holds task intent and station rules; the edge holds live 20–50 Hz proprioception and local vision. Code ships a decision function once, evaluated locally the millisecond physical evidence appears.",
        },
        {
          kicker: "02 · SILENT BY DEFAULT",
          title: "A Reference, Not a Takeover",
          desc: "A frozen action layer already carries rich continuous visuomotor priors. When the base policy succeeds on its own, the runtime reference stays silent — intervening only on public evidence of need and backing off immediately if risk spikes.",
        },
        {
          kicker: "03 · PERSIST THE RULE",
          title: "Keep the Ability to Decide Again",
          desc: "Trajectories break on pose shifts; fixed scalars drift with lag; single-shot conclusions fail when intent flips. What should endure is the ability to make the decision again under new physical conditions, paired with counterexamples marking when not to act.",
        },
      ],
      afterPillars: [
        "This echoes Jiayi Weng's framing of reflexes as a cache of intelligence: slow, expensive reasoning should not repeat at every physical tick. Compiling recurring judgment into a lightweight local reference turns second-scale reasoning into sub-millisecond, zero-token, human- and model-auditable runtime logic.",
      ],
    },
    sec4: {
      heading: "4. The Dynamic Value of Experience and Regression Suites That Endure",
      beforeFig: [
        "Stopping at \"have an LLM write code and accumulate a skill library\" collides quickly with physical reality. Two sobering cold-start boundaries showed up early in privilege-free simulation: unconstrained free-form Python rewriting failed to clear zero-regression gating across repeated rounds, and naively caching past winning commands caused widespread damage under perturbations. Physical contact is irreversible — a one-sided fix that rescues one failure routinely pushes the failure into another constraint.",
        "What unlocks safe revision is replacing coarse pass/fail labels with <strong>same-start paired counterexamples</strong>: comparing execution from the exact same physical state with the code off versus on, handing both rescued and damaged episodes back to revise applicability boundaries. In controlled tests on frozen policies, paired-counterexample revision outperformed per-episode re-querying of the same model while reducing LLM calls by more than an order of magnitude, and amplified physical gains when paired with stronger independent upper models.",
        "Looking across model generations exposed a deeper, more general law: <strong>the value of experience changes as intelligence improves.</strong>",
      ],
      fig2: {
        kicker: "FIGURE 2 · DYNAMIC VALUE OF EXPERIENCE",
        title: "Why Old Experience Must Abstain or Retire as Brains and Action Layers Improve",
        tabA: "Upper Brain (U₀ → U₁)",
        tabB: "Action Layer (E₀ → E₁)",
        captionA:
          "Left: upgrade returns depend on whether newly solved upper decisions align with executable edge leverage. Right: blind transfer of weak-brain rules disrupts strong plans, while leave-one-out regression gating abstains automatically.",
        captionB:
          "Upgrading from memoryless pi0.5 to native-memory MME-VLA lets modular code retire obsolete memory rules (C_mem) while keeping physical guards (C_phys); a coupled black-box classifier faces an all-on vs. all-off trap.",
      },
      afterFig: [
        "This shifts what the lasting asset actually is: <strong>individual code patches are temporary; the counterexample regression suite is what carries across generations.</strong> Today, paired counterexample tests block unsafe edits; tomorrow, when a stronger upper model arrives, the same tests identify aggressive rules that should stand down; later, when the underlying action policy gains native memory or stronger skills, the same tests retire obsolete code modules without retraining while keeping cross-generation physical safety guards intact.",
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
        title: "A Moving Responsibility Boundary Between Code and Neural Policies",
        regimes: [
          { id: "whitebox", label: "White-Box Low-Dim (Heuristic Learning)" },
          { id: "hybrid", label: "Privilege-Free Open RGB (CaSE)" },
          { id: "future", label: "Stronger Backbone (E₁+)" },
        ],
        caption:
          "Switch regimes to see how role share shifts across C_mem, C_phys, C_act, and frozen neural E. Hover any segment for details.",
      },
      afterFig: [
        "Rather than treating code as either replacing neural policies or acting as a trivial discrete router, we organize runtime code beside a frozen action layer <code>E</code> along a three-tier spectrum: <code>C_mem</code> handles stateful temporal memory and event-triggered orchestration; <code>C_phys</code> handles 20 Hz lag compensation, stiction breakaway, and contact rollback; and <code>C_act</code> compiles atomic motion primitives for precise low-dimensional subphases (pressing buttons, resets, unjamming) before seamlessly handing control back to <code>E</code> for open-world visual grasping.",
        "When synthesizing such code, a very practical gap shows up immediately: an LLM excels at writing clean, auditable control structure — for instance, \"if free-space motion stalls, boost gain; if rotation spikes near contact, abort immediately.\" What an LLM is poor at is <strong>guessing raw physical constants from thin air</strong>: whether the stall threshold should be 0.42 or 0.58, how many hysteresis ticks filter out sensor jitter, or what gain cap avoids tipping a tall bottle. Forcing the LLM to guess those scalars blindly is a primary cause of cold-start failures.",
        "We therefore separate synthesis into two layers: <strong>the LLM writes parameterized control logic and branching structure, while lightweight gradient-free search on validation rollouts calibrates the continuous thresholds</strong> — tuning a handful of scalars in seconds without touching neural weights or test scenes, then writing the calibrated values straight back into plain Python. Combined with failure-clustered single-module edits gated by paired counterexamples, this avoids the catastrophic regressions caused by rewriting an entire codebase at once.",
      ],
    },
    sec6: {
      heading: "6. When Passive Observation Cannot Tell Causes Apart: Active Probing and Harness, Not Handcuffs",
      beforeTrace: [
        "Everything discussed so far — the three-tier code spectrum (<code>C_mem</code>, <code>C_phys</code>, <code>C_act</code>) and its division of labor with frozen layer <code>E</code> — still rests on one quiet assumption: <strong>that passively reading public vision and proprioception is already enough to tell what is going wrong.</strong>",
        "In physical interaction, that assumption breaks down constantly. When the arm commands a motion and the object fails to move, the camera frame looks nearly identical across three completely different causes: actuator lag (recoverable with bounded gain), a geometric contact jam (pushing harder causes damage; must unload and re-approach), or a hard support limit (repeated retries only bang into obstacles). No matter how cleanly passive rules are partitioned, waiting for another passive frame cannot separate those three states.",
        "That naturally pushes <code>Runtime Reference</code> one step further: <strong>when decisive evidence will not arrive passively, the edge must take a small, low-risk physical probe to elicit it.</strong> By digesting noisy 20–50 Hz feedback locally, the robot resolves what it can silently and escalates only a compact, objective causal blocked pack upward when genuinely stuck.",
      ],
      trace: {
        title: "Episode Anatomy · Active Physical Probing and Minimal Causal Escalation",
        tag: "Zero-confound ManiSkill3 frozen 7B VLA probe (net external impulse ||F₁+F₂|| cancels pinch)",
        cols: ["Phase", "Physical State", "Passive Wait / Coarse Code", "Active Probe + Escalation"],
        rows: [
          {
            t: "t₀",
            cue: "Same RGB; object stalls after action",
            ow: "Cannot separate lag, jam, or limit; retries",
            sys: "Detects stall; starts 2-step bounded probe",
          },
          {
            t: "t₀ + 1",
            cue: "Small excitation; read ||F₁+F₂|| & delta",
            ow: "No probe; sends single frames to cloud",
            sys: "High impulse + 0 motion → jam; low → lag",
            alert: true,
          },
          {
            t: "t₀ + 2",
            cue: "Branch on live causal response",
            ow: "Forces jams or bangs walls repeatedly",
            sys: "Boost lag; unload jam; halt early on limit",
            alert: true,
          },
          {
            t: "Blocked",
            cue: "Local recovery exhausted / out of support",
            ow: "Dumps raw telemetry or an isolated frame",
            sys: "Sends 4-field objective pack: frames, deltas, margin, choices",
          },
        ],
        foot:
          "Principle: the upper brain brings judgment while the edge helps ask the right question — sending objective physical deltas without pre-baked labels.",
      },
      afterTrace: [
        "Once edge code takes on active probing, rollback, and structured escalation, a deeper tension comes into view: physical cold start currently pushes us toward compact structured grammars so edits clear zero-regression gates. Yet <strong>tight syntax handcuffs are a temporary scaffold, not the end state</strong> — as coding foundation models improve, rigid syntax limits cap what the system can discover.",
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
          title: "03 · Regression Suite & Lexicographic Feedback",
          desc: "Rank zero physical damage first, unfakeable causal object displacement second, and paired counterexample tests as the final admission gate — leaving the ceiling open as coding models scale.",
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
        "<strong>Experience has dynamic value:</strong> One-sided patches hurt prior wins and weak-brain rules disrupt strong brains; individual code patches retire while paired counterexample test suites endure across generations.",
        "<strong>A moving code–neural boundary:</strong> In open-world RGB manipulation, a three-tier code spectrum (<code>C_mem</code> / <code>C_phys</code> / <code>C_act</code>) complements frozen neural policies, with regression tests redrawing boundaries as models improve.",
      ],
      openHeading: "Three Open Questions We Are Exploring",
      openIntro:
        "We have completed cross-scale capability diagnostics, real-latency local compilation comparisons, controlled counterexample revision and independent upper-model amplification, and zero-confound active probing on frozen 7B VLAs in ManiSkill3; ongoing work evaluates controlled same-backbone retirement (<code>pi0.5 → MME-VLA</code>) and pure-code boundary probes on RoboMME. More than interim scores, three open questions are what I am most excited to discuss:",
      openItems: [
        "<strong>The unhandcuffed tipping point:</strong> As coding models and verifiable process rewards improve, when can syntax constraints be lifted so agents evolve rich probing and handoff routines purely behind external physical harnesses?",
        "<strong>Snapshot-free counterexamples on real robots:</strong> Physical hardware has no rewind button; how cleanly can online falsification rollbacks plus low-cost paired resets build reliable regression suites in the real world?",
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
