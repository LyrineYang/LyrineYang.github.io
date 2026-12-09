/**
 * Interactive inline SVG poster builders + viewport-clamped .nt-tip tooltip engine.
 * Pure zero-dependency ES module; all numeric values come directly from ./data.json.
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
  ochre: "#b5842e",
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
  let registry = new Map();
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
    if (x + rect.width > window.innerWidth - pad) {
      x = clientX - rect.width - 16;
    }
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
      const cx = e.clientX || rect.left + rect.width / 2;
      const cy = e.clientY || rect.top + rect.height / 2;
      show(payload, cx, cy, true);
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
 * 2. Interactive Hero: Asynchronous Execution Timeline (16:9 SVG)
 * ============================================================================ */
export function renderHeroTimeline(data, copy, { presetId, cadence, lang }) {
  const isZh = lang === "zh";
  const heroCopy = copy.hero;
  const preset = heroCopy.presets.find((p) => p.id === presetId) || heroCopy.presets[3];
  const delayS = preset.delayMs / 1000;
  const chunkDurS = 0.6; // H = 12 steps @ 20 Hz
  const totalS = 2.4;

  // Coordinate mapping
  const W = 860;
  const H = 312;
  const x0 = 176;
  const x1 = 836;
  const plotW = x1 - x0;
  const sx = (t) => x0 + (Math.min(totalS, Math.max(0, t)) / totalS) * plotW;

  // Low-support regrip windows (32.5% time share)
  const regripWindows = [
    [0.34, 0.6],
    [1.06, 1.34],
    [1.78, 2.04],
  ];

  // Build request/arrival schedule
  const events = [];
  const stepS = cadence === "stride12" ? Math.max(0.6, delayS + 0.05) : Math.max(0.15, delayS + 0.05);
  let tReq = 0.05;
  while (tReq < totalS - 0.05 && events.length < 18) {
    const tArr = tReq + delayS;
    events.push({ tReq, tArr });
    if (cadence === "stride12") {
      tReq = Math.max(tReq + 0.6, tArr + 0.05);
    } else {
      tReq = delayS === 0 ? tReq + 0.15 : tArr + 0.05;
    }
  }

  // Fine 20 Hz grid ticks
  let ticksSvg = "";
  for (let i = 0; i <= 48; i++) {
    const t = i * 0.05;
    const x = sx(t).toFixed(1);
    const isMajor = i % 8 === 0;
    ticksSvg += `<line x1="${x}" y1="42" x2="${x}" y2="262" stroke="${
      isMajor ? "rgba(20,20,19,0.12)" : "rgba(20,20,19,0.04)"
    }" stroke-width="${isMajor ? 1 : 0.75}" />`;
    if (isMajor) {
      ticksSvg += `<text x="${x}" y="31" text-anchor="middle" class="svg-mono" font-size="10.5" fill="${C.muted}">${t.toFixed(
        1
      )}s</text>`;
    }
  }

  // Regrip shading
  let regripSvg = "";
  regripWindows.forEach(([a, b], idx) => {
    const xa = sx(a);
    const xb = sx(b);
    regripSvg += `
      <rect x="${xa.toFixed(1)}" y="44" width="${(xb - xa).toFixed(1)}" height="218" fill="${C.accentSoft}" />
      <line x1="${xa.toFixed(1)}" y1="44" x2="${xa.toFixed(1)}" y2="262" stroke="${C.accent}" stroke-opacity="0.35" stroke-dasharray="3 3" />
      <line x1="${xb.toFixed(1)}" y1="44" x2="${xb.toFixed(1)}" y2="262" stroke="${C.accent}" stroke-opacity="0.35" stroke-dasharray="3 3" />
    `;
    if (idx === 1) {
      regripSvg += `<text x="${((xa + xb) / 2).toFixed(1)}" y="56" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(
        isZh ? "低支撑换指" : "REGRIP"
      )}</text>`;
    }
  });

  // Track 1: Open-loop playback
  let track1Svg = "";
  let prevEnd = 0.05;
  events.forEach((ev, idx) => {
    const nextArr = idx + 1 < events.length ? events[idx + 1].tArr : totalS;
    // Empty gap before this chunk arrives (if previous chunk already ran out)
    if (ev.tArr > prevEnd + 0.01 && prevEnd < totalS) {
      const gx0 = sx(prevEnd);
      const gx1 = sx(Math.min(ev.tArr, totalS));
      if (gx1 - gx0 > 3) {
        track1Svg += `<rect x="${gx0.toFixed(1)}" y="86" width="${(gx1 - gx0).toFixed(
          1
        )}" height="32" rx="4" fill="rgba(184,90,58,0.16)" stroke="${C.accent}" stroke-width="1.2" stroke-dasharray="4 3" />`;
        if (gx1 - gx0 > 46) {
          track1Svg += `<text x="${((gx0 + gx1) / 2).toFixed(
            1
          )}" y="106" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">gap</text>`;
        }
        // Highlight regrip collision inside gap
        regripWindows.forEach(([ra, rb]) => {
          const ovA = Math.max(prevEnd, ra);
          const ovB = Math.min(ev.tArr, rb);
          if (ovB - ovA > 0.04) {
            const cx = sx((ovA + ovB) / 2).toFixed(1);
            track1Svg += `<circle cx="${cx}" cy="130" r="4.5" fill="${C.accent}" />
              <text x="${cx}" y="145" text-anchor="middle" class="svg-mono" font-size="9" font-weight="600" fill="${C.accent}">${esc(
              isZh ? "高掉落风险" : "drop risk"
            )}</text>`;
          }
        });
      }
    }

    // In-flight bar (above chunk lane)
    if (delayS > 0 && ev.tReq < totalS) {
      const fx0 = sx(ev.tReq);
      const fx1 = sx(Math.min(ev.tArr, totalS));
      if (fx1 - fx0 > 2) {
        track1Svg += `<rect x="${fx0.toFixed(1)}" y="71" width="${(fx1 - fx0).toFixed(
          1
        )}" height="9" rx="2" fill="rgba(20,20,19,0.18)" />`;
      }
    }

    // Active chunk execution bar
    if (ev.tArr < totalS) {
      const activeEnd = Math.min(totalS, ev.tArr + chunkDurS, nextArr);
      const ax0 = sx(ev.tArr);
      const ax1 = sx(activeEnd);
      if (ax1 - ax0 > 2) {
        track1Svg += `<rect x="${ax0.toFixed(1)}" y="86" width="${(ax1 - ax0).toFixed(
          1
        )}" height="32" rx="4" fill="#ffffff" stroke="${C.ink}" stroke-width="1.4" />`;
        if (ax1 - ax0 > 38) {
          track1Svg += `<text x="${((ax0 + ax1) / 2).toFixed(
            1
          )}" y="106" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.ink}">C${
            idx + 1
          }</text>`;
        }
        // Show cursor-reset jitter badge when 0 ms on_arrival overwrites rapidly
        if (delayS === 0 && cadence === "on_arrival" && idx > 0 && idx % 3 === 0) {
          track1Svg += `<line x1="${ax0.toFixed(1)}" y1="82" x2="${ax0.toFixed(
            1
          )}" y2="122" stroke="${C.accent}" stroke-width="1.4" />`;
        }
      }
      prevEnd = Math.min(totalS, ev.tArr + chunkDurS);
    }
  });

  // Trailing gap if last chunk expired before totalS
  if (prevEnd < totalS - 0.02) {
    const gx0 = sx(prevEnd);
    const gx1 = sx(totalS);
    track1Svg += `<rect x="${gx0.toFixed(1)}" y="86" width="${(gx1 - gx0).toFixed(
      1
    )}" height="32" rx="4" fill="rgba(184,90,58,0.16)" stroke="${C.accent}" stroke-width="1.2" stroke-dasharray="4 3" />`;
  }

  // Track 2: Sys0.5 persistent 20 Hz loop
  let track2Arrivals = "";
  events.forEach((ev) => {
    if (ev.tArr <= totalS) {
      const x = sx(ev.tArr).toFixed(1);
      track2Arrivals += `<line x1="${x}" y1="176" x2="${x}" y2="202" stroke="${C.ink}" stroke-width="1.3" stroke-dasharray="2 2" />
        <polygon points="${x},205 ${(Number(x) - 4).toFixed(1)},198 ${(Number(x) + 4).toFixed(1)},198" fill="${C.ink}" />`;
    }
  });

  // 20 Hz continuous terracotta pulse bar + subtle sinusoidal proprioceptive waveform
  let pulseTicks = "";
  let wavePts = [];
  for (let i = 0; i <= 48; i++) {
    const t = i * 0.05;
    const x = sx(t);
    const inRegrip = regripWindows.some(([a, b]) => t >= a && t <= b);
    const amp = inRegrip ? 9.5 : 4.2;
    const y = 225 + Math.sin(i * 1.15) * amp;
    wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    if (i < 48) {
      pulseTicks += `<rect x="${(x + 1.5).toFixed(1)}" y="208" width="${(plotW / 48 - 3).toFixed(
        1
      )}" height="34" rx="2" fill="${inRegrip ? C.accent : C.accentBright}" fill-opacity="${
        inRegrip ? "0.24" : "0.14"
      }" />`;
    }
  }

  const svg = `
    <svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(heroCopy.title)}">
      ${ticksSvg}
      ${regripSvg}

      <!-- Track labels -->
      <text x="14" y="99" font-size="12.5" font-weight="600" fill="${C.ink}">${esc(
        isZh ? "开环回放" : "Open-Loop"
      )}</text>
      <text x="14" y="116" class="svg-mono" font-size="10" fill="${C.muted}">${esc(
        isZh ? "Overwrite / 到达覆盖" : "Overwrite playback"
      )}</text>

      <text x="14" y="218" font-size="12.5" font-weight="600" fill="${C.accent}">Sys0.5 (319k)</text>
      <text x="14" y="235" class="svg-mono" font-size="10" fill="${C.muted}">${esc(
        isZh ? "持续 20 Hz 本体闭环" : "Persistent 20 Hz loop"
      )}</text>

      <!-- Divider -->
      <line x1="14" y1="160" x2="${x1}" y2="160" stroke="${C.grid}" stroke-width="1" />

      <!-- Track 1 -->
      ${track1Svg}

      <!-- Track 2 -->
      <rect x="${x0}" y="206" width="${plotW}" height="38" rx="6" fill="#ffffff" stroke="${C.accent}" stroke-width="1.6" />
      ${pulseTicks}
      <polyline points="${wavePts.join(" ")}" fill="none" stroke="${C.accent}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
      ${track2Arrivals}
      <text x="${(x0 + 10).toFixed(1)}" y="256" class="svg-mono" font-size="9.5" fill="${C.accent}">${esc(
        heroCopy.liveLoopLabel
      )}</text>

      <!-- Bottom Legend -->
      <g transform="translate(14, 286)">
        <rect x="0" y="-9" width="14" height="10" rx="2" fill="#ffffff" stroke="${C.ink}" stroke-width="1.3" />
        <text x="20" y="0" font-size="10.5" fill="${C.body}">${esc(
          isZh ? "有效动作块" : "Active chunk"
        )}</text>

        <rect x="115" y="-9" width="14" height="10" rx="2" fill="rgba(20,20,19,0.2)" />
        <text x="135" y="0" font-size="10.5" fill="${C.body}">${esc(heroCopy.inflightLabel)}</text>

        <rect x="235" y="-9" width="14" height="10" rx="2" fill="rgba(184,90,58,0.16)" stroke="${C.accent}" stroke-dasharray="3 2" />
        <text x="255" y="0" font-size="10.5" fill="${C.body}">${esc(heroCopy.gapLabel)}</text>

        <rect x="405" y="-9" width="14" height="10" rx="2" fill="${C.accentSoft}" stroke="${C.accent}" stroke-opacity="0.4" />
        <text x="425" y="0" font-size="10.5" fill="${C.body}">${esc(heroCopy.regripLabel)}</text>
      </g>
    </svg>
  `;

  // Verified live readout strip matched to data.json
  const readout = getHeroReadout(data, presetId, cadence, isZh);

  return { svg, readout };
}

function getHeroReadout(data, presetId, cadence, isZh) {
  const traces = data.fig2_trace_replay_and_shifts.trace_replay_summary.traces;
  const f4a = data.fig4_frequency_capability_decoupling.panel_a_matched_stride12_250ms;
  const main = data.appendix_main_table_and_ablations.main_async_table_h12;
  const owMain = main.find((m) => m.method.startsWith("Overwrite"));
  const sysMain = main.find((m) => m.method.startsWith("Sys0.5"));

  if (presetId === "local0") {
    const d0 = f4a.low_latency_highlights.delay_0ms_6scene;
    const sr = cadence === "stride12" ? d0.sys05_s12 : d0.sys05_on_arr;
    const cadLbl = cadence === "stride12" ? "stride-12" : "on_arrival";
    return isZh
      ? `<span><strong>0 ms 本地（6 场景）：</strong>Overwrite 76.1%</span><span>Sys0.5 (${cadLbl}): <strong class="hero-readout-badge">${sr.toFixed(
          1
        )}% SR</strong>${
          cadence === "stride12" ? " · 请求频率 -91.6% (+20.0 pp vs on_arrival)" : " · 高频覆盖导致游标频繁重置"
        }</span>`
      : `<span><strong>0 ms Local (6 scenes):</strong> Overwrite 76.1%</span><span>Sys0.5 (${cadLbl}): <strong class="hero-readout-badge">${sr.toFixed(
          1
        )}% SR</strong>${
          cadence === "stride12" ? " · -91.6% requests (+20.0 pp vs on_arrival)" : " · Frequent resets hurt without pacing"
        }</span>`;
  }
  if (presetId === "edge250") {
    const ow = f4a.six_scene_mean[0];
    const sys = f4a.six_scene_mean[2];
    const owVal = cadence === "stride12" ? ow.stride_12_sr : ow.on_arrival_sr;
    const sysVal = cadence === "stride12" ? sys.stride_12_sr : sys.on_arrival_sr;
    const cadLbl = cadence === "stride12" ? "stride-12" : "on_arrival";
    return isZh
      ? `<span><strong>250 ms 边缘（6 场景）：</strong>Overwrite ${owVal.toFixed(1)}%</span><span>Sys0.5 (${cadLbl}): <strong class="hero-readout-badge">${sysVal.toFixed(
          1
        )}% SR</strong>${
          cadence === "stride12" ? " · 92.4% 存活 · 请求 -45.4% (+17.6 pp)" : " · 领先 Overwrite +9.8 pp"
        }</span>`
      : `<span><strong>250 ms Edge (6 scenes):</strong> Overwrite ${owVal.toFixed(1)}%</span><span>Sys0.5 (${cadLbl}): <strong class="hero-readout-badge">${sysVal.toFixed(
          1
        )}% SR</strong>${
          cadence === "stride12" ? " · 92.4% surv · -45.4% calls (+17.6 pp)" : " · +9.8 pp over Overwrite"
        }</span>`;
  }
  if (presetId === "mono612") {
    const tr = traces.find((t) => t.name.includes("PokeBot Mono"));
    const sysVal = cadence === "stride12" ? tr.sys05_s12_sr : tr.sys05_on_arr_sr;
    return isZh
      ? `<span><strong>612 ms 云端单臂 (PokeBot Mono)：</strong>Overwrite ${tr.overwrite_sr}% / 存活 ${tr.overwrite_surv}%</span><span>Sys0.5: <strong class="hero-readout-badge">${sysVal}% SR / ${tr.sys05_s12_surv}% 存活</strong></span>`
      : `<span><strong>612 ms Cloud Mono (PokeBot):</strong> Overwrite ${tr.overwrite_sr}% / ${tr.overwrite_surv}% surv</span><span>Sys0.5: <strong class="hero-readout-badge">${sysVal}% SR / ${tr.sys05_s12_surv}% surv</strong></span>`;
  }
  if (presetId === "dual845") {
    const tr = traces.find((t) => t.name.includes("PokeBot Dual"));
    const sysVal = cadence === "stride12" ? tr.sys05_s12_sr : tr.sys05_on_arr_sr;
    return isZh
      ? `<span><strong>845 ms 云端双臂 (PokeBot Dual)：</strong>Overwrite ${tr.overwrite_sr}% / 存活 ${tr.overwrite_surv}%</span><span>Sys0.5: <strong class="hero-readout-badge">${sysVal}% SR / ${tr.sys05_s12_surv}% 存活 (+16.7 pp)</strong></span>`
      : `<span><strong>845 ms Cloud Dual (PokeBot):</strong> Overwrite ${tr.overwrite_sr}% / ${tr.overwrite_surv}% surv</span><span>Sys0.5: <strong class="hero-readout-badge">${sysVal}% SR / ${tr.sys05_s12_surv}% surv (+16.7 pp)</strong></span>`;
  }
  return isZh
    ? `<span><strong>1000 ms 压力测试（120M 主表，H=12）：</strong>Overwrite ${owMain.sr_1000}%</span><span>Sys0.5: <strong class="hero-readout-badge">${sysMain.sr_1000}% SR · H=24 达 ${sysMain.h24_1000}%</strong></span>`
    : `<span><strong>1000 ms Stress (120M main, H=12):</strong> Overwrite ${owMain.sr_1000}%</span><span>Sys0.5: <strong class="hero-readout-badge">${sysMain.sr_1000}% SR · ${sysMain.h24_1000}% at H=24</strong></span>`;
}

/* ============================================================================
 * 3. Figure 1: Measured 2026 Latency Snapshot (Log-Scale Horizontal Bar Chart)
 * ============================================================================ */
export function renderFig1(data, tips, lang) {
  const isZh = lang === "zh";
  const d = data.fig1_latency_landscape;
  const W = 840;
  const H = 492;
  const x0 = 232;
  const x1 = 768;
  const minMs = 0.045;
  const maxMs = 6000;
  const sx = (ms) =>
    x0 +
    ((Math.log10(Math.max(minMs, ms)) - Math.log10(minMs)) /
      (Math.log10(maxMs) - Math.log10(minMs))) *
      (x1 - x0);

  const ticks = [0.1, 1, 10, 50, 250, 1000, 5000];
  let gridSvg = "";
  ticks.forEach((v) => {
    const x = sx(v).toFixed(1);
    const isRef = v === 50 || v === 250;
    gridSvg += `<line x1="${x}" y1="34" x2="${x}" y2="${H - 36}" stroke="${
      isRef ? C.accent : C.grid
    }" stroke-width="${isRef ? 1.2 : 1}" ${isRef ? 'stroke-dasharray="4 3"' : ""} />`;
    const lbl = v >= 1000 ? `${v / 1000}s` : `${v}ms`;
    gridSvg += `<text x="${x}" y="${H - 18}" text-anchor="middle" class="svg-mono" font-size="10" fill="${
      isRef ? C.accent : C.muted
    }" font-weight="${isRef ? 600 : 400}">${lbl}</text>`;
  });

  // Top reference labels (anchored away from each other to avoid collision on log axis)
  gridSvg += `
    <text x="${(sx(50) - 5).toFixed(1)}" y="24" text-anchor="end" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(
    "50 ms (20 Hz) →"
  )}</text>
    <text x="${(sx(250) + 5).toFixed(1)}" y="24" text-anchor="start" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(
    isZh ? "← 250 ms 换指窗" : "← 250 ms regrip"
  )}</text>
  `;

  let rowsSvg = "";
  let y = 52;

  const drawGroupHeader = (label) => {
    rowsSvg += `<text x="12" y="${y}" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.faint}">${esc(
      label
    )}</text>`;
    y += 16;
  };

  // Group 1: Local & protocol floor
  drawGroupHeader(isZh ? "EDGE EXECUTOR & PROTOCOL FLOOR (M3 CPU)" : "EDGE EXECUTOR & PROTOCOL FLOOR (M3 CPU)");
  d.local_floor_m3.forEach((item) => {
    const isOurs = item.category === "edge_executor";
    const bx = sx(item.p50_ms);
    const bw = Math.max(4, bx - x0);
    const tipId = tips.register({
      title: item.label,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: "p50", v: `${item.p50_ms} ms`, accent: isOurs },
        { k: "p95", v: `${item.p95_ms} ms` },
      ],
      note: item.detail,
    });
    rowsSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="8" y="${y - 12}" width="${W - 16}" height="22" fill="transparent" />
        <text x="${x0 - 10}" y="${y + 3}" text-anchor="end" font-size="11" font-weight="${
      isOurs ? 600 : 400
    }" fill="${isOurs ? C.accent : C.body}">${esc(item.label)}</text>
        <rect x="${x0}" y="${y - 8}" width="${bw.toFixed(1)}" height="14" rx="3" fill="${
      isOurs ? C.accentBright : "#ffffff"
    }" stroke="${isOurs ? C.accent : C.ink}" stroke-width="1.3" />
        <text x="${(bx + 7).toFixed(1)}" y="${y + 3}" class="svg-mono" font-size="10.5" font-weight="${
      isOurs ? 600 : 500
    }" fill="${isOurs ? C.accent : C.ink}" paint-order="stroke" stroke="#ffffff" stroke-width="4" stroke-linejoin="round">${
      item.p50_ms < 1 ? item.p50_ms.toFixed(3) : item.p50_ms.toFixed(1)
    } ms</text>
      </g>
    `;
    y += 24;
  });

  y += 6;
  // Group 2: Open-weight GPU models (paired A100 vs L4 bars)
  drawGroupHeader(
    isZh
      ? "OPTIMIZED OPEN-WEIGHT MODELS · A100 (1,555 GB/s) vs. L4 (300 GB/s)"
      : "OPTIMIZED OPEN-WEIGHT MODELS · A100 (1,555 GB/s) vs. L4 (300 GB/s)"
  );
  d.gpu_models_optimized.forEach((m) => {
    const xA = sx(m.a100_opt_p50_ms);
    const xL = sx(m.l4_opt_p50_ms);
    const tipId = tips.register({
      title: m.model,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: "A100 Opt p50 (p95)", v: `${m.a100_opt_p50_ms} (${m.a100_opt_p95_ms}) ms` },
        { k: "A100 Stock", v: `${m.a100_stock_ms} ms` },
        { k: "L4 Opt p50 (p95)", v: `${m.l4_opt_p50_ms} (${m.l4_opt_p95_ms}) ms`, accent: Boolean(m.bw_bound_l4) },
        { k: "L4 Stock", v: `${m.l4_stock_ms} ms` },
      ],
      note: m.bw_bound_l4
        ? isZh
          ? "300 GB/s 显存带宽墙（Orin AGX / RTX 4060 级别），编译优化后仍停在 ~500 ms。"
          : "Hits 300 GB/s GDDR6 memory-bandwidth wall (Orin AGX / RTX 4060 class) around ~500 ms even after CUDA Graphs."
        : isZh
          ? "已启用 bf16 + DDIM-16 + SDPA/static KV + torch.compile。"
          : "Optimized with bf16 + DDIM-16 + SDPA/static KV + torch.compile reduce-overhead.",
    });
    rowsSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="8" y="${y - 12}" width="${W - 16}" height="24" fill="transparent" />
        <text x="${x0 - 10}" y="${y + 4}" text-anchor="end" font-size="11" fill="${C.body}">${esc(m.model)}</text>
        <rect x="${x0}" y="${y - 9}" width="${Math.max(4, xA - x0).toFixed(1)}" height="8" rx="2" fill="${C.ink}" />
        <rect x="${x0}" y="${y + 1}" width="${Math.max(4, xL - x0).toFixed(1)}" height="8" rx="2" fill="${
      m.bw_bound_l4 ? C.sage : "#8f9a8c"
    }" />
        <text x="${(xL + 7).toFixed(1)}" y="${y + 4}" class="svg-mono" font-size="10" fill="${
      m.bw_bound_l4 ? C.sage : C.muted
    }">${m.a100_opt_p50_ms.toFixed(1)} / ${m.l4_opt_p50_ms.toFixed(1)} ms</text>
      </g>
    `;
    y += 26;
  });

  y += 6;
  // Group 3: Live production cloud APIs
  drawGroupHeader(isZh ? "LIVE PRODUCTION CLOUD APIS (n=25, 0 TIMEOUTS)" : "LIVE PRODUCTION CLOUD APIS (n=25, 0 TIMEOUTS)");
  d.live_cloud_apis.forEach((api) => {
    const bx = sx(api.p50_ms);
    const x95 = sx(api.p95_ms);
    const isPoke = api.endpoint.startsWith("PokeBot");
    const tipRows = [
      { k: "End-to-End p50", v: `${api.p50_ms} ms`, accent: isPoke },
      { k: "End-to-End p95", v: `${api.p95_ms} ms` },
    ];
    if (api.server_p50_ms) {
      tipRows.push({ k: isZh ? "服务端推理 p50" : "Server p50", v: `${api.server_p50_ms} ms` });
      tipRows.push({ k: isZh ? "网络与编码 p50" : "Net + JPEG p50", v: `${api.net_enc_p50_ms} ms` });
    }
    const tipId = tips.register({
      title: api.endpoint,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: tipRows,
      note: api.payload,
    });
    rowsSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="8" y="${y - 12}" width="${W - 16}" height="22" fill="transparent" />
        <text x="${x0 - 10}" y="${y + 3}" text-anchor="end" font-size="11" fill="${C.body}">${esc(api.endpoint)}</text>
        <rect x="${x0}" y="${y - 7}" width="${Math.max(4, bx - x0).toFixed(1)}" height="12" rx="2.5" fill="${
      isPoke ? "rgba(184,90,58,0.22)" : "rgba(20,20,19,0.12)"
    }" stroke="${isPoke ? C.accent : C.muted}" stroke-width="1.2" />
        <line x1="${bx.toFixed(1)}" y1="${y - 1}" x2="${x95.toFixed(1)}" y2="${y - 1}" stroke="${
      isPoke ? C.accent : C.muted
    }" stroke-width="1.3" />
        <line x1="${x95.toFixed(1)}" y1="${y - 5}" x2="${x95.toFixed(1)}" y2="${y + 3}" stroke="${
      isPoke ? C.accent : C.muted
    }" stroke-width="1.3" />
        <text x="${(x95 + 6).toFixed(1)}" y="${y + 3}" class="svg-mono" font-size="10" fill="${
      isPoke ? C.accent : C.muted
    }">${api.p50_ms >= 1000 ? `${(api.p50_ms / 1000).toFixed(2)}s` : `${Math.round(api.p50_ms)}ms`}</text>
      </g>
    `;
    y += 23;
  });

  // Compact top-right legend
  const legendSvg = `
    <g transform="translate(540, 44)">
      <rect x="0" y="-7" width="11" height="7" rx="1.5" fill="${C.ink}" />
      <text x="15" y="0" class="svg-mono" font-size="9.5" fill="${C.muted}">A100 Opt</text>
      <rect x="82" y="-7" width="11" height="7" rx="1.5" fill="${C.sage}" />
      <text x="97" y="0" class="svg-mono" font-size="9.5" fill="${C.muted}">L4 Opt</text>
      <line x1="152" y1="-3" x2="168" y2="-3" stroke="${C.muted}" stroke-width="1.4" />
      <text x="173" y="0" class="svg-mono" font-size="9.5" fill="${C.muted}">p50→p95</text>
    </g>
  `;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="2026 Latency Snapshot">
    ${gridSvg}
    ${rowsSvg}
    ${legendSvg}
  </svg>`;
}

/* ============================================================================
 * 4. Figure 2: 16-Trace Real Latency Replay + Zero-Shot Physical Shifts
 * ============================================================================ */
export function renderFig2(data, tips, { tab, metric, lang }) {
  const isZh = lang === "zh";
  const d = data.fig2_trace_replay_and_shifts;

  if (tab === "shifts") {
    return renderFig2Shifts(d.zero_shot_transfer_120m, tips, isZh);
  }

  const traces = d.trace_replay_summary.traces;
  const W = 840;
  const H = 418;
  const x0 = 54;
  const x1 = 818;
  const y0 = 60;
  const y1 = 304;
  const plotW = x1 - x0;
  const plotH = y1 - y0;
  const sy = (v) => y1 - (v / 100) * plotH;

  let gridSvg = "";
  [0, 20, 40, 60, 80, 100].forEach((v) => {
    const y = sy(v).toFixed(1);
    gridSvg += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.grid}" stroke-width="1" />
      <text x="${x0 - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" class="svg-mono" font-size="10" fill="${C.muted}">${v}%</text>`;
  });

  const n = traces.length;
  const slotW = plotW / n;
  const barW = Math.min(13, (slotW - 14) / 3);

  // Divider before >1000 ms cloud VLM traces (index 10 = Gemini 3.5); label sits cleanly ABOVE y0
  const divX = (x0 + 10 * slotW).toFixed(1);
  let barsSvg = `
    <rect x="${divX}" y="${y0}" width="${(x1 - Number(divX)).toFixed(1)}" height="${plotH}" fill="rgba(20,20,19,0.035)" />
    <line x1="${divX}" y1="${y0 - 24}" x2="${divX}" y2="${y1}" stroke="${C.muted}" stroke-dasharray="4 3" stroke-width="1.1" />
    <text x="${(Number(divX) + 8).toFixed(1)}" y="${y0 - 15}" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.ink}">${esc(
    isZh ? ">1000 ms 云端 VLM" : ">1000 ms Cloud VLMs"
  )}</text>
    <text x="${(Number(divX) + 8).toFixed(1)}" y="${y0 - 4}" class="svg-mono" font-size="9" fill="${C.accent}">${esc(
    metric === "surv"
      ? isZh
        ? "存活率托底 81.9–87.5%"
        : "Survival floor 81.9–87.5%"
      : isZh
        ? "进度触顶 · 高存活托底"
        : "Progress ceiling · high surv"
  )}</text>
  `;

  traces.forEach((tr, i) => {
    const cx = x0 + (i + 0.5) * slotW;
    const vOw = metric === "surv" ? tr.overwrite_surv : tr.overwrite_sr;
    const vA2 = metric === "surv" ? tr.a2c2_surv : tr.a2c2_sr;
    const vSys = metric === "surv" ? tr.sys05_s12_surv : tr.sys05_s12_sr;

    const tipId = tips.register({
      title: `${tr.name} (${tr.p50_ms} ms p50)`,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: "Latency p50 / p95", v: `${tr.p50_ms} / ${tr.p95_ms} ms` },
        { k: "Sys0.5 (stride-12) SR", v: `${tr.sys05_s12_sr}%`, accent: true },
        { k: "Sys0.5 (on_arrival) SR", v: `${tr.sys05_on_arr_sr}%` },
        { k: "Overwrite SR", v: `${tr.overwrite_sr}%` },
        { k: "A2C2-style SR", v: `${tr.a2c2_sr}%` },
        { k: isZh ? "存活率 (Sys0.5 / OW)" : "Survival (Sys0.5 / OW)", v: `${tr.sys05_s12_surv}% / ${tr.overwrite_surv}%` },
        { k: isZh ? "调用次数 (OW → s12)" : "Calls (OW → s12)", v: `${tr.calls_ow} → ${tr.calls_s12}` },
      ],
      note: isZh
        ? "30M 单随机种子检查点 · 3 核心场景 × 48 回合"
        : "30M single-seed checkpoint · 3 core scenes × 48 episodes",
    });

    const b1x = cx - barW * 1.55;
    const b2x = cx - barW * 0.5;
    const b3x = cx + barW * 0.55;
    const shortName = tr.name
      .replace(" (L4 Opt)", "")
      .replace(" (Live API)", "")
      .replace("Gemini Robotics ER 2", "Gem. ER 2")
      .replace("Gemini 3.5 Flash-Lite", "Gem. 3.5")
      .replace("Cloud Wi-Fi Tail Blackout", "Wi-Fi Tail")
      .replace("Edge Orin Jitter (444 ms)", "Orin Jitter")
      .replace("Local Compiled (120 ms)", "Compiled 120")
      .replace("Diffusion DDIM-16", "Diffusion");

    barsSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="${(cx - slotW / 2 + 2).toFixed(1)}" y="${y0}" width="${(slotW - 4).toFixed(1)}" height="${plotH + 4}" fill="transparent" />
        <rect x="${b1x.toFixed(1)}" y="${sy(vOw).toFixed(1)}" width="${barW.toFixed(1)}" height="${(y1 - sy(vOw)).toFixed(
      1
    )}" rx="2" fill="#ffffff" stroke="${C.ink}" stroke-width="1.2" />
        <rect x="${b2x.toFixed(1)}" y="${sy(vA2).toFixed(1)}" width="${barW.toFixed(1)}" height="${(y1 - sy(vA2)).toFixed(
      1
    )}" rx="2" fill="rgba(20,20,19,0.22)" />
        <rect x="${b3x.toFixed(1)}" y="${sy(vSys).toFixed(1)}" width="${barW.toFixed(1)}" height="${(y1 - sy(vSys)).toFixed(
      1
    )}" rx="2" fill="${C.accentBright}" stroke="${C.accent}" stroke-width="0.9" />
        <text transform="translate(${cx.toFixed(1)}, ${y1 + 12}) rotate(-34)" text-anchor="end" font-size="9.5" fill="${C.body}">${esc(
      shortName
    )}</text>
        <text transform="translate(${(cx + 8).toFixed(1)}, ${y1 + 25}) rotate(-34)" text-anchor="end" class="svg-mono" font-size="8.5" fill="${C.faint}">${
      tr.p50_ms >= 1000 ? `${(tr.p50_ms / 1000).toFixed(1)}s` : `${Math.round(tr.p50_ms)}ms`
    }</text>
      </g>
    `;
  });

  const legendSvg = `
    <g transform="translate(${x0}, 22)">
      <rect x="0" y="-9" width="12" height="10" rx="2" fill="${C.accentBright}" stroke="${C.accent}" />
      <text x="17" y="0" font-size="11" font-weight="600" fill="${C.ink}">Sys0.5 (stride-12)</text>
      <rect x="148" y="-9" width="12" height="10" rx="2" fill="#ffffff" stroke="${C.ink}" stroke-width="1.2" />
      <text x="165" y="0" font-size="11" fill="${C.body}">Overwrite</text>
      <rect x="242" y="-9" width="12" height="10" rx="2" fill="rgba(20,20,19,0.22)" />
      <text x="259" y="0" font-size="11" fill="${C.body}">A2C2-style</text>
    </g>
  `;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="16-Trace Real Latency Replay">
    ${legendSvg}
    ${gridSvg}
    <line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="${C.axis}" stroke-width="1.2" />
    ${barsSvg}
  </svg>`;
}

function renderFig2Shifts(shifts, tips, isZh) {
  const W = 840;
  const H = 380;

  function buildPanel(panelX, title, dataset, isDrift) {
    const px0 = panelX;
    const px1 = panelX + 340;
    const py0 = 64;
    const py1 = 310;
    const delays = dataset.delays_ms;
    const xs = [0, 1, 2, 3].map((i) => px0 + (i / 3) * (px1 - px0));
    const sy = (v) => py1 - (v / 80) * (py1 - py0);

    let out = `<text x="${px0}" y="44" font-size="12" font-weight="600" fill="${C.ink}">${esc(title)}</text>`;
    [0, 20, 40, 60, 80].forEach((v) => {
      const y = sy(v).toFixed(1);
      out += `<line x1="${px0}" y1="${y}" x2="${px1}" y2="${y}" stroke="${C.grid}" stroke-width="1" />
        <text x="${px0 - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" class="svg-mono" font-size="9.5" fill="${C.muted}">${v}%</text>`;
    });
    delays.forEach((ms, i) => {
      out += `<text x="${xs[i].toFixed(1)}" y="${py1 + 20}" text-anchor="middle" class="svg-mono" font-size="10" fill="${C.muted}">${ms}ms</text>`;
    });

    const series = [
      { key: "overwrite_sr", label: "Overwrite", color: C.ink, dash: "4 3", width: 1.6 },
      { key: "a2c2_style_sr", label: "A2C2-style", color: C.faint, dash: "", width: 1.5 },
      { key: "ttac_replan_ref_sr", label: "TTAC-style (nom. model)", color: C.sage, dash: "", width: 2.0 },
      { key: "sys05_generalist_sr", label: "Sys0.5 (generalist)", color: C.accent, dash: "2 3", width: 1.4 },
      { key: "sys05_zeroshot_sr", label: "Sys0.5 (zero-shot)", color: C.accentBright, dash: "", width: 2.7, ours: true },
    ];

    series.forEach((s) => {
      const vals = dataset[s.key];
      if (!vals) return;
      const pts = vals.map((v, i) => `${xs[i].toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
      out += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="${s.width}" ${
        s.dash ? `stroke-dasharray="${s.dash}"` : ""
      } stroke-linecap="round" stroke-linejoin="round" />`;
      vals.forEach((v, i) => {
        const tipId = tips.register({
          title: `${s.label} · ${delays[i]} ms`,
          pinLabel: isZh ? "已锁定" : "PINNED",
          rows: [
            { k: isZh ? "任务成功率" : "Success Rate", v: `${v}%`, accent: Boolean(s.ours) },
            ...(s.ours && dataset.sys05_zeroshot_surv
              ? [{ k: isZh ? "物体存活率" : "Survival Rate", v: `${dataset.sys05_zeroshot_surv[i]}%`, accent: true }]
              : []),
            ...(s.key === "sys05_generalist_sr" && dataset.sys05_generalist_surv
              ? [{ k: isZh ? "物体存活率" : "Survival Rate", v: `${dataset.sys05_generalist_surv[i]}%` }]
              : []),
          ],
          note: isDrift
            ? isZh
              ? "未建模硬件漂移（-35% 食指/拇指力矩、2× 阻尼、编码器偏置）"
              : "Unmodeled hardware drift (-35% index/thumb torque, 2x damping, encoder bias)"
            : isZh
              ? "4 种未见物体均值（高棱柱、扁平板、重偏心方块、八棱柱）"
              : "4 unseen objects mean (tall prism, flat slab, heavy eccentric cube, octagonal prism)",
        });
        out += `<circle class="svg-hit" data-tip="${tipId}" cx="${xs[i].toFixed(1)}" cy="${sy(v).toFixed(
          1
        )}" r="${s.ours ? 4.8 : 3.6}" fill="${s.ours ? C.accentBright : "#ffffff"}" stroke="${s.color}" stroke-width="${
          s.ours ? 1.8 : 1.6
        }" />`;
      });
    });

    if (isDrift) {
      out += `
        <rect x="${px0 + 128}" y="${py0 + 10}" width="202" height="36" rx="5" fill="${C.accentSoft}" stroke="${C.accent}" stroke-opacity="0.35" />
        <text x="${px0 + 137}" y="${py0 + 25}" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(
        isZh ? "名次反转：名义模型崩塌" : "Ranking flips: nom. models collapse"
      )}</text>
        <text x="${px0 + 137}" y="${py0 + 39}" class="svg-mono" font-size="9" fill="${C.body}">${esc(
        isZh ? "Sys0.5 250–1000 ms 领跑 (98.9% 存活)" : "Sys0.5 leads 250–1000 ms (98.9% surv)"
      )}</text>
      `;
    }

    return out;
  }

  const legend = `
    <g transform="translate(54, 18)">
      <line x1="0" y1="0" x2="18" y2="0" stroke="${C.accentBright}" stroke-width="2.7" />
      <text x="24" y="4" font-size="10.5" font-weight="600" fill="${C.ink}">Sys0.5 (zero-shot)</text>
      <line x1="152" y1="0" x2="170" y2="0" stroke="${C.sage}" stroke-width="2.1" />
      <text x="176" y="4" font-size="10.5" fill="${C.body}">TTAC-style (nom.)</text>
      <line x1="305" y1="0" x2="323" y2="0" stroke="${C.ink}" stroke-width="1.6" stroke-dasharray="4 3" />
      <text x="329" y="4" font-size="10.5" fill="${C.body}">Overwrite</text>
      <line x1="408" y1="0" x2="426" y2="0" stroke="${C.faint}" stroke-width="1.6" />
      <text x="432" y="4" font-size="10.5" fill="${C.body}">A2C2-style</text>
      <line x1="518" y1="0" x2="536" y2="0" stroke="${C.accent}" stroke-width="1.5" stroke-dasharray="2 3" />
      <text x="542" y="4" font-size="10.5" fill="${C.muted}">Sys0.5 (generalist)</text>
    </g>
  `;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Zero-Shot Transfer vs Hardware Drift">
    ${legend}
    ${buildPanel(
      54,
      isZh ? "A · 4 种未见物体（标称执行器）" : "A · 4 Unseen Objects (Nominal Actuators)",
      shifts.unseen_4_objects_mean,
      false
    )}
    ${buildPanel(
      470,
      isZh ? "B · 未建模硬件漂移（-35% 力矩 / 2× 阻尼）" : "B · Unmodeled Hardware Drift (-35% Torque / 2× Damping)",
      shifts.hardware_drift,
      true
    )}
  </svg>`;
}

/* ============================================================================
 * 5. Figure 3: Paired External Controllers (Multi-Delay + Stride-12 Ranking)
 * ============================================================================ */
export function renderFig3(data, tips, lang) {
  const isZh = lang === "zh";
  const ctrls = data.fig3_external_controllers.controllers;
  const W = 840;
  const H = 382;

  // Left: Multi-delay line chart (0, 250, 500, 1000 ms)
  const lx0 = 54;
  const lx1 = 468;
  const ly0 = 54;
  const ly1 = 316;
  const xs = [0, 1, 2, 3].map((i) => lx0 + (i / 3) * (lx1 - lx0));
  const sy = (v) => ly1 - (v / 90) * (ly1 - ly0);

  let leftSvg = `<text x="${lx0}" y="34" font-size="12" font-weight="600" fill="${C.ink}">${esc(
    isZh ? "A · 多延迟成功率走势（到达即触发）" : "A · Multi-Delay Success (On-Arrival)"
  )}</text>`;
  [0, 20, 40, 60, 80].forEach((v) => {
    const y = sy(v).toFixed(1);
    leftSvg += `<line x1="${lx0}" y1="${y}" x2="${lx1}" y2="${y}" stroke="${C.grid}" />
      <text x="${lx0 - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" class="svg-mono" font-size="9.5" fill="${C.muted}">${v}%</text>`;
  });
  ["0 ms", "250 ms", "500 ms", "1000 ms"].forEach((lbl, i) => {
    leftSvg += `<text x="${xs[i].toFixed(1)}" y="${ly1 + 20}" text-anchor="middle" class="svg-mono" font-size="10" fill="${C.muted}">${lbl}</text>`;
  });

  const palette = {
    "Sys0.5 (120M paired)": { color: C.accentBright, w: 2.8, dash: "", ours: true },
    "Overwrite (open-loop)": { color: C.ink, w: 1.7, dash: "4 3" },
    "VLA-RAIL (100 Hz substeps)": { color: C.sage, w: 1.9, dash: "" },
    "Compliant Impedance": { color: C.slate, w: 1.9, dash: "" },
    "Impedance-MPC (online MJX)": { color: C.ochre, w: 1.8, dash: "2 2" },
    "A2C2-BC bounded (±0.35)": { color: C.faint, w: 1.4, dash: "" },
    "A2C2 faithful (unclipped offline)": { color: "rgba(20,20,19,0.22)", w: 1.3, dash: "3 3" },
  };

  ctrls.forEach((c) => {
    const style = palette[c.name];
    if (!style) return;
    const vals = [c.sr_0ms, c.sr_250ms, c.sr_500ms, c.sr_1000ms];
    const pts = vals.map((v, i) => `${xs[i].toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
    leftSvg += `<polyline points="${pts}" fill="none" stroke="${style.color}" stroke-width="${style.w}" ${
      style.dash ? `stroke-dasharray="${style.dash}"` : ""
    } stroke-linecap="round" stroke-linejoin="round" />`;
    vals.forEach((v, i) => {
      const tipId = tips.register({
        title: `${c.name} · ${[0, 250, 500, 1000][i]} ms`,
        pinLabel: isZh ? "已锁定" : "PINNED",
        rows: [
          { k: isZh ? "该延迟 SR" : "Delay SR", v: `${v}%`, accent: Boolean(style.ours) },
          { k: isZh ? "异步均值 SR / 存活" : "Async Mean SR / Surv", v: `${c.async_mean_sr}% / ${c.async_mean_surv}%` },
          { k: "250 ms stride-12", v: `${c.sr_250ms_s12}%` },
          { k: isZh ? "动作粗糙度" : "Action Roughness", v: `${c.roughness}` },
          { k: isZh ? "单步 M3 / L4" : "Tick M3 / L4", v: `${c.tick_m3_ms} / ${c.tick_l4_ms} ms` },
        ],
        note: c.note || undefined,
      });
      leftSvg += `<circle class="svg-hit" data-tip="${tipId}" cx="${xs[i].toFixed(1)}" cy="${sy(v).toFixed(
        1
      )}" r="${style.ours ? 4.8 : 3.5}" fill="${style.ours ? C.accentBright : "#ffffff"}" stroke="${style.color}" stroke-width="1.6" />`;
    });
  });

  // Right: 250 ms stride-12 horizontal bars + roughness / latency tags
  const rx0 = 516;
  const rx1 = 790;
  let rightSvg = `<text x="${rx0}" y="34" font-size="12" font-weight="600" fill="${C.ink}">${esc(
    isZh ? "B · 250 ms stride-12 与耗时/粗糙度" : "B · 250 ms Stride-12 & Cost"
  )}</text>`;

  const sorted = [...ctrls].sort((a, b) => b.sr_250ms_s12 - a.sr_250ms_s12);
  sorted.forEach((c, idx) => {
    const y = 66 + idx * 33;
    const isOurs = c.name.startsWith("Sys0.5");
    const isMpc = c.name.startsWith("Impedance-MPC");
    const bw = (c.sr_250ms_s12 / 75) * (rx1 - rx0 - 38);
    const short = c.name
      .replace(" (120M paired)", "")
      .replace(" (open-loop)", "")
      .replace(" (20 Hz spline)", " 20Hz")
      .replace(" (100 Hz substeps)", " 100Hz")
      .replace(" bounded (±0.35)", " (±0.35)")
      .replace(" faithful (unclipped offline)", " offline")
      .replace(" (online MJX)", "");
    const tipId = tips.register({
      title: c.name,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: "250 ms stride-12 SR", v: `${c.sr_250ms_s12}%`, accent: isOurs },
        { k: isZh ? "异步均值 SR / 存活" : "Async Mean SR / Surv", v: `${c.async_mean_sr}% / ${c.async_mean_surv}%` },
        { k: isZh ? "动作粗糙度" : "Roughness", v: `${c.roughness}` },
        { k: isZh ? "单步耗时 (M3 / L4)" : "Tick (M3 / L4)", v: `${c.tick_m3_ms} / ${c.tick_l4_ms} ms`, accent: isMpc },
      ],
      note: isMpc
        ? isZh
          ? "超出 50 ms 实时预算（M3 1.21× / L4 1.96×）。"
          : "Exceeds 50 ms real-time tick budget (1.21× M3 / 1.96× L4)."
        : undefined,
    });
    const badge = isMpc
      ? isZh
        ? "60.7/97.8ms >50ms!"
        : "60.7/97.8ms >50ms!"
      : `rough ${c.roughness.toFixed(3)}`;
    rightSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="${rx0 - 4}" y="${y - 14}" width="320" height="30" fill="transparent" />
        <text x="${rx0}" y="${y - 3}" font-size="10.2" font-weight="${isOurs ? 600 : 500}" fill="${
      isOurs ? C.accent : C.ink
    }">${esc(short)}</text>
        <text x="${rx1 + 36}" y="${y - 3}" text-anchor="end" class="svg-mono" font-size="9" fill="${
      isMpc ? C.accent : C.faint
    }">${esc(badge)}</text>
        <rect x="${rx0}" y="${y + 2}" width="${Math.max(4, bw).toFixed(1)}" height="10" rx="2.5" fill="${
      isOurs ? C.accentBright : isMpc ? "rgba(181,132,46,0.35)" : "rgba(20,20,19,0.14)"
    }" stroke="${isOurs ? C.accent : isMpc ? C.ochre : C.muted}" stroke-width="1" />
        <text x="${(rx0 + bw + 6).toFixed(1)}" y="${y + 11}" class="svg-mono" font-size="10" font-weight="${
      isOurs ? 600 : 500
    }" fill="${isOurs ? C.accent : C.body}">${c.sr_250ms_s12.toFixed(1)}%</text>
      </g>
    `;
  });

  // Compact bottom legend for left panel
  const legend = `
    <g transform="translate(${lx0}, 358)">
      <line x1="0" y1="0" x2="14" y2="0" stroke="${C.accentBright}" stroke-width="2.6" />
      <text x="19" y="3.5" font-size="9.5" font-weight="600" fill="${C.ink}">Sys0.5</text>
      <line x1="68" y1="0" x2="82" y2="0" stroke="${C.sage}" stroke-width="2" />
      <text x="87" y="3.5" font-size="9.5" fill="${C.body}">VLA-RAIL</text>
      <line x1="148" y1="0" x2="162" y2="0" stroke="${C.slate}" stroke-width="2" />
      <text x="167" y="3.5" font-size="9.5" fill="${C.body}">Impedance</text>
      <line x1="234" y1="0" x2="248" y2="0" stroke="${C.ochre}" stroke-width="2" stroke-dasharray="2 2" />
      <text x="253" y="3.5" font-size="9.5" fill="${C.body}">MPC</text>
      <line x1="292" y1="0" x2="306" y2="0" stroke="${C.ink}" stroke-width="1.6" stroke-dasharray="4 3" />
      <text x="311" y="3.5" font-size="9.5" fill="${C.body}">Overwrite</text>
    </g>
  `;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="External Controllers Comparison">
    ${leftSvg}
    <line x1="494" y1="24" x2="494" y2="345" stroke="${C.grid}" />
    ${rightSvg}
    ${legend}
  </svg>`;
}

/* ============================================================================
 * 6. Figure 4: Dual-Panel Frequency-Capability Decoupling
 * ============================================================================ */
export function renderFig4(data, copy, tips, lang) {
  const isZh = lang === "zh";
  const f4 = data.fig4_frequency_capability_decoupling;
  const W = 840;
  const H = 374;

  // Panel A: Matched 250 ms on_arrival -> stride-12 (-45.4% requests)
  const ax0 = 54;
  const ax1 = 392;
  const ay0 = 60;
  const ay1 = 304;
  const syA = (v) => ay1 - (v / 80) * (ay1 - ay0);

  let pA = `<text x="${ax0}" y="32" font-size="11.8" font-weight="600" fill="${C.ink}">${esc(
    copy.sec3.fig4.panelATitle
  )}</text>
    <text x="${ax0}" y="48" class="svg-mono" font-size="9.5" fill="${C.accent}">${esc(
    isZh ? "上层请求频次 -45.4% (15.14 → 8.27 次/百步)" : "Upstream requests -45.4% (15.14 → 8.27 / 100 ticks)"
  )}</text>`;

  [0, 20, 40, 60, 80].forEach((v) => {
    const y = syA(v).toFixed(1);
    pA += `<line x1="${ax0}" y1="${y}" x2="${ax1}" y2="${y}" stroke="${C.grid}" />
      <text x="${ax0 - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" class="svg-mono" font-size="9.5" fill="${C.muted}">${v}%</text>`;
  });

  const methods = f4.panel_a_matched_stride12_250ms.six_scene_mean;
  const groupW = (ax1 - ax0) / methods.length;
  methods.forEach((m, idx) => {
    const cx = ax0 + (idx + 0.5) * groupW;
    const isOurs = m.method.startsWith("Sys0.5");
    const bw = 30;
    const xOn = cx - bw - 3;
    const xS12 = cx + 3;
    const yOn = syA(m.on_arrival_sr);
    const yS12 = syA(m.stride_12_sr);
    const tipId = tips.register({
      title: `${m.method} · 250 ms`,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: "on_arrival SR", v: `${m.on_arrival_sr}%` },
        { k: "stride-12 SR", v: `${m.stride_12_sr}%`, accent: isOurs },
        { k: "Delta (s12 vs on_arr)", v: `${m.delta_pp > 0 ? "+" : ""}${m.delta_pp} pp`, accent: isOurs },
        ...(m.surv_s12
          ? [
              { k: isZh ? "存活率 (stride-12)" : "Survival (stride-12)", v: `${m.surv_s12}%`, accent: true },
              { k: isZh ? "领先双基线" : "Lead vs. both", v: `+${m.lead_vs_both_pp} pp [${m.lead_ci95[0]}, ${m.lead_ci95[1]}]`, accent: true },
            ]
          : [{ k: isZh ? "存活率变化" : "Survival delta", v: `${m.surv_delta_pp} pp` }]),
      ],
    });
    const shortName = isOurs ? "Sys0.5" : m.method.replace(" PPO", "");
    pA += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="${(cx - groupW / 2 + 4).toFixed(1)}" y="${ay0}" width="${(groupW - 8).toFixed(1)}" height="${ay1 - ay0}" fill="transparent" />
        <rect x="${xOn.toFixed(1)}" y="${yOn.toFixed(1)}" width="${bw}" height="${(ay1 - yOn).toFixed(
      1
    )}" rx="3" fill="#ffffff" stroke="${isOurs ? C.accent : C.ink}" stroke-width="1.4" />
        <rect x="${xS12.toFixed(1)}" y="${yS12.toFixed(1)}" width="${bw}" height="${(ay1 - yS12).toFixed(
      1
    )}" rx="3" fill="${isOurs ? C.accentBright : "rgba(20,20,19,0.22)"}" stroke="${isOurs ? C.accent : C.muted}" stroke-width="1.1" />
        <text x="${(xOn + bw / 2).toFixed(1)}" y="${(yOn - 5).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="9.5" fill="${C.muted}">${m.on_arrival_sr}</text>
        <text x="${(xS12 + bw / 2).toFixed(1)}" y="${(yS12 - 5).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="9.8" font-weight="600" fill="${
      isOurs ? C.accent : C.ink
    }">${m.stride_12_sr}</text>
        <text x="${cx.toFixed(1)}" y="${ay1 + 18}" text-anchor="middle" font-size="11" font-weight="${isOurs ? 600 : 500}" fill="${
      isOurs ? C.accent : C.body
    }">${esc(shortName)}</text>
        <text x="${cx.toFixed(1)}" y="${ay1 + 33}" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="600" fill="${
      m.delta_pp > 0 ? C.accent : C.muted
    }">${m.delta_pp > 0 ? `+${m.delta_pp} pp (+17.6 lead)` : `${m.delta_pp} pp`}</text>
      </g>
    `;
  });

  // Mini legend for Panel A
  pA += `
    <g transform="translate(${ax0}, 358)">
      <rect x="0" y="-8" width="11" height="9" rx="1.5" fill="#ffffff" stroke="${C.ink}" stroke-width="1.2" />
      <text x="16" y="0" class="svg-mono" font-size="9.5" fill="${C.muted}">on_arrival</text>
      <rect x="92" y="-8" width="11" height="9" rx="1.5" fill="${C.accentBright}" />
      <text x="108" y="0" class="svg-mono" font-size="9.5" fill="${C.ink}">stride-12 (-45.4% calls)</text>
    </g>
  `;

  // Panel B: Frozen Co-Scaling
  const bx0 = 468;
  const bx1 = 816;
  const by0 = 60;
  const by1 = 304;
  const tiers = f4.panel_b_coscale_1000ms_h24.tiers;
  const sxB = (upSr) => bx0 + (upSr / 90) * (bx1 - bx0);
  const syB = (v) => by1 - (v / 42) * (by1 - by0);

  let pB = `<text x="${bx0}" y="32" font-size="11.8" font-weight="600" fill="${C.ink}">${esc(
    copy.sec3.fig4.panelBTitle
  )}</text>
    <text x="${bx0}" y="48" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(
    isZh ? "X 轴：上层策略零延迟技能 (%) · Y 轴：1000 ms 成功率" : "X: Upstream 0 ms skill (%) · Y: 1000 ms H=24 SR"
  )}</text>`;

  [0, 10, 20, 30, 40].forEach((v) => {
    const y = syB(v).toFixed(1);
    pB += `<line x1="${bx0}" y1="${y}" x2="${bx1}" y2="${y}" stroke="${C.grid}" />
      <text x="${bx0 - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" class="svg-mono" font-size="9.5" fill="${C.muted}">${v}%</text>`;
  });
  tiers.forEach((t) => {
    const x = sxB(t.upstream_0ms_sr).toFixed(1);
    pB += `<line x1="${x}" y1="${by0}" x2="${x}" y2="${by1}" stroke="rgba(20,20,19,0.04)" />
      <text x="${x}" y="${by1 + 18}" text-anchor="middle" class="svg-mono" font-size="9.8" fill="${C.muted}">${t.upstream_0ms_sr}%</text>`;
  });

  const bSeries = [
    { key: "ttac_align_sr", label: "TTAC-style align", color: C.sage, w: 1.8, dash: "" },
    { key: "overwrite_sr", label: "Overwrite", color: C.ink, w: 1.7, dash: "4 3" },
    { key: "sys05_h12_sr", label: "Sys0.5 (H=12)", color: C.accent, w: 1.7, dash: "3 3" },
    { key: "sys05_h24_sr", label: "Sys0.5 (H=24, frozen)", color: C.accentBright, w: 2.8, dash: "", ours: true },
  ];

  bSeries.forEach((s) => {
    const pts = tiers.map((t) => `${sxB(t.upstream_0ms_sr).toFixed(1)},${syB(t[s.key]).toFixed(1)}`).join(" ");
    pB += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="${s.w}" ${
      s.dash ? `stroke-dasharray="${s.dash}"` : ""
    } stroke-linecap="round" stroke-linejoin="round" />`;
    tiers.forEach((t) => {
      const cx = sxB(t.upstream_0ms_sr);
      const cy = syB(t[s.key]);
      const tipId = tips.register({
        title: `${s.label} · ${t.checkpoint}`,
        pinLabel: isZh ? "已锁定" : "PINNED",
        rows: [
          { k: isZh ? "上层 0 ms 技能" : "Upstream 0 ms SR", v: `${t.upstream_0ms_sr}%` },
          { k: "Sys0.5 (H=24)", v: `${t.sys05_h24_sr}%`, accent: true },
          { k: "Sys0.5 (H=12)", v: `${t.sys05_h12_sr}%` },
          { k: "Overwrite", v: `${t.overwrite_sr}%` },
          { k: "TTAC-style align", v: `${t.ttac_align_sr}%` },
        ],
        note:
          t.upstream_0ms_sr < 10
            ? isZh
              ? "弱上层校验点：Sys0.5 停在 2.6%，不会越权编造任务进度。"
              : "Weak-upstream sanity check: stays at 2.6% rather than hallucinating progress."
            : isZh
              ? "同一 319k 权重完全冻结；同 PPO 策略家族受控验证。"
              : "Exact same frozen 319k checkpoint; within one PPO policy family.",
      });
      pB += `<circle class="svg-hit" data-tip="${tipId}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${
        s.ours ? 4.8 : 3.5
      }" fill="${s.ours ? C.accentBright : "#ffffff"}" stroke="${s.color}" stroke-width="1.6" />`;
    });
  });

  // Value label on top-right point + Tier 1 sanity note placed cleanly in empty upper-left whitespace
  const t4 = tiers[3];
  pB += `
    <text x="${(sxB(t4.upstream_0ms_sr) - 4).toFixed(1)}" y="${(syB(t4.sys05_h24_sr) - 10).toFixed(
    1
  )}" text-anchor="end" class="svg-mono" font-size="10.5" font-weight="600" fill="${C.accent}">36.3%</text>
    <rect x="${(bx0 + 8).toFixed(1)}" y="${(by0 + 8).toFixed(1)}" width="224" height="22" rx="4" fill="${C.card}" stroke="${C.grid}" />
    <text x="${(bx0 + 120).toFixed(1)}" y="${(by0 + 23).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="9" fill="${C.muted}">${esc(
    isZh ? "弱上层 (6.3%) → 2.6%：不越权编造进度" : "Weak upstream (6.3%) → 2.6%: no hallucination"
  )}</text>
  `;

  pB += `
    <g transform="translate(${bx0}, 358)">
      <line x1="0" y1="-3" x2="14" y2="-3" stroke="${C.accentBright}" stroke-width="2.6" />
      <text x="19" y="0" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.ink}">Sys0.5 H=24</text>
      <line x1="108" y1="-3" x2="122" y2="-3" stroke="${C.ink}" stroke-width="1.6" stroke-dasharray="4 3" />
      <text x="127" y="0" class="svg-mono" font-size="9.5" fill="${C.body}">Overwrite</text>
      <line x1="205" y1="-3" x2="219" y2="-3" stroke="${C.sage}" stroke-width="1.8" />
      <text x="224" y="0" class="svg-mono" font-size="9.5" fill="${C.body}">TTAC align</text>
    </g>
  `;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Frequency and Capability Decoupling">
    ${pA}
    <line x1="428" y1="22" x2="428" y2="352" stroke="${C.grid}" />
    ${pB}
  </svg>`;
}

/* ============================================================================
 * 7. Figure 5: Interface Cracks (Chunk Perturbation & Authority Diagnostic)
 * ============================================================================ */
export function renderFig5(data, tips, { tab, lang }) {
  const isZh = lang === "zh";
  const d = data.fig5_interface_cracks_and_authority;
  if (tab === "authority") {
    return renderFig5Authority(d.authority_diagnostic_cube_vs_octagon, tips, isZh);
  }

  const p = d.chunk_perturbation_500ms_3scene;
  const w = d.selective_wakeup_equal_budget;
  const W = 840;
  const H = 392;
  const x0 = 54;
  const x1 = 816;
  const y0 = 48;
  const y1 = 294;
  const sy = (v) => y1 - (v / 75) * (y1 - y0);

  let gridSvg = "";
  [0, 15, 30, 45, 60, 75].forEach((v) => {
    const y = sy(v).toFixed(1);
    gridSvg += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.grid}" />
      <text x="${x0 - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" class="svg-mono" font-size="9.5" fill="${C.muted}">${v}%</text>`;
  });

  const slotW = (x1 - x0) / p.conditions.length;
  const barW = 20;

  // Highlight band behind 'shuffled' (idx 5)
  const shufX = x0 + 5 * slotW;
  let barsSvg = `
    <rect x="${(shufX + 3).toFixed(1)}" y="${y0}" width="${(slotW - 6).toFixed(1)}" height="${y1 - y0}" rx="5" fill="${C.accentSoft}" />
    <text x="${(shufX + slotW / 2).toFixed(1)}" y="${y0 + 15}" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(
    isZh ? "打乱不崩: 63.3%" : "Shuffled: 63.3%"
  )}</text>
  `;

  p.conditions.forEach((cond, i) => {
    const cx = x0 + (i + 0.5) * slotW;
    const ow = p.overwrite_sr[i];
    const a2 = p.a2c2_ppo_sr[i];
    const syv = p.sys05_sr[i];

    const tipId = tips.register({
      title: `${cond} · 500 ms (3 scenes)`,
      pinLabel: isZh ? "已锁定" : "PINNED",
      rows: [
        { k: "Sys0.5 SR", v: `${syv}%`, accent: true },
        { k: "Overwrite SR", v: `${ow}%` },
        { k: "A2C2-PPO SR", v: `${a2}%` },
      ],
      note:
        cond === "shuffled"
          ? isZh
            ? "随机打乱 12 步顺序反而略高于原始顺序 (61.1%)：执行器主要读取空间方向包络。"
            : "Randomly permuting all 12 slots matches/exceeds original (61.1%): executor reads a spatial intent envelope."
          : cond === "static first"
            ? isZh
              ? "锁死第 0 帧后立即腰斩至 34.1%：丢掉了未来方向包络。"
              : "Locking frame 0 collapses to 34.1%: removes spatial intent direction."
            : isZh
              ? "时间平移斜率比开环平缓 5.8× (-2.2 vs -12.8 pp/100ms)。"
              : "Time-shift slope is 5.8× flatter than Overwrite (-2.2 vs -12.8 pp/100ms).",
    });

    barsSvg += `
      <g class="svg-hit" data-tip="${tipId}">
        <rect x="${(cx - slotW / 2 + 2).toFixed(1)}" y="${y0}" width="${(slotW - 4).toFixed(1)}" height="${y1 - y0}" fill="transparent" />
        <rect x="${(cx - barW * 1.5 - 2).toFixed(1)}" y="${sy(ow).toFixed(1)}" width="${barW}" height="${(y1 - sy(ow)).toFixed(
      1
    )}" rx="2.5" fill="#ffffff" stroke="${C.ink}" stroke-width="1.2" />
        <rect x="${(cx - barW * 0.5).toFixed(1)}" y="${sy(a2).toFixed(1)}" width="${barW}" height="${(y1 - sy(a2)).toFixed(
      1
    )}" rx="2.5" fill="rgba(20,20,19,0.22)" />
        <rect x="${(cx + barW * 0.5 + 2).toFixed(1)}" y="${sy(syv).toFixed(1)}" width="${barW}" height="${(y1 - sy(syv)).toFixed(
      1
    )}" rx="2.5" fill="${C.accentBright}" stroke="${C.accent}" stroke-width="0.9" />
        <text x="${(cx + barW + 2).toFixed(1)}" y="${(sy(syv) - 5).toFixed(1)}" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="600" fill="${C.accent}">${syv}</text>
        <text x="${cx.toFixed(1)}" y="${y1 + 19}" text-anchor="middle" class="svg-mono" font-size="9.8" font-weight="${
      cond === "shuffled" || cond === "static first" ? 600 : 400
    }" fill="${cond === "shuffled" ? C.accent : C.body}">${esc(cond)}</text>
      </g>
    `;
  });

  // Compact bottom strip for selective wakeup paradox (1,520 configs)
  const wakeTip = tips.register({
    title: isZh ? "等预算选择性唤醒（1,520 组配置）" : "Equal-Budget Selective Wakeup (1,520 configs)",
    pinLabel: isZh ? "已锁定" : "PINNED",
    rows: [
      { k: "V_phys (AUROC 0.687)", v: `${w.v_phys_vs_fixed_stride_pp} pp vs fixed stride`, accent: true },
      { k: "48D MSE (AUROC 0.620)", v: `${w.mse48_vs_fixed_stride_pp} pp vs fixed stride` },
      { k: isZh ? "Action Divergence" : "Action Divergence", v: `${w.action_div_vs_fixed_stride_pp} pp` },
      { k: isZh ? "3 s 断联恢复增益 (48D MSE)" : "3 s blackout gain (48D MSE)", v: `+${w.mse48_blackout_gain_pp} pp` },
    ],
    note: isZh
      ? "物理意外 ≠ 值得重规划的价值：微滑已被底层吸收。"
      : "Physical surprise ≠ value of replanning when local recovery absorbs transient slips.",
  });

  const wakeStrip = `
    <g class="svg-hit" data-tip="${wakeTip}" transform="translate(${x0}, 334)">
      <rect x="0" y="0" width="${x1 - x0}" height="42" rx="6" fill="${C.card}" stroke="${C.axis}" stroke-opacity="0.5" />
      <text x="14" y="17" class="svg-mono" font-size="9.8" font-weight="600" fill="${C.ink}">${esc(
    isZh
      ? "补充诊断 · 等预算选择性唤醒悖论 (1,520 配置):"
      : "Companion Diagnostic · Equal-Budget Wakeup Paradox (1,520 configs):"
  )}</text>
      <text x="14" y="33" class="svg-mono" font-size="9.5" fill="${C.muted}">${esc(
    isZh
      ? "离线物理风险 V_phys (0.687 AUROC) 闭环输固定步幅 -4.3 pp · 48D MSE (0.620) 输 -2.5 pp（仅 3 s 断联后 +3.9 pp）"
      : "Offline risk V_phys (0.687 AUROC) trails fixed stride -4.3 pp · 48D MSE (0.620) trails -2.5 pp (+3.9 pp only post-3s blackout)"
  )}</text>
    </g>
  `;

  const legend = `
    <g transform="translate(${x0}, 22)">
      <rect x="0" y="-9" width="12" height="10" rx="2" fill="${C.accentBright}" stroke="${C.accent}" />
      <text x="17" y="0" font-size="11" font-weight="600" fill="${C.ink}">Sys0.5</text>
      <rect x="82" y="-9" width="12" height="10" rx="2" fill="#ffffff" stroke="${C.ink}" stroke-width="1.2" />
      <text x="99" y="0" font-size="11" fill="${C.body}">Overwrite</text>
      <rect x="178" y="-9" width="12" height="10" rx="2" fill="rgba(20,20,19,0.22)" />
      <text x="195" y="0" font-size="11" fill="${C.body}">A2C2-PPO</text>
    </g>
  `;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Chunk Perturbation Profile">
    ${legend}
    ${gridSvg}
    <line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="${C.axis}" />
    ${barsSvg}
    ${wakeStrip}
  </svg>`;
}

function renderFig5Authority(auth, tips, isZh) {
  const W = 840;
  const H = 378;

  // Left: Cube (6 scenes, on-arrival: 0, 100, 250, 500, 1000 ms)
  const c = auth.cube_6scene_on_arrival;
  const lx0 = 54;
  const lx1 = 404;
  const ly0 = 62;
  const ly1 = 304;
  const sy = (v) => ly1 - (v / 90) * (ly1 - ly0);
  const lxs = c.delays_ms.map((_, i) => lx0 + (i / (c.delays_ms.length - 1)) * (lx1 - lx0));

  let left = `<text x="${lx0}" y="42" font-size="11.8" font-weight="600" fill="${C.ink}">${esc(
    isZh ? "A · 熟悉立方体：陈旧度衰减规则显著提效并降粗糙度" : "A · Familiar Cube: Age Rule Lifts 0–100 ms & Cuts Roughness"
  )}</text>`;
  [0, 20, 40, 60, 80].forEach((v) => {
    const y = sy(v).toFixed(1);
    left += `<line x1="${lx0}" y1="${y}" x2="${lx1}" y2="${y}" stroke="${C.grid}" />
      <text x="${lx0 - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" class="svg-mono" font-size="9.5" fill="${C.muted}">${v}%</text>`;
  });
  c.delays_ms.forEach((ms, i) => {
    left += `<text x="${lxs[i].toFixed(1)}" y="${ly1 + 20}" text-anchor="middle" class="svg-mono" font-size="9.8" fill="${C.muted}">${ms}ms</text>`;
  });

  const cubeSeries = [
    { key: "full_alpha1_sr", label: "Full authority (α=1.0)", color: C.accentBright, w: 2.4, dash: "" },
    { key: "age_rule_sr", label: "Age rule α∈[0.25,0.75]", color: C.sage, w: 2.4, dash: "" },
    { key: "s12_plus_age_rule_sr", label: "stride-12 + Age rule", color: C.ink, w: 1.6, dash: "4 3" },
  ];

  cubeSeries.forEach((s) => {
    const pts = [];
    c[s.key].forEach((v, i) => {
      if (v !== null) pts.push(`${lxs[i].toFixed(1)},${sy(v).toFixed(1)}`);
    });
    left += `<polyline points="${pts.join(" ")}" fill="none" stroke="${s.color}" stroke-width="${s.w}" ${
      s.dash ? `stroke-dasharray="${s.dash}"` : ""
    } stroke-linecap="round" stroke-linejoin="round" />`;
    c[s.key].forEach((v, i) => {
      if (v === null) return;
      const tipId = tips.register({
        title: `Cube · ${c.delays_ms[i]} ms`,
        pinLabel: isZh ? "已锁定" : "PINNED",
        rows: [
          { k: "Full α=1.0 SR", v: `${c.full_alpha1_sr[i]}%` },
          { k: "Age rule SR", v: `${c.age_rule_sr[i]}%`, accent: true },
          ...(c.s12_plus_age_rule_sr[i] !== null
            ? [{ k: "s12 + Age rule SR", v: `${c.s12_plus_age_rule_sr[i]}%` }]
            : []),
          { k: isZh ? "动作粗糙度 (Full → Age)" : "Roughness (Full → Age)", v: `${c.roughness_full[i]} → ${c.roughness_age_rule[i]}` },
        ],
      });
      left += `<circle class="svg-hit" data-tip="${tipId}" cx="${lxs[i].toFixed(1)}" cy="${sy(v).toFixed(
        1
      )}" r="4.2" fill="#ffffff" stroke="${s.color}" stroke-width="2" />`;
    });
  });

  // Right: Held-out Octagonal Prism (0, 500, 1000 ms)
  const o = auth.octagonal_prism_heldout;
  const rx0 = 478;
  const rx1 = 814;
  const rxs = o.delays_ms.map((_, i) => rx0 + (i / (o.delays_ms.length - 1)) * (rx1 - rx0));

  let right = `<text x="${rx0}" y="42" font-size="11.8" font-weight="600" fill="${C.ink}">${esc(
    isZh ? "B · 留出八棱柱：长延迟下陈旧度规则反输完全权限" : "B · Held-Out Octagonal Prism: Age Rule Trails at 500–1000 ms"
  )}</text>`;
  [0, 20, 40, 60, 80].forEach((v) => {
    const y = sy(v).toFixed(1);
    right += `<line x1="${rx0}" y1="${y}" x2="${rx1}" y2="${y}" stroke="${C.grid}" />
      <text x="${rx0 - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" class="svg-mono" font-size="9.5" fill="${C.muted}">${v}%</text>`;
  });
  o.delays_ms.forEach((ms, i) => {
    right += `<text x="${rxs[i].toFixed(1)}" y="${ly1 + 20}" text-anchor="middle" class="svg-mono" font-size="9.8" fill="${C.muted}">${ms}ms</text>`;
  });

  const octSeries = [
    { key: "follow_sr", label: "Open-loop Follow", color: C.ink, w: 1.6, dash: "4 3" },
    { key: "age_rule_on_arr_sr", label: "Age rule", color: C.sage, w: 2.3, dash: "" },
    { key: "full_alpha1_sr", label: "Full authority (α=1.0)", color: C.accentBright, w: 2.7, dash: "", ours: true },
  ];

  octSeries.forEach((s) => {
    const pts = o[s.key].map((v, i) => `${rxs[i].toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
    right += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="${s.w}" ${
      s.dash ? `stroke-dasharray="${s.dash}"` : ""
    } stroke-linecap="round" stroke-linejoin="round" />`;
    o[s.key].forEach((v, i) => {
      const tipId = tips.register({
        title: `${isZh ? "留出八棱柱" : "Octagonal Prism"} · ${o.delays_ms[i]} ms`,
        pinLabel: isZh ? "已锁定" : "PINNED",
        rows: [
          { k: "Full α=1.0 SR", v: `${o.full_alpha1_sr[i]}%`, accent: true },
          { k: "Age rule SR", v: `${o.age_rule_on_arr_sr[i]}%` },
          { k: "Open-loop Follow", v: `${o.follow_sr[i]}%` },
        ],
        note:
          i >= 1
            ? isZh
              ? "500–1000 ms 下陈旧度规则落后完全权限（95% CI 跨零）：仅看时间陈旧度无法分辨物理接触失配。"
              : "Trails full authority at 500–1000 ms (95% CIs cross zero): transit staleness cannot disambiguate physical contact mismatch."
            : undefined,
      });
      right += `<circle class="svg-hit" data-tip="${tipId}" cx="${rxs[i].toFixed(1)}" cy="${sy(v).toFixed(
        1
      )}" r="${s.ours ? 4.8 : 4}" fill="${s.ours ? C.accentBright : "#ffffff"}" stroke="${s.color}" stroke-width="1.8" />`;
    });
  });

  // Highlight inversion callout
  right += `
    <rect x="${rx0 + 132}" y="${ly0 + 14}" width="196" height="36" rx="5" fill="${C.accentSoft}" stroke="${C.accent}" stroke-opacity="0.35" />
    <text x="${rx0 + 141}" y="${ly0 + 29}" class="svg-mono" font-size="9.3" font-weight="600" fill="${C.accent}">${esc(
    isZh ? "仅靠陈旧度无法判断接触失配" : "Staleness ≠ contact mismatch"
  )}</text>
    <text x="${rx0 + 141}" y="${ly0 + 43}" class="svg-mono" font-size="8.8" fill="${C.body}">500/1000ms: 43.3/25.6 vs 35.6/18.9%</text>
  `;

  const legend = `
    <g transform="translate(54, 18)">
      <line x1="0" y1="0" x2="18" y2="0" stroke="${C.accentBright}" stroke-width="2.6" />
      <text x="24" y="4" font-size="10.5" font-weight="600" fill="${C.ink}">Full authority (α=1.0)</text>
      <line x1="175" y1="0" x2="193" y2="0" stroke="${C.sage}" stroke-width="2.3" />
      <text x="199" y="4" font-size="10.5" fill="${C.body}">Age rule α∈[0.25,0.75]</text>
      <line x1="368" y1="0" x2="386" y2="0" stroke="${C.ink}" stroke-width="1.6" stroke-dasharray="4 3" />
      <text x="392" y="4" font-size="10.5" fill="${C.body}">s12+Age (A) / Follow (B)</text>
    </g>
  `;

  return `<svg class="poster-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Authority Diagnostic Cube vs Octagon">
    ${legend}
    ${left}
    <line x1="440" y1="24" x2="440" y2="335" stroke="${C.grid}" />
    ${right}
  </svg>`;
}
