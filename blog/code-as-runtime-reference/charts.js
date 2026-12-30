/**
 * Minimalist, low-density interactive SVG schematics + .nt-tip tooltip engine for
 * /blog/code-as-runtime-reference/. Designed for 2-second visual scannability with
 * generous whitespace; deeper details live cleanly inside hover/click tooltips.
 */

const C = {
  ink: "#141413",
  body: "#34322e",
  muted: "#6b6760",
  faint: "#958f86",
  grid: "rgba(20, 20, 19, 0.08)",
  axis: "rgba(20, 20, 19, 0.22)",
  paper: "#faf9f5",
  card: "#f5f3ec",
  accent: "#b85a3a",
  accentBright: "#d97757",
  accentSoft: "rgba(217, 119, 87, 0.13)",
  sage: "#586954",
  sageSoft: "rgba(88, 105, 84, 0.13)",
  slate: "#5c6e78",
  slateSoft: "rgba(92, 110, 120, 0.13)",
  ochre: "#8c6d3f",
  ochreSoft: "rgba(140, 109, 63, 0.13)",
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
 * 2. Interactive Hero: Clean 3-Track Timeline (820 x 244, generous whitespace)
 * ============================================================================ */
export function renderHeroDeferredDecision(tips, { scenario, mode, lang }) {
  const isZh = lang === "zh";
  const W = 820;
  const H = 244;
  const x0 = 148;
  const x1 = 796;
  const plotW = x1 - x0;
  const sx = (p) => x0 + p * plotW;

  const SCENARIOS = {
    pickup: {
      evA: 0.16,
      evB: 0.38,
      evLbl: isZh ? "接近抓持证据" : "Approach evidence",
      stA: 0.13,
      stB: 0.35,
      cloudEnd: 0.45,
      readout: {
        static: isZh ? "固定时间窗容易因节奏漂移错开保护段。" : "Static window drifts off once grasp tempo shifts.",
        cloud: isZh ? "云端 1.39s（~28 步）往返结束时，夹爪已经接触物体。" : "1.39 s (~28 tick) cloud RTT finishes after contact.",
        runtime: isZh ? "出发前编译一次：接近时降速，抬起后立即保持沉默。" : "Compiled once: slows on approach, stays silent after lift.",
      },
      badge: {
        static: isZh ? "易错位" : "Timing drift",
        cloud: isZh ? "错过窗口" : "Too late",
        runtime: isZh ? "0 次中途轮询" : "0 mid-run calls",
      },
      tip: {
        title: isZh ? "实测对照 · 轻拿 / 轻放双分支 (pi0.5-3B)" : "Verified · Dual-Branch Pick/Place (pi0.5-3B)",
        rows: [
          { k: isZh ? "静态参数 / 延迟远程" : "Static / Delayed Cloud", v: "0.0% / 0.0%" },
          { k: isZh ? "固定时间窗 (标称 / 滞后)" : "Fixed Window (Nom / Lag)", v: "31.2% → 12.5%" },
          { k: isZh ? "一次编译微代码 (1 次调用)" : "One-Shot Local Code (1 call)", v: "56.2% / 43.8%", accent: true },
        ],
        note: isZh
          ? "1,656 逻辑局零泄漏对照（共享相同动作原语）；手写本地参考为 68.8% / 56.2%，云端实测中位 RTT = 1,395 ms（~28 步）。"
          : "1,656 logical eps with shared primitives; handcrafted local ref reaches 68.8% / 56.2%, while real cloud median RTT = 1,395 ms (~28 ticks).",
      },
    },
    place: {
      evA: 0.62,
      evB: 0.86,
      evLbl: isZh ? "下降接触证据" : "Descent evidence",
      stA: 0.54,
      stB: 0.76,
      cloudEnd: 0.93,
      readout: {
        static: isZh ? "出发前无法预知哪一帧开始下降，时间窗常错位。" : "Descent frame is unknown at t₀; static windows misalign.",
        cloud: isZh ? "发现下降再问云端，回复到达时瓶底已撞上易碎托盘。" : "Cloud reply arrives only after the bottle hits the tray.",
        runtime: isZh ? "前段完全沉默，监测到下降逼近桌面时才平滑减速。" : "Silent early; modulates speed the tick descent begins.",
      },
      badge: {
        static: isZh ? "阶段错位" : "Misaligned",
        cloud: isZh ? "回复过期" : "Stale reply",
        runtime: isZh ? "仅下降段介入" : "Descent only",
      },
      tip: {
        title: isZh ? "实测对照 · 后置下降阶段控制 (pi0.5-3B)" : "Verified · Deferred Descent Control (pi0.5-3B)",
        rows: [
          { k: isZh ? "云端实测中位延迟" : "Hosted Median RTT", v: "1,395 ms (~28 ticks)" },
          { k: isZh ? "15/30 步延迟远程" : "L15 / L30 Remote", v: "0.0% / 0.0%" },
          { k: isZh ? "端侧编译参考 (0 过期错)" : "Compiled Ref (0 stale)", v: "56.2% / 43.8%", accent: true },
        ],
        note: isZh
          ? "相同起点交叉测试“轻拿 vs. 轻放”，一次编译出的本地程序仅在目标阶段平滑减速，其余阶段保持 1.04×–1.09× 原速。"
          : "Same-start pick-vs-place test: one-shot compiled code slows only in the target phase while keeping 1.04×–1.09× normal pace elsewhere.",
      },
    },
    lag: {
      evA: 0.44,
      evB: 0.72,
      evLbl: isZh ? "滞后漂移窗口 (+25 步)" : "Lag-shifted window (+25 ticks)",
      stA: 0.18,
      stB: 0.40,
      cloudEnd: 0.79,
      readout: {
        static: isZh ? "执行器滞后推迟了真实阶段，标定好的时间窗完全落空。" : "Actuator lag shifts phases past the fixed schedule.",
        cloud: isZh ? "物理滞后叠加云端往返延迟，远程指令持续落后。" : "Actuator lag plus cloud RTT keeps commands behind reality.",
        runtime: isZh ? "按公开位移比与进度触发，不绑死步号，自动跟随物理漂移。" : "Tracks public progress signals instead of step counts.",
      },
      badge: {
        static: isZh ? "彻底错位" : "Desynced",
        cloud: isZh ? "双重滞后" : "Double lag",
        runtime: isZh ? "抗阶段漂移" : "Tracks shift",
      },
      tip: {
        title: isZh ? "实测对照 · 未知滞后下的阶段漂移" : "Verified · Phase Drift Under Unknown Lag",
        rows: [
          { k: isZh ? "抬升 / 下降实测漂移" : "Lift / Descent Drift", v: "+20.9 / +26.9 ticks" },
          { k: isZh ? "固定时间窗 (滞后)" : "Fixed Window (Lag)", v: "31.2% → 12.5%" },
          { k: isZh ? "端侧编译参考 (滞后)" : "Compiled Ref (Lag)", v: "43.8% (ref 56.2%)", accent: true },
        ],
        note: isZh
          ? "按公开状态与位移进度触发而非写死步号，在未预知滞后下自动对齐真实物理阶段，0 次中途上云。"
          : "Triggering on public progress signals tracks real physical shifts under unseen lag with zero mid-run cloud queries.",
      },
    },
    contact: {
      evA: 0.56,
      evB: 0.76,
      evLbl: isZh ? "接触振荡征兆" : "Contact spike",
      stA: 0.24,
      stB: 0.84,
      cloudEnd: 0.89,
      readout: {
        static: isZh ? "无保护固定增益在接触细长物体时继续放大，引发倾倒。" : "Blind gain keeps pushing during contact, tipping the bottle.",
        cloud: isZh ? "几十毫秒内的失稳快于云端往返，来不及远程喊停。" : "Instability unfolds in milliseconds — too fast for cloud abort.",
        runtime: isZh ? "监测到旋转突增或振荡时 20 Hz 即时证伪撤回，保住安全。" : "Rolls back immediately at 20 Hz upon rotation spike.",
      },
      badge: {
        static: isZh ? "接触反伤" : "Tip-over",
        cloud: isZh ? "来不及撤回" : "Too slow",
        runtime: isZh ? "即时证伪回滚" : "Instant rollback",
      },
      tip: {
        title: isZh ? "实测对照 · 20 Hz 接触证伪回滚 (三尺度)" : "Verified · 20 Hz Contact Rollback (3 Scales)",
        rows: [
          { k: isZh ? "固定增益 (细长酒瓶 / 误触)" : "Static Gain (Bottle / Misfire)", v: "25.0% / 97.0 steps" },
          { k: isZh ? "证伪外壳三尺度均值" : "Rollback Shell (3-Scale)", v: "67.4% (+21.5 pp)", accent: true },
          { k: isZh ? "细长酒瓶 / 标称增益误触" : "Slender Bottle / Misfire", v: "0/18 → 15/18 · 0.0 steps", accent: true },
        ],
        note: isZh
          ? "覆盖 0.45B / 3B / 7B 共 1,368 局评测：正常工况增益误触严格归零（0.0 步），遇到旋转或振荡尖峰即时撤回。"
          : "Across 0.45B / 3B / 7B (1,368 eps): 0.0 nominal gain misfire steps and immediate rollback on contact oscillation.",
      },
    },
  };

  const sc = SCENARIOS[scenario] || SCENARIOS.place;
  const evX0 = sx(sc.evA);
  const evX1 = sx(sc.evB);
  const heroTipId = tips
    ? tips.register({
        ...sc.tip,
        pinLabel: isZh ? "已锁定" : "PINNED",
      })
    : "";
  const hitAttrs = heroTipId ? ` class="svg-hit" data-tip="${heroTipId}"` : "";

  // Subtle top timeline ruler
  const ticks = [
    { p: 0.0, l: "t₀" },
    { p: 0.25, l: isZh ? "接近" : "Approach" },
    { p: 0.5, l: isZh ? "搬运" : "Carry" },
    { p: 0.75, l: isZh ? "接触" : "Contact" },
    { p: 1.0, l: isZh ? "结束" : "End" },
  ];

  const rulerSvg = ticks
    .map(
      (tk) => `
      <line x1="${sx(tk.p).toFixed(1)}" y1="30" x2="${sx(tk.p).toFixed(1)}" y2="210" stroke="${C.grid}" />
      <text x="${sx(tk.p).toFixed(1)}" y="20" text-anchor="${
        tk.p === 0 ? "start" : tk.p === 1 ? "end" : "middle"
      }" class="svg-mono" font-size="9.5" fill="${C.faint}">${esc(tk.l)}</text>`
    )
    .join("");

  // Deferred evidence vertical band (interactive hover/click for verified GPU metrics)
  const evBand = `
    <g${hitAttrs}>
      <rect x="${evX0.toFixed(1)}" y="30" width="${(evX1 - evX0).toFixed(1)}" height="180" fill="${C.accentSoft}" />
      <text x="${((evX0 + evX1) / 2).toFixed(1)}" y="44" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(sc.evLbl)}</text>
    </g>
  `;

  // Row 1 (y=68): Upper Model U
  let upperRow = `
    <rect x="${sx(0.0).toFixed(1)}" y="56" width="66" height="24" rx="12" fill="#ffffff" stroke="${C.ink}" stroke-width="1.3" />
    <text x="${(sx(0.0) + 33).toFixed(1)}" y="71.5" text-anchor="middle" class="svg-mono" font-size="9.2" font-weight="600" fill="${C.ink}">${esc(isZh ? "读工单" : "Plan")}</text>
  `;

  if (mode === "runtime") {
    const dropX = sx(0.13);
    upperRow += `
      <path d="M ${(sx(0.0) + 66).toFixed(1)} 68 L ${dropX.toFixed(1)} 68 L ${dropX.toFixed(1)} 114" fill="none" stroke="${C.accent}" stroke-width="1.5" />
      <polygon points="${dropX.toFixed(1)},118 ${(dropX - 3.5).toFixed(1)},111 ${(dropX + 3.5).toFixed(1)},111" fill="${C.accent}" />
      <text x="${(dropX + 10).toFixed(1)}" y="71" class="svg-mono" font-size="9.2" fill="${C.muted}">${esc(isZh ? "一次下发判断函数" : "Ship function once")}</text>
    `;
  } else if (mode === "cloud") {
    const arrX = sx(sc.cloudEnd);
    upperRow += `
      <line x1="${evX0.toFixed(1)}" y1="184" x2="${evX0.toFixed(1)}" y2="68" stroke="${C.muted}" stroke-dasharray="3 2" stroke-width="1.2" />
      <rect x="${evX0.toFixed(1)}" y="56" width="${Math.max(46, arrX - evX0).toFixed(1)}" height="24" rx="12" fill="rgba(184,90,58,0.16)" stroke="${C.accent}" stroke-dasharray="3 2" stroke-width="1.2" />
      <text x="${((evX0 + arrX) / 2).toFixed(1)}" y="71.5" text-anchor="middle" class="svg-mono" font-size="9.2" font-weight="600" fill="${C.accent}">1.39s RTT</text>
      <line x1="${arrX.toFixed(1)}" y1="80" x2="${arrX.toFixed(1)}" y2="180" stroke="${C.accent}" stroke-width="1.5" />
      <circle cx="${arrX.toFixed(1)}" cy="184" r="4.5" fill="${C.accent}" />
    `;
  } else {
    upperRow += `
      <line x1="${(sx(0.0) + 66).toFixed(1)}" y1="68" x2="${sx(sc.stA).toFixed(1)}" y2="68" stroke="${C.muted}" stroke-dasharray="3 3" stroke-width="1.2" />
      <line x1="${sx(sc.stA).toFixed(1)}" y1="68" x2="${sx(sc.stA).toFixed(1)}" y2="116" stroke="${C.muted}" stroke-dasharray="3 3" stroke-width="1.2" />
    `;
  }

  // Row 2 (y=130): Runtime Ref C
  let midRow = `<line x1="${x0}" y1="130" x2="${x1}" y2="130" stroke="${C.grid}" stroke-width="1.5" stroke-dasharray="4 4" />`;
  if (mode === "runtime") {
    const isRoll = scenario === "contact";
    const strokeCol = isRoll ? C.sage : C.accent;
    const fillCol = isRoll ? C.sageSoft : C.accentSoft;
    midRow = `
      <line x1="${x0}" y1="130" x2="${x1}" y2="130" stroke="${C.sage}" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="4 4" />
      ${evX0 - x0 > 62 ? `<text x="${((x0 + evX0) / 2).toFixed(1)}" y="123" text-anchor="middle" class="svg-mono" font-size="9" fill="${C.sage}">${esc(isZh ? "沉默" : "silent")}</text>` : ""}
      ${x1 - evX1 > 62 ? `<text x="${((evX1 + x1) / 2).toFixed(1)}" y="123" text-anchor="middle" class="svg-mono" font-size="9" fill="${C.sage}">${esc(isZh ? "沉默" : "silent")}</text>` : ""}
      <rect x="${evX0.toFixed(1)}" y="116" width="${(evX1 - evX0).toFixed(1)}" height="28" rx="14" fill="${fillCol}" stroke="${strokeCol}" stroke-width="1.6" />
      <text x="${((evX0 + evX1) / 2).toFixed(1)}" y="133.5" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="700" fill="${strokeCol}">${esc(
        isRoll ? (isZh ? "证伪撤回" : "Rollback") : (isZh ? "条件介入" : "Intervene")
      )}</text>
      <line x1="${((evX0 + evX1) / 2).toFixed(1)}" y1="144" x2="${((evX0 + evX1) / 2).toFixed(1)}" y2="178" stroke="${strokeCol}" stroke-width="1.5" />
      <circle cx="${((evX0 + evX1) / 2).toFixed(1)}" cy="184" r="4" fill="${strokeCol}" />
    `;
  } else if (mode === "static") {
    const stX0 = sx(sc.stA);
    const stX1 = sx(sc.stB);
    midRow += `
      <rect x="${stX0.toFixed(1)}" y="116" width="${(stX1 - stX0).toFixed(1)}" height="28" rx="14" fill="#ffffff" stroke="${C.ink}" stroke-dasharray="4 3" stroke-width="1.3" />
      <text x="${((stX0 + stX1) / 2).toFixed(1)}" y="133.5" text-anchor="middle" class="svg-mono" font-size="9.2" fill="${C.ink}">${esc(isZh ? "静态开环段" : "Fixed window")}</text>
    `;
  } else {
    midRow += `<text x="${((x0 + x1) / 2).toFixed(1)}" y="124" text-anchor="middle" class="svg-mono" font-size="9.2" fill="${C.faint}">${esc(isZh ? "无本地程序（等待云端）" : "no local logic")}</text>`;
  }

  // Row 3 (y=184): Frozen Policy E (clean continuous line with subtle wave)
  const pts = [];
  for (let i = 0; i <= 52; i++) {
    const p = i / 52;
    const inEv = p >= sc.evA && p <= sc.evB;
    const amp = inEv && scenario === "contact" && mode !== "runtime" ? 8 : inEv ? 4.5 : 2.2;
    pts.push(`${sx(p).toFixed(1)},${(184 + Math.sin(i * 1.15) * amp).toFixed(1)}`);
  }

  const svg = `
    <svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Deferred Physical Decisions">
      ${rulerSvg}
      ${evBand}

      <text x="12" y="72" font-size="11.5" font-weight="600" fill="${C.ink}">${esc(isZh ? "上层大脑 U" : "Upper Model U")}</text>
      <text x="12" y="134" font-size="11.5" font-weight="600" fill="${mode === "runtime" ? C.accent : C.body}">${esc(isZh ? "端侧参考 C" : "Runtime Ref C")}</text>
      <text x="12" y="188" font-size="11.5" font-weight="600" fill="${C.ink}">${esc(isZh ? "冻结策略 E" : "Frozen Policy E")}</text>

      <g${hitAttrs}>${upperRow}</g>
      <g${hitAttrs}>${midRow}</g>

      <polyline points="${pts.join(" ")}" fill="none" stroke="${mode === "runtime" ? C.sage : C.ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />

      <g transform="translate(148, 230)">
        <rect x="0" y="-8" width="12" height="9" rx="2" fill="${C.accentSoft}" stroke="${C.accent}" stroke-opacity="0.4" />
        <text x="18" y="0" font-size="10" fill="${C.muted}">${esc(isZh ? "后置物理证据窗" : "Deferred evidence")}</text>
        <line x1="158" y1="-3.5" x2="178" y2="-3.5" stroke="${C.sage}" stroke-dasharray="4 3" stroke-width="1.5" />
        <text x="185" y="0" font-size="10" fill="${C.muted}">${esc(isZh ? "默认沉默" : "Silent by default")}</text>
        <circle cx="305" cy="-3.5" r="4" fill="${C.accent}" />
        <text x="315" y="0" font-size="10" fill="${C.muted}">${esc(isZh ? "现场介入 / 撤回" : "Intervene / rollback")}</text>
      </g>
    </svg>
  `;

  const readout = `<span>${esc(sc.readout[mode])}</span><span class="hero-readout-badge">${esc(sc.badge[mode])}</span>`;
  return { svg, readout };
}

/* ============================================================================
 * 3. Figure 1: Minimalist Gaps Flow (Tab A) & Clean Dot Matrix (Tab B)
 * ============================================================================ */
export function renderFig1BottomUp(tips, { tab, lang }) {
  const isZh = lang === "zh";
  const W = 820;

  if (tab === "persist") {
    const H = 258;
    const cols = isZh
      ? ["新位置 / 滞后", "意图翻转", "可审计修订", "跨代复用"]
      : ["New Pose / Lag", "Intent Flip", "Auditable", "Cross-Gen"];
    const cx = [364, 492, 620, 744];
    const rows = [
      {
        name: isZh ? "动作轨迹" : "Raw Trajectory",
        v: [0, 0, 0, 0],
        stat: isZh ? "未见场景 45.0% · 双分支 20.0%" : "45.0% unseen · 20.0% dual-branch",
        note: isZh ? "位置、高度或动力学一变，照抄旧轨迹与参数立刻失效（120 局未见对照仅 54/120）。" : "Breaks once pose or dynamics shift (unseen baseline: 54/120 overall, 20.0% dual-branch).",
      },
      {
        name: isZh ? "固定标量参数" : "Fixed Scalar",
        v: [1, 0, 1, 0],
        stat: isZh ? "双分支 0.0% · 标称误触 97 步" : "0.0% dual-branch · 97 misfire steps",
        note: isZh ? "常数减速在双分支任务上为 0.0%/0.0%，无保护固定增益使细长酒瓶跌至 25.0% 且标称误触 97.0 步/局。" : "Constant slowdown scores 0.0%/0.0% on dual-branch tasks; blind gain drops wine bottle to 25.0% with 97.0 nominal misfire steps.",
      },
      {
        name: isZh ? "自然语言提示" : "Language Prompt",
        v: [1, 1, 2, 1],
        stat: isZh ? "文本 2.8%/0% → 解耦 +70.8/+35.4 pp" : "Text 2.8%/0% → +70.8/+35.4 pp",
        note: isZh ? "把慢速/直立塞进文本通道会干扰紧凑策略的目标寻址；拆出独立结构化通道后未见联合成功率大幅跃升。" : "Stuffing physical modifiers into text disrupts target addressing; moving them to a decoupled channel lifts unseen joint SR by +70.8 / +35.4 pp.",
      },
      {
        name: isZh ? "单次判断结论" : "Single-Shot Answer",
        v: [0, 0, 2, 0],
        stat: isZh ? "跨扰动原样缓存崩至 1/48（33 误伤）" : "Naive cache collapses to 1/48 (33 damaged)",
        note: isZh ? "在 LIBERO-PRO 跨扰动冷启动中，原样缓存旧成功指令导致大面积反向误伤（1/48，p = 2.33×10⁻¹⁰）。" : "Replaying past winning commands across perturbations collapsed to 1/48 with 33 damaged episodes (p = 2.33×10⁻¹⁰).",
      },
      {
        name: isZh ? "运行时代码 + 配对反例" : "Runtime Code + Tests",
        v: [2, 2, 2, 2],
        ours: true,
        stat: isZh ? "67.5% 未见 · 调用降 46× · +6.5 pp" : "67.5% unseen · 46× calls · +6.5 pp",
        note: isZh ? "120 局未见测试反超每局重问（58.3%）且误伤减半；四档独立大脑实测将升级回报放大 +6.5 pp，并支持跨代退让与退役。" : "Beats per-episode re-query (58.3%) at half the damage and amplifies 4-tier upper upgrades by +6.5 pp across unseen tasks.",
      },
    ];

    let svg = cols
      .map((h, i) => `<text x="${cx[i]}" y="28" text-anchor="middle" class="svg-mono" font-size="10" font-weight="600" fill="${C.muted}">${esc(h)}</text>`)
      .join("");
    svg += `<line x1="20" y1="40" x2="800" y2="40" stroke="${C.axis}" />`;

    rows.forEach((r, idx) => {
      const y = 68 + idx * 38;
      const tipId = tips.register({
        title: r.name,
        pinLabel: isZh ? "已锁定" : "PINNED",
        rows: [
          ...cols.map((h, ci) => ({
            k: h,
            v: r.v[ci] === 2 ? (isZh ? "支持" : "Strong") : r.v[ci] === 1 ? (isZh ? "有限" : "Partial") : isZh ? "失效" : "Fails",
            accent: Boolean(r.ours),
          })),
          { k: isZh ? "已核验实测" : "Verified Data", v: r.stat, accent: true },
        ],
        note: r.note,
      });

      svg += `
        <g class="svg-hit" data-tip="${tipId}">
          ${r.ours ? `<rect x="16" y="${y - 19}" width="788" height="36" rx="6" fill="${C.accentSoft}" />` : `<rect x="16" y="${y - 19}" width="788" height="36" fill="transparent" />`}
          <text x="28" y="${y + 4}" font-size="12" font-weight="${r.ours ? 700 : 500}" fill="${r.ours ? C.accent : C.ink}">${esc(r.name)}</text>
          ${r.v
            .map((val, ci) => {
              const x = cx[ci];
              if (val === 2) return `<circle cx="${x}" cy="${y}" r="6.5" fill="${r.ours ? C.accent : C.sage}" />`;
              if (val === 1) return `<circle cx="${x}" cy="${y}" r="5.5" fill="${C.slateSoft}" stroke="${C.slate}" stroke-width="1.6" />`;
              return `<circle cx="${x}" cy="${y}" r="5" fill="#ffffff" stroke="${C.faint}" stroke-width="1.4" />`;
            })
            .join("")}
          ${idx < rows.length - 1 ? `<line x1="20" y1="${y + 19}" x2="800" y2="${y + 19}" stroke="${C.grid}" />` : ""}
        </g>
      `;
    });

    // Minimal legend
    svg += `
      <g transform="translate(28, 246)">
        <circle cx="5" cy="-3.5" r="5" fill="${C.accent}" />
        <text x="16" y="0" font-size="9.8" fill="${C.muted}">${esc(isZh ? "稳健支持" : "Robust")}</text>
        <circle cx="102" cy="-3.5" r="4.5" fill="${C.slateSoft}" stroke="${C.slate}" stroke-width="1.4" />
        <text x="113" y="0" font-size="9.8" fill="${C.muted}">${esc(isZh ? "有限" : "Partial")}</text>
        <circle cx="176" cy="-3.5" r="4.5" fill="#ffffff" stroke="${C.faint}" stroke-width="1.3" />
        <text x="187" y="0" font-size="9.8" fill="${C.muted}">${esc(isZh ? "易失效" : "Breaks")}</text>
      </g>
    `;

    return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Persistence Comparison">${svg}</svg>`;
  }

  // Tab A: Clean 3-Stage Bottom-Up Pipeline (820 x 244, ultra airy)
  const H = 244;
  const gaps = [
    {
      x: 20,
      color: C.slate,
      soft: C.slateSoft,
      num: isZh ? "Addressing Gap" : "Addressing",
      title: isZh ? "可调用性缺口" : "Addressing Gap",
      short: isZh ? "策略会做，但调不出来" : "Skill exists, prompt misses",
      pill: isZh ? "规范编译 · 多分支采样" : "Canonicalize & sample",
      metrics: [
        { k: isZh ? "同义改写 (0.45→3/7B)" : "Paraphrase (0.45→3/7B)", v: "0% → 66.7% / 50.0%" },
        { k: isZh ? "换目标 / L1 多分支" : "Target Swap / L1 Branch", v: "0.0% / 0.0 pp", accent: true },
      ],
      note: isZh
        ? "0.45B→3B/7B 扩尺改善了表层同义改写，但换目标全线 0.0%；多分支余量归属流匹配头（0.45B/3B），确定性 L1 7B 恒为 0.0 pp。"
        : "Scaling 0.45B→3B/7B helps lexical paraphrasing while target_swap stays 0.0%; multi-branch headroom belongs to flow heads (0.0 pp on L1 7B).",
    },
    {
      x: 288,
      color: C.accent,
      soft: C.accentSoft,
      num: isZh ? "Computation Gap" : "Computation",
      title: isZh ? "缺失计算缺口" : "Computation Gap",
      short: isZh ? "缺阶段记忆与接触判断" : "Lacks state & contact logic",
      pill: isZh ? "Runtime Reference 主场" : "Runtime Reference core",
      metrics: [
        { k: isZh ? "慢速/直立实测速度" : "Slow / Upright Speed", v: "~1.01×–1.05× (3B/7B)" },
        { k: isZh ? "解耦通道未见增益" : "Decoupled Unseen Gain", v: "+70.8 / +35.4 pp", accent: true },
      ],
      note: isZh
        ? "扩尺到 3B/7B 仍按原速执行慢速/直立指令；将物理调制拆出文本通道改走独立结构化通道，未见联合成功率跃升 +70.8 pp (pi0.5) / +35.4 pp (SmolVLA)。"
        : "Even 3B/7B models execute slow/upright prompts at ~1.01–1.05× speed; moving physical modulation to a decoupled channel lifts unseen joint SR +70.8 / +35.4 pp.",
    },
    {
      x: 556,
      color: C.sage,
      soft: C.sageSoft,
      num: isZh ? "Support Gap" : "Support",
      title: isZh ? "动作支撑缺口" : "Support Gap",
      short: isZh ? "落出底层运动分布" : "Outside policy manifold",
      pill: isZh ? "诚实止损 · 上报重规划" : "Halt & escalate honestly",
      metrics: [
        { k: isZh ? "联合重居中 (-20 cm)" : "Joint Recentering (-20 cm)", v: "-95.8% drift (+1.5 ms)", accent: true },
        { k: isZh ? "越界主动试探早停" : "Support-Limit Early Stop", v: "6.9× fewer wall hits", accent: true },
      ],
      note: isZh
        ? "固定几何层以 +1.5 ms 消除 pi0.5 95.8% 空间漂移（+16.6→+0.7 cm）；真正越界时，7B-VLA 主动试探早停将撞墙从 26.8 压降至 3.9 次/局。"
        : "Fixed joint recentering cuts pi0.5 OOD drift by 95.8% (+16.6→+0.7 cm) at +1.5 ms; on true support limits, early stop cuts wall hits 6.9× (26.8→3.9).",
    },
  ];

  let svg = `
    <text x="20" y="24" class="svg-mono" font-size="9.8" font-weight="600" fill="${C.muted}">${esc(
      isZh ? "BOTTOM-UP 诊断：先把冻结动作层 E 的失败拆成三类，再决定代码补什么" : "BOTTOM-UP DIAGNOSIS: SEPARATE FROZEN POLICY FAILURES BEFORE WRITING CODE"
    )}</text>
  `;

  gaps.forEach((g, i) => {
    const tipId = tips.register({
      title: g.title,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: isZh ? "端侧现状" : "Symptom", v: g.short },
        { k: isZh ? "接口职责" : "Code Role", v: g.pill, accent: i === 1 },
        ...g.metrics,
      ],
      note: g.note,
    });

    svg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="${g.x}" y="44" width="244" height="148" rx="8" fill="#ffffff" stroke="${g.color}" stroke-width="${i === 1 ? 1.8 : 1.2}" />
        <line x1="${g.x + 16}" y1="44" x2="${g.x + 228}" y2="44" stroke="${g.color}" stroke-width="3" />
        <text x="${g.x + 18}" y="70" class="svg-mono" font-size="9.5" font-weight="700" fill="${g.color}">${esc(g.num)}</text>
        <text x="${g.x + 18}" y="98" font-size="15" font-weight="700" fill="${C.ink}">${esc(g.title)}</text>
        <text x="${g.x + 18}" y="124" font-size="11.2" fill="${C.muted}">${esc(g.short)}</text>
        <rect x="${g.x + 18}" y="144" width="208" height="30" rx="15" fill="${g.soft}" />
        <text x="${g.x + 122}" y="163" text-anchor="middle" class="svg-mono" font-size="10" font-weight="600" fill="${g.color}">${esc(g.pill)}</text>
      </g>
    `;

    if (i < 2) {
      const ax = g.x + 248;
      svg += `<text x="${ax + 8}" y="122" text-anchor="middle" class="svg-mono" font-size="13" fill="${C.faint}">→</text>`;
    }
  });

  svg += `
    <text x="20" y="222" class="svg-mono" font-size="10" fill="${C.muted}">${esc(
      isZh ? "设计准则：哪里是端侧的计算短板，就在哪里补代码（悬浮各卡片查看三尺度与微调边界）。" : "Rule: program only the missing computation (hover each card for 3-scale & fine-tuning bounds)."
    )}</text>
  `;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bottom-Up Capability Gaps">${svg}</svg>`;
}

/* ============================================================================
 * 4. Figure 2: Dynamic Value of Experience (Clean 820 x 272)
 * ============================================================================ */
export function renderFig2DynamicValue(tips, { tab, lang }) {
  const isZh = lang === "zh";
  const W = 820;
  const H = 272;

  if (tab === "backbone") {
    const modTip = tips.register({
      title: isZh ? "模块化代码 + 回归测试 (RoboMME 1,600 局底座张力)" : "Modular Code + Regression Suite (RoboMME 1,600-ep Base)",
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: isZh ? "无记忆底座 E₀ (标称 / 粘滞)" : "Bare E₀ (Nom / Stiction)", v: "17.5% / 13.1% (96 ms)" },
        { k: isZh ? "原生记忆 E₁ (标称 / 粘滞)" : "Native-Mem E₁ (Nom / Stic)", v: "42.5% / 23.8% (-18.8 pp)", accent: true },
        { k: isZh ? "E₁ 延迟代价" : "E₁ Latency Tax", v: "415.6 ms (4.34× slower)" },
      ],
      note: isZh
        ? "A100 实测确认 E₁ 标称大涨 +25.0 pp 却在接触粘滞下骤降 -18.8 pp：留一回归重放可在零重训下退役冗余 C_mem、留住高频物理护栏 C_phys。"
        : "Verified on A100 (1,600 eps): E₁ jumps +25.0 pp nominally yet drops -18.8 pp under stiction — leave-one-out replay retires C_mem while keeping C_phys.",
    });

    const bbTip = tips.register({
      title: isZh ? "耦合黑盒分类器 (GBDT / MLP)" : "Entangled Black Box (GBDT / MLP)",
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: "val-GBDT (Nom / Stiction)", v: "18.8% / 15.6%" },
        { k: "val-MLP2 (Nom / Stiction)", v: "19.4% / 16.3%" },
        { k: isZh ? "跨底座困境" : "Upgrade Trap", v: isZh ? "全开干扰 E₁ / 全关失护" : "All-On hurts / All-Off unguarded", accent: true },
      ],
      note: isZh
        ? "A100 同特征基线仅略高于裸 E₀（17.5% / 13.1%）；且参数把记忆与物理逻辑耦合在一起，底座升级后不重训只能全开或全关。"
        : "Same-feature GBDT/MLP barely move above bare E₀ (17.5% / 13.1%) and entangle memory with physics, preventing zero-retrain modular retirement.",
    });

    return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Backbone Upgrade Retirement">
      <!-- Clean Header -->
      <text x="20" y="24" class="svg-mono" font-size="10" font-weight="600" fill="${C.muted}">${esc(
        isZh ? "同家族底座升级：无记忆 pi0.5 (E₀)  →  原生记忆 MME-VLA (E₁)" : "SAME-FAMILY UPGRADE: MEMORYLESS pi0.5 (E₀)  →  NATIVE-MEMORY MME-VLA (E₁)"
      )}</text>

      <!-- Row 1: Modular Code + Regression Suite -->
      <g class="svg-hit" data-tip="${modTip}">
        <rect x="20" y="44" width="780" height="94" rx="8" fill="#ffffff" stroke="${C.sage}" stroke-width="1.4" />
        <text x="38" y="72" font-size="13" font-weight="700" fill="${C.ink}">${esc(isZh ? "模块化运行时代码" : "Modular Runtime Code")}</text>
        <text x="38" y="94" class="svg-mono" font-size="9.8" fill="${C.sage}">${esc(isZh ? "回归测试逐条重放 · 零重训" : "Per-module test replay")}</text>

        <!-- C_mem retired pill -->
        <rect x="268" y="60" width="214" height="60" rx="7" fill="${C.card}" stroke="${C.faint}" stroke-dasharray="4 3" />
        <text x="286" y="84" class="svg-mono" font-size="11" font-weight="700" fill="${C.muted}">C_mem</text>
        <text x="286" y="104" font-size="10.5" fill="${C.muted}">${esc(isZh ? "已被原生记忆吸收" : "Absorbed by E₁")}</text>
        <rect x="412" y="72" width="58" height="22" rx="11" fill="rgba(20,20,19,0.1)" />
        <text x="441" y="86.5" text-anchor="middle" class="svg-mono" font-size="9" font-weight="700" fill="${C.body}">RETIRE</text>

        <!-- C_phys kept pill -->
        <rect x="502" y="60" width="278" height="60" rx="7" fill="${C.sageSoft}" stroke="${C.sage}" stroke-width="1.4" />
        <text x="520" y="84" class="svg-mono" font-size="11" font-weight="700" fill="${C.sage}">C_phys</text>
        <text x="520" y="104" font-size="10.5" fill="${C.ink}">${esc(isZh ? "高频接触扰动仍需保护" : "Physical guard still vital")}</text>
        <rect x="708" y="72" width="56" height="22" rx="11" fill="${C.sage}" />
        <text x="736" y="86.5" text-anchor="middle" class="svg-mono" font-size="9" font-weight="700" fill="#ffffff">KEEP</text>
      </g>

      <!-- Row 2: Monolithic Black Box -->
      <g class="svg-hit" data-tip="${bbTip}">
        <rect x="20" y="156" width="780" height="94" rx="8" fill="#ffffff" stroke="${C.accent}" stroke-opacity="0.65" stroke-width="1.2" />
        <text x="38" y="184" font-size="13" font-weight="700" fill="${C.ink}">${esc(isZh ? "非代码黑盒基线" : "Non-Code Black Box")}</text>
        <text x="38" y="206" class="svg-mono" font-size="9.8" fill="${C.accent}">${esc(isZh ? "参数耦合 · 无法局部拆离" : "Entangled weights")}</text>

        <rect x="268" y="176" width="166" height="54" rx="7" fill="rgba(20,20,19,0.06)" stroke="${C.ink}" stroke-opacity="0.24" />
        <text x="351" y="200" text-anchor="middle" class="svg-mono" font-size="10.5" font-weight="600" fill="${C.ink}">GBDT / MLP</text>
        <text x="351" y="218" text-anchor="middle" font-size="9.8" fill="${C.muted}">${esc(isZh ? "记忆 + 物理混在一起" : "memory + physics fused")}</text>

        <text x="454" y="208" text-anchor="middle" class="svg-mono" font-size="14" fill="${C.accent}">→</text>

        <rect x="476" y="172" width="144" height="62" rx="7" fill="${C.accentSoft}" stroke="${C.accent}" />
        <text x="548" y="196" text-anchor="middle" class="svg-mono" font-size="10" font-weight="700" fill="${C.accent}">${esc(isZh ? "全开：误伤" : "All-On: Hurts")}</text>
        <text x="548" y="216" text-anchor="middle" font-size="10" fill="${C.body}">${esc(isZh ? "旧逻辑干扰强底座" : "Stale logic clashes")}</text>

        <rect x="636" y="172" width="144" height="62" rx="7" fill="${C.accentSoft}" stroke="${C.accent}" />
        <text x="708" y="196" text-anchor="middle" class="svg-mono" font-size="10" font-weight="700" fill="${C.accent}">${esc(isZh ? "全关：失护" : "All-Off: Exposed")}</text>
        <text x="708" y="216" text-anchor="middle" font-size="10" fill="${C.body}">${esc(isZh ? "物理护栏一并丢掉" : "Drops safety guards")}</text>
      </g>
    </svg>`;
  }

  // Tab A: Upper Brain Upgrade U0 -> U1 (Left: Verified 4-tier independent upgrade plot; Right: Regression-gated abstention)
  const tierPoints = [
    {
      label: "Qwen-3B",
      fullName: "Qwen2.5-VL-3B",
      q: 62.5,
      qFrac: "20/32",
      c0: 47.7,
      c1: 64.5,
      bandX: 68,
      bandW: 88,
      synergy: isZh ? "基准起点 (+16.8 pp 截距)" : "Baseline (+16.8 pp offset)",
      note: isZh
        ? "最弱独立多模态上层（未参与开发）：即使起点已高，更关键的是向右升级时 C₁ 的斜率。"
        : "Weakest independent upper model (disjoint from U_dev): sets the baseline for measuring upgrade slope.",
    },
    {
      label: "Lite",
      fullName: "Gemini 3.5 Flash-Lite",
      q: 90.6,
      qFrac: "29/32",
      c0: 52.0,
      c1: 73.8,
      bandX: 256,
      bandW: 60,
      synergy: isZh ? "+5.1 pp [+3.3, +6.8]" : "+5.1 pp [+3.3, +6.8]",
      note: isZh
        ? "上层准确率从 62.5% 升至 90.6%：C₀ 仅多收 +4.3 pp，修订后 C₁ 多收 +9.3 pp。"
        : "As upper accuracy climbs from 62.5% to 90.6%, C₀ converts +4.3 pp while revised C₁ converts +9.3 pp.",
    },
    {
      label: "Flash / Neon",
      fullName: "Gemini 3.8 Flash & 4 Neon",
      q: 96.9,
      qFrac: "31/32, tied",
      c0: 52.7,
      c1: 76.0,
      bandX: 316,
      bandW: 78,
      synergy: isZh ? "+6.5 pp [+4.3, +8.5]" : "+6.5 pp [+4.3, +8.5]",
      note: isZh
        ? "Qwen→3.8-Flash/4-Neon 升级回报从 +5.1 放大至 +11.6 pp；SmolVLA-0.45B（1,152 局）同样复现 +7.2 pp [+5.2, +9.1] 净协同。"
        : "Upgrade gain doubles from +5.1 to +11.6 pp; SmolVLA-0.45B (1,152 eps) replicates +7.2 pp [+5.2, +9.1] synergy.",
    },
  ];

  // Plot geometry inside Left Panel (x=20..400, y=16..256)
  const px0 = 66;
  const px1 = 374;
  const py0 = 64;
  const py1 = 208;
  const xMap = (q) => px0 + ((q - 56) / 46) * (px1 - px0);
  const yMap = (sr) => py1 - ((sr - 40) / 45) * (py1 - py0);

  const c1Coords = tierPoints.map((p) => ({ ...p, x: xMap(p.q), y: yMap(p.c1) }));
  const c0Coords = tierPoints.map((p) => ({ ...p, x: xMap(p.q), y: yMap(p.c0) }));

  const wedgePoly = [
    ...c1Coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`),
    ...[...c0Coords].reverse().map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`),
  ].join(" ");

  const c1Line = c1Coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const c0Line = c0Coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  const slopeTip = tips.register({
    title: isZh ? "实测 · 四档独立上层升级斜率 (pi0.5-3B)" : "Verified · 4-Tier Independent Upgrade Slope",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "精确分解" : "Identity", v: "G(C) = E[Δq]·E[D] + Cov(Δq, D)" },
      { k: isZh ? "杠杆斜率 D" : "Leverage Slope D", v: "0.344 (C₀) → 0.591 (C₁)", accent: true },
      { k: isZh ? "升级净增益" : "Upgrade Gain", v: "+5.1 → +11.6 pp (+6.5 pp)", accent: true },
      { k: isZh ? "多余干预 / 错意图伤" : "Excess / Wrong Harm", v: "-77% / -56%" },
    ],
    note: isZh
      ? "1,152 局零泄漏闭环（32 道未见工位题，上层模型与开发模型完全独立）；SmolVLA-0.45B 同步复现 +7.2 pp 净放大。移到各模型列可查看单档明细。"
      : "1,152 zero-leak eps across 32 unseen work orders with 4 disjoint upper models; SmolVLA-0.45B replicates +7.2 pp synergy. Hover any model column for per-tier data.",
  });

  const pointHitsSvg = tierPoints
    .map((p, idx) => {
      const pTip = tips.register({
        title: `${p.fullName} (q = ${p.q}%)`,
        pinLabel: isZh ? "已锁定" : "PINNED",
        rows: [
          { k: isZh ? "独立上层准确率 q_U" : "Upper Accuracy q_U", v: `${p.q}% (${p.qFrac})` },
          { k: isZh ? "旧接口 C₀ 成功率" : "Baseline C₀ Joint SR", v: `${p.c0.toFixed(1)}%` },
          { k: isZh ? "修订接口 C₁ 成功率" : "Revised C₁ Joint SR", v: `${p.c1.toFixed(1)}%`, accent: true },
          { k: isZh ? "相对 Qwen 净协同" : "Synergy vs Qwen", v: p.synergy, accent: idx > 0 },
        ],
        note: p.note,
      });
      const x = xMap(p.q);
      const y1 = yMap(p.c1);
      const y0 = yMap(p.c0);
      return `
        <g class="svg-tier-hit" data-tip="${pTip}">
          <rect class="tier-band" x="${p.bandX}" y="58" width="${p.bandW}" height="172" rx="6" />
          <line class="tier-guide" x1="${x.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y0.toFixed(1)}" stroke="${C.accent}" stroke-opacity="0.24" stroke-dasharray="2 2" />
          <circle cx="${x.toFixed(1)}" cy="${y0.toFixed(1)}" r="3.6" fill="#ffffff" stroke="${C.muted}" stroke-width="1.8" />
          <circle cx="${x.toFixed(1)}" cy="${y1.toFixed(1)}" r="4.4" fill="${C.accent}" stroke="#ffffff" stroke-width="1.2" />
        </g>
      `;
    })
    .join("");

  const yTicksSvg = [45, 60, 75]
    .map((v) => {
      const y = yMap(v);
      return `
        <line x1="${px0}" y1="${y.toFixed(1)}" x2="${px1}" y2="${y.toFixed(1)}" stroke="${C.grid}" />
        <text x="${px0 - 7}" y="${(y + 3).toFixed(1)}" text-anchor="end" class="svg-mono" font-size="8.8" fill="${C.faint}">${v}%</text>
      `;
    })
    .join("");

  const gateTip = tips.register({
    title: isZh ? "盲迁过干预 vs. 回归测试自动退让" : "Blind Transfer vs. Regression-Gated Abstention",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "反例修订 C₁" : "Revised C₁", v: isZh ? "67.5% vs 重问 58.3% (调用降 46×)" : "67.5% vs 58.3% (46× fewer calls)", accent: true },
      { k: isZh ? "盲迁弱脑规则" : "Blind Transfer", v: isZh ? "激进兜底打断强脑规划" : "Aggressive rules interrupt U₁" },
      { k: isZh ? "测试门控退让" : "Test-Gated", v: isZh ? "冲突规则自动沉默，护栏保留" : "Conflicts abstain, safety stays", accent: true },
    ],
    note: isZh
      ? "不按模型名字硬写触发上限，由同一套活反例回归测试在接入新大脑时逐条留一重放，自动裁决每条规则该留还是该退。"
      : "No hardcoded caps per model name; leave-one-out replay on the living regression suite decides which rules stay active.",
  });

  const q0x = xMap(62.5);
  const q1x = xMap(90.6);
  const q2x = xMap(96.9);

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Upper Brain Upgrade and Abstention">
    <!-- Left Panel: Verified 4-Tier Independent Upgrade Plot -->
    <g>
      <g class="svg-hit" data-tip="${slopeTip}">
        <rect x="20" y="16" width="380" height="240" rx="8" fill="#ffffff" stroke="${C.grid}" />
        <text x="36" y="40" font-size="12.2" font-weight="700" fill="${C.ink}">${esc(isZh ? "A · 实测换脑回报斜率 (pi0.5-3B)" : "A · Verified Upgrade Slope (pi0.5-3B)")}</text>
        <rect x="292" y="26" width="94" height="20" rx="10" fill="${C.accentSoft}" />
        <text x="339" y="39.5" text-anchor="middle" class="svg-mono" font-size="8.8" font-weight="700" fill="${C.accent}">${esc(isZh ? "+6.5 pp 净放大" : "+6.5 pp synergy")}</text>

        ${yTicksSvg}
        <line x1="${px0}" y1="${py1}" x2="${px1}" y2="${py1}" stroke="${C.axis}" stroke-width="1.2" />
        <line x1="${px0}" y1="${py0}" x2="${px0}" y2="${py1}" stroke="${C.axis}" stroke-width="1.2" />

        <!-- Shaded gain wedge -->
        <polygon points="${wedgePoly}" fill="${C.accentSoft}" />
        <polyline points="${c0Line}" fill="none" stroke="${C.muted}" stroke-width="1.9" stroke-dasharray="5 4" />
        <polyline points="${c1Line}" fill="none" stroke="${C.accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Minimal direct data labels (zero overlap) -->
        <text x="${q0x.toFixed(1)}" y="${(yMap(64.5) - 9).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="8.8" font-weight="600" fill="${C.accent}">64.5%</text>
        <text x="${(q2x + 7).toFixed(1)}" y="${(yMap(76.0) + 3).toFixed(1)}" text-anchor="start" class="svg-mono" font-size="8.8" font-weight="700" fill="${C.accent}">76.0%</text>
        <text x="${q0x.toFixed(1)}" y="${(yMap(47.7) + 14).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="8.6" fill="${C.muted}">47.7%</text>
        <text x="${(q2x + 7).toFixed(1)}" y="${(yMap(52.7) + 3).toFixed(1)}" text-anchor="start" class="svg-mono" font-size="8.6" fill="${C.muted}">52.7%</text>

        <text x="${(xMap(79)).toFixed(1)}" y="${(yMap(76.5)).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="9.2" font-weight="700" fill="${C.accent}">${esc(isZh ? "修订 C₁ (D=0.59)" : "Revised C₁ (D=0.59)")}</text>
        <text x="${(xMap(79)).toFixed(1)}" y="${(yMap(44.2)).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="9" fill="${C.muted}">${esc(isZh ? "旧接口 C₀ (D=0.34)" : "Baseline C₀ (D=0.34)")}</text>

        <!-- Clean model tier ticks -->
        <line x1="${q0x.toFixed(1)}" y1="${py1}" x2="${q0x.toFixed(1)}" y2="${py1 + 4}" stroke="${C.axis}" />
        <line x1="${q1x.toFixed(1)}" y1="${py1}" x2="${q1x.toFixed(1)}" y2="${py1 + 4}" stroke="${C.axis}" />
        <line x1="${q2x.toFixed(1)}" y1="${py1}" x2="${q2x.toFixed(1)}" y2="${py1 + 4}" stroke="${C.axis}" />
        <text x="${q0x.toFixed(1)}" y="224" text-anchor="middle" class="svg-mono" font-size="8.4" fill="${C.muted}">Qwen-3B</text>
        <text x="${(q1x - 4).toFixed(1)}" y="224" text-anchor="end" class="svg-mono" font-size="8.4" fill="${C.muted}">Lite</text>
        <text x="${(q2x + 18).toFixed(1)}" y="224" text-anchor="middle" class="svg-mono" font-size="8.4" fill="${C.ink}">Flash / Neon</text>
        <text x="218" y="244" text-anchor="middle" class="svg-mono" font-size="8.6" fill="${C.faint}">${esc(isZh ? "独立上层准确率 q_U (62.5% → 96.9%)" : "Independent Upper Accuracy q_U (62.5% → 96.9%)")}</text>
      </g>
      ${pointHitsSvg}
    </g>

    <!-- Right Panel: Clean 2-Row Fate Comparison -->
    <g class="svg-hit" data-tip="${gateTip}">
      <rect x="420" y="16" width="380" height="240" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="438" y="40" font-size="12.2" font-weight="700" fill="${C.ink}">${esc(isZh ? "B · 弱脑规则迁给强脑时" : "B · Weak-Brain Rules on Strong U₁")}</text>

      <!-- Blind transfer -->
      <rect x="438" y="62" width="344" height="78" rx="7" fill="${C.accentSoft}" stroke="${C.accent}" />
      <text x="454" y="86" class="svg-mono" font-size="9.8" font-weight="700" fill="${C.accent}">${esc(isZh ? "盲迁（无门控）" : "Blind Transfer")}</text>
      <text x="454" y="114" font-size="11.2" fill="${C.ink}">${esc(isZh ? "强脑原规划" : "U₁ Plan")}<tspan dx="6" fill="${C.accent}" font-weight="700">✕</tspan><tspan dx="6">${esc(isZh ? "激进旧规则提前接管 → 误伤" : "Old rule interrupts → Regression")}</tspan></text>

      <!-- Regression-gated -->
      <rect x="438" y="156" width="344" height="82" rx="7" fill="${C.sageSoft}" stroke="${C.sage}" stroke-width="1.4" />
      <text x="454" y="180" class="svg-mono" font-size="9.8" font-weight="700" fill="${C.sage}">${esc(isZh ? "回归测试门控（自动退让）" : "Test-Gated Abstention")}</text>
      <rect x="454" y="194" width="144" height="28" rx="14" fill="${C.sage}" />
      <text x="526" y="211.5" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="700" fill="#ffffff">${esc(isZh ? "物理护栏 · 保留" : "Safety · KEEP")}</text>
      <rect x="610" y="194" width="156" height="28" rx="14" fill="#ffffff" stroke="${C.sage}" stroke-dasharray="3 2" />
      <text x="688" y="211.5" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.sage}">${esc(isZh ? "激进代跑 · 沉默" : "Takeover · ABSTAIN")}</text>
    </g>
  </svg>`;
}

/* ============================================================================
 * 5. Figure 3: Clean Proportional Spectrum Bar (820 x 204, zero card clutter)
 * ============================================================================ */
export function renderFig3CodeNeuralBoundary(tips, { regime, lang }) {
  const isZh = lang === "zh";
  const W = 820;
  const H = 204;

  const REGIMES = {
    whitebox: {
      shares: [10, 22, 58, 10],
      roles: isZh ? ["辅助", "常驻", "主导", "边缘"] : ["Minor", "Active", "Primary", "Minimal"],
      line: isZh
        ? "白盒仿真 + 低维物理状态：编译原子基元 C_act 可接管绝大部分闭环（呼应纯代码启发式学习）。"
        : "White-box low-dim state: compiled pure-code reflexes (C_act) carry most of the loop.",
    },
    hybrid: {
      shares: [22, 24, 14, 40],
      roles: isZh ? ["活跃", "常驻", "子段接管", "主导"] : ["Active", "Core Guard", "Subphases", "Primary"],
      line: isZh
        ? "开放世界原始 RGB（CaSE）：神经层 E 负责开放视觉抓放，三级代码补齐记忆、物理护栏与精确子段。"
        : "Privilege-free open RGB (CaSE): neural E handles open grasping; code supplies state, safety & atomic steps.",
    },
    future: {
      shares: [8, 22, 12, 58],
      roles: isZh ? ["自动退役", "常驻", "精简保留", "扩张主导"] : ["Retiring", "Core Guard", "Selective", "Expanding"],
      line: isZh
        ? "更强未来底座（E₁+）：代码库随回归测试自动变薄（退役 C_mem），同时保留 20 Hz 物理护栏。"
        : "Stronger future E₁+: runtime library shrinks as tests retire C_mem while keeping 20 Hz safety guards.",
    },
  };

  const reg = REGIMES[regime] || REGIMES.hybrid;
  const items = [
    {
      key: "C_mem",
      short: isZh ? "状态机记忆" : "Stateful memory",
      color: C.slate,
      soft: C.slateSoft,
      note: isZh ? "跨步计数与阶段切换；底座获得原生记忆后自动退役。" : "Counting & phase FSM; retired once E gains native memory.",
    },
    {
      key: "C_phys",
      short: isZh ? "20 Hz 物理护栏与试探" : "20 Hz guard & probing",
      color: C.accent,
      soft: C.accentSoft,
      note: isZh
        ? "滞后补偿、静摩擦突破、隐藏接触主动试探与证伪回滚；在 7B-VLA 8,192 局实测中将接触卡阻由 0% 破零至 11.1%、越界撞墙直降 6.9×，跨代常驻。"
        : "Lag, stiction, hidden-contact probing & rollback; breaks 7B-VLA contact_jam from 0% to 11.1% and cuts wall hits 6.9× across 8,192 eps.",
    },
    {
      key: "C_act",
      short: isZh ? "编译原子基元" : "Atomic primitives",
      color: C.ochre,
      soft: C.ochreSoft,
      note: isZh ? "定时按键、周期摆动、复位与卡阻脱困等低维子段直接出动作，做完交回 E。" : "Fast pure-code subphases (timed presses, swings, resets, unjam), handing back to E.",
    },
    {
      key: "Neural E",
      short: isZh ? "开放视觉运动先验" : "Open RGB motor prior",
      color: C.sage,
      soft: C.sageSoft,
      note: isZh ? "承担高维非结构化原始 RGB 抓放与连续动作先验。" : "Handles unstructured multi-view RGB grasping and continuous priors.",
    },
  ];

  const barX = 24;
  const barW = 772;
  let curX = barX;
  let barSvg = "";
  let legendSvg = "";

  items.forEach((b, i) => {
    const pct = reg.shares[i];
    const roleLabel = reg.roles[i];
    const w = (pct / 100) * barW;
    const tipId = tips.register({
      title: `${b.key} · ${b.short}`,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [{ k: isZh ? "概念分工" : "Illustrative Role", v: roleLabel, accent: b.key === "C_phys" || b.key === "Neural E" }],
      note: b.note,
    });

    barSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="${curX.toFixed(1)}" y="54" width="${Math.max(6, w - 4).toFixed(1)}" height="52" rx="6" fill="${b.soft}" stroke="${b.color}" stroke-width="1.5" />
        <text x="${(curX + w / 2).toFixed(1)}" y="${w > 88 ? 77 : 84}" text-anchor="middle" class="svg-mono" font-size="${w > 64 ? 11 : 9.2}" font-weight="700" fill="${b.color}">${esc(b.key)}</text>
        ${w > 88 ? `<text x="${(curX + w / 2).toFixed(1)}" y="95" text-anchor="middle" class="svg-mono" font-size="9.2" fill="${C.body}">${esc(roleLabel)}</text>` : ""}
      </g>
    `;

    const lx = 24 + i * 194;
    legendSvg += `
      <g class="svg-hit" data-tip="${tipId}" transform="translate(${lx}, 134)">
        <rect x="0" y="-9" width="10" height="10" rx="2.5" fill="${b.soft}" stroke="${b.color}" stroke-width="1.4" />
        <text x="16" y="0" class="svg-mono" font-size="10" font-weight="700" fill="${C.ink}">${esc(b.key)}</text>
        <text x="16" y="15" font-size="10" fill="${C.muted}">${esc(b.short)}</text>
      </g>
    `;

    curX += w;
  });

  const codeEndX = barX + ((reg.shares[0] + reg.shares[1] + reg.shares[2]) / 100) * barW;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dynamic Code and Neural Spectrum">
    <path d="M ${barX} 44 L ${barX} 37 L ${(codeEndX - 5).toFixed(1)} 37 L ${(codeEndX - 5).toFixed(1)} 44" fill="none" stroke="${C.accent}" stroke-width="1.3" />
    <text x="${((barX + codeEndX) / 2).toFixed(1)}" y="29" text-anchor="middle" class="svg-mono" font-size="9.8" font-weight="600" fill="${C.accent}">${esc(
      isZh ? "运行时代码谱系 C" : "Runtime Code Spectrum C"
    )}</text>

    <path d="M ${(codeEndX + 2).toFixed(1)} 44 L ${(codeEndX + 2).toFixed(1)} 37 L ${barX + barW} 37 L ${barX + barW} 44" fill="none" stroke="${C.sage}" stroke-width="1.3" />
    <text x="${((codeEndX + barX + barW) / 2).toFixed(1)}" y="29" text-anchor="middle" class="svg-mono" font-size="9.8" font-weight="600" fill="${C.sage}">${esc(
      isZh ? "冻结神经层 E" : "Neural E"
    )}</text>

    ${barSvg}
    ${legendSvg}

    <line x1="24" y1="164" x2="796" y2="164" stroke="${C.grid}" />
    <text x="24" y="187" font-size="11" fill="${C.ink}">${esc(reg.line)}</text>
  </svg>`;
}

/* ============================================================================
 * 5B. Figure 4: Interactive Hidden-Contact Active Probing Diagram (820 x 264)
 * ============================================================================ */
export function renderFig4ActiveProbing(tips, { fault, lang }) {
  const isZh = lang === "zh";
  const W = 820;
  const H = 264;

  const FAULTS = {
    stiff: {
      physTitle: isZh ? "隐藏物理 · 孔壁高接触摩擦" : "Hidden Physics · Stiff Hole Friction",
      sigText: isZh ? "信号：高轴向阻力 + 顺应可进 (Δz > 0)" : "Signal: high axial force + yielding (Δz > 0)",
      passiveA: isZh ? "初帧一致，分不清摩擦还是堵孔" : "Identical frame; cannot tell fit vs. wall",
      passiveB: isZh ? "要么原地卡死，要么过早误止损" : "Stalls in place or aborts prematurely",
      probe1: isZh ? "20 Hz 小步轴向试探" : "20 Hz bounded push",
      probe2: isZh ? "测得阻力高但仍有净进给" : "High load, positive Δz",
      probe3: isZh ? "本地顺应稳推入孔（0 次上云）" : "Push steadily (0 cloud calls)",
      outcomeCol: C.sage,
      outcomeSoft: C.sageSoft,
      tipRows: [
        { k: isZh ? "接触前视觉差" : "Pre-contact ΔRGB", v: "0.0 (zero shortcut)" },
        { k: isZh ? "净外力与位移" : "Force & Advance", v: isZh ? "阻力升 · Δz > 0 顺应可进" : "High load · Δz > 0 yields" },
        { k: isZh ? "端侧处置" : "Local Action", v: isZh ? "本地顺应推进，不打扰上层" : "Compliant push, 0 escalations", accent: true },
      ],
    },
    jam: {
      physTitle: isZh ? "隐藏物理 · 未知方向 3–5 mm 孔缘偏心" : "Hidden Physics · Unknown 3–5 mm Rim Offset",
      sigText: isZh ? "信号：非对称高侧向力 + 零进给 (Δz ≈ 0)" : "Signal: asymmetric lateral force + Δz ≈ 0",
      passiveA: isZh ? "盲区遮挡，固定三选一枚举方向全错" : "Occluded rim; fixed 3-way enum misses",
      passiveB: isZh ? "反复盲撞孔缘或原地死循环" : "Bangs rim repeatedly or loops",
      probe1: isZh ? "20 Hz 有界顺应试探" : "20 Hz bounded probe",
      probe2: isZh ? "偏心卡阻，本地默认兜不住" : "Rim jam exceeds default",
      probe3: isZh ? "传 4 字段纯客观包 → 热加载寻孔补丁" : "4-field pack → stateful search patch",
      outcomeCol: C.accent,
      outcomeSoft: C.accentSoft,
      tipRows: [
        { k: isZh ? "接触前视觉差" : "Pre-contact ΔRGB", v: "0.0 (zero shortcut)" },
        { k: isZh ? "为何击败枚举" : "Why Enum Fails", v: isZh ? "测试集偏心方向完全未见" : "Unseen offset angles at test" },
        { k: isZh ? "上下层交接" : "Escalation", v: isZh ? "仅传 4 字段客观包 → 热加载补丁" : "4-field pack → hot-load patch", accent: true },
      ],
    },
    blocked: {
      physTitle: isZh ? "隐藏物理 · 孔内刚性挡板堵死" : "Hidden Physics · Internal Blocked Hole",
      sigText: isZh ? "信号：全方向高阻 + 零进给 (Δz = 0)" : "Signal: omnidirectional load + Δz = 0",
      passiveA: isZh ? "相机看不见内部挡板，策略持续加力" : "Hidden baffle; policy keeps pushing",
      passiveB: isZh ? "反复撞墙（实测可达 26.8 次/局）" : "Repeated wall hits (up to 26.8/ep)",
      probe1: isZh ? "20 Hz 低风险多向试探" : "20 Hz low-risk probe",
      probe2: isZh ? "全向高阻且进给严格归零" : "All-dir resistance, Δz = 0",
      probe3: isZh ? "诚实早停安全止损（撞墙降 6.9×）" : "Halt safely (6.9× fewer hits)",
      outcomeCol: C.sage,
      outcomeSoft: C.sageSoft,
      tipRows: [
        { k: isZh ? "接触前视觉差" : "Pre-contact ΔRGB", v: "0.0 (zero shortcut)" },
        { k: isZh ? "试探因果证据" : "Causal Evidence", v: isZh ? "全向高阻 + 零进给" : "Omnidirectional load, 0 advance" },
        { k: isZh ? "实测安全效果" : "Verified Safety", v: isZh ? "早停止损 · 撞墙降 6.9×" : "Early halt · 6.9× fewer hits", accent: true },
      ],
    },
  };

  const f = FAULTS[fault] || FAULTS.jam;
  const tipId = tips.register({
    title: f.physTitle,
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: f.tipRows,
    note: isZh
      ? "本地消化 20 Hz 脏遥测，上行包只传客观物理增量、严禁预写命名病因剧透；在线救场记录直接沉淀为下游五工具写作护栏的真实原料。"
      : "Noisy 20 Hz telemetry is digested locally; upward packs carry only objective deltas without pre-baked fault labels, and logged rescues seed the 5-tool authoring harness.",
  });

  // Physical cross-section geometry inside Left Panel (x=16..344, y=14..250)
  // Hole centered around cx=180; peg shifts right by +14px in `jam`
  const pegShiftX = fault === "jam" ? 15 : 0;
  const pegBottomY = fault === "stiff" ? 168 : 146;
  const pegX = 166 + pegShiftX;

  let faultOverlay = "";
  if (fault === "stiff") {
    faultOverlay = `
      <!-- High friction ticks along inner hole walls -->
      <line x1="158" y1="152" x2="164" y2="156" stroke="${C.accent}" stroke-width="1.5" />
      <line x1="158" y1="162" x2="164" y2="166" stroke="${C.accent}" stroke-width="1.5" />
      <line x1="202" y1="152" x2="196" y2="156" stroke="${C.accent}" stroke-width="1.5" />
      <line x1="202" y1="162" x2="196" y2="166" stroke="${C.accent}" stroke-width="1.5" />
      <!-- Downward probe + yielding advance -->
      <line x1="180" y1="173" x2="180" y2="195" stroke="${C.sage}" stroke-width="2" />
      <polygon points="180,199 175.5,191 184.5,191" fill="${C.sage}" />
      <text x="192" y="191" class="svg-mono" font-size="9" font-weight="700" fill="${C.sage}">Δz &gt; 0</text>
      <!-- Opposing friction vector -->
      <line x1="136" y1="162" x2="136" y2="138" stroke="${C.accent}" stroke-width="1.6" />
      <polygon points="136,133 132,141 140,141" fill="${C.accent}" />
      <text x="128" y="154" text-anchor="end" class="svg-mono" font-size="8.6" fill="${C.accent}">||F||</text>
    `;
  } else if (fault === "jam") {
    faultOverlay = `
      <!-- Blind-spot contact circle at offset rim -->
      <circle cx="204" cy="147" r="14" fill="${C.accentSoft}" stroke="${C.accent}" stroke-dasharray="3 2" stroke-width="1.2" />
      <text x="226" y="142" class="svg-mono" font-size="8.5" font-weight="700" fill="${C.accent}">${esc(isZh ? "盲区偏心" : "Rim jam")}</text>
      <text x="226" y="154" class="svg-mono" font-size="8.2" fill="${C.muted}">3–5 mm</text>
      <!-- Lateral compliance search arrow -->
      <path d="M 195 130 C 186 122, 178 122, 170 130" fill="none" stroke="${C.accent}" stroke-width="1.7" stroke-dasharray="3 2" />
      <polygon points="167,132 175,131 171,125" fill="${C.accent}" />
      <text x="136" y="129" text-anchor="end" class="svg-mono" font-size="8.4" fill="${C.accent}">${esc(isZh ? "顺应寻孔" : "Search")}</text>
      <!-- Zero advance marker with clean white pill mask -->
      <rect x="142" y="173" width="76" height="15" rx="7.5" fill="#ffffff" fill-opacity="0.94" />
      <text x="180" y="183.5" text-anchor="middle" class="svg-mono" font-size="8.4" font-weight="700" fill="${C.accent}">Δz ≈ 0 · F_lat ↑</text>
    `;
  } else {
    faultOverlay = `
      <!-- Hidden rigid baffle inside hole -->
      <rect x="160" y="164" width="40" height="10" rx="1.5" fill="${C.accent}" fill-opacity="0.28" stroke="${C.accent}" stroke-width="1.4" />
      <line x1="164" y1="164" x2="172" y2="174" stroke="${C.accent}" stroke-width="1.1" />
      <line x1="176" y1="164" x2="184" y2="174" stroke="${C.accent}" stroke-width="1.1" />
      <line x1="188" y1="164" x2="196" y2="174" stroke="${C.accent}" stroke-width="1.1" />
      <text x="226" y="172" class="svg-mono" font-size="8.5" font-weight="700" fill="${C.accent}">${esc(isZh ? "内部挡板" : "Hidden wall")}</text>
      <!-- Omnidirectional resistance -->
      <line x1="138" y1="162" x2="138" y2="132" stroke="${C.accent}" stroke-width="1.9" />
      <polygon points="138,127 133.5,135 142.5,135" fill="${C.accent}" />
      <text x="130" y="148" text-anchor="end" class="svg-mono" font-size="8.8" font-weight="700" fill="${C.accent}">||F|| ↑↑</text>
      <text x="180" y="193" text-anchor="middle" class="svg-mono" font-size="8.8" font-weight="700" fill="${C.sage}">Δz = 0 → STOP</text>
    `;
  }

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hidden-Contact Active Probing">
    <!-- Left Panel: Physical Cross-Section -->
    <g class="svg-hit" data-tip="${tipId}">
      <rect x="14" y="12" width="328" height="240" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="30" y="34" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(f.physTitle)}</text>
      <text x="30" y="51" class="svg-mono" font-size="8.4" fill="${C.muted}">${esc(
        isZh ? "接触前 RGB 与本体完全一致（零视觉捷径）" : "Identical pre-contact RGB & proprio (0 shortcut)"
      )}</text>

      <!-- Gripper + Peg -->
      <rect x="${pegX - 8}" y="66" width="8" height="24" rx="2" fill="${C.slate}" fill-opacity="0.35" stroke="${C.slate}" stroke-width="1.1" />
      <rect x="${pegX + 28}" y="66" width="8" height="24" rx="2" fill="${C.slate}" fill-opacity="0.35" stroke="${C.slate}" stroke-width="1.1" />
      <rect x="${pegX}" y="70" width="28" height="${pegBottomY - 70}" rx="3" fill="#ffffff" stroke="${C.ink}" stroke-width="1.6" />
      <text x="${pegX + 14}" y="106" text-anchor="middle" class="svg-mono" font-size="8.5" font-weight="600" fill="${C.body}">Peg</text>

      <!-- Box + Tight Hole Cavity -->
      <path d="M 102 148 L 158 148 L 158 202 L 202 202 L 202 148 L 258 148 L 258 214 L 102 214 Z" fill="${C.card}" stroke="${C.body}" stroke-width="1.4" />
      <line x1="158" y1="148" x2="202" y2="148" stroke="${C.faint}" stroke-dasharray="3 2" stroke-width="1" />

      ${faultOverlay}

      <!-- Live Signal Readout Pill -->
      <rect x="28" y="222" width="300" height="20" rx="10" fill="${f.outcomeSoft}" />
      <text x="178" y="235.5" text-anchor="middle" class="svg-mono" font-size="8.6" font-weight="600" fill="${f.outcomeCol}">${esc(f.sigText)}</text>
    </g>

    <!-- Right Panel: Reaction Comparison -->
    <g class="svg-hit" data-tip="${tipId}">
      <rect x="358" y="12" width="448" height="240" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="376" y="34" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(
        isZh ? "同一受阻瞬间的两种处置链路" : "Two Responses From the Same Stalled Frame"
      )}</text>

      <!-- Top track: Passive / Fixed Enum -->
      <rect x="374" y="50" width="416" height="74" rx="7" fill="${C.card}" stroke="${C.grid}" />
      <text x="388" y="70" class="svg-mono" font-size="8.8" font-weight="700" fill="${C.muted}">${esc(
        isZh ? "被动等待 / 固定三选一枚举" : "PASSIVE WAIT / FIXED 3-WAY ENUM"
      )}</text>
      <rect x="388" y="80" width="186" height="32" rx="5" fill="#ffffff" stroke="${C.grid}" />
      <text x="481" y="99.5" text-anchor="middle" font-size="9.6" fill="${C.body}">${esc(f.passiveA)}</text>
      <text x="586" y="100" text-anchor="middle" class="svg-mono" font-size="12" fill="${C.accent}">→</text>
      <rect x="598" y="80" width="178" height="32" rx="5" fill="${C.accentSoft}" stroke="${C.accent}" stroke-opacity="0.5" />
      <text x="687" y="99.5" text-anchor="middle" font-size="9.6" font-weight="600" fill="${C.accent}">${esc(f.passiveB)}</text>

      <!-- Bottom track: 20 Hz Active Probe + Causal Escalation -->
      <rect x="374" y="136" width="416" height="104" rx="7" fill="${f.outcomeSoft}" stroke="${f.outcomeCol}" stroke-width="1.3" />
      <text x="388" y="156" class="svg-mono" font-size="8.8" font-weight="700" fill="${f.outcomeCol}">${esc(
        isZh ? "20 Hz 主动试探 + 最小因果闭环（共享同一窄端口）" : "20 HZ ACTIVE PROBE + MINIMAL CAUSAL LOOP"
      )}</text>

      <rect x="388" y="168" width="114" height="36" rx="5" fill="#ffffff" stroke="${f.outcomeCol}" stroke-opacity="0.55" />
      <text x="445" y="189.5" text-anchor="middle" font-size="9.5" font-weight="600" fill="${C.ink}">${esc(f.probe1)}</text>
      <text x="512" y="190" text-anchor="middle" class="svg-mono" font-size="11.5" fill="${f.outcomeCol}">→</text>

      <rect x="522" y="168" width="118" height="36" rx="5" fill="#ffffff" stroke="${f.outcomeCol}" stroke-opacity="0.55" />
      <text x="581" y="189.5" text-anchor="middle" font-size="9.3" font-weight="600" fill="${C.ink}">${esc(f.probe2)}</text>
      <text x="650" y="190" text-anchor="middle" class="svg-mono" font-size="11.5" fill="${f.outcomeCol}">→</text>

      <rect x="660" y="168" width="118" height="36" rx="5" fill="${f.outcomeCol}" />
      <text x="719" y="189.5" text-anchor="middle" font-size="9.1" font-weight="700" fill="#ffffff">${esc(
        fault === "jam"
          ? isZh
            ? "4 字段上报 → 热补丁"
            : "4-field → patch"
          : fault === "stiff"
          ? isZh
            ? "本地顺应推入"
            : "Local push"
          : isZh
          ? "安全早停止损"
          : "Safe early halt"
      )}</text>

      <text x="388" y="226" font-size="9.8" font-weight="600" fill="${C.ink}">${esc(f.probe3)}</text>
    </g>
  </svg>`;
}

/* ============================================================================
 * 5C. Paper-Prototype Architecture SVG: OpenHands-Style 3-Column Event-Stream
 *     Physical Authoring Harness (820 x 356, shows every component's role)
 * ============================================================================ */
export function renderFig5AuthoringLoop(tips, { lang }) {
  const isZh = lang === "zh";
  const W = 820;
  const H = 356;

  // Color accents harmonizing OpenHands Action (slate/blue) & Observation (amber/terracotta) with warm paper
  const actFill = "rgba(92, 110, 120, 0.13)";
  const actStroke = "#4b6270";
  const obsFill = "rgba(217, 119, 87, 0.13)";
  const obsStroke = "#b85a3a";
  const histFill = "rgba(181, 137, 66, 0.18)";
  const histStroke = "#996f2e";

  const agentTip = tips.register({
    title: isZh ? "编码代理与抽象循环（Agent）" : "Coding Agent & Loop Abstraction",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "决策输入" : "Input", v: isZh ? "Event History（历史调用与观测）" : "Event History (past calls & obs)" },
      { k: isZh ? "决策输出" : "Output", v: isZh ? "下一步盲视野工具调用 (Action)" : "Next blind tool call (Action)", accent: true },
    ],
    note: isZh
      ? "把传统“只给静态摘要盲改代码”升级为类似 OpenHands / Hypa 的事件流代理循环：先读历史观测，再自主决定调用哪个工具。"
      : "Replaces blind static-summary edits with an OpenHands/Hypa-style event-stream loop: read past observations, then choose the next tool call.",
  });

  const streamTip = tips.register({
    title: isZh ? "写作事件流（Event Stream）· 五工具分工示例" : "Authoring Event Stream · 5 Tools in Action",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: "brief / rescue", v: isZh ? "对齐物理标尺 + 借鉴脱敏在线救场" : "Sensor scales + scrubbed rescues" },
      { k: "trace / test", v: isZh ? "定位真实病因 + 交卷前沙箱防误伤" : "Pinpoint jam + pre-submit probe", accent: true },
      { k: "submit", v: isZh ? "通过安全与活回归门控晋升至端侧" : "Promote via safety & regression gate" },
    ],
    note: isZh
      ? "蓝色卡片为代理发出的工具调用（Action），暖色卡片为运行时返回的盲视野物理观测（Observation），所有步骤按序追踪可审计。"
      : "Slate cards are agent tool calls (Actions); warm cards are blind physical responses (Observations), tracked sequentially for full auditability.",
  });

  const runtimeTip = tips.register({
    title: isZh ? "物理写作运行时（Authoring Runtime）" : "Physical Authoring Runtime",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "预算对齐" : "Matched Budget", v: isZh ? "test() 与 submit() 共用仿真预算池" : "test() & submit() share rollout pool" },
      { k: isZh ? "零泄漏硬约束" : "Zero Leakage", v: isZh ? "零特权位姿 · 零命名病因剧透" : "No privileged pose or fault labels", accent: true },
    ],
    note: isZh
      ? "所有工具均在盲视野物理沙箱内执行，并返回统一脱敏观测；语法或 AST 安全检查失败不扣仿真预算。"
      : "Every tool executes inside the blind physics sandbox and returns sanitized observations; syntax/AST pre-check failures charge zero rollouts.",
  });

  const edgeTip = tips.register({
    title: isZh ? "端侧 20 Hz 运行时端口（不变）" : "Compact 20 Hz Edge Runtime Port",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "部署产物" : "Deployed Output", v: "< 1 ms · 0 tokens · auditable", accent: true },
      { k: isZh ? "双向衔接" : "Two-Way Bridge", v: isZh ? "受阻救场入库 ⇄ 晋升代码下发" : "Rescues seed ⇄ Promoted C ships" },
    ],
    note: isZh
      ? "外部写作侧拥有完整的五工具事件流，但最终部署到机械臂上的端口始终短小可审计，支持随模型变强自动退让与退役。"
      : "While authoring runs a rich event-stream harness, the deployed robot port stays compact, auditable, and safely retirable.",
  });

  const streamCards = [
    {
      x: 208,
      y: 60,
      kind: "act",
      head: "[1] brief() & rescue()",
      lines: isZh
        ? ["读取盲视野契约、传感器标尺", "与失败分位数；调取脱敏在线", "救场补丁作为演化起点。"]
        : ["Read blind contract, sensor", "scales, failing quantiles &", "scrubbed online rescue seeds."],
    },
    {
      x: 208,
      y: 152,
      kind: "obs",
      head: isZh ? "[2] trace(ep_07) → 物理观测" : "[2] trace(ep_07) → Obs",
      lines: isZh
        ? ["调阅受阻局接触窗口波形：", "||F|| 突增且 Δz≈0 → 精准定位", "盲区孔缘卡阻，打破盲写墙。"]
        : ["Pull contact-window trace:", "||F|| spikes & Δz≈0 → reveals", "rim jam missed by summaries."],
    },
    {
      x: 208,
      y: 244,
      kind: "act",
      head: "[3] test(patch, [07, 12])",
      lines: isZh
        ? ["编写顺应寻孔补丁，从同预算", "池扣 2 局在盲视野沙箱里", "低成本局部验证物理假设。"]
        : ["Draft compliant search patch;", "spend 2 budget rollouts in", "blind sandbox to test quickly."],
    },
    {
      x: 406,
      y: 60,
      kind: "obs",
      head: isZh ? "[4] TestObs · 沙箱反馈" : "[4] TestObservation",
      lines: isZh
        ? ["ep_07 成功解卡，但 ep_12", "出现滞后误触发 → 交卷前", "提前暴露问题，收紧条件。"]
        : ["ep_07 unjammed, yet ep_12", "regressed on lag → caught", "early; agent tightens guard."],
    },
    {
      x: 406,
      y: 152,
      kind: "act",
      head: "[5] submit(revised_patch)",
      lines: isZh
        ? ["语法/AST 预检（失败 0 扣费）", "→ 提交全量验证集与活反例", "回归测试集做严格门控。"]
        : ["Syntax/AST pre-check (0 cost)", "→ evaluate full dev suite &", "living regression test gate."],
    },
    {
      x: 406,
      y: 244,
      kind: "pass",
      head: isZh ? "[6] GateObs · 晋升部署" : "[6] GateObs · PROMOTED",
      lines: isZh
        ? ["安全通过且零退化（damage=0）", "→ 晋升为 <1 ms 端侧 C；", "未通过则盲反例回流迭代。"]
        : ["Safety OK & zero regression", "→ promotes <1 ms Edge C", "(else counterexamples loop)."],
    },
  ];

  const streamCardsSvg = streamCards
    .map((c) => {
      const fill = c.kind === "act" ? actFill : c.kind === "pass" ? C.sageSoft : obsFill;
      const stroke = c.kind === "act" ? actStroke : c.kind === "pass" ? C.sage : obsStroke;
      const headCol = c.kind === "act" ? actStroke : c.kind === "pass" ? C.sage : obsStroke;
      return `
        <rect x="${c.x}" y="${c.y}" width="186" height="82" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.15" />
        <text x="${c.x + 10}" y="${c.y + 18}" class="svg-mono" font-size="8.7" font-weight="700" fill="${headCol}">${esc(c.head)}</text>
        <text x="${c.x + 10}" y="${c.y + 36}" font-size="8.8" fill="${C.ink}">${esc(c.lines[0])}</text>
        <text x="${c.x + 10}" y="${c.y + 52}" font-size="8.8" fill="${C.ink}">${esc(c.lines[1])}</text>
        <text x="${c.x + 10}" y="${c.y + 68}" font-size="8.8" fill="${C.body}">${esc(c.lines[2])}</text>
      `;
    })
    .join("");

  const runtimeApis = [
    {
      y: 112,
      title: isZh ? "Brief & Trace 接口" : "Brief & Trace API",
      sub: isZh ? "公开力/位移 · 零特权位姿" : "Public traces · 0 privilege",
    },
    {
      y: 158,
      title: isZh ? "盲视野沙箱执行器" : "Blind Sandbox",
      sub: isZh ? "test() 局部试测 · 同预算" : "test() probe · budget cap",
    },
    {
      y: 204,
      title: isZh ? "脱敏救场样本库" : "Rescue Store",
      sub: isZh ? "rescue() 清洗在线救场" : "rescue() scrubbed seeds",
    },
    {
      y: 250,
      title: isZh ? "活反例回归门控" : "Regression Gate",
      sub: isZh ? "submit() 安全 + 零退化" : "submit() safety + 0 harm",
    },
  ];

  const runtimeApisSvg = runtimeApis
    .map(
      (api) => `
      <rect x="644" y="${api.y}" width="148" height="38" rx="5" fill="#ffffff" stroke="${C.grid}" />
      <text x="718" y="${api.y + 16}" text-anchor="middle" class="svg-mono" font-size="8.6" font-weight="700" fill="${C.ink}">${esc(api.title)}</text>
      <text x="718" y="${api.y + 30}" text-anchor="middle" font-size="8.3" fill="${C.muted}">${esc(api.sub)}</text>
    `
    )
    .join("");

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="3-Column Event-Stream Physical Authoring Harness Architecture">
    <!-- ==================== LEFT COLUMN: Edge Interface + Agent + Abstraction ==================== -->
    <!-- Top: Deployed 20 Hz Edge Port (analogous to User Interface) -->
    <g class="svg-hit" data-tip="${edgeTip}">
      <rect x="10" y="12" width="166" height="72" rx="7" fill="#ffffff" stroke="${C.sage}" stroke-width="1.3" />
      <text x="22" y="30" class="svg-mono" font-size="9" font-weight="700" fill="${C.sage}">${esc(
        isZh ? "端侧 20 Hz 窄端口" : "20 Hz Edge Port"
      )}</text>
      <text x="22" y="47" font-size="8.6" fill="${C.ink}">· Runtime Ref C (&lt;1 ms)</text>
      <text x="22" y="61" font-size="8.6" fill="${C.body}">· ${esc(isZh ? "冻结动作层 E (RGB)" : "Frozen Policy E (RGB)")}</text>
      <text x="22" y="75" class="svg-mono" font-size="8" fill="${C.sage}">${esc(isZh ? "在线救场 ⇄ 晋升部署" : "Rescues ⇄ Promoted C")}</text>
    </g>

    <!-- Dashed sync connector between Edge Port and Event Stream -->
    <path d="M 176 48 L 192 48" fill="none" stroke="${C.sage}" stroke-width="1.5" stroke-dasharray="3 2" />
    <polygon points="195,48 189,44.5 189,51.5" fill="${C.sage}" />

    <!-- Event History -> Coding Agent -> Action -->
    <g class="svg-hit" data-tip="${agentTip}">
      <rect x="10" y="96" width="166" height="148" fill="transparent" />

      <!-- Arrow from Event Stream left edge into Event History -->
      <line x1="196" y1="112" x2="177" y2="112" stroke="${histStroke}" stroke-width="1.5" />
      <polygon points="174,112 180,108.5 180,115.5" fill="${histStroke}" />

      <!-- Event History Pill -->
      <rect x="12" y="97" width="162" height="31" rx="6" fill="${histFill}" stroke="${histStroke}" stroke-width="1.2" />
      <text x="93" y="110.5" text-anchor="middle" class="svg-mono" font-size="9.2" font-weight="700" fill="${histStroke}">Event History</text>
      <text x="93" y="123" text-anchor="middle" font-size="8.1" fill="${C.body}">${esc(
        isZh ? "历史工具调用与物理观测" : "Past tool calls & obs"
      )}</text>

      <!-- Down arrow to Agent -->
      <line x1="93" y1="128" x2="93" y2="144" stroke="${histStroke}" stroke-width="1.5" />
      <polygon points="93,148 89.5,141.5 96.5,141.5" fill="${histStroke}" />

      <!-- Coding Agent Card -->
      <rect x="10" y="149" width="166" height="54" rx="7" fill="#ffffff" stroke="${C.ink}" stroke-width="1.5" />
      <text x="93" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">${esc(
        isZh ? "编码代理 Agent" : "Coding Agent"
      )}</text>
      <text x="93" y="190" text-anchor="middle" font-size="8.8" fill="${C.muted}">${esc(
        isZh ? "自主决定下一步工具调用" : "Produce next tool call"
      )}</text>

      <!-- Down + Right Action arrow into Center Stream (stops cleanly at pill edges) -->
      <line x1="93" y1="203" x2="93" y2="219" stroke="${actStroke}" stroke-width="1.6" />
      <rect x="52" y="219" width="82" height="20" rx="5" fill="#edf2f5" stroke="${actStroke}" stroke-width="1.15" />
      <text x="93" y="232.5" text-anchor="middle" class="svg-mono" font-size="8.8" font-weight="700" fill="${actStroke}">Action</text>
      <line x1="134" y1="229" x2="191" y2="229" stroke="${actStroke}" stroke-width="1.6" />
      <polygon points="195,229 188.5,225.5 188.5,232.5" fill="${actStroke}" />
    </g>

    <!-- Bottom Left: Abstraction Summary Box -->
    <rect x="10" y="258" width="166" height="86" rx="7" fill="${C.card}" stroke="${C.grid}" />
    <text x="93" y="275" text-anchor="middle" class="svg-mono" font-size="9.2" font-weight="700" fill="${C.ink}">Abstraction</text>
    <line x1="22" y1="282" x2="164" y2="282" stroke="${C.grid}" />
    <text x="20" y="297" class="svg-mono" font-size="8.1" fill="${C.body}">Stream: [Call₁, Obs₁, ...]</text>
    <text x="20" y="314" class="svg-mono" font-size="8.1" fill="${C.body}">Agent: History → Call</text>
    <text x="20" y="331" class="svg-mono" font-size="8.1" fill="${C.body}">Runtime: Call → Obs</text>

    <!-- ==================== CENTER COLUMN: Authoring Event Stream ==================== -->
    <g class="svg-hit" data-tip="${streamTip}">
      <rect x="196" y="12" width="408" height="332" rx="8" fill="#ffffff" stroke="${C.axis}" stroke-width="1.1" />
      <text x="400" y="32" text-anchor="middle" font-size="12.2" font-weight="700" fill="${C.ink}">${esc(
        isZh ? "写作事件流 · Authoring Event Stream" : "Authoring Event Stream"
      )}</text>
      <text x="400" y="48" text-anchor="middle" class="svg-mono" font-size="8.3" fill="${C.muted}">${esc(
        isZh ? "按序追踪五工具调用（蓝）与盲视野观测（暖色），一目了然各组件作用" : "Tracks 5-tool calls (slate) & blind physical observations (warm)"
      )}</text>

      ${streamCardsSvg}
    </g>

    <!-- ==================== RIGHT COLUMN: Physical Authoring Runtime ==================== -->
    <g class="svg-hit" data-tip="${runtimeTip}">
      <rect x="626" y="12" width="184" height="332" rx="8" fill="#ffffff" stroke="${C.axis}" stroke-width="1.1" />
      <text x="718" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(
        isZh ? "物理写作运行时" : "Authoring Runtime"
      )}</text>
      <text x="718" y="47" text-anchor="middle" font-size="8.3" fill="${C.muted}">${esc(
        isZh ? "执行工具调用 → 返回盲视野观测" : "Executes call → blind obs"
      )}</text>

      <!-- Action -> into Sandbox -->
      <line x1="604" y1="71" x2="640" y2="71" stroke="${actStroke}" stroke-width="1.6" />
      <polygon points="644,71 637.5,67.5 637.5,74.5" fill="${actStroke}" />
      <rect x="646" y="61" width="60" height="20" rx="5" fill="#edf2f5" stroke="${actStroke}" stroke-width="1.15" />
      <text x="676" y="74.5" text-anchor="middle" class="svg-mono" font-size="8.6" font-weight="700" fill="${actStroke}">Action</text>
      <line x1="676" y1="81" x2="676" y2="87" stroke="${actStroke}" stroke-width="1.4" />
      <polygon points="676,90 673,85 679,85" fill="${actStroke}" />
      <text x="714" y="74.5" class="svg-mono" font-size="7.9" fill="${C.muted}">${esc(isZh ? "盲视野执行" : "blind exec")}</text>

      <!-- Dashed Blind Physics Sandbox Container -->
      <rect x="636" y="90" width="164" height="206" rx="7" fill="${C.paper}" stroke="${C.accent}" stroke-opacity="0.45" stroke-dasharray="4 3" stroke-width="1.2" />
      <text x="718" y="105" text-anchor="middle" class="svg-mono" font-size="8.3" font-weight="700" fill="${C.accent}">Blind Physics Sandbox</text>

      ${runtimeApisSvg}

      <!-- <- Observation returning to Event Stream -->
      <line x1="697" y1="296" x2="697" y2="305" stroke="${obsStroke}" stroke-width="1.4" />
      <polygon points="697,308 694,303 700,303" fill="${obsStroke}" />
      <rect x="648" y="308" width="98" height="21" rx="5" fill="#f9ece6" stroke="${obsStroke}" stroke-width="1.15" />
      <text x="697" y="322" text-anchor="middle" class="svg-mono" font-size="8.6" font-weight="700" fill="${obsStroke}">Observation</text>
      <line x1="648" y1="318.5" x2="609" y2="318.5" stroke="${obsStroke}" stroke-width="1.6" />
      <polygon points="605,318.5 611.5,315 611.5,322" fill="${obsStroke}" />
    </g>
  </svg>`;
}

/* ============================================================================
 * 6. Appendix Evidence Charts (4 Clean Paired-Panel SVGs, Bilingual ZH / EN)
 * ============================================================================ */
export function renderEvidenceChart(chartId, lang) {
  const isZh = lang === "zh";
  const W = 820;

  if (chartId === "three-scale") {
    const H = 214;
    const scales = [
      { name: "SmolVLA-0.45B", para: 0.0, slow: isZh ? "0% (1.05×)" : "0% (1.05×)" },
      { name: "pi0.5-3B", para: 66.7, slow: isZh ? "原速 1.05×" : "1.05× (no slow)" },
      { name: "OpenVLA-7B", para: 50.0, slow: isZh ? "原速 1.01×" : "1.01× (no slow)" },
    ];
    const leftRows = scales
      .map((s, i) => {
        const y = 76 + i * 38;
        const bw = Math.max(3, (s.para / 100) * 124);
        return `
          <text x="26" y="${y + 4}" font-size="10.5" font-weight="600" fill="${C.ink}">${esc(s.name)}</text>
          <rect x="128" y="${y - 8}" width="${bw.toFixed(1)}" height="16" rx="3" fill="${s.para > 0 ? C.slate : C.faint}" fill-opacity="${s.para > 0 ? "0.85" : "0.4"}" />
          <text x="${(134 + bw).toFixed(1)}" y="${y + 4}" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.body}">${s.para.toFixed(1)}%</text>
          <rect x="284" y="${y - 9}" width="102" height="19" rx="9.5" fill="${C.card}" stroke="${C.grid}" />
          <text x="335" y="${y + 3.5}" text-anchor="middle" class="svg-mono" font-size="8.6" fill="${C.muted}">${esc(s.slow)}</text>
        `;
      })
      .join("");

    const channels = [
      { name: "pi0.5-3B", text: 2.8, dec: 73.6, delta: "+70.8 pp" },
      { name: "SmolVLA-0.45B", text: 0.0, dec: 35.4, delta: "+35.4 pp" },
    ];
    const rightRows = channels
      .map((ch, i) => {
        const y = 74 + i * 56;
        const tw = Math.max(3, (ch.text / 100) * 150);
        const dw = Math.max(3, (ch.dec / 100) * 150);
        return `
          <text x="434" y="${y - 3}" font-size="10.8" font-weight="700" fill="${C.ink}">${esc(ch.name)}</text>
          <text x="434" y="${y + 15}" font-size="9.5" fill="${C.muted}">${esc(isZh ? "文本修饰" : "Text prompt")}</text>
          <rect x="514" y="${y + 5}" width="${tw.toFixed(1)}" height="12" rx="2.5" fill="${C.faint}" />
          <text x="${(520 + tw).toFixed(1)}" y="${y + 15}" class="svg-mono" font-size="9.2" fill="${C.muted}">${ch.text.toFixed(1)}%</text>

          <text x="434" y="${y + 34}" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(isZh ? "独立通道" : "Decoupled")}</text>
          <rect x="514" y="${y + 24}" width="${dw.toFixed(1)}" height="14" rx="3" fill="${C.accent}" />
          <text x="${(520 + dw).toFixed(1)}" y="${y + 34.5}" class="svg-mono" font-size="9.5" font-weight="700" fill="${C.accent}">${ch.dec.toFixed(1)}% (${ch.delta})</text>
        `;
      })
      .join("");

    return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three-scale diagnostics and decoupled channel">
      <rect x="12" y="10" width="390" height="194" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="26" y="33" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "A · 扩尺解锁同义改写，但不会自动学会“放慢”" : "A · Scaling Helps Paraphrase, Not Slowdown")}</text>
      <text x="128" y="54" class="svg-mono" font-size="8.6" fill="${C.muted}">${esc(isZh ? "同义改写成功率" : "Paraphrase SR")}</text>
      <text x="335" y="54" text-anchor="middle" class="svg-mono" font-size="8.6" fill="${C.muted}">${esc(isZh ? "“放慢”实测速度" : "Slow-cmd speed")}</text>
      ${leftRows}
      <text x="26" y="191" class="svg-mono" font-size="8.6" fill="${C.faint}">${esc(isZh ? "1,368 局零泄漏评测 · 换目标三档均为 0%" : "1,368 zero-leak eps · target swap = 0% across all 3")}</text>

      <rect x="418" y="10" width="390" height="194" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="434" y="33" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "B · 物理约束走文本 vs. 独立结构化通道" : "B · Physical Modifiers: Text vs. Decoupled")}</text>
      <text x="514" y="52" class="svg-mono" font-size="8.6" fill="${C.muted}">${esc(isZh ? "未见任务联合成功率 (144 局/底座)" : "Unseen Joint SR (144 eps / edge)")}</text>
      ${rightRows}
      <text x="434" y="191" class="svg-mono" font-size="8.6" fill="${C.faint}">${esc(isZh ? "目标方向漂移缩窄 3–16× · 联合重居中另消 95.8% 位移漂移" : "3–16× less target drift · joint recentering cuts 95.8% shift drift")}</text>
    </svg>`;
  }

  if (chartId === "latency-ce") {
    const H = 218;
    const latArms = [
      { label: isZh ? "静态 / 延迟远程" : "Static / Cloud L15+", nom: 0.0, lag: 0.0, col: C.faint },
      { label: isZh ? "固定时间窗" : "Fixed Window", nom: 31.2, lag: 12.5, col: C.slate },
      { label: isZh ? "一次编译微代码" : "Compiled (1 call)", nom: 56.2, lag: 43.8, col: C.accent, hi: true },
      { label: isZh ? "手写本地参考" : "Handcrafted Ref", nom: 68.8, lag: 56.2, col: C.sage },
    ];
    const leftBars = latArms
      .map((a, i) => {
        const y = 74 + i * 30;
        const nw = Math.max(3, (a.nom / 100) * 145);
        const lw = Math.max(3, (a.lag / 100) * 145);
        return `
          <text x="26" y="${y + 6}" font-size="10" font-weight="${a.hi ? 700 : 500}" fill="${a.hi ? C.accent : C.ink}">${esc(a.label)}</text>
          <rect x="148" y="${y - 6}" width="${nw.toFixed(1)}" height="9" rx="2" fill="${a.col}" />
          <rect x="148" y="${y + 5}" width="${lw.toFixed(1)}" height="8" rx="2" fill="${a.col}" fill-opacity="0.38" />
          <text x="${(154 + Math.max(nw, lw)).toFixed(1)}" y="${y + 6}" class="svg-mono" font-size="9" font-weight="${a.hi ? 700 : 500}" fill="${a.hi ? C.accent : C.muted}">${a.nom.toFixed(1)}% / ${a.lag.toFixed(1)}%</text>
        `;
      })
      .join("");

    const ceArms = [
      { label: isZh ? "旧代码 / 仅成败标签" : "Base C₀ / Pass-Fail", sr: 43.3, meta: isZh ? "未晋升" : "rejected", col: C.faint },
      { label: isZh ? "自然语言反思记忆" : "NL Reflection", sr: 55.8, meta: isZh ? "122 次调用" : "122 calls", col: C.slate },
      { label: isZh ? "每局重问同模型" : "Re-Query Every Ep", sr: 58.3, meta: isZh ? "120 次 · 12 伤" : "120 calls · 12 dmg", col: C.slate },
      { label: isZh ? "配对反例修订 C₁" : "Counterexample C₁", sr: 67.5, meta: isZh ? "3 次 · 6 伤" : "3 calls · 6 dmg", col: C.accent, hi: true },
    ];
    const rightBars = ceArms
      .map((a, i) => {
        const y = 76 + i * 29;
        const bw = (a.sr / 100) * 140;
        return `
          <text x="432" y="${y + 4}" font-size="10" font-weight="${a.hi ? 700 : 500}" fill="${a.hi ? C.accent : C.ink}">${esc(a.label)}</text>
          <rect x="556" y="${y - 7}" width="${bw.toFixed(1)}" height="15" rx="3" fill="${a.col}" fill-opacity="${a.hi ? "0.92" : "0.72"}" />
          <text x="${(562 + bw).toFixed(1)}" y="${y + 4}" class="svg-mono" font-size="9" font-weight="${a.hi ? 700 : 500}" fill="${a.hi ? C.accent : C.body}">${a.sr.toFixed(1)}% · ${esc(a.meta)}</text>
        `;
      })
      .join("");

    return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Real-latency compilation and paired counterexample revision">
      <rect x="12" y="10" width="390" height="198" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="26" y="33" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "A · 1.39s 真实延迟与未知滞后：双分支成功率" : "A · 1.39s Cloud RTT + Lag: Dual-Branch SR")}</text>
      <rect x="26" y="45" width="10" height="7" rx="1.5" fill="${C.accent}" />
      <text x="41" y="51.5" class="svg-mono" font-size="8.4" fill="${C.muted}">${esc(isZh ? "标称" : "Nominal")}</text>
      <rect x="94" y="45" width="10" height="7" rx="1.5" fill="${C.accent}" fill-opacity="0.38" />
      <text x="109" y="51.5" class="svg-mono" font-size="8.4" fill="${C.muted}">${esc(isZh ? "未知滞后 (+21~27 步)" : "Unknown lag (+21–27 ticks)")}</text>
      ${leftBars}
      <text x="26" y="195" class="svg-mono" font-size="8.6" fill="${C.faint}">${esc(isZh ? "pi0.5-3B · 1,656 逻辑局 · 云端中位 RTT 1,395 ms (~28 步)" : "pi0.5-3B · 1,656 logical eps · live cloud RTT 1,395 ms (~28 ticks)")}</text>

      <rect x="418" y="10" width="390" height="198" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="432" y="33" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "B · 120 局未见任务：配对反例修订胜过每局重问" : "B · 120 Unseen Eps: Counterexample Revision")}</text>
      <text x="556" y="54" class="svg-mono" font-size="8.6" fill="${C.muted}">${esc(isZh ? "未见联合成功率 · 上层调用" : "Unseen Joint SR · Upper calls")}</text>
      ${rightBars}
      <text x="432" y="195" class="svg-mono" font-size="8.6" fill="${C.faint}">${esc(isZh ? "反超每局重问 +9.2 pp · 每成功局调用降 46× · 误伤减半" : "Beats re-query +9.2 pp · 46× fewer calls/success · half damage")}</text>
    </svg>`;
  }

  if (chartId === "robomme-base") {
    const H = 212;
    const arms = [
      { label: isZh ? "无记忆 E₀" : "Bare E₀", nom: 17.5, stic: 13.1 },
      { label: isZh ? "非代码 GBDT" : "GBDT (val)", nom: 18.8, stic: 15.6 },
      { label: isZh ? "非代码 MLP" : "MLP2 (val)", nom: 19.4, stic: 16.3 },
      { label: isZh ? "原生记忆 E₁" : "Native-Mem E₁", nom: 42.5, stic: 23.8, hi: true },
    ];
    const baseY = 166;
    const scaleY = 2.05; // 45% -> 92.2px
    const groupsSvg = arms
      .map((a, i) => {
        const cx = 92 + i * 112;
        const nh = a.nom * scaleY;
        const sh = a.stic * scaleY;
        return `
          <rect x="${cx - 30}" y="${(baseY - nh).toFixed(1)}" width="27" height="${nh.toFixed(1)}" rx="3" fill="${a.hi ? C.sage : C.slate}" fill-opacity="${a.hi ? "0.92" : "0.75"}" />
          <text x="${cx - 16.5}" y="${(baseY - nh - 5).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="8.6" font-weight="${a.hi ? 700 : 500}" fill="${a.hi ? C.sage : C.body}">${a.nom.toFixed(1)}%</text>
          <rect x="${cx + 3}" y="${(baseY - sh).toFixed(1)}" width="27" height="${sh.toFixed(1)}" rx="3" fill="${C.accent}" fill-opacity="${a.hi ? "0.9" : "0.52"}" />
          <text x="${cx + 16.5}" y="${(baseY - sh - 5).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="8.6" font-weight="${a.hi ? 700 : 500}" fill="${a.hi ? C.accent : C.muted}">${a.stic.toFixed(1)}%</text>
          <text x="${cx}" y="182" text-anchor="middle" font-size="9.8" font-weight="${a.hi ? 700 : 500}" fill="${a.hi ? C.ink : C.body}">${esc(a.label)}</text>
          ${
            a.hi
              ? `<rect x="${cx - 2}" y="82" width="56" height="17" rx="8.5" fill="${C.accentSoft}" />
                 <text x="${cx + 26}" y="93.5" text-anchor="middle" class="svg-mono" font-size="8.4" font-weight="700" fill="${C.accent}">-18.8 pp</text>`
              : ""
          }
        `;
      })
      .join("");

    return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="RoboMME 1600-episode baseline tension">
      <rect x="12" y="10" width="496" height="192" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="26" y="33" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "A · RoboMME 同底座 1,600 局：标称 vs. 接触粘滞" : "A · RoboMME 1,600 Eps: Nominal vs. Stiction")}</text>
      <rect x="352" y="24" width="9" height="9" rx="2" fill="${C.sage}" />
      <text x="366" y="32" class="svg-mono" font-size="8.5" fill="${C.muted}">${esc(isZh ? "标称" : "Nominal")}</text>
      <rect x="424" y="24" width="9" height="9" rx="2" fill="${C.accent}" />
      <text x="438" y="32" class="svg-mono" font-size="8.5" fill="${C.muted}">${esc(isZh ? "接触粘滞" : "Stiction")}</text>

      <line x1="42" y1="${baseY - 40 * scaleY}" x2="486" y2="${baseY - 40 * scaleY}" stroke="${C.grid}" />
      <line x1="42" y1="${baseY - 20 * scaleY}" x2="486" y2="${baseY - 20 * scaleY}" stroke="${C.grid}" />
      <line x1="42" y1="${baseY}" x2="486" y2="${baseY}" stroke="${C.axis}" />
      <text x="36" y="${baseY - 40 * scaleY + 3}" text-anchor="end" class="svg-mono" font-size="8.2" fill="${C.faint}">40%</text>
      <text x="36" y="${baseY - 20 * scaleY + 3}" text-anchor="end" class="svg-mono" font-size="8.2" fill="${C.faint}">20%</text>
      ${groupsSvg}

      <rect x="522" y="10" width="286" height="192" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="538" y="33" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "B · 原生记忆的延迟代价" : "B · Native-Memory Latency Tax")}</text>
      <text x="538" y="52" class="svg-mono" font-size="8.5" fill="${C.muted}">${esc(isZh ? "单块动作推理耗时 (A100)" : "Per-chunk inference latency (A100)")}</text>

      <text x="538" y="80" font-size="10.2" font-weight="600" fill="${C.ink}">${esc(isZh ? "无记忆底座 E₀" : "Memoryless E₀")}</text>
      <rect x="538" y="88" width="44" height="18" rx="3" fill="${C.sage}" />
      <text x="590" y="100.5" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.sage}">95.8 ms (1.0×)</text>

      <text x="538" y="130" font-size="10.2" font-weight="700" fill="${C.accent}">${esc(isZh ? "原生记忆底座 E₁" : "Native-Memory E₁")}</text>
      <rect x="538" y="138" width="188" height="18" rx="3" fill="${C.accent}" />
      <text x="546" y="150.5" class="svg-mono" font-size="9.2" font-weight="700" fill="#ffffff">${esc(isZh ? "415.6 ms (慢 4.34×)" : "415.6 ms (4.34× slower)")}</text>

      <text x="538" y="182" class="svg-mono" font-size="8.4" fill="${C.muted}">${esc(isZh ? "E₁ 吸收记忆但仍需高频物理护栏" : "E₁ absorbs memory, still needs C_phys")}</text>
    </svg>`;
  }

  // chartId === "exploration"
  const H = 222;
  const probeRows = [
    {
      label: isZh ? "接触卡阻恢复 (8,192 局)" : "Contact Jam SR (8,192 eps)",
      beforeLbl: "0.2%",
      afterLbl: "11.1% (57/512)",
      bw: 3,
      aw: 72,
      col: C.accent,
    },
    {
      label: isZh ? "滞后恢复 (对齐消融)" : "Lag Recovery (aligned)",
      beforeLbl: "5.5%",
      afterLbl: "38.3% (+32.8 pp)",
      bw: 22,
      aw: 146,
      col: C.accent,
    },
    {
      label: isZh ? "越界撞墙 (越低越好)" : "Wall Hits / Ep (lower better)",
      beforeLbl: isZh ? "26.8 次" : "26.8 hits",
      afterLbl: isZh ? "3.9 次 (-6.9×)" : "3.9 hits (-6.9×)",
      bw: 158,
      aw: 23,
      col: C.sage,
    },
  ];
  const leftSvg = probeRows
    .map((r, i) => {
      const y = 68 + i * 42;
      return `
        <text x="26" y="${y - 4}" font-size="10" font-weight="600" fill="${C.ink}">${esc(r.label)}</text>
        <rect x="26" y="${y + 2}" width="${r.bw}" height="9" rx="2" fill="${C.faint}" fill-opacity="0.7" />
        <text x="${32 + r.bw}" y="${y + 9.5}" class="svg-mono" font-size="8.6" fill="${C.muted}">${esc(r.beforeLbl)}</text>
        <rect x="26" y="${y + 14}" width="${r.aw}" height="10" rx="2" fill="${r.col}" />
        <text x="${32 + r.aw}" y="${y + 22.5}" class="svg-mono" font-size="9" font-weight="700" fill="${r.col}">${esc(r.afterLbl)}</text>
      `;
    })
    .join("");

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Active probing, 7-VLM escalation, and blind-coding wall">
    <rect x="12" y="10" width="390" height="202" rx="8" fill="#ffffff" stroke="${C.grid}" />
    <text x="26" y="33" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "A · 2 步主动试探：破零卡阻、拉回滞后、少撞墙" : "A · 2-Step Active Probing on Frozen 7B VLA")}</text>
    <rect x="26" y="42" width="9" height="6" rx="1.5" fill="${C.faint}" />
    <text x="39" y="48" class="svg-mono" font-size="8.2" fill="${C.muted}">${esc(isZh ? "无试探基线" : "Passive / static")}</text>
    <rect x="116" y="42" width="9" height="6" rx="1.5" fill="${C.accent}" />
    <text x="129" y="48" class="svg-mono" font-size="8.2" fill="${C.muted}">${esc(isZh ? "2 步主动试探" : "2-step active probe")}</text>
    ${leftSvg}
    <text x="26" y="200" class="svg-mono" font-size="8.4" fill="${C.faint}">${esc(isZh ? "ManiSkill3 BridgeV2 · 净外力矩打开 11×–14× 分离度" : "ManiSkill3 BridgeV2 · net force separates jams 11×–14×")}</text>

    <rect x="418" y="10" width="390" height="202" rx="8" fill="#ffffff" stroke="${C.grid}" />
    <text x="434" y="33" font-size="11.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "B · 7 档视觉模型受阻上报 & 无护栏盲写硬墙" : "B · 7-VLM Causal Escalation & Blind-Coding Wall")}</text>

    <!-- 3 escalation rows -->
    <text x="434" y="61" font-size="9.6" fill="${C.ink}">${esc(isZh ? "单帧盲看 (3B→旗舰)" : "Single Frame (3B→Top)")}</text>
    <rect x="556" y="51" width="56" height="14" rx="3" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="1" />
    <text x="620" y="61.5" class="svg-mono" font-size="8.8" font-weight="700" fill="${C.accent}">${esc(isZh ? "-20.8 pp (越强越误判)" : "-20.8 pp (degrades)")}</text>

    <text x="434" y="88" font-size="9.6" fill="${C.ink}">${esc(isZh ? "试探前后对比帧" : "Before/After Frames")}</text>
    <rect x="556" y="78" width="84" height="14" rx="3" fill="${C.sage}" fill-opacity="0.82" />
    <text x="648" y="88.5" class="svg-mono" font-size="8.8" font-weight="700" fill="${C.sage}">+33.3 ~ +39.6 pp</text>

    <text x="434" y="115" font-size="9.6" font-weight="600" fill="${C.ink}">${esc(isZh ? "4 字段最小因果包" : "Minimal Causal Pack")}</text>
    <rect x="556" y="105" width="104" height="14" rx="3" fill="${C.accent}" />
    <text x="668" y="115.5" class="svg-mono" font-size="8.8" font-weight="700" fill="${C.accent}">${esc(isZh ? "84.4% 离线 / 52.1% 闭环" : "84.4% off / 52.1% CL")}</text>

    <!-- Blind-coding wall callout -->
    <line x1="434" y1="136" x2="792" y2="136" stroke="${C.grid}" stroke-dasharray="3 3" />
    <rect x="434" y="146" width="358" height="52" rx="6" fill="${C.accentSoft}" stroke="${C.accent}" stroke-opacity="0.5" />
    <text x="448" y="166" class="svg-mono" font-size="9.2" font-weight="700" fill="${C.accent}">${esc(isZh ? "无波形无沙箱盲写硬墙（7 组前沿模型 · 2,048 局部署）" : "BLIND-CODING WALL (7 FRONTIER ARMS · 2,048 DEPLOY EPS)")}</text>
    <text x="448" y="186" font-size="10.2" font-weight="600" fill="${C.ink}">${esc(isZh ? "0 / 7 通过门控 · 0 / 64 接触卡阻（手写参考 9/64）→ 驱动写作护栏" : "0/7 promoted · 0/64 jam (handwritten ref 9/64) → motivates Harness")}</text>
  </svg>`;
}
