/* ==========================================================================
   Living English · Vol. II (C1–C2) — Main Book Controller
   ========================================================================== */

(function () {
  const DATA = window.BOOK_DATA;
  const Toys = window.BookToys;
  const Audio = window.BookAudio;

  const STORAGE_KEY = 'living_english_vol2_progress_v1';
  let completedStages = new Set(loadProgress());
  let currentView = 'cover';
  let cleanupCurrentView = null;

  const navEl = document.getElementById('growth-tree-nav');
  const canvasEl = document.getElementById('stage-canvas');
  const progressEl = document.getElementById('overall-progress');
  const toastEl = document.getElementById('toast');

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedStages]));
    } catch (_) {}
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function updateSidebar() {
    progressEl.textContent = `${completedStages.size} / ${DATA.stages.length} Stages`;
    navEl.innerHTML = DATA.stages
      .map((st, idx) => {
        const isDone = completedStages.has(st.id);
        const isActive = currentView === st.id;
        return `
          <button class="tree-node ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-stage="${st.id}">
            <span class="node-dot">${isDone ? '✓' : idx}</span>
            <div class="node-meta">
              <div class="node-kicker">${st.kicker}</div>
              <div class="node-title">${st.shortTitle}</div>
            </div>
          </button>
        `;
      })
      .join('');

    navEl.querySelectorAll('[data-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Audio.play('click');
        navigate(btn.dataset.stage);
      });
    });
  }

  function scrollToOutputLab() {
    const out = document.getElementById('active-output-mount');
    if (out) {
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('✍️ Toys explored! Complete the 3 quick C1–C2 typing prompts below to unlock this stage.');
    }
  }

  function markStageComplete(stageId) {
    const wasNew = !completedStages.has(stageId);
    completedStages.add(stageId);
    saveProgress();
    updateSidebar();

    const idx = DATA.stages.findIndex((s) => s.id === stageId);
    if (idx >= 0 && idx < DATA.stages.length - 1) {
      const next = DATA.stages[idx + 1];
      showToast(wasNew ? `🧭 Stage Mastered! Growing into: ${next.shortTitle}` : `Next: ${next.shortTitle}`);
      setTimeout(() => navigate(next.id), 650);
    } else {
      showToast('🎓 Congrats! You mastered the entire C1 → C2 Living English Organic System!');
    }
  }

  function renderCover() {
    canvasEl.innerHTML = `
      <section class="hero-card">
        <span class="stage-eyebrow">🧭 Vol. II · C1 → C2 Organic Discourse &amp; Rhetoric Book</span>
        <h2 class="stage-title">Stop Sounding Like a Translator — Command Attention, Subtext &amp; Register</h2>
        <p class="stage-subtitle">${DATA.meta.seedSummary}</p>

        <div style="display:flex;gap:12px;margin-top:20px;flex-wrap:wrap;">
          <button class="btn-primary" id="cover-start-seed">🧭 Start Stage 0: Framing &amp; End-Focus</button>
          <button class="btn-accent" id="cover-start-quiz">⚡ Take 60s Global Office Subtext Test</button>
        </div>

        <div class="cover-grid">
          ${DATA.stages
            .map((st, idx) => {
              const done = completedStages.has(st.id);
              return `
                <button class="cover-stage-card" data-jump="${st.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:11px;font-weight:800;color:var(--accent-indigo);">${st.kicker}</span>
                    <span style="font-size:12px;">${done ? '✅' : `0${idx}`}</span>
                  </div>
                  <div style="font-size:15px;font-weight:800;">${st.shortTitle}</div>
                  <div style="font-size:12px;color:var(--ink-secondary);">${st.toyName}</div>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>
    `;

    canvasEl.querySelector('#cover-start-seed').addEventListener('click', () => { Audio.play('click'); navigate('seed'); });
    canvasEl.querySelector('#cover-start-quiz').addEventListener('click', () => { Audio.play('click'); navigate('quiz'); });
    canvasEl.querySelectorAll('[data-jump]').forEach((btn) =>
      btn.addEventListener('click', () => { Audio.play('click'); navigate(btn.dataset.jump); })
    );
  }

  function renderStage(stageId) {
    const idx = DATA.stages.findIndex((s) => s.id === stageId);
    const stage = DATA.stages[idx];
    const prevStage = idx > 0 ? DATA.stages[idx - 1] : null;
    const nextStage = idx < DATA.stages.length - 1 ? DATA.stages[idx + 1] : null;

    canvasEl.innerHTML = `
      <section class="hero-card">
        <span class="stage-eyebrow">${stage.kicker} · ${stage.levelTag}</span>
        <h2 class="stage-title">${stage.title}</h2>
        <p class="stage-subtitle">${stage.subtitle}</p>
        <div class="tension-box">
          <div class="tension-label">⚡ ${stage.tensionLabel}</div>
          <div class="tension-text">${stage.tensionText}</div>
        </div>
      </section>

      <section class="toy-card" id="active-toy-mount"></section>
      <section class="toy-card" id="active-output-mount"></section>

      ${
        stage.chunks && stage.chunks.length
          ? `<section class="chunks-card">
              <div class="card-kicker" style="color:var(--accent-indigo);">🔊 Tap to Speak · Executive Key Chunks (本阶高频高阶词块)</div>
              <div class="chunks-grid">
                ${stage.chunks
                  .map(
                    (c, i) => `<button class="chunk-btn" data-chunk="${i}">
                      <span class="chunk-en"><span>${c.en}</span><span>🔊</span></span>
                      <span class="chunk-zh">${c.zh}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }

      <section class="two-col-cards">
        <div class="insight-card">
          <div class="card-kicker">💡 2-Minute Takeaway (一句话悟透)</div>
          <h3>${stage.insightTitle}</h3>
          <p>${stage.insightBody}</p>
          <div class="module-pills">
            ${stage.modules.map((m) => `<span class="module-pill">${m}</span>`).join('')}
          </div>
        </div>
        <div class="boundary-card">
          <div class="card-kicker">🧭 ${stage.boundaryTitle}</div>
          <h3>Current Loop Complete (当前闭环已完整)</h3>
          <p>${stage.boundaryBody}</p>
        </div>
      </section>

      <nav class="stage-footer-nav">
        ${
          prevStage
            ? `<button class="btn-secondary" id="nav-prev">← Prev: ${prevStage.shortTitle}</button>`
            : `<button class="btn-secondary" id="nav-home">← Cover Map (返回封面)</button>`
        }
        ${
          nextStage
            ? `<button class="btn-primary" id="nav-next">Grow Next: ${nextStage.shortTitle} →</button>`
            : `<button class="btn-accent" id="nav-quiz-end">⚡ Take 60s Subtext Check →</button>`
        }
      </nav>
    `;

    const toyMount = canvasEl.querySelector('#active-toy-mount');
    switch (stage.toyType) {
      case 'framing_heatmap':
        Toys.renderFramingHeatmapToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'authority_tuner':
        Toys.renderAuthorityTunerToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'precision_sniper':
        Toys.renderPrecisionSniperToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'subtext_xray':
        Toys.renderSubtextXrayToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'register_gearbox':
        Toys.renderRegisterGearboxToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'metaphor_irony':
        Toys.renderMetaphorIronyToy(toyMount, stage, scrollToOutputLab);
        break;
    }

    const outputMount = canvasEl.querySelector('#active-output-mount');
    if (outputMount && Toys.renderOutputLab) {
      Toys.renderOutputLab(outputMount, stage, markStageComplete);
    }

    canvasEl.querySelectorAll('[data-chunk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chunk = stage.chunks[Number(btn.dataset.chunk)];
        if (chunk) { Audio.play('click'); Audio.speak(chunk.en); }
      });
    });

    const prevBtn = canvasEl.querySelector('#nav-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => navigate(prevStage.id));
    const homeBtn = canvasEl.querySelector('#nav-home');
    if (homeBtn) homeBtn.addEventListener('click', () => navigate('cover'));
    const nextBtn = canvasEl.querySelector('#nav-next');
    if (nextBtn) nextBtn.addEventListener('click', () => navigate(nextStage.id));
    const quizEndBtn = canvasEl.querySelector('#nav-quiz-end');
    if (quizEndBtn) quizEndBtn.addEventListener('click', () => navigate('quiz'));
  }

  function navigate(target) {
    if (typeof cleanupCurrentView === 'function') {
      cleanupCurrentView();
      cleanupCurrentView = null;
    }
    currentView = target;
    updateSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (target === 'cover') renderCover();
    else if (target === 'quiz') {
      cleanupCurrentView = Toys.renderDiagnosticQuiz(canvasEl, DATA.quiz, (stageId) => navigate(stageId));
    } else renderStage(target);
  }

  document.getElementById('brand-home').addEventListener('click', () => { Audio.play('click'); navigate('cover'); });
  document.getElementById('btn-open-quiz').addEventListener('click', () => { Audio.play('click'); navigate('quiz'); });
  document.getElementById('sidebar-quiz-btn').addEventListener('click', () => { Audio.play('click'); navigate('quiz'); });
  document.getElementById('btn-sound-toggle').addEventListener('click', () => {
    const enabled = Audio.toggle();
    document.getElementById('sound-icon').textContent = enabled ? '🔊' : '🔇';
    const label = document.querySelector('#btn-sound-toggle .hide-sm');
    if (label) label.textContent = enabled ? 'Sound On (音效开)' : 'Muted (已静音)';
    showToast(enabled ? 'Sound & Speech On (音效与朗读已开启)' : 'Muted (已静音)');
  });

  updateSidebar();
  navigate('cover');
})();
