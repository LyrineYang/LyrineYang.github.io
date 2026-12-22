/* ==========================================================================
   Sys0.5 — Verified Stage 1 Experimental Dataset (arXiv:2612.19876)
   Every metric below is directly audited against E001C–E001J reports and
   the published LaTeX manuscript (04_experiments.tex).
   ========================================================================== */

window.SYS05_DATA = {
  /* ------------------------------------------------------------------------
     1. Timeline Presets (Real measured traces & controlled latency regimes)
     ------------------------------------------------------------------------ */
  timelinePresets: [
    {
      id: "smolvla",
      label: "34 ms · SmolVLA",
      source: "L4 Opt (bf16 + CUDA Graphs)",
      rttMs: 34.1,
      p95Ms: 35.3,
      delayTicks: 1,
      regime: "Fast Local",
      outcomes: {
        overwrite: { succ: 66.7, surv: 86.1, calls: 50.0, note: "Overwrites chunk every arrival (~50 calls/100 ticks); responsive, but vulnerable during low-friction regrips." },
        sys05_arr: { succ: 38.9, surv: 84.0, calls: 50.0, note: "Over-refresh collapse: resetting the chunk cursor every 2 ticks interrupts local slip stabilization." },
        sys05_s12: { succ: 74.3, surv: 87.5, calls: 8.4, note: "Fixed stride-12 cuts upstream calls by 83.2% while raising primary success to 74.3% (+7.6 pp over Overwrite)." }
      }
    },
    {
      id: "delay250",
      label: "250 ms · Edge VLA",
      source: "Controlled 6-scene sweep (E001G)",
      rttMs: 250.0,
      p95Ms: 325.0,
      delayTicks: 5,
      regime: "Core Edge/Cloud",
      outcomes: {
        overwrite: { succ: 48.7, surv: 78.3, calls: 8.3, note: "Under matched stride-12 pacing, open-loop playback stalls when stale chunks exhaust mid-regrip." },
        sys05_arr: { succ: 61.7, surv: 92.4, calls: 15.1, note: "Arrival-triggered querying issues 15.1 calls/100 ticks; Sys0.5 catches contact slips locally." },
        sys05_s12: { succ: 66.3, surv: 92.4, calls: 8.3, note: "45% fewer upstream requests than arrival-triggered, opening a +17.6 pp lead over Overwrite and A2C2-style across all 6/6 scenes." }
      }
    },
    {
      id: "qwen507",
      label: "507 ms · Qwen2.5-VL-3B",
      source: "L4 Opt (SDPA + static KV)",
      rttMs: 506.9,
      p95Ms: 514.1,
      delayTicks: 10,
      regime: "Edge BW Floor",
      outcomes: {
        overwrite: { succ: 47.2, surv: 74.3, calls: 8.4, note: "Autoregressive decode hits L4's 300 GB/s memory-bandwidth floor (~507 ms); stale prefix drifts during fingertip shifts." },
        sys05_arr: { succ: 56.2, surv: 82.6, calls: 8.4, note: "20 Hz proprioceptive feedback stabilizes fingertips across ~10-tick in-flight windows." },
        sys05_s12: { succ: 58.3, surv: 84.7, calls: 8.4, note: "Outperforms Overwrite by +11.1 pp and A2C2-style by +16.0 pp under real compiled L4 trace replay." }
      }
    },
    {
      id: "pokebot_mono",
      label: "612 ms · PokeBot Mono",
      source: "Live Cloud WAM API",
      rttMs: 611.9,
      p95Ms: 729.0,
      delayTicks: 12,
      regime: "Live Cloud API",
      outcomes: {
        overwrite: { succ: 36.8, surv: 71.5, calls: 7.8, note: "RTT exceeds a 12-step chunk (600 ms); buffer runs empty right before the next packet lands." },
        sys05_arr: { succ: 50.7, surv: 81.9, calls: 7.8, note: "Immediate arrival dispatch avoids 1–2 tick cadence alignment wait, reaching +13.9 pp over Overwrite." },
        sys05_s12: { succ: 47.9, surv: 81.2, calls: 7.2, note: "Bridges overdue buffer depletion (r_t <= 0) at 20 Hz while reducing calls by 7.7% (+11.1 pp over Overwrite)." }
      }
    },
    {
      id: "pokebot_dual",
      label: "845 ms · PokeBot Dual",
      source: "Live Cloud WAM API (dual-arm)",
      rttMs: 844.8,
      p95Ms: 1029.4,
      delayTicks: 17,
      regime: "Live Cloud API",
      outcomes: {
        overwrite: { succ: 13.9, surv: 63.9, calls: 5.0, note: "42% of steps sit in an empty reference buffer; open-loop hold loses fingertip contact and drops the cube." },
        sys05_arr: { succ: 27.8, surv: 81.9, calls: 5.0, note: "20 Hz proprioception + unclamped effort holds and regrips across 5-tick overdue gaps." },
        sys05_s12: { succ: 30.6, surv: 83.3, calls: 5.0, note: "2.20× Overwrite success (+16.7 pp) and +19.4 pp survival on live measured dual-arm cloud API traces." }
      }
    },
    {
      id: "delay1000",
      label: "1000 ms · Severe Lag",
      source: "Controlled 6-scene sweep (E001D, Hc=12)",
      rttMs: 1000.0,
      p95Ms: 1300.0,
      delayTicks: 20,
      regime: "Severe Depletion",
      outcomes: {
        overwrite: { succ: 9.6, surv: 61.1, calls: 4.5, note: "8+ ticks of empty buffer per request; open-loop and nominal-MJX alignment collapse (TTAC-style: 0.0%)." },
        sys05_arr: { succ: 24.4, surv: 87.0, calls: 4.5, note: "+144.4% relative gain over best baseline (24.4% vs. 10.0% VLASH-style; 87.0% survival). Zero-retrain Hc=24 hits 34.4%." },
        sys05_s12: { succ: 24.4, surv: 87.0, calls: 4.5, note: "At 1000 ms RTT (20 ticks > stride 12), cadence naturally merges with arrival timing while sustaining 87.0% survival." }
      }
    }
  ],

  /* ------------------------------------------------------------------------
     2. Main Delay Sweep (E001D, 6 scenes, 90 paired trials/scene)
     ------------------------------------------------------------------------ */
  mainSweep: [
    { method: "20 Hz Delayed Ref. (unchunked)", ref: true, clean250: 64.1, clean500: 42.8, clean1000: 21.3, meanSucc: 42.7, meanSurv: 86.2, gpm: 1.51, noisy500: null, noisy1000: null, hc12Surv: 83.0, hc24Succ: null },
    { method: "Overwrite (open-loop)", clean250: 53.5, clean500: 40.9, clean1000: 9.6, meanSucc: 34.7, meanSurv: 76.0, gpm: 1.16, noisy500: 36.1, noisy1000: 7.6, hc12Surv: 61.1, hc24Succ: 21.1 },
    { method: "A2C2-style PPO", clean250: 49.8, clean500: 40.2, clean1000: 8.5, meanSucc: 32.8, meanSurv: 75.1, gpm: 1.10, noisy500: 40.6, noisy1000: 8.9, hc12Surv: 61.5, hc24Succ: 22.4 },
    { method: "VLASH-style (kinematic)", clean250: 43.1, clean500: 26.9, clean1000: 10.0, meanSucc: 26.7, meanSurv: 83.6, gpm: 0.85, noisy500: 29.1, noisy1000: 10.2, hc12Surv: 76.7, hc24Succ: 14.1 },
    { method: "SPO-style (compliant brake)", clean250: 49.4, clean500: 36.3, clean1000: 7.0, meanSucc: 30.9, meanSurv: 74.7, gpm: 1.05, noisy500: null, noisy1000: null, hc12Surv: 63.7, hc24Succ: 20.9 },
    { method: "TTAC-style (nom.-MJX align.)*", clean250: 75.4, clean500: 16.1, clean1000: 0.0, meanSucc: 30.5, meanSurv: 87.0, gpm: 1.30, noisy500: 13.7, noisy1000: 0.0, hc12Surv: 87.6, hc24Succ: 11.1 },
    { method: "Sys0.5 (Ours, frozen 319k)", ours: true, clean250: 65.0, clean500: 52.8, clean1000: 24.4, meanSucc: 47.4, meanSurv: 90.7, gpm: 1.56, noisy500: 55.7, noisy1000: 25.2, hc12Surv: 87.0, hc24Succ: 34.4 }
  ],

  /* ------------------------------------------------------------------------
     3. Formal 16-Trace Real Latency Replay (E001I, L4, 3 core scenes, 30M s2203)
     ------------------------------------------------------------------------ */
  realTraces: [
    { id: "act", name: "lerobot/act (L4 Opt)", source: "COLAB_GPU", regime: "fast", p50: 4.3, p95: 4.5, owSucc: 72.9, owSurv: 84.7, owCalls: 50.0, a2Succ: 73.6, a2Surv: 89.6, sysArrSucc: 38.9, sysSucc: 75.7, sysSurv: 88.2, sysCalls: 8.4, note: "Compiled ACT on L4 (bf16 + CUDA Graphs). Stride-12 cuts upstream calls 83.2% while beating both baselines." },
    { id: "smolvla", name: "lerobot/smolvla_base (L4 Opt)", source: "COLAB_GPU", regime: "fast", p50: 34.1, p95: 35.3, owSucc: 66.7, owSurv: 86.1, owCalls: 50.0, a2Succ: 69.4, a2Surv: 87.5, sysArrSucc: 38.9, sysSucc: 74.3, sysSurv: 87.5, sysCalls: 8.4, note: "10.3× optimized SmolVLA. Fixed stride-12 avoids over-refresh collapse and cuts requests 83.2%." },
    { id: "local120", name: "local_compiled_120ms", source: "CALIB", regime: "fast", p50: 119.1, p95: 163.2, owSucc: 60.4, owSurv: 86.1, owCalls: 25.2, a2Succ: 63.9, a2Surv: 85.4, sysArrSucc: 55.6, sysSucc: 72.2, sysSurv: 86.1, sysCalls: 8.4, note: "Calibrated local workstation VLA trace: +11.8 pp over Overwrite with 67% fewer calls." },
    { id: "diffusion", name: "diffusion_pusht DDIM-16 (L4)", source: "COLAB_GPU", regime: "fast", p50: 219.7, p95: 220.5, owSucc: 51.4, owSurv: 77.1, owCalls: 16.8, a2Succ: 60.4, a2Surv: 86.1, sysArrSucc: 61.8, sysSucc: 70.1, sysSurv: 84.0, sysCalls: 8.4, note: "DDIM-16 + CUDA Graphs on L4: +18.8 pp over Overwrite and −50% upstream queries." },
    { id: "gem250", name: "gemini_cloud_250ms", source: "CALIB", regime: "core", p50: 269.3, p95: 534.8, owSucc: 60.4, owSurv: 80.6, owCalls: 14.1, a2Succ: 53.5, a2Surv: 80.6, sysArrSucc: 64.6, sysSucc: 63.9, sysSurv: 83.3, sysCalls: 8.2, note: "Calibrated low-jitter cloud profile: −42% calls while leading A2C2-style by +10.4 pp." },
    { id: "wifi_tail", name: "cloud_api_wifi_tail_blackout", source: "CALIB", regime: "core", p50: 285.0, p95: 1485.4, owSucc: 35.4, owSurv: 71.5, owCalls: 9.0, a2Succ: 31.2, a2Surv: 66.7, sysArrSucc: 36.8, sysSucc: 55.6, sysSurv: 81.2, sysCalls: 7.2, note: "Heavy-tailed Wi-Fi jitter (p95 1.49 s): largest gain of the suite (+20.1 pp vs Overwrite, +24.3 pp vs A2C2)." },
    { id: "orin450", name: "orin_vla_450ms_jitter", source: "CALIB", regime: "core", p50: 443.7, p95: 909.1, owSucc: 42.4, owSurv: 77.8, owCalls: 8.8, a2Succ: 43.1, a2Surv: 72.9, sysArrSucc: 53.5, sysSucc: 60.4, sysSurv: 84.0, sysCalls: 7.6, note: "Edge Jetson Orin VLA jitter profile: +18.1 pp over Overwrite and +17.4 pp over A2C2." },
    { id: "openvla", name: "openvla-7b (L4 Opt)", source: "COLAB_GPU", regime: "core", p50: 494.4, p95: 497.0, owSucc: 47.9, owSurv: 76.4, owCalls: 9.2, a2Succ: 43.8, a2Surv: 71.5, sysArrSucc: 55.6, sysSucc: 50.7, sysSurv: 79.9, sysCalls: 8.4, note: "L4 300 GB/s memory-bandwidth floor for 7B decode. on_arrival reaches 55.6% (+7.7 pp); stride-12 reaches 50.7%." },
    { id: "qwen3b", name: "Qwen2.5-VL-3B (L4 Opt)", source: "COLAB_GPU", regime: "core", p50: 506.9, p95: 514.1, owSucc: 47.2, owSurv: 74.3, owCalls: 8.4, a2Succ: 42.4, a2Surv: 66.7, sysArrSucc: 56.2, sysSucc: 58.3, sysSurv: 84.7, sysCalls: 8.4, note: "Autoregressive 16-token action decode on L4 (SDPA + static KV + CUDA Graphs): +11.1 pp vs Overwrite, +16.0 pp vs A2C2." },
    { id: "poke_mono", name: "PokeBot poke-aurora-mono", source: "LIVE_API", regime: "core", p50: 611.9, p95: 729.0, owSucc: 36.8, owSurv: 71.5, owCalls: 7.8, a2Succ: 41.7, a2Surv: 73.6, sysArrSucc: 50.7, sysSucc: 47.9, sysSurv: 81.2, sysCalls: 7.2, note: "Live vendor-hosted cloud WAM API (server p50 430 ms): stride-12 +11.1 pp, on_arrival +13.9 pp over Overwrite." },
    { id: "pi0_750", name: "pi0_fast_750ms", source: "CALIB", regime: "core", p50: 749.8, p95: 1301.5, owSucc: 22.2, owSurv: 58.3, owCalls: 5.6, a2Succ: 20.1, a2Surv: 59.0, sysArrSucc: 30.6, sysSucc: 37.5, sysSurv: 82.6, sysCalls: 5.8, note: "High-latency cloud VLA regime: +15.3 pp success and +24.3 pp survival over Overwrite." },
    { id: "poke_dual", name: "PokeBot poke-aurora-dual", source: "LIVE_API", regime: "core", p50: 844.8, p95: 1029.4, owSucc: 13.9, owSurv: 63.9, owCalls: 5.0, a2Succ: 21.5, a2Surv: 61.8, sysArrSucc: 27.8, sysSucc: 30.6, sysSurv: 83.3, sysCalls: 5.0, note: "Live dual-arm cloud robotics API (server p50 461 ms): 2.20× Overwrite success (+16.7 pp) and +19.4 pp survival." },
    { id: "gem35", name: "Gemini 3.5 Flash-Lite", source: "LIVE_API", regime: "beyond", p50: 1152.3, p95: 1521.7, owSucc: 9.7, owSurv: 54.2, owCalls: 4.2, a2Succ: 8.3, a2Surv: 55.6, sysArrSucc: 16.0, sysSucc: 13.2, sysSurv: 81.9, sysCalls: 4.2, note: "Crosses the >1 s horizon: goal progress drops, yet survival jumps +27.7 pp (81.9% vs 54.2%)." },
    { id: "gem31", name: "Gemini 3.1 Flash-Lite", source: "LIVE_API", regime: "beyond", p50: 1838.6, p95: 3299.6, owSucc: 1.4, owSurv: 63.9, owCalls: 2.0, a2Succ: 0.0, a2Surv: 60.4, sysArrSucc: 2.8, sysSucc: 2.8, sysSurv: 79.9, sysCalls: 2.0, note: "Honest >1 s boundary: goal-blind Sys0.5 stalls on task completion but maintains a 79.9% drop-prevention floor." },
    { id: "er2_min", name: "Gemini Robotics ER 2 (min)", source: "LIVE_API", regime: "beyond", p50: 2604.8, p95: 3312.3, owSucc: 1.4, owSurv: 61.1, owCalls: 2.1, a2Succ: 0.7, a2Surv: 54.9, sysArrSucc: 5.6, sysSucc: 6.9, sysSurv: 87.5, sysCalls: 2.0, note: "At 2.6 s median API latency, holds 87.5% survival (+26.4 pp vs Overwrite, +32.6 pp vs A2C2)." },
    { id: "er2_low", name: "Gemini Robotics ER 2 (low)", source: "LIVE_API", regime: "beyond", p50: 3589.2, p95: 4686.4, owSucc: 1.4, owSurv: 56.2, owCalls: 1.6, a2Succ: 2.8, a2Surv: 56.2, sysArrSucc: 2.1, sysSucc: 2.1, sysSurv: 82.6, sysCalls: 1.6, note: "Lone 0.7 pp noise tie vs A2C2 at 3.59 s latency; survival stays +26.4 pp higher (82.6% vs 56.2%)." }
  ],

  /* ------------------------------------------------------------------------
     4. External Control Baselines (E001J, 34,410 paired L4 episodes)
     ------------------------------------------------------------------------ */
  externalControls: [
    { name: "Sys0.5 (120M paired)", ours: true, d250: 61.3, d500: 51.1, d1000: 22.6, asyncSucc: 45.0, asyncSurv: 91.7, s12_250: 65.2, rough: 0.543, latM3: 0.095, latL4: 0.271 },
    { name: "Compliant Impedance", d250: 62.6, d500: 37.0, d1000: 5.6, asyncSucc: 35.1, asyncSurv: 69.4, s12_250: 58.7, rough: 0.063, latM3: 0.015, latL4: 0.096 },
    { name: "VLA-RAIL (100 Hz)", d250: 58.3, d500: 37.6, d1000: 8.3, asyncSucc: 34.8, asyncSurv: 71.0, s12_250: 57.6, rough: 0.087, latM3: 2.558, latL4: 15.96 },
    { name: "Overwrite", d250: 55.4, d500: 40.4, d1000: 8.5, asyncSucc: 34.8, asyncSurv: 76.0, s12_250: 52.0, rough: 0.238, latM3: 0.008, latL4: 0.085 },
    { name: "Impedance-MPC (K=12, H=2)", d250: 55.0, d500: 40.6, d1000: 8.3, asyncSucc: 34.6, asyncSurv: 72.4, s12_250: 53.3, rough: 0.399, latM3: 60.7, latL4: 97.8, overBudget: true },
    { name: "A2C2-BC archived (±0.35)", d250: 52.2, d500: 39.4, d1000: 12.2, asyncSucc: 34.6, asyncSurv: 78.3, s12_250: 49.4, rough: 0.114, latM3: 0.085, latL4: 0.300 },
    { name: "VLA-RAIL (20 Hz)", d250: 59.8, d500: 33.3, d1000: 7.4, asyncSucc: 33.5, asyncSurv: 67.5, s12_250: 57.2, rough: 0.065, latM3: 0.014, latL4: 0.107 },
    { name: "A2C2 Faithful (unclipped)", d250: 25.6, d500: 24.3, d1000: 11.3, asyncSucc: 20.4, asyncSurv: 76.1, s12_250: 25.7, rough: 0.065, latM3: 0.084, latL4: 0.298 }
  ],

  /* ------------------------------------------------------------------------
     5. Zero-Shot Object Transfer & Hardware Drift (E001F)
     ------------------------------------------------------------------------ */
  transferSuites: {
    unseen: {
      title: "Four Unseen Object Morphologies (Mean of Tall Prism, Flat Slab, Octagonal Prism, 1.62× Eccentric Cube)",
      note: "Frozen cube-trained Sys0.5 beats every rollout-free baseline across 250–1000 ms (2.0×–2.7× at 1 s). TTAC-OracleTwin* re-plans in a nominal physics twin and acts as a model-known upper bound here.",
      rows: [
        { method: "Overwrite (open-loop)", d250: "38.5 / 87.9", d500: "27.5 / 76.8", d1000: "7.1 / 64.6", s500: 27.5, s1000: 7.1 },
        { method: "VLASH-style (kinematic)", d250: "32.1 / 90.8", d500: "22.4 / 86.4", d1000: "7.5 / 74.2", s500: 22.4, s1000: 7.5 },
        { method: "A2C2-style PPO", d250: "38.2 / 86.9", d500: "29.0 / 80.1", d1000: "9.6 / 63.1", s500: 29.0, s1000: 9.6 },
        { method: "Sys0.5-Generalist (multi-obj scratch)", d250: "31.5 / 98.1", d500: "30.0 / 95.3", d1000: "8.3 / 96.0", s500: 30.0, s1000: 8.3 },
        { method: "TTAC-style replan* (nom.-MJX twin)", ref: true, d250: "55.8 / 92.8", d500: "48.9 / 91.0", d1000: "28.2 / 79.0", s500: 48.9, s1000: 28.2 },
        { method: "Sys0.5 (Ours, cube-trained zero-shot)", ours: true, d250: "50.0 / 96.8", d500: "40.8 / 93.3", d1000: "19.0 / 91.4", s500: 40.8, s1000: 19.0 }
      ]
    },
    drift: {
      title: "Unmodeled Hardware Drift (−35% Thumb/Index Torque, 2× Damping, ±0.04 rad Encoder Bias)",
      note: "Regime inversion: nominal-MJX model rollouts (TTAC-style replan* and transfer VLASH-style) overestimate sluggish fingers and collapse to 3.3%–15.6%, whereas model-free Sys0.5 leads at 250–1000 ms with 98.9% survival.",
      rows: [
        { method: "Overwrite (open-loop)", d250: "40.0 / 96.7", d500: "37.8 / 97.8", d1000: "15.6 / 97.8", s500: 37.8, s1000: 15.6 },
        { method: "A2C2-style PPO", d250: "36.7 / 96.7", d500: "38.9 / 96.7", d1000: "21.1 / 95.6", s500: 38.9, s1000: 21.1 },
        { method: "TTAC-style replan* (nom.-MJX twin)", d250: "14.4 / 97.8", d500: "8.9 / 98.9", d1000: "7.8 / 96.7", s500: 8.9, s1000: 7.8 },
        { method: "VLASH-style (kinematic)", d250: "15.6 / 98.9", d500: "3.3 / 97.8", d1000: "3.3 / 96.7", s500: 3.3, s1000: 3.3 },
        { method: "Sys0.5-Generalist (multi-obj scratch)", d250: "13.3 / 98.9", d500: "11.1 / 98.9", d1000: "6.7 / 98.9", s500: 11.1, s1000: 6.7 },
        { method: "Sys0.5 (Ours, cube-trained zero-shot)", ours: true, d250: "43.3 / 98.9", d500: "38.9 / 98.9", d1000: "23.3 / 98.9", s500: 38.9, s1000: 23.3 }
      ]
    }
  },

  /* ------------------------------------------------------------------------
     6. H2 Pacing & Frozen Upstream Co-Scaling
     ------------------------------------------------------------------------ */
  pacingComparison: [
    { delay: "0 ms", scope: "3 core (6-sc: −91.6%)", callCut: -91.6, sysArr: 57.4, sysS12: 76.3, owRef: 77.4, refLabel: "OW stride-12" },
    { delay: "100 ms", scope: "3 core", callCut: -70.5, sysArr: 58.9, sysS12: 72.2, owRef: 62.6, refLabel: "OW on-arrival" },
    { delay: "250 ms", scope: "6 scenes", callCut: -45.0, sysArr: 61.7, sysS12: 66.3, owRef: 48.7, refLabel: "OW stride-12" },
    { delay: "500 ms", scope: "6 scenes", callCut: -4.0, sysArr: 54.4, sysS12: 53.5, owRef: 37.0, refLabel: "OW stride-12" }
  ],

  coscaling: [
    { ckpt: "54.1M", zeroMs: 6.3, sys24: 2.6, sys12: 2.2, ow24: 2.6, ttac24: 2.2 },
    { ckpt: "97.3M", zeroMs: 32.6, sys24: 20.7, sys12: 7.0, ow24: 8.5, ttac24: 3.3 },
    { ckpt: "140.6M", zeroMs: 65.9, sys24: 25.2, sys12: 18.1, ow24: 18.5, ttac24: 7.4 },
    { ckpt: "201.2M", zeroMs: 82.6, sys24: 36.3, sys12: 31.1, ow24: 28.1, ttac24: 12.2 }
  ]
};
