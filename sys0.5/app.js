/* ==========================================================================
   Sys0.5 Project Page — Interactive Visualizations & UI Controllers
   Zero external dependencies (Vanilla JS + crisp inline SVG).
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SYS05_DATA;
  if (!DATA) return;

  /* ------------------------------------------------------------------------
     1. Scroll Progress Bar & Sticky Section Spy
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById("scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link[href^='#']"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateScrollUI() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;

    let activeId = sections[0] ? sections[0].id : "";
    const offset = window.scrollY + 130;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) activeId = sec.id;
    }
    for (const link of navLinks) {
      const target = link.getAttribute("href").slice(1);
      link.classList.toggle("is-active", target === activeId);
    }
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     2. Interactive Wall-Clock Asynchronous Execution Simulator
     ------------------------------------------------------------------------ */
  const TOTAL_TICKS = 60; // 3.0 seconds @ 20 Hz (dt = 50 ms)
  const CHUNK_LEN = 12;   // H_c = 12 ticks (600 ms)
  const REGRIP_WINDOWS = [
    { start: 15, end: 21 },
    { start: 38, end: 44 }
  ];

  const simState = {
    presetId: "pokebot_dual",
    mode: "sys05_s12", // overwrite | sys05_arr | sys05_s12
    tick: 22,
    playing: false,
    timer: null
  };

  function simulateQueue(delayTicks, stride) {
    const requests = [];
    const tickStates = [];
    let inFlight = null;
    let lastDispatch = -999;
    let activeChunkStart = null;
    let chunkCursor = 0;
    let hasChunk = false;

    for (let t = 0; t < TOTAL_TICKS; t++) {
      // Deliver arriving chunk at start of tick
      let arrivedNow = false;
      if (inFlight && t >= inFlight.arrive) {
        activeChunkStart = t;
        chunkCursor = 0;
        hasChunk = true;
        arrivedNow = true;
        inFlight = null;
      }

      // Single-in-flight dispatch policy
      if (!inFlight && t - lastDispatch >= stride) {
        const req = { dispatch: t, arrive: t + delayTicks };
        requests.push(req);
        inFlight = req;
        lastDispatch = t;
      }

      const rem = hasChunk ? CHUNK_LEN - chunkCursor : 0;
      const inRegrip = REGRIP_WINDOWS.some((w) => t >= w.start && t <= w.end);
      tickStates.push({
        t,
        rem,
        active: hasChunk && rem > 0,
        overdue: !hasChunk || rem <= 0,
        arrivedNow,
        inRegrip,
        cursor: chunkCursor
      });

      if (hasChunk) chunkCursor += 1;
    }
    return { requests, tickStates };
  }

  function renderTimeline() {
    const preset =
      DATA.timelinePresets.find((p) => p.id === simState.presetId) ||
      DATA.timelinePresets[0];
    const outcome = preset.outcomes[simState.mode];
    const stride = simState.mode === "sys05_s12" ? 12 : 1;
    const { requests, tickStates } = simulateQueue(preset.delayTicks, stride);

    const svg = document.getElementById("timeline-svg");
    if (!svg) return;

    const W = 920;
    const H = 266;
    const padL = 132;
    const padR = 24;
    const plotW = W - padL - padR;
    const stepW = plotW / TOTAL_TICKS;
    const xOf = (t) => padL + t * stepW;

    const yTrack1 = 44;  // System 1 in-flight requests
    const yTrack2 = 112; // Chunk buffer r_t
    const yTrack3 = 178; // Local 20 Hz execution
    const trackH = 34;

    let parts = [];
    parts.push(`
      <defs>
        <pattern id="overdue-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="rgba(184, 90, 58, 0.10)"></rect>
          <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(184, 90, 58, 0.42)" stroke-width="2"></line>
        </pattern>
      </defs>
    `);

    // Subtle vertical time grid (every 0.5 s = 10 ticks)
    for (let t = 0; t <= TOTAL_TICKS; t += 10) {
      const x = xOf(t);
      parts.push(`<line x1="${x}" y1="24" x2="${x}" y2="232" stroke="rgba(20,20,19,0.08)" stroke-dasharray="${t === 0 ? "" : "3 3"}" />`);
      parts.push(`<text x="${x}" y="250" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#6b6760">${(t * 0.05).toFixed(1)}s</text>`);
    }

    // Regrip vulnerability shaded bands across tracks 2 and 3
    for (const rw of REGRIP_WINDOWS) {
      const rx = xOf(rw.start);
      const rwPx = (rw.end - rw.start + 1) * stepW;
      parts.push(`<rect x="${rx}" y="98" width="${rwPx}" height="128" rx="4" fill="rgba(184, 90, 58, 0.085)" stroke="rgba(184, 90, 58, 0.22)" stroke-dasharray="3 2" />`);
      parts.push(`<text x="${rx + rwPx / 2}" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#b85a3a">REGRIP WINDOW</text>`);
    }

    // Lane labels
    const lanes = [
      { y: yTrack1, title: "System 1", sub: "Upstream API / VLA" },
      { y: yTrack2, title: "Chunk Buffer", sub: "Active vs r_t ≤ 0" },
      { y: yTrack3, title: simState.mode === "overwrite" ? "Overwrite" : "Sys0.5 (20 Hz)", sub: simState.mode === "overwrite" ? "Open-loop playback" : "Proprio + effort" }
    ];
    for (const lane of lanes) {
      parts.push(`<text x="12" y="${lane.y + 14}" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#141413">${lane.title}</text>`);
      parts.push(`<text x="12" y="${lane.y + 29}" font-family="JetBrains Mono, monospace" font-size="10" fill="#6b6760">${lane.sub}</text>`);
      parts.push(`<rect x="${padL}" y="${lane.y}" width="${plotW}" height="${trackH}" rx="6" fill="rgba(245,243,236,0.55)" stroke="rgba(20,20,19,0.08)" />`);
    }

    // Track 1: Upstream in-flight bars
    requests.forEach((req, idx) => {
      const x1 = xOf(req.dispatch);
      const x2 = xOf(Math.min(TOTAL_TICKS, req.arrive));
      const bw = Math.max(4, x2 - x1);
      const rowOffset = (idx % 2) * 11;
      parts.push(`<rect x="${x1}" y="${yTrack1 + 6 + rowOffset}" width="${bw}" height="10" rx="3" fill="#4a6375" opacity="0.82" />`);
      parts.push(`<circle cx="${x1}" cy="${yTrack1 + 11 + rowOffset}" r="3" fill="#141413" />`);
      if (req.arrive < TOTAL_TICKS) {
        parts.push(`<circle cx="${x2}" cy="${yTrack1 + 11 + rowOffset}" r="3.4" fill="#b85a3a" />`);
      }
    });

    // Track 2: Buffer active vs overdue
    for (const st of tickStates) {
      const x = xOf(st.t);
      if (st.active) {
        const fill = st.arrivedNow ? "#3e533b" : "rgba(88, 105, 84, 0.55)";
        parts.push(`<rect x="${x + 0.6}" y="${yTrack2 + 5}" width="${Math.max(2, stepW - 1.2)}" height="${trackH - 10}" rx="2" fill="${fill}" />`);
      } else {
        parts.push(`<rect x="${x + 0.6}" y="${yTrack2 + 5}" width="${Math.max(2, stepW - 1.2)}" height="${trackH - 10}" rx="2" fill="url(#overdue-hatch)" stroke="rgba(184, 90, 58, 0.35)" stroke-width="0.6" />`);
      }
    }

    // Track 3: Local execution behavior
    for (const st of tickStates) {
      const x = xOf(st.t);
      let fill = "#586954";
      let opacity = 0.72;
      if (simState.mode === "overwrite") {
        if (st.overdue) {
          fill = st.inRegrip ? "#b85a3a" : "#c7b8a8";
          opacity = st.inRegrip ? 0.92 : 0.7;
        } else {
          fill = "#6b6760";
          opacity = st.inRegrip && preset.delayTicks >= 5 ? 0.85 : 0.5;
        }
      } else {
        // Sys0.5 active closed-loop execution
        const overRefresh = simState.mode === "sys05_arr" && preset.delayTicks <= 2;
        if (overRefresh && st.arrivedNow) {
          fill = "#9b6b28";
          opacity = 0.9;
        } else if (st.overdue || st.inRegrip) {
          fill = "#b85a3a"; // active slip-catch & stabilization authority
          opacity = 0.88;
        } else {
          fill = "#586954"; // guided execution
          opacity = 0.78;
        }
      }
      parts.push(`<rect x="${x + 0.6}" y="${yTrack3 + 5}" width="${Math.max(2, stepW - 1.2)}" height="${trackH - 10}" rx="2" fill="${fill}" opacity="${opacity}" />`);
    }

    // Current Playhead Line
    const cur = tickStates[Math.min(TOTAL_TICKS - 1, Math.max(0, simState.tick))];
    const px = xOf(cur.t) + stepW / 2;
    parts.push(`<line x1="${px}" y1="22" x2="${px}" y2="234" stroke="#141413" stroke-width="2" />`);
    parts.push(`<circle cx="${px}" cy="22" r="4.5" fill="#b85a3a" />`);

    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = parts.join("");

    // Update Telemetry Readouts
    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    const overdueCount = tickStates.filter((s) => s.overdue).length;
    const overduePct = Math.round((overdueCount / TOTAL_TICKS) * 100);

    setEl("tel-rtt", `${preset.rttMs.toFixed(1)} ms`);
    setEl("tel-rtt-sub", `p95 ${preset.p95Ms.toFixed(1)} ms · ${preset.source}`);
    setEl("tel-succ", `${outcome.succ.toFixed(1)}%`);
    setEl("tel-succ-sub", `Survival ${outcome.surv.toFixed(1)}%`);
    setEl("tel-calls", `${outcome.calls.toFixed(1)} / 100`);
    setEl("tel-calls-sub", `Simulated overdue ticks: ${overduePct}%`);
    const owSucc = preset.outcomes.overwrite.succ;
    const delta = outcome.succ - owSucc;
    const deltaEl = document.getElementById("tel-delta");
    if (deltaEl) {
      if (simState.mode === "overwrite") {
        deltaEl.textContent = "Baseline";
        deltaEl.className = "telemetry-v";
      } else {
        deltaEl.textContent = `${delta >= 0 ? "+" : ""}${delta.toFixed(1)} pp`;
        deltaEl.className = `telemetry-v ${delta >= 0 ? "telemetry-v--sage" : "telemetry-v--accent"}`;
      }
    }
    setEl("tel-delta-sub", `vs. Overwrite (${owSucc.toFixed(1)}%)`);

    // Tick status narration
    const stateDesc = cur.overdue
      ? simState.mode === "overwrite"
        ? `Buffer empty (r_t = 0) → holding stale target${cur.inRegrip ? " during regrip (high drop risk!)" : ""}.`
        : `Buffer empty (r_t = 0) → Sys0.5 sustains 20 Hz slip-catch & regrip stabilization.`
      : simState.mode === "sys05_arr" && preset.delayTicks <= 2
      ? `Active slot (r_t = ${cur.rem}), but rapid 2-tick resets interrupt local stabilization.`
      : `Active chunk slot (r_t = ${cur.rem})${cur.inRegrip ? " inside low-support regrip window" : ""}.`;

    setEl("tick-readout", `t = ${(cur.t * 0.05).toFixed(2)} s · tick ${cur.t}/59`);
    setEl("timeline-note", `${outcome.note}  [Now: ${stateDesc}]`);

    const scrubber = document.getElementById("timeline-scrubber");
    if (scrubber) scrubber.value = String(cur.t);
  }

  function initTimelineControls() {
    const presetWrap = document.getElementById("timeline-presets");
    if (presetWrap) {
      presetWrap.innerHTML = DATA.timelinePresets
        .map(
          (p) =>
            `<button type="button" class="seg-btn ${p.id === simState.presetId ? "is-active" : ""}" data-preset="${p.id}">${p.label}</button>`
        )
        .join("");
      presetWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-preset]");
        if (!btn) return;
        simState.presetId = btn.dataset.preset;
        presetWrap.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderTimeline();
      });
    }

    const modeWrap = document.getElementById("timeline-modes");
    if (modeWrap) {
      modeWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-mode]");
        if (!btn) return;
        simState.mode = btn.dataset.mode;
        modeWrap.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderTimeline();
      });
    }

    const scrubber = document.getElementById("timeline-scrubber");
    if (scrubber) {
      scrubber.addEventListener("input", () => {
        simState.tick = Number(scrubber.value);
        renderTimeline();
      });
    }

    const playBtn = document.getElementById("timeline-play");
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        simState.playing = !simState.playing;
        playBtn.textContent = simState.playing ? "Pause" : "Play 0.5×";
        if (simState.playing) {
          simState.timer = window.setInterval(() => {
            simState.tick = (simState.tick + 1) % TOTAL_TICKS;
            renderTimeline();
          }, 110);
        } else if (simState.timer) {
          window.clearInterval(simState.timer);
          simState.timer = null;
        }
      });
    }

    renderTimeline();
  }

  /* ------------------------------------------------------------------------
     3. Benchmark Explorer Tabs & Sub-Views
     ------------------------------------------------------------------------ */
  function barCellHTML(val, maxVal, variant) {
    if (val === null || val === undefined) return `<span style="color:var(--ink-faint)">—</span>`;
    const pct = Math.min(100, Math.max(0, (val / maxVal) * 100));
    return `
      <div class="bar-cell">
        <div class="bar-track"><div class="bar-fill ${variant}" style="width:${pct.toFixed(1)}%"></div></div>
        <span>${val.toFixed(1)}%</span>
      </div>
    `;
  }

  // Tab 1: Main Delay Sweep
  let sweepView = "clean";
  function renderMainSweep() {
    const thead = document.getElementById("sweep-thead");
    const tbody = document.getElementById("sweep-tbody");
    if (!thead || !tbody) return;

    if (sweepView === "clean") {
      thead.innerHTML = `
        <tr>
          <th>Method (H_c = 12)</th>
          <th class="num">250 ms</th>
          <th class="num">500 ms</th>
          <th class="num">1000 ms</th>
          <th class="num">Async Mean Succ.</th>
          <th class="num">Async Surv.</th>
          <th class="num">gpm</th>
        </tr>
      `;
      tbody.innerHTML = DATA.mainSweep
        .map((r) => {
          const cls = r.ours ? "row-ours" : r.ref ? "row-ref" : "";
          const bv = r.ours ? "bar-fill--ours" : r.ref ? "" : "";
          return `
            <tr class="${cls}">
              <td>${r.method}</td>
              <td class="num">${barCellHTML(r.clean250, 80, bv)}</td>
              <td class="num">${barCellHTML(r.clean500, 80, bv)}</td>
              <td class="num">${barCellHTML(r.clean1000, 80, bv)}</td>
              <td class="num">${barCellHTML(r.meanSucc, 80, r.ours ? "bar-fill--ours" : "bar-fill--sage")}</td>
              <td class="num">${r.meanSurv.toFixed(1)}%</td>
              <td class="num">${r.gpm.toFixed(2)}</td>
            </tr>
          `;
        })
        .join("");
    } else if (sweepView === "noisy") {
      thead.innerHTML = `
        <tr>
          <th>Method (Noisy Snapshots: 5 mm, 0.06 rad, 0 vel.)</th>
          <th class="num">500 ms Clean</th>
          <th class="num">500 ms Noisy</th>
          <th class="num">1000 ms Clean</th>
          <th class="num">1000 ms Noisy</th>
        </tr>
      `;
      tbody.innerHTML = DATA.mainSweep
        .filter((r) => !r.ref)
        .map((r) => {
          const cls = r.ours ? "row-ours" : "";
          const bv = r.ours ? "bar-fill--ours" : "";
          return `
            <tr class="${cls}">
              <td>${r.method}</td>
              <td class="num">${r.clean500.toFixed(1)}%</td>
              <td class="num">${barCellHTML(r.noisy500, 65, bv)}</td>
              <td class="num">${r.clean1000.toFixed(1)}%</td>
              <td class="num">${barCellHTML(r.noisy1000, 65, bv)}</td>
            </tr>
          `;
        })
        .join("");
    } else {
      thead.innerHTML = `
        <tr>
          <th>Method (1000 ms Severe Depletion & Zero-Retrain H_c = 24)</th>
          <th class="num">1000 ms H_c=12 Succ.</th>
          <th class="num">1000 ms H_c=12 Surv.</th>
          <th class="num">1000 ms H_c=24 Succ.</th>
        </tr>
      `;
      tbody.innerHTML = DATA.mainSweep
        .map((r) => {
          const cls = r.ours ? "row-ours" : r.ref ? "row-ref" : "";
          const bv = r.ours ? "bar-fill--ours" : "";
          return `
            <tr class="${cls}">
              <td>${r.method}</td>
              <td class="num">${barCellHTML(r.clean1000, 40, bv)}</td>
              <td class="num">${barCellHTML(r.hc12Surv, 100, r.ours ? "bar-fill--sage" : "")}</td>
              <td class="num">${barCellHTML(r.hc24Succ, 40, bv)}</td>
            </tr>
          `;
        })
        .join("");
    }
  }

  // Tab 2: 16 Real Latency Traces Explorer
  let traceRegime = "all";
  let traceMetric = "succ"; // succ | surv
  let selectedTraceId = "poke_dual";

  function renderTraceExplorer() {
    const listEl = document.getElementById("trace-list");
    const inspEl = document.getElementById("trace-inspector");
    if (!listEl || !inspEl) return;

    const filtered = DATA.realTraces.filter(
      (t) => traceRegime === "all" || t.regime === traceRegime
    );
    if (!filtered.some((t) => t.id === selectedTraceId) && filtered.length) {
      selectedTraceId = filtered[0].id;
    }

    listEl.innerHTML = filtered
      .map((t) => {
        const sysV = traceMetric === "succ" ? t.sysSucc : t.sysSurv;
        const a2V = traceMetric === "succ" ? t.a2Succ : t.a2Surv;
        const owV = traceMetric === "succ" ? t.owSucc : t.owSurv;
        const maxScale = traceMetric === "succ" ? 85 : 100;
        return `
          <button type="button" class="trace-row-btn ${t.id === selectedTraceId ? "is-selected" : ""}" data-trace-id="${t.id}">
            <span class="trace-name" title="${t.name}">${t.name}</span>
            <span class="trace-lat">${t.p50 < 1000 ? `${t.p50.toFixed(0)} ms` : `${(t.p50 / 1000).toFixed(2)} s`}</span>
            <span class="trace-bars">
              <span class="tbar-line"><span class="tbar-fill" style="width:${(sysV / maxScale) * 100}%; background:#b85a3a;"></span></span>
              <span class="tbar-line"><span class="tbar-fill" style="width:${(a2V / maxScale) * 100}%; background:#586954;"></span></span>
              <span class="tbar-line"><span class="tbar-fill" style="width:${(owV / maxScale) * 100}%; background:#958f86;"></span></span>
            </span>
            <span class="trace-val">${sysV.toFixed(1)}%</span>
          </button>
        `;
      })
      .join("");

    const sel = filtered.find((t) => t.id === selectedTraceId) || filtered[0];
    if (!sel) return;

    const badgeCls =
      sel.source === "LIVE_API"
        ? "source-badge--live"
        : sel.source === "COLAB_GPU"
        ? "source-badge--gpu"
        : "source-badge--calib";
    const badgeTxt =
      sel.source === "LIVE_API"
        ? "Measured Live Cloud API"
        : sel.source === "COLAB_GPU"
        ? "Compiled NVIDIA L4 GPU"
        : "Literature-Calibrated Trace";

    const dOw = sel.sysSucc - sel.owSucc;
    const dSurv = sel.sysSurv - sel.owSurv;
    const callDelta = ((sel.sysCalls - sel.owCalls) / sel.owCalls) * 100;

    inspEl.innerHTML = `
      <span class="source-badge ${badgeCls}">${badgeTxt}</span>
      <h4 class="inspector-title">${sel.name}</h4>
      <div class="inspector-metrics">
        <div class="mini-stat">
          <div class="mini-stat-k">Measured RTT (p50 / p95)</div>
          <div class="mini-stat-v">${sel.p50.toFixed(1)} / ${sel.p95.toFixed(1)} ms</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-k">Sys0.5 stride-12 Succ.</div>
          <div class="mini-stat-v" style="color:var(--accent)">${sel.sysSucc.toFixed(1)}% <span style="font-size:0.74rem; color:var(--sage-strong)">(${dOw >= 0 ? "+" : ""}${dOw.toFixed(1)} pp)</span></div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-k">Sys0.5 Survival Floor</div>
          <div class="mini-stat-v" style="color:var(--sage-strong)">${sel.sysSurv.toFixed(1)}% <span style="font-size:0.74rem">(${dSurv >= 0 ? "+" : ""}${dSurv.toFixed(1)} pp)</span></div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-k">Slow Calls / 100 Ticks</div>
          <div class="mini-stat-v">${sel.sysCalls.toFixed(1)} <span style="font-size:0.74rem; color:var(--ink-muted)">(${callDelta <= -1 ? `${callDelta.toFixed(0)}%` : "0%"} vs OW)</span></div>
        </div>
      </div>
      <div style="font-size:0.82rem; color:var(--ink-muted); background:var(--poster-bg); border:1px solid var(--rule-faint); border-radius:var(--radius-sm); padding:0.75rem 0.85rem;">
        <div style="font-family:var(--font-data); font-size:0.7rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--ink-faint); margin-bottom:0.3rem;">Paired Comparison (3 Core Scenes)</div>
        <div><strong style="color:var(--accent)">Sys0.5 (stride-12):</strong> ${sel.sysSucc.toFixed(1)}% succ · ${sel.sysSurv.toFixed(1)}% surv</div>
        <div><strong>Sys0.5 (on_arrival):</strong> ${sel.sysArrSucc.toFixed(1)}% succ</div>
        <div><strong style="color:var(--sage-strong)">A2C2-style PPO:</strong> ${sel.a2Succ.toFixed(1)}% succ · ${sel.a2Surv.toFixed(1)}% surv</div>
        <div><strong>Overwrite (open-loop):</strong> ${sel.owSucc.toFixed(1)}% succ · ${sel.owSurv.toFixed(1)}% surv</div>
      </div>
      <p style="margin:0; font-size:0.85rem; line-height:1.56; color:var(--ink-body);">${sel.note}</p>
    `;
  }

  // Tab 3: External Controls (E001J)
  function renderExternalControls() {
    const tbody = document.getElementById("e001j-tbody");
    if (!tbody) return;
    tbody.innerHTML = DATA.externalControls
      .map((r) => {
        const cls = r.ours ? "row-ours" : "";
        const bv = r.ours ? "bar-fill--ours" : "";
        const latBadge = r.overBudget
          ? `<span class="delta-pill delta-pill--warn">${r.latM3} / ${r.latL4} ms (>50ms!)</span>`
          : `${r.latM3.toFixed(3)} / ${r.latL4.toFixed(3)} ms`;
        return `
          <tr class="${cls}">
            <td>${r.name}</td>
            <td class="num">${r.d250.toFixed(1)}%</td>
            <td class="num">${barCellHTML(r.d500, 60, bv)}</td>
            <td class="num">${barCellHTML(r.d1000, 30, bv)}</td>
            <td class="num">${barCellHTML(r.asyncSucc, 50, r.ours ? "bar-fill--ours" : "bar-fill--sage")}</td>
            <td class="num">${r.asyncSurv.toFixed(1)}%</td>
            <td class="num">${r.s12_250.toFixed(1)}%</td>
            <td class="num">${r.rough.toFixed(3)}</td>
            <td class="num">${latBadge}</td>
          </tr>
        `;
      })
      .join("");
  }

  // Tab 4: Zero-Shot Transfer & Drift (E001F)
  let transferMode = "drift";
  function renderTransferSuite() {
    const suite = DATA.transferSuites[transferMode];
    const titleEl = document.getElementById("transfer-title");
    const noteEl = document.getElementById("transfer-note");
    const tbody = document.getElementById("transfer-tbody");
    if (!suite || !tbody) return;
    if (titleEl) titleEl.textContent = suite.title;
    if (noteEl) noteEl.textContent = suite.note;

    tbody.innerHTML = suite.rows
      .map((r) => {
        const cls = r.ours ? "row-ours" : r.ref ? "row-ref" : "";
        const bv = r.ours ? "bar-fill--ours" : "";
        return `
          <tr class="${cls}">
            <td>${r.method}</td>
            <td class="num">${r.d250}</td>
            <td class="num">${barCellHTML(r.s500, 55, bv)} <span style="font-size:0.72rem; color:var(--ink-muted)">(${r.d500.split("/")[1].trim()}% surv)</span></td>
            <td class="num">${barCellHTML(r.s1000, 35, bv)} <span style="font-size:0.72rem; color:var(--ink-muted)">(${r.d1000.split("/")[1].trim()}% surv)</span></td>
          </tr>
        `;
      })
      .join("");
  }

  function initBenchmarkTabs() {
    const tabBtns = document.querySelectorAll(".tab-btn[data-tab]");
    const tabPanels = document.querySelectorAll(".tab-panel[data-panel]");
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.tab;
        tabBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        tabPanels.forEach((p) => p.classList.toggle("is-active", p.dataset.panel === key));
      });
    });

    const sweepControls = document.getElementById("sweep-controls");
    if (sweepControls) {
      sweepControls.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-sweep]");
        if (!btn) return;
        sweepView = btn.dataset.sweep;
        sweepControls.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderMainSweep();
      });
    }

    const regimeWrap = document.getElementById("trace-regimes");
    if (regimeWrap) {
      regimeWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-regime]");
        if (!btn) return;
        traceRegime = btn.dataset.regime;
        regimeWrap.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderTraceExplorer();
      });
    }

    const metricWrap = document.getElementById("trace-metric-toggle");
    if (metricWrap) {
      metricWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-metric]");
        if (!btn) return;
        traceMetric = btn.dataset.metric;
        metricWrap.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderTraceExplorer();
      });
    }

    const traceList = document.getElementById("trace-list");
    if (traceList) {
      traceList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-trace-id]");
        if (!btn) return;
        selectedTraceId = btn.dataset.traceId;
        renderTraceExplorer();
      });
    }

    const transferCtrl = document.getElementById("transfer-controls");
    if (transferCtrl) {
      transferCtrl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-transfer]");
        if (!btn) return;
        transferMode = btn.dataset.transfer;
        transferCtrl.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderTransferSuite();
      });
    }

    renderMainSweep();
    renderTraceExplorer();
    renderExternalControls();
    renderTransferSuite();
  }

  /* ------------------------------------------------------------------------
     4. Interactive H2 SVG Charts (Pacing + Frozen Upstream Co-Scaling)
     ------------------------------------------------------------------------ */
  function renderH2PacingChart() {
    const svg = document.getElementById("h2-pacing-svg");
    if (!svg) return;
    const W = 480;
    const H = 250;
    const padL = 42;
    const padR = 16;
    const padT = 30;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yOf = (v) => padT + plotH - (v / 90) * plotH;

    let out = [];
    for (let v = 0; v <= 80; v += 20) {
      const y = yOf(v);
      out.push(`<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(20,20,19,0.08)" />`);
      out.push(`<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" fill="#6b6760">${v}%</text>`);
    }

    const groups = DATA.pacingComparison;
    const groupW = plotW / groups.length;
    const barW = 20;

    groups.forEach((g, i) => {
      const cx = padL + i * groupW + groupW / 2;
      const x1 = cx - barW * 1.55;
      const x2 = cx - barW * 0.45;
      const x3 = cx + barW * 0.65;

      // Overwrite reference
      const yOw = yOf(g.owRef);
      out.push(`<rect x="${x1}" y="${yOw}" width="${barW}" height="${padT + plotH - yOw}" rx="3" fill="#c7c2b8" />`);
      out.push(`<text x="${x1 + barW / 2}" y="${yOw - 5}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#6b6760">${g.owRef.toFixed(0)}</text>`);

      // Sys0.5 on_arrival
      const yArr = yOf(g.sysArr);
      out.push(`<rect x="${x2}" y="${yArr}" width="${barW}" height="${padT + plotH - yArr}" rx="3" fill="#586954" opacity="0.72" />`);
      out.push(`<text x="${x2 + barW / 2}" y="${yArr - 5}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#3e533b">${g.sysArr.toFixed(0)}</text>`);

      // Sys0.5 stride-12
      const yS12 = yOf(g.sysS12);
      out.push(`<rect x="${x3}" y="${yS12}" width="${barW}" height="${padT + plotH - yS12}" rx="3" fill="#b85a3a" />`);
      out.push(`<text x="${x3 + barW / 2}" y="${yS12 - 5}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#b85a3a">${g.sysS12.toFixed(1)}</text>`);

      // Call reduction pill above group
      if (g.callCut <= -10) {
        out.push(`<rect x="${cx - 34}" y="5" width="68" height="17" rx="8.5" fill="rgba(184,90,58,0.11)" stroke="rgba(184,90,58,0.3)" />`);
        out.push(`<text x="${cx}" y="16.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#b85a3a">${g.callCut}% req</text>`);
      }

      out.push(`<text x="${cx}" y="${H - 22}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#141413">${g.delay}</text>`);
      out.push(`<text x="${cx}" y="${H - 8}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#958f86">${g.scope}</text>`);
    });

    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = out.join("");
  }

  let selectedCoIdx = 3;
  function renderH2CoScaleChart() {
    const svg = document.getElementById("h2-coscale-svg");
    const readout = document.getElementById("coscale-readout");
    if (!svg) return;

    const W = 480;
    const H = 250;
    const padL = 42;
    const padR = 26;
    const padT = 24;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const pts = DATA.coscaling;
    const xOf = (i) => padL + (i / (pts.length - 1)) * plotW;
    const yOf = (v) => padT + plotH - (v / 42) * plotH;

    let out = [];
    for (let v = 0; v <= 40; v += 10) {
      const y = yOf(v);
      out.push(`<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(20,20,19,0.08)" />`);
      out.push(`<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" fill="#6b6760">${v}%</text>`);
    }

    // Highlight selected checkpoint column
    const sx = xOf(selectedCoIdx);
    out.push(`<line x1="${sx}" y1="${padT}" x2="${sx}" y2="${padT + plotH}" stroke="rgba(184,90,58,0.28)" stroke-dasharray="4 3" stroke-width="1.5" />`);

    const series = [
      { key: "ttac24", color: "#958f86", dash: "4 4", width: 2 },
      { key: "ow24", color: "#6b6760", dash: "", width: 2.2 },
      { key: "sys12", color: "#586954", dash: "", width: 2.4 },
      { key: "sys24", color: "#b85a3a", dash: "", width: 3.2 }
    ];

    for (const s of series) {
      const d = pts
        .map((p, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(p[s.key]).toFixed(1)}`)
        .join(" ");
      out.push(`<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.width}" stroke-dasharray="${s.dash}" stroke-linecap="round" stroke-linejoin="round" />`);
      pts.forEach((p, i) => {
        const r = i === selectedCoIdx ? 5.5 : 3.8;
        out.push(`<circle cx="${xOf(i)}" cy="${yOf(p[s.key])}" r="${r}" fill="${s.color}" stroke="#ffffff" stroke-width="1.5" style="cursor:pointer" data-coidx="${i}" />`);
      });
    }

    // X-axis labels & invisible hit columns
    pts.forEach((p, i) => {
      const x = xOf(i);
      const isSel = i === selectedCoIdx;
      out.push(`<text x="${x}" y="${H - 22}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="${isSel ? "700" : "500"}" fill="${isSel ? "#b85a3a" : "#141413"}">${p.ckpt}</text>`);
      out.push(`<text x="${x}" y="${H - 8}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#958f86">0ms: ${p.zeroMs}%</text>`);
      out.push(`<rect x="${x - 35}" y="${padT}" width="70" height="${plotH + 34}" fill="transparent" style="cursor:pointer" data-coidx="${i}" />`);
    });

    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = out.join("");

    const sel = pts[selectedCoIdx];
    if (readout && sel) {
      readout.innerHTML = `
        Upstream <strong>${sel.ckpt}</strong> (0 ms ref: ${sel.zeroMs}%) →
        <strong style="color:var(--accent)">Sys0.5 Hc=24: ${sel.sys24.toFixed(1)}%</strong> ·
        <strong style="color:var(--sage-strong)">Sys0.5 Hc=12: ${sel.sys12.toFixed(1)}%</strong> ·
        Overwrite: ${sel.ow24.toFixed(1)}% · TTAC*: ${sel.ttac24.toFixed(1)}%
      `;
    }
  }

  const coSvg = document.getElementById("h2-coscale-svg");
  if (coSvg) {
    coSvg.addEventListener("click", (e) => {
      const target = e.target.closest("[data-coidx]");
      if (!target) return;
      selectedCoIdx = Number(target.dataset.coidx);
      renderH2CoScaleChart();
    });
    coSvg.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-coidx]");
      if (!target) return;
      const idx = Number(target.dataset.coidx);
      if (idx !== selectedCoIdx) {
        selectedCoIdx = idx;
        renderH2CoScaleChart();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. RUA Community Lens Switcher, FAQ Toggle, BibTeX Copy & Lightbox
     ------------------------------------------------------------------------ */
  const lensControls = document.getElementById("lens-controls");
  const lensPanels = Array.from(document.querySelectorAll(".lens-panel[data-lens-panel]"));
  if (lensControls && lensPanels.length) {
    lensControls.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lens]");
      if (!btn) return;
      const key = btn.dataset.lens;
      lensControls.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      lensPanels.forEach((p) => p.classList.toggle("is-active", p.dataset.lensPanel === key));
    });
  }

  const faqToggle = document.getElementById("faq-toggle-all");
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  if (faqToggle && faqItems.length) {
    faqToggle.addEventListener("click", () => {
      const allOpen = faqItems.every((d) => d.open);
      faqItems.forEach((d) => {
        d.open = !allOpen;
      });
      faqToggle.textContent = allOpen ? "Expand all" : "Collapse all";
    });
  }

  const copyBtn = document.getElementById("copy-bibtex");
  const bibtexPre = document.getElementById("bibtex-text");
  if (copyBtn && bibtexPre) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibtexPre.textContent.trim());
        copyBtn.textContent = "Copied!";
        window.setTimeout(() => {
          copyBtn.textContent = "Copy BibTeX";
        }, 1800);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(bibtexPre);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        copyBtn.textContent = "Selected — Cmd/Ctrl+C";
        window.setTimeout(() => {
          copyBtn.textContent = "Copy BibTeX";
        }, 2000);
      }
    });
  }

  // Lightbox for high-resolution figures
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".figure-frame[data-zoom-src]").forEach((frame) => {
    frame.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = frame.dataset.zoomSrc;
      lightboxImg.alt = frame.dataset.zoomTitle || "Expanded figure";
      if (lightboxTitle) lightboxTitle.textContent = frame.dataset.zoomTitle || "Figure";
      lightbox.classList.add("is-open");
    });
  });

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove("is-open");
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  initTimelineControls();
  initBenchmarkTabs();
  renderH2PacingChart();
  renderH2CoScaleChart();
})();
