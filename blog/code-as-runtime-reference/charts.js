/**
 * Interactive inline SVG concept diagrams + .nt-tip tooltip engine for
 * /blog/code-as-runtime-reference/. Matches the warm alabaster / ink /
 * terracotta / sage palette of /blog/sys05-execution-gap/.
 */

const C = {
  ink: "#141413",
  body: "#34322e",
  muted: "#6b6760",
  faint: "#958f86",
  grid: "rgba(20, 20, 19, 0.08)",
  axis: "rgba(20, 20, 19, 0.25)",
  paper: "#faf9f5",
  card: "#f5f3ec",
  accent: "#b85a3a",
  accentBright: "#d97757",
  accentSoft: "rgba(217, 119, 87, 0.14)",
  sage: "#586954",
  sageSoft: "rgba(88, 105, 84, 0.14)",
  slate: "#5c6e78",
  slateSoft: "rgba(92, 110, 120, 0.14)",
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ============================================================================
 * 1. Unified .nt-tip Tooltip Engine (Hover + Click-to-Pin + Viewport Clamping)
 * ============================================================================ */
export function createTooltipController() {
  const tipEl = document.getElementById("nt-tip");
  let pinned = false;
  let pinnedTarget = null;
  const registry = new Map();
  let nextId = 1;

  function renderHtml(payload, isPinned) {
    const pinBadge = isPinned
      ? `<span class="nt-tip-pin">${payload.pinLabel || "PINNED"}</span>`
      : "";
    const rows = (payload.rows || [])
      .map(
        (r) =>
          `<div class="nt-tip-row"><span class="nt-tip-k">${esc(r.k)}</span><span class="nt-tip-v${
            r.accent ? " nt-tip-v--accent" : ""
          }">${esc(r.v)}</span></div>`
      )
      .join("");
    const note = payload.note ? `<div class="nt-tip-note">${esc(payload.note)}</div>` : "";
    return `
      <div class="nt-tip-head">
        <span class="nt-tip-title">${esc(payload.title || "")}</span>
        ${pinBadge}
      </div>
      <div class="nt-tip-rows">${rows}</div>
      ${note}
    `;
  }

  function positionTip(clientX, clientY) {
    if (!tipEl) return;
    const pad = 14;
    const rect = tipEl.getBoundingClientRect();
    let x = clientX + 16;
    let y = clientY - rect.height - 14;
    if (x + rect.width > window.innerWidth - pad) x = clientX - rect.width - 16;
    if (x < pad) x = pad;
    if (y < pad) y = clientY + 18;
    if (y + rect.height > window.innerHeight - pad) {
      y = Math.max(pad, window.innerHeight - rect.height - pad);
    }
    tipEl.style.left = `${Math.round(x)}px`;
    tipEl.style.top = `${Math.round(y)}px`;
  }

  function show(payload, clientX, clientY, isPinned = false) {
    if (!tipEl || !payload) return;
    tipEl.innerHTML = renderHtml(payload, isPinned);
    tipEl.classList.add("is-visible");
    tipEl.classList.toggle("is-pinned", isPinned);
    tipEl.setAttribute("aria-hidden", "false");
    positionTip(clientX, clientY);
  }

  function hide(force = false) {
    if (!tipEl) return;
    if (pinned && !force) return;
    pinned = false;
    pinnedTarget = null;
    tipEl.classList.remove("is-visible", "is-pinned");
    tipEl.setAttribute("aria-hidden", "true");
  }

  function register(payload) {
    const id = `tip-${nextId++}`;
    registry.set(id, payload);
    return id;
  }

  function reset() {
    registry.clear();
    nextId = 1;
    hide(true);
  }

  function bindContainer(rootEl) {
    if (!rootEl || rootEl.dataset.tipBound === "1") return;
    rootEl.dataset.tipBound = "1";

    rootEl.addEventListener("pointermove", (e) => {
      if (pinned) return;
      const hit = e.target.closest("[data-tip]");
      if (!hit) {
        hide(false);
        return;
      }
      const payload = registry.get(hit.getAttribute("data-tip"));
      if (payload) show(payload, e.clientX, e.clientY, false);
    });

    rootEl.addEventListener("pointerleave", () => {
      if (!pinned) hide(false);
    });

    rootEl.addEventListener("click", (e) => {
      const hit = e.target.closest("[data-tip]");
      if (!hit) return;
      e.stopPropagation();
      const id = hit.getAttribute("data-tip");
      const payload = registry.get(id);
      if (!payload) return;
      if (pinned && pinnedTarget === id) {
        hide(true);
        return;
      }
      pinned = true;
      pinnedTarget = id;
      const rect = hit.getBoundingClientRect();
      show(payload, e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, true);
    });
  }

  document.addEventListener("click", (e) => {
    if (!pinned) return;
    if (tipEl && tipEl.contains(e.target)) return;
    if (e.target.closest("[data-tip]")) return;
    hide(true);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pinned) hide(true);
  });

  return { register, reset, bindContainer, hide };
}

/* ============================================================================
 * 2. Interactive Hero: Delegating Decisions to Future Physical Evidence
 * ============================================================================ */
export function renderHeroDeferredDecision({ scenario, mode, lang }) {
  const isZh = lang === "zh";
  const W = 860;
  const H = 316;
  const x0 = 166;
  const x1 = 836;
  const plotW = x1 - x0;
  const sx = (p) => x0 + p * plotW; // p in [0, 1]

  // Scenario definitions (phase windows along normalized execution progress 0..1)
  const SCENARIOS = {
    pickup: {
      evStart: 0.14,
      evEnd: 0.38,
      evLabel: isZh ? "接近与抓持窗口（轻拿证据）" : "Approach & grasp evidence",
      staticStart: 0.12,
      staticEnd: 0.36,
      cloudArr: 0.44,
      runtimeAction: isZh ? "接近时降速 → 抬升确认后立刻沉默" : "Slow on approach → silent once lifted",
      outcome: {
        static: isZh
          ? "固定时间窗在无滞后下勉强对准，但一旦抓取节奏微漂就会漏保或拖慢全程。"
          : "Fixed window barely aligns nominally, then misses once grasp timing drifts.",
        cloud: isZh
          ? "等看到接近帧再问云端（~1.39s / 28 步往返），回复抵达时已经抓完或碰歪出发架。"
          : "Polling the cloud mid-approach (~1.39 s / 28 ticks RTT) arrives after contact already happened.",
        runtime: isZh
          ? "出发前只编一次函数：接近期按公开观测降速，夹爪闭合抬升后自动撤除，其余阶段完全沉默。"
          : "Compiled once before motion: slows on live approach signals, disengages once lifted, silent elsewhere.",
      },
      statusBadge: {
        static: isZh ? "节奏敏感 · 易错位" : "Fragile to timing drift",
        cloud: isZh ? "28 步往返 · 错过窗口" : "28-tick RTT · missed window",
        runtime: isZh ? "0 次中途轮询 · 抬升即退" : "0 mid-run calls · silent after lift",
      },
    },
    place: {
      evStart: 0.62,
      evEnd: 0.88,
      evLabel: isZh ? "下降与逼近托盘窗口（轻放证据）" : "Descent & tray-approach evidence",
      staticStart: 0.56,
      staticEnd: 0.80,
      cloudArr: 0.94,
      runtimeAction: isZh ? "前段完全沉默 → 下降逼近时降速" : "Silent early → slow on descent evidence",
      outcome: {
        static: isZh
          ? "出发前无法预知哪一帧开始下降，静态时间窗常提前或延后错开易碎接触段。"
          : "Descent frame is unknown at t=0; static windows routinely miss the fragile placement phase.",
        cloud: isZh
          ? "观察到开始下降再跨网请求云端，等指令返回时瓶底已以原速撞击易碎托盘。"
          : "Querying cloud once descent begins returns only after the bottle hits the fragile tray at full speed.",
        runtime: isZh
          ? "抓起与搬运阶段保持沉默不干扰冻结策略，监测到末端转为下降逼近桌面时即时柔和减速。"
          : "Stays silent during grasp and carry, then gently modulates speed the tick live descent is detected.",
      },
      statusBadge: {
        static: isZh ? "起始帧漂移 · 错位" : "Phase shift mismatch",
        cloud: isZh ? "指令过期 · 已触碰托盘" : "Stale reply · already contacted",
        runtime: isZh ? "仅在下降段介入 · 其余沉默" : "Intervenes only on descent",
      },
    },
    lag: {
      evStart: 0.42,
      evEnd: 0.72,
      evLabel: isZh ? "真实抬升/下降漂移 (+21~27 步)" : "Shifted phase window (+21–27 ticks)",
      staticStart: 0.18,
      staticEnd: 0.42,
      cloudArr: 0.78,
      runtimeAction: isZh ? "依据公开位移比补偿 · 接触前自动收手" : "Compensates free-space lag · stops before contact",
      outcome: {
        static: isZh
          ? "未知执行器滞后把真实阶段推迟二十余步，标定好的固定时间窗与真实接触彻底错位。"
          : "Unknown actuator lag delays true phases by 20+ ticks, completely desynchronizing fixed schedules.",
        cloud: isZh
          ? "滞后叠加云端 1.39s 往返延迟，远程反馈持续滞后于当前真实物理状态。"
          : "Actuator lag compounds with 1.39 s cloud RTT, leaving remote commands perpetually behind reality.",
        runtime: isZh
          ? "不依赖绝对步号，只看公开位移/期望动作比与末端进度，自动跟随漂移后的真实物理阶段。"
          : "Tracks public displacement ratio and live phase signals instead of step counts, tracking shifted physics.",
      },
      statusBadge: {
        static: isZh ? "时间窗彻底错位" : "Timetable desynchronized",
        cloud: isZh ? "延迟叠加 · 全线过期" : "Compounded lag · stale",
        runtime: isZh ? "事件驱动 · 抗阶段漂移" : "Event-driven · tracks lag",
      },
    },
    contact: {
      evStart: 0.56,
      evEnd: 0.76,
      evLabel: isZh ? "旋转尖峰 / 接触振荡征兆" : "Rotation spike / contact oscillation",
      staticStart: 0.25,
      staticEnd: 0.85,
      cloudArr: 0.88,
      runtimeAction: isZh ? "监测旋转突增 → 毫秒级证伪撤回 (1.0×)" : "Detects spin spike → instant rollback (1.0×)",
      outcome: {
        static: isZh
          ? "固定增益放大无视细长物体接触风险，进入接触段后把瓶子直接碰倒。"
          : "Unconditional gain amplification ignores contact geometry and knocks slender objects over.",
        cloud: isZh
          ? "接触失稳发生在几十毫秒内，云端模型还来不及看到报错帧，物体已经倾倒。"
          : "Contact instability unfolds in tens of milliseconds — before a cloud query even finishes.",
        runtime: isZh
          ? "运行期监测到旋转角速度突增或振荡折返时，立即证伪撤回增益并交还原策略保安全。"
          : "Immediately falsifies and rolls back intervention upon rotation spike or oscillation, preserving safety.",
      },
      statusBadge: {
        static: isZh ? "接触期反伤 · 倾倒" : "Contact damage · tip-over",
        cloud: isZh ? "来不及撤回" : "Too slow to abort",
        runtime: isZh ? "20 Hz 在线证伪回滚" : "20 Hz falsifiable rollback",
      },
    },
  };

  const sc = SCENARIOS[scenario] || SCENARIOS.place;

  // Phase header segments along top
  const phases = [
    { a: 0.0, b: 0.14, label: isZh ? "t₀ 相同初帧" : "t₀ Same RGB" },
    { a: 0.14, b: 0.38, label: isZh ? "伸手 / 抓持" : "Approach / Grasp" },
    { a: 0.38, b: 0.62, label: isZh ? "抬升 / 搬运" : "Lift / Carry" },
    { a: 0.62, b: 0.88, label: isZh ? "下降 / 接触" : "Descend / Contact" },
    { a: 0.88, b: 1.0, label: isZh ? "结算" : "Finish" },
  ];

  let phaseGrid = "";
  phases.forEach((ph) => {
    const xa = sx(ph.a);
    const xb = sx(ph.b);
    phaseGrid += `<line x1="${xa.toFixed(1)}" y1="40" x2="${xa.toFixed(1)}" y2="262" stroke="${C.grid}" stroke-width="1" />`;
    phaseGrid += `<text x="${((xa + xb) / 2).toFixed(1)}" y="28" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(ph.label)}</text>`;
  });

  // Shaded deferred evidence window
  const evX0 = sx(sc.evStart);
  const evX1 = sx(sc.evEnd);
  const evBand = `
    <rect x="${evX0.toFixed(1)}" y="40" width="${(evX1 - evX0).toFixed(1)}" height="222" fill="${C.accentSoft}" />
    <line x1="${evX0.toFixed(1)}" y1="40" x2="${evX0.toFixed(1)}" y2="262" stroke="${C.accent}" stroke-opacity="0.45" stroke-dasharray="3 3" />
    <line x1="${evX1.toFixed(1)}" y1="40" x2="${evX1.toFixed(1)}" y2="262" stroke="${C.accent}" stroke-opacity="0.45" stroke-dasharray="3 3" />
    <text x="${((evX0 + evX1) / 2).toFixed(1)}" y="54" text-anchor="middle" class="svg-mono" font-size="9.2" font-weight="600" fill="${C.accent}">${esc(sc.evLabel)}</text>
  `;

  // Track 1 (y=74..112): Upper General Model U
  let upperSvg = "";
  const uBoxX = sx(0.01);
  const uBoxW = sx(0.13) - uBoxX;
  upperSvg += `
    <rect x="${uBoxX.toFixed(1)}" y="74" width="${uBoxW.toFixed(1)}" height="32" rx="5" fill="#ffffff" stroke="${C.ink}" stroke-width="1.4" />
    <text x="${(uBoxX + uBoxW / 2).toFixed(1)}" y="94" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.ink}">${esc(isZh ? "读工单" : "Read log")}</text>
  `;

  if (mode === "runtime") {
    const cx = sx(0.14);
    upperSvg += `
      <path d="M ${(uBoxX + uBoxW).toFixed(1)} 90 L ${cx.toFixed(1)} 90 L ${cx.toFixed(1)} 148" fill="none" stroke="${C.accent}" stroke-width="1.6" />
      <polygon points="${cx.toFixed(1)},152 ${(cx - 4).toFixed(1)},145 ${(cx + 4).toFixed(1)},145" fill="${C.accent}" />
      <text x="${(cx + 8).toFixed(1)}" y="85" class="svg-mono" font-size="9.2" font-weight="600" fill="${C.accent}">${esc(isZh ? "一次性下发 Runtime Reference 函数（之后无需轮询）" : "Ship Runtime Reference once (zero mid-run polling)")}</text>
    `;
  } else if (mode === "cloud") {
    const reqX = evX0;
    const arrX = sx(sc.cloudArr);
    upperSvg += `
      <line x1="${reqX.toFixed(1)}" y1="210" x2="${reqX.toFixed(1)}" y2="92" stroke="${C.muted}" stroke-width="1.3" stroke-dasharray="3 2" />
      <rect x="${reqX.toFixed(1)}" y="74" width="${Math.max(40, arrX - reqX).toFixed(1)}" height="32" rx="5" fill="rgba(184,90,58,0.16)" stroke="${C.accent}" stroke-dasharray="4 2" stroke-width="1.3" />
      <text x="${((reqX + arrX) / 2).toFixed(1)}" y="94" text-anchor="middle" class="svg-mono" font-size="9.2" font-weight="600" fill="${C.accent}">${esc(isZh ? "~1.39s 云端往返 (28 步)" : "~1.39s RTT (28 ticks)")}</text>
      <line x1="${arrX.toFixed(1)}" y1="106" x2="${arrX.toFixed(1)}" y2="206" stroke="${C.accent}" stroke-width="1.5" />
      <circle cx="${arrX.toFixed(1)}" cy="212" r="4.5" fill="${C.accent}" />
      <text x="${Math.min(x1 - 4, arrX - 6).toFixed(1)}" y="198" text-anchor="end" class="svg-mono" font-size="9" font-weight="600" fill="${C.accent}">${esc(isZh ? "回复过期" : "stale reply")}</text>
    `;
  } else {
    upperSvg += `
      <path d="M ${(uBoxX + uBoxW).toFixed(1)} 90 L ${sx(sc.staticStart).toFixed(1)} 90 L ${sx(sc.staticStart).toFixed(1)} 148" fill="none" stroke="${C.muted}" stroke-width="1.3" stroke-dasharray="3 2" />
      <text x="${(uBoxX + uBoxW + 8).toFixed(1)}" y="84" class="svg-mono" font-size="9.2" fill="${C.muted}">${esc(isZh ? "提前写死固定时间窗 / 标量参数" : "Pre-commit static window / scalar")}</text>
    `;
  }

  // Track 2 (y=152..186): Local Interface / Runtime Reference C
  let midSvg = "";
  if (mode === "runtime") {
    const preW = evX0 - x0;
    const postX = evX1;
    const postW = x1 - postX;
    midSvg += `
      <rect x="${x0}" y="152" width="${plotW}" height="34" rx="6" fill="#ffffff" stroke="${C.sage}" stroke-width="1.2" stroke-opacity="0.55" />
      ${preW > 38 ? `<text x="${(x0 + preW / 2).toFixed(1)}" y="173" text-anchor="middle" class="svg-mono" font-size="9.2" fill="${C.sage}">${esc(isZh ? "沉默 (让 E 自主运行)" : "silent (let E run)")}</text>` : ""}
      <rect x="${evX0.toFixed(1)}" y="152" width="${(evX1 - evX0).toFixed(1)}" height="34" rx="5" fill="${scenario === "contact" ? "rgba(88,105,84,0.22)" : "rgba(217,119,87,0.22)"}" stroke="${scenario === "contact" ? C.sage : C.accent}" stroke-width="1.6" />
      <text x="${((evX0 + evX1) / 2).toFixed(1)}" y="173" text-anchor="middle" class="svg-mono" font-size="9.2" font-weight="600" fill="${scenario === "contact" ? C.sage : C.accent}">${esc(scenario === "contact" ? (isZh ? "证伪撤回 (1.0×)" : "rollback (1.0×)") : (isZh ? "20 Hz 条件介入" : "20 Hz intervene"))}</text>
      ${postW > 60 ? `<text x="${(postX + postW / 2).toFixed(1)}" y="173" text-anchor="middle" class="svg-mono" font-size="9.2" fill="${C.sage}">${esc(isZh ? "自动退出 · 沉默" : "exit · silent")}</text>` : ""}
      <line x1="${((evX0 + evX1) / 2).toFixed(1)}" y1="186" x2="${((evX0 + evX1) / 2).toFixed(1)}" y2="210" stroke="${scenario === "contact" ? C.sage : C.accent}" stroke-width="1.6" />
    `;
  } else if (mode === "static") {
    const stX0 = sx(sc.staticStart);
    const stX1 = sx(sc.staticEnd);
    midSvg += `
      <rect x="${stX0.toFixed(1)}" y="152" width="${(stX1 - stX0).toFixed(1)}" height="34" rx="5" fill="rgba(20,20,19,0.08)" stroke="${C.ink}" stroke-dasharray="4 3" stroke-width="1.3" />
      <text x="${((stX0 + stX1) / 2).toFixed(1)}" y="173" text-anchor="middle" class="svg-mono" font-size="9.2" fill="${C.ink}">${esc(isZh ? "硬编码开环干预" : "Blind static intervention")}</text>
    `;
  } else {
    midSvg += `
      <rect x="${x0}" y="152" width="${plotW}" height="34" rx="6" fill="rgba(20,20,19,0.03)" stroke="${C.grid}" />
      <text x="${((x0 + x1) / 2).toFixed(1)}" y="173" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.faint}">${esc(isZh ? "无本地判断程序：每次变化都须等远端返回" : "No local runtime logic: waits on remote replies")}</text>
    `;
  }

  // Track 3 (y=212..248): Frozen Action Generation Layer E (20 Hz continuous wave)
  const wavePts = [];
  for (let i = 0; i <= 56; i++) {
    const p = i / 56;
    const x = sx(p);
    const inEv = p >= sc.evStart && p <= sc.evEnd;
    const amp = inEv && scenario === "contact" && mode !== "runtime" ? 11 : inEv ? 6.5 : 3.5;
    const y = 230 + Math.sin(i * 1.1) * amp;
    wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const svg = `
    <svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Delegating Decisions Timeline">
      ${phaseGrid}
      ${evBand}

      <!-- Left Rail Labels -->
      <text x="14" y="88" font-size="12" font-weight="600" fill="${C.ink}">${esc(isZh ? "上层大脑 U" : "Upper Brain U")}</text>
      <text x="14" y="103" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(isZh ? "意图 / 工位规则" : "Intent & rules")}</text>

      <text x="14" y="166" font-size="12" font-weight="600" fill="${mode === "runtime" ? C.accent : C.body}">${esc(isZh ? "端侧接口 C" : "Edge Interface C")}</text>
      <text x="14" y="181" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(isZh ? "Runtime Reference" : "Runtime Reference")}</text>

      <text x="14" y="227" font-size="12" font-weight="600" fill="${C.ink}">${esc(isZh ? "冻结动作层 E" : "Frozen Policy E")}</text>
      <text x="14" y="242" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(isZh ? "20 Hz 连续先验" : "20 Hz motor prior")}</text>

      <line x1="14" y1="128" x2="${x1}" y2="128" stroke="${C.grid}" />
      <line x1="14" y1="198" x2="${x1}" y2="198" stroke="${C.grid}" />

      ${upperSvg}
      ${midSvg}

      <!-- Track 3 -->
      <rect x="${x0}" y="212" width="${plotW}" height="36" rx="6" fill="#ffffff" stroke="${C.ink}" stroke-opacity="0.32" stroke-width="1.2" />
      <polyline points="${wavePts.join(" ")}" fill="none" stroke="${mode === "runtime" ? C.sage : C.ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Bottom Legend -->
      <g transform="translate(14, 290)">
        <rect x="0" y="-9" width="13" height="10" rx="2" fill="${C.accentSoft}" stroke="${C.accent}" stroke-opacity="0.45" />
        <text x="19" y="0" font-size="10.2" fill="${C.body}">${esc(isZh ? "后置物理证据出现窗口" : "Deferred physical evidence window")}</text>

        <rect x="210" y="-9" width="13" height="10" rx="2" fill="#ffffff" stroke="${C.sage}" />
        <text x="229" y="0" font-size="10.2" fill="${C.body}">${esc(isZh ? "默认沉默（不扰动原策略）" : "Silent by default")}</text>

        <rect x="415" y="-9" width="13" height="10" rx="2" fill="rgba(217,119,87,0.22)" stroke="${C.accent}" />
        <text x="434" y="0" font-size="10.2" fill="${C.body}">${esc(isZh ? "按公开证据条件介入 / 证伪撤回" : "Conditional intervention / rollback")}</text>
      </g>
    </svg>
  `;

  const readout = `<span>${esc(sc.outcome[mode])}</span><span class="hero-readout-badge">${esc(sc.statusBadge[mode])}</span>`;
  return { svg, readout };
}

/* ============================================================================
 * 3. Figure 1: Bottom-Up Capability Gaps (Tab A) & What Should Persist (Tab B)
 * ============================================================================ */
export function renderFig1BottomUp(tips, { tab, lang }) {
  const isZh = lang === "zh";
  const W = 840;
  const H = 372;

  if (tab === "persist") {
    const items = [
      {
        name: isZh ? "原始动作轨迹" : "Raw Trajectory",
        cols: ["×", "×", "×", "×"],
        note: isZh
          ? "物体位置、桌面高度或执行器动力学一变，照抄历史关节轨迹立刻失配。"
          : "Replaying recorded trajectories fails as soon as object pose, height, or dynamics shift.",
      },
      {
        name: isZh ? "固定标量参数" : "Fixed Scalar Params",
        cols: ["△", "×", "△", "×"],
        note: isZh
          ? "速度系数或增益幅度会随滞后与细长物体几何漂移，易在接触期产生反伤。"
          : "Fixed speed/gain scalars drift across lag and slender geometries, risking contact damage.",
      },
      {
        name: isZh ? "自然语言提示" : "Natural Language Prompt",
        cols: ["△", "△", "✓", "△"],
        note: isZh
          ? "紧凑动作策略未必听懂物理修饰词；在未见任务上还会干扰目标寻址。"
          : "Compact policies often ignore physical manner words or lose target addressing on unseen tasks.",
      },
      {
        name: isZh ? "单次判断结论" : "Single-Shot Conclusion",
        cols: ["×", "×", "✓", "×"],
        note: isZh
          ? "昨天轻拿、今天轻放，缓存上一次的静态结论在条件翻转后大面积误伤。"
          : "Caching yesterday's static answer collapses when intent or physical context flips.",
      },
      {
        name: isZh ? "运行时参考代码 + 配对反例" : "Runtime Code + Paired Tests",
        cols: ["✓", "✓", "✓", "✓"],
        ours: true,
        note: isZh
          ? "在新物理状态下重新读取公开信号再做决定；可被大模型阅读审计、局部手术并跨代退让退役。"
          : "Re-evaluates live public signals under new conditions; auditable, locally editable, and cross-generation safe.",
      },
    ];

    const colHeaders = isZh
      ? ["保存的对象", "新位置 / 滞后", "意图翻转", "可审计修订", "跨代复用"]
      : ["Persisted Artifact", "New Pose / Lag", "Intent Flip", "Auditable", "Cross-Gen"];
    const colXs = [22, 336, 466, 596, 726];

    let rowsSvg = `
      <rect x="14" y="24" width="${W - 28}" height="34" rx="5" fill="${C.card}" stroke="${C.grid}" />
      ${colHeaders
        .map(
          (h, i) =>
            `<text x="${i === 0 ? colXs[i] + 10 : colXs[i]}" y="45" text-anchor="${
              i === 0 ? "start" : "middle"
            }" class="svg-mono" font-size="10.2" font-weight="600" fill="${C.muted}">${esc(h)}</text>`
        )
        .join("")}
    `;

    items.forEach((it, idx) => {
      const y = 76 + idx * 54;
      const tipId = tips.register({
        title: it.name,
        pinLabel: isZh ? "已锁定" : "PINNED",
        rows: colHeaders.slice(1).map((h, ci) => ({
          k: h,
          v: it.cols[ci] === "✓" ? (isZh ? "支持" : "Yes") : it.cols[ci] === "△" ? (isZh ? "有限" : "Partial") : isZh ? "失效" : "Breaks",
          accent: Boolean(it.ours),
        })),
        note: it.note,
      });

      rowsSvg += `
        <g class="svg-hit" data-tip="${tipId}">
          <rect x="14" y="${y}" width="${W - 28}" height="44" rx="6" fill="${
        it.ours ? "rgba(184,90,58,0.085)" : "#ffffff"
      }" stroke="${it.ours ? C.accent : C.grid}" stroke-width="${it.ours ? 1.5 : 1}" />
          <text x="32" y="${y + 26}" font-size="12" font-weight="${it.ours ? 700 : 500}" fill="${
        it.ours ? C.accent : C.ink
      }">${esc(it.name)}</text>
          ${it.cols
            .map((sym, ci) => {
              const cx = colXs[ci + 1];
              const fill = sym === "✓" ? C.sage : sym === "△" ? C.slate : C.accent;
              const bg = sym === "✓" ? C.sageSoft : sym === "△" ? C.slateSoft : C.accentSoft;
              return `
                <circle cx="${cx}" cy="${y + 22}" r="12" fill="${bg}" />
                <text x="${cx}" y="${y + 26}" text-anchor="middle" class="svg-mono" font-size="12" font-weight="700" fill="${fill}">${sym}</text>
              `;
            })
            .join("")}
        </g>
      `;
    });

    return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="What Should Persist Matrix">
      ${rowsSvg}
    </svg>`;
  }

  // Tab A: Bottom-Up Three Capability Gaps Schematic
  const cards = [
    {
      x: 20,
      accent: C.slate,
      bg: C.slateSoft,
      tag: "GAP 01",
      title: isZh ? "可调用性缺口" : "Addressing Gap",
      symptomLines: isZh
        ? ["换说法或拆句就失败，", "规范表达或多次采样能做"]
        : ["Fails on paraphrase/subtasks;", "works with canonical prompts"],
      codeLines: isZh
        ? ["意图规范化编译 ·", "架构感知多分支采样"]
        : ["Canonical intent compilation", "Flow multi-branch sampling"],
      stopRule: isZh ? "规范模板已稳定时停止加复杂度" : "Stop once templates stabilize",
      note: isZh
        ? "三尺度诊断：扩尺（0.45B → 3B/7B）改善了表层改写，但拆分子句仍易击穿紧凑策略条件流形；多分支潜能仅存在于流匹配头而非确定性回归头。"
        : "3-scale audit: scaling (0.45B → 3B/7B) improves lexical paraphrasing, yet subtask splitting still collapses compact policies; multi-branch headroom exists on flow heads, not deterministic L1 heads.",
    },
    {
      x: 294,
      accent: C.accent,
      bg: C.accentSoft,
      tag: "GAP 02 · CORE FOCUS",
      title: isZh ? "缺失计算缺口" : "Computation Gap",
      symptomLines: isZh
        ? ["会做局部动作，", "缺阶段记忆与接触判断"]
        : ["Local motor skill exists;", "lacks memory & contact checks"],
      codeLines: isZh
        ? ["运行时状态机 · 20 Hz", "接触回滚与主动试探"]
        : ["Stateful memory · 20 Hz", "contact rollback & probing"],
      stopRule: isZh ? "新证据不改决策时停止增加" : "Stop when evidence won't flip action",
      note: isZh
        ? "Code as Runtime Reference 的主场：上层把缺失的条件逻辑、阶段切换、接触证伪与最小上报编成轻量本地程序，填补大模型慢周期与冻结策略无状态之间的空白。"
        : "Primary domain of Code as Runtime Reference: compiles missing phase logic, contact falsification, and active probing into sub-ms local code.",
    },
    {
      x: 568,
      accent: C.sage,
      bg: C.sageSoft,
      tag: "GAP 03",
      title: isZh ? "动作支撑缺口" : "Support Gap",
      symptomLines: isZh
        ? ["给对目标与反馈仍落出", "底层连续动作分布"]
        : ["Required motion lies outside", "the base policy's support"],
      codeLines: isZh
        ? ["诚实标定能力硬边界 ·", "早停止损并上报重规划"]
        : ["Calibrate hard boundaries;", "halt early & escalate"],
      stopRule: isZh ? "触及流形上限时交回重规划" : "Hand off to replanner / upgrade",
      note: isZh
        ? "例如大幅空间偏移或强跨轴耦合：接口的价值不是盲目硬推造假，而是尽快证伪、大幅压低重复撞墙次数并带着因果证据请求上层重规划。"
        : "For severe pose shifts or out-of-support motions, an honest interface halts early and cuts repeated collisions instead of forcing unsafe actions.",
    },
  ];

  // Top flow banner: Barrel Effect
  let svg = `
    <rect x="20" y="18" width="800" height="58" rx="7" fill="${C.card}" stroke="${C.grid}" />
    <text x="38" y="40" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(
      isZh ? "BOTTOM-UP FLIP · 木桶效应" : "BOTTOM-UP FLIP · THE BARREL EFFECT"
    )}</text>
    <text x="38" y="60" font-size="11.5" fill="${C.ink}">${esc(
      isZh
        ? "指导的价值不取决于上层说了多少，而取决于冻结动作层 E 能把多少转化为真实物理行为 → 按缺口补齐缺失计算"
        : "Guidance value depends on what frozen layer E can execute, not just upper-model IQ → program the missing computation"
    )}</text>
  `;

  cards.forEach((card) => {
    const tipId = tips.register({
      title: card.title,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: isZh ? "典型表现" : "Symptom", v: card.symptomLines.join(" ") },
        { k: isZh ? "代码职责" : "Code Role", v: card.codeLines.join(" · "), accent: card.accent === C.accent },
        { k: isZh ? "克制边界" : "Stop Rule", v: card.stopRule },
      ],
      note: card.note,
    });

    svg += `
      <g class="svg-hit" data-tip="${tipId}">
        <line x1="${card.x + 126}" y1="76" x2="${card.x + 126}" y2="100" stroke="${card.accent}" stroke-width="1.4" stroke-dasharray="3 2" />
        <polygon points="${card.x + 126},104 ${card.x + 122},97 ${card.x + 130},97" fill="${card.accent}" />
        <rect x="${card.x}" y="106" width="252" height="244" rx="8" fill="#ffffff" stroke="${card.accent}" stroke-width="${
      card.accent === C.accent ? 1.7 : 1.2
    }" />
        <rect x="${card.x}" y="106" width="252" height="30" rx="8" fill="${card.bg}" />
        <text x="${card.x + 14}" y="125" class="svg-mono" font-size="9.5" font-weight="700" fill="${card.accent}">${esc(card.tag)}</text>
        <text x="${card.x + 14}" y="162" font-size="14.5" font-weight="700" fill="${C.ink}">${esc(card.title)}</text>

        <text x="${card.x + 14}" y="188" class="svg-mono" font-size="9" fill="${C.faint}">${esc(isZh ? "端侧现象" : "EDGE SYMPTOM")}</text>
        <text x="${card.x + 14}" y="206" font-size="10.8" fill="${C.body}">${esc(card.symptomLines[0])}</text>
        <text x="${card.x + 14}" y="222" font-size="10.8" fill="${C.body}">${esc(card.symptomLines[1])}</text>

        <line x1="${card.x + 14}" y1="238" x2="${card.x + 238}" y2="238" stroke="${C.grid}" />

        <text x="${card.x + 14}" y="256" class="svg-mono" font-size="9" fill="${card.accent}">${esc(isZh ? "代码补充的计算" : "MISSING COMPUTATION")}</text>
        <text x="${card.x + 14}" y="274" font-size="10.8" font-weight="600" fill="${C.ink}">${esc(card.codeLines[0])}</text>
        <text x="${card.x + 14}" y="290" font-size="10.8" font-weight="600" fill="${C.ink}">${esc(card.codeLines[1])}</text>

        <rect x="${card.x + 12}" y="308" width="228" height="30" rx="5" fill="${C.card}" />
        <text x="${card.x + 22}" y="327" class="svg-mono" font-size="9" fill="${C.muted}">${esc(card.stopRule)}</text>
      </g>
    `;
  });

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bottom-Up Capability Gaps">${svg}</svg>`;
}

/* ============================================================================
 * 4. Figure 2: Dynamic Value of Experience (Tab A: U0->U1, Tab B: E0->E1)
 * ============================================================================ */
export function renderFig2DynamicValue(tips, { tab, lang }) {
  const isZh = lang === "zh";
  const W = 840;
  const H = 376;

  if (tab === "backbone") {
    // Tab B: Same-backbone upgrade E0 (pi0.5 memoryless) -> E1 (MME-VLA native memory)
    const leftTip = tips.register({
      title: isZh ? "模块化代码 + 活回归测试 T_reg" : "Modular Runtime Code + Living Tests",
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: "C_mem (记忆状态机)", v: isZh ? "E₀ 保留 → E₁ 自动退役 (RETIRE)" : "Keep on E₀ → Auto-retire on E₁", accent: true },
        { k: "C_phys (20 Hz 物理护栏)", v: isZh ? "E₀ 与 E₁ 均保留 (KEEP)" : "Keep on both E₀ and E₁" },
        { k: isZh ? "额外重训代价" : "Retraining cost", v: isZh ? "零权重更新 · 逐条留一重放" : "Zero retraining · leave-one-out replay" },
      ],
      note: isZh
        ? "同一套活反例回归测试在底座升级后客观区分哪些外置逻辑已被底座吸收、哪些跨代物理护栏仍不可替代。"
        : "The same living regression suite separates obsolete cognitive scaffolding from still-vital high-frequency physical guards without retraining.",
    });

    const rightTip = tips.register({
      title: isZh ? "非代码黑盒基线（GBDT / MLP）" : "Monolithic Non-Code Black Box (GBDT / MLP)",
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: isZh ? "选项 A · 全开迁移" : "Option A · All-On", v: isZh ? "过时记忆逻辑干扰 E₁" : "Obsolete memory logic hurts E₁", accent: true },
        { k: isZh ? "选项 B · 全关移除" : "Option B · All-Off", v: isZh ? "连带丢掉高频物理护栏" : "Loses physical protection too", accent: true },
        { k: isZh ? "解法代价" : "Only fix", v: isZh ? "在新底座上重新采轨迹重训" : "Re-collect data & retrain on E₁" },
      ],
      note: isZh
        ? "静态分布上非代码分类器可能很有竞争力；跨底座升级时的结构性全开/全关陷阱，才是模块化代码不可替代的深层原因。"
        : "Competitive on a stationary policy, yet entangled parameters force an all-on/all-off trap across backbone upgrades.",
    });

    return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Same-Backbone Experience Retirement">
      <!-- Top Backbone Upgrade Banner -->
      <rect x="20" y="16" width="352" height="44" rx="6" fill="${C.card}" stroke="${C.grid}" />
      <text x="196" y="34" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.muted}">E₀ · BASE BACKBONE</text>
      <text x="196" y="50" text-anchor="middle" font-size="11.5" font-weight="600" fill="${C.ink}">${esc(isZh ? "无记忆冻结底座 (pi0.5)" : "Memoryless Frozen Policy (pi0.5)")}</text>

      <line x1="382" y1="38" x2="454" y2="38" stroke="${C.accent}" stroke-width="1.8" />
      <polygon points="458,38 450,33.5 450,42.5" fill="${C.accent}" />
      <text x="418" y="30" text-anchor="middle" class="svg-mono" font-size="9" font-weight="600" fill="${C.accent}">${esc(isZh ? "底座升级" : "Upgrade")}</text>

      <rect x="468" y="16" width="352" height="44" rx="6" fill="${C.sageSoft}" stroke="${C.sage}" stroke-width="1.3" />
      <text x="644" y="34" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.sage}">E₁ · UPGRADED BACKBONE</text>
      <text x="644" y="50" text-anchor="middle" font-size="11.5" font-weight="600" fill="${C.ink}">${esc(isZh ? "原生记忆增强底座 (MME-VLA)" : "Native-Memory Policy (MME-VLA)")}</text>

      <!-- Left Panel: Modular Runtime Code + Living Regression Tests -->
      <g class="svg-hit" data-tip="${leftTip}">
        <rect x="20" y="80" width="392" height="274" rx="8" fill="#ffffff" stroke="${C.sage}" stroke-width="1.5" />
        <text x="38" y="106" class="svg-mono" font-size="9.5" font-weight="700" fill="${C.sage}">${esc(isZh ? "MODULAR CODE + LIVING TESTS T_reg" : "MODULAR CODE + LIVING TESTS T_reg")}</text>
        <text x="38" y="127" font-size="13.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "逐条留一检验：选择性退役" : "Per-Module Replay: Selective Retirement")}</text>

        <!-- C_mem box (retired) -->
        <rect x="38" y="148" width="356" height="68" rx="6" fill="${C.card}" stroke="${C.muted}" stroke-dasharray="4 3" />
        <text x="54" y="172" class="svg-mono" font-size="11" font-weight="700" fill="${C.muted}">C_mem · ${esc(isZh ? "计数与阶段记忆状态机" : "Cognitive Memory FSM")}</text>
        <text x="54" y="192" font-size="10.5" fill="${C.muted}">${esc(isZh ? "E₁ 已原生具备视觉记忆 → 净增益 ≤ 0 → 自动退场" : "Absorbed by E₁ native memory → net gain ≤ 0")}</text>
        <rect x="314" y="158" width="68" height="22" rx="11" fill="rgba(20,20,19,0.12)" />
        <text x="348" y="173" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="700" fill="${C.body}">RETIRE</text>

        <!-- C_phys box (kept) -->
        <rect x="38" y="228" width="356" height="68" rx="6" fill="${C.sageSoft}" stroke="${C.sage}" stroke-width="1.4" />
        <text x="54" y="252" class="svg-mono" font-size="11" font-weight="700" fill="${C.sage}">C_phys · ${esc(isZh ? "20 Hz 滞后与静摩擦护栏" : "20 Hz Lag & Stiction Guard")}</text>
        <text x="54" y="272" font-size="10.5" fill="${C.ink}">${esc(isZh ? "E₁ 在接触物理扰动下仍需保护 → 净救回显著为正" : "Still vital under physical contact shifts → positive rescue")}</text>
        <rect x="314" y="238" width="68" height="22" rx="11" fill="${C.sage}" />
        <text x="348" y="253" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="700" fill="#ffffff">KEEP</text>

        <text x="38" y="330" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.sage}">${esc(isZh ? "结论：零重训保留跨代物理价值，同时消除冗余干扰" : "Result: zero-retrain pruning keeps guards, drops clutter")}</text>
      </g>

      <!-- Right Panel: Monolithic Black-Box Trap -->
      <g class="svg-hit" data-tip="${rightTip}">
        <rect x="428" y="80" width="392" height="274" rx="8" fill="#ffffff" stroke="${C.accent}" stroke-width="1.3" />
        <text x="446" y="106" class="svg-mono" font-size="9.5" font-weight="700" fill="${C.accent}">${esc(isZh ? "NON-CODE BLACK BOX (GBDT / MLP)" : "NON-CODE BLACK BOX (GBDT / MLP)")}</text>
        <text x="446" y="127" font-size="13.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "耦合参数：全开 / 全关陷阱" : "Entangled Weights: All-On / All-Off Trap")}</text>

        <!-- Entangled blob -->
        <rect x="446" y="148" width="356" height="58" rx="6" fill="rgba(20,20,19,0.06)" stroke="${C.ink}" stroke-opacity="0.28" />
        <text x="624" y="173" text-anchor="middle" class="svg-mono" font-size="10.5" font-weight="600" fill="${C.ink}">${esc(isZh ? "θ = mix(记忆规则 + 物理护栏)" : "θ = entangled(memory + physics)")}</text>
        <text x="624" y="192" text-anchor="middle" font-size="10" fill="${C.muted}">${esc(isZh ? "无法在不重训的前提下单独拆出过时部分" : "Cannot detach obsolete rules without full retraining")}</text>

        <!-- Two bad choices -->
        <rect x="446" y="220" width="172" height="76" rx="6" fill="${C.accentSoft}" stroke="${C.accent}" />
        <text x="460" y="242" class="svg-mono" font-size="9.8" font-weight="700" fill="${C.accent}">${esc(isZh ? "全开 (All-On)" : "All-On")}</text>
        <text x="460" y="262" font-size="10.3" fill="${C.body}">${esc(isZh ? "带着过时记忆逻辑" : "Obsolete memory")}</text>
        <text x="460" y="278" font-size="10.3" fill="${C.body}">${esc(isZh ? "持续干扰强底座" : "interferes with E₁")}</text>

        <rect x="630" y="220" width="172" height="76" rx="6" fill="${C.accentSoft}" stroke="${C.accent}" />
        <text x="644" y="242" class="svg-mono" font-size="9.8" font-weight="700" fill="${C.accent}">${esc(isZh ? "全关 (All-Off)" : "All-Off")}</text>
        <text x="644" y="262" font-size="10.3" fill="${C.body}">${esc(isZh ? "连带丢掉物理护栏" : "Drops physical")}</text>
        <text x="644" y="278" font-size="10.3" fill="${C.body}">${esc(isZh ? "接触扰动无保护" : "guards altogether")}</text>

        <text x="446" y="330" class="svg-mono" font-size="9.8" font-weight="600" fill="${C.accent}">${esc(isZh ? "结论：不重采数据重训就无法安全跨代迁移" : "Result: trapped without re-collecting data & retraining")}</text>
      </g>
    </svg>`;
  }

  // Tab A: Upper Brain Upgrade U0 -> U1 (Leverage-Covariance & Blind Transfer vs T_reg Abstention)
  const covTip = tips.register({
    title: isZh ? "上层升级杠杆与对齐协方差" : "Upgrade Leverage & Alignment Covariance",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "精确分解" : "Identity", v: "G(C) = E[Δq]·E[D] + Cov(Δq, D)", accent: true },
      { k: isZh ? "核心含义" : "Meaning", v: isZh ? "强脑改对的题须与端侧可响应场景对齐" : "Upper gains must align with executable leverage" },
      { k: isZh ? "负面情形" : "Negative Cov", v: isZh ? "激进旧规则打断强脑原本做对的规划" : "Aggressive old rules break strong brain's wins" },
    ],
    note: isZh
      ? "同样是把上层准确率提升相同幅度，如果接口在强脑刚学会区分的场景里不能正确落实——或者在强脑已经做对的地方胡乱插手——真实物理回报会大幅缩水甚至倒退。"
      : "An equal jump in upper-model accuracy yields very different physical returns depending on whether the interface aligns with newly solved cases and stays quiet elsewhere.",
  });

  const blindTip = tips.register({
    title: isZh ? "盲迁弱脑演化库 → 强脑过干预" : "Blind Transfer → Over-Intervention",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "现象" : "Failure mode", v: isZh ? "弱脑下的激进兜底规则打断强脑长程规划" : "Weak-brain rescue rules interrupt strong plans", accent: true },
      { k: isZh ? "教训" : "Lesson", v: isZh ? "不能假定经验越多越好" : "More rules ≠ better autonomy" },
    ],
    note: isZh
      ? "面向弱上层演化出的高频接管规则，迁给强上层时会因为过早抢占控制权而把原本能走通的长程规划弄断。"
      : "Aggressive takeover heuristics helpful to a weak brain can prematurely interrupt a stronger planner.",
  });

  const gatedTip = tips.register({
    title: isZh ? "活回归测试 T_reg 驱动的自动退让" : "Living Regression Test (T_reg) Abstention",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "机制" : "Mechanism", v: isZh ? "零按模型名硬编码上限，按留一净收益门控" : "Zero model-name caps; leave-one-out net gain", accent: true },
      { k: isZh ? "保留项" : "Kept", v: isZh ? "高频物理安全回滚 + 非侵入通道建议" : "High-rate safety guards + non-intrusive hints" },
      { k: isZh ? "退让项" : "Abstained", v: isZh ? "与强脑规划冲突的激进代跑规则" : "Aggressive takeover rules conflicting with U₁" },
    ],
    note: isZh
      ? "同一套活测试集既在弱系统上主动补位，又在强系统面前自动让路。"
      : "One living suite supplements weakness on U₀ and abstains automatically before U₁.",
  });

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Upper Brain Upgrade and Dynamic Abstention">
    <!-- Left Panel: Leverage-Covariance Curve -->
    <g class="svg-hit" data-tip="${covTip}">
      <rect x="20" y="18" width="392" height="336" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="38" y="44" class="svg-mono" font-size="9.5" font-weight="700" fill="${C.accent}">${esc(isZh ? "LEVERAGE-COVARIANCE DECOMPOSITION" : "LEVERAGE-COVARIANCE DECOMPOSITION")}</text>
      <text x="38" y="65" font-size="13.2" font-weight="700" fill="${C.ink}">${esc(isZh ? "换更强大脑时的物理升级回报" : "Physical Payoff of Upgrading U₀ → U₁")}</text>

      <!-- Axes -->
      <line x1="62" y1="268" x2="386" y2="268" stroke="${C.axis}" stroke-width="1.2" />
      <line x1="62" y1="98" x2="62" y2="268" stroke="${C.axis}" stroke-width="1.2" />
      <text x="224" y="294" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(isZh ? "独立上层模型判断力  U₀  →  U₁" : "Independent Upper Capability  U₀  →  U₁")}</text>
      <text x="36" y="185" text-anchor="middle" transform="rotate(-90 36 185)" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(isZh ? "物理任务成功率" : "Physical Success")}</text>

      <!-- Weak / flat interface line C0 -->
      <line x1="88" y1="226" x2="358" y2="196" stroke="${C.muted}" stroke-width="2" stroke-dasharray="5 4" />
      <circle cx="88" cy="226" r="4" fill="${C.muted}" />
      <circle cx="358" cy="196" r="4" fill="${C.muted}" />
      <text x="358" y="185" text-anchor="end" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(isZh ? "旧接口 C₀（斜率平缓）" : "Old C₀ (flat slope)")}</text>

      <!-- Revised Runtime Reference C1 (steeper leverage) -->
      <line x1="88" y1="196" x2="358" y2="112" stroke="${C.accent}" stroke-width="2.6" />
      <circle cx="88" cy="196" r="4.5" fill="${C.accent}" />
      <circle cx="358" cy="112" r="5" fill="${C.accent}" />
      <text x="356" y="103" text-anchor="end" class="svg-mono" font-size="9.5" font-weight="700" fill="${C.accent}">${esc(isZh ? "反例修订 C₁（放大升级红利）" : "Revised C₁ (steeper leverage)")}</text>

      <!-- Shaded upgrade delta bracket -->
      <path d="M 366 112 L 372 112 L 372 196 L 366 196" fill="none" stroke="${C.sage}" stroke-width="1.4" />
      <text x="360" y="156" text-anchor="end" class="svg-mono" font-size="9.2" font-weight="600" fill="${C.sage}">${esc(isZh ? "净协同放大" : "Synergy gain")}</text>

      <!-- Formula box -->
      <rect x="38" y="308" width="356" height="32" rx="5" fill="${C.card}" />
      <text x="216" y="328" text-anchor="middle" class="svg-mono" font-size="10.2" font-weight="600" fill="${C.ink}">G(C) = E[Δq] · E[D] + Cov(Δq, D)</text>
    </g>

    <!-- Right Panel: Blind Transfer vs T_reg Abstention -->
    <rect x="428" y="18" width="392" height="336" rx="8" fill="#ffffff" stroke="${C.grid}" />
    <text x="446" y="44" class="svg-mono" font-size="9.5" font-weight="700" fill="${C.sage}">${esc(isZh ? "CROSS-BRAIN BOUNDARY" : "CROSS-BRAIN BOUNDARY")}</text>
    <text x="446" y="65" font-size="13.2" font-weight="700" fill="${C.ink}">${esc(isZh ? "同一套经验面对强脑时的两种命运" : "Same Rules Transferred to a Strong Brain")}</text>

    <!-- Top card: Blind Transfer -->
    <g class="svg-hit" data-tip="${blindTip}">
      <rect x="446" y="88" width="356" height="114" rx="7" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="1.2" />
      <text x="462" y="110" class="svg-mono" font-size="9.8" font-weight="700" fill="${C.accent}">${esc(isZh ? "1 · 无门控盲迁（弱脑库直接给强脑）" : "1 · Blind Transfer (No Gate)")}</text>
      <text x="462" y="132" font-size="11" fill="${C.ink}">${esc(isZh ? "替弱脑兜底的激进规则在长程规划中提前插手" : "Weak-brain rescue rules interrupt strong plans")}</text>
      <rect x="462" y="148" width="96" height="24" rx="4" fill="#ffffff" stroke="${C.accent}" />
      <text x="510" y="164" text-anchor="middle" class="svg-mono" font-size="9.2" fill="${C.accent}">${esc(isZh ? "强脑原规划" : "U₁ plan")}</text>
      <text x="572" y="164" class="svg-mono" font-size="12" font-weight="700" fill="${C.accent}">×</text>
      <rect x="590" y="148" width="122" height="24" rx="4" fill="#ffffff" stroke="${C.accent}" stroke-dasharray="3 2" />
      <text x="651" y="164" text-anchor="middle" class="svg-mono" font-size="9.2" fill="${C.accent}">${esc(isZh ? "旧规则连续接管" : "Over-intervene")}</text>
      <text x="462" y="191" class="svg-mono" font-size="9.2" fill="${C.accent}">${esc(isZh ? "→ 负向对齐协方差：经验变成脚手架负担" : "→ Negative covariance: experience becomes drag")}</text>
    </g>

    <!-- Bottom card: T_reg Gated Abstention -->
    <g class="svg-hit" data-tip="${gatedTip}">
      <rect x="446" y="218" width="356" height="118" rx="7" fill="${C.sageSoft}" stroke="${C.sage}" stroke-width="1.4" />
      <text x="462" y="240" class="svg-mono" font-size="9.8" font-weight="700" fill="${C.sage}">${esc(isZh ? "2 · 活回归测试 T_reg 驱动自动退让" : "2 · T_reg-Gated Automatic Abstention")}</text>
      <text x="462" y="262" font-size="11" fill="${C.ink}">${esc(isZh ? "逐条留一重放：冲突规则自动 ABSTAIN，安全护栏保留" : "Leave-one-out replay: conflicts ABSTAIN, guards KEEP")}</text>
      <rect x="462" y="278" width="128" height="24" rx="4" fill="${C.sage}" />
      <text x="526" y="294" text-anchor="middle" class="svg-mono" font-size="9.2" font-weight="600" fill="#ffffff">${esc(isZh ? "物理护栏 · KEEP" : "Safety · KEEP")}</text>
      <rect x="602" y="278" width="146" height="24" rx="4" fill="#ffffff" stroke="${C.sage}" stroke-dasharray="3 2" />
      <text x="675" y="294" text-anchor="middle" class="svg-mono" font-size="9.2" fill="${C.sage}">${esc(isZh ? "激进代跑 · ABSTAIN" : "Takeover · ABSTAIN")}</text>
      <text x="462" y="324" class="svg-mono" font-size="9.2" font-weight="600" fill="${C.sage}">${esc(isZh ? "→ 弱时托底，强时让路，零按模型名硬编码" : "→ Helps when weak, yields when strong")}</text>
    </g>
  </svg>`;
}

/* ============================================================================
 * 5. Figure 3: Dynamic Code <-> Neural Responsibility Spectrum (3 Regimes)
 * ============================================================================ */
export function renderFig3CodeNeuralBoundary(tips, { regime, lang }) {
  const isZh = lang === "zh";
  const W = 840;
  const H = 344;

  const REGIMES = {
    whitebox: {
      shares: [8, 22, 62, 8], // C_mem, C_phys, C_act, Neural E
      summary: isZh
        ? "白盒仿真 + 低维物理状态（如 6 维物体位姿、固定手腕）：纯代码原子基元 C_act 可承担绝大部分闭环控制（呼应 Jiayi Weng 纯代码启发式学习）。"
        : "White-box sim + low-dim states: compiled pure-code reflexes (C_act) cover most closed-loop control (Heuristic Learning).",
    },
    hybrid: {
      shares: [22, 24, 14, 40],
      summary: isZh
        ? "无特权开放 RGB 操作（CaSE 当前主力设定）：神经动作层 E 负责高维开放视觉抓放，三级代码谱系补齐时序状态机、高频物理护栏与精确原子子段。"
        : "Privilege-free open RGB (CaSE): neural E handles open grasping; C_mem, C_phys, and C_act supply state, safety, and atomic subphases.",
    },
    future: {
      shares: [6, 20, 12, 62],
      summary: isZh
        ? "更强未来底座（原生记忆与更广动作流形）：活回归测试自动收缩并退役过时的 C_mem，将更多任务交还给 E，同时保留跨代物理安全护栏与新规则即时编译。"
        : "Stronger future E₁+ (native memory): living tests retire C_mem while retaining 20 Hz physical guards and new-rule compilation.",
    },
  };

  const reg = REGIMES[regime] || REGIMES.hybrid;

  const blocks = [
    {
      key: "C_mem",
      label: isZh ? "C_mem · 认知状态机" : "C_mem · Stateful Memory",
      color: C.slate,
      soft: C.slateSoft,
      descLines: isZh
        ? ["计数、阶段切换、", "按需查图编排"]
        : ["Counting, phase FSM,", "on-demand VLM query"],
      note: isZh
        ? "在无记忆底座 E₀ 上价值极高；当底座升级具备原生视觉记忆后，由活回归测试自动退役。"
        : "High value on memoryless E₀; selectively retired once E₁ gains native visual memory.",
    },
    {
      key: "C_phys",
      label: isZh ? "C_phys · 高频物理护栏" : "C_phys · 20 Hz Guard",
      color: C.accent,
      soft: C.accentSoft,
      descLines: isZh
        ? ["滞后补偿、静摩擦、", "接触证伪回滚"]
        : ["Lag & stiction guards,", "contact rollback"],
      note: isZh
        ? "跨代常驻：负责吸收高频接触异常、执行主动物理试探并在失稳瞬间撤回。"
        : "Persists across generations: absorbs high-rate contact shifts, runs probes, and rolls back safely.",
    },
    {
      key: "C_act",
      label: isZh ? "C_act · 编译原子基元" : "C_act · Atomic Primitives",
      color: "#8c6d3f",
      soft: "rgba(140, 109, 63, 0.14)",
      descLines: isZh
        ? ["低维精确按键、复位、", "卡阻脱困基元"]
        : ["Precise button press,", "reset & unjam reflexes"],
      note: isZh
        ? "呼应纯代码反射的表达上限：在低维精确动作子段绕过慢推理直接输出动作，完成后无缝交回 E。"
        : "Captures pure-code speed on precise low-dim subphases, then hands control smoothly back to E.",
    },
    {
      key: "Neural E",
      label: isZh ? "Neural E · 冻结动作层" : "Neural E · Action Layer",
      color: C.sage,
      soft: C.sageSoft,
      descLines: isZh
        ? ["开放世界原始 RGB", "连续视觉-运动先验"]
        : ["Open-world raw RGB", "visuomotor priors"],
      note: isZh
        ? "承担难以手写规则覆盖的非结构化多视角视觉抓放与连续动作先验，并与代码接口动态分工。"
        : "Carries unstructured open-world visual grasping priors that pure code lacks without privileged object state.",
    },
  ];

  // Stacked proportional spectrum bar (x=24..816, width=792)
  const barX = 24;
  const barW = 792;
  let curX = barX;
  let barSvg = "";
  let cardsSvg = "";

  blocks.forEach((b, idx) => {
    const pct = reg.shares[idx];
    const w = (pct / 100) * barW;
    const tipId = tips.register({
      title: b.label,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: isZh ? "示意占比" : "Role Weight", v: `${pct}%`, accent: b.key === "C_phys" || b.key === "Neural E" },
        { k: isZh ? "承担职责" : "Responsibility", v: b.descLines.join(" ") },
      ],
      note: b.note,
    });

    barSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="${curX.toFixed(1)}" y="68" width="${Math.max(4, w - 3).toFixed(1)}" height="54" rx="5" fill="${b.soft}" stroke="${b.color}" stroke-width="1.5" />
        ${
          w > 64
            ? `<text x="${(curX + w / 2).toFixed(1)}" y="92" text-anchor="middle" class="svg-mono" font-size="11" font-weight="700" fill="${b.color}">${esc(b.key)}</text>
               <text x="${(curX + w / 2).toFixed(1)}" y="110" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.body}">${pct}%</text>`
            : `<text x="${(curX + w / 2).toFixed(1)}" y="99" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="700" fill="${b.color}">${pct}%</text>`
        }
      </g>
    `;

    // Four clean descriptor cards underneath
    const cardW = 190;
    const cx = 24 + idx * 200;
    cardsSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="${cx}" y="148" width="${cardW}" height="122" rx="7" fill="#ffffff" stroke="${b.color}" stroke-opacity="0.55" stroke-width="1.2" />
        <rect x="${cx}" y="148" width="${cardW}" height="26" rx="7" fill="${b.soft}" />
        <text x="${cx + 12}" y="165" class="svg-mono" font-size="9.5" font-weight="700" fill="${b.color}">${esc(b.key)} · ${pct}%</text>
        <text x="${cx + 12}" y="192" font-size="11.2" font-weight="600" fill="${C.ink}">${esc(b.label.split(" · ")[1] || b.label)}</text>
        <text x="${cx + 12}" y="214" font-size="10.2" fill="${C.body}">${esc(b.descLines[0])}</text>
        <text x="${cx + 12}" y="230" font-size="10.2" fill="${C.body}">${esc(b.descLines[1])}</text>
        <text x="${cx + 12}" y="256" class="svg-mono" font-size="8.8" fill="${C.muted}">${esc(isZh ? "悬浮查看边界" : "Hover for details")}</text>
      </g>
    `;

    curX += w;
  });

  // Code vs Neural top bracket
  const codeEndX = barX + ((reg.shares[0] + reg.shares[1] + reg.shares[2]) / 100) * barW;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dynamic Code and Neural Spectrum">
    <!-- Top brackets -->
    <path d="M ${barX} 56 L ${barX} 48 L ${(codeEndX - 4).toFixed(1)} 48 L ${(codeEndX - 4).toFixed(1)} 56" fill="none" stroke="${C.accent}" stroke-width="1.3" />
    <text x="${((barX + codeEndX) / 2).toFixed(1)}" y="40" text-anchor="middle" class="svg-mono" font-size="9.8" font-weight="600" fill="${C.accent}">${esc(
      isZh ? "可执行运行时代码谱系 C = (C_mem, C_phys, C_act)" : "Executable Runtime Code Spectrum C = (C_mem, C_phys, C_act)"
    )}</text>

    <path d="M ${(codeEndX + 2).toFixed(1)} 56 L ${(codeEndX + 2).toFixed(1)} 48 L ${barX + barW} 48 L ${barX + barW} 56" fill="none" stroke="${C.sage}" stroke-width="1.3" />
    <text x="${((codeEndX + barX + barW) / 2).toFixed(1)}" y="40" text-anchor="middle" class="svg-mono" font-size="9.8" font-weight="600" fill="${C.sage}">${esc(
      isZh ? "神经动作层 E" : "Neural E"
    )}</text>

    ${barSvg}
    ${cardsSvg}

    <!-- Summary bar -->
    <rect x="24" y="288" width="792" height="40" rx="6" fill="${C.card}" stroke="${C.grid}" />
    <text x="38" y="312" font-size="10.8" fill="${C.ink}">${esc(reg.summary)}</text>
  </svg>`;
}
