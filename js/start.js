/* ============================================================
   骑士荣光 · 开始界面脚本
   视频背景 / 主菜单 / 载入 / 设置 / 开场 Logo 动画
   ============================================================ */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SAVE_KEY = 'knight-glory-save';
  const VIDEO_PREF_KEY = 'knight-glory-video';
  const MUSIC_PREF_KEY = 'knight-glory-music';
  const VOLUME_KEY = 'knight-glory-volume';

  const LEVELS = [
    { level: 1, label: '第一章 · 白狼少女依蕾娜' },
    { level: 2, label: '第二章 · 龙骑士炎铠' },
    { level: 3, label: '第三章 · 白狼少女再次来袭' },
    { level: 4, label: '第四章 · 妖精骑士艾露莎' },
    { level: 5, label: '第五章 · 帝国大法师黑暗魔导使摩根娜' },
  ];

  /* ---------------- DOM ---------------- */
  const body = document.body;
  const bgVideoWrap = document.getElementById('bg-video');
  const video = document.getElementById('start-video');
  const music = document.getElementById('start-music');
  const btnToggleMusic = document.getElementById('btn-toggle-music');
  const musicVolumeInput = document.getElementById('music-volume');
  const musicVolumeValue = document.getElementById('music-volume-value');
  const startBtn = document.getElementById('btn-start');
  const loadBtn = document.getElementById('btn-load');
  const settingsBtn = document.getElementById('btn-settings');
  const loadModal = document.getElementById('load-modal');
  const settingsModal = document.getElementById('settings-modal');
  const loadBody = document.getElementById('load-body');
  const btnLoadClose = document.getElementById('btn-load-close');
  const btnSettingsClose = document.getElementById('btn-settings-close');
  const btnToggleVideo = document.getElementById('btn-toggle-video');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnReplayIntro = document.getElementById('btn-replay-intro');
  const transition = document.getElementById('transition');
  const splash = document.getElementById('splash');

  const skipIntro = new URLSearchParams(window.location.search).has('skipIntro');

  let leaving = false;
  let splashActive = Boolean(splash) && !skipIntro;
  let splashTimer = 0;
  let splashHideTimer = 0;
  let activeModal = null;
  let lastFocus = null;
  let videoEnabled = true;
  let musicEnabled = true;
  let musicVolume = 60;

  /* ---------------- 小工具 ---------------- */
  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, value);
    } catch (e) { /* 忽略存储失败 */ }
  }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }
  function readSave() {
    const raw = storageGet(SAVE_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  /* ---------------- 音乐音量（与游戏内共用） ---------------- */
  function readMusicVolume() {
    const raw = storageGet(VOLUME_KEY);
    if (raw === null || raw === '') return 60;
    const v = parseInt(raw, 10);
    return Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : 60;
  }

  function applyMusicVolume(value, persist) {
    const v = Number(value);
    musicVolume = Number.isFinite(v) ? Math.max(0, Math.min(100, Math.round(v))) : 60;
    if (music) {
      try { music.volume = musicVolume / 100; } catch (e) { /* 忽略 */ }
    }
    if (musicVolumeInput) musicVolumeInput.value = String(musicVolume);
    if (musicVolumeValue) musicVolumeValue.textContent = musicVolume + '%';
    if (persist) storageSet(VOLUME_KEY, String(musicVolume));
  }
  musicVolume = readMusicVolume();
  applyMusicVolume(musicVolume, false);

  /* ---------------- 视频背景 ---------------- */
  function setVideoEnabled(enabled, persist) {
    videoEnabled = Boolean(enabled);
    if (bgVideoWrap) bgVideoWrap.classList.toggle('no-video', !videoEnabled);
    if (video) {
      // 开场背景动画始终播放，不因系统的“减少动态效果”设置而停住
      if (videoEnabled) {
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        video.pause();
      }
    }
    if (btnToggleVideo) {
      btnToggleVideo.textContent = videoEnabled ? '开' : '关';
      btnToggleVideo.setAttribute('aria-pressed', videoEnabled ? 'true' : 'false');
    }
    if (persist) storageSet(VIDEO_PREF_KEY, videoEnabled ? 'on' : 'off');
  }

  if (video) {
    video.addEventListener('error', () => {
      if (bgVideoWrap) bgVideoWrap.classList.add('no-video');
    });
  }
  videoEnabled = storageGet(VIDEO_PREF_KEY) !== 'off';
  setVideoEnabled(videoEnabled, false);

  /* ---------------- 开始界面配乐 ---------------- */
  function setMusicEnabled(enabled, persist) {
    musicEnabled = Boolean(enabled);
    if (music) {
      if (musicEnabled) {
        try { music.volume = musicVolume / 100; } catch (e) { /* 忽略 */ }
        const p = music.play();
        if (p && typeof p.catch === 'function') p.catch(() => { /* 被自动播放策略拦截时等首次交互再播 */ });
      } else {
        music.pause();
      }
    }
    if (btnToggleMusic) {
      btnToggleMusic.textContent = musicEnabled ? '开' : '关';
      btnToggleMusic.setAttribute('aria-pressed', musicEnabled ? 'true' : 'false');
    }
    if (persist) storageSet(MUSIC_PREF_KEY, musicEnabled ? 'on' : 'off');
  }

  if (music) {
    music.addEventListener('error', () => {
      if (btnToggleMusic) {
        btnToggleMusic.textContent = '无';
        btnToggleMusic.disabled = true;
      }
    });
  }
  musicEnabled = storageGet(MUSIC_PREF_KEY) !== 'off';
  setMusicEnabled(musicEnabled, false);

  /* ---------------- 弹窗 ---------------- */
  function anyModalOpen() { return Boolean(activeModal); }

  function openModal(modal) {
    if (!modal || leaving || splashActive) return;
    if (activeModal && activeModal !== modal) activeModal.hidden = true;
    if (!activeModal) {
      lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    activeModal = modal;
    modal.hidden = false;
    const first = modal.querySelector('button, [href], input, select, textarea');
    if (first && typeof first.focus === 'function') first.focus({ preventScroll: true });
  }

  function closeModal(restoreFocus = true) {
    if (!activeModal) return;
    activeModal.hidden = true;
    activeModal = null;
    if (restoreFocus && lastFocus && document.contains(lastFocus)) {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
  }

  function openLoadModal() {
    if (leaving || splashActive) return;
    const save = readSave();
    const clearedLevels = (save && save.clearedLevels && typeof save.clearedLevels === 'object')
      ? { ...save.clearedLevels }
      : {};
    // 兼容没有 clearedLevels 的旧存档（旧存档只有第一关）
    if (save && save.cleared && !clearedLevels[1]) clearedLevels[1] = save.clearedAt || true;
    const current = save ? Number(save.level) : 0;

    // 只展示已经通关或正在进行的关卡；尚未到达的关卡不在这里出现。
    const reachedLevels = LEVELS.filter((lv) => Boolean(clearedLevels[lv.level]) || current === lv.level);
    const html = reachedLevels.map((lv) => {
      const ts = clearedLevels[lv.level];
      let status = '进行中';
      if (ts) {
        let timeText = '';
        if (ts !== true) {
          try { timeText = new Date(ts).toLocaleString('zh-CN', { hour12: false }); } catch (e) { timeText = ''; }
        }
        status = '已通关' + (timeText ? ' · ' + timeText : '');
      }
      return `
        <button class="save-slot" data-level="${lv.level}" type="button">
          <span class="save-slot__stage">${escapeHtml(lv.label)}</span>
          <span class="save-slot__info">${escapeHtml(status)}</span>
        </button>`;
    }).join('');
    if (!html) {
      loadBody.innerHTML = '<div class="empty-save">还没有到达过任何章节。<br>请从第一章开始游戏。</div>';
    } else {
      loadBody.innerHTML = `${html}<p class="load-tip">点击关卡进入战斗。只显示已通关或正在进行的章节。</p>`;
    }
    loadBody.querySelectorAll('.save-slot').forEach((slot) => {
      slot.addEventListener('click', () => {
        const level = Number(slot.dataset.level) || 1;
        closeModal(false);
        startGame(level);
      });
    });
    openModal(loadModal);
  }

  function openSettingsModal() {
    if (leaving || splashActive) return;
    if (btnToggleVideo) btnToggleVideo.textContent = videoEnabled ? '开' : '关';
    if (btnToggleMusic) btnToggleMusic.textContent = musicEnabled ? '开' : '关';
    applyMusicVolume(musicVolume, false);
    if (btnFullscreen) btnFullscreen.textContent = document.fullscreenElement ? '退出全屏' : '全屏';
    openModal(settingsModal);
  }

  function closeModalByBackdrop(e) {
    if (e.target === e.currentTarget || (e.target && e.target.classList && e.target.classList.contains('modal__backdrop'))) {
      closeModal();
    }
  }

  /* ---------------- 开场 Logo 动画 ---------------- */
  function finishSplash() {
    if (!splashActive || !splash) return;
    splashActive = false;
    window.clearTimeout(splashTimer);
    splash.classList.add('is-done');
    splash.setAttribute('aria-hidden', 'true');
    window.clearTimeout(splashHideTimer);
    splashHideTimer = window.setTimeout(() => { splash.hidden = true; }, 680);
    // 开场动画结束后再确保背景视频处于播放状态
    retryVideoPlay();
  }

  function beginSplash() {
    if (!splashActive || !splash) return;
    splash.classList.add('is-running');
    window.clearTimeout(splashTimer);
    splashTimer = window.setTimeout(finishSplash, 3650);
  }

  function replaySplash() {
    if (!splash) return;
    closeModal(false);
    window.clearTimeout(splashTimer);
    window.clearTimeout(splashHideTimer);
    splash.hidden = false;
    splash.classList.remove('is-done', 'is-running');
    splash.setAttribute('aria-hidden', 'false');
    // 强制重排以重新触发 CSS 动画
    void splash.offsetWidth;
    splashActive = true;
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    beginSplash();
  }

  /* ---------------- 开始游戏 ---------------- */
  function startGame(level) {
    if (leaving || splashActive) return;
    const requested = Number(level);
    const targetLevel = LEVELS.some((lv) => lv.level === requested) ? requested : 1;
    if (video) video.pause();
    if (music) music.pause();
    leaving = true;
    closeModal(false);
    body.classList.add('is-leaving');
    transition.classList.add('is-active');
    transition.setAttribute('aria-hidden', 'false');
    const delay = reduceMotion ? 120 : 760;
    window.setTimeout(() => {
      window.location.href = targetLevel === 1 ? 'game.html' : 'game.html?level=' + targetLevel;
    }, delay);
  }

  /* ---------------- 事件绑定 ---------------- */
  startBtn.addEventListener('click', () => startGame(1));
  loadBtn.addEventListener('click', openLoadModal);
  settingsBtn.addEventListener('click', openSettingsModal);
  btnLoadClose.addEventListener('click', () => closeModal());
  btnSettingsClose.addEventListener('click', () => closeModal());

  [loadModal, settingsModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', closeModalByBackdrop);
  });

  btnToggleVideo.addEventListener('click', () => {
    setVideoEnabled(!videoEnabled, true);
  });

  btnToggleMusic.addEventListener('click', () => {
    setMusicEnabled(!musicEnabled, true);
  });

  if (musicVolumeInput) {
    musicVolumeInput.addEventListener('input', (e) => {
      applyMusicVolume(e.target.value, true);
    });
  }

  btnFullscreen.addEventListener('click', () => {
    try {
      if (document.fullscreenElement) {
        const p = document.exitFullscreen();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else if (document.documentElement.requestFullscreen) {
        const p = document.documentElement.requestFullscreen();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } catch (e) { /* 忽略 */ }
  });

  document.addEventListener('fullscreenchange', () => {
    if (btnFullscreen) btnFullscreen.textContent = document.fullscreenElement ? '退出全屏' : '全屏';
  });

  btnReplayIntro.addEventListener('click', replaySplash);

  document.addEventListener('keydown', (e) => {
    if (splashActive) {
      e.preventDefault();
      finishSplash();
      return;
    }

    if (anyModalOpen()) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
      return;
    }

    if (e.key === 'Enter') {
      const active = document.activeElement;
      if (active && active.tagName === 'BUTTON') return; // 交给按钮原生行为
      e.preventDefault();
      startGame(1);
    }
  });

  /* 视频自动播放被拦截时，交互后再尝试播放 */
  function retryVideoPlay() {
    if (videoEnabled && video && video.paused) {
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    if (musicEnabled && music && music.paused) {
      const p = music.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }
  document.addEventListener('pointerdown', retryVideoPlay);
  document.addEventListener('keydown', retryVideoPlay);

  /* ---------------- 初始化 ---------------- */
  if (splash && skipIntro) {
    // 从游戏内“返回标题”时不播放开场 Logo 动画
    splash.classList.remove('is-running');
    splash.classList.add('is-done');
    splash.hidden = true;
    try { window.history.replaceState(null, '', window.location.pathname); } catch (e) { /* 忽略 */ }
  } else if (splash) {
    splash.addEventListener('click', finishSplash);
    const imgs = Array.from(splash.querySelectorAll('img'));
    const waits = imgs.map((img) => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()));
    Promise.race([
      Promise.all(waits),
      new Promise((resolve) => window.setTimeout(resolve, 900)),
    ]).then(beginSplash);
  }

  /* 预加载进入游戏后要用的素材 */
  [
    'assets/hero.webp', 'assets/hero_back.webp', 'assets/ireina.webp',
    'assets/slash.webp', 'assets/wolf.webp',
    'assets/arena2.webp', 'assets/boss2.webp', 'assets/boss2-head.webp', 'assets/dragon.webp',
    'assets/flame-slash.webp', 'assets/fireball.webp', 'assets/ember-fire.webp',
    'assets/boss-slash.webp', 'assets/arena3.webp', 'assets/boss3.webp', 'assets/boss3-head.webp',
    'assets/ice-wall-sheet.webp', 'assets/ice-flame-sheet.webp', 'assets/ice-wolf-head.webp',
    'assets/glacier-spike-sheet.webp', 'assets/ice-lance-sheet.webp',
    'assets/arena4.webp', 'assets/boss4.webp', 'assets/boss4-head.webp',
    'assets/arena5.webp', 'assets/boss5.webp', 'assets/boss5-head.webp', 'assets/void-beam-loop.webp', 'assets/skeleton-run.webp',
    'assets/story-alice.webp', 'assets/story-ireina.webp', 'assets/story-ireina-magic.webp',
    'assets/story-yankai.webp', 'assets/story-elsa.webp', 'assets/story-elsa-magic.webp', 'assets/story-morgana.webp',
    '素材/scifi_fantasy_swords/scifi_swords0034.png',
    '素材/scifi_fantasy_swords/scifi_swords0037.png',
    '素材/光线/pixel-beam-vfx-pack-beam-pack/png/holy_beam_96x96.png',
    '素材/光线/pixel-beam-vfx-pack-beam-pack/png/holy_beam_loop_96x96.png',
    '素材/艾露莎/第二阶段像素.png',
    '素材/艾露莎/艾露莎第二阶段（如天使般闪耀的星辰妖精）.png',
  ].forEach((src) => {
    const img = new Image();
    img.src = src;
  });
})();
