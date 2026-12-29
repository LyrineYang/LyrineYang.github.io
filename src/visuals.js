/**
 * Bespoke Anthropic-style architectural SVG schematics for flagship research papers
 * and subtle editorial visual strips for blog essays.
 * All technical terms and numbers strictly mirror the verified CV.
 */

export function renderPaperVisual(key, isZh = false) {
  if (key === "case") {
    const caption = isZh ? "CASE · 运行时参考与动态边界" : "CASE · RUNTIME REFERENCE";
    const uLbl = isZh ? "上层通用模型 U" : "Upper Model U";
    const cLbl = isZh ? "运行时参考代码 C" : "Runtime Ref C";
    const tLbl = isZh ? "配对反例与回归测试" : "Paired tests T_reg";
    const eLbl = isZh ? "冻结动作层 E" : "Frozen Action Layer E";
    const pLbl = isZh ? "20 Hz 物理证据" : "20 Hz physical evidence";

    return `
      <figure class="paper-plate paper-plate--sage" aria-hidden="true">
        <div class="paper-plate-kicker">${caption}</div>
        <svg viewBox="0 0 280 156" fill="none" xmlns="http://www.w3.org/2000/svg" class="paper-svg">
          <!-- Upper reasoning model U -->
          <rect x="20" y="20" width="96" height="34" rx="7" fill="#faf9f5" stroke="#141413" stroke-opacity="0.24"/>
          <text x="68" y="35" text-anchor="middle" fill="#141413" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="600">${uLbl}</text>
          <text x="68" y="47" text-anchor="middle" fill="#6b6760" font-family="ui-monospace, monospace" font-size="7">U0 → U1</text>

          <!-- Arrow U -> C -->
          <line x1="116" y1="37" x2="148" y2="37" stroke="#b85a3a" stroke-width="1.4"/>
          <path d="M144 33.5 L149 37 L144 40.5" stroke="#b85a3a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Runtime Reference Code C -->
          <rect x="152" y="18" width="108" height="44" rx="8" fill="#b85a3a" fill-opacity="0.10" stroke="#b85a3a" stroke-width="1.5"/>
          <text x="206" y="36" text-anchor="middle" fill="#141413" font-family="Plus Jakarta Sans, sans-serif" font-size="8.3" font-weight="700">${cLbl}</text>
          <text x="206" y="49" text-anchor="middle" fill="#944428" font-family="ui-monospace, monospace" font-size="7">C_mem · C_phys · C_act</text>

          <!-- Living regression test loop T_reg on left bottom -->
          <rect x="20" y="76" width="104" height="54" rx="7" fill="#586954" fill-opacity="0.10" stroke="#4f5f4c" stroke-width="1.2"/>
          <text x="72" y="94" text-anchor="middle" fill="#141413" font-family="Plus Jakarta Sans, sans-serif" font-size="7.9" font-weight="600">${tLbl}</text>
          <text x="72" y="108" text-anchor="middle" fill="#475645" font-family="ui-monospace, monospace" font-size="7">rescued vs. damaged</text>
          <text x="72" y="121" text-anchor="middle" fill="#475645" font-family="ui-monospace, monospace" font-size="6.9">abstain · retire</text>

          <!-- Feedback arrow T_reg -> C -->
          <path d="M124 94 C138 94 140 52 150 48" stroke="#4f5f4c" stroke-width="1.2" stroke-dasharray="3 2"/>
          <path d="M146 45.5 L151 48 L146.5 51.5" stroke="#4f5f4c" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- C <-> E conditional reference -->
          <line x1="206" y1="62" x2="206" y2="86" stroke="#141413" stroke-width="1.3"/>
          <path d="M202.5 82 L206 87 L209.5 82" stroke="#141413" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Frozen Action Generation Layer E -->
          <rect x="152" y="88" width="108" height="42" rx="7" fill="#faf9f5" stroke="#141413" stroke-opacity="0.24"/>
          <text x="206" y="106" text-anchor="middle" fill="#141413" font-family="Plus Jakarta Sans, sans-serif" font-size="8.1" font-weight="600">${eLbl}</text>
          <text x="206" y="119" text-anchor="middle" fill="#6b6760" font-family="ui-monospace, monospace" font-size="7">${pLbl}</text>
        </svg>
      </figure>
    `;
  }

  if (key === "abstention") {
    const caption = isZh ? "Logit Lens · OLMo 3 逐层分析" : "LOGIT-LENS · OLMO 3";
    const leftLbl = isZh ? "输入层" : "Input";
    const rightLbl = isZh ? "输出层" : "Output";
    const promptLbl = isZh ? "“未知”选项诱发拒答" : "Prompt artifact";
    const genuineLbl = isZh ? "真实不确定性" : "Genuine uncertainty";

    return `
      <figure class="paper-plate paper-plate--stone" aria-hidden="true">
        <div class="paper-plate-kicker">${caption}</div>
        <svg viewBox="0 0 280 156" fill="none" xmlns="http://www.w3.org/2000/svg" class="paper-svg">
          <!-- Subtle editorial grid -->
          <line x1="26" y1="24" x2="26" y2="124" stroke="#141413" stroke-opacity="0.14" stroke-width="1"/>
          <line x1="94" y1="24" x2="94" y2="124" stroke="#141413" stroke-opacity="0.08" stroke-dasharray="2 3" stroke-width="1"/>
          <line x1="162" y1="24" x2="162" y2="124" stroke="#141413" stroke-opacity="0.08" stroke-dasharray="2 3" stroke-width="1"/>
          <line x1="230" y1="24" x2="230" y2="124" stroke="#141413" stroke-opacity="0.14" stroke-width="1"/>
          <line x1="26" y1="124" x2="254" y2="124" stroke="#141413" stroke-opacity="0.18" stroke-width="1"/>

          <!-- Soft shaded separation band -->
          <path d="M162 42 C192 42 204 28 248 26 L248 80 C206 82 192 78 162 76 Z" fill="#b85a3a" fill-opacity="0.10"/>

          <!-- Genuine epistemic uncertainty trajectory -->
          <path d="M26 108 C72 106 116 94 162 84 C194 77 218 76 248 75" stroke="#4f5f4c" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Prompt-induced abstention trajectory (diverges sharply in late layers) -->
          <path d="M26 105 C76 102 122 92 162 66 C192 46 216 32 248 28" stroke="#b85a3a" stroke-width="2.1" stroke-linecap="round"/>
          <!-- SFT / RL subtle companion trace -->
          <path d="M26 106 C80 103 128 96 162 74 C192 56 218 45 248 42" stroke="#b85a3a" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="3 3"/>

          <!-- Layer probe nodes -->
          <circle cx="26" cy="106" r="3" fill="#141413"/>
          <circle cx="94" cy="98" r="2.6" fill="#6b6760"/>
          <circle cx="162" cy="66" r="3.2" fill="#b85a3a"/>
          <circle cx="248" cy="28" r="3.6" fill="#b85a3a"/>
          <circle cx="248" cy="75" r="3.2" fill="#4f5f4c"/>

          <!-- Minimal labels -->
          <text x="150" y="21" fill="#944428" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" font-weight="600">${promptLbl}</text>
          <text x="148" y="96" fill="#475645" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="500">${genuineLbl}</text>
          <text x="26" y="139" fill="#6b6760" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" letter-spacing="0.04em">${leftLbl}</text>
          <text x="220" y="139" fill="#6b6760" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" letter-spacing="0.04em">${rightLbl}</text>
          <text x="108" y="139" fill="#958f86" font-family="ui-monospace, monospace" font-size="7.4">Pretrain · SFT · RL</text>
        </svg>
      </figure>
    `;
  }

  if (key === "vgibench") {
    const caption = isZh ? "VGI-BENCH · 视频视觉推理评测" : "VGI-BENCH · RUBRIC EVAL";
    const s1 = isZh ? "视频生成" : "Video Gen";
    const s2 = isZh ? "细粒度评分项" : "Rubrics";
    const s3 = isZh ? "人类对齐验证" : "Alignment";

    return `
      <figure class="paper-plate paper-plate--sage" aria-hidden="true">
        <div class="paper-plate-kicker">${caption}</div>
        <svg viewBox="0 0 280 156" fill="none" xmlns="http://www.w3.org/2000/svg" class="paper-svg">
          <!-- Stacked film frames (left) -->
          <rect x="20" y="42" width="52" height="40" rx="5" fill="#faf9f5" stroke="#141413" stroke-opacity="0.18"/>
          <rect x="26" y="48" width="52" height="40" rx="5" fill="#faf9f5" stroke="#141413" stroke-opacity="0.22"/>
          <rect x="32" y="54" width="52" height="40" rx="5" fill="#faf9f5" stroke="#4f5f4c" stroke-width="1.3"/>
          <!-- Geometric visual motif inside frame -->
          <circle cx="51" cy="72" r="8" fill="#c46341" fill-opacity="0.22" stroke="#b85a3a" stroke-width="1.1"/>
          <path d="M56 80 L68 65 L76 80 Z" fill="#586954" fill-opacity="0.24" stroke="#4f5f4c" stroke-width="1"/>

          <!-- Arrow 1 -->
          <line x1="90" y1="74" x2="108" y2="74" stroke="#141413" stroke-opacity="0.35" stroke-width="1.2"/>
          <path d="M104 70.5 L109 74 L104 77.5" stroke="#141413" stroke-opacity="0.45" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Fine-grained rubrics stack (center) -->
          <rect x="114" y="42" width="66" height="16" rx="4" fill="#faf9f5" stroke="#141413" stroke-opacity="0.16"/>
          <circle cx="123" cy="50" r="2.5" fill="#586954"/>
          <line x1="130" y1="50" x2="170" y2="50" stroke="#141413" stroke-opacity="0.32" stroke-width="1.4" stroke-linecap="round"/>

          <rect x="114" y="66" width="66" height="16" rx="4" fill="#faf9f5" stroke="#b85a3a" stroke-opacity="0.5"/>
          <circle cx="123" cy="74" r="2.5" fill="#b85a3a"/>
          <line x1="130" y1="74" x2="165" y2="74" stroke="#b85a3a" stroke-opacity="0.65" stroke-width="1.4" stroke-linecap="round"/>

          <rect x="114" y="90" width="66" height="16" rx="4" fill="#faf9f5" stroke="#141413" stroke-opacity="0.16"/>
          <circle cx="123" cy="98" r="2.5" fill="#586954"/>
          <line x1="130" y1="98" x2="160" y2="98" stroke="#141413" stroke-opacity="0.32" stroke-width="1.4" stroke-linecap="round"/>

          <!-- Arrow 2 -->
          <line x1="186" y1="74" x2="204" y2="74" stroke="#141413" stroke-opacity="0.35" stroke-width="1.2"/>
          <path d="M200 70.5 L205 74 L200 77.5" stroke="#141413" stroke-opacity="0.45" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Multimodal judge <-> human alignment rings (right) -->
          <circle cx="235" cy="68" r="19" fill="#586954" fill-opacity="0.11" stroke="#4f5f4c" stroke-width="1.3"/>
          <circle cx="243" cy="80" r="17" fill="#b85a3a" fill-opacity="0.11" stroke="#b85a3a" stroke-width="1.3"/>
          <circle cx="238" cy="74" r="3" fill="#141413"/>

          <!-- Bottom stage labels -->
          <text x="30" y="128" fill="#5b5851" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="500">${s1}</text>
          <text x="125" y="128" fill="#5b5851" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="500">${s2}</text>
          <text x="215" y="128" fill="#5b5851" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="500">${s3}</text>
        </svg>
      </figure>
    `;
  }

  if (key === "sys05") {
    const caption = isZh ? "SYS0.5 · 异步感知运动解耦" : "SYS0.5 · DUAL-RATE LOOP";
    const upLbl = isZh ? "上游策略" : "Upstream Policy";
    const gapLbl = isZh ? "远程延迟" : "latency";
    const exLbl = isZh ? "319k 执行器" : "319k Executor";
    const loopLbl = isZh ? "20 Hz 本体 / 力矩闭环" : "20 Hz proprioception · effort";

    return `
      <figure class="paper-plate paper-plate--clay" aria-hidden="true">
        <div class="paper-plate-kicker">${caption}</div>
        <svg viewBox="0 0 280 156" fill="none" xmlns="http://www.w3.org/2000/svg" class="paper-svg">
          <!-- Slow Upstream Policy block -->
          <rect x="20" y="26" width="84" height="36" rx="7" fill="#faf9f5" stroke="#141413" stroke-opacity="0.22"/>
          <text x="62" y="42" text-anchor="middle" fill="#141413" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" font-weight="600">${upLbl}</text>
          <text x="62" y="54" text-anchor="middle" fill="#6b6760" font-family="ui-monospace, monospace" font-size="7.2">−45% queries</text>

          <!-- Dashed async latency channel -->
          <line x1="106" y1="44" x2="152" y2="44" stroke="#b85a3a" stroke-width="1.4" stroke-dasharray="3 3"/>
          <path d="M148 40.5 L153 44 L148 47.5" stroke="#b85a3a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="129" y="36" text-anchor="middle" fill="#944428" font-family="ui-monospace, monospace" font-size="7.2">${gapLbl}</text>

          <!-- Fast Model-External Executor -->
          <rect x="156" y="22" width="104" height="44" rx="8" fill="#b85a3a" fill-opacity="0.11" stroke="#b85a3a" stroke-width="1.5"/>
          <text x="208" y="41" text-anchor="middle" fill="#141413" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" font-weight="700">${exLbl}</text>
          <text x="208" y="54" text-anchor="middle" fill="#944428" font-family="ui-monospace, monospace" font-size="7.2">Asymmetric PPO</text>

          <!-- High-rate closed loop to 16-DoF LEAP Hand -->
          <path d="M232 66 L232 94" stroke="#141413" stroke-width="1.4"/>
          <path d="M228.5 90 L232 95 L235.5 90" stroke="#141413" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M184 96 L184 68" stroke="#4f5f4c" stroke-width="1.4"/>
          <path d="M180.5 72 L184 67 L187.5 72" stroke="#4f5f4c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Physical Environment / LEAP Hand bar -->
          <rect x="156" y="96" width="104" height="32" rx="7" fill="#faf9f5" stroke="#141413" stroke-opacity="0.22"/>
          <text x="208" y="110" text-anchor="middle" fill="#141413" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="600">16-DoF LEAP Hand</text>
          <text x="208" y="121" text-anchor="middle" fill="#4f5f4c" font-family="ui-monospace, monospace" font-size="7.1">+17.6 pp @ 250ms</text>

          <!-- Metric pill on left bottom -->
          <rect x="20" y="96" width="114" height="32" rx="7" fill="#faf9f5" fill-opacity="0.72" stroke="#141413" stroke-opacity="0.1"/>
          <text x="77" y="110" text-anchor="middle" fill="#34322e" font-family="Plus Jakarta Sans, sans-serif" font-size="7.6" font-weight="600">${loopLbl}</text>
          <text x="77" y="121" text-anchor="middle" fill="#6b6760" font-family="ui-monospace, monospace" font-size="7">15/16 traces led</text>
        </svg>
      </figure>
    `;
  }

  return "";
}

export function renderPostCover(slug) {
  if (slug === "code-as-runtime-reference") {
    return `
      <div class="writing-cover writing-cover--sage" aria-hidden="true">
        <svg viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="writing-cover-svg">
          <!-- Soft vertical bands for execution phases -->
          <rect x="148" y="14" width="66" height="92" rx="4" fill="#b85a3a" fill-opacity="0.08"/>
          <rect x="284" y="14" width="52" height="92" rx="4" fill="#586954" fill-opacity="0.10"/>
          <!-- Frozen action layer baseline wave -->
          <path d="M24 84 C74 84 102 82 148 82 C194 82 222 84 284 84 C324 84 358 82 396 82" stroke="#141413" stroke-opacity="0.28" stroke-width="1.5" stroke-linecap="round"/>
          <!-- Upper model reasoning node -->
          <rect x="24" y="22" width="74" height="24" rx="5" fill="#faf9f5" stroke="#141413" stroke-opacity="0.52" stroke-width="1.2"/>
          <line x1="36" y1="34" x2="84" y2="34" stroke="#141413" stroke-opacity="0.4" stroke-width="1.5" stroke-linecap="round"/>
          <!-- Compile arrow into Runtime Reference -->
          <path d="M98 34 C122 34 128 52 152 52" stroke="#b85a3a" stroke-width="1.4" stroke-dasharray="3 3"/>
          <!-- Runtime Reference modules along timeline (silent -> intervene -> abstain/retire) -->
          <rect x="152" y="40" width="58" height="24" rx="5" fill="#faf9f5" stroke="#b85a3a" stroke-width="1.4"/>
          <line x1="164" y1="52" x2="198" y2="52" stroke="#b85a3a" stroke-width="1.6" stroke-linecap="round"/>
          <!-- Silent bridge -->
          <line x1="210" y1="52" x2="286" y2="52" stroke="#141413" stroke-opacity="0.2" stroke-dasharray="3 4" stroke-width="1.2"/>
          <!-- Regression test gate & retire/keep split -->
          <rect x="286" y="40" width="48" height="24" rx="5" fill="#faf9f5" stroke="#4f5f4c" stroke-width="1.4"/>
          <path d="M302 52 L308 57 L320 46" stroke="#4f5f4c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Conditional downward drop onto physical loop -->
          <line x1="181" y1="64" x2="181" y2="82" stroke="#b85a3a" stroke-width="1.4"/>
          <circle cx="181" cy="82" r="3.5" fill="#b85a3a"/>
          <!-- Retire / abstain dashed ghost node -->
          <rect x="352" y="40" width="44" height="24" rx="5" fill="#faf9f5" fill-opacity="0.55" stroke="#4f5f4c" stroke-opacity="0.38" stroke-dasharray="3 2" stroke-width="1.1"/>
          <circle cx="310" cy="84" r="3.2" fill="#4f5f4c"/>
        </svg>
      </div>
    `;
  }

  if (slug === "sys05-execution-gap") {
    return `
      <div class="writing-cover writing-cover--clay" aria-hidden="true">
        <svg viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="writing-cover-svg">
          <!-- Shaded low-support regrip bands -->
          <rect x="116" y="14" width="54" height="92" rx="4" fill="#b85a3a" fill-opacity="0.09"/>
          <rect x="266" y="14" width="56" height="92" rx="4" fill="#b85a3a" fill-opacity="0.09"/>
          <!-- Slow async upstream chunk blocks + empty gap -->
          <rect x="24" y="24" width="76" height="22" rx="4" fill="#faf9f5" stroke="#141413" stroke-opacity="0.52" stroke-width="1.2"/>
          <line x1="100" y1="35" x2="178" y2="35" stroke="#b85a3a" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="4 3"/>
          <rect x="178" y="24" width="76" height="22" rx="4" fill="#faf9f5" stroke="#141413" stroke-opacity="0.52" stroke-width="1.2"/>
          <line x1="254" y1="35" x2="332" y2="35" stroke="#b85a3a" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="4 3"/>
          <rect x="332" y="24" width="64" height="22" rx="4" fill="#faf9f5" stroke="#141413" stroke-opacity="0.52" stroke-width="1.2"/>
          <!-- Arrival pins -->
          <line x1="178" y1="46" x2="178" y2="66" stroke="#141413" stroke-opacity="0.35" stroke-dasharray="2 2"/>
          <line x1="332" y1="46" x2="332" y2="66" stroke="#141413" stroke-opacity="0.35" stroke-dasharray="2 2"/>
          <!-- Continuous 20 Hz Sys0.5 closed-loop wave underneath -->
          <rect x="24" y="68" width="372" height="28" rx="6" fill="#faf9f5" fill-opacity="0.78" stroke="#b85a3a" stroke-width="1.3"/>
          <path d="M32 82 Q44 74 56 82 T80 82 T104 82 T128 75 T152 89 T176 82 T200 82 T224 82 T248 82 T274 74 T300 90 T326 82 T352 82 T388 82" stroke="#b85a3a" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="143" cy="82" r="3.2" fill="#b85a3a"/>
          <circle cx="294" cy="82" r="3.2" fill="#b85a3a"/>
        </svg>
      </div>
    `;
  }

  if (slug === "intelligence-mapping-and-last-question") {
    return `
      <div class="writing-cover writing-cover--sage" aria-hidden="true">
        <svg viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="writing-cover-svg">
          <!-- Cognitive horizon line -->
          <line x1="20" y1="36" x2="400" y2="36" stroke="#141413" stroke-opacity="0.14" stroke-dasharray="3 4" stroke-width="1"/>
          <!-- Ascending intelligence curve crossing the horizon -->
          <path d="M24 102 C74 96 106 72 134 36 C148 18 164 12 184 12" stroke="#b85a3a" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="134" cy="36" r="18" fill="#b85a3a" fill-opacity="0.11" stroke="#b85a3a" stroke-opacity="0.38"/>
          <circle cx="134" cy="36" r="4" fill="#b85a3a"/>
          <!-- Mapping bridges: solid to symbolic task, dashed to physical/open tasks -->
          <path d="M138 36 C192 34 226 36 276 36" stroke="#141413" stroke-opacity="0.52" stroke-width="1.4"/>
          <path d="M138 38 C196 48 232 62 288 68" stroke="#4f5f4c" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="4 3"/>
          <path d="M136 40 C184 64 222 86 272 94" stroke="#141413" stroke-opacity="0.24" stroke-width="1.1" stroke-dasharray="2 4"/>
          <!-- Task world nodes -->
          <circle cx="276" cy="36" r="5" fill="#141413"/>
          <rect x="284" y="61" width="14" height="14" rx="3" fill="#faf9f5" fill-opacity="0.82" stroke="#4f5f4c" stroke-width="1.3"/>
          <circle cx="272" cy="94" r="6" fill="#faf9f5" fill-opacity="0.65" stroke="#141413" stroke-opacity="0.28" stroke-dasharray="2 2"/>
          <!-- Distant event-horizon arcs (the last question) -->
          <path d="M342 18 A44 44 0 0 1 342 102" stroke="#4f5f4c" stroke-opacity="0.3" stroke-width="1.2"/>
          <path d="M364 28 A34 34 0 0 1 364 92" stroke="#b85a3a" stroke-opacity="0.35" stroke-width="1.2"/>
          <circle cx="358" cy="60" r="3.5" fill="#4f5f4c"/>
        </svg>
      </div>
    `;
  }

  if (slug === "model-generation-chaser-perspective") {
    return `
      <div class="writing-cover writing-cover--stone" aria-hidden="true">
        <svg viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="writing-cover-svg">
          <!-- Perspective rail / acceleration lines -->
          <line x1="20" y1="92" x2="400" y2="56" stroke="#141413" stroke-opacity="0.22" stroke-width="1.2"/>
          <line x1="20" y1="102" x2="400" y2="62" stroke="#141413" stroke-opacity="0.14" stroke-width="1"/>
          <line x1="20" y1="82" x2="400" y2="50" stroke="#b85a3a" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="4 4"/>
          <!-- Distant orbital sun / frontier horizon -->
          <circle cx="332" cy="52" r="26" fill="#b85a3a" fill-opacity="0.13" stroke="#b85a3a" stroke-opacity="0.4"/>
          <circle cx="332" cy="52" r="10" fill="#faf9f5" fill-opacity="0.8" stroke="#b85a3a" stroke-width="1.2"/>
          <!-- Chaser trajectory arc -->
          <path d="M58 88 C118 68 186 58 264 55" stroke="#141413" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="96" cy="77" r="4" fill="#141413"/>
          <circle cx="176" cy="62" r="3" fill="#6b6760"/>
          <circle cx="256" cy="55" r="3.5" fill="#b85a3a"/>
        </svg>
      </div>
    `;
  }

  if (slug === "aitube") {
    return `
      <div class="writing-cover writing-cover--sage" aria-hidden="true">
        <svg viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="writing-cover-svg">
          <circle cx="72" cy="60" r="28" fill="#586954" fill-opacity="0.12" stroke="#4f5f4c" stroke-opacity="0.35"/>
          <circle cx="152" cy="60" r="20" fill="#faf9f5" fill-opacity="0.7" stroke="#141413" stroke-opacity="0.18"/>
          <circle cx="228" cy="44" r="14" fill="#b85a3a" fill-opacity="0.18" stroke="#b85a3a" stroke-opacity="0.55"/>
          <circle cx="228" cy="80" r="11" fill="#faf9f5" fill-opacity="0.65" stroke="#141413" stroke-opacity="0.16"/>
          <rect x="284" y="34" width="96" height="52" rx="10" fill="#faf9f5" fill-opacity="0.75" stroke="#4f5f4c" stroke-opacity="0.28"/>
          <path d="M100 60 H132 M172 56 L214 46 M172 64 L217 78 M242 44 L284 52 M239 80 L284 72" stroke="#141413" stroke-opacity="0.25" stroke-width="1.2"/>
          <line x1="302" y1="52" x2="362" y2="52" stroke="#141413" stroke-opacity="0.32" stroke-width="2" stroke-linecap="round"/>
          <line x1="302" y1="64" x2="346" y2="64" stroke="#b85a3a" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
    `;
  }

  return `
    <div class="writing-cover writing-cover--clay" aria-hidden="true">
      <svg viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="writing-cover-svg">
        <path d="M24 92 C98 28 172 28 242 74 C298 110 348 92 396 34" stroke="#b85a3a" stroke-opacity="0.45" stroke-width="1.6"/>
        <path d="M24 102 C110 56 190 52 266 84 C316 104 360 88 396 52" stroke="#141413" stroke-opacity="0.16" stroke-width="1.1"/>
        <circle cx="132" cy="48" r="24" fill="#b85a3a" fill-opacity="0.12"/>
        <circle cx="292" cy="76" r="32" fill="#faf9f5" fill-opacity="0.5" stroke="#141413" stroke-opacity="0.14"/>
        <circle cx="292" cy="76" r="4" fill="#b85a3a"/>
        <circle cx="132" cy="48" r="3" fill="#141413" fill-opacity="0.6"/>
      </svg>
    </div>
  `;
}
