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
      "通用基础模型几乎每个季度都在迭代，而机器人的相机、机械臂与底层动作策略一旦部署就很少重训。面对这种节奏差，更强的模型如何不只在线替机器人多答对一次，而是通过端侧运行时代码，改善机器人自己做决定的方式？这篇笔记梳理了我们在 CaSE（Code as Shared Experience）里的四条核心线索：升级回报要看斜率而非截距、代码定位为冻结动作层旁的 Runtime Reference、跨代演进时代码库应变薄而回归测试集应变厚，以及隐藏接触下如何把在线救场沉淀为常驻端侧经验。",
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
      { val: "Authoring Harness", label: "守住窄运行时端口，参考 Hypa 向作者交付五工具物理写作护栏" },
    ],
    glanceJumpHeading: "交互图示",
    glanceJumps: [
      { href: "#hero-runtime-ref", label: "Hero · 现场决策时间轴" },
      { href: "#fig-1", label: "Fig 1 · 三类缺口与持久化" },
      { href: "#fig-2", label: "Fig 2 · 动态价值与退役" },
      { href: "#fig-3", label: "Fig 3 · 代码–神经边界" },
      { href: "#fig-4", label: "Fig 4 · 主动试探与写作闭环" },
      { href: "#sec-evidence", label: "Data · 实验进展与安排", openEvidence: true },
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
      hint: "点击切换 · 悬浮查看实测",
    },
    sec1: {
      heading: "一、问题起点：如果明天换了一个更聪明的大脑，机器人能多做对几件事？",
      paragraphs: [
        "现实中的具身系统存在一种很鲜明的节奏差：上层通用基础模型几乎每个季度都在变强，更懂物理常识，也更擅长从失败里找病因；而机器人的相机、机械臂与底层动作生成策略一旦部署，往往很久都不会重训。如果明天把更聪明的新模型接到这台动作层冻结的机器人上，它究竟能多做对几件事？",
        "这里要分清两个不同的指标：<strong>截距（Intercept）</strong>与<strong>斜率（Slope）</strong>。一个把弱大脑和强大脑都同样抬高 5 个百分点的静态补丁，只抬高了截距，并没有改变升级大脑时的回报斜率。真正决定一台机器人能否持续吃下通用智能红利的，是当更强的大脑作出旧模型原本遗漏或判错的更优判断时，机器人有没有能力把这个差值兑现成真实的物理成功。",
        "在上一阶段的工作 <a href=\"../sys05-execution-gap/\">Sys0.5</a> 里，我们处理的是更靠近电机的一层：<em>计算解耦，智能协同</em>——当远端模型存在几百毫秒甚至一秒以上的延迟时，端侧依靠本地 20 Hz 本体反馈守住物理执行主权。顺着同一条思路往上一层走，问题自然推进为<strong>从“在线指导机器人”走向“改善机器人自己做决定的方式”</strong>：不和下一代基础模型拼世界知识，也不重做底层大规模运动预训练，而是研究一台动作层冻结的机器人如何把外部帮助沉淀为自身的自主能力。",
        "考虑一个再日常不过的桌面搬运任务：机械臂要把同一个细长瓶子从出发架搬到接收台。昨天工位记录写着出发架松动，需要<strong>轻拿</strong>；今天接收托盘换成了易碎材质，需要<strong>轻放</strong>；其余阶段保持正常节奏。出发前的初始画面完全一样。更聪明的大脑一眼就能分辨两天的区别，但真要把这份判断落到动作上，系统立刻会面对两个问题：",
        "第一，<strong>决定如何落实要求的关键物理证据，往往在上层说完话之后才出现。</strong>大脑出发前知道今天要轻放，却无法提前确定未来第几帧才算真正抓稳抬起、又在哪一帧开始下降接触——瓶子在夹爪里会滑、执行器会出现未预知的滞后、动作策略采样节奏也会漂移。提前写死时间窗会全面错位；等机械臂动起来再跨网轮询云端模型（实测单次往返超 1.3 秒，相当于 20 Hz 下的二十多步），最佳介入时机早已错过。",
        "第二，<strong>单次救场不等于持久能力，旧经验在新场景或更强大脑面前甚至会帮倒忙。</strong>即便上层临场看懂并救回这一次，下一次遇到相似物理变化依然要重头求助；反过来，如果把曾经替弱模型救场的一条激进规则盲目固化下来，等换上一个本来就能独立规划成功的更强大脑时，这条旧规则反而可能在不该插手的地方强行接管，把原本能做对的任务弄坏。",
        "对照近期两条备受关注的工作，可以把问题看得更清楚。在具身代理路线上，腾讯混元 <strong>Hypa</strong> 将<strong>“在线替机器人做决定”</strong>与极简无特权代理护栏推向了极高完成度：泛化范围广、人为限制极少，但单场景仍需数百万 token 级别的在线思考（约 4.76M tokens / $0.52），整体运行在 20–50 Hz 高频接触闭环之上，也不把单次解题沉淀为跨局复用的本地经验。",
        "另一项来自 Jiayi Weng 的《<em>Beating Neural Nets with Code</em>》则不是一条并列的机器人系统路线，而更像一个直接的<strong>启发</strong>——它通过 Atari、围棋乃至 365 字节的灵巧手转笔程序，促使我们重新思考 <strong>Code 本身究竟代表什么、以及可执行代码究竟能完成哪些任务和能力</strong>。同时它也自然引出了真实机器人场景下尚未回答的问题：在没有白盒低维特权状态、需要面向开放世界原始 RGB 画面与冻结神经身体协同的条件下，代码应当扮演什么角色，又如何在系统变强时退让与退役。",
        "我们正在做的 <strong>CaSE（Code as Shared Experience）</strong> 立足真实机器人最普遍的处境：机器人已经拥有一套负责开放视觉感知与基础动作的冻结神经身体（<code>E</code>），且上层大脑（<code>U</code>）与底层身体（<code>E</code>）都在持续升级。代码既不是一次性的云端遥控脚本，也不是孤立替代身体的程序，而是连接大脑与身体、<strong>可复用、可升级、也能在不再需要时安全退役的共享经验</strong>。",
      ],
      callout:
        "核心主命题：<strong>一个更强的通用模型，不仅能替机器人做更好的决定，也能通过编写与修订端侧运行时代码，改善机器人自己做决定的方式</strong>；但由于<strong>经验的价值会随着系统智能的提升而改变</strong>，真正跨代留存的不只是某段具体代码，更是决定它何时补位、退让与退役的配对反例回归测试。",
    },
    sec2: {
      heading: "二、为什么必须自下而上：木桶效应与冻结动作层的三类缺口",
      beforeFig: [
        "早期我们也习惯站在大模型一侧采用自上而下的视角：大模型能力这么强，它应该对机器人编程什么？但在真实冻结策略上做过几轮实证后，<strong>木桶效应</strong>迫使我们把视角翻转了过来。",
        "<strong>上层指导的真实价值，不取决于上层说了多少，而取决于能力受限的端侧能把多少转化为物理动作。</strong>由此，研究起点转为自下而上的追问：<em>一个能力有限的端侧动作层，究竟缺少什么计算？</em>",
        "这里我们把底层神经网络统一抽象为冻结的 <code>Action Generation Layer</code>（<code>E</code>）——无论采用流匹配、扩散策略、世界-动作模型还是确定性回归，它在系统里承担的职责都是提供连续视觉-运动先验。在 0.45B、3B 和 7B 三档开源动作策略上完成零泄漏闭环诊断后，失败原因清晰地分成三类缺口：",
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
        "真实权重微调实验帮我们进一步划清了<strong>该学进权重还是该留在外部</strong>的边界。小样本微调一旦动到连续动作解码器，就会破坏原有运动手感；即便冻住动作解码器、只调视觉-语言接口并配对正常速度对比样本，也只能在已见任务上教会慢速和直立。一放到未见任务上，塞进自然语言通道的物理修饰词仍会干扰紧凑模型的目标定位；只有把物理调制从文本通道拆出来、改走独立结构化通道或外部运行时控制，才能避开这种干扰。",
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
          title: "把判断留到未来证据出现时",
          desc: "上层模型拥有工位规则和任务意图，端侧握有 20–50 Hz 的实时本体与局部视觉。通过一段运行在动作层旁的轻量程序，上层提前规定端侧该关注哪些公开物理信号、满足什么条件时如何调整执行，以及发现异常时如何立即撤回。",
        },
        {
          title: "作为参考，而非强行接管",
          desc: "底层动作生成层已经通过大规模训练获得了丰富的连续运动先验。如果底层策略自己能顺利完成，运行时程序就应当保持沉默；只有当公开物理证据表明它需要协助时才按条件介入，一旦介入引发接触异常就立刻放手撤回。",
        },
        {
          title: "保留重新作出判断的能力",
          desc: "物体位置或动力学改变时，照抄动作轨迹会失效；滞后或几何漂移时，固定参数会错位；意图翻转时，单次结论无法复用。应当持久保存的，不是某一次的答案，而是在新物理条件下重新作出判断的能力，以及标明何时不该介入的反例。",
        },
      ],
      afterPillars: [
        "这也与 Jiayi Weng 把条件反射理解为“智能的 cache”相互呼应：昂贵的通用推理不必在每个控制周期反复调用；将其编译成端侧可独立运行的参考程序，相当于把秒级推理转化为亚毫秒、零 token 消耗、且仍可被大模型阅读、审计与局部修订的本地逻辑。",
      ],
    },
    sec4: {
      heading: "四、经验的动态价值：代码库变薄，回归测试集变厚",
      beforeFig: [
        "如果只停留在“让大模型不断写代码、往技能库里攒规则”，很快就会遇到物理世界的硬边界。在不暴露仿真真值的冷启动实验中，我们观察到两类明确失败：第一，在开放几何接口上放任模型自由重写整段 Python，即便提供配对反例，连续多轮仍难以通过零误伤门控；第二，将此前成功的指令原样缓存复用到跨扰动场景，会引发大面积误伤。原因在于物理接触不可逆，一条只管救回当前失败的单向补丁，常常会把问题转移到另一条约束上。",
        "真正打通安全修订的信号，不是粗粒度的成败标签，而是<strong>同起点配对反例</strong>：从完全相同的物理起点出发，对照关闭程序与启用程序的后果，把救回与误伤成对交给模型收缩适用条件。在受控测试中，经配对反例修订的运行时代码不仅反超了每局直接重问同一模型的表现、把上层调用压低了一个多数量级，还明显抬陡了换用更强独立大脑时的升级斜率。",
        "再往跨代演进走一步，这指向本文最核心的一条规律：<strong>经验的价值会随着系统智能的提升而改变（<em>The value of experience changes as intelligence improves</em>）。</strong>",
      ],
      fig2: {
        kicker: "FIGURE 2 · DYNAMIC VALUE OF EXPERIENCE",
        title: "上层大脑或底层动作层升级后，旧经验为何必须学会退让与退役",
        tabA: "上层升级 (U₀ → U₁)",
        tabB: "底层升级 (E₀ → E₁)",
        captionA:
          "左：pi0.5-3B 上四档独立大脑的实测升级斜率（1,152 局，Qwen→3.8-Flash/4-Neon 净协同放大 +6.5 pp）；右：弱脑规则盲迁强脑会引发过干预，按回归测试留一门控则自动退让（悬浮各模型列查看明细）。",
        captionB:
          "以同家族底座升级（无记忆 pi0.5 → 原生记忆 MME-VLA）为例：模块化代码可借回归测试自动退役 C_mem、保留物理护栏 C_phys；参数耦合的非代码黑盒则陷入全开误伤或全关失护的两难。",
      },
      afterFig: [
        "因此，真正跨代留存的核心资产不只是某一代具体代码，而是与之绑定沉淀下来的<strong>配对反例回归测试集</strong>。在迭代修订时，它拦住会损伤旧能力的修改；换用更强的大脑时，它客观识别不再必要的激进接管规则并令其退让；当底层动作策略具备了原生记忆或更稳的运动能力时，同一套测试又能在零重训的前提下，标定哪段外置代码可以安全退场，只把跨代仍有效的物理护栏留下来。",
        "这也带来了一个可证伪的长期预言：<strong>如果经验的价值确实会随着系统智能的提升而改变，那么跨越连续几代模型时，运行时代码库应当逐渐变薄，而配对回归测试集应当不断变厚。</strong>",
        "它同时也正面回答了为什么非得是模块化代码，而不是拿同样特征训一个黑盒小分类器。在固定分布上，黑盒或许能追平代码；可一旦跨代升级，它把过时的记忆逻辑和仍有用的物理护栏耦合在同一组参数里，不重采数据重训就只能全开或全关，而模块化代码天然支持逐条审计、局部修改与按需退役。",
      ],
    },
    sec5: {
      heading: "五、代码与神经网络的动态边界：多级谱系与两层分工",
      beforeFig: [
        "把 Jiayi Weng 关于代码能力上限的启发，与 Hypa 这类在线代码代理的实践放在一起看，就能更清楚地划出代码与神经网络之间的分工。纯代码启发式编译在白盒仿真和低维物理状态上展示了代码远超“胶水路由”的表达能力，但进入不暴露物体真值坐标的开放世界原始 RGB 场景后，它缺少预训练神经网络的开放视觉-运动先验。反过来，在线无特权代码代理虽然能直接跨任务求解，但在慢时钟在线推理之下，依然需要本地低延迟闭环来接住高频接触和跨局复用。",
        "因此，我们既不主张用纯代码取代神经网络，也不把代码压扁成一层离散路由，而是将冻结动作层 <code>E</code> 身旁的短小运行时代码展开为三级连续谱系：<code>C_mem</code> 负责跨时间状态机与按需查图编排；<code>C_phys</code> 负责 20 Hz 滞后补偿、静摩擦突破与接触证伪回滚；<code>C_act</code> 则在定时按键、周期摆动、复位脱困等低维精确子段直接输出动作，完成后无缝交回神经动作层 <code>E</code> 处理开放视觉抓放。",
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
          "概念分工示意（非实测占比）：切换三种设定，看认知状态机 C_mem、高频物理护栏 C_phys、编译原子基元 C_act 与神经动作层 E 的职责如何流动。悬浮色块查看边界说明。",
      },
      afterFig: [
        "在具体合成这类端侧代码时，会遇到一个直接的困难：大模型擅长写出清晰、可审计的控制骨架与分支条件（例如“自由空间持续迟滞就加大增益，靠近接触且旋转突增就立刻撤回”），但不擅长凭空猜准具体的物理常数——比如迟滞阈值该设 0.42 还是 0.58、防抖窗口需要连续几帧、增益上限取多少才不碰倒细长瓶。要求模型一次猜中这些标量，往往是冷启动反复失败的原因。",
        "因此我们把被动观测场景下的代码演化拆成清晰的两层分工：<strong>大模型负责写结构和参数化接口，连续阈值与控制参数则交给验证集上的轻量无梯度校准去贴合真实物理。</strong>具体做法是在几十秒的本地仿真回放里微调这几个标量，不动神经网络权重、也不接触测试集，标定完再写回纯 Python 代码。随后把失败轨迹按物理或记忆失效类型分桶，每次只对相关的那一个小模块做局部修改并通过反例回归门控，避免整库推倒重写时修好一处、改坏旧能力。",
      ],
    },
    sec6: {
      heading: "六、当证据必须靠行动制造时：主动试探与外部物理写作护栏",
      beforeTrace: [
        "前面讨论的三级代码谱系（<code>C_mem</code>、<code>C_phys</code>、<code>C_act</code>）以及同起点配对反例，其实共享同一个物理前提：<strong>导致失败的线索在公开画面和历史里本就看得见</strong>（比如记忆计数、视觉事件或常规静摩擦），因此直接在同一物理起点对比“开代码与关代码”，就能干净地归因并标出反例。",
        "如果把这一个物理前提再推进一步呢？设想一个紧配合插孔任务：插销末端碰到盒孔后停住了，而接触之前的相机画面与自由空间接近轨迹完全一模一样。此时“停住了”本身高度模糊——可能是孔壁高摩擦，持续顺应推入就能进去；可能是孔缘存在几毫米未知方向的偏心卡阻，藏在相机与夹爪盲区里，固定三选一枚举碰不对方向，必须做有状态的顺应寻孔；也可能是孔道内部被刚性挡板堵死，怎么推都插不进去，只能安全止损。<strong>不动一下试探，连这次失败该怎么归因都不知道。</strong>",
        "这把 <code>Runtime Reference</code> 自然推进到了第四层职责——<strong>为了获取隐藏物理状态而行动</strong>，也把主命题里最难的一段转换摆到了台前：<strong>当物理证据必须靠行动来制造时，可复用的端侧经验从哪里来？</strong>沿着同一条主线，系统走完一条三步闭环：先由端侧在 20 Hz 上做低风险主动试探，把因果证据“问”出来；本地兜不住时，只把压缩后的最小因果包交给上层，由上层按需下发有状态闭环补丁完成在线救场；最后再把这些隐藏接触失败与救场记录沉淀成零 token、可审计的常驻端侧经验，完成从“替机器人做决定”到“改善机器人自己做决定”的跨越。",
      ],
      fig4: {
        kicker: "FIGURE 4 · ACTIVE PROBING UNDER HIDDEN CONTACT",
        title: "同一初帧下的三种隐藏接触现场：被动等待 vs. 20 Hz 主动试探闭环",
        faults: [
          { id: "stiff", label: "高接触摩擦 (Stiff Fit)" },
          { id: "jam", label: "未知方向偏心卡阻 (Rim Jam)" },
          { id: "blocked", label: "内部堵孔越界 (Blocked Hole)" },
        ],
        caption:
          "切换三种接触前画面完全一致（max ΔRGB = 0）的隐藏物理现场：靠 20 Hz 小幅顺应试探读取净外力与位移增量，将“顺应推入 / 最小因果上报 / 诚实早停”干净分开（悬浮查看交接原则）。",
      },
      afterTrace: [
        "这一设计也与当前通用 Agent 范式的演进方向直接同频。以编码代理和腾讯 <strong>Hypa</strong> 为代表的现代代理工程逐渐收敛到两条共识：一是<strong>主从上下文隔离</strong>——不要把低层高频脏遥测直接灌进主大脑，而是让端侧先消化 20 Hz 试错，只在兜不住时递交最小客观因果包；二是<strong>少手铐、强护栏（Harness, Not Handcuffs）</strong>——与其堆砌脆弱的提示词规则，不如给强模型交付极简无特权的工具接口。但在 20–50 Hz 不可逆物理接触里，并不能照搬百万 token 的慢时钟在线遥控。我们给出的同步方式是<strong>双时钟切分</strong>：把部署在机械臂上的运行时端口继续压得短小、亚毫秒、可审计，而把 Agent 式的极简工具护栏和自主试错循环建到外部写作一侧。",
        "前期实验正印证了这套切分的必要。在真实 GPU 物理仿真（冻结 7B VLA）上，主动试探和最小因果上报均显著奏效；但当多档前沿编码模型没有任何诊断与试错工具、仅凭静态成败摘要连续多轮盲写控制器时，全部 7 组均未通过晋升门控（<strong>0/7 晋升</strong>），接触卡阻部署同样全线归零（<strong>0/64</strong>）。制约模型的不是端侧端口太窄，而是写作环境过于盲目。参考 <strong>Hypa</strong> 的极简工具交付思路，我们向编码代理交付一组<strong>盲视野五工具物理写作护栏（Authoring Harness）</strong>：在基础的 <code>brief</code> / <code>submit</code> 闭环之上，让代理自主调用 <code>trace</code>、<code>test</code> 与 <code>rescue</code> 排查接触波形、在同预算沙箱里验证假设、借鉴脱敏在线救场，最终把昂贵的在线救场蒸馏为 <code>&lt; 1 ms</code>、零 token 的常驻端侧反射，也自然指向未来的原生 <strong>Edge Action Agent</strong>：",
      ],
      pipelineCaption: "事件流架构视图（Agent · Event Stream · Blind Authoring Runtime）：按 [1]→[6] 展示五工具各自承担的诊断、试测、借鉴与回归晋升角色（悬浮三栏查看细节）。",
      frameworkBadge: "HYPA-INSPIRED 5-TOOL PHYSICAL AUTHORING HARNESS",
      baseToolsLabel: "基础写作闭环（所有对照共用）",
      baseTools: [
        {
          title: "brief()",
          desc: "查看盲视野端口契约、公开传感器参考量级、成功/失败局关键分位数与剩余预算，先对齐物理标尺再动手改代码。",
        },
        {
          title: "submit()",
          desc: "先做语法与安全沙箱预检（失败不扣仿真预算），再跑完整验证与活反例回归门控，满足安全底线且零退化才晋升。",
        },
      ],
      toolsLabel: "按需交付的三项核心工具（同预算逐项消融）",
      boundaries: [
        {
          title: "trace()",
          desc: "按需调阅任意失败或分叉局的公开净外力矢量、指令增量与实际位移时间序列，消除固定截断摘要造成的物理盲区。",
        },
        {
          title: "test()",
          desc: "在严格对齐的总仿真预算内，对选定局跑盲视野局部试测、检验假设并标定连续阈值，再回看 trace() 核验效果。",
        },
        {
          title: "rescue()",
          desc: "调取上层在受阻现场成功救场并经脱敏清洗的因果记录与临时补丁，直接检验“替机器人做决定”如何加速沉淀为本地经验。",
        },
      ],
      bridgeLabel: "Invariant Runtime Gates · 同一短小运行时端口",
      bridgeDesc: "写作侧按 Hypa 思路交付五工具护栏，但部署到端侧的运行时代码始终锁死三道外部硬底线：物理安全沙箱 · 盲视野反作弊契约 · 活反例回归测试集。",
    },
    takeaways: {
      heading: "小结与开放问题",
      items: [
        "<strong>看斜率而不只看截距：</strong>在底层动作策略冻结时，通用模型的价值不只在于每步替机器人做决定，更在于通过端侧 <code>Runtime Reference</code> 抬陡换用更强大脑时的物理回报斜率。",
        "<strong>自下而上的接口观：</strong>扩尺与纯文本微调都绕不开物理执行与寻址断层；好的接口必须先贴合受限端侧今天的能力边界，再随两端演进扩展能力语言。",
        "<strong>代码库变薄，测试集变厚：</strong>单向修补会伤旧能力，弱脑规则会打断强脑规划；随着上下层变强，具体干预代码应当按需退让与退役，跨代沉淀的核心资产是反例回归测试集。",
        "<strong>分清运行时接口与物理写作护栏：</strong>部署在端侧的运行时端口应当始终短小可审计；面对接触前不可分的隐藏物理，突破口在于用主动试探制造证据，并参考 Hypa 向编码代理交付极简无特权五工具（<code>brief / trace / test / rescue / submit</code>），在外部写作护栏里把在线救场沉淀为常驻经验。",
      ],
      openHeading: "仍在探索的三个开放问题",
      openIntro:
        "目前这条主线已完成前期三尺度诊断、真实延迟编译对照、配对反例修订与四档独立上层放大、<code>RoboMME</code> 1,600 局同族底座基线，以及冻结 7B VLA 上的 8,192 局主动试探、4,032 条多模型因果上报与盲写硬墙测试（详见下方折叠栏图文与进度表）。眼下我们在统一的 <code>ManiSkill3</code> 生态内推进 <code>RoboMME</code> 帕累托前沿、同底座受控退役（<code>pi0.5 → MME-VLA</code>）与纯代码 <code>C_act</code> 边界探针，并在同底座 <code>InsertPeg</code> 上验证隐藏接触主动试探与同预算五工具写作护栏消融。比起阶段性分数，更期待和同行讨论三件事：",
      openItems: [
        "<strong>物理写作护栏的真正瓶颈在哪：</strong>在严格同预算下把一次昂贵的在线救场沉淀成短小本地反射，决定成败的关键究竟是调阅物理波形（<code>trace</code>）、盲视野沙箱试错（<code>test</code>），还是借鉴脱敏在线救场（<code>rescue</code>）泛化到未见物理方向？",
        "<strong>真机无回档的反例沉淀：</strong>真实硬件没有仿真快照回档键，如何用在线证伪回滚叠加低成本配对复位，在真机上攒出足够干净、能够跨代驱动退役的回归测试集？",
        "<strong>代码经验与底层权重的长期共演化：</strong>除了给今天的冻结策略写更好的外置运行时参考，下一代端侧动作模型自身该怎么训练（可教性 Teachability），才能天生更容易被代码和通用大脑指导、核验，并在能力内化后让旧代码体面退场？",
      ],
    },
    evidence: {
      summaryTitle: "实验进展与安排 · 展开查看已有实证、对比图与完整路线图",
      summaryMeta: "4 组已核验实证图解 · 主线与探索段路线图",
      resultsHeading: "一、已经完成的关键实验：我们在测什么，看到了什么？",
      resultsIntro:
        "下面按研究主线拆成四块，把目前已经跑完、零特权泄漏核验过的仿真结果用白话和简图摆出来（四档独立上层的升级斜率已在正文 Figure 2 交互展示，此处不重复）。",
      cards: [
        {
          id: "three-scale",
          tag: "已完成 · 三尺度能力诊断",
          title: "为什么不能只靠把动作策略做大，或者把物理要求写进自然语言提示？",
          body: "我们在 LIBERO 上用同一套桌面任务，从 0.45B 一路测到 3B 和 7B 三个尺度。结果很直观：模型变大确实让它更能听懂换一种说法的同义改写，但让它“放慢速度”或“保持直立”时，3B 和 7B 照样按原速走，换目标物体更是三档归零。小样本微调也很容易伤到原有运动手感，甚至在未见任务上把目标定位搞乱；只有把物理约束从自然语言里拆出来、走独立结构化通道，未见任务的联合成功率才会大幅跃升。另外，针对整体平移 -20 cm 这类空间偏移，把本体坐标和第三人称画面同步重居中只需多花 1.5 ms，就能消掉 pi0.5 95.8% 的漂移，无需浪费高层代码演化去反复打补丁。",
        },
        {
          id: "latency-ce",
          tag: "已完成 · 真实延迟与配对反例",
          title: "延迟远程为什么救不了现场？为什么修订端侧代码必须给“配对反例”？",
          body: "第一组对照测试了真实云端往返延迟（实测中位 1.39 秒，约 20 Hz 下的 28 步）叠加未知执行器滞后（实际阶段漂移 21–27 步）：固定参数和 15–30 步延迟远程在双分支任务上全线归零，开发集调好的固定时间窗也会因漂移大幅下跌，而出发前一次编译出的本地微程序能稳住阶段对齐；加上 20 Hz 接触证伪回滚后，三尺度均达最优且细长酒瓶从 0/18 逆转至 15/18。第二组测试了在 120 局未见任务上如何修订代码：早先放任模型自由写 Python 连续 3 轮 0 晋升、原样缓存旧指令更是崩到 1/48（33 次误伤）；换成“同一物理起点对比开/关代码”的配对反例后，修订出的程序不仅反超了每局直接重问同一大模型，还把每成功局的调用次数压低了 46 倍、误伤减半。",
        },
        {
          id: "robomme-base",
          tag: "已完成 · 统一 ManiSkill3 底座摸底",
          title: "把底座升级到原生记忆模型后，为什么外置物理护栏依然不能一起扔掉？",
          body: "为了让跨代经验退役实验有干净的同家族底座，我们在官方 RoboMME（8 个记忆操作任务 × 20 局测试 × 标称与接触粘滞双切片）上，先在 A100 跑完了 1,600 局 5 路基线。可以看到一条非常清晰的张力：从无记忆底座（E₀）升级到官方微调出原生视觉记忆的 MME-VLA（E₁）后，标称成功率确实大涨 25 个百分点，但代价是单块推理慢了 4.34 倍，而且一旦在接触段加入物理粘滞，成功率直接骤跌 18.8 个百分点；用同样特征拟合的轻量黑盒模型（GBDT / MLP）则几乎停在原地。这直接搭好了验证“记忆模块自动退役、物理护栏跨代留存”的舞台。",
        },
        {
          id: "exploration",
          tag: "已完成 · 探索段前置实证（冻结 7B VLA）",
          title: "接触前画面完全一样时，主动试探和最小因果上报管用吗？盲写代码卡在哪？",
          body: "在 ManiSkill3（WidowX + 冻结 7B VLA）的隐藏接触场景里，我们完成了三段前置摸底：第一，用净外力消去夹爪内夹力后，2 步小幅主动试探同时把接触卡阻从几乎归零救起、拉回滞后恢复率，并把越界撞墙减少 6.9 倍；第二，受阻上行测试覆盖 7 档视觉模型 × 6 种信息通道（4,032 条闭环），发现只给单帧画面时越强的模型反而错得越多（-20.8 pp），而传试探前后对比帧或 4 字段最小因果包能把离线识别拉到 84.4%、闭环救回提升到 52.1% 且撞墙降 5 倍；第三，不给接触波形和验证沙箱、让 7 组前沿模型直接靠成败统计盲写本地控制器时，全部 0/7 未通过门控、卡阻部署 0/64——清楚暴露出瓶颈在外部写作环境，而不是端侧端口太窄。",
        },
      ],
      roadmapHeading: "二、整体实验安排与当前进度（已完成 / 正在推进 / 预期计划）",
      roadmapIntro:
        "为了不再停留在慢时钟规划器外壳的噪声里，全部核心实验与探索实验现已统一收束进 ManiSkill3 真实 GPU 物理仿真生态，按三条线推进：",
      tracks: [
        {
          name: "地基诊断与受控机理验证",
          summary: "支撑 §1–§4 的前期能力边界、延迟对照、反例修订与升级斜率锚点，已全部收口。",
          items: [
            { status: "done", statusLabel: "已完成", text: "三尺度能力光谱（0.45B / 3B / 7B）、文本微调边界、独立结构化通道解耦与联合重居中消融。" },
            { status: "done", statusLabel: "已完成", text: "1.39 秒真实延迟下的本地编译微代码对照、20 Hz 接触证伪回滚安全外壳，以及自由盲写 0 晋升 / 原样缓存 1/48 冷启动边界。" },
            { status: "done", statusLabel: "已完成", text: "120 局未见配对反例修订（反超每局重问且省 46× 调用）与双底座四档独立上层升级放大（pi0.5 +6.5 pp、SmolVLA +7.2 pp）。" },
          ],
        },
        {
          name: "主实验线 · RoboMME（ManiSkill3）帕累托前沿与跨代退役",
          summary: "重点回答两件事：相对外部强基线是否打出更优的成功率/调用/延迟前沿，以及代码库是否真的随上下层变强而退让与退役。",
          items: [
            { status: "done", statusLabel: "已完成", text: "1,600 局同族底座（无记忆 E₀ vs. 原生记忆 E₁）与同特征非代码基线（GBDT / MLP）A100 基准评测。" },
            { status: "active", statusLabel: "正在推进", text: "补齐在线 VLM 轮询与外部全栈参考基线（X-Harness / SimpleMemVLA），并跑通配对反例驱动的空库演化与消融，画出完整的帕累托前沿。" },
            { status: "planned", statusLabel: "预期安排", text: "双轴缩放与自动退让：对比弱/中/强作者模型写代码的能力（Author Scaling），并用同一套活回归测试在多档独立大脑间检验零硬编码自动退让（User Scaling）。" },
            { status: "planned", statusLabel: "预期安排", text: "同底座受控退役：把同一套模块化代码与回归测试零重训迁至 E₀ → E₁，检验记忆模块 C_mem 自动退役、高频护栏 C_phys 留存，对比黑盒全开/全关陷阱，并补一组纯代码原子动作 C_act 边界探针。" },
          ],
        },
        {
          name: "探索实验线 · 隐藏接触下的主动试探与物理写作护栏",
          summary: "沿着“跨机械臂动机墙（已完结）→ 同底座 InsertPeg 主战场 → 回马枪防过拟合复验”三拍推进，验证如何把在线救场沉淀为常驻本地经验。",
          items: [
            { status: "done", statusLabel: "已完成", text: "第一拍（BridgeV2 + 冻结 7B VLA）：8,192 + 2,560 局主动试探、4,032 条 7 模型最小因果上报、48 对按需补丁，以及 7 臂盲写 0/7 晋升与 2,048 局部署 0/64 卡阻硬墙。" },
            { status: "active", statusLabel: "正在推进", text: "参考 Hypa 设计的极简无特权五工具物理写作护栏（brief / trace / test / rescue / submit + 同预算账本与防泄漏门控）已完成离线工程与 CPU 验收，待主实验释放显卡后上卡。" },
            { status: "planned", statusLabel: "预期安排", text: "第二拍（同底座 InsertPeg 紧配合隐藏接触）：在零人工包装器、接触前完全不可分的四工况（正常 / 高摩擦 / 未见方向偏心卡阻 / 内部堵孔）上，先验证主动试探 + 按需闭环补丁击败固定三选一枚举，再在严格同预算下逐项消融 trace / test / rescue 工具并做作者缩放与预算缩放，剖析演化出的高频代码结构。" },
            { status: "planned", statusLabel: "预期安排", text: "第三拍（跨机械臂回马枪复验）：把未做任务特调的同一套外部写作护栏拉回第一拍 7B VLA 的 0/64 卡阻现场复验，双重检验演化出的本地代码和写作护栏都不针对单一任务过拟合。" },
          ],
        },
      ],
      note: "口径说明：以上全部已汇报数据均严格禁止特权物体位姿、任务真值标签与早停信号泄漏；正在修复重跑或未最终验收的中间结果暂未列入，待全部验收后再同步更新。",
    },
    refs: {
      heading: "相关工作与思考线索",
      items: [
        "Junqi Yang, Dongping Chen. <em>Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation</em>. <a href=\"https://arxiv.org/abs/2612.19876\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2612.19876</a>, 2026. (<a href=\"../sys05-execution-gap/\">Interactive Essay</a> · <a href=\"../../sys0.5/\">Project Page</a>)",
        "Tencent Hunyuan Hypa Team. <em>Hypa: Scaling Agents to the Physical World</em>. Minimalist privilege-free 5-tool Robot-Use Agent harness, Code Mode, and AutoRoboTask, <a href=\"https://hy.tencent.com/research/hypa\" target=\"_blank\" rel=\"noopener noreferrer\">hy.tencent.com/research/hypa</a>, Dec 2026.",
        "Jiayi Weng. <em>Beating Neural Nets with Code</em>. Heuristic learning and compiling executable code reflexes across games, vision, and dexterous manipulation, <a href=\"https://github.com/Trinkle23897/beating-neural-nets\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>, Dec 2026.",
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
      "General foundation models improve almost every quarter, while a deployed robot's cameras, arms, and action policy rarely get retrained. How can stronger models move from making single-episode decisions for a robot to improving how it decides on its own? This note traces four core threads behind CaSE (Code as Shared Experience): why upgrade returns are about slope rather than intercept, why code sits beside frozen policies as a compact Runtime Reference, why libraries should shrink while regression suites grow, and how an external Physical Authoring Harness turns hidden-contact rescues into persistent local experience.",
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
      { val: "Authoring Harness", label: "Keep the runtime port narrow; deliver a Hypa-style 5-tool authoring harness" },
    ],
    glanceJumpHeading: "Interactive Figures",
    glanceJumps: [
      { href: "#hero-runtime-ref", label: "Hero · Deferred Decisions" },
      { href: "#fig-1", label: "Fig 1 · Gaps & Persistence" },
      { href: "#fig-2", label: "Fig 2 · Dynamic Value" },
      { href: "#fig-3", label: "Fig 3 · Code–Neural Split" },
      { href: "#fig-4", label: "Fig 4 · Probing & 5-Tool Loop" },
      { href: "#sec-evidence", label: "Data · Results & Roadmap", openEvidence: true },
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
      hint: "Click to switch · Hover for data",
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
        "Two recent threads sharpen this question from complementary angles. On the embodied-agent side, Tencent Hunyuan's <strong>Hypa</strong> pushes the first half — <strong>making decisions for a robot online</strong> via a minimalist, privilege-free harness and <code>Code Mode</code> — to impressive open-scene breadth. Yet it spends multi-million-token online reasoning (~4.76M tokens / $0.52 per scene), operates above the 20–50 Hz contact loop, and does not distill single-run solutions into reusable low-cost local experience.",
        "Separately, Jiayi Weng's <em>Beating Neural Nets with Code</em> is less a competing robotics architecture than a sharp <strong>inspiration</strong>: through Atari, Go, and a 365-byte pen-spinning loop, it prompts us to rethink what Code itself represents and what tasks executable code can carry. At the same time, it leaves open how code operates without white-box privileged states, alongside an open-RGB neural body, with blocked escalation and upgrade-triggered retirement.",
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
        "Controlled weight fine-tuning sharpened the <strong>Learn vs. Offload</strong> boundary. Updating the continuous action decoder on small rescue batches degraded motor fluency and hurt synergy with external logic. Freezing the action decoder and tuning only the vision-language interface with contrastive normal-speed pairs did unlock conditional slow and upright control on seen tasks — yet on unseen tasks, stuffing physical modifiers into the text channel still triggered target-addressing drift. Moving physical modulation out of text into a structured channel or external runtime logic avoids that coupling altogether.",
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
          title: "Decide When Evidence Arrives",
          desc: "The upper model holds task intent and station rules; the edge holds live 20–50 Hz proprioception and local vision. By shipping a compact program beside the action policy, the upper model specifies in advance which public signals to watch, how to adjust when conditions hold, and when to back off.",
        },
        {
          title: "A Reference, Not a Takeover",
          desc: "A frozen action layer already carries rich continuous visuomotor priors. When the base policy succeeds on its own, the runtime reference stays silent — intervening only on public evidence of need and releasing control immediately if contact instability appears.",
        },
        {
          title: "Keep the Ability to Decide Again",
          desc: "Replaying a trajectory fails once poses or dynamics shift; fixed scalars drift under lag; single-shot conclusions break when intent flips. What should persist is not a single past answer, but the ability to make the decision again under new physical conditions — alongside counterexamples marking when not to act.",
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
          "Left: verified upgrade curve on pi0.5-3B across 4 disjoint upper models (1,152 eps; +6.5 pp net synergy from Qwen-3B to Flash/Neon). Right: blind transfer disrupts strong plans, while leave-one-out regression gating abstains automatically (hover each model column for details).",
        captionB:
          "In a same-family upgrade from memoryless pi0.5 to native-memory MME-VLA, modular code can retire obsolete memory rules (C_mem) via regression tests while keeping physical guards (C_phys); a coupled black box faces an all-on vs. all-off trap.",
      },
      afterFig: [
        "This shifts what the lasting asset actually is: <strong>individual code patches are temporary; the counterexample regression suite is what carries across generations.</strong> Today, paired counterexample tests block unsafe edits; tomorrow, when a stronger upper model arrives, the same tests identify aggressive rules that should stand down; later, when the underlying action policy gains native memory or stronger skills, the same tests retire obsolete code modules without retraining while keeping cross-generation physical safety guards intact.",
        "That yields a clean, falsifiable prediction: <strong>if the value of experience truly shifts as intelligence improves, then across successive generations of models, the runtime library should shrink while its regression test suite grows.</strong>",
        "It also explains why modular code matters beyond fitting a small classifier on the same features. On a stationary distribution, a black box can look competitive; across upgrades, however, its weights entangle obsolete cognitive logic with still-vital physical guards, leaving zero-retrain transfer trapped between all-on interference and all-off fragility.",
      ],
    },
    sec5: {
      heading: "5. The Dynamic Boundary Between Code and Neural Policies",
      beforeFig: [
        "Putting the inspiration from heuristic pure-code compilation alongside privilege-free online coding agents clarifies the boundary between code and neural policies. Pure-code compilation shows that code can reach far beyond thin routing in white-box low-dimensional physics, yet lacks pretrained visuomotor priors when object poses are hidden in open-world raw RGB. Conversely, online coding agents solve broad tasks from scratch, yet run above the 20–50 Hz contact loop at high per-episode token cost and do not retain reusable local experience across runs.",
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
          "Conceptual division of labor (illustrative, not measured percentages): switch regimes to see how roles shift across C_mem, C_phys, C_act, and frozen neural E. Hover any segment for details.",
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
        "Push just that one physical variable forward. Imagine tight-fit peg insertion: the peg touches the box rim and stalls, while pre-contact frames and free-space approach look identical across completely different causes. It could be high hole friction that yields to steady axial pushing, a 3–5 mm unknown-direction rim offset jam hidden in camera and gripper blind spots where a rigid 3-way enum structurally fails and stateful compliance search is required, or an internal blocked hole that demands an early safe stop. <strong>Without acting first, you cannot even attribute the failure.</strong>",
        "That extends <code>Runtime Reference</code> to a fourth responsibility — <strong>acting to elicit hidden physical state</strong> — and sharpens our hardest question: <strong>when evidence must be generated by acting, where does reusable experience come from?</strong> Following the same thread yields a three-step loop: first, 20 Hz low-risk active probing elicits causal force-displacement evidence; second, when local defaults stall, a compact 4-field objective blocked pack goes upward so the brain can hot-load a stateful recovery patch; third, an external authoring harness turns those hidden-contact failures and online rescues into compact, zero-token local experience — crossing from deciding for the robot to improving how it decides.",
      ],
      fig4: {
        kicker: "FIGURE 4 · ACTIVE PROBING UNDER HIDDEN CONTACT",
        title: "Three Hidden Contact Regimes From an Identical Frame: Passive Wait vs. 20 Hz Active Probing",
        faults: [
          { id: "stiff", label: "Stiff Friction" },
          { id: "jam", label: "Unknown Rim Offset Jam" },
          { id: "blocked", label: "Internal Blocked Hole" },
        ],
        caption:
          "Switch across three visually identical pre-contact regimes (max ΔRGB = 0): bounded 20 Hz active probing reads net force vs. advance to separate compliant pushing, minimal causal escalation, and safe early stopping (hover for details).",
      },
      afterTrace: [
        "This design also syncs directly with where modern coding and embodied agents are converging. Systems like coding agents and Tencent Hunyuan's <strong>Hypa</strong> share two lessons: <strong>main/sub-agent context isolation</strong> (digest noisy 20 Hz telemetry locally and escalate only a compact objective causal summary when blocked) and <strong>Harness, Not Handcuffs</strong> (give strong models minimal, privilege-free tools instead of fragile prompt rules). Yet slow-clock, multi-million-token online loops cannot run directly inside 20–50 Hz irreversible contact. Our synthesis is a clean <strong>two-speed split</strong>: keep the deployed on-device runtime port compact, sub-millisecond, and auditable, while moving the full agentic tool harness and autonomous diagnosis loop onto the external authoring side.",
        "Earlier GPU PhysX probes confirmed why that split matters. On frozen 7B VLAs, active probing and minimal causal escalation worked decisively, yet asking frontier coding models to edit local controllers blindly — without diagnostic or testing tools, fed only static pass/fail summaries — hit <strong>0/7 promotions and 0/64 contact-jam rescues</strong>. Drawing directly on <strong>Hypa</strong>'s minimalist tool-delivery paradigm, we deliver <strong>five blind tools</strong> to the coding agent inside the <strong>external Physical Authoring Harness</strong>: beyond a basic <code>brief</code> / <code>submit</code> loop, the agent autonomously calls <code>trace</code>, <code>test</code>, and <code>rescue</code> under a matched rollout budget to distill expensive online rescues into <code>&lt; 1 ms</code>, zero-token local reflexes — pointing toward a native <strong>Edge Action Agent</strong>:",
      ],
      pipelineCaption: "Event-stream architecture (Agent · Event Stream · Blind Authoring Runtime): steps [1]→[6] show the concrete role of each tool across diagnosis, sandbox testing, rescue seeding, and regression promotion (hover any column for details).",
      frameworkBadge: "HYPA-INSPIRED 5-TOOL PHYSICAL AUTHORING HARNESS",
      baseToolsLabel: "Core Authoring Loop (Shared Across All Arms)",
      baseTools: [
        {
          title: "brief()",
          desc: "Read the blind runtime contract, public sensor reference scales, passing-vs-failing quantiles, and remaining budget before editing.",
        },
        {
          title: "submit()",
          desc: "Pre-check syntax and sandbox safety (zero rollouts charged on failure), then run full validation and living regression gating before promotion.",
        },
      ],
      toolsLabel: "Three Delivered Authoring Tools (Ablated Under Matched Budget)",
      boundaries: [
        {
          title: "trace()",
          desc: "Inspect public net force vectors, commanded deltas, and actual displacement time series on any episode slice, removing fixed-window blindness.",
        },
        {
          title: "test()",
          desc: "Spend from the exact same rollout budget to run cheap blind-sandbox probes on chosen episodes, verify hypotheses, and tune thresholds before submitting.",
        },
        {
          title: "rescue()",
          desc: "Query sanitized, zero-leakage online rescue exemplars and temporary patches from blocked episodes to seed persistent local experience.",
        },
      ],
      bridgeLabel: "Invariant Runtime Gates · Same Compact Runtime Port",
      bridgeDesc: "While authoring adopts a Hypa-style 5-tool harness, deployed on-device code stays bounded by three external invariants: Runtime Safety Sandbox · Blind Anti-Cheat Contract · Living Regression Suite.",
    },
    takeaways: {
      heading: "Takeaways & Open Questions",
      items: [
        "<strong>Slope over intercept:</strong> When action policies stay frozen, foundation models do more than decide step by step — a local <code>Runtime Reference</code> steepens the physical return slope of upgrading to stronger brains.",
        "<strong>Bottom-up interface design:</strong> Neither scaling policy size nor stuffing constraints into text bypasses physical execution and addressing gaps; interfaces must speak the small model's language today while expanding it tomorrow.",
        "<strong>Libraries shrink while test suites grow:</strong> One-sided patches hurt prior wins and weak-brain rules disrupt strong brains; across generations, individual code patches retire while paired counterexample regression suites accumulate and endure.",
        "<strong>Separate runtime ports from authoring harnesses:</strong> Keep the deployed on-device runtime interface compact and auditable; under hidden contact, generate evidence via active probing and deliver a Hypa-inspired minimal 5-tool authoring harness (<code>brief / trace / test / rescue / submit</code>) to distill online rescues into persistent local code.",
      ],
      openHeading: "Three Open Questions We Are Exploring",
      openIntro:
        "We have completed three-scale capability diagnostics, real-latency local compilation comparisons, paired-counterexample revision with four-tier independent brain amplification, the 1,600-ep <code>RoboMME</code> same-backbone baseline, and frozen 7B VLA benchmarks covering 8,192 active-probing episodes, 4,032 causal escalations, and blind-writing hard walls (see the collapsible progress section below for charts and full roadmap). Ongoing work in unified <code>ManiSkill3</code> evaluates the <code>RoboMME</code> Pareto frontier, same-backbone retirement (<code>pi0.5 → MME-VLA</code>), and pure-code <code>C_act</code> probes alongside <code>InsertPeg</code> active probing and matched-budget 5-tool Authoring Harness ablations. More than interim numbers, three questions are what I am most excited to discuss:",
      openItems: [
        "<strong>Where the authoring bottleneck truly lies:</strong> Under a strict equal rollout budget, what actually unlocks turning one expensive online contact rescue into a zero-token local reflex — inspecting force/displacement waveforms (<code>trace</code>), testing hypotheses in a blind sandbox (<code>test</code>), or generalizing from sanitized online rescues (<code>rescue</code>) to unseen offset directions?",
        "<strong>Snapshot-free counterexamples on real robots:</strong> Physical hardware has no rewind button; how cleanly can online falsification rollbacks plus low-cost paired resets build regression suites clean enough to drive retirement on real robots?",
        "<strong>Co-evolution of code experience and neural weights (Teachability):</strong> Beyond writing better external runtime references for today's frozen policies, how should future edge action models be trained so they are natively easier to guide, verify, and retire code cleanly once skills are internalized?",
      ],
    },
    evidence: {
      summaryTitle: "Experimental Progress & Roadmap · Expand Charts, Findings & Plan",
      summaryMeta: "4 visual result walkthroughs · Full main & exploration plan",
      resultsHeading: "1. Completed Experiments: What We Tested and What Happened",
      resultsIntro:
        "Below are plain-language walkthroughs and visual comparisons of our verified zero-leakage GPU studies (the 4-tier independent upgrade curve is already interactive in Figure 2 above).",
      cards: [
        {
          id: "three-scale",
          tag: "Done · Three-Scale Diagnostics",
          title: "Why scaling policy size or stuffing constraints into text is not enough",
          body: "We evaluated open-weight policies across 0.45B, 3B, and 7B on the same LIBERO manipulation suite under lexical paraphrases, physical speed/posture modifiers, and target swaps. Scaling 15× clearly improved paraphrase understanding, yet 3B and 7B still executed 'move slowly' or 'keep upright' at normal speed (~1.01×–1.05×) and scored 0% on target swaps. Small-batch weight tuning also risked hurting motor fluency and target addressing on unseen tasks, whereas moving physical modulation out of text into a decoupled structured channel lifted unseen joint SR sharply. Separately, for uniform -20 cm spatial shifts, joint proprioceptive + visual recentering removed 95.8% of pi0.5 drift at +1.5 ms without wasting code evolution.",
        },
        {
          id: "latency-ce",
          tag: "Done · Real Latency & Counterexample Revision",
          title: "Why delayed remote polling breaks mid-run, and why paired counterexamples unlock safe revision",
          body: "Under live cloud round-trip latency (1,395 ms median, ~28 ticks at 20 Hz) plus unknown actuator lag (+21 to +27 tick phase drift), static scalars and 15–30 tick delayed remote queries both scored 0.0%, and fixed schedules degraded steeply. One-shot compiled local micro-code tracked live phase shifts cleanly; adding a 20 Hz falsifiable contact-rollback shell led across all three scales (67.4% mean, 0.0 nominal gain misfire steps, reversing slender wine bottle success from 0/18 to 15/18). On 120 unseen tasks, unconstrained free-form Python hit 0 promotions over 3 rounds and naive command caching collapsed to 1/48 (33 damaged), whereas same-start paired counterexamples revised C₁ to beat per-episode re-querying of the same model at 46× fewer calls per success and half the damage.",
        },
        {
          id: "robomme-base",
          tag: "Done · Unified ManiSkill3 Baseline",
          title: "Why upgrading to a native-memory backbone still leaves physical guards essential",
          body: "To stage clean same-family retirement tests, we ran 1,600 A100 episodes across 5 baselines on RoboMME (8 memory tasks × 20 test episodes × nominal and contact-stiction slices). Upgrading from memoryless pi0.5 (E₀) to fine-tuned native-memory MME-VLA (E₁) lifted nominal SR by +25.0 pp, yet slowed chunk inference by 4.34× (415.6 vs. 95.8 ms) and suffered a sharp -18.8 pp drop under contact stiction. Same-feature non-code baselines (GBDT / MLP) barely moved above E₀. This sets a clear stage for retiring obsolete memory code while keeping high-rate physical guards.",
        },
        {
          id: "exploration",
          tag: "Done · Exploratory Anchor (Frozen 7B VLA)",
          title: "Under hidden contact, active probing works — while blind code writing hits a hard wall",
          body: "On ManiSkill3 BridgeV2 with a frozen 7B VLA and identical pre-contact frames, three probes established both promise and bottleneck. First, after canceling internal grip force via net external force, 2-step active probing broke contact-jam recovery out of zero (0.2% → 11.1%), restored lag recovery (+32.8 pp), and cut wall hits 6.9×. Second, across 7 VLMs × 6 escalation channels (4,032 closed-loop rows), isolated single frames actually degraded on stronger models (-20.8 pp), while before/after frames jumped +33.3 to +39.6 pp and minimal 4-field causal packs hit 84.4% offline / 52.1% closed-loop. Third, asking 7 frontier arms to write local controllers blindly without traces or a sandbox produced 0/7 promotions and 0/64 contact jams — directly motivating an external Physical Authoring Harness.",
        },
      ],
      roadmapHeading: "2. Experiment Roadmap: Done, Active, and Planned",
      roadmapIntro:
        "All main and exploratory experiments are now unified in ManiSkill3 GPU physics along three coordinated tracks:",
      tracks: [
        {
          name: "Foundation Diagnostics & Controlled Mechanisms",
          summary: "Diagnostic boundaries, real-latency comparisons, paired-counterexample revision, and upgrade-slope anchors supporting §1–§4.",
          items: [
            { status: "done", statusLabel: "Done", text: "Three-scale capability spectrum (0.45B / 3B / 7B), fine-tuning boundaries, decoupled control channel, and fixed joint recentering ablation." },
            { status: "done", statusLabel: "Done", text: "Real 1.39s latency compilation shootout, 20 Hz falsifiable rollback shell, and cold-start walls (0 free-form promotions, 1/48 naive cache)." },
            { status: "done", statusLabel: "Done", text: "120-ep unseen paired-counterexample revision (beating re-query at 46× fewer calls) and 4-tier independent upgrade amplification on pi0.5 (+6.5 pp) and SmolVLA (+7.2 pp)." },
          ],
        },
        {
          name: "Main Track · RoboMME (ManiSkill3) Pareto Frontier & Controlled Retirement",
          summary: "Establishes both external Pareto efficiency (success × calls × latency, zero policy retraining) and upgrade-triggered abstention and retirement.",
          items: [
            { status: "done", statusLabel: "Done", text: "1,600-ep A100 same-family baseline (memoryless E₀ vs. native-memory E₁) plus same-feature non-code GBDT / MLP baselines." },
            { status: "active", statusLabel: "Active", text: "Completing online VLM polling and external full-stack references (X-Harness / SimpleMemVLA), plus empty-library paired-counterexample evolution and ablations for the Pareto frontier." },
            { status: "planned", statusLabel: "Planned", text: "Dual-axis scaling & abstention: Author Scaling across weak/mid/strong code writers under matched counterexamples, and User Scaling with zero-hardcoded leave-one-out regression gating across disjoint upper brains." },
            { status: "planned", statusLabel: "Planned", text: "Same-backbone controlled retirement: replaying the exact same modular library and test suite zero-retrain from E₀ to E₁ to verify C_mem retirement vs. C_phys retention against black-box all-on/all-off traps, plus a lightweight pure-code C_act probe." },
          ],
        },
        {
          name: "Exploration Track · Active Probing & External Physical Authoring Harness",
          summary: "Follows a three-beat arc: completed 7B-VLA motivation wall → unified same-backbone InsertPeg study → cross-embodiment overfitting check.",
          items: [
            { status: "done", statusLabel: "Done", text: "Beat 1 (BridgeV2 + frozen 7B VLA): 8,192 + 2,560 active-probing eps, 4,032 7-VLM causal escalation rows, 48 on-demand micro-patch pairs, and 7 blind-coding arms (0/7 promoted, 0/64 contact jams over 2,048 deploy eps)." },
            { status: "active", statusLabel: "Active", text: "Hypa-inspired minimal 5-tool Physical Authoring Harness (brief / trace / test / rescue / submit + matched-budget ledger and anti-cheat gates) verified offline on CPU and queued for GPU." },
            { status: "planned", statusLabel: "Planned", text: "Beat 2 (Same-backbone InsertPeg hidden contact): wrapper-free tight-fit insertion across nominal, stiff friction, unseen-direction rim offset jam, and blocked hole — verifying active probing + stateful recovery over fixed 3-way enums, then ablating trace / test / rescue tools plus author & budget scaling under a matched budget with structural analysis of evolved code." },
            { status: "planned", statusLabel: "Planned", text: "Beat 3 (Cross-embodiment boomerang check): transferring the untuned authoring harness back to Beat 1's 7B-VLA 0/64 contact-jam wall to verify that neither the evolved local code nor the harness overfits to one task." },
          ],
        },
      ],
      note: "Evaluation protocol: all reported results strictly exclude privileged poses, ground-truth labels, and early-termination leakage; active runs under repair or verification are omitted until finalized.",
    },
    refs: {
      heading: "Related Threads & References",
      items: [
        "Junqi Yang, Dongping Chen. <em>Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation</em>. <a href=\"https://arxiv.org/abs/2612.19876\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2612.19876</a>, 2026. (<a href=\"../sys05-execution-gap/\">Interactive Essay</a> · <a href=\"../../sys0.5/\">Project Page</a>)",
        "Tencent Hunyuan Hypa Team. <em>Hypa: Scaling Agents to the Physical World</em>. Minimalist privilege-free 5-tool Robot-Use Agent harness, Code Mode, and AutoRoboTask, <a href=\"https://hy.tencent.com/research/hypa\" target=\"_blank\" rel=\"noopener noreferrer\">hy.tencent.com/research/hypa</a>, Dec 2026.",
        "Jiayi Weng. <em>Beating Neural Nets with Code</em>. Heuristic learning and compiling executable code reflexes across games, vision, and dexterous manipulation, <a href=\"https://github.com/Trinkle23897/beating-neural-nets\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>, Dec 2026.",
        "Streaming & coding-agent Robot-Use Agents: <em>Skydive</em>, <em>StreamRUA</em>, <em>Kinex</em>, <em>X-Harness</em>, <em>PyRUA-Coder</em>, <em>Code as DAgger</em>, and <em>CoEvoDAgger</em>, 2026.",
        "Memory and physical benchmarks for frozen action layers: <em>RoboMME</em> (ICML 2026 Oral), <em>ManiSkill3</em>, and <em>LIBERO-PRO</em>.",
      ],
    },
  },
};
