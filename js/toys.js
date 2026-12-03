/* ==========================================================================
   Living English · Vol. II (C1–C2) — Interactive Toy Engines
   6 High-Level C1–C2 Simulators + Universal Micro-Story/Output Lab +
   60s Subtext Quiz + Bilingual Word-Safe Canvas PNG Poster
   ========================================================================== */

window.BookToys = (function () {
  const Audio = window.BookAudio;

  /* ------------------------------------------------------------------------
     STAGE 0: Investor Attention Heat-Map (Framing & End-Focus)
     ------------------------------------------------------------------------ */
  function renderFramingHeatmapToy(container, stage, onComplete) {
    let idx = 0;
    let mode = 'flat'; // flat | framed

    function render() {
      const c = stage.cases[idx];
      const cur = c[mode];

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
          <span class="toy-level-indicator">Case ${idx + 1} / ${stage.cases.length}</span>
        </div>
        <div class="toy-body">
          <div class="toy-prompt">
            <span>${c.scenario}</span>
            <button class="btn-secondary" id="f-next-case" style="padding:6px 12px;font-size:12px;">Next Case (${idx + 1}/${stage.cases.length}) →</button>
          </div>

          <div class="seg-group" style="margin-bottom:14px;">
            <button class="seg-btn ${mode === 'flat' ? 'active' : ''}" data-fmode="flat">😬 Bad News at End (坏消息收尾)</button>
            <button class="seg-btn ${mode === 'framed' ? 'active' : ''}" data-fmode="framed">🎯 End-Focus Framed (好消息定调)</button>
          </div>

          <div class="theater-stage">
            <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;flex-wrap:wrap;">
              <span style="font-size:40px;">${cur.moodEmoji}</span>
              <div style="flex:1;min-width:200px;">
                <div style="font-size:14px;font-weight:800;color:${cur.color};">${cur.moodLabel}</div>
                <div class="heat-bar-row" style="margin-top:6px;">
                  <span style="font-size:12px;font-weight:700;">Room Confidence</span>
                  <div class="meter-track"><div class="meter-fill" style="width:${cur.confidence}%;background:${cur.color};"></div></div>
                  <span style="font-size:13px;font-weight:900;color:${cur.color};">${cur.confidence}%</span>
                </div>
              </div>
            </div>
            <div class="live-sentence-display">${cur.text}</div>
            <div style="margin-top:10px;font-size:13.5px;color:var(--ink-secondary);">💡 ${cur.note}</div>
          </div>

          <div class="toy-controls">
            <button class="btn-ghost" id="f-speak">🔊 Listen Version (听读对比)</button>
            <button class="btn-primary" id="f-go-out">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-fmode]').forEach((b) =>
        b.addEventListener('click', () => {
          mode = b.dataset.fmode;
          Audio.play(mode === 'framed' ? 'success' : 'click');
          Audio.speak(c[mode].text);
          render();
        })
      );
      container.querySelector('#f-next-case').addEventListener('click', () => {
        idx = (idx + 1) % stage.cases.length;
        mode = 'flat';
        Audio.play('click');
        render();
      });
      container.querySelector('#f-speak').addEventListener('click', () => Audio.speak(cur.text));
      container.querySelector('#f-go-out').addEventListener('click', () => { Audio.play('click'); onComplete(stage.id); });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 1: TED & Economist Authority Tuner (Clefts, Inversion & Nominalization)
     ------------------------------------------------------------------------ */
  function renderAuthorityTunerToy(container, stage, onComplete) {
    let idx = 0;
    let freq = 'b2'; // b2 | ted | econ

    function render() {
      const c = stage.cases[idx];
      const cur = c[freq];

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
          <span class="toy-level-indicator">Case ${idx + 1} / ${stage.cases.length}</span>
        </div>
        <div class="toy-body">
          <div class="toy-prompt">
            <span>${c.topic} — Tune from B2 Flat to TED Keynote or Economist Editorial!</span>
            <button class="btn-secondary" id="a-next" style="padding:6px 12px;font-size:12px;">Next Topic (${idx + 1}/${stage.cases.length}) →</button>
          </div>

          <div class="seg-group" style="margin-bottom:14px;">
            <button class="seg-btn ${freq === 'b2' ? 'active' : ''}" data-freq="b2">📄 B2 Flat (平铺周报)</button>
            <button class="seg-btn ${freq === 'ted' ? 'active' : ''}" data-freq="ted">🎙️ TED Inversion/Cleft (演讲气场)</button>
            <button class="seg-btn ${freq === 'econ' ? 'active' : ''}" data-freq="econ">🏛️ Economist Nominalization (外刊权威)</button>
          </div>

          <div class="theater-stage">
            <div style="font-size:12px;font-weight:800;color:var(--accent-indigo);margin-bottom:8px;">${cur.tag}</div>
            <div class="live-sentence-display">${cur.text}</div>
            <div style="margin-top:10px;font-size:13.5px;color:var(--ink-secondary);">💡 ${cur.note}</div>
          </div>

          <div class="toy-controls">
            <button class="btn-ghost" id="a-speak">🔊 Listen (朗读对比)</button>
            <button class="btn-primary" id="a-go-out">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-freq]').forEach((b) =>
        b.addEventListener('click', () => {
          freq = b.dataset.freq;
          Audio.play(freq === 'b2' ? 'click' : 'success');
          Audio.speak(c[freq].text);
          render();
        })
      );
      container.querySelector('#a-next').addEventListener('click', () => {
        idx = (idx + 1) % stage.cases.length;
        freq = 'b2';
        Audio.play('click');
        render();
      });
      container.querySelector('#a-speak').addEventListener('click', () => Audio.speak(cur.text));
      container.querySelector('#a-go-out').addEventListener('click', () => { Audio.play('click'); onComplete(stage.id); });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 2: Chinglish Precision Sniper & Very-Killer Gradients
     ------------------------------------------------------------------------ */
  function renderPrecisionSniperToy(container, stage, onComplete) {
    let tab = 'sniper'; // sniper | very
    let activeTargetId = stage.sniperTargets[0].id;
    let solvedMap = {};
    let lastFeedback = null;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'sniper' ? 'active' : ''}" data-tab="sniper">🎯 1. Email Precision Sniper (翻译腔狙击)</button>
          <button class="toy-tab-btn ${tab === 'very' ? 'active' : ''}" data-tab="very">🔥 2. Kill "Very" & "Make" (精准词库)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'sniper') {
        const solvedCount = Object.keys(solvedMap).length;
        const total = stage.sniperTargets.length;
        const stealth = Math.round(30 + (solvedCount / total) * 70);
        const activeTarget = stage.sniperTargets.find((t) => t.id === activeTargetId) || stage.sniperTargets[0];

        bodyHtml = `
          <div class="toy-prompt">
            <span>Click each red "plastic" phrase (塑料翻译腔) inside the email and snipe the ONLY native collocation!</span>
          </div>
          <div class="heat-bar-row" style="margin-bottom:14px;">
            <span style="font-size:13px;font-weight:800;">Native Stealth (母语隐身指数)</span>
            <div class="meter-track"><div class="meter-fill" style="width:${stealth}%;background:var(--seed-green);"></div></div>
            <span style="font-size:14px;font-weight:900;color:var(--seed-green);">${stealth}% (${solvedCount}/${total})</span>
          </div>

          <div class="email-canvas">
            ${stage.sniperTargets
              .map((t) => {
                const upgraded = solvedMap[t.id];
                const isSel = t.id === activeTarget.id && !upgraded;
                return `${t.contextBefore}<button class="plastic-phrase ${upgraded ? 'upgraded' : ''}" style="${isSel ? 'box-shadow:0 0 0 3px rgba(220,38,38,0.28);' : ''}" data-sel-target="${t.id}">${upgraded ? `✅ ${upgraded}` : `🎯 ${t.plastic}`}</button>${t.contextAfter} `;
              })
              .join('')}
          </div>

          ${
            !solvedMap[activeTarget.id]
              ? `<div style="background:var(--bg-subtle);padding:14px 16px;border-radius:12px;">
                  <div style="font-size:13px;font-weight:800;margin-bottom:10px;">Replace <span style="color:var(--tension-red);">"${activeTarget.plastic}"</span> with the natural collocation:</div>
                  <div class="chip-bank" style="margin-bottom:0;">
                    ${activeTarget.options
                      .map((opt, i) => `<button class="word-chip type-indigo" data-snipe-opt="${i}">${opt.text}</button>`)
                      .join('')}
                  </div>
                </div>`
              : ''
          }

          ${
            lastFeedback
              ? `<div class="toy-feedback show ${lastFeedback.ok ? 'success' : 'error'}">${lastFeedback.note}</div>`
              : ''
          }

          <div class="toy-controls">
            <span class="toy-hint">Click any red phrase to upgrade it</span>
            <button class="btn-primary" id="s2-go-very">Explore Very-Killer Upgrades (精准词库) →</button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any C1/C2 upgrade card to hear how one precision word replaces clunky "very + adj"!</span>
          </div>
          <div class="chunks-grid">
            ${stage.veryKillers
              .map(
                (vk, i) => `<button class="chunk-btn" data-vk="${i}">
                  <span class="chunk-en">
                    <span style="text-decoration:line-through;color:var(--tension-red);font-size:12px;">${vk.weak}</span>
                    <span>🔊</span>
                  </span>
                  <div style="font-size:14px;font-weight:800;color:var(--accent-indigo);margin:2px 0;">${vk.upgrades.join(' · ')}</div>
                  <span class="chunk-zh" style="color:var(--ink-primary);">“${vk.ex}”</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Tap any card to hear it in an executive sentence</span>
            <button class="btn-primary" id="s2-go-out">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'sniper') {
        const activeTarget = stage.sniperTargets.find((t) => t.id === activeTargetId) || stage.sniperTargets[0];
        container.querySelectorAll('[data-sel-target]').forEach((b) =>
          b.addEventListener('click', () => {
            activeTargetId = b.dataset.selTarget;
            lastFeedback = null;
            Audio.play('click');
            render();
          })
        );
        container.querySelectorAll('[data-snipe-opt]').forEach((b) =>
          b.addEventListener('click', () => {
            const opt = activeTarget.options[Number(b.dataset.snipeOpt)];
            lastFeedback = opt;
            if (opt.ok) {
              solvedMap[activeTarget.id] = opt.text;
              Audio.play('success');
              Audio.speak(`${activeTarget.contextBefore}${opt.text}${activeTarget.contextAfter}`);
              const nextUnsolved = stage.sniperTargets.find((t) => !solvedMap[t.id]);
              if (nextUnsolved) activeTargetId = nextUnsolved.id;
            } else {
              Audio.play('alarm');
            }
            render();
          })
        );
        const goV = container.querySelector('#s2-go-very');
        if (goV) goV.addEventListener('click', () => { tab = 'very'; Audio.play('click'); render(); });
      } else {
        container.querySelectorAll('[data-vk]').forEach((b) =>
          b.addEventListener('click', () => {
            const vk = stage.veryKillers[Number(b.dataset.vk)];
            Audio.play('click');
            Audio.speak(vk.ex);
          })
        );
        const goOut = container.querySelector('#s2-go-out');
        if (goOut) goOut.addEventListener('click', () => { Audio.play('click'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 3: Subtext X-Ray Scanner & Diplomatic Pushback Battles
     ------------------------------------------------------------------------ */
  function renderSubtextXrayToy(container, stage, onComplete) {
    let tab = 'xray'; // xray | pushback
    let xIdx = 0;
    let scanVal = 15;
    let bIdx = 0;
    let bPick = null;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'xray' ? 'active' : ''}" data-tab="xray">🩻 1. Subtext X-Ray (潜台词 X 光机)</button>
          <button class="toy-tab-btn ${tab === 'pushback' ? 'active' : ''}" data-tab="pushback">⚔️ 2. Diplomatic Pushback (软刀子实战)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'xray') {
        const item = stage.xrayCases[xIdx];
        const revealed = scanVal >= 60;
        bodyHtml = `
          <div class="toy-prompt">
            <span>Drag the X-Ray slider right to expose the REAL subtext under polite UK/US corporate English!</span>
            <button class="btn-secondary" id="x-next" style="padding:6px 12px;font-size:12px;">Next Quote (${xIdx + 1}/${stage.xrayCases.length}) →</button>
          </div>

          <div class="xray-card">
            <div style="font-size:12px;font-weight:800;color:#93c5fd;margin-bottom:6px;">${item.speaker} · Surface Politeness (表面原话)</div>
            <div style="font-size:20px;font-weight:900;line-height:1.45;">${item.surface}</div>

            <div style="margin-top:16px;">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:#94a3b8;">
                <span>Surface (字面)</span>
                <span id="xray-pct">X-Ray Intensity: ${scanVal}%</span>
                <span>Brutal Truth (潜台词)</span>
              </div>
              <input type="range" min="0" max="100" value="${scanVal}" class="xray-slider" id="xray-range" />
            </div>

            <div class="xray-reveal" id="xray-reveal-box" style="opacity:${Math.max(0.12, scanVal / 100)};">
              <div style="font-size:12px;font-weight:800;color:#fde68a;margin-bottom:4px;">${revealed ? item.danger : '🔒 Keep sliding right to decode subtext…'}</div>
              <div style="font-size:17px;font-weight:800;color:#fff;">${revealed ? item.subtext : '████████████████████████'}</div>
              ${revealed ? `<div style="font-size:13px;color:#cbd5e1;margin-top:6px;">💡 ${item.tip}</div>` : ''}
            </div>
          </div>

          <div class="toy-controls">
            <button class="btn-ghost" id="x-speak">🔊 Listen Surface Quote</button>
            <button class="btn-primary" id="x-go-battle">Try Diplomatic Pushback (软刀子反击) →</button>
          </div>
        `;
      } else {
        const battle = stage.pushbackBattles[bIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>${battle.situation}</span>
            <button class="btn-secondary" id="b-next" style="padding:6px 12px;font-size:12px;">Next Battle (${bIdx + 1}/${stage.pushbackBattles.length}) →</button>
          </div>
          <div class="quiz-options" style="margin-top:0;">
            ${battle.options
              .map(
                (opt, i) => `<button class="quiz-option-btn" data-bopt="${i}" style="${
                  bPick === i ? (opt.ok ? 'border-color:var(--seed-green);background:var(--seed-green-bg);' : 'border-color:var(--tension-red);background:var(--tension-red-bg);') : ''
                }">
                  <div style="font-size:12px;color:var(--ink-muted);margin-bottom:3px;">${opt.label}</div>
                  <div>“${opt.text}”</div>
                </button>`
              )
              .join('')}
          </div>
          ${
            bPick !== null
              ? `<div class="toy-feedback show ${battle.options[bPick].ok ? 'success' : 'error'}">${battle.options[bPick].result}</div>`
              : ''
          }
          <div class="toy-controls">
            ${bPick !== null ? '<button class="btn-ghost" id="b-speak">🔊 Listen Reply</button>' : '<span></span>'}
            <button class="btn-primary" id="s3-go-out">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'xray') {
        const item = stage.xrayCases[xIdx];
        const slider = container.querySelector('#xray-range');
        if (slider) {
          slider.addEventListener('input', () => {
            const prevRev = scanVal >= 60;
            scanVal = Number(slider.value);
            const nowRev = scanVal >= 60;
            if (!prevRev && nowRev) Audio.play('scan');
            const pctEl = container.querySelector('#xray-pct');
            const boxEl = container.querySelector('#xray-reveal-box');
            if (pctEl) pctEl.textContent = `X-Ray Intensity: ${scanVal}%`;
            if (boxEl) {
              boxEl.style.opacity = String(Math.max(0.12, scanVal / 100));
              boxEl.innerHTML = `
                <div style="font-size:12px;font-weight:800;color:#fde68a;margin-bottom:4px;">${nowRev ? item.danger : '🔒 Keep sliding right to decode subtext…'}</div>
                <div style="font-size:17px;font-weight:800;color:#fff;">${nowRev ? item.subtext : '████████████████████████'}</div>
                ${nowRev ? `<div style="font-size:13px;color:#cbd5e1;margin-top:6px;">💡 ${item.tip}</div>` : ''}
              `;
            }
          });
        }
        container.querySelector('#x-next').addEventListener('click', () => {
          xIdx = (xIdx + 1) % stage.xrayCases.length;
          scanVal = 15;
          Audio.play('click');
          render();
        });
        container.querySelector('#x-speak').addEventListener('click', () => Audio.speak(item.surface));
        container.querySelector('#x-go-battle').addEventListener('click', () => { tab = 'pushback'; Audio.play('click'); render(); });
      } else {
        const battle = stage.pushbackBattles[bIdx];
        container.querySelectorAll('[data-bopt]').forEach((b) =>
          b.addEventListener('click', () => {
            bPick = Number(b.dataset.bopt);
            const opt = battle.options[bPick];
            Audio.play(opt.ok ? 'success' : 'alarm');
            if (opt.ok) Audio.speak(opt.text);
            render();
          })
        );
        container.querySelector('#b-next').addEventListener('click', () => {
          bIdx = (bIdx + 1) % stage.pushbackBattles.length;
          bPick = null;
          Audio.play('click');
          render();
        });
        const spk = container.querySelector('#b-speak');
        if (spk && bPick !== null) spk.addEventListener('click', () => Audio.speak(battle.options[bPick].text));
        container.querySelector('#s3-go-out').addEventListener('click', () => { Audio.play('click'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 4: 4-Gear Register Gearbox & Leak Detector
     ------------------------------------------------------------------------ */
  function renderRegisterGearboxToy(container, stage, onComplete) {
    let tab = 'gears'; // gears | leaks
    let scIdx = 0;
    let gearIdx = 0;
    let leakIdx = 0;
    let leakFixed = false;
    let leakErr = false;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'gears' ? 'active' : ''}" data-tab="gears">⚙️ 1. 4-Gear Register Shifter (四档换挡器)</button>
          <button class="toy-tab-btn ${tab === 'leaks' ? 'active' : ''}" data-tab="leaks">🚨 2. Register Leak Detector (语域穿帮排雷)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'gears') {
        const sc = stage.gearScenarios[scIdx];
        const cur = sc.gears[gearIdx];

        bodyHtml = `
          <div style="display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap;">
            ${stage.gearScenarios
              .map((s, i) => `<button class="seg-btn ${i === scIdx ? 'active' : ''}" style="flex:0 0 auto;font-size:12px;padding:6px 10px;" data-gsc="${i}">${s.name}</button>`)
              .join('')}
          </div>
          <div class="toy-prompt"><span>Shift gears 1 → 4 and watch vocabulary, contractions, and connectors transform together!</span></div>
          <div class="seg-group" style="margin-bottom:14px;">
            ${sc.gears.map((g, i) => `<button class="seg-btn ${i === gearIdx ? 'active' : ''}" data-gear="${i}">Gear ${i + 1}: ${g.badge}</button>`).join('')}
          </div>
          <div class="theater-stage">
            <div style="font-size:12px;font-weight:800;color:var(--accent-indigo);margin-bottom:8px;">${cur.gear}</div>
            <div class="live-sentence-display">${cur.text}</div>
            <div style="margin-top:10px;font-size:13.5px;color:var(--ink-secondary);">💡 ${cur.notes}</div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="g-speak">🔊 Listen Gear ${gearIdx + 1}</button>
            <button class="btn-primary" id="g-go-leaks">Play Leak Detector (语域穿帮排雷) →</button>
          </div>
        `;
      } else {
        const trap = stage.leakTraps[leakIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>${trap.context}</span>
            <span class="toy-hint">Trap ${leakIdx + 1} / ${stage.leakTraps.length}</span>
          </div>
          <div class="chip-bank" style="background:var(--bg-subtle);padding:18px;border-radius:14px;">
            ${trap.tokens
              .map((tok, i) => {
                const isFixedTarget = leakFixed && i === trap.leakIndex;
                return `<button class="word-chip ${isFixedTarget ? 'type-green' : ''}" data-ltok="${i}">
                  ${isFixedTarget ? `✅ ${trap.fix}` : tok}
                </button>`;
              })
              .join('')}
          </div>
          <div class="toy-feedback ${leakFixed ? 'show success' : leakErr ? 'show error' : ''}">
            ${
              leakFixed
                ? `🦎 <strong>Leak Sealed!</strong> ${trap.explain}`
                : leakErr
                ? '❌ That phrase fits formal register fine — look for the overly casual/slang chunk!'
                : ''
            }
          </div>
          <div class="toy-controls">
            ${
              leakFixed && leakIdx < stage.leakTraps.length - 1
                ? '<button class="btn-secondary" id="l-next">Next Leak Trap →</button>'
                : '<span class="toy-hint">Click the 1 casual phrase hiding in the formal sentence</span>'
            }
            <button class="btn-primary" id="s4-go-out">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'gears') {
        const cur = stage.gearScenarios[scIdx].gears[gearIdx];
        container.querySelectorAll('[data-gsc]').forEach((b) => b.addEventListener('click', () => { scIdx = Number(b.dataset.gsc); gearIdx = 0; Audio.play('click'); render(); }));
        container.querySelectorAll('[data-gear]').forEach((b) => b.addEventListener('click', () => { gearIdx = Number(b.dataset.gear); Audio.play('click'); Audio.speak(stage.gearScenarios[scIdx].gears[gearIdx].text); render(); }));
        container.querySelector('#g-speak').addEventListener('click', () => Audio.speak(cur.text));
        container.querySelector('#g-go-leaks').addEventListener('click', () => { tab = 'leaks'; Audio.play('click'); render(); });
      } else {
        const trap = stage.leakTraps[leakIdx];
        container.querySelectorAll('[data-ltok]').forEach((b) =>
          b.addEventListener('click', () => {
            if (leakFixed) return;
            const i = Number(b.dataset.ltok);
            if (i === trap.leakIndex) {
              leakFixed = true;
              leakErr = false;
              Audio.play('success');
              const fixedLine = trap.tokens.map((t, k) => (k === trap.leakIndex ? trap.fix : t)).join(' ');
              Audio.speak(fixedLine);
            } else {
              leakErr = true;
              Audio.play('alarm');
            }
            render();
          })
        );
        const nxt = container.querySelector('#l-next');
        if (nxt) nxt.addEventListener('click', () => { leakIdx += 1; leakFixed = false; leakErr = false; Audio.play('click'); render(); });
        container.querySelector('#s4-go-out').addEventListener('click', () => { Audio.play('click'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 5: 16-Idiom Metaphor Atlas & Dry Irony Radar
     ------------------------------------------------------------------------ */
  function renderMetaphorIronyToy(container, stage, onComplete) {
    let tab = 'atlas'; // atlas | rhythm | irony
    let uIdx = 0;
    let rIdx = 0;
    let rMode = 'twoBeat'; // twoBeat | threeBeat
    let iIdx = 0;
    let iPick = null;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'atlas' ? 'active' : ''}" data-tab="atlas">🌌 1. Metaphor Atlas (四大隐喻)</button>
          <button class="toy-tab-btn ${tab === 'rhythm' ? 'active' : ''}" data-tab="rhythm">🎶 2. Rule of Three (三拍金句)</button>
          <button class="toy-tab-btn ${tab === 'irony' ? 'active' : ''}" data-tab="irony">🎭 3. Dry Irony Radar (反讽雷达)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'atlas') {
        const uni = stage.metaphorUniverses[uIdx];
        bodyHtml = `
          <div class="toy-prompt"><span>Pick 1 Physical World to unlock 4 native C2 idioms sprouting from the exact same root!</span></div>
          <div class="seg-group" style="margin-bottom:14px;">
            ${stage.metaphorUniverses.map((u, i) => `<button class="seg-btn ${i === uIdx ? 'active' : ''}" data-uni="${i}">${u.name}</button>`).join('')}
          </div>
          <div class="toy-feedback show info" style="margin-top:0;margin-bottom:14px;">🌱 <strong>Metaphor Root:</strong> ${uni.root}</div>
          <div class="chunks-grid">
            ${uni.idioms
              .map(
                (id, i) => `<button class="chunk-btn" data-idiom="${i}">
                  <span class="chunk-en"><span style="color:var(--accent-indigo);">${id.phrase}</span><span>🔊</span></span>
                  <div style="font-size:12px;font-weight:700;color:var(--editorial-gold);">${id.zh}</div>
                  <span class="chunk-zh" style="color:var(--ink-primary);">“${id.ex}”</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Tap any idiom card to hear it spoken aloud</span>
            <button class="btn-primary" id="m-go-rhythm">Try Rule of Three Rhythm (三拍金句对比) →</button>
          </div>
        `;
      } else if (tab === 'rhythm') {
        const rp = stage.rhythmPairs[rIdx];
        const liveLine = rp[rMode];
        bodyHtml = `
          <div class="toy-prompt">
            <span>${rp.title}</span>
            <button class="btn-secondary" id="r-next" style="padding:6px 12px;font-size:12px;">Next Pair (${rIdx + 1}/${stage.rhythmPairs.length}) →</button>
          </div>
          <div class="seg-group" style="margin-bottom:14px;">
            <button class="seg-btn ${rMode === 'twoBeat' ? 'active' : ''}" data-rmode="twoBeat">🥁 Two-Beat Flat (两拍平淡)</button>
            <button class="seg-btn ${rMode === 'threeBeat' ? 'active' : ''}" data-rmode="threeBeat">✨ Rule of Three Punch (三拍金句)</button>
          </div>
          <div class="theater-stage">
            <div class="live-sentence-display">${liveLine}</div>
            <div style="margin-top:10px;font-size:13.5px;color:var(--ink-secondary);">💡 ${rp.note}</div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="r-speak">🔊 Listen Rhythm (听读节拍)</button>
            <button class="btn-primary" id="m-go-irony">Test Dry Irony Radar (英式冷幽默雷达) →</button>
          </div>
        `;
      } else {
        const item = stage.ironyRadar[iIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>${item.scene}</span>
            <button class="btn-secondary" id="i-next" style="padding:6px 12px;font-size:12px;">Next Signal (${iIdx + 1}/${stage.ironyRadar.length}) →</button>
          </div>
          <div class="theater-stage">
            <div class="live-sentence-display">${item.quote}</div>
          </div>
          <div class="quiz-options" style="margin-top:0;">
            ${item.options
              .map(
                (opt, i) => `<button class="quiz-option-btn" data-iopt="${i}" style="${
                  iPick === i ? (opt.ok ? 'border-color:var(--seed-green);background:var(--seed-green-bg);' : 'border-color:var(--tension-red);background:var(--tension-red-bg);') : ''
                }">${opt.text}</button>`
              )
              .join('')}
          </div>
          ${
            iPick !== null
              ? `<div class="toy-feedback show ${item.options[iPick].ok ? 'success' : 'error'}">${item.options[iPick].note}</div>`
              : ''
          }
          <div class="toy-controls">
            <button class="btn-ghost" id="i-speak">🔊 Listen Quote</button>
            <button class="btn-primary" id="s5-go-out">✍️ Go to Final Output Challenge (去完成终阶手打产出) ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'atlas') {
        const uni = stage.metaphorUniverses[uIdx];
        container.querySelectorAll('[data-uni]').forEach((b) => b.addEventListener('click', () => { uIdx = Number(b.dataset.uni); Audio.play('click'); render(); }));
        container.querySelectorAll('[data-idiom]').forEach((b) => b.addEventListener('click', () => { Audio.play('click'); Audio.speak(uni.idioms[Number(b.dataset.idiom)].ex); }));
        container.querySelector('#m-go-rhythm').addEventListener('click', () => { tab = 'rhythm'; Audio.play('click'); render(); });
      } else if (tab === 'rhythm') {
        const rp = stage.rhythmPairs[rIdx];
        container.querySelectorAll('[data-rmode]').forEach((b) =>
          b.addEventListener('click', () => {
            rMode = b.dataset.rmode;
            Audio.play(rMode === 'threeBeat' ? 'success' : 'click');
            Audio.speak(rp[rMode]);
            render();
          })
        );
        container.querySelector('#r-next').addEventListener('click', () => { rIdx = (rIdx + 1) % stage.rhythmPairs.length; rMode = 'twoBeat'; Audio.play('click'); render(); });
        container.querySelector('#r-speak').addEventListener('click', () => Audio.speak(rp[rMode]));
        container.querySelector('#m-go-irony').addEventListener('click', () => { tab = 'irony'; Audio.play('click'); render(); });
      } else {
        const item = stage.ironyRadar[iIdx];
        container.querySelectorAll('[data-iopt]').forEach((b) =>
          b.addEventListener('click', () => {
            iPick = Number(b.dataset.iopt);
            Audio.play(item.options[iPick].ok ? 'success' : 'alarm');
            render();
          })
        );
        container.querySelector('#i-next').addEventListener('click', () => { iIdx = (iIdx + 1) % stage.ironyRadar.length; iPick = null; Audio.play('click'); render(); });
        container.querySelector('#i-speak').addEventListener('click', () => Audio.speak(item.quote));
        container.querySelector('#s5-go-out').addEventListener('click', () => { Audio.play('click'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     UNIVERSAL MICRO-STORY (SINGLE-LINE CLICK) & 1-MIN TYPED OUTPUT LAB
     ------------------------------------------------------------------------ */
  function normalizeAnswer(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, ' ')
      .replace(/[.!?]+$/, '');
  }

  const OUTPUT_STORAGE_KEY = 'living_english_vol2_outputs_v1';

  function loadSavedOutputs(stageId) {
    try {
      const raw = localStorage.getItem(OUTPUT_STORAGE_KEY);
      const map = raw ? JSON.parse(raw) : {};
      return Array.isArray(map[stageId]) ? map[stageId] : null;
    } catch (_) {
      return null;
    }
  }

  function saveStageOutputs(stageId, states) {
    try {
      const raw = localStorage.getItem(OUTPUT_STORAGE_KEY);
      const map = raw ? JSON.parse(raw) : {};
      map[stageId] = states.map((s) => ({
        value: s.value,
        status: s.status === 'passed' ? 'passed' : 'idle'
      }));
      localStorage.setItem(OUTPUT_STORAGE_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function getFullSentence(task) {
    if (task.fullSentence) return task.fullSentence;
    const raw = (task.answers || []).reduce((a, b) => (b.length >= a.length ? b : a), '');
    if (!raw) return '';
    const capped = raw.charAt(0).toUpperCase() + raw.slice(1);
    return /[.!?]$/.test(capped) ? capped : `${capped}.`;
  }

  function renderOutputLab(container, stage, onComplete) {
    if (!stage.story || !stage.outputTasks) {
      container.style.display = 'none';
      return;
    }

    const saved = loadSavedOutputs(stage.id);
    const states = stage.outputTasks.map((_, idx) => {
      const prev = saved && saved[idx];
      return {
        value: prev && typeof prev.value === 'string' ? prev.value : '',
        status: prev && prev.status === 'passed' ? 'passed' : 'idle',
        showHint: false
      };
    });

    let blindStory = false;
    let revealedStoryLines = new Set();

    function render(focusIdx) {
      const passedCount = states.filter((s) => s.status === 'passed').length;
      const allPassed = passedCount === stage.outputTasks.length;

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill" style="background:var(--seed-green);">Closed Loop · Output</span>
            <span class="toy-name">✍️ Editorial Micro-Story & 1-Min Active Output (微短文与手打产出)</span>
          </div>
          <span class="toy-level-indicator">Typed Output ${passedCount} / ${stage.outputTasks.length}</span>
        </div>
        <div class="toy-body">
          <div class="story-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <strong style="font-size:15px;">${stage.story.title}</strong>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn-ghost ${blindStory ? 'active-slow' : ''}" id="out-toggle-blind" style="padding:6px 11px;font-size:12px;">${blindStory ? '👁️ Reveal Text (取消盲听)' : '🙈 Blind Listen (盲听遮罩)'}</button>
                <button class="btn-ghost" id="out-speak-story" style="padding:6px 12px;font-size:12px;">🔊 Listen Full Story (听完整短文)</button>
              </div>
            </div>
            <div class="story-lines">
              ${stage.story.lines
                .map((line, i) => {
                  const isBlurred = blindStory && !revealedStoryLines.has(i);
                  return `<button class="story-line-btn" data-story-line="${i}" title="${isBlurred ? 'Tap to listen & reveal this line' : 'Tap to speak this line (点击单句点读)'}">
                    <span class="${isBlurred ? 'blind-blur' : ''}">${line}</span><span class="story-line-icon">🔊</span>
                  </button>`;
                })
                .join('')}
            </div>
          </div>

          <div class="toy-prompt">
            <span>Type your own C1–C2 answers to unlock this stage (手打通过全部 3 题即可点亮本阶，支持填词或整句):</span>
          </div>

          <div class="output-list">
            ${stage.outputTasks
              .map((task, idx) => {
                const st = states[idx];
                const fullSent = getFullSentence(task);
                return `
                  <div class="output-item ${st.status}">
                    <div class="output-prompt">${task.prompt}</div>
                    <div class="output-input-row">
                      <input
                        type="text"
                        class="output-input"
                        data-out-input="${idx}"
                        value="${st.value.replace(/"/g, '&quot;')}"
                        placeholder="${task.placeholder}"
                        autocomplete="off"
                        spellcheck="false"
                        ${st.status === 'passed' ? 'disabled' : ''}
                      />
                      ${
                        st.status === 'passed'
                          ? `<button class="btn-ghost" data-out-speak="${idx}" style="padding:7px 12px;color:var(--seed-green);font-weight:800;">✅ 🔊 ${fullSent}</button>`
                          : `<button class="btn-accent" data-out-check="${idx}" style="padding:9px 14px;">Check</button>
                             <button class="btn-ghost" data-out-hint="${idx}" style="padding:9px 12px;">💡 Hint</button>`
                      }
                    </div>
                    ${
                      st.status === 'wrong'
                        ? (() => {
                            const repair =
                              window.COGNITIVE_LAYER && typeof window.COGNITIVE_LAYER.diagnoseOutput === 'function'
                                ? window.COGNITIVE_LAYER.diagnoseOutput(stage.id, idx, st.value)
                                : 'Return to the stage mechanism above or tap Hint.';
                            return `<div class="output-repair-box"><strong>❌ Not quite.</strong> ${repair}</div>`;
                          })()
                        : ''
                    }
                    ${st.showHint ? `<div style="margin-top:6px;font-size:13px;color:var(--accent-indigo);font-weight:600;">💡 ${task.hint}</div>` : ''}
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="toy-controls">
            <span class="toy-hint">${allPassed ? '🎉 All 3 active outputs verified!' : 'Press Enter or click Check on each prompt'}</span>
            <button class="btn-primary" id="out-complete-stage" ${allPassed ? '' : 'disabled style="opacity:0.45;cursor:not-allowed;"'}>
              ${allPassed ? '✨ Mark Stage Complete (点亮本阶并生长) →' : `🔒 Pass ${stage.outputTasks.length - passedCount} more to complete`}
            </button>
          </div>
        </div>
      `;

      const toggleBlind = container.querySelector('#out-toggle-blind');
      if (toggleBlind) {
        toggleBlind.addEventListener('click', () => {
          blindStory = !blindStory;
          revealedStoryLines = new Set();
          Audio.play('click');
          render();
        });
      }

      const speakStory = container.querySelector('#out-speak-story');
      if (speakStory) speakStory.addEventListener('click', () => Audio.speak(stage.story.lines.join(' ')));

      container.querySelectorAll('[data-story-line]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.storyLine);
          if (blindStory && !revealedStoryLines.has(i)) {
            revealedStoryLines.add(i);
            render();
          }
          const line = stage.story.lines[i];
          if (line) Audio.speak(line);
        });
      });

      container.querySelectorAll('[data-out-speak]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const task = stage.outputTasks[Number(btn.dataset.outSpeak)];
          if (task) Audio.speak(getFullSentence(task));
        });
      });

      function checkOne(idx) {
        const inputEl = container.querySelector(`[data-out-input="${idx}"]`);
        if (inputEl) states[idx].value = inputEl.value;
        const val = normalizeAnswer(states[idx].value);
        const task = stage.outputTasks[idx];
        const ok = task.answers.some((a) => normalizeAnswer(a) === val);
        let nextFocus = idx;
        if (ok) {
          states[idx].status = 'passed';
          saveStageOutputs(stage.id, states);
          Audio.play('success');
          Audio.speak(getFullSentence(task));
          nextFocus = states.findIndex((s) => s.status !== 'passed');
        } else {
          states[idx].status = 'wrong';
          Audio.play('alarm');
        }
        render(nextFocus);
      }

      container.querySelectorAll('[data-out-input]').forEach((inp) => {
        const idx = Number(inp.dataset.outInput);
        inp.addEventListener('input', () => {
          states[idx].value = inp.value;
          saveStageOutputs(stage.id, states);
        });
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkOne(idx); });
      });

      container.querySelectorAll('[data-out-check]').forEach((btn) =>
        btn.addEventListener('click', () => checkOne(Number(btn.dataset.outCheck)))
      );

      container.querySelectorAll('[data-out-hint]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.outHint);
          states[idx].showHint = !states[idx].showHint;
          Audio.play('click');
          render(idx);
        });
      });

      const finBtn = container.querySelector('#out-complete-stage');
      if (finBtn && allPassed) {
        finBtn.addEventListener('click', () => {
          Audio.play('fanfare');
          onComplete(stage.id);
        });
      }

      if (typeof focusIdx === 'number' && focusIdx >= 0) {
        const targetInput = container.querySelector(`[data-out-input="${focusIdx}"]`);
        if (targetInput && !targetInput.disabled) {
          targetInput.focus();
          targetInput.setSelectionRange(targetInput.value.length, targetInput.value.length);
        }
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     60-SECOND VIRAL SUBTEXT QUIZ + BILINGUAL WORD-SAFE CANVAS POSTER
     ------------------------------------------------------------------------ */
  function wrapTextBilingual(ctx, text, x, y, maxWidth, lineHeight) {
    const tokens = text.match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]|[^\s\u4e00-\u9fff]+|\s+/g) || [text];
    let line = '';
    let curY = y;
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const testLine = line + tok;
      if (ctx.measureText(testLine).width > maxWidth && line.trim().length > 0) {
        ctx.fillText(line.trimEnd(), x, curY);
        line = tok.trimStart();
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim().length > 0) ctx.fillText(line.trimEnd(), x, curY);
  }

  function drawPosterCanvas(canvas, archetype, score, total) {
    const ctx = canvas.getContext('2d');
    const W = 720;
    const H = 940;
    canvas.width = W;
    canvas.height = H;

    ctx.fillStyle = '#faf8f4';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#151922';
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    ctx.fillStyle = '#151922';
    ctx.fillRect(24, 24, W - 48, 92);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 25px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText('🧭 Living English Vol. II · C1–C2 Subtext Check', 52, 80);

    ctx.fillStyle = archetype.color;
    ctx.fillRect(56, 148, 260, 40);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 19px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(archetype.badge, 74, 175);

    ctx.font = '90px serif';
    ctx.fillText(archetype.emoji, 56, 294);

    ctx.fillStyle = '#151922';
    ctx.font = '900 34px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapTextBilingual(ctx, archetype.title, 56, 364, W - 112, 44);

    ctx.fillStyle = '#f2efe9';
    ctx.fillRect(56, 442, W - 112, 62);
    ctx.fillStyle = '#151922';
    ctx.font = 'bold 23px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(`Global Office Survival Score: ${score} / ${total}`, 80, 481);

    ctx.fillStyle = '#4e5460';
    ctx.font = 'bold 23px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapTextBilingual(ctx, archetype.roast, 56, 550, W - 112, 36);

    ctx.fillStyle = '#eef0ff';
    ctx.fillRect(56, 694, W - 112, 134);
    ctx.strokeStyle = '#3730a3';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 694, W - 112, 134);
    ctx.fillStyle = '#2e278c';
    ctx.font = 'bold 21px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapTextBilingual(ctx, archetype.patch, 78, 742, W - 156, 34);

    const liveUrl =
      window.location && (window.location.protocol === 'http:' || window.location.protocol === 'https:')
        ? `Play free: ${window.location.origin}${window.location.pathname}`
        : 'Living English Vol. II (C1–C2) — Framing, Subtext, Register & Rhetoric';
    ctx.fillStyle = '#7f8592';
    ctx.font = '600 16px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapTextBilingual(ctx, liveUrl, 56, 876, W - 112, 24);
  }

  function renderDiagnosticQuiz(container, quizData, onJumpToStage) {
    let phase = 'intro';
    let qIdx = 0;
    let score = 0;
    let tagCounts = { naive: 0, plastic: 0, chameleon: 0, diplomat: 0 };
    let lastRoast = null;
    let timerId = null;
    let timeLeft = quizData.timePerQuestion;

    function clearTimer() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }

    function startQuestionTimer() {
      clearTimer();
      timeLeft = quizData.timePerQuestion;
      timerId = setInterval(() => {
        timeLeft = Math.max(0, +(timeLeft - 0.1).toFixed(1));
        const fill = container.querySelector('#quiz-timer-fill');
        const txt = container.querySelector('#quiz-timer-txt');
        if (fill) fill.style.width = `${(timeLeft / quizData.timePerQuestion) * 100}%`;
        if (txt) txt.textContent = `${Math.ceil(timeLeft)}s`;
        if (timeLeft <= 0) {
          clearTimer();
          tagCounts.naive += 1;
          lastRoast = { correct: false, text: '⏰ Time\'s up! The VP already moved on to the next agenda item…' };
          Audio.play('alarm');
          render();
        }
      }, 100);
    }

    function pickArchetype() {
      if (score >= 6) return quizData.archetypes.diplomat;
      if (tagCounts.chameleon >= tagCounts.naive && tagCounts.chameleon >= tagCounts.plastic && tagCounts.chameleon > 0) return quizData.archetypes.chameleon;
      if (tagCounts.plastic >= tagCounts.naive && tagCounts.plastic > 0) return quizData.archetypes.plastic;
      return quizData.archetypes.naive;
    }

    function render() {
      if (phase === 'intro') {
        container.innerHTML = `
          <div class="quiz-card">
            <span class="stage-eyebrow" style="background:var(--tension-red-bg);color:var(--tension-red);">⚡ Viral C1–C2 Mini-Test · Shareable PNG Poster</span>
            <h2 class="stage-title">${quizData.title}</h2>
            <p class="stage-subtitle">${quizData.subtitle}</p>
            <div style="margin:20px 0;padding:16px;background:var(--bg-subtle);border-radius:12px;font-size:14px;">
              <strong>Rules:</strong> ${quizData.questions.length} global-office subtext &amp; register traps, <strong>${quizData.timePerQuestion} seconds</strong> each. Finish to unlock your PNG Diagnosis Poster!
            </div>
            <button class="btn-primary" id="quiz-start-btn">🕵️ Start 60s Survival Check (开始体检)</button>
          </div>
        `;
        container.querySelector('#quiz-start-btn').addEventListener('click', () => {
          phase = 'playing'; qIdx = 0; score = 0; tagCounts = { naive: 0, plastic: 0, chameleon: 0, diplomat: 0 }; lastRoast = null;
          Audio.play('click'); render(); startQuestionTimer();
        });
        return;
      }

      if (phase === 'playing') {
        const q = quizData.questions[qIdx];
        container.innerHTML = `
          <div class="quiz-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge-level">Q ${qIdx + 1} / ${quizData.questions.length}</span>
              <span style="font-family:var(--font-mono);font-weight:800;color:var(--tension-red);" id="quiz-timer-txt">${Math.ceil(timeLeft)}s</span>
            </div>
            <div class="quiz-timer-bar"><div class="quiz-timer-fill" id="quiz-timer-fill" style="width:${(timeLeft / quizData.timePerQuestion) * 100}%;"></div></div>
            <h3 style="font-size:20px;font-weight:900;line-height:1.4;">${q.q}</h3>
            <div class="quiz-options">
              ${q.options.map((opt, i) => `<button class="quiz-option-btn" data-opt="${i}" ${lastRoast ? 'disabled style="opacity:0.65;"' : ''}>${opt.text}</button>`).join('')}
            </div>
            ${
              lastRoast
                ? `<div class="toy-feedback show ${lastRoast.correct ? 'success' : 'error'}" style="margin-top:16px;"><strong>${lastRoast.text}</strong></div>
                  <div style="margin-top:16px;text-align:right;"><button class="btn-primary" id="quiz-next-btn">${qIdx < quizData.questions.length - 1 ? 'Next Trap →' : 'See My Survival Poster 🔥'}</button></div>`
                : ''
            }
          </div>
        `;

        if (!lastRoast) {
          container.querySelectorAll('[data-opt]').forEach((btn) => {
            btn.addEventListener('click', () => {
              clearTimer();
              const opt = q.options[Number(btn.dataset.opt)];
              score += opt.score;
              tagCounts[opt.tag] = (tagCounts[opt.tag] || 0) + 1;
              lastRoast = { correct: opt.score > 0, text: opt.roast };
              Audio.play(opt.score > 0 ? 'success' : 'alarm');
              render();
            });
          });
        } else {
          container.querySelector('#quiz-next-btn').addEventListener('click', () => {
            if (qIdx < quizData.questions.length - 1) { qIdx += 1; lastRoast = null; Audio.play('click'); render(); startQuestionTimer(); }
            else { phase = 'result'; Audio.play('fanfare'); render(); }
          });
        }
        return;
      }

      const arch = pickArchetype();
      container.innerHTML = `
        <div class="quiz-card">
          <div style="text-align:center;">
            <span class="stage-eyebrow" style="background:var(--editorial-gold-bg);color:var(--editorial-gold);">${arch.badge}</span>
            <h2 class="stage-title">${arch.emoji} ${arch.title}</h2>
            <p style="font-size:15px;color:var(--ink-secondary);max-width:56ch;margin:0 auto;">${arch.roast}</p>
          </div>
          <div class="poster-preview-wrap">
            <canvas id="diagnosis-poster" style="display:none;"></canvas>
            <img id="diagnosis-poster-img" class="poster-canvas" style="width:360px;" alt="Living English Vol. II Diagnosis Poster" />
            <div style="font-size:12px;color:var(--ink-muted);">📱 Mobile / WeChat: Long-press poster above to save (手机/微信可长按上方海报保存)</div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <button class="btn-primary" id="btn-download-poster">📥 Save Poster (保存PNG海报)</button>
              <button class="btn-accent" id="btn-go-patch">🚀 Open My Patch Stage (去玩补丁阶)</button>
              <button class="btn-secondary" id="btn-retry-quiz">🔄 Retry</button>
            </div>
          </div>
        </div>
      `;

      const canvas = container.querySelector('#diagnosis-poster');
      drawPosterCanvas(canvas, arch, score, quizData.questions.length);
      const posterDataUrl = canvas.toDataURL('image/png');
      const posterImg = container.querySelector('#diagnosis-poster-img');
      if (posterImg) posterImg.src = posterDataUrl;

      container.querySelector('#btn-download-poster').addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = 'Living-English-C1-C2-Diagnosis.png';
        link.href = posterDataUrl;
        link.click();
        Audio.play('success');
      });
      container.querySelector('#btn-go-patch').addEventListener('click', () => { Audio.play('click'); onJumpToStage(arch.recommendStage); });
      container.querySelector('#btn-retry-quiz').addEventListener('click', () => { phase = 'intro'; Audio.play('click'); render(); });
    }

    render();
    return () => clearTimer();
  }

  return {
    renderFramingHeatmapToy,
    renderAuthorityTunerToy,
    renderPrecisionSniperToy,
    renderSubtextXrayToy,
    renderRegisterGearboxToy,
    renderMetaphorIronyToy,
    renderOutputLab,
    renderDiagnosticQuiz
  };
})();
