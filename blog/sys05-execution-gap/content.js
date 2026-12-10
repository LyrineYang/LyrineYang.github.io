/**
 * Bilingual content for the Sys0.5 interactive essay.
 * Plain, clear, rigorous research prose: direct claims, zero rhetorical questions,
 * zero synthetic transitions; detailed metrics and CIs live in SVG tooltips and Appendix.
 */

export const ESSAY_CONTENT = {
  zh: {
    pageTitle: "Sys0.5：System 1 之下的物理执行缺口与动作块接口观察 — Junqi Yang",
    breadcrumbBlog: "博客",
    breadcrumbKind: "研究随笔",
    date: "2026-12-09",
    readingTime: "约 7 分钟阅读",
    authorPrefix: "作者",
    authorName: "Junqi Yang",
    scopeBadge: "研究随笔 · 仿真 16-DoF LEAP Hand 实证",
    title: "Sys0.5：System 1 之下的物理执行缺口与动作块接口观察",
    lead:
      "2026 年，机器人技术栈的上半部分正在快速收束：Agentic Robotics 成为主流方向，System 2 通过动作专家和 code-as-policy 两条路径不断吸收 System 1。但在高层意图与底层电机伺服（System 0）之间，高频接触物理的执行缺口仍然存在。本文基于一个 319k 参数的受控实验（Sys0.5），说明为什么底层物理执行可以独立学习与扩展，并结合几项反常实验结果，讨论纯关节动作块作为上下层接口的四个局限。",
    tocHeading: "目录",
    toc: [
      { id: "sec-context", label: "一、背景与执行缺口" },
      { id: "sec-sys05", label: "二、319k 最小实验" },
      { id: "sec-decouple", label: "三、频率与能力解耦" },
      { id: "sec-interface", label: "四、动作块的四个局限" },
      { id: "sec-scaling", label: "五、并行框架与边界" },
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
      title: "异步执行时间轴：上层动作生成与指尖接触窗口对比",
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
        "点击切换不同延迟情境与调用节拍，查看动作块空窗与低支撑换指窗口的重叠情况。底栏显示对应情境的实测结果。",
      hint: "点击预设切换",
    },
    sec1: {
      heading: "一、背景：System 2 与 System 1 融合之后，执行缺口依然存在",
      beforeFig: [
        "过去十年，机器人系统的主流架构从经典的分层规划与控制转向端到端学习。在 <em>The Bitter Lesson</em> 的影响下，VLA 和世界-动作模型（WAM）逐步将感知、语言和动作统一进更大的网络。到了 CoRL 2026 前后，<strong>Agentic Robotics</strong> 进一步加速了这一趋势：通用基础模型开始直接驱动仿真器、调用工具，甚至现场生成可在本地运行的控制代码。",
        "CoRL 2026 之后，杨硕在 <em>Physical Alignment of Foundation Models</em> 一文中用三层架构概括了这一变化：高层推理（System 2）、运动与技能生成（System 1）以及电机伺服（System 0）。System 2 正在通过两条路径吸收 System 1——一条接动作专家直接输出连续动作，另一条通过 <code>code-as-policy</code> 合成局部控制程序。两条路径面对的共同问题是<strong>物理对齐（Physical Alignment）</strong>：语言、图像、代码和动作对同一物理变化必须做出一致响应，例如外观相同的满水杯与空水杯在接触瞬间需要完全不同的施力方式。",
        "在这一收束趋势下，仍然有两块紧密相关的问题没有被上层融合直接解决：一是位于 System 1 与电机伺服（System 0）之间、负责处理几十毫秒级接触变化的感觉运动闭环（下文称为 <code>Sys0.5</code>）；二是连接上下两层、能在不丢失物理对齐的前提下传递意图与反馈的接口。",
        "即便上层模型持续变强，这两个缺口依然受限于物理时间尺度与数据分布。在直接动作生成路径下，手指换位、物体微滑与电机力矩饱和在几十毫秒内决定物体是否掉落，快于视觉推理的闭环周期；在 <code>code-as-policy</code> 路径下，生成的本地代码仍依赖底层控制原语，一旦遇到未建模的摩擦突变或执行器磨损，物理失稳的速度通常快于上层重新观察并修改代码的速度。",
        "此外，通用任务语义与具体硬件的接触经验来自不同分布。软件运行在标准化的算力平台上，机器人则面对形态各异的机械结构、持续磨损的关节与带误差的传感器。把每一次指尖打滑都回流去微调大参数上层模型，在迭代成本上很难扩展；而当前常用的纯关节动作块把顺应度、接触余量和卡死状态全部压缩掉，在最贴近接触的边界上丢失了物理对齐。",
      ],
      fig1: {
        kicker: "FIGURE 1 · 2026 LATENCY SNAPSHOT",
        title: "2026 年底实测延迟分布 vs. 20 Hz 灵巧手接触周期（对数坐标）",
        caption:
          "实测对比：本地 319k 执行器（M3 CPU 0.070 ms）、三摄 JPEG 协议环回下限（21.8–24.1 ms）、编译与图优化后的开源策略（A100 1,555 GB/s vs. L4 300 GB/s 显存带宽墙）以及 6 个线上生产云端 API。本图为 2026 年底阶段快照，模型推理与网络延迟将持续下降。",
      },
      afterFig: [
        "图 1 给出了我们在 2026 年底实测的一组端到端延迟，涵盖本地执行器、图像编码与协议环回下限、优化后的开源策略以及六个线上生产云端 API。将其与仿真 16 自由度 LEAP Hand 的 431 万步开环接触统计对照可以看到：手指松开换位的低支撑阶段只占 <strong>32.5%</strong> 的时间，却集中了 <strong>99.8%</strong>（1,193 / 1,195）的物体掉落；同时约七成控制步处于 600 mA 电流限幅饱和状态，限幅后的力矩几乎无法提前反映掉落风险（AUROC 0.551，未限幅伺服努力量为 0.629）。",
      ],
      callout:
        "需要明确的是，我们并不假设云端 API 或模型推理会长期保持当前延迟。硬件带宽、推理编译与网络条件会持续改善，未来远程调用完全可能大幅提速。独立保留边缘执行层的长期依据在于两件事：<strong>Edge-First 不等于 Edge-Only</strong>，本地闭环需要兜底尾部抖动、突发滑移与硬件漂移；同时，将高频物理执行从上层时钟中解耦出来，可以让任务智能与物理执行沿着各自的数据和算力曲线并行扩展。",
    },
    sec2: {
      heading: "二、最小实验：319k 局部闭环在真实延迟与物理漂移下的表现",
      beforeFig2: [
        "为了检验 System 1 之下的接触执行能否在不改动上层策略的前提下独立学习，我们在 MuJoCo 仿真中的 16 自由度 LEAP Hand 立方体转体任务（20 Hz）上搭建了一个最小实验。",
        "上层是一个完全冻结的状态输入 PPO 策略，只对外输出纯关节目标动作块。夹在它与电机之间的 <code>Sys0.5</code> 是一个 <strong>319k 参数</strong>的 16 帧因果膨胀一维卷积网络。部署时它不接收图像、不知道目标姿态，也不读取上层隐层特征，只使用过去 0.8 秒的关节本体感知、限幅前的伺服努力量以及当前动作块未来 12 步切片。训练采用非对称 PPO，仅优化任务成败奖励，不加轨迹模仿损失，且只见过标准立方体一种物体。",
      ],
      fig2: {
        kicker: "FIGURE 2 · REAL LATENCY TRACES & PHYSICAL SHIFTS",
        title: "16 条真实/标定延迟轨迹回放（15/16 胜）与零样本物理漂移",
        tabA: "16 条真实延迟回放",
        tabB: "未见物体 vs. 硬件漂移",
        metricSR: "成功率 (SR)",
        metricSurv: "存活率 (Surv)",
        captionA:
          "30M 单随机种子检查点在 3 核心场景的配对回放（展示 13 条代表性轨迹）。全集 16 条中 Sys0.5 15/16 击败双基线，stride-12 16/16 胜开环；延迟超过 1000 ms 后进度触顶，但存活率仍稳守 79.9%–87.5%。",
        captionB:
          "120M 立方体单物体检查点零样本迁移：左为 4 种未见物体（标称电机），右为未建模硬件漂移（食指/拇指力矩 -35%、2× 阻尼、编码器偏置）——名义物理模型 rollout 崩塌，Sys0.5 取得领先并保持 98.9% 存活。",
      },
      afterFig2: [
        "我们将真实采集和标定的 16 条延迟轨迹（涵盖优化后的边缘模型、Wi-Fi 长尾断联与线上生产云端 API）直接回放进仿真环境。图 2（标签 A）显示，319k 局部闭环在 15/16 条轨迹上同时超过开环回放和槽位残差修正，在线上 845 ms 双臂云端 API（PokeBot Dual）上提升 +16.7 pp。在延迟超过 1000 ms 的云端 VLM 轨迹上，由于新目标到达过慢，不具备目标信息的执行器成功率同样会降到个位数，但物体存活率仍稳定在 79.9%–87.5%，显著高于开环基线。",
        "图 2（标签 B）给出了零样本物理偏移对照。将只在立方体上训练的 120M 检查点迁移到四种未见物体（高棱柱、扁平板、重偏心立方体、留出八棱柱）时，在标称电机下，<code>Sys0.5</code> 显著优于所有无模型基线，而依赖精确仿真模型前向滚动的 TTAC-style 凭借准确动力学保持领先。",
        "引入未建模硬件漂移后（食指与拇指力矩下降 35%、阻尼翻倍、叠加编码器偏置），名次发生反转：依赖名义模型前向推演的方法明显崩塌，仅依赖本地本体感知与伺服努力的 <code>Sys0.5</code> 在 250–1000 ms 区间取得第一，并维持 98.9% 存活率。",
        "我们也测试了多物体混合训练的通才版本：它在未见物体上达到 95%–98% 的存活率，但任务成功率大幅下降。面对更模糊的指令分布，策略退化为紧握防掉落、几乎停止推进的保守行为。",
      ],
      fig3: {
        kicker: "FIGURE 3 · EXTERNAL CONTROLLERS",
        title: "与外置控制器对照：样条平滑、柔顺导纳、离线残差 BC 与在线 MPC",
        caption:
          "34,410 回合成对基准（快速控制器 90 回合/场景，在线 MPC 为 30 共享种子/场景）。平滑与导纳将动作粗糙度降低 64%–75%，但在 500–1000 ms 与 stride-12 下落后 13.5–17.8 pp；在线 MPC 单步 60.7 ms（M3）/ 97.8 ms（L4），超出 50 ms 实时周期。",
      },
      afterFig3: [
        "图 3 在 34,410 回合的成对基准上，将 <code>Sys0.5</code> 与常见外置控制器进行了对比，包括 <code>VLA-RAIL</code> 样条平滑（20 Hz / 100 Hz）、柔顺导纳、离线残差模仿和在线 Impedance-MPC。样条平滑与柔顺导纳将动作粗糙度降低了 64%–75%，在 250 ms 轻延迟下表现接近 <code>Sys0.5</code>，但在 500–1000 ms 长延迟及 <code>stride-12</code> 宽空窗下落后 13.5–17.8 pp。",
        "<strong>平滑器只能在已有目标点之间插值，无法在物体侧滑时生成多步换指救球动作。</strong>在线 MPC 单步耗时在 M3 CPU 和 L4 GPU 上分别为 60.7 ms 和 97.8 ms，已超出 50 ms 实时周期，且短视界难以覆盖长延迟空窗。",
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
          "说明：基于实测接触动力学整理的示意切片，用于对照开环与闭环在同一换指空窗下的状态分岔。",
      },
    },
    sec3: {
      heading: "三、频率与能力解耦：降低上层调用频次，放大上层策略能力",
      beforeFig: [
        "如果底层闭环只能应对高延迟，它的作用仍局限于补救网络卡顿。图 4 的两组对照表明，独立执行层同时改变了调用频率和能力扩展的关系。",
      ],
      fig4: {
        kicker: "FIGURE 4 · FREQUENCY–CAPABILITY DECOUPLING",
        title: "左：定步幅降频（请求 -45.4%）反升成功率 · 右：冻结执行器随上层能力单调扩展",
        panelATitle: "A · 250 ms 对称切换 stride-12（6 场景均值）",
        panelBTitle: "B · 冻结 319k Sys0.5 × 4 档上层能力（1000 ms, H=24）",
        caption:
          "左图统计的是上层请求频次削减（-45.4%；100 ms 下 -70.5%），不直接等同端到端 VLA 算力按同比例节省。右图在同 PPO 策略家族内受控验证；跨架构接入真实视觉 VLA 仍待后续检验。",
      },
      afterFig: [
        "左图测试了调用频率的影响。在 250 ms 延迟下，所有方法对称地从到达即请求切换到每 12 步请求一次（<code>stride-12</code>），使上层请求频次下降 45.4%。空窗拉宽后，开环回放与 A2C2-style 均跌至 48.7%，而 <code>Sys0.5</code> 从 61.7% 升至 66.3%，领先双基线 +17.6 pp。在 0–100 ms 低延迟下趋势更明显，请求减少 70.5%–91.6%，成功率反而提升 13.3–20.0 pp。本地闭环稳定接触后，过于频繁的到达覆盖会反复将游标重置回旧观测状态，打断连续的指尖调整。",
        "右图测试了上层能力变化的影响。保持同一份 319k 执行器权重完全冻结，依次接入四个零延迟能力从 6.3% 提升到 82.6% 的上层策略，系统在 1000 ms、H=24 下的成功率随之单调上升（2.6% → 20.7% → 25.2% → 36.3%）。当上层策略较弱（6.3%）时，<code>Sys0.5</code> 虽能稳住物体不掉落，任务成功率仍停留在 2.6%，说明执行器不会脱离上层自行编造任务进度，而是按上层真实能力等比放大执行效果。",
      ],
    },
    sec4: {
      heading: "四、纯关节动作块的四个结构局限",
      beforeFig: [
        "在 2026 年的机器人生态中，纯关节动作块是侵入性最低的通用黑盒接口，绝大多数 VLA、扩散策略和云端 WAM 均输出动作块。本文所有冻结上层实验也依赖这一契约得以成立。",
        "但在接口压力测试与权限诊断中，实验暴露出四个结构性问题，表明纯关节动作块在上下层继续扩展时会逐渐受限。",
      ],
      fig5: {
        kicker: "FIGURE 5 · INTERFACE STRESS & AUTHORITY",
        title: "动作块顺序扰动与控制权限边界诊断",
        tabA: "动作块顺序与时间扰动 (500 ms)",
        tabB: "控制权限诊断：立方体 vs. 八棱柱",
        captionA:
          "3 场景 500 ms 探测：随机打乱全部 12 步后 Sys0.5 仍保持 63.3%（原顺序 61.1%），锁死首帧跌至 34.1%；时间平移斜率比开环平缓 5.8×。底栏另附 1,520 组等预算唤醒结果。",
        captionB:
          "按到达陈旧度线性衰减有效槽位权限 α∈[0.25, 0.75]：在熟悉立方体 0 ms 上将成功率由 57.6% 抬至 81.1% 并降粗糙度 15%–55%，但在留出八棱柱 500–1000 ms 上落后完全权限（CI 跨零）。",
      },
      cracks: [
        {
          title: "1. 空间意图与刚性时间槽过度耦合",
          paragraphs: [
            "在 500 ms 延迟的动作块扰动测试中，将 12 步动作块内的所有槽位完全随机打乱后，<code>Sys0.5</code> 仍取得 63.3% 的成功率，略高于原顺序（61.1%）；而锁死在第 0 帧时成功率跌至 34.1%。时间平移测试中，<code>Sys0.5</code> 的退化斜率比开环回放平缓 5.8 倍。",
            "结合 0–100 ms 下高频覆盖反而降低性能的结果可以看到，本地执行器实际上绕开了动作块的时间戳约束，只从中读取一个粗糙的空间方向包络，具体的接触与发力时序由本地 20 Hz 闭环决定。",
          ],
        },
        {
          title: "2. 单一关节角向量丢失物理对齐信息",
          paragraphs: [
            "对应 <em>Physical Alignment</em> 的视角，将上层判断压缩为一串 16 维关节目标角后，任务意图（往哪转）、顺应边界（多大程度允许退让防掉落）以及物理前提（假设物体当前姿态与质量）混合在同一个向量里无法区分。",
            "图 5（标签 B）的权限诊断直观反映了这一局限：根据到达陈旧度动态调低有效槽位内的底层权限，在熟悉的立方体 0 ms 场景下将成功率从 57.6% 提升到 81.1%，并把动作粗糙度降低 15%–55%；但在留出的未见八棱柱上，500–1000 ms 延迟下该规则落后于完全权限（35.6% / 18.9% vs. 43.3% / 25.6%，置信区间跨零）。<strong>指令陈旧度本身无法区分当前是否发生物理接触失配</strong>，多物体通才版本的保守退化也源于同一信息缺失。",
          ],
        },
        {
          title: "3. 基于掉落风险的选择性唤醒输给固定步幅轮询",
          paragraphs: [
            "当前动作块契约只支持单向下发。我们在 1,520 组等调用预算的选择性唤醒实验中，测试了用物理异常检测器（<code>V_phys</code> 离线掉落预测 AUROC 0.687，<code>48D MSE</code> 0.620）按风险触发上层重规划，结果闭环表现均落后于均匀固定步幅轮询（-2.5 到 -4.3 pp，仅在 3 秒断联恢复时提升 +3.9 pp）。",
            "<strong>本地出现短暂物理异常并不等同于需要上层重规划。</strong>稳健的底层闭环会在 100 ms 级别自行吸收大多数轻微打滑，此时唤醒上层只会消耗查询预算。上层 Agent 需要的是结构化执行回执：阶段意图已完成、局部陷入死锁（稳定托持但无法继续旋转），或本地控制余量耗尽。",
          ],
        },
        {
          title: "4. 原始关节角将通用上层与具体硬件标定绑定",
          paragraphs: [
            "通用基础模型面向跨任务与跨形态扩展，而末端灵巧手形态多样且会随使用磨损漂移。要求高层通用模型直接输出每款具体机械手的原始关节角，把演化节奏差异最大的两层直接耦合在一起。",
          ],
        },
      ],
      spectrumHeading: "候选接口设计的权衡对比",
      spectrumCols: ["候选接口", "上下层传递内容", "主要优势", "代价与开放问题"],
      spectrumRows: [
        ["纯关节动作块（2026 主流）", "定长关节角序列", "零侵入、与现有 VLA/WAM 完全兼容", "绑定时间槽与具体手型；丢失顺应边界与接触前提"],
        ["物体中心子目标", "物体位姿增量或接触轨迹", "剥离手型标定，几何偏移下任务意图更清晰", "强遮挡手内操作下稳定估计物体状态不易"],
        ["力 / 阻抗包络", "运动参考 + 刚度/顺应边界", "显式分离推进与防掉落让步，缓解权限两难", "上层标注与学习成本高，跨硬件力控难统一"],
        ["技能 / 代码原语", "参数化控制程序与终止条件", "契合 Agentic 推理，语义清晰可验证", "受限于原语库覆盖面，长尾接触容易漏网"],
        ["极简双向协议", "紧凑空间意图 + 阶段/死锁回执", "稀疏通信、保留物理对齐、补齐 Agent 闭环", "需要在表达力与跨模型可移植性之间取舍"],
      ],
    },
    sec5: {
      heading: "五、并行扩展框架与当前实验边界",
      beforeCard: [
        "跳出单个 319k 网络本身，上述实证指向一种分层扩展视角。需要说明，下图是指导后续研究的<strong>概念框架</strong>，尚未构成经过验证的 Scaling Law。",
      ],
      frameworkBadge: "CONCEPTUAL FRAMEWORK · NOT A PROVEN SCALING LAW",
      taskTitle: "Task Scaling · 任务智能轴",
      taskDesc: "VLA、WAM 与 Agentic code-as-policy 沿着多模态预训练、推理算力、仿真验证与跨场景任务语义持续扩展。",
      motorTitle: "Motor Scaling · 物理执行轴",
      motorDesc: "底层感觉运动执行器沿着高密度本体/触觉交互、滑移恢复与硬件演化并行扩展。",
      bridgeLabel: "Coordination · 极简双向协同层",
      bridgeDesc: "异步节拍 · 状态相关控制权限 · 结构化执行回执",
      afterCard: [
        "在数据组织上，这一分工对应<strong>双轨具身数据飞轮</strong>。在单体端到端方案中，真机因物体偏滑或执行器老化出现掉落时，通常需要采集失败样本去微调庞大的上层 VLA，成本高且容易影响已有泛化。上下层解耦后，上层飞轮集中积累任务规划、语义泛化与失败归因数据，底层飞轮高密度吸收毫秒级滑移、力矩饱和与硬件漂移数据。上层升级基础模型时可保留底层物理手感，底层更换或磨损机械手时也无需重学任务语义。",
      ],
      limitsHeading: "当前实验边界与下一步工作",
      limitsP:
        "本文全部结果均在 MuJoCo 仿真的 16 自由度 LEAP Hand 与冻结状态输入 PPO 上层策略上取得；推理耗时测量于桌面 M3 CPU 与云端 GPU，尚未完成嵌入式控制器与物理真机闭环验证。下一阶段聚焦三项具体工作：",
      nextSteps: [
        "<strong>最小化的 Motor Scaling：</strong>在匹配训练步数下扩展物体几何、动力学与上层策略来源，解决多物体通才版本的保守退化。",
        "<strong>跨架构视觉 VLA 复用：</strong>验证冻结执行器能否在真实视觉 VLA 与云端 WAM 之下保持协同扩展增益。",
        "<strong>状态相关权限、双向回执与真机部署：</strong>区分推进与防掉落边界，向上层输出结构化死锁回执，并在物理 LEAP Hand 上检验真实摩擦、触觉噪声与通信抖动。",
      ],
    },
    takeaways: {
      heading: "小结",
      items: [
        "<strong>System 2 与 System 1 融合后，高频接触执行缺口仍然存在：</strong>无论是直接动作专家还是 <code>code-as-policy</code>，在 LEAP Hand 中 99.8% 的掉落集中在占时 32.5% 的低支撑换指阶段。",
        "<strong>解耦底层服务于并行扩展，而不依赖上层长期慢推理：</strong>即便模型推理与网络持续提速，边缘闭环仍承担吸收长尾抖动与硬件漂移的职责，并打开与 Task Scaling 并行的 Motor Scaling 轴。",
        "<strong>319k 局部闭环实现了频率与能力的解耦：</strong>在无视觉、无目标输入条件下，15/16 条实测延迟轨迹领先、硬件漂移下反超名义模型；250 ms 请求频率下降 45.4% 时成功率反升 +17.6 pp，冻结权重随上层能力单调扩展。",
        "<strong>纯关节动作块现阶段实用，但存在四个结构局限：</strong>12 步顺序打乱不崩、陈旧度规则在留出八棱柱失效、按掉落风险唤醒落后于固定步幅，均指向带执行回执的轻量双向接口。",
        "<strong>实验范围保持克制：</strong>当前结论限于仿真 LEAP Hand 与同 PPO 策略家族，延迟超过 1000 ms 后进度仍受上层更新频率限制；跨 VLA 复用与物理真机验证是下一阶段重点。",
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
    pageTitle: "Sys0.5: The Physical Execution Gap Below System 1 and the Limits of Action Chunks — Junqi Yang",
    breadcrumbBlog: "Blog",
    breadcrumbKind: "Research Note",
    date: "2026-12-09",
    readingTime: "7 min read",
    authorPrefix: "By",
    authorName: "Junqi Yang",
    scopeBadge: "Research Note · Simulated 16-DoF LEAP Hand",
    title: "Sys0.5: The Physical Execution Gap Below System 1 and the Limits of Action Chunks",
    lead:
      "In 2026, the upper half of the robotics stack is converging quickly: Agentic Robotics is becoming the main paradigm, and System 2 is absorbing System 1 through both action experts and code-as-policy. Between high-level intent and motor servoing (System 0), however, high-rate physical contact execution remains an open gap. Using a controlled 319k-parameter experiment (Sys0.5), this note shows why local physical execution can be learned and scaled independently, and examines four structural limits of pure joint action chunks.",
    tocHeading: "Contents",
    toc: [
      { id: "sec-context", label: "1. Context & Gap" },
      { id: "sec-sys05", label: "2. 319k Experiment" },
      { id: "sec-decouple", label: "3. Decoupling" },
      { id: "sec-interface", label: "4. Chunk Limits" },
      { id: "sec-scaling", label: "5. Scaling & Scope" },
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
      title: "Asynchronous Execution Timeline: Upstream Clocks vs. Contact Windows",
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
        "Switch latency regimes and pacing cadences to inspect how open-loop gaps overlap with low-support regrip windows. The bottom bar shows verified metrics for each condition.",
      hint: "Click presets",
    },
    sec1: {
      heading: "1. Context: The Execution Gap Below System 2–System 1 Fusion",
      beforeFig: [
        "Over the past decade, robotics moved from classical layered planning and control toward end-to-end learning. Guided by <em>The Bitter Lesson</em>, VLAs and World-Action Models unified perception, language, and motion into larger networks. Around CoRL 2026, <strong>Agentic Robotics</strong> accelerated this trend: general foundation models now drive simulators, invoke tools, and synthesize local control code directly.",
        "After CoRL 2026, Shuo Yang framed this shift in <em>Physical Alignment of Foundation Models</em> across three layers: high-level reasoning (System 2), motion and skill generation (System 1), and motor servoing (System 0). System 2 is absorbing System 1 along two routes—action experts emitting continuous actions, or <code>code-as-policy</code> synthesizing local control programs. Both depend on <strong>Physical Alignment</strong>: making language, vision, code, and actions respond consistently to physical change, such as two identical-looking glasses where one is full and the other is empty.",
        "Even with upper-stack consolidation, two coupled pieces remain unresolved: a high-rate sensorimotor loop between System 1 and System 0 that handles contact transitions over tens of milliseconds (<code>Sys0.5</code>), and an interface between the two layers that transmits intent and execution feedback without discarding physical alignment.",
        "Stronger upper models do not remove these constraints on their own. Under direct action generation, finger regrips, micro-slips, and torque clamping decide whether an object drops within tens of milliseconds, faster than visual closed-loop inference. Under <code>code-as-policy</code>, local programs still depend on underlying control primitives; when friction shifts abruptly or actuators wear down, physical instability develops faster than an upper model can observe and rewrite code.",
        "Task semantics and hardware-specific contact experience also come from distinct distributions. Software runs on standardized compute, while robots operate across varied morphologies, wearing joints, and noisy sensors. Routing every low-level slip back into fine-tuning a large upper model scales poorly, and pure joint action chunks discard compliance bounds, contact margins, and deadlock states right at the physical boundary.",
      ],
      fig1: {
        kicker: "FIGURE 1 · 2026 LATENCY SNAPSHOT",
        title: "Late-2026 Measured Latencies vs. 20 Hz Dexterous Contact (Log Scale)",
        caption:
          "Measured late-2026 benchmarks: local 319k executor (0.070 ms M3 CPU), 3-cam JPEG loopback floor (21.8–24.1 ms), compiled open-weight models on A100 (1,555 GB/s) vs. L4 (300 GB/s bandwidth wall), and 6 live production cloud APIs. This is a 2026 snapshot; inference and network latencies will continue improving.",
      },
      afterFig: [
        "Figure 1 shows late-2026 end-to-end latency measurements spanning our local executor, image encoding and loopback floors, compiled open-weight policies, and six live production cloud APIs. Alongside 4.31M steps of simulated 16-DoF LEAP Hand open-loop rollouts, the timescale gap is explicit: low-support fingertip regrips occupy only <strong>32.5%</strong> of execution time yet produce <strong>99.8%</strong> (1,193 / 1,195) of all drops. Roughly 70% of steps hit the 600 mA current clamp, making clamped torque nearly blind to impending drops (0.551 AUROC vs. 0.629 from unclamped servo effort).",
      ],
      callout:
        "We do not assume cloud APIs or VLA inference will stay at 2026 latencies. Hardware bandwidth, compilers, and networks will keep improving. Retaining an independent edge execution layer rests on two durable properties: <strong>Edge-First ≠ Edge-Only</strong> (absorbing tail jitter, sudden slip, and hardware drift locally), and decoupling physical execution from upstream clocks so task intelligence and physical dexterity can scale in parallel.",
    },
    sec2: {
      heading: "2. A Minimal Experiment: 319k Local Closed Loop Under Real Delays and Drift",
      beforeFig2: [
        "To test whether contact execution below System 1 can be learned independently without modifying upstream policies, we built a minimal testbed on simulated 16-DoF LEAP Hand cube reorientation (20 Hz) in MuJoCo Playground.",
        "A frozen state-based PPO policy sits on top and emits only joint-target action chunks. Beneath it sits <code>Sys0.5</code>, a <strong>319k-parameter</strong> 16-frame dilated causal Conv1D. At deployment it receives no images, no target orientation (<code>goal_quat</code>), and no upstream hidden features—only 0.8 s of joint proprioception, unclamped servo effort, and the next 12 steps of the active chunk. It is trained with asymmetric PPO solely on task outcomes (no imitation loss) on a single cube.",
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
        "We replayed 16 measured and calibrated latency traces—compiled edge policies, Wi-Fi tail blackouts, and live production cloud APIs—directly in simulation. In Figure 2 (Tab A), the 319k loop outperforms both open-loop playback and slot-locked residual correction on 15/16 traces, including +16.7 pp on the live 845 ms PokeBot Dual API. Past 1000 ms on cloud VLMs, sparse upstream updates limit goal completion to single digits, yet object survival stays at 79.9%–87.5%, well above open-loop baselines.",
        "Figure 2 (Tab B) evaluates zero-shot physical shifts. Transferred to four unseen objects (tall prism, flat slab, heavy eccentric cube, held-out octagonal prism) under nominal motors, the cube-trained 120M checkpoint beats all rollout-free baselines, while nominal-model rollouts (TTAC-style) lead when the physics model is exact.",
        "Under unmodeled hardware drift (-35% index/thumb torque, 2× damping, encoder bias), the ordering inverts: nominal-model rollouts collapse while zero-shot <code>Sys0.5</code> leads across 250–1000 ms with 98.9% survival.",
        "We also tested a multi-object generalist variant: it raised unseen-object survival to 95%–98%, but dropped sharply in task success, collapsing into conservative hold-still behavior under more ambiguous commands.",
      ],
      fig3: {
        kicker: "FIGURE 3 · EXTERNAL CONTROLLERS",
        title: "Paired Comparison: Spline Smoothing, Admittance, Offline BC & Online MPC",
        caption:
          "34,410 paired episodes (90 eps/scene for fast controllers; 30 shared seeds/scene for online MPC). Splines and compliant admittance cut roughness 64%–75% yet trail by 13.5–17.8 pp at 500–1000 ms; online MPC takes 60.7 ms (M3) / 97.8 ms (L4), exceeding the 50 ms step budget.",
      },
      afterFig3: [
        "Figure 3 compares <code>Sys0.5</code> against external controllers across 34,410 paired episodes: <code>VLA-RAIL</code> splines (20 Hz / 100 Hz), compliant admittance, offline residual BC, and online Impedance-MPC. Splines and admittance cut action roughness by 64%–75% and match closely at 250 ms, but trail by 13.5–17.8 pp at 500–1000 ms and under <code>stride-12</code> pacing.",
        "<strong>A smoother can only interpolate given targets; it cannot synthesize a multi-step regrip recovery during slip.</strong> Online MPC runs at 60.7 ms (M3 CPU) and 97.8 ms (L4 GPU), exceeding the 50 ms real-time tick budget while still lacking horizon across long gaps.",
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
      heading: "3. Decoupling Cadence From Capability: Fewer Upstream Calls, Stronger Scaling",
      beforeFig: [
        "If an edge loop only mitigated slow networks, it would remain a temporary workaround. Figure 4 shows two symmetric results linking execution decoupling to call cadence and upstream capability.",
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
        "The left panel tests query frequency. At 250 ms, switching every method symmetrically from on-arrival to one request every 12 ticks (<code>stride-12</code>) reduces upstream requests by 45.4%. Both Overwrite and A2C2-style drop to 48.7% across the wider gaps, whereas <code>Sys0.5</code> rises from 61.7% to 66.3% (+17.6 pp over both). At 0–100 ms, request frequency drops 70.5%–91.6% while success climbs 13.3–20.0 pp: frequent overwrites repeatedly reset the chunk cursor to stale states and disrupt continuous local adjustments.",
        "The right panel tests upstream capability scaling. Keeping the exact same 319k weights frozen across four progressively stronger upstream policies (6.3% → 82.6% zero-delay skill) scales 1000 ms H=24 success monotonically (2.6% → 20.7% → 25.2% → 36.3%). With the weakest upstream checkpoint (6.3%), <code>Sys0.5</code> holds the cube safely yet stays at 2.6%, confirming it amplifies actual upstream skill rather than inventing task progress independently.",
      ],
    },
    sec4: {
      heading: "4. Four Structural Limits of Pure Joint Action Chunks",
      beforeFig: [
        "In 2026 robotics, pure joint action chunks are the lowest-friction black-box contract available across VLAs, diffusion policies, and cloud WAMs. All frozen-upstream experiments above rely on that interface.",
        "Probing the boundary of that contract, however, exposed four structural limitations that grow sharper as both upper and lower layers scale.",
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
          title: "1. Spatial intent is over-coupled to rigid time slots",
          paragraphs: [
            "In 500 ms chunk perturbation probes, randomly shuffling all 12 slots kept <code>Sys0.5</code> at 63.3%—slightly above the original ordering (61.1%)—while locking frame 0 fell to 34.1%. Across time shifts, <code>Sys0.5</code> degraded 5.8× more slowly than open-loop playback.",
            "Together with the 0–100 ms overwrite penalty, this indicates the local executor ignores rigid timestamps and extracts a coarse spatial direction envelope, resolving contact timing locally at 20 Hz.",
          ],
        },
        {
          title: "2. A single joint-angle vector discards physical alignment cues",
          paragraphs: [
            "In <em>Physical Alignment</em> terms, compressing upper-level judgment into 16 joint targets mixes task intent (where to rotate), compliance bounds (how much to yield to prevent drops), and physical assumptions (assumed object pose and mass) into one inseparable vector.",
            "Figure 5 (Tab B) illustrates the consequence: scaling down active-slot authority by transit staleness lifts 0 ms Cube success from 57.6% to 81.1% and cuts roughness 15%–55%, yet trails full authority on the held-out octagonal prism at 500–1000 ms (35.6% / 18.9% vs. 43.3% / 25.6%, 95% CIs crossing zero). <strong>Command staleness cannot distinguish whether physical contact has mismatched</strong>; the conservative multi-object generalist reflects the same ambiguity.",
          ],
        },
        {
          title: "3. Risk-triggered selective wakeup trails fixed-stride polling",
          paragraphs: [
            "Current chunk protocols are strictly one-way. Across 1,520 equal-budget selective-wakeup configurations, triggering upstream replanning via offline drop-risk predictors (<code>V_phys</code> 0.687 AUROC, <code>48D MSE</code> 0.620) trailed uniform fixed-stride polling by -2.5 to -4.3 pp (helping mainly right after 3 s blackouts, +3.9 pp).",
            "<strong>Local physical surprise does not equal the value of upstream replanning.</strong> A steady edge loop absorbs transient slips within 100 ms; waking upstream wastes query budget. Upstream agents need structured execution receipts instead: phase completion, local deadlock (stable hold without rotation progress), or control margin exhaustion.",
          ],
        },
        {
          title: "4. Raw joint targets bind general upper models to specific hand calibration",
          paragraphs: [
            "General foundation models scale across tasks and morphologies, whereas dexterous hands vary in kinematics and drift with wear. Requiring general upper models to output raw actuator angles for each hand couples the two layers that change on the most different timescales.",
          ],
        },
      ],
      spectrumHeading: "Trade-offs Across Candidate Interfaces",
      spectrumCols: ["Candidate Interface", "Payload", "Strengths", "Trade-offs & Open Questions"],
      spectrumRows: [
        ["Joint Action Chunk (2026 norm)", "Fixed-length joint sequence", "Zero-intrusion, universal across current VLAs/WAMs", "Couples timing & hand morphology; drops compliance cues"],
        ["Object-Centric Subgoals", "Object pose delta / contact targets", "Decouples hand calibration; clearer under shape shift", "Reliable object state is hard under heavy in-hand occlusion"],
        ["Force / Impedance Envelope", "Motion ref + stiffness / force bounds", "Separates progress from yield explicitly", "Harder upstream supervision & cross-hardware calibration"],
        ["Skill / Code Primitives", "Parameterized programs + stop rules", "Clean fit for Agentic reasoning; legible & verifiable", "Bound by library coverage; brittle on long-tail contact"],
        ["Minimal Bidirectional Protocol", "Compact spatial anchor + status receipt", "Sparse bandwidth, physical alignment, closed Agent loop", "Balancing expressiveness against cross-model portability"],
      ],
    },
    sec5: {
      heading: "5. Parallel Scaling Framework and Current Scope",
      beforeCard: [
        "Beyond a single 319k network, these findings point toward a layered scaling perspective. The diagram below is a <strong>conceptual framework</strong> guiding next steps rather than a proven Scaling Law.",
      ],
      frameworkBadge: "CONCEPTUAL FRAMEWORK · NOT A PROVEN SCALING LAW",
      taskTitle: "Task Scaling Axis",
      taskDesc: "VLAs, WAMs, and Agentic code-as-policy scale via multimodal pretraining, reasoning compute, simulation verification, and cross-scene semantics.",
      motorTitle: "Motor Scaling Axis",
      motorDesc: "Local sensorimotor executors scale in parallel via dense proprioceptive/tactile interaction, slip recovery, and hardware adaptation.",
      bridgeLabel: "Coordination · Minimal Bidirectional Layer",
      bridgeDesc: "Async pacing · State-dependent control authority · Structured execution receipts",
      afterCard: [
        "In data terms, this separation corresponds to a <strong>dual-track embodied data flywheel</strong>. In monolithic end-to-end systems, drops caused by slick surfaces or worn actuators typically require collecting failure rollouts to fine-tune a large VLA, which is costly and risks eroding generalization. When decoupled, the upper flywheel focuses on planning, semantics, and failure attribution while the lower flywheel ingests dense millisecond-level slips, torque clamping, and hardware drift—preserving physical skill across upper-model upgrades and preserving task semantics across hand changes.",
      ],
      limitsHeading: "Current Scope and Next Steps",
      limitsP:
        "All results here come from simulated 16-DoF LEAP Hand reorientation with a frozen state-based PPO surrogate; latencies were measured on desktop M3 CPU and cloud GPUs rather than embedded MCUs. Next steps focus on three concrete evaluations:",
      nextSteps: [
        "<strong>Minimal Motor Scaling:</strong> Broaden object geometry, dynamics, and upstream diversity at matched training steps while overcoming multi-object generalist conservatism.",
        "<strong>Cross-Architecture Visual VLA Reuse:</strong> Test whether frozen executors preserve co-scaling gains underneath visual VLAs and cloud WAMs beyond one PPO family.",
        "<strong>State-Dependent Authority, Receipts & Real Hardware:</strong> Separate progress from yield, emit structured deadlock receipts, and validate on a physical LEAP Hand under real friction, tactile noise, and communication jitter.",
      ],
    },
    takeaways: {
      heading: "Takeaways",
      items: [
        "<strong>System 2–System 1 fusion still leaves a high-rate contact execution gap:</strong> Under both direct action generation and <code>code-as-policy</code>, 99.8% of LEAP Hand drops occur within the 32.5% low-support regrip phase.",
        "<strong>Decoupling serves parallel scaling rather than assuming slow APIs:</strong> Even as inference and networks speed up, a local closed loop absorbs tail jitter and hardware drift while enabling an independent Motor Scaling axis.",
        "<strong>A 319k local loop decouples call cadence from upstream capability:</strong> Without vision or goal inputs, it leads on 15/16 measured latency traces, outperforms nominal models under hardware drift, lifts 250 ms success by +17.6 pp at 45.4% fewer requests, and co-scales monotonically while frozen.",
        "<strong>Pure joint action chunks are practical today but show four structural limits:</strong> Shuffled-chunk survival (63.3%), authority inversion on held-out octagonal prism, and equal-budget wakeup losses point toward lightweight bidirectional interfaces with execution receipts.",
        "<strong>Explicit experimental scope:</strong> Results so far remain simulation-only within one PPO family, with progress limited past 1000 ms; cross-VLA reuse and physical hardware validation come next.",
      ],
    },
    appendix: {
      heading: "Appendix · Verified Tables & Measurement Scopes",
      intro: "Collapsed by default to keep the text concise. Expand any section to audit exact metrics, CIs, and checkpoint scopes.",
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
  title  = {Sys0.5: The Physical Execution Gap Below System 1 and the Limits of Action Chunks},
  author = {Yang, Junqi},
  year   = {2026},
  month  = {December},
  url    = {https://lyrineyang.github.io/blog/sys05-execution-gap/}
}`;
