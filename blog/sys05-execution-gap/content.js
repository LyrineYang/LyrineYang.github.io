/**
 * Bilingual content for the Sys0.5 interactive essay.
 * Calibrated directly against the author's own essay voice (breathing short paragraphs,
 * vivid physical intuition, standalone bold anchor lines, plain native phrasing).
 * Exact decimals, CIs, and scopes live in the interactive SVG charts, tooltips, and Appendix.
 */

export const ESSAY_CONTENT = {
  zh: {
    pageTitle: "当大模型开始吞噬机器人上层，System 1 下面还缺什么？ — Junqi Yang",
    breadcrumbBlog: "博客",
    breadcrumbKind: "研究随笔",
    date: "2026-12-09",
    readingTime: "约 7 分钟阅读",
    authorPrefix: "作者",
    authorName: "Junqi Yang",
    scopeBadge: "研究随笔 · 仿真 16-DoF LEAP Hand 实证",
    title: "当大模型开始吞噬机器人上层，System 1 下面还缺什么？",
    lead:
      "2026 年末，机器人技术栈的上半截正在迅速合拢：Agentic Robotics 成为主线，System 2 正沿着动作专家和 code-as-policy 两条路把 System 1 吸收进来。但视线一旦落回指尖接触真实物体的几十毫秒，一段缺口就会露出来——重力从不会停下来等你思考完再下落。这篇随笔借一个 319k 参数的小实验（Sys0.5），聊聊为什么底层物理执行值得独立生长，以及为什么今天最实用的纯关节动作块，大概率不是最后的接口。",
    tocHeading: "目录",
    toc: [
      { id: "sec-context", label: "一、为什么物理世界还不听话" },
      { id: "sec-sys05", label: "二、319k 的最小实验" },
      { id: "sec-decouple", label: "三、少问上层，反而更稳" },
      { id: "sec-interface", label: "四、动作块的四道裂缝" },
      { id: "sec-scaling", label: "五、往后看与边界" },
      { id: "sec-takeaways", label: "小结" },
      { id: "sec-appendix", label: "附录数据表" },
      { id: "sec-refs", label: "参考文献" },
    ],
    glanceHeading: "实验速览",
    glanceStats: [
      { val: "319k", label: "局部执行器参数量（零视觉 / 零目标输入）", accent: true },
      { val: "0.070 ms", label: "M3 CPU 单步耗时（占 50 ms 周期 0.14%）" },
      { val: "15 / 16", label: "实测/标定延迟轨迹胜出（stride-12 16/16）", accent: true },
      { val: "-45% → +17.6 pp", label: "250 ms 上层请求减半，成功率反升" },
    ],
    glanceJumpHeading: "图表导航",
    glanceJumps: [
      { href: "#fig-1", label: "Fig 1 · 2026 延迟实测" },
      { href: "#fig-2", label: "Fig 2 · 轨迹与漂移" },
      { href: "#fig-3", label: "Fig 3 · 外置控制器" },
      { href: "#fig-4", label: "Fig 4 · 降频与扩展" },
      { href: "#fig-5", label: "Fig 5 · 接口与权限" },
      { href: "#sec-appendix", label: "Appendix 完整表" },
    ],
    hero: {
      kicker: "INTERACTIVE TIMELINE · ASYNCHRONOUS EXECUTION",
      title: "两套时钟的错位：上层动作生成 vs. 指尖接触窗口",
      cadenceOnArrival: "到达即触发 (on_arrival)",
      cadenceStride12: "定步幅节拍 (stride-12)",
      presets: [
        { id: "local0", label: "0 ms 本地", delayMs: 0 },
        { id: "edge250", label: "250 ms 边缘", delayMs: 250 },
        { id: "mono612", label: "612 ms 云端单臂", delayMs: 612 },
        { id: "dual845", label: "845 ms 云端双臂", delayMs: 845 },
        { id: "stress1000", label: "1000 ms 高延迟", delayMs: 1000 },
      ],
      trackOpenLoop: "开环回放 (Overwrite)",
      trackSys05: "Sys0.5 持续 20 Hz 闭环",
      regripLabel: "低支撑换指窗口（99.8% 掉落集中区）",
      inflightLabel: "在途等待",
      gapLabel: "空窗 remaining≤0",
      liveLoopLabel: "20 Hz 本体闭环持续稳控",
      caption:
        "点击切换不同延迟情境与调用节拍，观察动作块空窗如何撞上低支撑换指期。底栏直接展示对应情境的实测数据。",
      hint: "点击预设切换",
    },
    sec1: {
      heading: "一、当大模型吞噬一切，为什么物理世界还是不听话？",
      beforeFig: [
        "如果只看技术栈的上半截，2026 年末的机器人看起来离“被大模型彻底接管”已经不远了。",
        "回看过去十年，机器人的思路其实走过一条很直的路：先是从经典的分层规划控制转向端到端学习，后来在 <em>The Bitter Lesson</em> 的推动下，VLA、世界-动作模型（WAM）一路把感知、语言和动作揉进同一个网络里。到了 CoRL 2026 前后，<strong>Agentic Robotics</strong> 的势头更直接——通用大模型不再满足于在旁边出主意，它开始自己驱动仿真器、调用工具链，甚至现场写出能跑在真机上的控制代码。",
        "CoRL 2026 之后，杨硕写了一篇很准的长文 <em>Physical Alignment of Foundation Models</em>。在 System 2（高层推理）、System 1（动作与技能生成）和 System 0（电机伺服）的三层坐标里，他点出了正在发生的合拢：System 2 正沿着两条路把 System 1 吃进来——要么接上动作专家直接吐动作，要么走 <code>code-as-policy</code>，现场合成跑在本地的控制程序。",
        "而压在这两条路下面的共同难题，他称之为<strong>物理对齐（Physical Alignment）</strong>：语言、图像、代码和动作，面对同一个物理变化得有一致的反应。摆在眼前的两只玻璃杯看起来一模一样，一只装满水、一只空着，接触的那一瞬间，机器得知道轻重。",
        "这几乎是眼下机器人领域最清晰的一条主线。但如果顺着这条线再往下看半步，就会撞上一件很具体的事：",
        "<strong>重力从不会停下来，等你思考完下一步再下落。</strong>",
        "在大模型吞噬一切的浪潮里，我们觉得有两块紧密相连的东西依然是缺的。第一，是夹在 System 1 和电机伺服（System 0）之间、能独自消化几十毫秒级接触变化的感觉运动闭环（后面简称 <code>Sys0.5</code>）；第二，是连接上下两层、能把“物理对齐”传到指尖的接口。",
        "为什么大模型已经这么强了，这两块还是绕不开？拆开看其实很朴素。走直接出动作的路子，手指松开换位、物体微滑和电机力矩饱和，往往在几十毫秒里就决定了会不会摔掉，等不及下一次视觉推理回来救场；走 <code>code-as-policy</code> 的路子，生成的代码虽然跑在本地，可一旦遇到没见过的摩擦突变或磨损老化的关节，代码有多稳，还是取决于它调用的底层原语够不够皮实。",
        "更重要的是，通用的任务语义和具体硬件的接触手感，本来就长在完全不同的世界里。软件运行在统一的计算机上，而机器人面对的是千奇百怪的身体、不断磨损的关节和永远带误差的传感器。把每一次指尖打滑都倒逼回几十亿参数的大脑去重训，长期看并不划算；而今天用来串联两层的纯关节动作块，又把顺应度、接触余量和卡死状态全压没了，刚好在最贴近物理的那一毫米上断开了物理对齐。",
      ],
      fig1: {
        kicker: "FIGURE 1 · 2026 LATENCY SNAPSHOT",
        title: "2026 年底实测延迟分布 vs. 20 Hz 灵巧手接触周期（对数坐标）",
        caption:
          "实测对比：本地 319k 执行器（M3 CPU 0.070 ms）、三摄 JPEG 协议环回下限（21.8–24.1 ms）、编译与图优化后的开源策略（A100 1,555 GB/s vs. L4 300 GB/s 显存带宽墙）以及 6 个线上生产云端 API。这只是 2026 年底的一组实测数字，后面肯定还会继续变快。",
      },
      afterFig: [
        "上面是我们在 2026 年底实测的一组延迟分布，放到仿真灵巧手（LEAP Hand）的接触记录旁边看，反差很直白。在四百多万步开环操作里，手指松开、重新找支撑的换指瞬间只占不到三分之一（<strong>32.5%</strong>）的时间，却集中了 <strong>99.8%</strong>（1,193 / 1,195）的物体掉落。而且大约七成的控制步里，电机早就顶到了 600 mA 电流限幅——单看限幅后的力矩，你几乎看不出物体是不是快要滑脱了（AUROC 0.551，改看限幅前的伺服努力量则是 0.629）。",
      ],
      callout:
        "先说清楚，我们并不是觉得云端 API 和大模型推理会一直这么慢。按 <em>The Bitter Lesson</em> 和过去几年基础设施的迭代速度，硬件带宽、编译器和低延迟网络一定会继续变快，今天几百毫秒的调用以后完全可能快得出人意料。但计算机系统的历史也给过类似的答案：网络变快了几个数量级之后，现代系统依然把本地实时响应和远端高层计算分开。原因很简单——<strong>Edge-First 不等于 Edge-Only</strong>。底层闭环不只是为了给慢网络兜底，它既要在边缘吃掉长尾抖动、突发滑移和硬件老化，更重要的是让任务智能和物理执行能按各自的节奏并行生长。",
    },
    sec2: {
      heading: "二、我们用 319k 的小实验，摸了一遍这段缺口",
      beforeFig2: [
        "道理讲起来都很顺，但真要验证 System 1 下面这段缺口能不能独立学出来，最好的办法还是动手做一个足够小、足够干净的实验。",
        "我们没有一上来就去训什么通用运动大模型，而是挑了 MuJoCo 仿真里的 16 自由度 LEAP Hand 转方块任务（20 Hz）。上层是一个完全冻结的策略，只对外吐出纯关节动作块；我们在它和电机之间塞进一个只有 <strong>319k 参数</strong>的小卷积网络（<code>Sys0.5</code>）。",
        "为了把问题剥干净，我们故意把这个小网络做得很“瞎”：它<strong>看不见任何图像、不知道目标姿态是什么、也读不到上层模型的隐层特征</strong>。它手里只有自己过去 0.8 秒的关节状态、限幅前的伺服努力量，以及动作块接下来 12 步的目标切片。训练时也不逼它机械模仿上层轨迹，只按最后有没有稳稳转到位给奖励，而且从头到尾只见过标准立方体这一种物体。",
      ],
      fig2: {
        kicker: "FIGURE 2 · REAL LATENCY TRACES & PHYSICAL SHIFTS",
        title: "16 条真实/标定延迟轨迹回放（15/16 胜）与零样本物理漂移",
        tabA: "16 条真实延迟回放",
        tabB: "未见物体 vs. 硬件漂移",
        metricSR: "成功率 (SR)",
        metricSurv: "存活率 (Surv)",
        captionA:
          "30M 单随机种子检查点在 3 核心场景的配对回放（展示 13 条代表性轨迹）。全集 16 条中 Sys0.5 15/16 击败双基线，stride-12 16/16 胜开环；延迟超过 1000 ms 后进度自然见顶，但存活率仍稳守 79.9%–87.5%。",
        captionB:
          "120M 立方体单物体检查点零样本迁移：左为 4 种没见过的物体（标称电机），右为未建模硬件漂移（食指/拇指力矩 -35%、2× 阻尼、编码器偏置）——依赖名义物理模型的 rollout 崩塌，Sys0.5 反超并保持 98.9% 存活。",
      },
      afterFig2: [
        "把真实采集的边缘模型、Wi-Fi 长尾断联和线上云端 API 的延迟轨迹直接灌进仿真里，结果比预想中干脆。这个看不见图像、不知道目标的 319k 小闭环，在 15/16 条轨迹上同时跑赢了开环回放和槽位残差修正，在线上 845 ms 的双臂云端 API 上直接拉开十几个百分点。",
        "图 2 最右边超过 1 秒的云端 VLM 轨迹同样很有信息量：当新目标一两秒才来一次，不知道目标在哪的执行器自然推不动进度，成功率如实跌向个位数；但它依然能把方块稳稳留在掌心，存活率守在八成以上，而不是像开环那样直接摔掉。",
        "切到图 2 的第二个标签页，能看到一个更耐琢磨的反转。把只见过立方体的 <code>Sys0.5</code> 零样本放到高棱柱、扁平板等四种陌生形状上，它远超无模型基线，但打不过靠精确仿真模型往前推演的基线（TTAC-style）——动力学模型准确时，往前多算几步本来就占便宜。",
        "可一旦给手部加上没建过模的硬件漂移——食指和拇指力矩掉三分之一、阻尼翻倍、再加上编码器偏置——依赖名义模型前向推演的方法立刻崩掉，只靠本地本体感知和伺服努力的 <code>Sys0.5</code> 反倒冲到了第一，几乎不掉块（98.9% 存活）。",
        "顺便如实记一笔走歪的实验：我们也试过把多种物体混在一起训一个通才版，它的存活率能冲到 95%–98%，可任务成功率却掉得很厉害。一旦指令意图变得含糊，最稳妥的策略退化成了死死抱住、不敢转动——这件事后来把我们引向了第四节的问题。",
      ],
      fig3: {
        kicker: "FIGURE 3 · EXTERNAL CONTROLLERS",
        title: "与经典外置控制对照：样条平滑、柔顺导纳、离线残差 BC 与在线 MPC",
        caption:
          "34,410 回合成对基准（快速控制器 90 回合/场景，在线 MPC 为 30 共享种子/场景）。平滑与导纳将动作粗糙度降了 64%–75%，但在 500–1000 ms 与 stride-12 下落后 13.5–17.8 pp；在线 MPC 单步 60.7 ms（M3）/ 97.8 ms（L4），超出了 50 ms 实时周期。",
      },
      afterFig3: [
        "你很可能会问：处理异步断档，加个经典的样条平滑（<code>VLA-RAIL</code>）、柔顺导纳，或者跑个在线 MPC 不就行了吗？图 3 把它们放在同一套基准里跑了一遍。样条和导纳确实非常擅长磨平动作，把粗糙度砍掉六七成，在 250 ms 轻延迟下表现也几乎打平；可延迟一到半秒以上，它们就很快掉队了。",
        "<strong>平滑器只能在上层已经给过的点之间做内插，方块突然侧滑的那几帧里，它变不出一套多步换指救球的动作。</strong>",
        "至于在线 MPC，单步耗时在桌面和边缘 GPU 上都已经越过了 50 ms 的实时线，短短几步的视界也不够跨过长空窗。",
      ],
      trace: {
        title: "过程拆解 · 一次 ~700 ms 异步周期内的换指瞬间",
        tag: "基于实测接触统计（换指脉冲风险 +13.7 pp · 70% 步电流饱和）整理",
        cols: ["时刻", "接触与伺服状态", "开环回放 (Overwrite)", "Sys0.5 (20 Hz 持续闭环)"],
        rows: [
          {
            t: "0.00 s",
            cue: "发出观测请求新块；四指稳定托持",
            ow: "按旧块剩余槽位继续推进",
            sys: "顺旧块方向推进，留出接触余量",
          },
          {
            t: "0.20 s",
            cue: "新块在途；进入仅两指承重的低支撑换指期",
            ow: "按预设继续撤指，对滑移无感知",
            sys: "16 帧历史捕捉角速度偏移，放缓撤指",
            alert: true,
          },
          {
            t: "0.30 s",
            cue: "旧块耗尽；微扰引发侧滑，600 mA 电流已饱和",
            ow: "冻结末帧目标角 → 支撑失衡开始跌落",
            sys: "未限幅伺服努力触发局部重握，抑制侧滑",
            alert: true,
          },
          {
            t: "0.50 s",
            cue: "仍处 500 ms 空窗等待",
            ow: "不可逆掉落（Episode 提前终止）",
            sys: "完成掌心稳态托持，持续等待新引导",
          },
          {
            t: "0.70 s",
            cue: "基于 t0 算出的新块抵达（age = 14）",
            ow: "硬跳回陈旧参考，引发二次力矩冲击",
            sys: "读取 12 步空间方向，从当前姿态平滑接管",
          },
        ],
        foot:
          "说明：基于实测接触动力学整理的示意切片，用于直观对照开环与闭环在同一换指空窗下的状态分岔。",
      },
    },
    sec3: {
      heading: "三、少问上层，反而走得更稳",
      beforeFig: [
        "如果 <code>Sys0.5</code> 只在网络发卡的时候有用，那它顶多算一个过渡期的补丁。真正让我们觉得这层结构有长期价值的，是图 4 里的两组对照。",
      ],
      fig4: {
        kicker: "FIGURE 4 · FREQUENCY–CAPABILITY DECOUPLING",
        title: "左：定步幅降频（请求 -45.4%）反升成功率 · 右：冻结执行器随上层能力单调成长",
        panelATitle: "A · 250 ms 对称切换 stride-12（6 场景均值）",
        panelBTitle: "B · 冻结 319k Sys0.5 × 4 档上层能力（1000 ms, H=24）",
        caption:
          "左图削减的是上层请求频次（-45.4%；100 ms 下 -70.5%），不直接等同端到端 VLA 算力按同比例节省。右图在同 PPO 策略家族内受控验证；跨架构接入真实视觉 VLA 仍待后续检验。",
      },
      afterFig: [
        "先看左边。在 250 ms 延迟下，我们把所有方法的请求节奏对称拉慢到每 12 步问一次上层（<code>stride-12</code>），上层调用频率直接砍掉将近一半。空窗拉宽之后，开环和传统残差修正都往下掉，只有 <code>Sys0.5</code> 不降反升，领先双基线 17.6 个百分点；在 0–100 ms 低延迟下甚至省掉七到九成请求，同时把成功率再抬高十几个点。",
        "这背后的物理直觉其实挺顺的：一旦底层自己能稳住接触，上层反而不该像节拍器一样高频催促。太密集的到达覆盖，会不断把基于旧瞬间算出的局部目标塞回手心，把手指原本连贯的调整硬生生打断。",
        "再看右边。我们保持同一个 319k 执行器的权重不动，依次给它换上四个能力从 6.3% 涨到 82.6% 的上层策略，整套系统在 1000 ms 下的表现一路单调跟着涨（2.6% → 36.3%）。最左端当上层本身还很笨拙时，底层虽然照样能把方块托稳不掉，任务成功率却老老实实停在 2.6%——它没有越权替上层做决定，只是把上层真实存在的能力，稳稳接进了物理接触里。",
      ],
    },
    sec4: {
      heading: "四、真正有意思的，是接口暴露出的四道裂缝",
      beforeFig: [
        "先公道地说一句：在 2026 年的具身生态里，纯关节动作块依然是最实用、侵入性最低的通用黑盒契约。几乎所有 VLA、扩散策略和云端 WAM 都在吐动作块，没有它，我们根本没法在不改上层一行代码的前提下做完上面这些实验。",
        "但恰恰是在用动作块把底层推到边界的过程中，几件反直觉的事陆续冒了出来。把它们摆在一张桌子上看，很难不怀疑：",
        "<strong>纯关节动作块今天够用，但大概率不是最终接口。</strong>",
      ],
      fig5: {
        kicker: "FIGURE 5 · INTERFACE STRESS & AUTHORITY",
        title: "动作块顺序扰动与控制权限边界诊断",
        tabA: "动作块顺序与时间扰动 (500 ms)",
        tabB: "控制权限诊断：立方体 vs. 八棱柱",
        captionA:
          "3 场景 500 ms 探测：随机打乱全部 12 步后 Sys0.5 仍保持 63.3%（原顺序 61.1%），锁死首帧跌至 34.1%；时间平移斜率比开环平缓 5.8×。底栏另附 1,520 组等预算唤醒结果。",
        captionB:
          "按到达陈旧度线性衰减有效槽位权限 α∈[0.25, 0.75]：在熟悉立方体 0 ms 上将成功率由 57.6% 抬至 81.1% 并降粗糙度 15%–55%，但在留出八棱柱 500–1000 ms 上反输完全权限（CI 跨零）。",
      },
      cracks: [
        {
          title: "1. 把 12 步动作块彻底打乱顺序，它居然没崩",
          paragraphs: [
            "在 500 ms 延迟下，我们故意把动作块里的全部 12 帧随机洗牌打乱，结果 <code>Sys0.5</code> 拿到了 63.3%，甚至略高于按原顺序执行（61.1%）；反倒是锁死在第 0 帧时立刻腰斩到 34.1%，时间平移的退化斜率也比开环平缓了近六倍。",
            "合着前面“高频到达覆盖反而伤性能”一起看，答案其实很清楚：底层根本没有照着动作块里死板的时间戳去追点，它是在想办法忽略时间顺序，只从中读出一个粗糙的空间方向包络，把具体哪一帧发力交回本地闭环。如果执行器必须先忘掉顺序才能干好活，把刚性时间表塞进接口里本身就带着错配。",
          ],
        },
        {
          title: "2. 一串关节角压掉了物理对齐，只看“有多旧”分不清接触失配",
          paragraphs: [
            "回到杨硕关于满水杯与空水杯的例子。当你把上层对物理世界的全部理解，压缩成一串 16 维关节目标角时，三类完全不同的信号被糊成了一团：想往哪转（意图）、允不允许为了防掉落先让步（顺应度），以及上层算这串角度时假定物体此刻在哪（物理前提）。",
            "图 5 的权限诊断把这点放大得很直接：我们试过一条很直观的规则——指令越新鲜就越听上层的，越陈旧就越让底层接管。在熟悉的立方体上，这条规则立竿见影，低延迟成功率大涨、动作粗糙度也掉了一大截；可一换到从未见过的八棱柱，在 500–1000 ms 上反而跑输了完全接管。",
            "<strong>指令有多旧，回答不了物理接触有没有失配。</strong>前面那个“死抱不动”的多物体通才，病因完全一样。",
          ],
        },
        {
          title: "3. 感觉快掉了就叫醒上层？反而输给固定轮询",
          paragraphs: [
            "现在的动作块几乎是单向发完即忘的。我们很自然地试过在底层挂上物理异常检测器，在 1,520 组等预算配置里，只要嗅到掉落风险就叫醒上层重规划。结果离线预警得分越高的检测器（<code>V_phys</code> AUROC 0.687、<code>48D MSE</code> 0.620），放到闭环里反而输给均匀固定步幅越多（只在 3 秒极端断联恢复的瞬间帮了一点忙）。",
            "想通之后其实一点也不玄：<strong>局部出现物理异常，并不等于就该叫醒上层重规划。</strong>底层自己足够稳健时，绝大多数微滑在 100 毫秒内就消化掉了，这时把上层摇醒只会白白烧掉查询预算。上层 Agent 真正需要从底层听到的，不是“刚刚手指抖了一下”，而是结构化的执行回执——这一步做完了、当前方向死锁了（抱得很稳却转不动），或者底层余量已经耗尽。",
          ],
        },
        {
          title: "4. 原始关节角把通用大脑绑在了具体手型上",
          paragraphs: [
            "往后多看几年，通用基础模型会跨任务、跨场景、跨形态越做越大；底层的灵巧手和执行器则会不停换代，连同一只手磨损半年前后都会变样。让最贵的通用大脑去为每一只具体机械手直接吐原始关节角序列，把系统里变化节奏最不同的两端绑在了一起。",
          ],
        },
      ],
      spectrumHeading: "几类候选接口的权衡",
      spectrumCols: ["候选接口", "上下层传递什么", "优势", "代价与开放问题"],
      spectrumRows: [
        ["纯关节动作块（2026 主流）", "定长关节角序列", "零侵入、全生态通用，最适合当下黑盒解耦", "绑定时间槽与具体手型；丢失顺应边界与接触前提"],
        ["物体中心子目标", "物体位姿增量或接触轨迹", "剥离手型标定，几何偏移下任务意图更清晰", "强遮挡手内操作下稳定估计物体状态不易"],
        ["力 / 阻抗包络", "运动参考 + 刚度/顺应边界", "显式分离“推进”与“保稳”，缓解权限两难", "上层标注与学习成本高，跨硬件力控难统一"],
        ["技能 / 代码原语", "参数化控制程序与终止条件", "天然契合 Agentic 推理，语义清晰可验证", "受限于原语库覆盖面，长尾接触容易漏网"],
        ["极简双向协议", "紧凑空间意图 + 阶段/死锁回执", "稀疏通信、保留物理对齐、补齐 Agent 闭环", "如何在表达力与跨模型可移植性之间取舍"],
      ],
    },
    sec5: {
      heading: "五、往后看：两条并行的轴，以及脚下的边界",
      beforeCard: [
        "把这组小实验退后一步看，我们在意的其实不是一个 319k 的卷积网络，而是一个关于未来几年具身系统如何分工的框架（先说在前面，它目前只是指导我们下一步工作的<strong>概念框架</strong>，远不是一条已经被证明的 Scaling Law）。",
      ],
      frameworkBadge: "CONCEPTUAL FRAMEWORK · NOT A PROVEN SCALING LAW",
      taskTitle: "Task Scaling · 任务智能轴",
      taskDesc: "VLA、WAM 与 Agentic code-as-policy 沿着多模态预训练、推理算力、仿真验证与跨场景任务语义持续生长。",
      motorTitle: "Motor Scaling · 物理执行轴",
      motorDesc: "底层感觉运动执行器沿着高密度本体/触觉交互、滑移恢复与硬件演化并行生长。",
      bridgeLabel: "Coordination · 极简双向协同层",
      bridgeDesc: "异步节拍 · 状态相关控制权限 · 结构化执行回执",
      afterCard: [
        "落到数据上，这种分工背后其实是一套<strong>双轨具身数据飞轮</strong>。在单体端到端思路里，有一个很重的负担：真机因为杯壁偏滑或者电机老化掉了一次东西，常常要收失败视频去微调甚至重训庞大的上层 VLA，代价极高，还容易伤到原本的泛化。",
        "但如果任务智能和物理执行松弛解耦，上层飞轮可以专心沉淀长程规划、语义泛化和失败归因，底层飞轮则高密度吃进每一次毫秒级打滑、力矩饱和与硬件漂移。我们不必再因为指尖打了一次滑，就倒逼着去重训百亿参数的大脑；换了新一代基模或换了一只机械手时，另一侧攒下来的能力也依然能直接复用。",
      ],
      limitsHeading: "坦诚的边界，以及接下来想做实的三件事",
      limitsP:
        "当然，离那个图景还差得很远。本文所有结果目前都还停留在 MuJoCo 仿真里的 16 自由度 LEAP Hand，上层仍是冻结状态输入的 PPO 代理；推理耗时也只测了桌面 M3 CPU 和云端 GPU，还没走上嵌入式控制器和物理真机。沿着这篇笔记留下的线头，接下来最想把三件事做实：",
      nextSteps: [
        "<strong>不保守的最小 Motor Scaling：</strong>在匹配预算下扩展物体形状、动力学和上层策略来源，打破“抱稳却不敢转”的多物体通才退化。",
        "<strong>跨架构接入真实视觉 VLA / 云端 WAM：</strong>检验“底层权重不动、随上层能力一起涨”的现象能不能走出单一 PPO 家族。",
        "<strong>状态相关权限、双向回执与真机部署：</strong>让底层能分辨推进与让步边界、向上层回报死锁，并搬上物理 LEAP Hand 接受真实摩擦、触觉噪声和通信抖动的检验。",
      ],
    },
    takeaways: {
      heading: "小结",
      items: [
        "<strong>大模型正在接管上层，但 System 1 之下仍有执行缺口：</strong>不管是动作专家还是 <code>code-as-policy</code>，在 LEAP Hand 上 99.8% 的掉落仍集中在占时 32.5% 的低支撑换指期，重力不会等你思考完再下落。",
        "<strong>解耦底层不是赌 API 永远慢，而是为了并行扩展：</strong>推理和网络肯定会继续变快，但边缘闭环既能吸收尾部抖动与硬件漂移，也打开了与 Task Scaling 并行的 Motor Scaling 轴。",
        "<strong>319k 的小实验已经跑出清晰信号：</strong>不看视觉、不知道目标，在 15/16 条实测延迟轨迹胜出，硬件漂移下反超名义模型；250 ms 请求减半反而提升 +17.6 pp，冻结权重可直接随上层能力单调成长。",
        "<strong>纯关节动作块今天够用，但大概率不是最终接口：</strong>打乱 12 步顺序不崩、陈旧度规则在陌生八棱柱失效、按风险唤醒输给固定步幅，共同指向带执行回执的轻量双向接口。",
        "<strong>把范围说在前头：</strong>目前一切都还停留在仿真灵巧手与单一 PPO 家族内，延迟超过 1000 ms 后进度同样会见顶；跨 VLA 复用和物理真机闭环才是下一阶段真正的检验。",
      ],
    },
    appendix: {
      heading: "附录 · 完整核验数据表",
      intro: "完整基准表、16-Trace 回放明细、外置控制器对照与消融口径折叠收纳于此，点击展开即可核验。",
      a1Title: "A.1 主异步延迟基准（120M 主检查点，H=12，6 场景 × 90 回合）",
      a2Title: "A.2 真实/标定延迟轨迹回放（30M 单随机种子，3 核心场景 × 48 回合）",
      a3Title: "A.3 成对外置控制器与单步耗时（总计 34,410 回合）",
      a4Title: "A.4 多随机种子稳健性、单因素消融与口径边界",
      a4Items: [
        "<strong>3 × 30M 多随机种子：</strong>100 ms stride-12（3 核心场景）74.8 ± 1.3%；6 场景均值：250 ms 60.2 ± 3.4%、500 ms 49.2 ± 3.5%、1000 ms 16.2 ± 3.1%。相比 30M，120M 检查点在 250–1000 ms 高 +7.8 至 +9.6 pp，而 30M 动作粗糙度低约 35%。",
        "<strong>单因素消融（30M）：</strong>保留限幅前伺服努力在 0 ms 提升 +6.5 pp（95% CI [0.7, 12.0]，1000 ms 脉冲存活 +10.0 pp；中高延迟宏观 CI 跨零，因 16 帧历史隐含部分 PD 误差）；保留 12 步前瞻在 0 ms 提升 +11.1 pp（95% CI [5.0, 16.7]，6/6 场景为正，100–1000 ms 粗糙度降 0.07–0.17）。",
        "<strong>控制带宽 2×2（1000 ms，20 Hz vs. 5 Hz）：</strong>低摩擦 +21.1 pp（95% CI [7.8, 34.4]），脉冲扰动 +12.2 pp（95% CI [1.1, 23.3]）。",
        "<strong>口径说明：</strong>(1) stride-12 报告的 -45.4% / -70.5% / -91.6% 指上层请求频率削减，不直接等同端到端 VLA 算力节省；(2) 单步耗时（M3 0.070–0.095 ms / L4 0.271 ms / A100 0.283 ms）非嵌入式 MCU 基准；(3) 协同扩展实验在同 PPO 策略家族内进行。",
      ],
    },
    refs: {
      heading: "参考文献与引用",
      copy: "复制 BibTeX",
      copied: "已复制",
      items: [
        "Shuo Yang. <em>Physical Alignment of Foundation Models</em>. CoRL 2026 reflection essay, 2026.",
        "Richard S. Sutton. <em>The Bitter Lesson</em>. 2019.",
        "Kevin Black et al. <em>Real-Time Execution of Action Chunking Flow Policies (RTC)</em>. 2025.",
        "Asynchronous chunk alignment & reactive execution baselines: <em>TTAC</em>, <em>VLASH</em>, <em>A2C2</em>, <em>VLA-RAIL</em>, <em>VLA-Stem</em>, <em>DexterityGen</em>, <em>Reactive Diffusion Policy (RDP)</em>, πR², and RT²C.",
        "Kevin Zakka et al. <em>MuJoCo Playground</em>, 2025; Kenneth Shaw et al. <em>LEAP Hand: Low-Cost, Efficient, and Anthropomorphic Hand for Robot Learning</em>, RSS 2023.",
      ],
    },
  },

  en: {
    pageTitle: "As Foundation Models Swallow the Upper Stack, What's Missing Below System 1? — Junqi Yang",
    breadcrumbBlog: "Blog",
    breadcrumbKind: "Research Essay",
    date: "2026-12-09",
    readingTime: "7 min read",
    authorPrefix: "By",
    authorName: "Junqi Yang",
    scopeBadge: "Research Essay · Simulated 16-DoF LEAP Hand",
    title: "As Foundation Models Swallow the Upper Stack, What's Missing Below System 1?",
    lead:
      "In late 2026, the upper half of the robotics stack is merging fast: Agentic Robotics is taking center stage, and System 2 is pulling System 1 inward through both action experts and code-as-policy. Drop down to the tens of milliseconds where fingertips actually meet a sliding surface, though, and a gap remains—gravity never waits for the next forward pass. Using a minimal 319k experiment (Sys0.5), this essay explores why physical execution is worth scaling on its own, and why pure joint action chunks are unlikely to be the final interface.",
    tocHeading: "Contents",
    toc: [
      { id: "sec-context", label: "1. Why Physics Still Resists" },
      { id: "sec-sys05", label: "2. A 319k Experiment" },
      { id: "sec-decouple", label: "3. Calling Upstream Less" },
      { id: "sec-interface", label: "4. Four Cracks in Chunks" },
      { id: "sec-scaling", label: "5. Looking Ahead & Scope" },
      { id: "sec-takeaways", label: "Takeaways" },
      { id: "sec-appendix", label: "Appendix Tables" },
      { id: "sec-refs", label: "References" },
    ],
    glanceHeading: "At a Glance",
    glanceStats: [
      { val: "319k", label: "Executor params (zero vision / goal_quat)", accent: true },
      { val: "0.070 ms", label: "M3 CPU inference (0.14% of 50 ms tick)" },
      { val: "15 / 16", label: "Real/calibrated latency wins (16/16 vs. OW)", accent: true },
      { val: "-45% → +17.6 pp", label: "Half the calls at 250 ms, higher success" },
    ],
    glanceJumpHeading: "Figures",
    glanceJumps: [
      { href: "#fig-1", label: "Fig 1 · 2026 Latencies" },
      { href: "#fig-2", label: "Fig 2 · Traces & Drift" },
      { href: "#fig-3", label: "Fig 3 · Controllers" },
      { href: "#fig-4", label: "Fig 4 · Pacing & Scale" },
      { href: "#fig-5", label: "Fig 5 · Interface" },
      { href: "#sec-appendix", label: "Appendix Tables" },
    ],
    hero: {
      kicker: "INTERACTIVE TIMELINE · ASYNCHRONOUS EXECUTION",
      title: "Two Clocks Out of Sync: Upstream Action Generation vs. Fingertip Contact",
      cadenceOnArrival: "On-arrival trigger",
      cadenceStride12: "Paced stride-12",
      presets: [
        { id: "local0", label: "0 ms Local", delayMs: 0 },
        { id: "edge250", label: "250 ms Edge", delayMs: 250 },
        { id: "mono612", label: "612 ms Cloud Mono", delayMs: 612 },
        { id: "dual845", label: "845 ms Cloud Dual", delayMs: 845 },
        { id: "stress1000", label: "1000 ms Stress", delayMs: 1000 },
      ],
      trackOpenLoop: "Open-Loop Playback (Overwrite)",
      trackSys05: "Sys0.5 Persistent 20 Hz Loop",
      regripLabel: "Low-support regrip windows (99.8% of drops)",
      inflightLabel: "In-flight wait",
      gapLabel: "Empty gap (remaining≤0)",
      liveLoopLabel: "20 Hz proprioceptive closed loop active",
      caption:
        "Switch latency regimes and pacing cadences to see how open-loop gaps collide with regrip windows. The bottom bar shows verified metrics for each condition.",
      hint: "Click presets",
    },
    sec1: {
      heading: "1. As Foundation Models Swallow Everything, Why Does Physics Still Resist?",
      beforeFig: [
        "Look only at the upper half of the stack, and robotics in late 2026 looks close to being swallowed whole by foundation models.",
        "Over the past decade, the field moved steadily from classical layered planning and control toward end-to-end learning. Pushed by <em>The Bitter Lesson</em>, VLAs and World-Action Models folded perception, language, and motion into unified networks. Around CoRL 2026, <strong>Agentic Robotics</strong> went a step further: general models now drive simulators, call tools, and synthesize local control programs on the fly.",
        "After CoRL 2026, Shuo Yang captured this convergence cleanly in <em>Physical Alignment of Foundation Models</em>. In a three-layer view—System 2 (reasoning), System 1 (motion and skills), and System 0 (motor servoing)—System 2 is absorbing System 1 along two paths: directly through action experts, or via <code>code-as-policy</code> generating local code.",
        "Running underneath both is <strong>Physical Alignment</strong>: getting language, vision, code, and actions to respond consistently to physical change—like two identical-looking glasses on a table, one full and one empty, demanding completely different forces on contact.",
        "That upward consolidation is the clearest trend in robotics today. Yet follow it half a step downward and you hit something stubbornly concrete:",
        "<strong>Gravity never pauses while a model thinks through the next step.</strong>",
        "Inside this upward sweep, two connected pieces still seem to be missing: an independently learnable sensorimotor loop between System 1 and System 0 that handles tens-of-milliseconds contact transitions (<code>Sys0.5</code>), and an interface between the two that preserves physical alignment down to the fingertips.",
        "Why don't stronger foundation models erase this gap on their own? Under direct action generation, finger regrips, micro-slips, and torque saturation decide whether an object falls within tens of milliseconds—too fast for the next visual pass. Under <code>code-as-policy</code>, generated programs run locally, yet their resilience still depends on the control primitives underneath when friction jumps or joints wear down.",
        "More fundamentally, general task semantics and hardware-specific touch live in very different worlds. Software runs on uniform silicon; robots live inside diverse bodies with wearing actuators and noisy sensors. Fixing every fingertip slip by retraining a billion-parameter brain doesn't scale well—and today's pure joint action chunks flatten compliance, contact margin, and deadlock state right before contact happens.",
      ],
      fig1: {
        kicker: "FIGURE 1 · 2026 LATENCY SNAPSHOT",
        title: "Late-2026 Measured Latencies vs. 20 Hz Dexterous Contact (Log Scale)",
        caption:
          "Measured late-2026 numbers: local 319k executor (0.070 ms M3 CPU), 3-cam JPEG loopback floor (21.8–24.1 ms), compiled open-weight models on A100 (1,555 GB/s) vs. L4 (300 GB/s bandwidth wall), and 6 live cloud APIs. A snapshot of 2026 that will keep getting faster.",
      },
      afterFig: [
        "Set those 2026 latency measurements beside 4.31M steps of simulated LEAP Hand rollouts and the contrast is plain. Low-support fingertip regrips take up less than a third (<strong>32.5%</strong>) of execution time yet account for <strong>99.8%</strong> (1,193 / 1,195) of all drops. Roughly 70% of steps sit saturated at the 600 mA current clamp—leaving clamped torque nearly blind to impending slip (0.551 AUROC vs. 0.629 from unclamped servo effort).",
      ],
      callout:
        "To be clear, we are not betting on cloud APIs or VLA inference staying slow. Following <em>The Bitter Lesson</em>, hardware bandwidth, compilers, and networking will keep accelerating, and today's hundreds-of-milliseconds calls may soon look quaint. Yet computing history shows a recurring pattern: even after networks sped up by orders of magnitude, real systems kept local real-time reflexes separate from remote reasoning. <strong>Edge-First ≠ Edge-Only</strong>: an edge layer catches tail jitter, sudden slip, and hardware wear while letting task intelligence and physical execution evolve on separate clocks.",
    },
    sec2: {
      heading: "2. A Minimal 319k Experiment",
      beforeFig2: [
        "Arguments are cheap. To test whether the execution gap below System 1 can actually be learned on its own, we built the smallest, cleanest experiment we could think of.",
        "Rather than aiming for a general motor foundation model, we picked simulated 16-DoF LEAP Hand cube reorientation (20 Hz) in MuJoCo Playground. A frozen upstream policy emits only joint-angle action chunks; between it and the motors sits a tiny <strong>319k-parameter</strong> convolutional network (<code>Sys0.5</code>).",
        "To keep the test honest, we made the local loop deliberately blind: <strong>zero vision, zero goal_quat, zero upstream latents</strong>. All it gets is 0.8 seconds of its own joint history, unclamped servo effort, and the next 12 steps of the chunk. Trained purely on task outcomes (no imitation loss) on a single cube.",
      ],
      fig2: {
        kicker: "FIGURE 2 · REAL LATENCY TRACES & PHYSICAL SHIFTS",
        title: "16 Measured/Calibrated Latency Traces (15/16 Wins) & Zero-Shot Drift",
        tabA: "16 Measured Latency Traces",
        tabB: "Unseen Objects vs. Hardware Drift",
        metricSR: "Success (SR)",
        metricSurv: "Survival",
        captionA:
          "30M single-seed checkpoint on 3 core scenes (13 representative traces shown). Across all 16 traces, Sys0.5 beats both baselines on 15/16 (stride-12 beats Overwrite 16/16). Past 1000 ms, task progress hits a ceiling while survival stays at 79.9%–87.5%.",
        captionB:
          "120M cube-only checkpoint transferred zero-shot: left shows 4 unseen geometries under nominal actuators; right adds unmodeled hardware drift (-35% index/thumb torque, 2x damping, encoder bias), flipping the ranking against nominal-model rollouts.",
      },
      afterFig2: [
        "Replaying 16 real and calibrated latency traces—edge models, Wi-Fi tail blackouts, and live cloud APIs—gave a clear result. This blind 319k loop beat both open-loop playback and slot-locked correction on 15/16 traces, including +16.7 pp on a live 845 ms dual-arm cloud API.",
        "The far right of Figure 2 past 1 second is just as honest: when cloud VLM updates arrive only every 1.2–3.6 seconds, a goal-blind executor cannot guess where to turn and task progress stalls—yet it still keeps the cube safely in hand above 80% survival rather than dropping it.",
        "Tab B shows a sharper split. Transferred zero-shot to four unseen object shapes under ideal motors, <code>Sys0.5</code> beats rollout-free baselines cleanly, though nominal physics rollouts (TTAC-style) still win when the dynamics model is accurate.",
        "Once we inject unmodeled hardware drift—weakening index and thumb torque by 35%, doubling damping, and adding encoder bias—nominal-model rollouts collapse while zero-shot <code>Sys0.5</code> takes first place at 98.9% survival.",
        "One honest failure belongs here too: training a multi-object generalist pushed survival up to 95%–98%, yet crushed task success. Under ambiguous intent, the safest policy collapsed into holding tight and refusing to turn—a clue that pointed straight toward Section 4.",
      ],
      fig3: {
        kicker: "FIGURE 3 · EXTERNAL CONTROLLERS",
        title: "Comparison With Classical Controls: Splines, Admittance, Offline BC & Online MPC",
        caption:
          "34,410 paired episodes (90 eps/scene for fast controllers; 30 shared seeds/scene for online MPC). Splines and compliant admittance cut roughness 64%–75% yet trail by 13.5–17.8 pp at 500–1000 ms; online MPC takes 60.7 ms (M3) / 97.8 ms (L4), exceeding the 50 ms step budget.",
      },
      afterFig3: [
        "A natural check is whether classical smoothing (<code>VLA-RAIL</code> splines), compliant admittance, or online MPC already solve this. Figure 3 tests them head to head. Splines and admittance slash roughness by 64%–75% and hold up well at 250 ms, then drop off past 500 ms.",
        "<strong>A smoother can only interpolate points upstream already gave you; when a cube slips mid-regrip, it cannot invent a multi-step recovery sequence.</strong>",
        "Online MPC, meanwhile, already crosses the 50 ms real-time tick budget on both M3 CPU and L4 GPU while still lacking horizon to bridge long gaps.",
      ],
      trace: {
        title: "Step-by-Step · One ~700 ms Async Cycle Across a Fingertip Regrip",
        tag: "Grounded in measured dynamics (+13.7 pp regrip impulse DiD · 70% torque clamping)",
        cols: ["Time", "Contact & Servo State", "Open-Loop (Overwrite)", "Sys0.5 (Persistent 20 Hz)"],
        rows: [
          {
            t: "0.00 s",
            cue: "Observation sent; stable 4-finger hold before turn",
            ow: "Tracks remaining slots of previous chunk",
            sys: "Follows chunk intent with contact margin",
          },
          {
            t: "0.20 s",
            cue: "New chunk in flight; enters 2-finger low-support regrip",
            ow: "Releases fingers on schedule, blind to slip",
            sys: "16-frame history spots velocity drift; slows release",
            alert: true,
          },
          {
            t: "0.30 s",
            cue: "Old chunk empty; micro-slip under 600 mA current clamp",
            ow: "Freezes on last target → loses support and tips",
            sys: "Unclamped effort cue triggers local re-grasp",
            alert: true,
          },
          {
            t: "0.50 s",
            cue: "Still waiting inside 500 ms empty gap",
            ow: "Irreversible drop (episode terminates)",
            sys: "Stabilizes cube in palm while awaiting guidance",
          },
          {
            t: "0.70 s",
            cue: "Stale chunk computed at t0 arrives (age = 14)",
            ow: "Snaps back to stale t0 pose, causing torque spike",
            sys: "Reads 12-step spatial direction from current pose",
          },
        ],
        foot:
          "Mechanistic slice based on measured LEAP Hand statistics, illustrating how open-loop and closed-loop execution diverge across a single regrip gap.",
      },
    },
    sec3: {
      heading: "3. Calling Upstream Less Made the System Work Better",
      beforeFig: [
        "If <code>Sys0.5</code> only helped under bad Wi-Fi, it would just be a temporary patch. Two symmetric results in Figure 4 suggest something more structural.",
      ],
      fig4: {
        kicker: "FIGURE 4 · FREQUENCY–CAPABILITY DECOUPLING",
        title: "Left: Paced Stride-12 (-45.4% Calls) Lifts Success · Right: Frozen Executor Co-Scales",
        panelATitle: "A · 250 ms Matched Stride-12 (6-Scene Mean)",
        panelBTitle: "B · Frozen 319k Sys0.5 × 4 Upstream Tiers (1000 ms, H=24)",
        caption:
          "Left measures upstream request-frequency cuts (-45.4% at 250 ms; -70.5% at 100 ms), distinct from proportional end-to-end VLA compute savings. Right stays within one PPO family; cross-architecture visual VLA reuse remains open.",
      },
      afterFig: [
        "Look left first. At 250 ms, slowing every method symmetrically to one query every 12 ticks (<code>stride-12</code>) cuts upstream calls nearly in half. Open-loop and slot-locked baselines both fall across the wider gaps, while <code>Sys0.5</code> climbs to 66.3% (+17.6 pp ahead of both). At 0–100 ms, slowing down cuts 70%–92% of requests while lifting success by 13–20 pp.",
        "The physical intuition is straightforward: once the edge holds contact stably, upstream shouldn't interrupt like a metronome. Frequent overwrites keep resetting the cursor to stale snapshots and breaking continuous fingertip adjustments.",
        "Now look right. Freezing the exact same 319k weights untouched and swapping in four progressively stronger upstream policies (6.3% → 82.6% zero-delay skill) lifts 1000 ms success monotonically from 2.6% to 36.3%. When upstream barely works (6.3%), <code>Sys0.5</code> holds the cube safely yet stays at 2.6%—it never invents progress on its own; it faithfully amplifies real upstream skill.",
      ],
    },
    sec4: {
      heading: "4. The More Interesting Part: Four Cracks in Pure Action Chunks",
      beforeFig: [
        "To be fair, pure joint action chunks are the cleanest zero-intrusion contract in 2026 robotics. Almost every VLA, diffusion policy, and cloud WAM speaks chunks, and none of the experiments above would have worked without them.",
        "Yet pushing that contract to its boundaries surfaced four counterintuitive results. Lay them side by side, and one conclusion is hard to avoid:",
        "<strong>Pure joint action chunks work today, but they are unlikely to be the final interface.</strong>",
      ],
      fig5: {
        kicker: "FIGURE 5 · INTERFACE STRESS & AUTHORITY",
        title: "Chunk Perturbation Profile & Control Authority Boundary",
        tabA: "Chunk Perturbation (500 ms)",
        tabB: "Authority: Cube vs. Octagonal Prism",
        captionA:
          "3-scene 500 ms probe: randomly shuffling all 12 slots keeps Sys0.5 at 63.3% (vs. 61.1% original), whereas locking frame 0 falls to 34.1%; time-shift slope is 5.8x flatter than Overwrite. Bottom strip summarizes the 1,520-config equal-budget wakeup test.",
        captionB:
          "Linear staleness rule scaling active-slot authority α∈[0.25, 0.75]: lifts 0 ms Cube (57.6% → 81.1%) and cuts roughness 15%–55%, yet trails full authority on held-out octagonal prism at 500–1000 ms (CIs cross zero).",
      },
      cracks: [
        {
          title: "1. We shuffled all 12 steps inside a chunk—and it didn't break",
          paragraphs: [
            "At 500 ms delay, randomly shuffling all 12 slots left <code>Sys0.5</code> at 63.3%—slightly above the original order (61.1%)—while locking frame 0 crashed it to 34.1%, and time-shift degradation was 5.8× flatter than open-loop playback.",
            "Put next to the 0–100 ms overwrite penalty, the picture is clear: the executor isn't tracking rigid timestamps at all. It is quietly discarding slot order to extract a coarse spatial direction envelope, handling contact timing locally.",
          ],
        },
        {
          title: "2. Sixteen angles flatten physical alignment; command age can't recover it",
          paragraphs: [
            "Return to the full-versus-empty glass. Compressing upper-level physical judgment into 16 joint targets bundles three distinct things into one vector: where to turn (intent), how much to yield to avoid dropping (compliance), and where the object was assumed to sit (physical premise).",
            "Figure 5's authority probe shows the cost cleanly: scaling down edge authority whenever a chunk is fresh worked dramatically on the familiar cube (57.6% → 81.1% at 0 ms, roughness -15% to -55%), then reversed on the held-out octagonal prism at 500–1000 ms.",
            "<strong>How old a command is cannot tell you whether physical contact has mismatched.</strong> The timid multi-object generalist suffered from the exact same ambiguity.",
          ],
        },
        {
          title: "3. Waking upstream on drop risk lost to simple fixed-stride polling",
          paragraphs: [
            "Current chunks are one-way. Across 1,520 equal-budget selective-wakeup configs, triggering replanning from offline drop-risk estimators (<code>V_phys</code> 0.687 AUROC, <code>48D MSE</code> 0.620) trailed uniform fixed polling by -2.5 to -4.3 pp (helping mainly right after 3 s blackouts, +3.9 pp).",
            "Once you think about it, the reason is simple: <strong>local physical surprise does not mean upstream should replan.</strong> Transient slips are already absorbed locally within 100 ms. What an upstream agent actually needs back are structured execution receipts—phase completed, persistent deadlock (holding tight without progress), or local margin exhausted.",
          ],
        },
        {
          title: "4. Raw joint targets tie general brains to wearing hands",
          paragraphs: [
            "Looking a few years out, general foundation models will scale across tasks and morphologies while dexterous hands keep changing and drifting with wear. Asking frontier models to emit raw actuator angles for every individual hand ties together the two layers that evolve on the most different timescales.",
          ],
        },
      ],
      spectrumHeading: "Trade-offs Across Candidate Interfaces",
      spectrumCols: ["Candidate Interface", "Payload", "Strengths", "Trade-offs & Open Questions"],
      spectrumRows: [
        ["Joint Action Chunk (2026 norm)", "Fixed-length joint sequence", "Zero-intrusion, universal across current VLAs/WAMs", "Couples timing & hand morphology; drops compliance cues"],
        ["Object-Centric Subgoals", "Object pose delta / contact targets", "Decouples hand calibration; clearer under shape shift", "Reliable object state is hard under heavy in-hand occlusion"],
        ["Force / Impedance Envelope", "Motion ref + stiffness / force bounds", "Separates task progress from yield explicitly", "Harder upstream supervision & cross-hardware calibration"],
        ["Skill / Code Primitives", "Parameterized programs + stop rules", "Clean fit for Agentic reasoning; legible & verifiable", "Bound by library coverage; brittle on long-tail contact"],
        ["Minimal Bidirectional Protocol", "Compact spatial anchor + status receipt", "Sparse bandwidth, physical alignment, closed Agent loop", "Balancing expressiveness against cross-model portability"],
      ],
    },
    sec5: {
      heading: "5. Looking Ahead: Parallel Axes and Honest Boundaries",
      beforeCard: [
        "Stepping back from the LEAP Hand, the point isn't one 319k network—it's how the two halves of embodied intelligence might divide the work over the next few years (to be explicit, this is a <strong>conceptual framework</strong>, not a proven Scaling Law).",
      ],
      frameworkBadge: "CONCEPTUAL FRAMEWORK · NOT A PROVEN SCALING LAW",
      taskTitle: "Task Scaling Axis",
      taskDesc: "VLAs, WAMs, and Agentic code-as-policy scale via multimodal pretraining, reasoning compute, simulation verification, and cross-scene semantics.",
      motorTitle: "Motor Scaling Axis",
      motorDesc: "Local sensorimotor executors scale in parallel via dense proprioceptive/tactile interaction, slip recovery, and hardware adaptation.",
      bridgeLabel: "Coordination · Minimal Bidirectional Layer",
      bridgeDesc: "Async pacing · State-dependent control authority · Structured execution receipts",
      afterCard: [
        "In data terms, this maps to a <strong>dual-track embodied data flywheel</strong>. Monolithic end-to-end stacks carry an awkward tax: whenever a robot drops a slick mug or a joint wears down, you are pushed to collect failure clips and fine-tune a giant VLA.",
        "When the two tracks decouple cleanly, the upper flywheel focuses on planning, semantics, and failure attribution while the lower flywheel absorbs dense millisecond slips, torque saturation, and hardware drift—so upgrading the brain preserves years of physical dexterity, and swapping a hand doesn't force relearning tasks.",
      ],
      limitsHeading: "Honest Scope and Next Three Tests",
      limitsP:
        "We are still far from that picture. Every result here comes from simulated 16-DoF LEAP Hand reorientation with a frozen state-based PPO surrogate, timed on desktop M3 CPU and cloud GPUs rather than embedded MCUs. Three concrete steps come next:",
      nextSteps: [
        "<strong>Non-conservative Minimal Motor Scaling:</strong> Broaden object, dynamics, and upstream diversity at matched steps without falling into hold-still generalist collapse.",
        "<strong>Cross-Architecture Visual VLA Reuse:</strong> Test whether frozen executors still co-scale underneath visual VLAs and live cloud WAMs beyond one PPO family.",
        "<strong>State-Dependent Authority, Receipts & Real Hardware:</strong> Separate yield from progress, surface deadlock receipts, and validate on a physical LEAP Hand under real friction and jitter.",
      ],
    },
    takeaways: {
      heading: "Takeaways",
      items: [
        "<strong>Even as foundation models take over the upper stack, a contact gap remains:</strong> Whether using action experts or <code>code-as-policy</code>, 99.8% of LEAP Hand drops happen inside the 32.5% low-support regrip window—gravity never waits.",
        "<strong>Decoupling is about parallel scaling, not slow APIs:</strong> Inference and networks will keep speeding up, yet an edge loop absorbs tail jitter and hardware drift while opening a parallel Motor Scaling axis.",
        "<strong>A minimal 319k loop already shows clear leverage:</strong> Blind to vision and goals, it wins 15/16 measured latency traces, flips nominal models under hardware drift, lifts 250 ms success +17.6 pp at half the call rate, and co-scales frozen with stronger upstream models.",
        "<strong>Pure joint action chunks work today, unlikely to be final:</strong> Shuffled-chunk survival (63.3%), authority inversion on unseen geometry, and equal-budget wakeup losses point toward lightweight bidirectional interfaces.",
        "<strong>Clear scope upfront:</strong> Current results are simulation-only within one PPO family, with progress ceilings past 1000 ms; cross-VLA transfer and physical hardware validation come next.",
      ],
    },
    appendix: {
      heading: "Appendix · Verified Tables & Measurement Scopes",
      intro: "Collapsed by default to keep the essay clean. Expand any section to inspect exact metrics, CIs, and checkpoint scopes.",
      a1Title: "A.1 Main Asynchronous Delay Benchmark (120M Primary, H=12, 6 Scenes × 90 Trials)",
      a2Title: "A.2 Measured & Calibrated Latency Trace Replay (30M Single-Seed, 3 Core Scenes × 48 Eps)",
      a3Title: "A.3 Paired External Controllers & Single-Tick Latency (34,410 Episodes Total)",
      a4Title: "A.4 3×30M Multi-Seed, Single-Factor Ablations & Measurement Boundaries",
      a4Items: [
        "<strong>3 × 30M Multi-Seed:</strong> 100 ms stride-12 (3 core scenes) 74.8 ± 1.3%; 6-scene means: 250 ms 60.2 ± 3.4%, 500 ms 49.2 ± 3.5%, 1000 ms 16.2 ± 3.1%. Scaling to 120M adds +7.8 to +9.6 pp at 250–1000 ms, while 30M is ~35% smoother.",
        "<strong>Single-Factor Ablations (30M):</strong> Unclamped servo effort adds +6.5 pp at 0 ms (95% CI [0.7, 12.0]; +10.0 pp 1000 ms pulse survival; mid/high-lag CIs cross zero because 16-frame proprioception implicitly encodes PD effort). 12-step lookahead adds +11.1 pp at 0 ms (95% CI [5.0, 16.7], 6/6 scenes positive; cuts roughness 0.07–0.17 at 100–1000 ms).",
        "<strong>Control Bandwidth 2×2 (1000 ms, 20 Hz vs. 5 Hz):</strong> Low Friction +21.1 pp (95% CI [7.8, 34.4]); Pulse +12.2 pp (95% CI [1.1, 23.3]).",
        "<strong>Measurement Scopes:</strong> (1) Stride-12 reductions (-45.4% / -70.5% / -91.6%) measure upstream request frequency, not automatically proportional end-to-end VLA compute savings; (2) M3 (0.070–0.095 ms), L4 (0.271 ms), and A100 (0.283 ms) are desktop/cloud timings, not embedded MCU benchmarks; (3) Frozen co-scaling stays within one PPO family.",
      ],
    },
    refs: {
      heading: "References & Citation",
      copy: "Copy BibTeX",
      copied: "Copied",
      items: [
        "Shuo Yang. <em>Physical Alignment of Foundation Models</em>. CoRL 2026 reflection essay, 2026.",
        "Richard S. Sutton. <em>The Bitter Lesson</em>. 2019.",
        "Kevin Black et al. <em>Real-Time Execution of Action Chunking Flow Policies (RTC)</em>. 2025.",
        "Asynchronous chunk alignment & reactive execution baselines: <em>TTAC</em>, <em>VLASH</em>, <em>A2C2</em>, <em>VLA-RAIL</em>, <em>VLA-Stem</em>, <em>DexterityGen</em>, <em>Reactive Diffusion Policy (RDP)</em>, πR², and RT²C.",
        "Kevin Zakka et al. <em>MuJoCo Playground</em>, 2025; Kenneth Shaw et al. <em>LEAP Hand: Low-Cost, Efficient, and Anthropomorphic Hand for Robot Learning</em>, RSS 2023.",
      ],
    },
  },
};

export const BIBTEX_TEXT = `@misc{yang2026sys05,
  title  = {As Foundation Models Swallow the Upper Stack, What's Missing Below System 1?},
  author = {Yang, Junqi},
  year   = {2026},
  month  = {December},
  url    = {https://lyrineyang.github.io/blog/sys05-execution-gap/}
}`;
