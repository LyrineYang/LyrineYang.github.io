/**
 * Bilingual content for /blog/code-as-runtime-reference/
 * Aligned with the 2026-12-29 finalized CaSE storyline (D-026 / D-027):
 * - Single unifying thesis & Intercept-vs-Slope framing
 * - Hypa & Jiayi Weng as natural poles of the thesis
 * - Dynamic value of experience ("runtime library shrinks while regression suite grows")
 * - Three-tier code spectrum + two-level synthesis (LLM structure + val calibration)
 * - Clean single-variable bridge to hidden contact: Active Probing, Minimal Causal Escalation,
 *   and Compact Runtime Interface vs. External Physical Authoring Harness (Trace / Sandbox / Rescue Seed).
 */

export const ESSAY_CONTENT = {
  zh: {
    pageTitle: "Code as Runtime Reference：从指导机器人到改善机器人自己做决定的方式 — Junqi Yang",
    breadcrumbBlog: "博客",
    breadcrumbKind: "研究随笔",
    date: "2026-12-29",
    readingTime: "约 9 分钟阅读",
    authorPrefix: "作者",
    authorName: "Junqi Yang",
    scopeBadge: "研究随笔 · Edge Intelligence / CaSE 思考笔记",
    title: "Code as Runtime Reference：从指导机器人到改善机器人自己做决定的方式",
    lead:
      "当通用基础模型几乎每个季度都在迭代，而机器人的相机、机械臂与底层动作策略一旦部署就很少重训，一个很本质的问题就浮了出来：更强的通用模型如何不只是在线替机器人多答对一次，而是通过端侧运行时代码改善机器人自己做决定的方式？这篇文章梳理了我们在 CaSE（Code as Shared Experience）里一直在追问的几条核心线索：为什么升级回报要看斜率而不只看截距、代码为何定位成冻结动作层旁的 Runtime Reference、为什么跨越模型代际时代码库应当变薄而回归测试集应当变厚，以及当物理证据藏在接触表面之下时，如何把一次昂贵的在线救场沉淀为常驻端侧经验。",
    tocHeading: "目录",
    toc: [
      { id: "sec-problem", label: "一、从指导到改善" },
      { id: "sec-bottomup", label: "二、自下而上的缺口" },
      { id: "sec-runtime-ref", label: "三、Code as Runtime Reference" },
      { id: "sec-dynamic-value", label: "四、经验的动态价值" },
      { id: "sec-spectrum", label: "五、代码与神经的边界" },
      { id: "sec-probing", label: "六、主动试探与写作护栏" },
      { id: "sec-takeaways", label: "小结与开放问题" },
      { id: "sec-refs", label: "参考线索" },
    ],
    glanceHeading: "核心命题",
    glanceStats: [
      { val: "Slope > Intercept", label: "不只抬高截距，更要放大换用更强大脑时的物理回报斜率", accent: true },
      { val: "Runtime Ref", label: "端侧代码保持短小可审计，沉默待命、凭现场证据介入" },
      { val: "Shrink / Grow", label: "跨代演进时，运行时代码库应变薄，反例测试集应变厚", accent: true },
      { val: "Authoring Harness", label: "守住窄运行时端口，把护栏建在波形、沙箱与救场写作环境上" },
    ],
    glanceJumpHeading: "交互图示",
    glanceJumps: [
      { href: "#hero-runtime-ref", label: "Hero · 现场决策时间轴" },
      { href: "#fig-1", label: "Fig 1 · 三类缺口与持久化" },
      { href: "#fig-2", label: "Fig 2 · 动态价值与退役" },
      { href: "#fig-3", label: "Fig 3 · 代码–神经边界" },
      { href: "#sec-probing", label: "Trace · 隐藏接触与写作护栏" },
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
        "现实中的具身系统存在一种很鲜明的节奏差：上层通用基础模型几乎每个季度都在变强，更懂物理常识，也更擅长从失败里找病因；而机器人的相机、机械臂与底层动作生成策略一旦部署，往往很久都不会重训。如果明天把更聪明的新模型接到这台动作层冻结的机器人上，它究竟能多做对几件事？",
        "这里要分清两个完全不同的指标：<strong>截距（Intercept）</strong>与<strong>斜率（Slope）</strong>。一个把弱大脑和强大脑都同样抬高 5 个百分点的静态补丁，只抬高了截距，并没有改变升级大脑的斜率。真正决定一台机器人能否持续吃下通用智能红利的，是当更强的大脑作出旧模型原本遗漏或判错的更优判断时，机器人有没有能力把这个差值兑现成真实的物理成功。",
        "在上一阶段的工作 <a href=\"../sys05-execution-gap/\">Sys0.5</a> 里，我们处理的是更靠近电机的一层：<em>计算解耦，智能协同</em>——当远端模型有几百毫秒甚至一秒多的延迟时，端侧靠本地 20 Hz 本体反馈守住物理执行主权。顺着同一条思路往上一层走，问题自然推进成<strong>从“在线指导机器人”走向“改善机器人自己做决定的方式”</strong>：不和下一代基础模型拼世界知识，也不重做底层大规模运动预训练，而是研究一台动作层冻结的机器人如何把每一次外部帮助沉淀成自己的自主能力。",
        "设想一个很普通的桌面搬运任务：机械臂要把同一个细长瓶子从出发架搬到接收台。昨天工位记录写着出发架松动，需要<strong>轻拿</strong>；今天接收托盘换成了易碎材质，需要<strong>轻放</strong>；其余阶段保持正常节奏。出发前的初始画面完全一样。更聪明的大脑一眼就能分辨两天的区别，但想把这份判断落成真实动作，立刻会撞上两堵墙：",
        "第一，<strong>决定怎么落实要求的关键证据，往往在上层说完话之后才出现。</strong>大脑出发前知道今天要轻放，但不可能提前猜中机械臂将在未来第几帧抓稳抬起、又在第几帧开始下降接触——瓶子会微滑、执行器会滞后、策略采样节奏也会漂移。提前写死时间窗会全面错位；等机械臂动起来再跨网轮询云端模型（实测单次往返超 1.3 秒，相当于 20 Hz 下的二十多步），最佳时机早就过去了。",
        "第二，<strong>救回一次不等于拥有持久能力，旧经验在新场景或更强大脑面前甚至会帮倒忙。</strong>哪怕大模型今天一步步把机器人扶过了关，明天遇到类似物理变化还是得重头求助；反过来，如果把昨天替弱模型救场的一条激进规则盲目固定下来，明天换上一个本来就能独立走通的更强大脑时，旧规则反而会在不该插手的地方强行接管，把原本能做对的任务弄坏。",
        "沿着这条主线回看 2026 年底两条极具代表性的具身代码探索，它们恰好自然落在这个命题的两端：一端以腾讯混元 <strong>Hypa</strong> 为代表，把前半句——<strong>“在线替机器人做决定”</strong>与极简无特权代理护栏推到了极致，泛化强、极少人为手铐，但每局仍需数百万 token 级别的在线思考开销（约 4.76M tokens / $0.52），整体运行在 20–50 Hz 高频接触闭环之上，也不把单次解题沉淀为跨局复用的低耗本地经验；另一端以 Jiayi Weng 的《<em>Beating Neural Nets with Code</em>》为代表，把后半句里的一个特例——<strong>“离线把智能编译成独立纯代码反射”</strong>推到了极致（例如 365 字节零成本灵巧手转笔程序），但它依赖白盒仿真与低维特权状态，没有开放世界原始 RGB 神经身体协同，也不涉及本地反射失灵时的受阻上报或随系统变强后的退役。",
        "我们正在做的 <strong>CaSE（Code as Shared Experience）</strong> 立足真实机器人最普遍的处境：机器人已经拥有一套负责开放视觉感知与基础动作的冻结神经身体（<code>E</code>），且上层大脑（<code>U</code>）与底层身体（<code>E</code>）都在持续升级。代码既不是一次性的云端遥控脚本，也不是彻底取代身体的孤立程序，而是连接大脑与身体、<strong>可复用、可升级，也能在不再需要时安全退役的共享经验</strong>。",
      ],
      callout:
        "整项研究只押注一个判断：<strong>更强的通用模型不只替机器人做更好的决定，也能通过编写和修订端侧运行时代码，改善机器人自己做决定的方式</strong>；而因为经验的价值会随系统变强而变化，真正跨代留存的不只是某段代码，更是决定它何时补位、退让与退役的反例回归测试集。",
    },
    sec2: {
      heading: "二、为什么必须自下而上：木桶效应与冻结动作层的三类缺口",
      beforeFig: [
        "一开始，我们也习惯站在大模型一侧采用自上而下的视角：大模型这么强，它究竟应该对机器人编程什么？但在真实冻结策略上做过几轮实验后，一个更现实的约束把我们的视角彻底翻了过来——<strong>木桶效应</strong>。",
        "<strong>外部指导有没有价值，不取决于上层输出里包含多少智能，而取决于能力受限的端侧能把其中多少转化为真实动作。</strong>于是起点变成了自下而上的追问：<em>一个能力有限的端侧动作层，究竟缺少什么计算？</em>",
        "这里我们把底层神经网络统一抽象为冻结的 <code>Action Generation Layer</code>（<code>E</code>）——不管是流匹配、扩散策略、世界-动作模型还是确定性回归，它的职责都是提供连续视觉-运动先验。在 0.45B、3B 和 7B 三档开源动作策略上做完零泄漏闭环体检后，失败原因清晰地落成三类缺口：",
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
        "我们的答案是 <strong>Code as Missing Computation</strong>。代码不去替代视觉或连续运动先验，而是站在通用模型推理空间与端侧物理执行空间的交集上，端侧缺哪一块计算，就用一段清晰、可审计、可修订的小程序补哪一块。具体来说，我们将这段代码定位为冻结动作层身旁的 <strong>Runtime Reference</strong>。",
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
      heading: "四、经验的动态价值：代码库变薄，回归测试集变厚",
      beforeFig: [
        "如果只停留在“让大模型不断写代码、往技能库里攒规则”，很快就会在物理世界里撞墙。我们在不暴露仿真真值的冷启动实验里踩过两个很实在的坑：第一，在开放几何接口上放任模型自由重写整段 Python，哪怕给了反例，在零误伤门控下也很难晋升；第二，把过去成功的指令原样缓存复用到跨扰动场景，会引发大面积误伤。原因很直接——物理接触不可逆，一条只管救回当前失败的单向补丁，常常会把问题转移到另一条约束上。",
        "真正打通安全修订的信号，不是粗粒度的成败标签，而是<strong>同起点配对反例</strong>：从完全相同的物理起点出发，对照关闭程序与启用程序的后果，把救回与误伤成对交给模型收缩适用条件。在受控测试中，经配对反例修订的运行时代码反超了每局直接重问同一模型的表现、把上层调用压低了一个多数量级，并明显抬陡了换用更强独立大脑时的升级斜率。",
        "再往跨代演进走一步，我们碰到了整项研究里最核心的一条规律：<strong>同一条经验值不值钱，取决于用它的系统有多强。</strong>",
      ],
      fig2: {
        kicker: "FIGURE 2 · DYNAMIC VALUE OF EXPERIENCE",
        title: "上层大脑或底层动作层升级后，旧经验为何必须学会退让与退役",
        tabA: "上层升级 (U₀ → U₁)",
        tabB: "底层升级 (E₀ → E₁)",
        captionA:
          "左：换脑红利不只看截距，更看接口能否抬陡升级斜率；右：弱脑规则盲迁给强脑会引发过干预，按回归测试逐条留一门控则可自动退让（悬浮查看细节）。",
        captionB:
          "底座从无记忆 pi0.5 升级为原生记忆 MME-VLA 后，模块化代码借回归测试自动退役 C_mem、保留物理护栏 C_phys；非代码黑盒则陷入全开误伤或全关失护的两难。",
      },
      afterFig: [
        "这件事彻底改变了我们对“经验沉淀”的直觉：<strong>具体哪段干预代码早晚会被替代，真正跨代留下来的是那套反例回归测试集。</strong>今天它拦住会改坏旧能力的莽撞修改；明天换上更强的大脑，它客观决定哪条激进接管规则应该退让沉默；后天底座本身具备了记忆或更稳的运动技能，同一套测试又能在零重训的前提下标出哪段外置代码可以安全退场，只把跨代仍有效的物理护栏留下来。",
        "这也带来了一个可证伪的长期预言：<strong>如果经验的价值确实随智能提升而变化，那么跨越连续几代模型时，运行时代码库应当逐渐变薄，而配对回归测试集应当不断变厚。</strong>同时它也正面回答了为什么非得是模块化代码，而不是拿同样特征训一个黑盒小分类器——在固定分布上黑盒或许能追平代码，但一旦跨代升级，黑盒把过时的记忆逻辑和仍有用的物理护栏耦合在同一组参数里，不重采数据重训就只能全开或全关，而模块化代码天然支持逐条审计、局部修改与按需退役。",
      ],
    },
    sec5: {
      heading: "五、代码与神经网络的动态边界：多级谱系与两层分工",
      beforeFig: [
        "回到开篇提到的两极坐标，就能看清我们在代码与神经网络之间画出的位置：纯代码启发式学习在白盒仿真和低维物理状态上展现了惊人的极致压缩，但进入不暴露物体真值坐标的开放世界原始 RGB 场景后，纯代码缺少预训练神经网络的开放视觉-运动先验；反过来，纯在线无特权代码代理虽然能直接跨任务求解，但在每局百万级 token 的慢时钟之下，依然需要本地低延迟闭环去接住高频接触和跨局复用。",
        "因此，我们既不主张用纯代码取代神经网络，也不把代码压扁成一层离散路由，而是将冻结动作层 <code>E</code> 身旁的短小运行时代码展开为一条连续谱系：<code>C_mem</code> 承担跨时间状态机与按需查图编排，<code>C_phys</code> 承担 20 Hz 滞后补偿、静摩擦突破与接触证伪回滚，<code>C_act</code> 允许在低维精确动作或动态时机子段（如定时按键、周期摆动、复位脱困）直接输出动作，完成后无缝交回神经动作层 <code>E</code> 处理开放视觉抓放。",
      ],
      fig3: {
        kicker: "FIGURE 3 · DYNAMIC CODE–NEURAL SPECTRUM",
        title: "多级代码谱系与冻结神经动作层之间的流动边界",
        regimes: [
          { id: "whitebox", label: "白盒低维 (Heuristic Learning)" },
          { id: "hybrid", label: "无特权开放 RGB (CaSE)" },
          { id: "future", label: "更强未来底座 (E₁+)" },
        ],
        caption:
          "切换三种设定，看认知状态机 C_mem、高频物理护栏 C_phys、编译原子基元 C_act 与神经动作层 E 的职责占比如何流动。悬浮色块查看边界说明。",
      },
      afterFig: [
        "在具体如何写出这类端侧代码上，我们碰到一个很实际的痛点：让大模型写一段控制逻辑本身并不难，比如“自由空间里前进迟滞就加大增益，靠近接触且物体旋转突增就立刻撤回”——大模型非常擅长写出这种<strong>清晰、可审计的判断骨架和分支条件</strong>；它真正不擅长的是<strong>凭空猜准物理常数</strong>，比如迟滞阈值该设 0.42 还是 0.58、防抖窗口要连续几帧、增益上限拉到多少才不会把细长瓶碰倒。硬逼模型一次猜对这些数，往往就是冷启动反复撞墙的根源。",
        "因此我们把被动观测场景下的代码演化拆成清晰的两层分工：<strong>大模型只负责写结构和参数化接口，具体的连续阈值与控制参数则交给验证集上的轻量无梯度校准去贴合真实物理</strong>——也就是在几十秒的本地仿真回放里微调这几个标量，完全不动神经网络权重、也不接触测试集，标定完再写回纯 Python 代码。随后，我们把失败轨迹按物理或记忆失效类型分桶，每次只对相关的那一个小模块做局部修改并通过反例回归门控，彻底避免整库推倒重写时修好一处、改坏旧能力的退化。",
      ],
    },
    sec6: {
      heading: "六、当证据必须靠行动制造时：主动试探与外部物理写作护栏",
      beforeTrace: [
        "前面讨论的三级代码谱系（<code>C_mem</code>、<code>C_phys</code>、<code>C_act</code>）以及同起点配对反例，其实共享同一个物理前提：<strong>导致失败的线索在公开画面和历史里本就看得见</strong>（比如记忆计数、视觉事件或常规静摩擦），因此直接在同一物理起点对比“开代码与关代码”，就能干净地归因并标出反例。",
        "但如果把这一个物理前提再推进一步呢？设想一个紧配合插孔任务：插销末端碰到盒孔后停住了，而接触之前的相机画面与自由空间接近轨迹完全一模一样。此时“停住了”本身是高度模糊的——它可能是孔壁高摩擦（持续顺应推入就能进去），可能是孔缘存在几毫米未知方向的偏心卡阻（藏在相机分辨率和夹爪遮挡盲区里，固定三选一枚举根本碰不对方向，必须做有状态的顺应寻孔），也可能是孔道内部被刚性挡板堵死（无论怎么推都插不进去，只能安全止损）。<strong>不动一下试探，连这次失败到底该怎么归因都不知道。</strong>",
        "这就把 <code>Runtime Reference</code> 自然推进到了第四层职责——<strong>为了获取隐藏物理状态而行动</strong>，也把整个命题里最难的一段转换摆到了台前：<strong>当物理证据必须靠行动来制造时，可复用的端侧经验从哪里来？</strong>沿着同一条主线，这构成一条首尾相接的三步闭环：先由端侧在 20 Hz 上做低风险主动试探把因果证据“问”出来；本地兜不住时把压缩后的最小因果包交给上层，让上层按需下发有状态闭环补丁完成在线救场（“替机器人做决定”这一端）；最后再把这些模糊接触失败与在线救场记录沉淀成零 token、可审计的常驻端侧经验（跨向“改善机器人自己做决定”）。",
      ],
      trace: {
        title: "单局解剖 · 紧配合隐藏接触下的主动试探与在线闭环救场",
        tag: "接触前画面与本体完全一致（零视觉捷径）· 共享同一短小运行时端口",
        cols: ["阶段", "隐藏物理现场", "被动等待 / 固定枚举", "主动试探 + 最小因果闭环"],
        rows: [
          {
            t: "t₀",
            cue: "插销触孔停滞；初帧与自由空间完全相同",
            ow: "分不清高摩擦、未知偏心还是内部堵孔",
            sys: "检测到受阻，在 20 Hz 发起低风险有界顺应试探",
          },
          {
            t: "t₀ + 1",
            cue: "施加微小激励，读取净外力矢量与位移增量",
            ow: "只等新画面或按固定三选一方向盲撞",
            sys: "高阻零进给→疑似堵孔/卡阻；顺应可进→高摩擦",
            alert: true,
          },
          {
            t: "t₀ + 2",
            cue: "按实时因果力-位移响应分流处置",
            ow: "堵孔下反复撞墙，或在未知偏心上死循环",
            sys: "高摩擦顺应推进；全向高阻安全止损；异常立刻撤回",
            alert: true,
          },
          {
            t: "受阻",
            cue: "遇未知方向偏心卡阻，本地默认规则兜不住",
            ow: "发孤立单帧或灌入高频脏遥测，强模型也误判",
            sys: "仅传 4 字段纯客观包 → 上层热加载有状态闭环寻孔补丁",
          },
        ],
        foot:
          "原则：本地消化 20 Hz 脏遥测，上行包只传客观物理增量、严禁预写命名病因剧透；在线救场记录直接沉淀为下游写作环境的真实原料。",
      },
      afterTrace: [
        "真正动手把这类高频接触救场沉淀成常驻代码时，我们踩到了一堵非常硬的墙：早期在真实 GPU 物理仿真（冻结 7B VLA）上，虽然主动试探和最小因果上报都显著奏效，但一旦让多档前沿编码模型不看波形、不在沙箱里试错，仅靠成败摘要连续多轮盲写控制器，最终 <strong>7 组全线零晋升、接触卡阻部署全线归零</strong>。",
        "这让我们彻底修正了一个容易混淆的直觉：<strong>短小、低带宽、可审计的运行时接口，并不是卡死能力上限的“手铐”</strong>——恰恰相反，它正是安全验证与跨代自动退役的基石。真正卡住模型的不是端侧运行时端口太窄，而是模型写代码时所处的<strong>外部写作环境太盲</strong>。因此，真正该践行 <strong>Harness, Not Handcuffs</strong> 的地方，不是抛弃短小可审计的运行时契约，而是升级代码作者身处的<strong>外部物理写作护栏（Authoring Harness）</strong>——把在线救场（Hypa 这一端）转化成零 token 常驻反射（Jiayi 这一端），核心在于拆清写作环境里三块缺一不可的拼图：",
      ],
      frameworkBadge: "RUNTIME INTERFACE VS. EXTERNAL AUTHORING HARNESS",
      boundaries: [
        {
          title: "01 · 物理波形可见性（Trace）",
          desc: "向代码作者暴露接触窗口的公开净外力矢量、指令增量与实际位移时间序列，摆脱只靠粗略成败计数猜物理的盲写。",
        },
        {
          title: "02 · 盲视野验证沙箱（Sandbox）",
          desc: "在严格对齐的总仿真预算内，允许作者自主在盲视野验证沙箱里跑局部实验、排查假设并标定连续阈值，再提交回归门控。",
        },
        {
          title: "03 · 在线救场记录（Rescue Seed）",
          desc: "直接复用上层在受阻现场成功救场的因果记录与临场补丁，检验“替机器人做决定”如何加速转化为“改善机器人自己做决定”。",
        },
      ],
      bridgeLabel: "Invariant Runtime Gates · 同一短小运行时端口",
      bridgeDesc: "无论写作护栏如何增强，部署代码始终锁死三道外部硬底线：物理安全沙箱 · 盲视野反作弊契约 · 反例回归测试集。",
    },
    takeaways: {
      heading: "小结与开放问题",
      items: [
        "<strong>看斜率而不只看截距：</strong>在底层动作策略冻结时，通用模型的价值不只在于每步替机器人做决定，更在于通过端侧 <code>Runtime Reference</code> 抬陡换用更强大脑时的物理回报斜率。",
        "<strong>自下而上的接口观：</strong>扩尺与纯文本微调都绕不开物理执行与寻址断层；好的接口必须先贴合受限端侧今天的能力边界，再随两端演进扩展能力语言。",
        "<strong>代码库变薄，测试集变厚：</strong>单向修补会伤旧能力，弱脑规则会打断强脑规划；随着上下层变强，具体干预代码应当按需退让与退役，跨代沉淀的核心资产是反例回归测试集。",
        "<strong>分清运行时接口与物理写作护栏：</strong>部署在端侧的运行时端口应当始终短小可审计；面对接触前不可分的隐藏物理，突破口在于用主动试探制造证据，并用带波形、验证沙箱与救场记录的外部写作护栏把在线救场沉淀为常驻经验。",
      ],
      openHeading: "仍在探索的三个开放问题",
      openIntro:
        "目前这条主线已完成三尺度能力诊断、真实延迟下的本地编译对照、配对反例单轮修订与四档独立上层放大验证，以及真实 GPU PhysX 上冻结 7B VLA 的 8,192 局主动试探、4,032 条多模型因果上报与无护栏盲写硬墙测试；当前正推进统一 <code>ManiSkill3</code> 生态下的 <code>RoboMME</code> 帕累托前沿、同底座受控退役（<code>pi0.5 → MME-VLA</code>）与纯代码 <code>C_act</code> 边界探针，以及同底座 <code>InsertPeg</code> 隐藏接触上的主动试探与同预算物理写作护栏（<code>Trace / Sandbox / Rescue Seed</code>）组件消融。比起阶段性分数，更期待和同行讨论三件事：",
      openItems: [
        "<strong>物理写作护栏的真正瓶颈在哪：</strong>在严格同预算下把一次昂贵的在线救场沉淀成短小本地反射，决定成败的关键究竟是看见物理波形、拥有盲视野沙箱试错，还是从单次救场泛化到未见物理方向？",
        "<strong>真机无回档的反例沉淀：</strong>真实硬件没有仿真快照回档键，如何用在线证伪回滚叠加低成本配对复位，在真机上攒出足够干净、能够跨代驱动退役的回归测试集？",
        "<strong>代码经验与底层权重的长期共演化：</strong>除了给今天的冻结策略写更好的外置运行时参考，下一代端侧动作模型自身该怎么训练（可教性 Teachability），才能天生更容易被代码和通用大脑指导、核验，并在能力内化后让旧代码体面退场？",
      ],
    },
    refs: {
      heading: "相关工作与思考线索",
      items: [
        "Junqi Yang, Dongping Chen. <em>Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation</em>. <a href=\"https://arxiv.org/abs/2612.19876\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2612.19876</a>, 2026. (<a href=\"../sys05-execution-gap/\">Interactive Essay</a> · <a href=\"../../sys0.5/\">Project Page</a>)",
        "Tencent Hunyuan Hypa Team. <em>Hypa: Scaling Agents to the Physical World</em>. Minimalist privilege-free 5-tool Robot-Use Agent harness, Code Mode, and AutoRoboTask, <a href=\"https://hy.tencent.com/research/hypa\" target=\"_blank\" rel=\"noopener noreferrer\">hy.tencent.com/research/hypa</a>, Dec 2026.",
        "Jiayi Weng. <em>Beating Neural Nets with Code</em>. Heuristic learning and compiling executable code reflexes across games, vision, and dexterous manipulation, Dec 2026.",
        "Streaming & coding-agent Robot-Use Agents: <em>Skydive</em>, <em>StreamRUA</em>, <em>Kinex</em>, <em>X-Harness</em>, <em>PyRUA-Coder</em>, <em>Code as DAgger</em>, and <em>CoEvoDAgger</em>, 2026.",
        "Memory and physical benchmarks for frozen action layers: <em>RoboMME</em> (ICML 2026 Oral), <em>ManiSkill3</em>, and <em>LIBERO-PRO</em>.",
      ],
    },
  },

  en: {
    pageTitle: "Code as Runtime Reference: From Guiding Robots to Improving How They Act — Junqi Yang",
    breadcrumbBlog: "Blog",
    breadcrumbKind: "Research Essay",
    date: "2026-12-29",
    readingTime: "9 min read",
    authorPrefix: "By",
    authorName: "Junqi Yang",
    scopeBadge: "Research Note · Edge Intelligence / CaSE",
    title: "Code as Runtime Reference: From Guiding Robots to Improving How They Act",
    lead:
      "General foundation models improve almost every quarter, whereas a deployed robot's cameras, arms, and underlying action policy rarely get retrained. That rhythm gap sharpens a core question: how can stronger models move from making single-episode decisions for a robot to improving how the robot makes decisions on its own? This note lays out the ideas behind CaSE (Code as Shared Experience): why upgrade returns are about slope rather than intercept, why code sits beside frozen policies as a compact Runtime Reference, why the runtime library should shrink while its regression suite grows, and how an external Physical Authoring Harness turns hidden-contact online rescues into reusable local experience.",
    tocHeading: "Contents",
    toc: [
      { id: "sec-problem", label: "1. Guiding to Improving" },
      { id: "sec-bottomup", label: "2. Bottom-Up Gaps" },
      { id: "sec-runtime-ref", label: "3. Runtime Reference" },
      { id: "sec-dynamic-value", label: "4. Dynamic Value" },
      { id: "sec-spectrum", label: "5. Code–Neural Boundary" },
      { id: "sec-probing", label: "6. Probing & Authoring" },
      { id: "sec-takeaways", label: "Takeaways & Open Qs" },
      { id: "sec-refs", label: "References" },
    ],
    glanceHeading: "Core Ideas",
    glanceStats: [
      { val: "Slope > Intercept", label: "Steepen the physical return of upgrading brains, not just a static offset", accent: true },
      { val: "Runtime Ref", label: "Compact, auditable on-device code — silent by default, active on evidence" },
      { val: "Shrink / Grow", label: "Across generations, the runtime library shrinks while the test suite grows", accent: true },
      { val: "Authoring Harness", label: "Keep the runtime port narrow; build harnesses around traces, sandboxes & rescues" },
    ],
    glanceJumpHeading: "Interactive Figures",
    glanceJumps: [
      { href: "#hero-runtime-ref", label: "Hero · Deferred Decisions" },
      { href: "#fig-1", label: "Fig 1 · Gaps & Persistence" },
      { href: "#fig-2", label: "Fig 2 · Dynamic Value" },
      { href: "#fig-3", label: "Fig 3 · Code–Neural Split" },
      { href: "#sec-probing", label: "Trace · Probing & Harness" },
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
        "Embodied systems live with a stark cadence mismatch: general foundation models advance almost every quarter, growing sharper at physical commonsense and failure diagnosis, while a robot's cameras, arms, and underlying action policy stay frozen once deployed. If you plug tomorrow's smarter model into yesterday's frozen robot, how many more tasks does it actually complete?",
        "It helps to separate <strong>intercept</strong> from <strong>slope</strong>. A static patch that lifts both a weak brain and a strong brain by five points only shifts the intercept; it does not improve the slope — the physical return of upgrading intelligence. What decides whether a robot keeps compounding gains from better foundation models is whether better judgments made by a stronger brain actually turn into better physical outcomes.",
        "In our previous work, <a href=\"../sys05-execution-gap/\">Sys0.5</a>, we studied the lower boundary under <em>Decouple Computation, Coordinate Intelligence</em>: when remote models take hundreds of milliseconds or more, a local 20 Hz proprioceptive loop retains execution sovereignty. Moving one layer up turns the question into <strong>moving from guiding robots online to improving how they act on their own</strong> — inheriting upper-model progress while compiling repeated help into lasting local autonomy.",
        "Take a simple tabletop pick-and-place task: moving the same slender bottle from a rack to a tray. Yesterday's station log notes a loose rack, requiring a <strong>gentle pickup</strong>; today's log notes a fragile tray, requiring a <strong>gentle placement</strong>; all other phases move normally. The initial frame is identical on both days. A stronger model immediately sees the difference, yet translating that judgment into action hits two walls:",
        "First, <strong>the physical evidence needed to execute the judgment arrives after the upper model finishes speaking.</strong> Knowing today requires a gentle placement does not tell you which future tick the grasp settles or descent begins — objects slip, actuators lag, and flow policies drift in tempo. Fixed timetables misalign under lag; polling a cloud model mid-motion (over 1.3 seconds median round-trip, ~28 ticks at 20 Hz) arrives after contact has passed.",
        "Second, <strong>a single rescue does not equal lasting autonomy, and old experience can actively hurt stronger brains.</strong> Even if an upper model coaches the robot step by step today, tomorrow's perturbation starts from scratch; worse, freezing an aggressive rule that rescued a weak brain can interrupt a stronger brain's valid plan.",
        "Viewed through this single lens, two striking late-2026 threads naturally occupy its two poles. At one pole, Tencent Hunyuan's <strong>Hypa</strong> pushes the first half — <strong>making decisions for a robot online</strong> via a minimalist, privilege-free harness and <code>Code Mode</code> — to impressive open-scene breadth, yet spends multi-million-token online reasoning (~4.76M tokens / $0.52 per scene), operates above the 20–50 Hz contact loop, and does not distill single-run solutions into reusable low-cost local experience. At the other pole, Jiayi Weng's <em>Beating Neural Nets with Code</em> pushes a special case of the second half — <strong>offline compilation into standalone pure-code reflexes</strong> (down to a 365-byte pen-spinning loop) — yet relies on white-box simulators and low-dimensional privileged states without an open-RGB neural body, blocked escalation, or upgrade-triggered retirement.",
        "Our work, <strong>CaSE (Code as Shared Experience)</strong>, starts from the setting most real robots actually live in: a robot already carries a frozen neural body (<code>E</code>) for open-world vision and continuous motion, while both upper brains (<code>U</code>) and action layers (<code>E</code>) keep improving. Code is neither a disposable cloud script nor a body replacement, but <strong>reusable, upgrade-aware, and safely retirable shared experience</strong> connecting the two.",
      ],
      callout:
        "Our thesis bets on one claim: <strong>a stronger model can make better decisions for a robot; it can also improve how the robot makes decisions on its own</strong> by writing and revising executable runtime code. Because the value of experience shifts as intelligence improves, what endures across generations is not any single patch, but the counterexample regression suite governing when code steps in, stands down, or retires.",
    },
    sec2: {
      heading: "2. Why Start Bottom-Up: The Barrel Effect and Three Capability Gaps",
      beforeFig: [
        "Early on, we approached the problem top-down: given how capable foundation models are becoming, <em>what should a foundation model program in a robot?</em> Running controlled diagnostics on real frozen policies quickly forced a reversal rooted in the <strong>Barrel Effect</strong>.",
        "<strong>The value of guidance depends not on how much intelligence an upper model outputs, but on how much of it a bounded edge policy can convert into reliable physical behavior.</strong> Flipping the subject turns the starting question bottom-up: <em>what does a bounded embodied model actually need to be programmed with?</em>",
        "We treat the underlying neural policy abstractly as a frozen <code>Action Generation Layer</code> (<code>E</code>) — whether flow matching, diffusion, a world-action model, or deterministic regression — whose job is providing continuous visuomotor priors. Across 0.45B, 3B, and 7B open-weight policies, zero-leakage diagnostics separated failures into three distinct gaps:",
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
        "Controlled weight fine-tuning sharpened the <strong>Learn vs. Offload</strong> boundary. Updating the continuous action decoder on small rescue batches degraded motor fluency and hurt synergy with external logic; freezing the action decoder and tuning only the vision-language interface with contrastive normal-speed pairs did unlock conditional slow and upright control on seen tasks, yet stuffing physical modifiers into the text channel still triggered target-addressing drift on unseen tasks. Separating physical modulation into a structured channel or external runtime logic avoids that coupling altogether.",
      ],
      callout:
        "This leads to the interface axiom behind our work: <strong>a good interface should speak the language of the small model today, and expand that language tomorrow.</strong>",
    },
    sec3: {
      heading: "3. Why Code as Runtime Reference",
      paragraphs: [
        "We repeatedly pressed ourselves on one architectural question: given vision encoders, language conditioning, and continuous neural action policies, replacing language with code is dull and replacing vision with code makes little sense — so where exactly does code belong?",
        "Our answer is <strong>Code as Missing Computation</strong>: wherever the edge model falls short, program the missing computation. Sitting at the intersection of the foundation model's reasoning space and the robot's execution space, code neither replaces neural visuomotor priors nor acts as a thin synonym wrapper. We formulate it as a compact, auditable <strong>Runtime Reference</strong> running beside the frozen action generation layer.",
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
      heading: "4. The Dynamic Value of Experience: Libraries Shrink While Test Suites Grow",
      beforeFig: [
        "Stopping at \"have an LLM write code and accumulate a skill library\" collides quickly with physical reality. Two sobering cold-start boundaries showed up early in privilege-free simulation: unconstrained free-form Python rewriting failed to clear zero-regression gating across repeated rounds, and naively caching past winning commands caused widespread damage under perturbations. Physical contact is irreversible — a one-sided fix that rescues one failure routinely pushes the failure into another constraint.",
        "What unlocks safe revision is replacing coarse pass/fail labels with <strong>same-start paired counterexamples</strong>: comparing execution from the exact same physical state with the code off versus on, handing both rescued and damaged episodes back to revise applicability boundaries. In controlled tests on frozen policies, paired-counterexample revision outperformed per-episode re-querying of the same model while reducing LLM calls by more than an order of magnitude, and visibly steepened the upgrade slope when paired with stronger independent upper models.",
        "Looking across model generations exposed a deeper, more general law: <strong>the value of experience changes as intelligence improves.</strong>",
      ],
      fig2: {
        kicker: "FIGURE 2 · DYNAMIC VALUE OF EXPERIENCE",
        title: "Why Old Experience Must Abstain or Retire as Brains and Action Layers Improve",
        tabA: "Upper Brain (U₀ → U₁)",
        tabB: "Action Layer (E₀ → E₁)",
        captionA:
          "Left: upgrade returns hinge on steepening the slope from stronger brains to physical success, not just shifting intercept. Right: blind transfer of weak-brain rules disrupts strong plans, while leave-one-out regression gating abstains automatically.",
        captionB:
          "Upgrading from memoryless pi0.5 to native-memory MME-VLA lets modular code retire obsolete memory rules (C_mem) while keeping physical guards (C_phys); a coupled black-box classifier faces an all-on vs. all-off trap.",
      },
      afterFig: [
        "This shifts what the lasting asset actually is: <strong>individual code patches are temporary; the counterexample regression suite is what carries across generations.</strong> Today, paired counterexample tests block unsafe edits; tomorrow, when a stronger upper model arrives, the same tests identify aggressive rules that should stand down; later, when the underlying action policy gains native memory or stronger skills, the same tests retire obsolete code modules without retraining while keeping cross-generation physical safety guards intact.",
        "That yields a clean, falsifiable prediction: <strong>if the value of experience truly shifts as intelligence improves, then across successive generations of models, the runtime library should shrink while its regression test suite grows.</strong> It also explains why modular code matters beyond fitting a small classifier on the same features — on a stationary distribution a black box can look competitive, but across upgrades its weights entangle obsolete cognitive logic with still-vital physical guards, leaving zero-retrain transfer trapped between all-on interference and all-off fragility.",
      ],
    },
    sec5: {
      heading: "5. The Dynamic Boundary Between Code and Neural Policies",
      beforeFig: [
        "Returning to the two poles from Section 1 makes our position in the code–neural landscape clear. Pure-code heuristic learning achieves striking compression on white-box simulators with low-dimensional states, yet lacks pretrained visuomotor priors when object poses are hidden in open-world raw RGB. Conversely, privilege-free online coding agents solve broad tasks from scratch, yet run above the 20–50 Hz contact loop at high per-episode token cost and do not retain reusable local experience across runs.",
        "Rather than replacing neural policies with pure code or compressing code into a thin discrete router, we organize compact runtime code beside a frozen action layer <code>E</code> along a multi-tier spectrum: <code>C_mem</code> handles stateful temporal memory and event-triggered orchestration; <code>C_phys</code> handles 20 Hz lag compensation, stiction breakaway, and contact rollback; and <code>C_act</code> compiles atomic or dynamic motion primitives (such as millisecond timing presses, periodic swings, or resets) before seamlessly handing control back to <code>E</code> for open-world visual grasping.",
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
        "When synthesizing such runtime code, a very practical gap shows up immediately: an LLM excels at writing clean, auditable control structure — for instance, \"if free-space motion stalls, boost gain; if rotation spikes near contact, abort immediately.\" What an LLM is poor at is <strong>guessing raw physical constants from thin air</strong>: whether the stall threshold should be 0.42 or 0.58, how many hysteresis ticks filter out sensor jitter, or what gain cap avoids tipping a tall bottle. Forcing the LLM to guess those scalars blindly is a primary cause of cold-start failures.",
        "For passive-observation regimes, we therefore split evolution into two layers: <strong>the LLM writes parameterized control logic and branching structure, while lightweight gradient-free search on validation rollouts calibrates the continuous thresholds</strong> — tuning a handful of scalars in seconds without touching neural weights or test scenes, then writing the calibrated values straight back into plain Python. Combined with failure-clustered single-module edits gated by paired counterexamples, this avoids the regressions caused by rewriting an entire library at once.",
      ],
    },
    sec6: {
      heading: "6. When Evidence Must Be Generated by Acting: Active Probing and Physical Authoring Harnesses",
      beforeTrace: [
        "Everything discussed so far — the three-tier code spectrum (<code>C_mem</code>, <code>C_phys</code>, <code>C_act</code>) and same-start paired counterexamples — still shares one physical premise: <strong>the clues explaining failure are already visible in public frames and history</strong> (memory counts, visual events, or routine stiction), so comparing code-off versus code-on from the same start cleanly assigns blame.",
        "Push just that one physical variable forward. Imagine tight-fit peg insertion: the peg touches the box rim and stalls, while pre-contact frames and free-space approach look 100% identical across completely different causes — high hole friction (recoverable via compliant axial pushing), a 3–5 mm unknown-direction rim offset jam hidden inside camera and gripper blind spots (where a rigid 3-way enum structurally fails and stateful spiral/orthogonal compliance probing is needed), or an internal blocked hole (an unrecoverable wall requiring early safe stop). <strong>Without acting first, you cannot even attribute the failure.</strong>",
        "That extends <code>Runtime Reference</code> to a fourth responsibility — <strong>acting to elicit hidden physical state</strong> — and sharpens the hardest question in our thesis: <strong>when evidence must be generated by acting, where does reusable experience come from?</strong> Following the same single thread creates a three-step loop: first, 20 Hz low-risk active probing generates causal force-displacement evidence; second, when local defaults cannot recover, a compact 4-field objective blocked pack goes upward so the brain can hot-load a stateful closed-loop recovery patch (the \"deciding for the robot\" pole); third, an external authoring harness turns those hidden-contact failures and online rescues into compact, zero-token, auditable local experience (crossing into \"improving how the robot acts\").",
      ],
      trace: {
        title: "Episode Anatomy · Active Probing and Online Closed-Loop Rescue Under Hidden Contact",
        tag: "Identical pre-contact RGB & proprioception (zero visual shortcut) · Same compact runtime port",
        cols: ["Phase", "Hidden Physical State", "Passive Wait / Fixed Enum", "Active Probe + Causal Loop"],
        rows: [
          {
            t: "t₀",
            cue: "Peg stalls at hole; pre-contact frames identical",
            ow: "Cannot separate friction, offset jam, or blocked wall",
            sys: "Detects stall; starts bounded 20 Hz compliance probe",
          },
          {
            t: "t₀ + 1",
            cue: "Apply small excitation; read net force & delta",
            ow: "Waits passively or blindly tries 3-way fixed enum",
            sys: "High force + 0 advance → jam/wall; yielding → friction",
            alert: true,
          },
          {
            t: "t₀ + 2",
            cue: "Branch on live causal force-displacement response",
            ow: "Bangs blocked walls or loops on unknown offset",
            sys: "Push stiff fit; halt blocked wall; roll back on spike",
            alert: true,
          },
          {
            t: "Blocked",
            cue: "Unknown-direction rim jam beats local default",
            ow: "Sends isolated frame or raw noisy telemetry",
            sys: "Sends 4-field objective pack → upper ships stateful search patch",
          },
        ],
        foot:
          "Principle: digest noisy 20 Hz telemetry locally and send only objective physical deltas upward without pre-baked fault labels; logged rescues feed directly into the authoring harness.",
      },
      afterTrace: [
        "Trying to turn such high-rate contact rescues into persistent local code exposed a stark wall. In real GPU PhysX tests on frozen 7B VLAs, active probing and minimal causal escalation worked decisively — yet asking frontier coding models to rewrite local controllers over repeated blind rounds (given only pass/fail counts, with no contact traces, no sandbox, and no rescue seeds) hit <strong>0/7 promotions and 0/64 contact-jam rescues</strong>.",
        "That corrected an easy misconception: <strong>keeping the deployed runtime interface compact, low-bandwidth, and auditable is not a handcuff capping capability</strong> — it is the bedrock of safety verification and cross-generation retirement. What blocked the models was not a narrow runtime port, but a <strong>blind authoring environment</strong>. Thus <strong>Harness, Not Handcuffs</strong> belongs on the <strong>external Physical Authoring Harness</strong> — keeping the same compact runtime port and regression gates intact while equipping the code author with three concrete authoring pillars that bridge online rescues (Hypa's pole) into zero-token persistent reflexes (Jiayi's pole):",
      ],
      frameworkBadge: "RUNTIME INTERFACE VS. EXTERNAL AUTHORING HARNESS",
      boundaries: [
        {
          title: "01 · Contact Trace Visibility (Trace)",
          desc: "Expose public contact-window net force vectors, commanded deltas, and actual displacement time series rather than forcing blind edits from scalar counts.",
        },
        {
          title: "02 · Blind Verification Sandbox (Sandbox)",
          desc: "Let the author spend from the exact same validation rollout budget to test hypotheses and calibrate continuous thresholds inside a blind sandbox before regression gating.",
        },
        {
          title: "03 · Online Rescue Seeds (Rescue Seed)",
          desc: "Feed real logged online rescues and temporary closed-loop patches from blocked episodes into authoring, testing how 'deciding for' accelerates 'improving how it decides'.",
        },
      ],
      bridgeLabel: "Invariant Runtime Gates · Same Compact Runtime Port",
      bridgeDesc: "No matter how rich the authoring harness grows, deployed code remains bounded by three external invariants: Runtime Safety Sandbox · Blind Anti-Cheat Contract · Counterexample Regression Suite.",
    },
    takeaways: {
      heading: "Takeaways & Open Questions",
      items: [
        "<strong>Slope over intercept:</strong> When action policies stay frozen, foundation models do more than decide step by step — a local <code>Runtime Reference</code> steepens the physical return slope of upgrading to stronger brains.",
        "<strong>Bottom-up interface design:</strong> Neither scaling policy size nor stuffing constraints into text bypasses physical execution and addressing gaps; interfaces must speak the small model's language today while expanding it tomorrow.",
        "<strong>Libraries shrink while test suites grow:</strong> One-sided patches hurt prior wins and weak-brain rules disrupt strong brains; across generations, individual code patches retire while paired counterexample regression suites accumulate and endure.",
        "<strong>Separate runtime ports from authoring harnesses:</strong> Keep the deployed on-device runtime interface compact and auditable; under hidden contact, generate evidence via active probing and turn online rescues into persistent experience through a trace-, sandbox-, and rescue-seeded external authoring harness.",
      ],
      openHeading: "Three Open Questions We Are Exploring",
      openIntro:
        "We have completed three-scale capability diagnostics, real-latency local compilation comparisons, paired-counterexample revision and four-tier independent upper-model amplification, plus 8,192-episode active probing, 4,032-run multi-model causal escalation, and blind-writing hard-wall benchmarks on frozen 7B VLAs in GPU PhysX. Ongoing work unifies everything inside <code>ManiSkill3</code> — evaluating the <code>RoboMME</code> Pareto frontier, same-backbone retirement (<code>pi0.5 → MME-VLA</code>), and pure-code <code>C_act</code> probes alongside same-body <code>InsertPeg</code> hidden-contact probing and same-budget Authoring Harness ablations (<code>Trace / Sandbox / Rescue Seed</code>). More than interim numbers, three questions are what I am most excited to discuss:",
      openItems: [
        "<strong>Where the authoring bottleneck truly lies:</strong> Under a strict equal rollout budget, what actually unlocks turning one expensive online contact rescue into a zero-token local reflex — seeing force/displacement traces, testing hypotheses in a blind sandbox, or generalizing from a logged rescue to unseen offset directions?",
        "<strong>Snapshot-free counterexamples on real robots:</strong> Physical hardware has no rewind button; how cleanly can online falsification rollbacks plus low-cost paired resets build regression suites clean enough to drive retirement on real robots?",
        "<strong>Co-evolution of code experience and neural weights (Teachability):</strong> Beyond writing better external runtime references for today's frozen policies, how should future edge action models be trained so they are natively easier to guide, verify, and retire code cleanly once skills are internalized?",
      ],
    },
    refs: {
      heading: "Related Threads & References",
      items: [
        "Junqi Yang, Dongping Chen. <em>Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation</em>. <a href=\"https://arxiv.org/abs/2612.19876\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2612.19876</a>, 2026. (<a href=\"../sys05-execution-gap/\">Interactive Essay</a> · <a href=\"../../sys0.5/\">Project Page</a>)",
        "Tencent Hunyuan Hypa Team. <em>Hypa: Scaling Agents to the Physical World</em>. Minimalist privilege-free 5-tool Robot-Use Agent harness, Code Mode, and AutoRoboTask, <a href=\"https://hy.tencent.com/research/hypa\" target=\"_blank\" rel=\"noopener noreferrer\">hy.tencent.com/research/hypa</a>, Dec 2026.",
        "Jiayi Weng. <em>Beating Neural Nets with Code</em>. Heuristic learning and compiling executable code reflexes across games, vision, and dexterous manipulation, Dec 2026.",
        "Streaming & coding-agent Robot-Use Agents: <em>Skydive</em>, <em>StreamRUA</em>, <em>Kinex</em>, <em>X-Harness</em>, <em>PyRUA-Coder</em>, <em>Code as DAgger</em>, and <em>CoEvoDAgger</em>, 2026.",
        "Memory and physical benchmarks for frozen action layers: <em>RoboMME</em> (ICML 2026 Oral), <em>ManiSkill3</em>, and <em>LIBERO-PRO</em>.",
      ],
    },
  },
};
