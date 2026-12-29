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
export function renderHeroDeferredDecision({ scenario, mode, lang }) {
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
    },
  };

  const sc = SCENARIOS[scenario] || SCENARIOS.place;
  const evX0 = sx(sc.evA);
  const evX1 = sx(sc.evB);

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

  // Deferred evidence vertical band
  const evBand = `
    <rect x="${evX0.toFixed(1)}" y="30" width="${(evX1 - evX0).toFixed(1)}" height="180" fill="${C.accentSoft}" />
    <text x="${((evX0 + evX1) / 2).toFixed(1)}" y="44" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(sc.evLbl)}</text>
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

      ${upperRow}
      ${midRow}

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
        note: isZh ? "位置、高度或动力学一变，照抄轨迹立刻失效。" : "Breaks as soon as object pose or dynamics shift.",
      },
      {
        name: isZh ? "固定标量参数" : "Fixed Scalar",
        v: [1, 0, 1, 0],
        note: isZh ? "速度/增益常数随滞后与几何漂移，接触期易反伤。" : "Fixed speed/gain drifts across lag and slender objects.",
      },
      {
        name: isZh ? "自然语言提示" : "Language Prompt",
        v: [1, 1, 2, 1],
        note: isZh ? "紧凑策略未必响应物理修饰，且未见任务易干扰定位。" : "Compact policies miss physical modifiers or lose target addressing.",
      },
      {
        name: isZh ? "单次判断结论" : "Single-Shot Answer",
        v: [0, 0, 2, 0],
        note: isZh ? "缓存昨天“轻拿”的结论，今天“轻放”直接反向误伤。" : "Caching yesterday's conclusion breaks when intent flips.",
      },
      {
        name: isZh ? "运行时代码 + 配对反例" : "Runtime Code + Tests",
        v: [2, 2, 2, 2],
        ours: true,
        note: isZh ? "换场景重新读取公开信号再做决定；可审计修订，并随系统变强退让退役。" : "Re-evaluates live signals under new physics; auditable and safe across upgrades.",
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
        rows: cols.map((h, ci) => ({
          k: h,
          v: r.v[ci] === 2 ? (isZh ? "支持" : "Strong") : r.v[ci] === 1 ? (isZh ? "有限" : "Partial") : isZh ? "失效" : "Fails",
          accent: Boolean(r.ours),
        })),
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
      num: "01",
      title: isZh ? "可调用性缺口" : "Addressing Gap",
      short: isZh ? "策略会做，但调不出来" : "Skill exists, prompt misses",
      pill: isZh ? "规范编译 · 多分支采样" : "Canonicalize & sample",
      note: isZh
        ? "0.45B→7B 扩尺改善了表层同义改写，但拆分子句仍易击穿紧凑策略；多分支采样余量取决于流匹配解码头而非单纯参数量。"
        : "Scaling 0.45B→7B helps lexical paraphrasing, yet subtask splits still break compact policies; multi-branch headroom belongs to flow heads, not L1 regression.",
    },
    {
      x: 288,
      color: C.accent,
      soft: C.accentSoft,
      num: "02 · CORE",
      title: isZh ? "缺失计算缺口" : "Computation Gap",
      short: isZh ? "缺阶段记忆与接触判断" : "Lacks state & contact logic",
      pill: isZh ? "Runtime Reference 主场" : "Runtime Reference core",
      note: isZh
        ? "扩尺到 3B/7B 仍不自动解锁“放慢速度/保持直立”；由端侧代码补足状态机、20 Hz 接触证伪回滚与主动试探。"
        : "Even 3B/7B models ignore physical manner modifiers; local runtime code supplies stateful memory, 20 Hz contact rollback, and active probing.",
    },
    {
      x: 556,
      color: C.sage,
      soft: C.sageSoft,
      num: "03",
      title: isZh ? "动作支撑缺口" : "Support Gap",
      short: isZh ? "落出底层运动分布" : "Outside policy manifold",
      pill: isZh ? "诚实止损 · 上报重规划" : "Halt & escalate honestly",
      note: isZh
        ? "大幅位姿偏移或强跨轴耦合超出底层动作支撑；接口应当早停减少撞墙，并带着客观证据交回上层重规划。"
        : "Severe pose shifts lie outside base motion support; an honest interface halts early and escalates causal evidence instead of forcing unsafe motion.",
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
      title: isZh ? "模块化代码 + 反例回归测试" : "Modular Code + Regression Suite",
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: "C_mem", v: isZh ? "E₁ 已原生具备记忆 → 自动退役" : "Absorbed by E₁ → Retired", accent: true },
        { k: "C_phys", v: isZh ? "接触扰动仍需保护 → 保留" : "Still protects contact → Kept" },
      ],
      note: isZh
        ? "在验证集反例测试上逐条留一重放，零重训即可精准剥离冗余模块、留住跨代有效的物理护栏。"
        : "Leave-one-out replay on the regression suite retires redundant modules with zero retraining.",
    });

    const bbTip = tips.register({
      title: isZh ? "耦合黑盒分类器 (GBDT / MLP)" : "Entangled Black Box (GBDT / MLP)",
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: isZh ? "全开" : "All-On", v: isZh ? "过时记忆逻辑干扰强底座" : "Stale memory interferes with E₁", accent: true },
        { k: isZh ? "全关" : "All-Off", v: isZh ? "连带失去高频物理护栏" : "Loses physical protection", accent: true },
      ],
      note: isZh
        ? "黑盒参数把不同职责混在一起，底座升级后不重新采数据重训就只能全开或全关。"
        : "Coupled weights cannot separate obsolete memory rules from physical guards without retraining.",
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

  // Tab A: Upper Brain Upgrade U0 -> U1 (Airy 2-panel contrast)
  const slopeTip = tips.register({
    title: isZh ? "上层升级杠杆" : "Upper-Model Upgrade Leverage",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "精确分解" : "Identity", v: "G(C) = E[Δq]·E[D] + Cov(Δq, D)", accent: true },
      { k: isZh ? "直观含义" : "Meaning", v: isZh ? "更强的大脑改对时，端侧接口要接得住" : "Stronger upper judgments need executable edge leverage" },
    ],
    note: isZh
      ? "同样换上更强的大脑，旧接口斜率平缓，配对反例修订后的运行时代码显著放大真实物理回报。"
      : "Paired-counterexample revision steepens the slope from upper accuracy to physical success.",
  });

  const gateTip = tips.register({
    title: isZh ? "盲迁过干预 vs. 回归测试自动退让" : "Blind Transfer vs. Regression-Gated Abstention",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: isZh ? "盲迁弱脑规则" : "Blind Transfer", v: isZh ? "激进兜底打断强脑规划" : "Aggressive rules interrupt U₁", accent: true },
      { k: isZh ? "测试门控退让" : "Test-Gated", v: isZh ? "冲突规则自动沉默，安全护栏保留" : "Conflicts abstain, safety stays" },
    ],
    note: isZh
      ? "不按模型名字硬写触发上限，由同一套反例回归测试在接入新大脑时自动裁决每条规则该留还是该退。"
      : "No hardcoded caps per model name; leave-one-out test replay decides which rules stay active.",
  });

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Upper Brain Upgrade and Abstention">
    <!-- Left Panel: Minimalist Leverage Plot -->
    <g class="svg-hit" data-tip="${slopeTip}">
      <rect x="20" y="16" width="380" height="240" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="38" y="42" font-size="12.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "A · 抬陡换脑回报斜率" : "A · Steeper Upgrade Slope")}</text>

      <line x1="60" y1="208" x2="366" y2="208" stroke="${C.axis}" stroke-width="1.2" />
      <line x1="60" y1="68" x2="60" y2="208" stroke="${C.axis}" stroke-width="1.2" />
      <text x="213" y="232" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(isZh ? "上层能力  U₀  →  U₁" : "Upper Model  U₀  →  U₁")}</text>

      <!-- Soft synergy wedge -->
      <polygon points="88,168 342,84 342,158 88,184" fill="${C.accentSoft}" />
      <line x1="88" y1="184" x2="342" y2="158" stroke="${C.muted}" stroke-width="2" stroke-dasharray="5 4" />
      <line x1="88" y1="168" x2="342" y2="84" stroke="${C.accent}" stroke-width="2.5" />
      <circle cx="88" cy="184" r="3.8" fill="${C.muted}" />
      <circle cx="342" cy="158" r="3.8" fill="${C.muted}" />
      <circle cx="88" cy="168" r="4.2" fill="${C.accent}" />
      <circle cx="342" cy="84" r="4.6" fill="${C.accent}" />

      <text x="336" y="75" text-anchor="end" class="svg-mono" font-size="9.8" font-weight="700" fill="${C.accent}">${esc(isZh ? "修订接口 C₁（斜率更陡）" : "Revised C₁ (steeper)")}</text>
      <text x="336" y="192" text-anchor="end" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(isZh ? "旧接口 C₀（仅抬截距）" : "Old C₀ (flat slope)")}</text>
    </g>

    <!-- Right Panel: Clean 2-Row Fate Comparison -->
    <g class="svg-hit" data-tip="${gateTip}">
      <rect x="420" y="16" width="380" height="240" rx="8" fill="#ffffff" stroke="${C.grid}" />
      <text x="438" y="42" font-size="12.5" font-weight="700" fill="${C.ink}">${esc(isZh ? "B · 弱脑规则迁给强脑时" : "B · Weak-Brain Rules on Strong U₁")}</text>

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
      shares: [8, 22, 62, 8],
      line: isZh
        ? "白盒仿真 + 低维物理状态：编译原子基元 C_act 可接管绝大部分闭环（呼应纯代码启发式学习）。"
        : "White-box low-dim state: compiled pure-code reflexes (C_act) carry most of the loop.",
    },
    hybrid: {
      shares: [22, 24, 14, 40],
      line: isZh
        ? "开放世界原始 RGB（CaSE）：神经层 E 负责开放视觉抓放，三级代码补齐记忆、物理护栏与精确子段。"
        : "Privilege-free open RGB (CaSE): neural E handles open grasping; code supplies state, safety & atomic steps.",
    },
    future: {
      shares: [6, 20, 12, 62],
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
      note: isZh ? "滞后补偿、静摩擦突破、隐藏接触主动试探与证伪回滚；跨代常驻。" : "Lag, stiction, hidden-contact active probing & rollback; persists across generations.",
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
    const w = (pct / 100) * barW;
    const tipId = tips.register({
      title: `${b.key} · ${b.short}`,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [{ k: isZh ? "示意占比" : "Role Share", v: `${pct}%`, accent: b.key === "C_phys" || b.key === "Neural E" }],
      note: b.note,
    });

    barSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="${curX.toFixed(1)}" y="54" width="${Math.max(6, w - 4).toFixed(1)}" height="52" rx="6" fill="${b.soft}" stroke="${b.color}" stroke-width="1.5" />
        <text x="${(curX + w / 2).toFixed(1)}" y="${w > 64 ? 77 : 84}" text-anchor="middle" class="svg-mono" font-size="${w > 64 ? 11 : 9.5}" font-weight="700" fill="${b.color}">${
      w > 64 ? esc(b.key) : `${pct}%`
    }</text>
        ${w > 64 ? `<text x="${(curX + w / 2).toFixed(1)}" y="95" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.body}">${pct}%</text>` : ""}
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
