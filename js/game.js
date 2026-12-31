/* ============================================================
   骑士荣光 · 第一关 白狼少女依蕾娜 / 第二关 龙骑士炎铠
   多关卡：雪地雪花弹幕 + 白狼冲击 / 火龙扫射
   ============================================================ */
(() => {
  'use strict';

  const ARENA_W = 1280;
  const ARENA_H = 720;
  const PLAY = { left: 46, right: 1234, top: 300, bottom: 672 };

  const PLAYER_MAX_HP = 100;
  const PLAYER_LIVES = 3;
  const PLAYER_SPEED = 340;
  const PLAYER_HIT_R = 5;
  const BOSS_HIT_R = 38;
  const BOSS_MUZZLE_OFFSET = 26;
  const SHOT_COOLDOWN = 0.12;
  const SHOT_SPEED = 820;
  const SHOT_DAMAGE = 12;
  const SHOT_RADIUS = 24;
  const SLASH_W = 84;
  const SLASH_H = SLASH_W * 199 / 310;

  const BOSS_MOVE_SPEED = 90;

  const WOLF_LANE_WIDTH = ARENA_W / 8; // 冲击范围约为屏幕宽度的 1/8
  const WOLF_WARN = 1.15;
  const WOLF_SPEED = 1050;
  const WOLF_DAMAGE = 25;
  const WOLF_H = 187;
  const WOLF_W = 150;

  // 第二关：火龙横向扫射
  const DRAGON_LANE_H = 150;
  const DRAGON_WARN = 1.1;
  const DRAGON_SPEED = 720;
  const DRAGON_DAMAGE = 30;
  const DRAGON_DRAW_W = 150;
  const DRAGON_DRAW_H = DRAGON_DRAW_W * 64 / (1360 / 12);
  const DRAGON_BREATH_LEN = 300;
  const DRAGON_ROW = 5; // 火龙序列图中飞行帧所在行（从 0 开始）

  // 第二关：随机火焰斩击（来源：Flame Slash FX GIF，9 帧）
  const FLAME_SIZE = 108; // 约等于小人高度
  const FLAME_WARN = 0.9;
  const FLAME_HIT_R = 46;
  const FLAME_DAMAGE = 25;
  const FLAME_FRAMES = 9;
  const FLAME_DURATIONS = [0.05, 0.05, 0.09, 0.09, 0.05, 0.05, 0.05, 0.05, 0.05];
  const FLAME_TOTAL = FLAME_DURATIONS.reduce((a, b) => a + b, 0);

  // 第二关：火龙扫射后留下的余烬 + 最后 2 秒天降火球
  const EMBER_LIFE = 6.0;
  const EMBER_TICK = 0.42;
  const EMBER_DAMAGE = 2;
  const EMBER_FIRE_FRAMES = 5;
  const EMBER_FIRE_FRAME_TIME = 0.1;
  const FIREBALL_WINDOW = 2.0;
  const FIREBALL_SPAWN_MIN = 0.22;
  const FIREBALL_SPAWN_MAX = 0.34;
  const FIREBALL_FALL = 0.62;
  const FIREBALL_SIZE = 70;
  const FIREBALL_RADIUS = 46;
  const FIREBALL_DAMAGE = 20;
  const FIREBALL_FRAMES = 5;
  const FIREBALL_FRAME_TIME = 0.09;
  const FIREBALL_START_OFFSET = 520;

  // 第二关：炎铠的斩击弹幕——飞行一段距离后分解成多个小斩击散射
  const SLASH_SHOT_SPEED = 360;
  const SLASH_SHOT_SPLIT_DIST = 230;
  const SLASH_SHOT_WARN = 0.75;
  const SLASH_SHOT_COOLDOWN_MIN = 2.6;
  const SLASH_SHOT_COOLDOWN_MAX = 3.6;
  const SLASH_SHOT_DAMAGE = 20;
  const SLASH_SHOT_RADIUS = 26;
  const SLASH_SHOT_H = 78;
  const SLASH_SHARD_SPEED = 310;
  const SLASH_SHARD_DAMAGE = 12;
  const SLASH_SHARD_RADIUS = 13;
  const SLASH_SHARD_H = 34;
  const SLASH_SHARD_LIFE = 2.4;
  const SLASH_SHARD_SPREAD = 86 * Math.PI / 180;

  // 第三关：依蕾娜二番战——三排拼接冰墙与左右冰狼头冲击
  const ICE_WALL_COLS = 12;
  const ICE_WALL_ROWS = 3;
  const ICE_WALL_TILE_W = 104;
  const ICE_WALL_TILE_H = 60;
  const ICE_WALL_LEFT = 16;
  const ICE_WALL_TOP = 330;
  const ICE_WALL_ROW_STEP = 66;
  const ICE_WALL_HP = 5;
  const ICE_WALL_SPAWN_TIME = 0.4;
  const ICE_WALL_BREAK_TIME = 0.24;
  const ICE_WALL_PLAYER_Y = ICE_WALL_TOP + (ICE_WALL_ROWS - 1) * ICE_WALL_ROW_STEP + ICE_WALL_TILE_H + 40;
  const ICE_WALL_WARN = 1.0;
  const ICE_WOLF_HEAD_W = 108;
  const ICE_WOLF_HEAD_H = 83;
  const ICE_WOLF_HEAD_SPEED = 620;
  const ICE_WOLF_HEAD_DAMAGE = 28;
  const ICE_WOLF_HEAD_HIT_W = 44;
  const ICE_WOLF_HEAD_HIT_H = 32;
  const ICE_WOLF_HEAD_WARN = 0.95;
  const ICE_WOLF_HEAD_LANE_MIN = 350;
  const ICE_WOLF_HEAD_LANE_MAX = 640;
  const ICE_TRAIL_HALF_H = 34;
  const ICE_TRAIL_LIFE = 6.5;
  const ICE_FREEZE_TIME = 1.6;
  const ICE_FREEZE_GRACE = 1.0;

  // 第三关：随机冰锥 → 冰箭 → Boss 吸收后的环状冰箭散射
  const GLACIER_WARN = 1.1;
  const GLACIER_SPIKE_COUNT = 6;
  const GLACIER_SPIKE_RADIUS = 30;
  const GLACIER_SPIKE_GROW = 0.32;
  const GLACIER_SPIKE_STAY = 1.8;
  const GLACIER_SPIKE_FADE = 0.28;
  const GLACIER_SPIKE_DAMAGE = 20;
  const GLACIER_FREEZE_TIME = 1.4;
  const GLACIER_ARROW_SPEED = 560;
  const GLACIER_ARROW_RADIUS = 20;
  const GLACIER_ARROW_DAMAGE = 18;
  const GLACIER_RING_WARN = 0.55;
  const GLACIER_RING_COUNT = 20;
  const GLACIER_RING_SPEED = 320;
  const GLACIER_RING_RADIUS = 18;
  const GLACIER_RING_DAMAGE = 18;

  // 基础环形弹幕：一轮预警后连续发射三次
  const RING_BURST_COUNT = 3;
  const RING_BURST_INTERVAL = 0.2;
  const RING_BURST_ROTATE = 0.12;

  // 第四关：三把落剑、独立血条、剑阵减伤护盾
  const SWORD_COUNT = 3;
  const SWORD_WARN = 1.05;
  const SWORD_FALL_TIME = 0.42;
  const SWORD_FALL_START_OFFSET = 760;
  const SWORD_DRAW_H = 210;
  const SWORD_DRAW_W = SWORD_DRAW_H * 300 / 1100;
  const SWORD_HP = 60;
  const SWORD_LAND_RADIUS = 52;
  const SWORD_LAND_DAMAGE = 25;
  const SWORD_SHIELD_FACTOR = 0.5;
  const SWORD_FIRE_DELAY_MIN = 0.9;
  const SWORD_FIRE_DELAY_MAX = 1.8;
  const SWORD_FIRE_INTERVAL_MIN = 2.6;
  const SWORD_FIRE_INTERVAL_MAX = 3.6;
  const SWORD_BULLET_SPEED = 250;
  const SWORD_BULLET_DAMAGE = 20;
  const SWORD_Y_MIN = 500;
  const SWORD_Y_MAX = 620;
  const SWORD_COOLDOWN = 8.0;
  const SWORD_BEAM_WARN = 0.85;
  const SWORD_BEAM_TIME = 0.55;
  const SWORD_BEAM_RADIUS = 44;
  const SWORD_BEAM_DAMAGE = 22;
  const SWORD_BEAM_INTERVAL_MIN = 0.55;
  const SWORD_BEAM_INTERVAL_MAX = 0.9;
  const SWORD_BEAM_BURST_COUNT = 10;
  const SWORD_BEAM_BURST_TIME = 1.35;
  const SWORD_BEAM_BURST_DISTANCE = 230;
  const SWORD_BEAM_BURST_RADIUS = 4.5;
  const SWORD_BEAM_BURST_DAMAGE = 12;
  const SWORD_HEAL = 15;
  const FAIRY_PHASE2_SHIFT_TIME = 1.8;

  // 第二阶段：四道随机落下并缓慢游走的光线
  const P2_BEAM_COUNT = 4;
  const P2_BEAM_WARN = 1.05;
  const P2_BEAM_FALL_TIME = 0.62;
  const P2_BEAM_MOVE_TIME = 7.0;
  const P2_BEAM_SPEED_MIN = 150;
  const P2_BEAM_SPEED_MAX = 210;
  const P2_BEAM_DIR_MIN = 0.9;
  const P2_BEAM_DIR_MAX = 1.6;
  const P2_BEAM_LEN = 230;
  const P2_BEAM_WID = 100;
  const P2_BEAM_HIT_RADIUS = 16;
  const P2_BEAM_LAND_RADIUS = 46;
  const P2_BEAM_LAND_DAMAGE = 20;
  const P2_BEAM_CONTACT_DAMAGE = 14;
  const P2_BEAM_FIRE_DELAY_MIN = 0.5;
  const P2_BEAM_FIRE_DELAY_MAX = 1.1;
  const P2_BEAM_FIRE_INTERVAL_MIN = 1.6;
  const P2_BEAM_FIRE_INTERVAL_MAX = 2.5;
  const P2_BEAM_RING_COUNT = 10;
  const P2_BEAM_SHOT_EMERGE_TIME = 0.55;
  const P2_BEAM_SHOT_SPEED = 78;
  const P2_BEAM_SHOT_LIFE = 5.2;
  const P2_BEAM_SHOT_RADIUS = 4.5;
  const P2_BEAM_SHOT_DAMAGE = 10;
  const P2_BEAM_X_MIN = 90;
  const P2_BEAM_X_MAX = 1190;
  const P2_BEAM_Y_MIN = 270;
  const P2_BEAM_Y_MAX = 640;
  const P2_BEAM_SPOT_Y_MIN = 360;
  const P2_BEAM_SPOT_Y_MAX = 610;
  const TRANSPARENT_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  // 第五关：摩根娜（最终生存战）
  const MORGANA_TELEPORT_MIN = 2.6;
  const MORGANA_TELEPORT_MAX = 4.4;
  const MORGANA_TELEPORT_X_MIN = 160;
  const MORGANA_TELEPORT_X_MAX = 1120;
  const MORGANA_TELEPORT_Y_MIN = 150;
  const MORGANA_TELEPORT_Y_MAX = 520;
  const MORGANA_GUN_INTERVAL = 0.14;
  const MORGANA_GUN_SPEED = 340;
  const MORGANA_GUN_DAMAGE = 10;
  const MORGANA_GUN_RADIUS = 6.5;
  const MORGANA_GRID_FIRST_DELAY = 8.0;
  const MORGANA_GRID_COOLDOWN = 9.0;
  const MORGANA_GRID_WARN = 1.35;
  const MORGANA_GRID_TIME = 6.0;
  const MORGANA_GRID_HALF = 26;
  const MORGANA_GRID_DAMAGE = 20;
  const MORGANA_GRID_DRAW_H = 112;
  const MORGANA_GRID_H_COUNT = 3;
  const MORGANA_GRID_V_COUNT = 3;
  const MORGANA_REFLECT_SPEED = 310;
  const MORGANA_REFLECT_DAMAGE = 14;
  const MORGANA_REFLECT_RADIUS = 8;
  const MORGANA_REFLECT_LIFE = 5.5;
  const MORGANA_SKELETON_COUNT = 6;
  const MORGANA_SKELETON_WARN = 1.05;
  const MORGANA_SKELETON_SPEED_MIN = 460;
  const MORGANA_SKELETON_SPEED_MAX = 540;
  const MORGANA_SKELETON_DAMAGE = 22;
  const MORGANA_SKELETON_DRAW = 88;
  const MORGANA_SKELETON_CELL = 128;
  const MORGANA_SKELETON_FRAMES = 23;
  const MORGANA_SKELETON_FRAME_TIME = 0.045;
  const MORGANA_SKELETON_HIT_W = 54;
  const MORGANA_SKELETON_HIT_H = 56;
  const MORGANA_SKELETON_LANE_MIN = 350;
  const MORGANA_SKELETON_LANE_MAX = 630;
  const MORGANA_SKELETON_FIRST_DELAY = 11.0;
  const MORGANA_SKELETON_INTERVAL = 13.0;
  const MORGANA_CLONE_COUNT = 2;
  const MORGANA_CLONE_WARN = 0.95;
  const MORGANA_CLONE_LIFE = 7.0;
  const MORGANA_CLONE_FIRE_INTERVAL = 0.24;
  const MORGANA_CLONE_DAMAGE = 8;
  const MORGANA_CLONE_FIRST_DELAY = 15.0;
  const MORGANA_CLONE_COOLDOWN = 16.0;

  const MUSIC_VOLUME_KEY = 'knight-glory-volume';

  const STAGES = {
    1: {
      id: 1,
      chapter: '第一章',
      name: '白狼少女依蕾娜',
      hudName: '依蕾娜',
      sub: '雪地关卡 · 首领战',
      arena: 'arena.webp',
      bossSprite: 'ireina.webp',
      bossIcon: 'boss-head.webp',
      bossHp: 1800,
      bossH: 100,
      bossW: 664 / 693,
      attack: 'ice',
      overlay: 0.46,
    },
    2: {
      id: 2,
      chapter: '第二章',
      name: '龙骑士炎铠',
      hudName: '炎铠',
      sub: '龙骑士 · 首领战',
      arena: 'arena2.webp',
      bossSprite: 'boss2.webp',
      bossIcon: 'boss2-head.webp',
      bossHp: 2200,
      bossH: 112,
      bossW: 85 / 112,
      attack: 'dragon',
      overlay: 0.28,
    },
    3: {
      id: 3,
      chapter: '第三章',
      name: '白狼少女再次来袭',
      hudName: '依蕾娜',
      sub: '白狼二番战 · 首领战',
      arena: 'arena3.webp',
      bossSprite: 'boss3.webp',
      bossIcon: 'boss3-head.webp',
      bossHp: 2600,
      bossH: 112,
      bossW: 114 / 112,
      attack: 'ice',
      overlay: 0.38,
    },
    4: {
      id: 4,
      chapter: '第四章',
      name: '妖精骑士艾露莎',
      hudName: '艾露莎',
      sub: '妖精骑士 · 首领战',
      arena: 'arena4.webp',
      bossSprite: 'boss4.webp',
      bossIcon: 'boss4-head.webp',
      bossHp: 3000,
      bossH: 112,
      bossW: 95 / 112,
      attack: 'fairy',
      overlay: 0.30,
      phase2Name: '如天使般闪耀的星辰妖精',
      phase2Hp: 3000,
      phase2H: 154,
      phase2Sprite: '素材/艾露莎/第二阶段像素.png',
      phase2Portrait: '素材/艾露莎/艾露莎第二阶段（如天使般闪耀的星辰妖精）.png',
    },
    5: {
      id: 5,
      chapter: '第五章',
      name: '帝国大法师黑暗魔导使摩根娜',
      hudName: '摩根娜',
      sub: '最终首领战 · 生存 2 分钟',
      arena: 'arena5.webp',
      bossSprite: 'boss5.webp',
      bossIcon: 'boss5-head.webp',
      bossHp: 3000,
      bossH: 128,
      bossW: 1372 / 1420,
      attack: 'morgana',
      overlay: 0.36,
      surviveTime: 120,
    },
  };
  const urlParams = new URLSearchParams(window.location.search);
  const requestedLevel = parseInt(urlParams.get('level') || '1', 10);
  const currentLevel = STAGES[requestedLevel] ? requestedLevel : 1;
  const currentStage = STAGES[currentLevel];
  const isDragonStage = currentStage.attack === 'dragon';
  const isRematch = currentLevel === 3;
  const isFairyStage = currentLevel === 4;
  const isMorganaStage = currentLevel === 5;

  const SPRITE = {
    heroW: 710 / 998,
    heroBackW: 795 / 998,
  };

  const GAME_CODES = new Set([
    'KeyW', 'KeyA', 'KeyS', 'KeyD',
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
    'KeyJ', 'Space',
  ]);

  /* ---------------- DOM ---------------- */
  const frameEl = document.getElementById('game-frame');
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });

  const introEl = document.getElementById('battle-intro');
  const pauseEl = document.getElementById('pause-layer');
  const resultEl = document.getElementById('result-layer');
  const resultTitleEl = document.getElementById('result-title');
  const resultDescEl = document.getElementById('result-desc');

  const bossIconEl = document.getElementById('boss-icon');
  const bossNameEl = document.getElementById('boss-name');
  const bossTimerEl = document.getElementById('boss-timer');
  const introChapterEl = document.getElementById('intro-chapter');
  const introNameEl = document.getElementById('intro-name');
  const introSubEl = document.getElementById('intro-sub');
  const btnNextLevel = document.getElementById('btn-next-level');

  const livesEl = document.getElementById('lives');
  const playerHpFillEl = document.getElementById('player-hp-fill');
  const playerHpNumEl = document.getElementById('player-hp-num');
  const bossHpFillEl = document.getElementById('boss-hp-fill');

  const btnResume = document.getElementById('btn-resume');
  const btnPauseTitle = document.getElementById('btn-pause-title');
  const btnRetry = document.getElementById('btn-retry');
  const btnResultTitle = document.getElementById('btn-result-title');

  const gameMusic = document.getElementById('game-music');
  const touchDpad = document.getElementById('touch-dpad');
  const btnTouchAttack = document.getElementById('btn-touch-attack');
  const btnTouchPause = document.getElementById('btn-touch-pause');
  const rotateHint = document.getElementById('rotate-hint');
  const btnContinuePortrait = document.getElementById('btn-continue-portrait');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- 图片资源 ---------------- */
  const images = { hero: null, heroBack: null, boss: null, bossPhase2: null, bossPhase2Portrait: null, slash: null, wolf: null, arena: null, dragon: null, flame: null, fireball: null, ember: null, bossSlash: null, iceWallSheet: null, iceFlameSheet: null, iceWolfHead: null, glacierSpikeSheet: null, iceLanceSheet: null, sword: null, swordPhase2: null, holyBeam: null, holyBeamLoop: null, voidBeamLoop: null, skeletonRun: null };
  const imageSources = {
    hero: 'assets/hero.webp',
    heroBack: 'assets/hero_back.webp',
    boss: 'assets/' + currentStage.bossSprite,
    slash: 'assets/slash.webp',
    wolf: 'assets/wolf.webp',
    arena: 'assets/' + currentStage.arena,
    dragon: 'assets/dragon.webp',
    flame: 'assets/flame-slash.webp',
    fireball: 'assets/fireball.webp',
    ember: 'assets/ember-fire.webp',
    bossSlash: 'assets/boss-slash.webp',
    iceWallSheet: 'assets/ice-wall-sheet.webp',
    iceFlameSheet: 'assets/ice-flame-sheet.webp',
    iceWolfHead: 'assets/ice-wolf-head.webp',
    glacierSpikeSheet: 'assets/glacier-spike-sheet.webp',
    iceLanceSheet: 'assets/ice-lance-sheet.webp',
    sword: '素材/scifi_fantasy_swords/scifi_swords0034.png',
    swordPhase2: '素材/scifi_fantasy_swords/scifi_swords0037.png',
    holyBeam: '素材/光线/pixel-beam-vfx-pack-beam-pack/png/holy_beam_96x96.png',
    holyBeamLoop: '素材/光线/pixel-beam-vfx-pack-beam-pack/png/holy_beam_loop_96x96.png',
  };
  if (isFairyStage && currentStage.phase2Sprite) {
    imageSources.bossPhase2 = currentStage.phase2Sprite;
  }
  if (isFairyStage && currentStage.phase2Portrait) {
    imageSources.bossPhase2Portrait = currentStage.phase2Portrait;
  }
  if (isMorganaStage) {
    imageSources.voidBeamLoop = 'assets/void-beam-loop.webp';
    imageSources.skeletonRun = 'assets/skeleton-run.webp';
  }
  Object.keys(imageSources).forEach((key) => {
    const img = new Image();
    img.onload = () => { images[key] = img; };
    img.src = imageSources[key];
  });

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  /* ---------------- 游戏状态 ---------------- */
  const G = {
    mode: 'intro', // intro | story | playing | paused | win | lose
    time: 0,
    introTimer: 0,
    keys: new Set(),
    player: null,
    boss: null,
    pShots: [],
    eShots: [],
    telegraph: null,
    ringBurst: null,
    wolfCharge: null,
    dragon: null,
    flames: [],
    flameTimer: 2.6,
    emberField: null,
    emberTick: 0.12,
    fireballs: [],
    fireballTimer: 0.2,
    bossSlashWarn: null,
    slashShots: [],
    slashTimer: 2.4,
    iceWall: null,
    iceHeads: [],
    iceTrails: [],
    freezeTimer: 0,
    freezeImmune: 0,
    glacierSpikes: [],
    glacierArrows: [],
    glacierRingShots: [],
    glacierRingTimer: 0,
    glacierPhase: null,
    fairySwords: [],
    swordCooldown: 0,
    holyBeams: [],
    holyBursts: [],
    beamSpawnTimer: 0,
    fairyPhaseShift: 0,
    phase2Beams: [],
    phase2BeamShots: [],
    morganaGrid: null,
    morganaReflectedShots: [],
    morganaTeleportFx: [],
    morganaSkeletons: [],
    morganaSkeletonWarn: null,
    morganaClones: [],
    morganaCloneWarn: null,
    surviveTimer: 0,
    snow: [],
    snowClock: 0,
    shake: 0,
    touch: { active: false, x: 0, y: 0, shooting: false },
  };

  /* ---------------- 渲染缓存与流畅度 ---------------- */
  const layerCache = {
    arena: null,
    arenaSource: null,
    vignette: null,
    snowflake: null,
    emberFrames: null,
    emberSource: null,
    bossAura: null,
    bossAuraStage: null,
    lightShot: null,
    morganaShot: null,
    voidReflect: null,
    morganaClone: null,
  };
  let renderScale = 1;
  let perfAvgMs = 16.7;
  let perfSlowTime = 0;

  /* ---------------- 关卡音乐 / 触屏工具 ---------------- */
  function readMusicVolume() {
    try {
      const raw = window.localStorage.getItem(MUSIC_VOLUME_KEY);
      if (raw === null || raw === '') return 60;
      const v = parseInt(raw, 10);
      return Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : 60;
    } catch (e) { return 60; }
  }

  function applyGameMusicVolume() {
    if (!gameMusic) return;
    try { gameMusic.volume = readMusicVolume() / 100; } catch (e) { /* 忽略 */ }
  }

  function tryPlayGameMusic(reset) {
    if (!gameMusic) return;
    applyGameMusicVolume();
    if (reset) {
      try { gameMusic.currentTime = 0; } catch (e) { /* 忽略 */ }
    }
    if (G.mode === 'paused' || G.mode === 'win' || G.mode === 'lose') return;
    if (gameMusic.paused) {
      const p = gameMusic.play();
      if (p && typeof p.catch === 'function') p.catch(() => { /* 等用户交互后再播 */ });
    }
  }

  function ensureGameMusic() {
    if (G.mode === 'paused' || G.mode === 'win' || G.mode === 'lose') return;
    if (gameMusic && gameMusic.paused) {
      applyGameMusicVolume();
      const p = gameMusic.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }

  const isTouch = window.matchMedia('(pointer: coarse)').matches || /KnightGloryApp/.test(navigator.userAgent);
  if (isTouch) document.body.classList.add('is-touch');
  let resetDpadInput = null;

  function clearTouchInput() {
    G.touch.active = false;
    G.touch.x = 0;
    G.touch.y = 0;
    G.touch.shooting = false;
    if (resetDpadInput) resetDpadInput();
    if (btnTouchAttack) btnTouchAttack.classList.remove('is-pressed');
  }

  function updateRotateHint() {
    if (!rotateHint) return;
    const portrait = window.innerHeight > window.innerWidth;
    const allow = document.body.classList.contains('allow-portrait');
    rotateHint.hidden = !(isTouch && portrait && !allow);
  }

  function syncRotatePause() {
    if (rotateHint && !rotateHint.hidden && G.mode === 'playing') pauseGame();
  }

  function createPlayer() {
    return {
      x: 640, y: 590,
      hp: PLAYER_MAX_HP, maxHp: PLAYER_MAX_HP,
      lives: PLAYER_LIVES,
      invuln: 1.0,
      shootCd: 0,
      faceUp: false,
    };
  }

  function createBoss() {
    return {
      x: 640, y: 196,
      targetX: 640, targetY: 196,
      moveTimer: 0.8,
      hp: currentStage.bossHp, maxHp: currentStage.bossHp,
      hitFlash: 0,
      attackTimer: 1.7,
      attackIndex: 0,
      bob: 0,
      phase: 1,
      teleportTimer: 0,
      gridTimer: 0,
      skeletonTimer: 0,
      cloneTimer: 0,
      gunTimer: 0,
    };
  }

  function createSnow() {
    const flakes = [];
    for (let i = 0; i < 70; i++) {
      flakes.push({
        x: Math.random() * ARENA_W,
        y: Math.random() * ARENA_H,
        r: 0.8 + Math.random() * 1.8,
        vy: 18 + Math.random() * 40,
        swayAmp: 6 + Math.random() * 16,
        swaySpeed: 0.4 + Math.random() * 1.0,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.4,
      });
    }
    return flakes;
  }
  G.snow = createSnow();

  /* ---------------- 界面工具 ---------------- */
  function blurFocus() {
    const active = document.activeElement;
    if (active && typeof active.blur === 'function') active.blur();
  }

  let lastLivesHtml = '';
  let lastPlayerHpWidth = '';
  let lastPlayerHpNum = '';
  let lastBossHpWidth = '';
  let lastBossTimerText = '';
  function updateHud() {
    const p = G.player;
    const b = G.boss;
    if (!p || !b) return;

    let html = '';
    for (let i = 0; i < PLAYER_LIVES; i++) {
      html += `<span class="life${i < p.lives ? '' : ' is-lost'}">◆</span>`;
    }
    if (html !== lastLivesHtml) {
      livesEl.innerHTML = html;
      lastLivesHtml = html;
    }

    // 只在数值真正变化时写 DOM，避免每帧触发样式/布局计算
    const playerHpWidth = clamp((p.hp / p.maxHp) * 100, 0, 100).toFixed(1) + '%';
    if (playerHpWidth !== lastPlayerHpWidth) {
      playerHpFillEl.style.width = playerHpWidth;
      lastPlayerHpWidth = playerHpWidth;
    }
    const playerHpNum = String(Math.ceil(p.hp));
    if (playerHpNum !== lastPlayerHpNum) {
      playerHpNumEl.textContent = playerHpNum;
      lastPlayerHpNum = playerHpNum;
    }
    const bossHpWidth = clamp((b.hp / b.maxHp) * 100, 0, 100).toFixed(1) + '%';
    if (bossHpWidth !== lastBossHpWidth) {
      bossHpFillEl.style.width = bossHpWidth;
      lastBossHpWidth = bossHpWidth;
    }

    if (bossTimerEl) {
      if (currentStage.surviveTime) {
        const remain = Math.max(0, Math.ceil(G.surviveTimer || 0));
        const text = '生存 ' + String(Math.floor(remain / 60)).padStart(2, '0') + ':' + String(remain % 60).padStart(2, '0');
        if (bossTimerEl.hidden) bossTimerEl.hidden = false;
        if (text !== lastBossTimerText) {
          bossTimerEl.textContent = text;
          lastBossTimerText = text;
        }
      } else if (!bossTimerEl.hidden) {
        bossTimerEl.hidden = true;
        lastBossTimerText = '';
      }
    }
  }

  function applyStageUi() {
    document.title = '骑士荣光 · ' + currentStage.name;
    if (introChapterEl) introChapterEl.textContent = currentStage.chapter;
    if (introNameEl) introNameEl.textContent = currentStage.name;
    if (introSubEl) introSubEl.textContent = currentStage.sub;
    if (bossNameEl) {
      bossNameEl.textContent = currentStage.hudName;
      bossNameEl.classList.remove('is-phase2');
    }
    if (bossIconEl) {
      bossIconEl.classList.remove('is-phase2');
      bossIconEl.style.backgroundImage = '';
      bossIconEl.style.backgroundSize = '';
      bossIconEl.style.backgroundPosition = '';
      bossIconEl.style.backgroundRepeat = '';
      bossIconEl.src = 'assets/' + currentStage.bossIcon;
    }
  }

  function applyFairyPhase2Ui() {
    if (bossNameEl) {
      bossNameEl.textContent = currentStage.phase2Name || currentStage.name;
      bossNameEl.classList.add('is-phase2');
    }
    if (bossIconEl && currentStage.phase2Portrait) {
      bossIconEl.src = TRANSPARENT_PIXEL;
      bossIconEl.classList.add('is-phase2');
      bossIconEl.style.backgroundImage = `url("${currentStage.phase2Portrait}")`;
      bossIconEl.style.backgroundSize = '220% auto';
      bossIconEl.style.backgroundPosition = '50% 12%';
      bossIconEl.style.backgroundRepeat = 'no-repeat';
    }
  }

  /* ---------------- 回合重置 ---------------- */
  function resetRun(showIntro) {
    applyStageUi();
    G.player = createPlayer();
    G.boss = createBoss();
    G.pShots = [];
    G.eShots = [];
    G.telegraph = null;
    G.ringBurst = null;
    G.wolfCharge = null;
    G.dragon = null;
    G.flames = [];
    G.flameTimer = 2.6;
    G.emberField = null;
    G.emberTick = 0.12;
    G.fireballs = [];
    G.fireballTimer = 0.2;
    G.bossSlashWarn = null;
    G.slashShots = [];
    G.slashTimer = 2.4;
    G.iceWall = null;
    G.iceHeads = [];
    G.iceTrails = [];
    G.freezeTimer = 0;
    G.freezeImmune = 0;
    G.glacierSpikes = [];
    G.glacierArrows = [];
    G.glacierRingShots = [];
    G.glacierRingTimer = 0;
    G.glacierPhase = null;
    G.fairySwords = [];
    G.swordCooldown = 0;
    G.holyBeams = [];
    G.holyBursts = [];
    G.beamSpawnTimer = 0;
    G.fairyPhaseShift = 0;
    G.phase2Beams = [];
    G.phase2BeamShots = [];
    G.morganaGrid = null;
    G.morganaReflectedShots = [];
    G.morganaTeleportFx = [];
    G.morganaSkeletons = [];
    G.morganaSkeletonWarn = null;
    G.morganaClones = [];
    G.morganaCloneWarn = null;
    G.surviveTimer = currentStage.surviveTime || 0;
    if (isMorganaStage) {
      G.boss.teleportTimer = 2.4 + Math.random() * 1.4;
      G.boss.gridTimer = MORGANA_GRID_FIRST_DELAY;
      G.boss.skeletonTimer = MORGANA_SKELETON_FIRST_DELAY;
      G.boss.cloneTimer = MORGANA_CLONE_FIRST_DELAY;
      G.boss.gunTimer = 0.9;
    }
    G.time = 0;
    G.shake = 0;
    G.keys.clear();

    pauseEl.hidden = true;
    resultEl.hidden = true;
    if (btnNextLevel) btnNextLevel.hidden = true;
    introEl.classList.toggle('is-hidden', !showIntro);

    if (showIntro) {
      G.mode = 'intro';
      G.introTimer = 1.8;
    } else {
      G.mode = 'playing';
      G.introTimer = 0;
    }

    blurFocus();
    updateHud();
    clearTouchInput();
    document.body.classList.toggle('is-ui-locked', G.mode !== 'playing');
    tryPlayGameMusic(true);
  }

  function pauseGame() {
    if (G.mode !== 'playing') return;
    G.mode = 'paused';
    G.keys.clear();
    clearTouchInput();
    document.body.classList.add('is-ui-locked');
    if (gameMusic) gameMusic.pause();
    pauseEl.hidden = false;
    btnResume.focus({ preventScroll: true });
  }

  function resumeGame() {
    if (G.mode !== 'paused') return;
    G.mode = 'playing';
    pauseEl.hidden = true;
    document.body.classList.remove('is-ui-locked');
    blurFocus();
    ensureGameMusic();
  }

  const SAVE_KEY = 'knight-glory-save';

  function readSave() {
    try { return JSON.parse(window.localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { return null; }
  }

  function writeSave(patch) {
    try {
      const cur = readSave() || {};
      window.localStorage.setItem(SAVE_KEY, JSON.stringify({
        ...cur,
        level: currentLevel,
        stage: currentStage.chapter + ' · ' + currentStage.name,
        ...patch,
      }));
    } catch (e) { /* 忽略存档失败 */ }
  }

  function hasStory(sceneKey) {
    return Boolean(window.KnightStory && typeof window.KnightStory.has === 'function' && window.KnightStory.has(sceneKey));
  }

  function playStory(sceneKey) {
    if (!hasStory(sceneKey)) return Promise.resolve(false);
    try {
      return Promise.resolve(window.KnightStory.play(sceneKey, {
        background: 'assets/' + currentStage.arena,
      }));
    } catch (err) {
      return Promise.resolve(false);
    }
  }

  function enterBattleAfterIntro() {
    G.mode = 'playing';
    G.keys.clear();
    if (G.player) G.player.invuln = 0.8;
    document.body.classList.remove('is-ui-locked');
    updateHud();
  }

  function startPreBattleStory() {
    const key = currentLevel + ':pre';
    if (!hasStory(key)) {
      enterBattleAfterIntro();
      return;
    }
    G.mode = 'story';
    G.keys.clear();
    clearTouchInput();
    document.body.classList.add('is-ui-locked');
    playStory(key).then(
      () => {
        if (G.mode !== 'story') return;
        enterBattleAfterIntro();
      },
      () => {
        if (G.mode === 'story') enterBattleAfterIntro();
      }
    );
  }

  function startFairyMidStory(b, p) {
    const key = currentLevel + ':mid';
    if (!hasStory(key)) {
      startFairyPhase2(b, p);
      updateHud();
      return;
    }
    G.mode = 'story';
    G.keys.clear();
    clearTouchInput();
    document.body.classList.add('is-ui-locked');
    updateHud();
    const finish = () => {
      if (G.mode !== 'story') return;
      startFairyPhase2(b, p);
      G.mode = 'playing';
      document.body.classList.remove('is-ui-locked');
      updateHud();
    };
    playStory(key).then(finish, finish);
  }

  function finishBattle(win) {
    G.mode = win ? 'win' : 'lose';
    G.keys.clear();
    clearTouchInput();
    document.body.classList.add('is-ui-locked');
    if (gameMusic) gameMusic.pause();
    if (win) {
      const cur = readSave() || {};
      const clearedLevels = { ...(cur.clearedLevels || {}) };
      clearedLevels[currentLevel] = Date.now();
      writeSave({ cleared: true, clearedAt: Date.now(), clearedLevels });
    }

    const nextStage = STAGES[currentLevel + 1];
    if (btnNextLevel) {
      btnNextLevel.hidden = !(win && nextStage);
      if (win && nextStage) btnNextLevel.textContent = '进入下一关';
    }
    resultTitleEl.textContent = win ? '战斗胜利' : '战斗失败';
    resultTitleEl.classList.toggle('is-lose', !win);
    const winTexts = {
      1: '风雪渐息，白狼少女依蕾娜收剑而立。下一关：龙骑士炎铠。',
      2: '龙骑士炎铠已被击败。下一关：白狼少女再次来袭。',
      3: '白狼少女依蕾娜再次倒下。下一关：妖精骑士艾露莎。',
      4: '妖精骑士艾露莎收剑行礼。下一关：帝国大法师黑暗魔导使摩根娜。',
      5: '你撑过了两分钟，摩根娜的黑暗魔力逐渐消散。第五关战斗胜利，骑士荣光的故事在此落幕。',
    };
    const loseTexts = {
      1: '三条命已全部耗尽。调整呼吸，再次向雪原发起挑战吧。',
      2: '三条命已全部耗尽。重整架势，再次向龙骑士发起挑战吧。',
      3: '三条命已全部耗尽。调整呼吸，再次迎战白狼少女吧。',
      4: '三条命已全部耗尽。调整呼吸，再次迎战妖精骑士吧。',
      5: '三条命已全部耗尽。重整呼吸，再次迎战帝国大法师摩根娜吧。',
    };
    resultDescEl.textContent = win
      ? (winTexts[currentLevel] || '战斗胜利。')
      : (loseTexts[currentLevel] || '三条命已全部耗尽。');
    resultEl.hidden = false;
    if (win && nextStage) btnNextLevel.focus({ preventScroll: true });
    else btnRetry.focus({ preventScroll: true });
  }

  function endBattle(win) {
    if (G.mode !== 'playing') return;
    G.keys.clear();
    clearTouchInput();
    if (win) {
      const key = currentLevel + ':post';
      if (hasStory(key)) {
        G.mode = 'story';
        document.body.classList.add('is-ui-locked');
        const finish = () => {
          if (G.mode !== 'story') return;
          finishBattle(true);
        };
        playStory(key).then(finish, finish);
        return;
      }
    }
    finishBattle(win);
  }

  /* ---------------- 首领攻击 ---------------- */
  function makeEnemyShot(x, y, angle, speed, damage, r) {
    return {
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r, damage,
      life: 9,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() < 0.5 ? -1 : 1) * (0.7 + Math.random() * 1.3),
    };
  }

  function pickBossTarget(b) {
    b.targetX = 190 + Math.random() * (ARENA_W - 380);
    b.targetY = 150 + Math.random() * 120;
    b.moveTimer = 2.2 + Math.random() * 2.4;
  }

  function updateBossMovement(dt, b) {
    b.moveTimer -= dt;
    let dx = b.targetX - b.x;
    let dy = b.targetY - b.y;
    let dist = Math.hypot(dx, dy);
    if (dist < 6 || b.moveTimer <= 0) {
      pickBossTarget(b);
      dx = b.targetX - b.x;
      dy = b.targetY - b.y;
      dist = Math.hypot(dx, dy);
    }
    if (dist > 0.01) {
      const step = Math.min(dist, BOSS_MOVE_SPEED * dt);
      b.x += (dx / dist) * step;
      b.y += (dy / dist) * step;
    }
    b.x = clamp(b.x, 170, ARENA_W - 170);
    b.y = clamp(b.y, 140, 280);
  }

  /* ---------------- 第五关：帝国大法师摩根娜 ---------------- */
  function pickMorganaGridLines() {
    const lines = [];
    const hPositions = [];
    let tries = 0;
    while (hPositions.length < MORGANA_GRID_H_COUNT && tries < 160) {
      tries += 1;
      const y = 340 + Math.random() * 290;
      if (hPositions.every((v) => Math.abs(v - y) > 95)) hPositions.push(y);
    }
    if (hPositions.length < MORGANA_GRID_H_COUNT) {
      hPositions.length = 0;
      for (let i = 0; i < MORGANA_GRID_H_COUNT; i++) {
        hPositions.push(340 + ((i + 0.5) / MORGANA_GRID_H_COUNT) * 290 + (Math.random() * 2 - 1) * 10);
      }
    }
    const vPositions = [];
    tries = 0;
    while (vPositions.length < MORGANA_GRID_V_COUNT && tries < 180) {
      tries += 1;
      const x = 150 + Math.random() * 980;
      if (vPositions.every((v) => Math.abs(v - x) > 160)) vPositions.push(x);
    }
    if (vPositions.length < MORGANA_GRID_V_COUNT) {
      vPositions.length = 0;
      for (let i = 0; i < MORGANA_GRID_V_COUNT; i++) {
        vPositions.push(150 + ((i + 0.5) / MORGANA_GRID_V_COUNT) * 980 + (Math.random() * 2 - 1) * 30);
      }
    }
    for (const y of hPositions) lines.push({ axis: 'h', pos: y, seed: Math.floor(Math.random() * 36) });
    for (const x of vPositions) lines.push({ axis: 'v', pos: x, seed: Math.floor(Math.random() * 36) });
    return lines;
  }

  function startMorganaGrid() {
    G.morganaGrid = {
      state: 'warn',
      timer: MORGANA_GRID_WARN,
      lines: pickMorganaGridLines(),
    };
    G.shake = Math.max(G.shake, 2);
  }

  function touchMorganaGrid(x, y, radius) {
    const grid = G.morganaGrid;
    if (!grid || grid.state !== 'active') return false;
    for (const line of grid.lines) {
      if (line.axis === 'h') {
        if (Math.abs(y - line.pos) <= MORGANA_GRID_HALF + radius) return true;
      } else if (Math.abs(x - line.pos) <= MORGANA_GRID_HALF + radius) return true;
    }
    return false;
  }

  function updateMorganaGrid(dt, p) {
    if (!isMorganaStage) return;
    const grid = G.morganaGrid;
    if (!grid) return;
    if (grid.state === 'warn') {
      grid.timer -= dt;
      if (grid.timer <= 0) {
        grid.state = 'active';
        grid.timer = MORGANA_GRID_TIME;
        G.shake = Math.max(G.shake, 5);
      }
      return;
    }
    grid.timer -= dt;
    if (p.invuln <= 0 && touchMorganaGrid(p.x, p.y + 2, PLAYER_HIT_R)) {
      damagePlayer(MORGANA_GRID_DAMAGE);
      if (G.mode !== 'playing' || G.morganaGrid !== grid) return;
    }
    if (grid.timer <= 0) {
      G.morganaGrid = null;
      if (G.boss) G.boss.gridTimer = MORGANA_GRID_COOLDOWN;
    }
  }

  function fireMorganaBolt(ox, oy, p, speed, damage, radius, spread) {
    const angle = Math.atan2((p.y + 2) - oy, p.x - ox) + (Math.random() * spread - spread / 2);
    G.eShots.push(makeEnemyShot(ox, oy, angle, speed, damage, radius));
  }

  function fireMorganaGun(b, p) {
    fireMorganaBolt(b.x, b.y + b.bob + 8, p, MORGANA_GUN_SPEED, MORGANA_GUN_DAMAGE, MORGANA_GUN_RADIUS, 0.07);
  }

  function teleportMorgana(b, p) {
    const oldX = b.x;
    const oldY = b.y;
    let nx = b.x;
    let ny = b.y;
    for (let i = 0; i < 12; i++) {
      nx = MORGANA_TELEPORT_X_MIN + Math.random() * (MORGANA_TELEPORT_X_MAX - MORGANA_TELEPORT_X_MIN);
      ny = MORGANA_TELEPORT_Y_MIN + Math.random() * (MORGANA_TELEPORT_Y_MAX - MORGANA_TELEPORT_Y_MIN);
      if (Math.hypot(nx - p.x, ny - p.y) > 150 && Math.hypot(nx - oldX, ny - oldY) > 180) break;
    }
    b.x = nx;
    b.y = ny;
    b.targetX = nx;
    b.targetY = ny;
    b.moveTimer = 999;
    b.teleportTimer = MORGANA_TELEPORT_MIN + Math.random() * (MORGANA_TELEPORT_MAX - MORGANA_TELEPORT_MIN);
    if (b.gunTimer < 0.22) b.gunTimer = 0.22;
    G.morganaTeleportFx.push({ x: oldX, y: oldY, age: 0, life: 0.5, out: true });
    G.morganaTeleportFx.push({ x: nx, y: ny, age: 0, life: 0.5, out: false });
    G.shake = Math.max(G.shake, 3);
  }

  function updateMorganaTeleportFx(dt) {
    if (!G.morganaTeleportFx.length) return;
    for (const fx of G.morganaTeleportFx) fx.age += dt;
    G.morganaTeleportFx = G.morganaTeleportFx.filter((fx) => fx.age < fx.life);
  }

  function spawnMorganaReflectedShot(x, y, p) {
    const angle = Math.atan2((p.y + 2) - y, p.x - x) + (Math.random() * 0.1 - 0.05);
    G.morganaReflectedShots.push({
      x, y,
      vx: Math.cos(angle) * MORGANA_REFLECT_SPEED,
      vy: Math.sin(angle) * MORGANA_REFLECT_SPEED,
      r: MORGANA_REFLECT_RADIUS,
      damage: MORGANA_REFLECT_DAMAGE,
      life: MORGANA_REFLECT_LIFE,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() < 0.5 ? -1 : 1) * (1.5 + Math.random() * 1.5),
      dead: false,
    });
  }

  function updateMorganaReflectedShots(dt, p) {
    if (!isMorganaStage || !G.morganaReflectedShots.length) return;
    const shots = G.morganaReflectedShots;
    for (const shot of shots) {
      shot.x += shot.vx * dt;
      shot.y += shot.vy * dt;
      shot.rot += shot.spin * dt;
      shot.life -= dt;
      if (shot.life <= 0 || shot.x < -40 || shot.x > ARENA_W + 40 || shot.y < -40 || shot.y > ARENA_H + 40) {
        shot.dead = true;
        continue;
      }
      if (p.invuln <= 0 && Math.hypot(shot.x - p.x, shot.y - (p.y + 2)) < shot.r + PLAYER_HIT_R) {
        shot.dead = true;
        damagePlayer(shot.damage);
        if (G.mode !== 'playing' || G.morganaReflectedShots !== shots) return;
      }
    }
    G.morganaReflectedShots = G.morganaReflectedShots.filter((shot) => !shot.dead);
  }

  function pickMorganaSkeletonSpawns() {
    const count = MORGANA_SKELETON_COUNT;
    const lanes = [];
    let tries = 0;
    while (lanes.length < count && tries < 180) {
      tries += 1;
      const y = MORGANA_SKELETON_LANE_MIN + Math.random() * (MORGANA_SKELETON_LANE_MAX - MORGANA_SKELETON_LANE_MIN);
      if (lanes.every((v) => Math.abs(v - y) > 36)) lanes.push(y);
    }
    if (lanes.length < count) {
      lanes.length = 0;
      for (let i = 0; i < count; i++) {
        lanes.push(MORGANA_SKELETON_LANE_MIN + ((i + 0.5) / count) * (MORGANA_SKELETON_LANE_MAX - MORGANA_SKELETON_LANE_MIN));
      }
    }
    const spawns = [];
    for (let i = 0; i < count; i++) {
      spawns.push({
        dir: i % 2 === 0 ? 1 : -1,
        y: lanes[i],
        speed: MORGANA_SKELETON_SPEED_MIN + Math.random() * (MORGANA_SKELETON_SPEED_MAX - MORGANA_SKELETON_SPEED_MIN),
        seed: Math.random() * 2.5,
      });
    }
    return spawns;
  }

  function startMorganaSkeletonWave() {
    G.morganaSkeletonWarn = {
      timer: MORGANA_SKELETON_WARN,
      spawns: pickMorganaSkeletonSpawns(),
    };
    G.morganaSkeletons = [];
    if (G.boss) G.boss.skeletonTimer = MORGANA_SKELETON_INTERVAL;
    G.shake = Math.max(G.shake, 2);
  }

  function spawnMorganaSkeleton(sp) {
    return {
      x: sp.dir > 0
        ? -MORGANA_SKELETON_DRAW * 0.5 - 12
        : ARENA_W + MORGANA_SKELETON_DRAW * 0.5 + 12,
      y: sp.y,
      dir: sp.dir,
      speed: sp.speed,
      age: sp.seed,
      hitW: MORGANA_SKELETON_HIT_W,
      hitH: MORGANA_SKELETON_HIT_H,
      damage: MORGANA_SKELETON_DAMAGE,
      dead: false,
    };
  }

  function updateMorganaSkeletons(dt, p) {
    if (!isMorganaStage) return;
    const warn = G.morganaSkeletonWarn;
    if (warn) {
      warn.timer -= dt;
      if (warn.timer <= 0) {
        G.morganaSkeletonWarn = null;
        G.morganaSkeletons = warn.spawns.map(spawnMorganaSkeleton);
        G.shake = Math.max(G.shake, 4);
      }
      return;
    }
    if (!G.morganaSkeletons.length) return;
    const skeletons = G.morganaSkeletons;
    for (const skeleton of skeletons) {
      skeleton.age += dt;
      skeleton.x += skeleton.dir * skeleton.speed * dt;
      if (
        skeleton.x < -MORGANA_SKELETON_DRAW * 0.5 - 30 ||
        skeleton.x > ARENA_W + MORGANA_SKELETON_DRAW * 0.5 + 30
      ) {
        skeleton.dead = true;
        continue;
      }
      if (
        p.invuln <= 0 &&
        Math.abs(skeleton.x - p.x) < skeleton.hitW / 2 + PLAYER_HIT_R &&
        Math.abs(skeleton.y - (p.y + 2)) < skeleton.hitH / 2 + PLAYER_HIT_R
      ) {
        damagePlayer(skeleton.damage);
        if (G.mode !== 'playing' || G.morganaSkeletons !== skeletons) return;
      }
    }
    G.morganaSkeletons = G.morganaSkeletons.filter((skeleton) => !skeleton.dead);
  }

  function pickMorganaCloneTargets() {
    const count = MORGANA_CLONE_COUNT;
    const targets = [];
    const boss = G.boss;
    const p = G.player;
    for (let i = 0; i < count; i++) {
      let chosen = null;
      let tries = 0;
      while (!chosen && tries < 120) {
        tries += 1;
        const x = 210 + Math.random() * 860;
        const y = 180 + Math.random() * 320;
        if (boss && Math.hypot(x - boss.x, y - boss.y) < 180) continue;
        if (p && Math.hypot(x - p.x, y - (p.y + 2)) < 160) continue;
        if (targets.some((t) => Math.hypot(t.x - x, t.y - y) < 220)) continue;
        chosen = { x, y };
      }
      if (!chosen) {
        chosen = { x: i === 0 ? 300 : 980, y: 250 + i * 120 };
      }
      targets.push(chosen);
    }
    return targets;
  }

  function startMorganaCloneWave() {
    G.morganaCloneWarn = {
      timer: MORGANA_CLONE_WARN,
      targets: pickMorganaCloneTargets(),
    };
    G.morganaClones = [];
    if (G.boss) G.boss.cloneTimer = MORGANA_CLONE_COOLDOWN;
    G.shake = Math.max(G.shake, 2);
  }

  function updateMorganaClones(dt, p) {
    if (!isMorganaStage) return;
    const warn = G.morganaCloneWarn;
    if (warn) {
      warn.timer -= dt;
      if (warn.timer <= 0) {
        G.morganaCloneWarn = null;
        G.morganaClones = warn.targets.map((target) => ({
          x: target.x,
          y: target.y,
          life: MORGANA_CLONE_LIFE,
          age: 0,
          fireTimer: 0.32 + Math.random() * 0.32,
          bobPhase: Math.random() * Math.PI * 2,
          dead: false,
        }));
        G.shake = Math.max(G.shake, 4);
      }
      return;
    }
    if (!G.morganaClones.length) return;
    const clones = G.morganaClones;
    for (const clone of clones) {
      clone.age += dt;
      clone.life -= dt;
      clone.fireTimer -= dt;
      if (clone.life <= 0) {
        clone.dead = true;
        continue;
      }
      if (clone.fireTimer <= 0) {
        fireMorganaBolt(
          clone.x,
          clone.y + Math.sin(G.time * 1.5 + clone.bobPhase) * 5,
          p,
          MORGANA_GUN_SPEED,
          MORGANA_CLONE_DAMAGE,
          MORGANA_GUN_RADIUS,
          0.09
        );
        clone.fireTimer = MORGANA_CLONE_FIRE_INTERVAL + (Math.random() * 0.05 - 0.025);
      }
    }
    G.morganaClones = G.morganaClones.filter((clone) => !clone.dead);
  }

  function updateMorgana(dt, b, p) {
    if (!isMorganaStage) return;
    b.teleportTimer -= dt;
    if (b.teleportTimer <= 0) teleportMorgana(b, p);

    // 网格、骷髅召唤、分身轮流施放；正在施放任一技能时，其余技能倒计时暂停。
    const idle = !G.morganaGrid
      && !G.morganaSkeletonWarn && !G.morganaSkeletons.length
      && !G.morganaCloneWarn && !G.morganaClones.length;
    if (idle) {
      b.gridTimer -= dt;
      b.skeletonTimer -= dt;
      b.cloneTimer -= dt;
      if (b.gridTimer <= 0) startMorganaGrid();
      else if (b.skeletonTimer <= 0) startMorganaSkeletonWave();
      else if (b.cloneTimer <= 0) startMorganaCloneWave();
    }

    updateMorganaGrid(dt, p);
    if (G.mode !== 'playing') return;
    updateMorganaSkeletons(dt, p);
    if (G.mode !== 'playing') return;
    updateMorganaClones(dt, p);
    if (G.mode !== 'playing') return;

    // 网格或骷髅冲锋期间暂停机关枪；分身技能期间本体和分身会一起射击。
    const gunLocked = Boolean(G.morganaGrid) || Boolean(G.morganaSkeletonWarn) || G.morganaSkeletons.length > 0;
    if (!gunLocked) {
      b.gunTimer -= dt;
      if (b.gunTimer <= 0) {
        fireMorganaGun(b, p);
        b.gunTimer = MORGANA_GUN_INTERVAL;
      }
    } else {
      b.gunTimer = Math.max(0, b.gunTimer - dt);
    }

    updateMorganaReflectedShots(dt, p);
    if (G.mode !== 'playing') return;
    updateMorganaTeleportFx(dt);
  }

  function updateBossAttack(dt, b, p) {
    const tg = G.telegraph;
    if (tg) {
      tg.timer -= dt;
      if (tg.timer <= 0) {
        if (tg.type === 'wolf') {
          G.wolfCharge = {
            laneX: tg.laneX,
            dir: tg.dir,
            y: tg.dir > 0 ? -WOLF_H / 2 : ARENA_H + WOLF_H / 2,
          };
          G.telegraph = null;
        } else if (tg.type === 'iceWall') {
          spawnIceWall(p);
          G.telegraph = null;
          b.attackTimer = Math.max(b.attackTimer, 1.2);
        } else if (tg.type === 'wolfHeads') {
          spawnWolfHeads(tg.lanes);
          G.telegraph = null;
          b.attackTimer = Math.max(b.attackTimer, 1.2);
        } else if (tg.type === 'glacier') {
          spawnGlacierSpikes(tg.spikes);
          G.telegraph = null;
          b.attackTimer = Math.max(b.attackTimer, 1.2);
        } else if (tg.type === 'swords') {
          spawnFairySwords(tg.spots);
          G.telegraph = null;
          b.attackTimer = Math.max(b.attackTimer, 1.2);
        } else if (tg.type === 'phase2Beams') {
          spawnPhase2Beams(tg.spots);
          G.telegraph = null;
          b.attackTimer = Math.max(b.attackTimer, 1.2);
        } else {
          fireTelegraph(b, tg);
          G.telegraph = null;
          b.attackTimer = 1.15;
        }
      }
      return;
    }

    // 环形弹幕三连发：第一轮进入预警，后两轮在同一轮攻击中连续发射
    if (G.ringBurst) {
      G.ringBurst.timer -= dt;
      if (G.ringBurst.timer <= 0) {
        fireRing(b, G.ringBurst.angleOffset);
        G.ringBurst.remaining -= 1;
        G.ringBurst.angleOffset += RING_BURST_ROTATE;
        G.ringBurst.timer = RING_BURST_INTERVAL;
        if (G.ringBurst.remaining <= 0) {
          G.ringBurst = null;
          b.attackTimer = Math.max(b.attackTimer, 1.0);
        }
      }
      return;
    }

    if (G.wolfCharge || G.iceHeads.length || G.glacierPhase) return;

    b.attackTimer -= dt;
    if (b.attackTimer > 0) return;

    b.attackIndex += 1;
    // 第三关（二番战）使用冰墙/冰狼头/冰锥冰箭；第四关艾露莎使用基础三类弹幕与落剑技能
    let patternOrder;
    if (isRematch) patternOrder = [0, 1, 2, 4, 5, 6];
    else if (isFairyStage) {
      if (b.phase === 2) patternOrder = (G.phase2Beams.length || G.phase2BeamShots.length) ? [0, 1, 2] : [0, 1, 2, 8];
      else patternOrder = (G.fairySwords.length || G.swordCooldown > 0 || G.holyBeams.length || G.holyBursts.length) ? [0, 1, 2] : [0, 1, 2, 7];
    } else patternOrder = [0, 1, 2, 3];
    const pattern = patternOrder[(b.attackIndex - 1) % patternOrder.length];
    const originY = b.y + b.bob + BOSS_MUZZLE_OFFSET;
    const base = Math.atan2((p.y + 2) - originY, p.x - b.x);

    if (pattern === 0) {
      // 直线齐射：3 发瞄准玩家
      G.telegraph = {
        type: 'lines', pattern: 0, timer: 0.8, warn: 0.8,
        angle: base, offsets: [0, -0.16, 0.16],
      };
    } else if (pattern === 1) {
      // 扇形散射：7 发
      G.telegraph = {
        type: 'lines', pattern: 1, timer: 0.85, warn: 0.85,
        angle: base, offsets: [-0.52, -0.34, -0.17, 0, 0.17, 0.34, 0.52],
      };
    } else if (pattern === 2) {
      // 环形弹：18 发
      G.telegraph = {
        type: 'ring', pattern: 2, timer: 0.95, warn: 0.95,
        angle: 0, offsets: [],
      };
    } else if (pattern === 3) {
      // 白狼冲击：在玩家附近选择一条约占屏幕宽度 1/8 的竖直通道
      const halfLane = WOLF_LANE_WIDTH / 2;
      const laneX = clamp(
        p.x + (Math.random() * 2 - 1) * 90,
        halfLane + 8,
        ARENA_W - halfLane - 8
      );
      const dir = Math.random() < 0.5 ? 1 : -1;
      G.telegraph = {
        type: 'wolf', pattern: 3, timer: WOLF_WARN, warn: WOLF_WARN,
        laneX, dir, angle: 0, offsets: [],
      };
    } else if (pattern === 4) {
      // 三排拼接冰墙，挡在依蕾娜与自机之间
      G.telegraph = {
        type: 'iceWall', pattern: 4, timer: ICE_WALL_WARN, warn: ICE_WALL_WARN,
        angle: 0, offsets: [],
      };
    } else if (pattern === 5) {
      // 两只冰狼头：从地图左右边缘相向冲来，两道的上下位置可以不同
      G.telegraph = {
        type: 'wolfHeads', pattern: 5, timer: ICE_WOLF_HEAD_WARN, warn: ICE_WOLF_HEAD_WARN,
        lanes: pickWolfHeadLanes(p), angle: 0, offsets: [],
      };
    } else if (pattern === 6) {
      // 随机冰锥：长出来后踩到会受伤并冻结，随后射出冰箭
      G.telegraph = {
        type: 'glacier', pattern: 6, timer: GLACIER_WARN, warn: GLACIER_WARN,
        spikes: pickGlacierSpikeSpots(), angle: 0, offsets: [],
      };
    } else if (pattern === 7) {
      // 三把剑从天空落下，落地后提供减伤护盾
      G.telegraph = {
        type: 'swords', pattern: 7, timer: SWORD_WARN, warn: SWORD_WARN,
        spots: pickSwordDropSpots(), angle: 0, offsets: [],
      };
    } else {
      // 二阶段：四道光线随机落下，落地后随机游走并缓慢放出小光弹
      G.telegraph = {
        type: 'phase2Beams', pattern: 8, timer: P2_BEAM_WARN, warn: P2_BEAM_WARN,
        spots: pickPhase2BeamSpots(), angle: 0, offsets: [],
      };
    }
  }

  function pickPhase2BeamSpots() {
    const spots = [];
    let tries = 0;
    while (spots.length < P2_BEAM_COUNT && tries < 180) {
      tries += 1;
      const x = PLAY.left + 70 + Math.random() * (PLAY.right - PLAY.left - 140);
      const y = P2_BEAM_SPOT_Y_MIN + Math.random() * (P2_BEAM_SPOT_Y_MAX - P2_BEAM_SPOT_Y_MIN);
      if (spots.every((spot) => Math.hypot(spot.x - x, spot.y - y) > 140)) spots.push({ x, y });
    }
    while (spots.length < P2_BEAM_COUNT) {
      spots.push({
        x: PLAY.left + 70 + Math.random() * (PLAY.right - PLAY.left - 140),
        y: P2_BEAM_SPOT_Y_MIN + Math.random() * (P2_BEAM_SPOT_Y_MAX - P2_BEAM_SPOT_Y_MIN),
      });
    }
    return spots;
  }

  function pickSwordDropSpots() {
    const spots = [];
    let tries = 0;
    while (spots.length < SWORD_COUNT && tries < 160) {
      tries += 1;
      const x = PLAY.left + 80 + Math.random() * (PLAY.right - PLAY.left - 160);
      const y = SWORD_Y_MIN + Math.random() * (SWORD_Y_MAX - SWORD_Y_MIN);
      if (spots.every((spot) => Math.hypot(spot.x - x, spot.y - y) > 170)) spots.push({ x, y });
    }
    while (spots.length < SWORD_COUNT) {
      spots.push({
        x: PLAY.left + 80 + Math.random() * (PLAY.right - PLAY.left - 160),
        y: SWORD_Y_MIN + Math.random() * (SWORD_Y_MAX - SWORD_Y_MIN),
      });
    }
    return spots;
  }

  function pickGlacierSpikeSpots() {
    const minY = G.iceWall ? ICE_WALL_PLAYER_Y + 14 : 360;
    const maxY = 640;
    const spots = [];
    let tries = 0;
    while (spots.length < GLACIER_SPIKE_COUNT && tries < 160) {
      tries += 1;
      const x = PLAY.left + 50 + Math.random() * (PLAY.right - PLAY.left - 100);
      const y = minY + Math.random() * Math.max(1, maxY - minY);
      if (spots.every((s) => Math.hypot(s.x - x, s.y - y) > 105)) spots.push({ x, y });
    }
    return spots;
  }

  function pickWolfHeadLanes(p) {
    const clampLane = (v) => clamp(v, ICE_WOLF_HEAD_LANE_MIN, ICE_WOLF_HEAD_LANE_MAX);
    const base = clamp(p.y + 2, ICE_WOLF_HEAD_LANE_MIN, ICE_WOLF_HEAD_LANE_MAX);
    let laneA = clampLane(base + (Math.random() * 2 - 1) * 70);
    let laneB = clampLane(base + (Math.random() * 2 - 1) * 70);
    if (Math.abs(laneA - laneB) < 70) {
      laneB = clampLane(laneB + (laneB < (ICE_WOLF_HEAD_LANE_MIN + ICE_WOLF_HEAD_LANE_MAX) / 2 ? 100 : -100));
    }
    return [laneA, laneB];
  }

  function updateWolfCharge(dt) {
    const wc = G.wolfCharge;
    if (!wc) return;

    wc.y += wc.dir * WOLF_SPEED * dt;

    const p = G.player;
    if (p && p.invuln <= 0) {
      const inLane = Math.abs(p.x - wc.laneX) <= WOLF_LANE_WIDTH / 2;
      const nearY = Math.abs((p.y + 2) - wc.y) <= WOLF_H / 2 - 15;
      if (inLane && nearY) damagePlayer(WOLF_DAMAGE);
    }

    if (
      (wc.dir > 0 && wc.y - WOLF_H / 2 > ARENA_H + 30) ||
      (wc.dir < 0 && wc.y + WOLF_H / 2 < -30)
    ) {
      G.wolfCharge = null;
      G.boss.attackTimer = 1.45;
    }
  }

  function fireRing(b, angleOffset) {
    const ox = b.x;
    const oy = b.y + b.bob + BOSS_MUZZLE_OFFSET;
    const count = 18;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + 0.12 + angleOffset;
      G.eShots.push(makeEnemyShot(ox, oy, a, 195, 20, 7));
    }
    G.shake = Math.max(G.shake, 3);
  }

  function fireTelegraph(b, tg) {
    const ox = b.x;
    const oy = b.y + b.bob + BOSS_MUZZLE_OFFSET;

    if (tg.type === 'ring') {
      fireRing(b, 0);
      // 只有第四关艾露莎的环形弹幕是三连发；其他关卡保持单轮
      if (isFairyStage && RING_BURST_COUNT > 1) {
        G.ringBurst = {
          remaining: RING_BURST_COUNT - 1,
          timer: RING_BURST_INTERVAL,
          angleOffset: RING_BURST_ROTATE,
        };
      }
    } else {
      const speed = tg.pattern === 1 ? 230 : 255;
      for (const off of tg.offsets) {
        G.eShots.push(makeEnemyShot(ox, oy, tg.angle + off, speed, 20, 7));
      }
    }
    G.shake = Math.max(G.shake, 3);
  }

  /* ---------------- 第三关：冰墙 / 冰狼头 ---------------- */
  function spawnIceWall(p) {
    const grid = [];
    const tiles = [];
    for (let row = 0; row < ICE_WALL_ROWS; row++) {
      grid[row] = [];
      for (let col = 0; col < ICE_WALL_COLS; col++) {
        const tile = {
          row,
          col,
          x: ICE_WALL_LEFT + col * ICE_WALL_TILE_W,
          y: ICE_WALL_TOP + row * ICE_WALL_ROW_STEP,
          hp: ICE_WALL_HP,
          maxHp: ICE_WALL_HP,
          hitFlash: 0,
        };
        grid[row][col] = tile;
        tiles.push(tile);
      }
    }
    // 重新生成时整面冰墙补满（缺失的拼接块和耐久都会恢复）
    G.iceWall = { age: 0, grid, tiles, breaking: [] };
    if (p) p.y = clamp(Math.max(p.y, ICE_WALL_PLAYER_Y), PLAY.top, PLAY.bottom);
    G.shake = Math.max(G.shake, 4);
  }

  function hitIceWall(x, y) {
    const w = G.iceWall;
    if (!w) return false;
    const col = Math.floor((x - ICE_WALL_LEFT) / ICE_WALL_TILE_W);
    if (col < 0 || col >= ICE_WALL_COLS) return false;
    let target = null;
    for (let row = 0; row < ICE_WALL_ROWS; row++) {
      const tile = w.grid[row][col];
      if (!tile) continue;
      if (y >= tile.y && y <= tile.y + ICE_WALL_TILE_H) {
        if (!target || tile.y > target.y) target = tile;
      }
    }
    if (!target) return false;
    target.hitFlash = 0.1;
    target.hp -= 1;
    if (target.hp <= 0) {
      w.grid[target.row][target.col] = null;
      w.tiles = w.tiles.filter((t) => t !== target);
      w.breaking.push({ x: target.x, y: target.y, age: 0 });
      G.shake = Math.max(G.shake, 2);
    }
    return true;
  }

  function updateIceWall(dt, p) {
    const w = G.iceWall;
    if (!w) return;
    w.age += dt;
    for (const tile of w.tiles) {
      if (tile.hitFlash > 0) tile.hitFlash = Math.max(0, tile.hitFlash - dt);
    }
    for (const piece of w.breaking) piece.age += dt;
    w.breaking = w.breaking.filter((piece) => piece.age < ICE_WALL_BREAK_TIME);

    // 冰墙没有时间限制：只有所有拼接块都被打碎才会消失
    if (!w.tiles.length && !w.breaking.length) {
      G.iceWall = null;
      if (G.boss) G.boss.attackTimer = Math.max(G.boss.attackTimer, 1.0);
      return;
    }
    // 冰墙存在时自机只能留在冰墙下方，不能绕到墙后
    if (p && p.y < ICE_WALL_PLAYER_Y) p.y = ICE_WALL_PLAYER_Y;
  }

  function spawnWolfHeads(lanes) {
    const laneA = lanes && lanes[0] != null ? lanes[0] : ICE_WOLF_HEAD_LANE_MIN;
    const laneB = lanes && lanes[1] != null ? lanes[1] : ICE_WOLF_HEAD_LANE_MAX;
    const leftX = -ICE_WOLF_HEAD_W / 2 - 18;
    const rightX = ARENA_W + ICE_WOLF_HEAD_W / 2 + 18;
    const leftTrail = { laneY: laneA, left: -80, right: leftX, timer: 0, released: false };
    const rightTrail = { laneY: laneB, left: rightX, right: ARENA_W + 80, timer: 0, released: false };
    G.iceHeads = [
      { dir: 1, x: leftX, y: laneA, age: 0, trail: leftTrail },
      { dir: -1, x: rightX, y: laneB, age: 0, trail: rightTrail },
    ];
    G.iceTrails = [leftTrail, rightTrail];
    G.shake = Math.max(G.shake, 4);
  }

  function updateIceHeads(dt, p) {
    if (G.iceHeads.length) {
      for (const head of G.iceHeads) {
        head.age += dt;
        head.x += head.dir * ICE_WOLF_HEAD_SPEED * dt;
        if (
          p.invuln <= 0 &&
          Math.abs(p.x - head.x) < ICE_WOLF_HEAD_HIT_W &&
          Math.abs((p.y + 2) - head.y) < ICE_WOLF_HEAD_HIT_H
        ) {
          damagePlayer(ICE_WOLF_HEAD_DAMAGE);
          if (G.mode !== 'playing') return;
        }
        const trail = head.trail;
        if (!trail) continue;
        if (head.dir > 0) trail.right = Math.max(trail.right, head.x);
        else trail.left = Math.min(trail.left, head.x);
        const out = head.dir > 0
          ? head.x > ARENA_W + ICE_WOLF_HEAD_W + 60
          : head.x < -ICE_WOLF_HEAD_W - 60;
        if (out) {
          trail.left = -80;
          trail.right = ARENA_W + 80;
          trail.timer = ICE_TRAIL_LIFE;
          trail.released = true;
        }
      }
      const before = G.iceHeads.length;
      G.iceHeads = G.iceHeads.filter((head) => (
        head.dir > 0
          ? head.x <= ARENA_W + ICE_WOLF_HEAD_W + 60
          : head.x >= -ICE_WOLF_HEAD_W - 60
      ));
      if (before > 0 && !G.iceHeads.length && G.boss) {
        G.boss.attackTimer = Math.max(G.boss.attackTimer, 1.0);
      }
    }
    if (G.iceTrails.length) {
      for (const trail of G.iceTrails) {
        if (trail.released) trail.timer -= dt;
      }
      G.iceTrails = G.iceTrails.filter((trail) => !(trail.released && trail.timer <= 0));
    }
  }

  function updateIceFreeze(dt, p) {
    if (G.freezeTimer > 0) {
      G.freezeTimer -= dt;
      if (G.freezeTimer <= 0) {
        G.freezeTimer = 0;
        G.freezeImmune = ICE_FREEZE_GRACE;
      }
    } else if (G.freezeImmune > 0) {
      G.freezeImmune = Math.max(0, G.freezeImmune - dt);
    }
    if (!G.iceTrails.length || G.freezeTimer > 0 || G.freezeImmune > 0) return;
    for (const trail of G.iceTrails) {
      const inRange = p.x >= trail.left && p.x <= trail.right;
      const inBand = Math.abs((p.y + 2) - trail.laneY) <= ICE_TRAIL_HALF_H;
      if (inRange && inBand) {
        G.freezeTimer = ICE_FREEZE_TIME;
        G.shake = Math.max(G.shake, 2);
        break;
      }
    }
  }

  /* ---------------- 第三关：冰锥、冰箭与吸收后环状散射 ---------------- */
  function frostHitPlayer(damage) {
    const p = G.player;
    const livesBefore = p.lives;
    damagePlayer(damage);
    if (G.mode !== 'playing') return;
    // 如果本次伤害导致扣命复活，状态已经被清空，不要再冻结刚复活的自机
    if (p.lives !== livesBefore) return;
    G.freezeTimer = Math.max(G.freezeTimer, GLACIER_FREEZE_TIME);
    G.freezeImmune = 0;
  }

  function spawnGlacierSpikes(spots) {
    G.glacierSpikes = [];
    for (const spot of spots || []) {
      G.glacierSpikes.push({
        x: spot.x,
        y: spot.y,
        age: 0,
        hitPlayer: false,
        firing: false,
        fireAge: 0,
        spin: Math.random() * Math.PI * 2,
      });
    }
    G.glacierArrows = [];
    G.glacierRingShots = [];
    G.glacierRingTimer = 0;
    if (!G.glacierSpikes.length) {
      G.glacierPhase = null;
      return;
    }
    G.glacierPhase = 'spikes';
    G.shake = Math.max(G.shake, 4);
  }

  function spawnGlacierArrow(spike, b) {
    const ty = b.y + b.bob + 6;
    const ang = Math.atan2(ty - (spike.y - 12), b.x - spike.x);
    G.glacierArrows.push({
      x: spike.x,
      y: spike.y - 12,
      vx: Math.cos(ang) * GLACIER_ARROW_SPEED,
      vy: Math.sin(ang) * GLACIER_ARROW_SPEED,
      angle: ang,
      age: 0,
      hitPlayer: false,
      dead: false,
    });
  }

  function fireGlacierRing(b) {
    const ox = b.x;
    const oy = b.y + b.bob + 6;
    G.glacierRingShots = [];
    for (let i = 0; i < GLACIER_RING_COUNT; i++) {
      const angle = (i / GLACIER_RING_COUNT) * Math.PI * 2 + 0.14;
      G.glacierRingShots.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * GLACIER_RING_SPEED,
        vy: Math.sin(angle) * GLACIER_RING_SPEED,
        angle,
        age: 0,
        hitPlayer: false,
        dead: false,
      });
    }
    G.shake = Math.max(G.shake, 6);
  }

  function updateGlacier(dt, b, p) {
    // 1) 冰锥：长出一段时间后射出冰箭并消失
    if (G.glacierSpikes.length) {
      for (const spike of G.glacierSpikes) {
        spike.age += dt;
        if (spike.firing) continue;
        if (spike.age >= GLACIER_SPIKE_GROW && spike.age < GLACIER_SPIKE_STAY && !spike.hitPlayer) {
          if (Math.hypot(p.x - spike.x, (p.y + 2) - spike.y) < GLACIER_SPIKE_RADIUS + PLAYER_HIT_R) {
            spike.hitPlayer = true;
            frostHitPlayer(GLACIER_SPIKE_DAMAGE);
            if (G.mode !== 'playing' || !G.glacierPhase) return;
          }
        }
        if (spike.age >= GLACIER_SPIKE_STAY) {
          spike.firing = true;
          spike.fireAge = 0;
          spawnGlacierArrow(spike, b);
        }
      }
      for (const spike of G.glacierSpikes) {
        if (spike.firing) spike.fireAge += dt;
      }
      G.glacierSpikes = G.glacierSpikes.filter((spike) => !spike.firing || spike.fireAge < GLACIER_SPIKE_FADE);
    }

    // 2) 冰箭朝 Boss 飞去，途中可伤害并冻结自机
    if (G.glacierArrows.length) {
      const targetY = b.y + b.bob + 6;
      for (const arrow of G.glacierArrows) {
        arrow.age += dt;
        const ang = Math.atan2(targetY - arrow.y, b.x - arrow.x);
        arrow.vx = Math.cos(ang) * GLACIER_ARROW_SPEED;
        arrow.vy = Math.sin(ang) * GLACIER_ARROW_SPEED;
        arrow.angle = ang;
        arrow.x += arrow.vx * dt;
        arrow.y += arrow.vy * dt;
        if (!arrow.hitPlayer && Math.hypot(arrow.x - p.x, arrow.y - (p.y + 2)) < GLACIER_ARROW_RADIUS + PLAYER_HIT_R) {
          arrow.hitPlayer = true;
          frostHitPlayer(GLACIER_ARROW_DAMAGE);
          if (G.mode !== 'playing' || !G.glacierPhase) return;
        }
        if (Math.hypot(arrow.x - b.x, arrow.y - targetY) < 58 || arrow.age > 5) {
          arrow.dead = true;
        }
      }
      G.glacierArrows = G.glacierArrows.filter((arrow) => !arrow.dead);
    }

    // 3) 冰箭全部被吸收后，Boss 蓄力再从四面八方散射一圈冰箭
    if (G.glacierPhase === 'spikes' && !G.glacierSpikes.length && !G.glacierArrows.length) {
      G.glacierPhase = 'ringWarn';
      G.glacierRingTimer = GLACIER_RING_WARN;
      G.shake = Math.max(G.shake, 3);
    } else if (G.glacierPhase === 'ringWarn') {
      G.glacierRingTimer -= dt;
      if (G.glacierRingTimer <= 0) {
        fireGlacierRing(b);
        G.glacierPhase = 'ringShots';
      }
    }

    // 4) 环状散射冰箭飞行
    if (G.glacierRingShots.length) {
      for (const shot of G.glacierRingShots) {
        shot.age += dt;
        shot.x += shot.vx * dt;
        shot.y += shot.vy * dt;
        if (!shot.hitPlayer && Math.hypot(shot.x - p.x, shot.y - (p.y + 2)) < GLACIER_RING_RADIUS + PLAYER_HIT_R) {
          shot.hitPlayer = true;
          frostHitPlayer(GLACIER_RING_DAMAGE);
          if (G.mode !== 'playing' || !G.glacierPhase) return;
        }
        if (shot.age > 5 || shot.x < -80 || shot.x > ARENA_W + 80 || shot.y < -80 || shot.y > ARENA_H + 80) {
          shot.dead = true;
        }
      }
      G.glacierRingShots = G.glacierRingShots.filter((shot) => !shot.dead);
    }

    if (G.glacierPhase === 'ringShots' && !G.glacierRingShots.length) {
      G.glacierPhase = null;
      if (G.boss) G.boss.attackTimer = Math.max(G.boss.attackTimer, 1.0);
    }
  }

  /* ---------------- 第四关：三把落剑与剑阵减伤护盾 ---------------- */
  function fireSwordVolley(sword, p) {
    const ox = sword.x;
    const oy = sword.y - SWORD_DRAW_H * 0.72;
    const base = Math.atan2((p.y + 2) - oy, p.x - ox);
    const count = 2 + Math.floor(Math.random() * 4); // 每次随机 2~5 发
    const spread = 0.18;
    for (let i = 0; i < count; i++) {
      const angle = base + (i - (count - 1) / 2) * spread;
      G.eShots.push(makeEnemyShot(ox, oy, angle, SWORD_BULLET_SPEED, SWORD_BULLET_DAMAGE, 7));
    }
    G.shake = Math.max(G.shake, 2);
  }

  function spawnFairySwords(spots) {
    G.fairySwords = [];
    for (const spot of spots || []) {
      G.fairySwords.push({
        x: spot.x,
        y: spot.y,
        state: 'falling',
        fallT: 0,
        age: 0,
        hp: SWORD_HP,
        maxHp: SWORD_HP,
        hitFlash: 0,
        fireTimer: SWORD_FIRE_DELAY_MIN + Math.random() * (SWORD_FIRE_DELAY_MAX - SWORD_FIRE_DELAY_MIN),
        dead: false,
      });
    }
    G.shake = Math.max(G.shake, 3);
  }

  function hitFairySword(shot) {
    for (const sword of G.fairySwords) {
      if (sword.state !== 'active' || sword.dead) continue;
      if (Math.abs(shot.x - sword.x) > SWORD_DRAW_W / 2 + shot.r) continue;
      if (shot.y < sword.y - SWORD_DRAW_H || shot.y > sword.y + 4) continue;
      sword.hp = Math.max(0, sword.hp - shot.damage);
      sword.hitFlash = 0.1;
      if (sword.hp <= 0) {
        sword.dead = true;
        G.shake = Math.max(G.shake, 3);
        // 一阶段的剑被击破时给自机回血；二阶段没有剑
        if (G.player && G.boss && G.boss.phase === 1) {
          G.player.hp = Math.min(G.player.maxHp, G.player.hp + SWORD_HEAL);
        }
      }
      return true;
    }
    return false;
  }

  function updateFairySwords(dt, b, p) {
    if (!isFairyStage || !G.fairySwords.length) return;
    const swords = G.fairySwords;
    for (const sword of swords) {
      if (sword.hitFlash > 0) sword.hitFlash = Math.max(0, sword.hitFlash - dt);
      if (sword.state === 'falling') {
        sword.fallT += dt;
        if (sword.fallT >= SWORD_FALL_TIME) {
          sword.state = 'active';
          sword.age = 0;
          G.shake = Math.max(G.shake, 5);
          if (
            p.invuln <= 0 &&
            Math.hypot(p.x - sword.x, (p.y + 2) - (sword.y - 16)) < SWORD_LAND_RADIUS + PLAYER_HIT_R
          ) {
            damagePlayer(SWORD_LAND_DAMAGE);
            if (G.mode !== 'playing' || G.fairySwords !== swords) return;
          }
        }
      } else {
        sword.age += dt;
        sword.fireTimer -= dt;
        if (sword.fireTimer <= 0) {
          fireSwordVolley(sword, p);
          sword.fireTimer = SWORD_FIRE_INTERVAL_MIN + Math.random() * (SWORD_FIRE_INTERVAL_MAX - SWORD_FIRE_INTERVAL_MIN);
        }
      }
    }
    G.fairySwords = G.fairySwords.filter((sword) => !sword.dead && sword.hp > 0);
    if (!G.fairySwords.length) {
      // 三把剑全部击破后进入空窗期：暂时不再落剑，改为随机落下光线
      G.swordCooldown = SWORD_COOLDOWN;
      G.beamSpawnTimer = 0.15;
      G.holyBeams = [];
    }
  }

  function startFairyPhase2(b, p) {
    b.hp = 0;
    b.hitFlash = 0;
    G.fairyPhaseShift = FAIRY_PHASE2_SHIFT_TIME;
    // 一阶段的特殊技能与残留弹幕全部清空，不延续到二阶段
    G.telegraph = null;
    G.ringBurst = null;
    G.eShots = [];
    G.pShots = [];
    G.fairySwords = [];
    G.swordCooldown = 0;
    G.holyBeams = [];
    G.holyBursts = [];
    G.beamSpawnTimer = 0;
    G.phase2Beams = [];
    G.phase2BeamShots = [];
    if (p) p.invuln = Math.max(p.invuln, 0.3);
    G.shake = Math.max(G.shake, 4);
  }

  function finishFairyPhase2(b, p) {
    b.phase = 2;
    const phase2Hp = currentStage.phase2Hp || currentStage.bossHp;
    b.maxHp = phase2Hp;
    b.hp = phase2Hp;
    b.attackTimer = 1.4;
    b.attackIndex = 0;
    b.moveTimer = 0.8;
    b.hitFlash = 0;
    G.fairyPhaseShift = 0;
    if (p) {
      // 进入二阶段时，自机血量和重生次数复原
      p.hp = p.maxHp;
      p.lives = PLAYER_LIVES;
      p.invuln = Math.max(p.invuln, 1.2);
      p.shootCd = 0;
    }
    applyFairyPhase2Ui();
    G.shake = Math.max(G.shake, 3);
    updateHud();
  }

  function spawnPhase2Beams(spots) {
    G.phase2Beams = [];
    G.phase2BeamShots = [];
    for (const spot of spots || []) {
      G.phase2Beams.push({
        x: spot.x,
        y: spot.y,
        state: 'falling',
        fallT: 0,
        age: 0,
        life: P2_BEAM_MOVE_TIME,
        angle: Math.random() * Math.PI * 2,
        speed: P2_BEAM_SPEED_MIN + Math.random() * (P2_BEAM_SPEED_MAX - P2_BEAM_SPEED_MIN),
        dirTimer: P2_BEAM_DIR_MIN + Math.random() * (P2_BEAM_DIR_MAX - P2_BEAM_DIR_MIN),
        fireTimer: P2_BEAM_FIRE_DELAY_MIN + Math.random() * (P2_BEAM_FIRE_DELAY_MAX - P2_BEAM_FIRE_DELAY_MIN),
        frameSeed: Math.floor(Math.random() * 36),
        dead: false,
      });
    }
    G.shake = Math.max(G.shake, 3);
  }

  function firePhase2BeamShots(beam) {
    // 以光线为中心，向四周环形散射一圈小光弹
    const ox = beam.x;
    const oy = beam.y;
    const offset = Math.random() * Math.PI * 2;
    for (let i = 0; i < P2_BEAM_RING_COUNT; i++) {
      const angle = offset + (i / P2_BEAM_RING_COUNT) * Math.PI * 2;
      G.phase2BeamShots.push({
        x: ox,
        y: oy,
        angle,
        age: 0,
        speed: P2_BEAM_SHOT_SPEED,
        life: P2_BEAM_SHOT_LIFE,
        r: P2_BEAM_SHOT_RADIUS,
        damage: P2_BEAM_SHOT_DAMAGE,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() * 2 - 1) * 1.4,
        dead: false,
      });
    }
  }

  function updatePhase2Beams(dt, p) {
    if (!isFairyStage || !G.phase2Beams.length) return;
    const beams = G.phase2Beams;
    for (const beam of beams) {
      if (beam.state === 'falling') {
        beam.fallT += dt;
        if (beam.fallT < P2_BEAM_FALL_TIME) continue;
        beam.state = 'active';
        beam.age = 0;
        G.shake = Math.max(G.shake, 4);
        if (
          p.invuln <= 0 &&
          Math.hypot(p.x - beam.x, (p.y + 2) - beam.y) < P2_BEAM_LAND_RADIUS + PLAYER_HIT_R
        ) {
          damagePlayer(P2_BEAM_LAND_DAMAGE);
          if (G.mode !== 'playing' || G.phase2Beams !== beams) return;
        }
        // 落地当帧就直接进入移动阶段，不额外停留
      }

      beam.age += dt;
      beam.life -= dt;
      beam.dirTimer -= dt;
      beam.fireTimer -= dt;

      if (beam.dirTimer <= 0) {
        beam.angle = Math.random() * Math.PI * 2;
        beam.speed = P2_BEAM_SPEED_MIN + Math.random() * (P2_BEAM_SPEED_MAX - P2_BEAM_SPEED_MIN);
        beam.dirTimer = P2_BEAM_DIR_MIN + Math.random() * (P2_BEAM_DIR_MAX - P2_BEAM_DIR_MIN);
      }

      let nx = beam.x + Math.cos(beam.angle) * beam.speed * dt;
      let ny = beam.y + Math.sin(beam.angle) * beam.speed * dt;
      if (nx < P2_BEAM_X_MIN) {
        nx = P2_BEAM_X_MIN;
        beam.angle = Math.PI - beam.angle;
      } else if (nx > P2_BEAM_X_MAX) {
        nx = P2_BEAM_X_MAX;
        beam.angle = Math.PI - beam.angle;
      }
      if (ny < P2_BEAM_Y_MIN) {
        ny = P2_BEAM_Y_MIN;
        beam.angle = -beam.angle;
      } else if (ny > P2_BEAM_Y_MAX) {
        ny = P2_BEAM_Y_MAX;
        beam.angle = -beam.angle;
      }
      beam.x = nx;
      beam.y = ny;

      if (beam.fireTimer <= 0) {
        firePhase2BeamShots(beam);
        beam.fireTimer = P2_BEAM_FIRE_INTERVAL_MIN + Math.random() * (P2_BEAM_FIRE_INTERVAL_MAX - P2_BEAM_FIRE_INTERVAL_MIN);
      }

      if (p.invuln <= 0) {
        // 移动中的光柱依然竖直，触碰判定也沿竖直方向
        const half = P2_BEAM_LEN / 2 - 10;
        const px = p.x;
        const py = p.y + 2;
        const closestY = clamp(py, beam.y - half, beam.y + half);
        if (Math.hypot(px - beam.x, py - closestY) < P2_BEAM_HIT_RADIUS + PLAYER_HIT_R) {
          damagePlayer(P2_BEAM_CONTACT_DAMAGE);
          if (G.mode !== 'playing' || G.phase2Beams !== beams) return;
        }
      }

      if (beam.life <= 0) beam.dead = true;
    }
    G.phase2Beams = G.phase2Beams.filter((beam) => !beam.dead);
  }

  function updatePhase2BeamShots(dt, p) {
    if (!isFairyStage || !G.phase2BeamShots.length) return;
    const shots = G.phase2BeamShots;
    for (const shot of shots) {
      shot.age += dt;
      shot.rot += shot.spin * dt;
      if (shot.age >= shot.life) {
        shot.dead = true;
        continue;
      }
      if (shot.age < P2_BEAM_SHOT_EMERGE_TIME) continue;
      const moveT = shot.age - P2_BEAM_SHOT_EMERGE_TIME;
      // 刚放出时速度更慢，之后缓慢加速到设定速度
      const ramp = Math.min(1, 0.35 + moveT * 0.9);
      shot.x += Math.cos(shot.angle) * shot.speed * ramp * dt;
      shot.y += Math.sin(shot.angle) * shot.speed * ramp * dt;
      if (shot.x < -30 || shot.x > ARENA_W + 30 || shot.y < -30 || shot.y > ARENA_H + 30) {
        shot.dead = true;
        continue;
      }
      if (p.invuln <= 0 && Math.hypot(shot.x - p.x, shot.y - (p.y + 2)) < shot.r + PLAYER_HIT_R) {
        shot.dead = true;
        damagePlayer(shot.damage);
        if (G.mode !== 'playing' || G.phase2BeamShots !== shots) return;
      }
    }
    G.phase2BeamShots = G.phase2BeamShots.filter((shot) => !shot.dead);
  }

  function spawnHolyBeam(p) {
    const x = clamp(p.x + (Math.random() * 2 - 1) * 210, PLAY.left + 36, PLAY.right - 36);
    const y = clamp(p.y + 2 + (Math.random() * 2 - 1) * 110, 340, 650);
    G.holyBeams.push({ x, y, state: 'warn', timer: SWORD_BEAM_WARN, age: 0, hit: false, dead: false });
  }

  function updateFairyBeams(dt, p) {
    if (!isFairyStage) return;
    if (G.swordCooldown > 0) {
      G.swordCooldown = Math.max(0, G.swordCooldown - dt);
      G.beamSpawnTimer -= dt;
      if (G.beamSpawnTimer <= 0 && G.swordCooldown > 0) {
        spawnHolyBeam(p);
        G.beamSpawnTimer = SWORD_BEAM_INTERVAL_MIN + Math.random() * (SWORD_BEAM_INTERVAL_MAX - SWORD_BEAM_INTERVAL_MIN);
      }
    }
    if (!G.holyBeams.length) return;
    const beams = G.holyBeams;
    for (const beam of beams) {
      const cy = beam.y - 16;
      if (beam.state === 'warn') {
        beam.timer -= dt;
        if (beam.timer <= 0) {
          beam.state = 'active';
          beam.age = 0;
          G.shake = Math.max(G.shake, 3);
          spawnHolyBeamBurst(beam.x, cy);
        }
      } else {
        beam.age += dt;
        if (beam.age >= SWORD_BEAM_TIME) beam.dead = true;
      }
      if (
        !beam.hit && !beam.dead && beam.state === 'active' &&
        p.invuln <= 0 &&
        Math.hypot(p.x - beam.x, (p.y + 2) - cy) < SWORD_BEAM_RADIUS + PLAYER_HIT_R
      ) {
        beam.hit = true;
        damagePlayer(SWORD_BEAM_DAMAGE);
        if (G.mode !== 'playing' || G.holyBeams !== beams) return;
      }
    }
    G.holyBeams = G.holyBeams.filter((beam) => !beam.dead);
  }

  function spawnHolyBeamBurst(x, y) {
    const count = SWORD_BEAM_BURST_COUNT;
    const offset = Math.random() * Math.PI * 2;
    for (let i = 0; i < count; i++) {
      const angle = offset + (i / count) * Math.PI * 2;
      G.holyBursts.push({
        ox: x,
        oy: y,
        x,
        y,
        angle,
        elapsed: 0,
        duration: SWORD_BEAM_BURST_TIME,
        distance: SWORD_BEAM_BURST_DISTANCE,
        r: SWORD_BEAM_BURST_RADIUS,
        damage: SWORD_BEAM_BURST_DAMAGE,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() * 2 - 1) * 2,
        dead: false,
      });
    }
  }

  function updateHolyBursts(dt, p) {
    if (!isFairyStage || !G.holyBursts.length) return;
    const bursts = G.holyBursts;
    for (const shot of bursts) {
      shot.elapsed += dt;
      const progress = clamp(shot.elapsed / shot.duration, 0, 1);
      // 缓出：刚炸开时快，之后逐渐减速
      const eased = 1 - Math.pow(1 - progress, 2.6);
      shot.x = shot.ox + Math.cos(shot.angle) * shot.distance * eased;
      shot.y = shot.oy + Math.sin(shot.angle) * shot.distance * eased;
      shot.rot += shot.spin * dt;
      if (progress >= 1) {
        shot.dead = true;
        continue;
      }
      if (p.invuln <= 0 && Math.hypot(shot.x - p.x, shot.y - (p.y + 2)) < shot.r + PLAYER_HIT_R) {
        shot.dead = true;
        damagePlayer(shot.damage);
        if (G.mode !== 'playing' || G.holyBursts !== bursts) return;
      }
    }
    G.holyBursts = G.holyBursts.filter((shot) => !shot.dead);
  }

  /* ---------------- 第二关：火龙扫射 ---------------- */
  function updateDragonAttack(dt, b) {
    // 余烬存在期间，火龙不会再次发起扫射
    if (G.emberField) return;
    const tg = G.telegraph;
    if (tg) {
      tg.timer -= dt;
      if (tg.timer <= 0 && tg.type === 'dragon') {
        G.dragon = {
          laneY: tg.laneY,
          dir: tg.dir,
          x: tg.dir > 0 ? -DRAGON_DRAW_W * 0.35 : ARENA_W + DRAGON_DRAW_W * 0.35,
          anim: 0,
        };
        G.telegraph = null;
        G.shake = Math.max(G.shake, 2);
      }
      return;
    }
    if (G.dragon) return;

    b.attackTimer -= dt;
    if (b.attackTimer > 0) return;
    b.attackIndex += 1;
    G.telegraph = {
      type: 'dragon',
      timer: DRAGON_WARN,
      warn: DRAGON_WARN,
      laneY: 385 + Math.random() * 215,
      dir: Math.random() < 0.5 ? 1 : -1,
    };
  }

  function updateDragonFlight(dt, p) {
    const d = G.dragon;
    if (!d) return;
    d.x += d.dir * DRAGON_SPEED * dt;
    d.anim += dt;
    const half = DRAGON_LANE_H / 2;

    // 龙前方火焰喷射区域会伤到玩家
    if (p && p.invuln <= 0) {
      const inLane = Math.abs((p.y + 2) - d.laneY) <= half - 8;
      const rel = (p.x - d.x) * d.dir;
      if (inLane && rel > -70 && rel < DRAGON_BREATH_LEN + 40) damagePlayer(DRAGON_DAMAGE);
    }

    // 从龙出现开始：龙尾扫过的整条通道立即变成余烬，踩到持续掉血
    if (p) {
      const tailX = d.x - d.dir * DRAGON_DRAW_W * 0.46;
      const inLane = Math.abs((p.y + 2) - d.laneY) <= half - 2;
      const revealed = d.dir > 0 ? p.x <= tailX : p.x >= tailX;
      tickEmberDamage(dt, inLane && revealed);
      if (G.mode !== 'playing' || G.dragon !== d) return;
    }

    if ((d.dir > 0 && d.x > ARENA_W + 190) || (d.dir < 0 && d.x < -190)) {
      G.dragon = null;
      // 整条攻击通道都已转化为余烬，并继续燃烧更久
      G.emberField = createEmberField(d.laneY, d.dir);
      G.emberTick = 0.12;
      G.fireballTimer = 0.18;
      if (G.boss) G.boss.attackTimer = 0.8;
    }
  }

  /* ---------------- 第二关：随机火焰斩击 ---------------- */
  function spawnFlameSlashGroup() {
    const inset = FLAME_HIT_R + 30;
    const underHalf = G.boss && G.boss.hp <= G.boss.maxHp * 0.5;
    const count = underHalf ? 2 : 1;
    for (let n = 0; n < count; n++) {
      let x = 0;
      let y = 0;
      for (let tries = 0; tries < 12; tries++) {
        x = PLAY.left + inset + Math.random() * (PLAY.right - PLAY.left - inset * 2);
        y = PLAY.top + inset + Math.random() * (PLAY.bottom - PLAY.top - inset * 2);
        if (!G.flames.some((f) => Math.hypot(f.x - x, f.y - y) < FLAME_HIT_R * 2.6)) break;
      }
      G.flames.push({
        x, y,
        phase: 'warn',
        timer: FLAME_WARN,
        warn: FLAME_WARN,
        anim: 0,
        rot: Math.random() * Math.PI * 2,
      });
    }
  }

  function updateFlameSlashes(dt, p) {
    // 余烬消失前最后 2 秒是火球阶段，期间不生成新的火焰斩击
    const fireballPhase = G.emberField && G.emberField.time > 0 && G.emberField.time <= FIREBALL_WINDOW;
    if (!fireballPhase) {
      G.flameTimer -= dt;
      if (G.flameTimer <= 0) {
        spawnFlameSlashGroup();
        const underHalf = G.boss && G.boss.hp <= G.boss.maxHp * 0.5;
        G.flameTimer = (underHalf ? 1.5 : 2.1) + Math.random() * 1.2;
      }
    }

    for (const f of G.flames) {
      if (f.phase === 'warn') {
        f.timer -= dt;
        if (f.timer <= 0) {
          f.phase = 'active';
          f.anim = 0;
          G.shake = Math.max(G.shake, 2);
        }
      } else {
        f.anim += dt;
        if (f.anim <= FLAME_TOTAL && p && p.invuln <= 0 &&
            Math.hypot(p.x - f.x, (p.y + 2) - f.y) < FLAME_HIT_R) {
          damagePlayer(FLAME_DAMAGE);
        }
      }
    }
    G.flames = G.flames.filter((f) => f.phase === 'warn' || f.anim < FLAME_TOTAL);
  }

  /* ---------------- 第二关：余烬与天降火球 ---------------- */
  function createEmberField(laneY, dir) {
    return { laneY, dir, time: EMBER_LIFE, maxTime: EMBER_LIFE };
  }

  // 踩到余烬：每 EMBER_TICK 秒掉 2 滴，无视普通受击无敌
  function tickEmberDamage(dt, touching) {
    if (touching) {
      G.emberTick -= dt;
      if (G.emberTick <= 0) {
        G.emberTick = EMBER_TICK;
        damagePlayer(EMBER_DAMAGE, true);
      }
    } else {
      G.emberTick = Math.min(G.emberTick, 0.12);
    }
  }

  function spawnFireball() {
    let x = 0;
    let y = 0;
    for (let tries = 0; tries < 10; tries++) {
      x = PLAY.left + 30 + Math.random() * (PLAY.right - PLAY.left - 60);
      y = PLAY.top + 24 + Math.random() * (PLAY.bottom - PLAY.top - 40);
      if (!G.fireballs.some((b) => !b.landed && Math.hypot(b.x - x, b.y - y) < FIREBALL_RADIUS * 2)) break;
    }
    G.fireballs.push({
      x, y,
      t: 0,
      fall: FIREBALL_FALL,
      landed: false,
      impact: 0,
    });
  }

  function updateEmberField(dt, p) {
    const field = G.emberField;
    if (!field) return;
    field.time = Math.max(0, field.time - dt);

    if (field.time > 0) {
      const inLane = Math.abs((p.y + 2) - field.laneY) <= DRAGON_LANE_H / 2 - 2;
      tickEmberDamage(dt, inLane);
      if (G.mode !== 'playing' || G.emberField !== field) return;
    }

    // 余烬消失前的最后 2 秒：火龙不会攻击，天上开始随机掉落火球
    if (field.time > 0 && field.time <= FIREBALL_WINDOW) {
      G.fireballTimer -= dt;
      if (G.fireballTimer <= 0) {
        if (field.time > 0.35) spawnFireball();
        G.fireballTimer = FIREBALL_SPAWN_MIN + Math.random() * (FIREBALL_SPAWN_MAX - FIREBALL_SPAWN_MIN);
      }
    }

    if (field.time <= 0) {
      G.emberField = null;
      G.emberTick = 0.12;
      if (G.boss) G.boss.attackTimer = 0.8;
    }
  }

  function updateFireballs(dt, p) {
    for (const b of G.fireballs) {
      if (b.landed) {
        b.impact -= dt;
        if (b.impact <= 0) b.dead = true;
        continue;
      }
      b.t += dt;
      if (b.t >= b.fall) {
        b.landed = true;
        b.impact = 0.16;
        G.shake = Math.max(G.shake, 3);
        if (p && p.invuln <= 0 && Math.hypot(p.x - b.x, (p.y + 2) - b.y) < FIREBALL_RADIUS) {
          damagePlayer(FIREBALL_DAMAGE);
        }
      }
    }
    G.fireballs = G.fireballs.filter((b) => !b.dead);
  }

  /* ---------------- 第二关：炎铠斩击弹幕 ---------------- */
  function spawnBossSlash(b, angle) {
    const ox = b.x + Math.cos(angle) * 34;
    const oy = b.y + b.bob + 6 + Math.sin(angle) * 34;
    G.slashShots.push({
      x: ox,
      y: oy,
      vx: Math.cos(angle) * SLASH_SHOT_SPEED,
      vy: Math.sin(angle) * SLASH_SHOT_SPEED,
      angle,
      traveled: 0,
      split: false,
      damage: SLASH_SHOT_DAMAGE,
      radius: SLASH_SHOT_RADIUS,
      life: 3.2,
      h: SLASH_SHOT_H,
    });
  }

  function splitBossSlash(s) {
    const underHalf = G.boss && G.boss.hp <= G.boss.maxHp * 0.5;
    const count = underHalf ? 7 : 5;
    const step = SLASH_SHARD_SPREAD / (count - 1);
    for (let i = 0; i < count; i++) {
      const angle = s.angle - SLASH_SHARD_SPREAD / 2 + step * i + (Math.random() - 0.5) * 0.08;
      G.slashShots.push({
        x: s.x,
        y: s.y,
        vx: Math.cos(angle) * SLASH_SHARD_SPEED,
        vy: Math.sin(angle) * SLASH_SHARD_SPEED,
        angle,
        traveled: 0,
        split: true,
        damage: SLASH_SHARD_DAMAGE,
        radius: SLASH_SHARD_RADIUS,
        life: SLASH_SHARD_LIFE,
        h: SLASH_SHARD_H,
      });
    }
    G.shake = Math.max(G.shake, 3);
  }

  function updateBossSlashAttack(dt, b, p) {
    const fireballPhase = G.emberField && G.emberField.time > 0 && G.emberField.time <= FIREBALL_WINDOW;

    if (G.bossSlashWarn) {
      const w = G.bossSlashWarn;
      w.timer -= dt;
      if (w.timer <= 0) {
        spawnBossSlash(b, w.angle);
        G.bossSlashWarn = null;
        G.slashTimer = SLASH_SHOT_COOLDOWN_MIN + Math.random() * (SLASH_SHOT_COOLDOWN_MAX - SLASH_SHOT_COOLDOWN_MIN);
      }
    } else {
      const blocked = Boolean(G.dragon) || Boolean(G.telegraph) || fireballPhase;
      if (!blocked) {
        G.slashTimer -= dt;
        if (G.slashTimer <= 0) {
          const ox = b.x;
          const oy = b.y + b.bob + 6;
          G.bossSlashWarn = {
            timer: SLASH_SHOT_WARN,
            warn: SLASH_SHOT_WARN,
            angle: Math.atan2((p.y + 2) - oy, p.x - ox),
          };
        }
      }
    }

    for (const s of G.slashShots) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.traveled += Math.hypot(s.vx, s.vy) * dt;
      s.life -= dt;

      if (p.invuln <= 0 && Math.hypot(s.x - p.x, s.y - (p.y + 2)) < s.radius + PLAYER_HIT_R) {
        damagePlayer(s.damage);
        if (G.mode !== 'playing') return;
      }

      if (!s.split && s.traveled >= SLASH_SHOT_SPLIT_DIST) {
        splitBossSlash(s);
        s.dead = true;
        continue;
      }
      if (s.life <= 0 || s.x < -70 || s.x > ARENA_W + 70 || s.y < -70 || s.y > ARENA_H + 70) {
        s.dead = true;
      }
    }
    G.slashShots = G.slashShots.filter((s) => !s.dead);
  }

  /* ---------------- 伤害结算 ---------------- */
  function damagePlayer(amount, ignoreInvuln) {
    const p = G.player;
    if (G.mode !== 'playing') return;
    if (p.invuln > 0 && !ignoreInvuln) return;

    p.hp = Math.max(0, p.hp - amount);
    if (!ignoreInvuln) p.invuln = 1.25;
    G.shake = Math.max(G.shake, ignoreInvuln ? 2 : 9);

    if (p.hp <= 0) {
      p.lives -= 1;
      G.eShots = [];
      G.telegraph = null;
      G.ringBurst = null;
      G.wolfCharge = null;
      G.dragon = null;
      G.flames = [];
      G.flameTimer = 1.6;
      G.emberField = null;
      G.emberTick = 0.12;
      G.fireballs = [];
      G.fireballTimer = 0.2;
      G.bossSlashWarn = null;
      G.slashShots = [];
      G.slashTimer = 1.8;
      G.iceWall = null;
      G.iceHeads = [];
      G.iceTrails = [];
      G.freezeTimer = 0;
      G.freezeImmune = 0;
      G.glacierSpikes = [];
      G.glacierArrows = [];
      G.glacierRingShots = [];
      G.glacierRingTimer = 0;
      G.glacierPhase = null;
      G.fairySwords = [];
      G.swordCooldown = 0;
      G.holyBeams = [];
      G.holyBursts = [];
      G.beamSpawnTimer = 0;
      G.fairyPhaseShift = 0;
      G.phase2Beams = [];
      G.phase2BeamShots = [];
      G.morganaGrid = null;
      G.morganaReflectedShots = [];
      G.morganaTeleportFx = [];
      G.morganaSkeletons = [];
      G.morganaSkeletonWarn = null;
      G.morganaClones = [];
      G.morganaCloneWarn = null;

      if (p.lives <= 0) {
        updateHud();
        endBattle(false);
        return;
      }

      // 复活
      p.hp = p.maxHp;
      p.x = 640;
      p.y = 590;
      p.invuln = 2.4;
      if (G.boss) G.boss.attackTimer = 1.6;
      if (isMorganaStage && G.boss) {
        G.boss.gunTimer = 1.2;
        G.boss.gridTimer = Math.max(G.boss.gridTimer || 0, 5.0);
        G.boss.skeletonTimer = Math.max(G.boss.skeletonTimer || 0, 4.5);
        G.boss.cloneTimer = Math.max(G.boss.cloneTimer || 0, 4.5);
        G.boss.teleportTimer = Math.max(G.boss.teleportTimer || 0, 1.5);
      }
    }

    updateHud();
  }

  /* ---------------- 主更新 ---------------- */
  function updatePlaying(dt) {
    G.time += dt;
    const p = G.player;
    const b = G.boss;

    // 八方向移动
    let dx = 0;
    let dy = 0;
    if (G.keys.has('KeyA') || G.keys.has('ArrowLeft')) dx -= 1;
    if (G.keys.has('KeyD') || G.keys.has('ArrowRight')) dx += 1;
    if (G.keys.has('KeyW') || G.keys.has('ArrowUp')) dy -= 1;
    if (G.keys.has('KeyS') || G.keys.has('ArrowDown')) dy += 1;
    if (G.touch.active) {
      dx += G.touch.x;
      dy += G.touch.y;
    }

    // 踩到冰焰被冻结时无法移动
    if (G.freezeTimer > 0) {
      dx = 0;
      dy = 0;
    }

    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      if (len > 0.001) {
        p.x = clamp(p.x + (dx / len) * PLAYER_SPEED * dt, PLAY.left, PLAY.right);
        p.y = clamp(p.y + (dy / len) * PLAYER_SPEED * dt, PLAY.top, PLAY.bottom);
      }
    }
    if (G.iceWall && p.y < ICE_WALL_PLAYER_Y) p.y = ICE_WALL_PLAYER_Y;
    // 朝向：向上转身（背视），向下转身（正视），左右保持当前朝向
    if (dy < -0.2) p.faceUp = true;
    else if (dy > 0.2) p.faceUp = false;

    // 计时器
    if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
    if (p.shootCd > 0) p.shootCd -= dt;
    if (b.hitFlash > 0) b.hitFlash = Math.max(0, b.hitFlash - dt);
    if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 30);
    b.bob = Math.sin(G.time * 1.4) * 7;

    // 一阶段被击破后的法阵转场：暂停首领攻击与自机射击，等待法阵结束
    if (G.fairyPhaseShift > 0) {
      G.fairyPhaseShift = Math.max(0, G.fairyPhaseShift - dt);
      if (G.fairyPhaseShift <= 0) finishFairyPhase2(b, p);
      updateHud();
      return;
    }

    // 首领移动（摩根娜不连续移动，改为随机瞬移）
    if (!isMorganaStage) updateBossMovement(dt, b);

    // 斩击：只朝正前方（背视朝上，正视朝下）
    // 被冻结时既不能移动也不能攻击
    const shooting = G.freezeTimer <= 0 && (G.keys.has('KeyJ') || G.keys.has('Space') || G.touch.shooting);
    if (shooting && p.shootCd <= 0) {
      p.shootCd = SHOT_COOLDOWN;
      const dir = p.faceUp ? -1 : 1;
      G.pShots.push({
        x: p.x,
        y: p.y + dir * 36,
        vx: 0,
        vy: dir * SHOT_SPEED,
        r: SHOT_RADIUS,
        damage: SHOT_DAMAGE,
        life: 1.5,
        dir,
      });
    }

    // 玩家弹幕
    for (const s of G.pShots) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0 || s.x < -30 || s.x > ARENA_W + 30 || s.y < -30 || s.y > ARENA_H + 30) {
        s.dead = true;
        continue;
      }
      // 第五关：玩家的斩击碰到摩根娜的光线会被弹开反噬
      if (isMorganaStage && touchMorganaGrid(s.x, s.y, s.r)) {
        s.dead = true;
        spawnMorganaReflectedShot(s.x, s.y, p);
        continue;
      }
      // 三排冰墙：先打穿正前方这一列的三块冰砖，斩击才能继续打到 Boss
      if (hitIceWall(s.x, s.y)) {
        s.dead = true;
        continue;
      }
      // 第四关的剑有独立血量，先于 Boss 被斩击命中
      if (isFairyStage && hitFairySword(s)) {
        s.dead = true;
        continue;
      }
      const ty = b.y + b.bob + 6;
      if (Math.hypot(s.x - b.x, s.y - ty) < BOSS_HIT_R + s.r) {
        s.dead = true;
        if (isMorganaStage) {
          // 最终生存战：摩根娜不会掉血，攻击只会被她的黑魔法吞掉
          b.hitFlash = 0.1;
        } else {
          const shielded = isFairyStage && G.fairySwords.length > 0;
          const damage = shielded ? Math.max(1, Math.round(s.damage * SWORD_SHIELD_FACTOR)) : s.damage;
          b.hp = Math.max(0, b.hp - damage);
          b.hitFlash = 0.1;
        }
      }
    }
    G.pShots = G.pShots.filter((s) => !s.dead);

    if (b.hp <= 0) {
      if (isFairyStage && b.phase === 1) {
        startFairyMidStory(b, p);
        updateHud();
        return;
      }
      updateHud();
      endBattle(true);
      return;
    }

    if (isDragonStage) {
      updateDragonAttack(dt, b, p);
      updateDragonFlight(dt, p);
      updateFlameSlashes(dt, p);
      updateEmberField(dt, p);
      updateFireballs(dt, p);
      updateBossSlashAttack(dt, b, p);
    } else if (isMorganaStage) {
      updateMorgana(dt, b, p);
    } else {
      updateBossAttack(dt, b, p);
      updateWolfCharge(dt);
      if (isRematch) {
        updateIceWall(dt, p);
        updateIceHeads(dt, p);
        if (G.mode === 'playing') updateGlacier(dt, b, p);
        if (G.mode === 'playing') updateIceFreeze(dt, p);
      }
      if (isFairyStage) {
        updateFairySwords(dt, b, p);
        if (G.mode === 'playing') updateFairyBeams(dt, p);
        if (G.mode === 'playing') updateHolyBursts(dt, p);
        if (G.mode === 'playing') updatePhase2Beams(dt, p);
        if (G.mode === 'playing') updatePhase2BeamShots(dt, p);
      }
    }
    if (G.mode !== 'playing') return;

    if (isMorganaStage) {
      G.surviveTimer = Math.max(0, G.surviveTimer - dt);
      if (G.surviveTimer <= 0) {
        updateHud();
        endBattle(true);
        return;
      }
    }

    // 首领弹幕
    for (const s of G.eShots) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.rot += s.spin * dt;
      s.life -= dt;
      if (s.life <= 0 || s.x < -40 || s.x > ARENA_W + 40 || s.y < -40 || s.y > ARENA_H + 40) {
        s.dead = true;
        continue;
      }
      if (p.invuln <= 0 && Math.hypot(s.x - p.x, s.y - (p.y + 2)) < s.r + PLAYER_HIT_R) {
        s.dead = true;
        damagePlayer(s.damage);
        if (G.mode !== 'playing') break;
      }
    }
    G.eShots = G.eShots.filter((s) => !s.dead);
    if (G.mode !== 'playing') return;

    updateHud();
  }

  function updateSnow(dt) {
    G.snowClock += dt;
    const t = G.snowClock;
    for (const f of G.snow) {
      f.y += f.vy * dt;
      f.x += Math.sin(t * f.swaySpeed + f.phase) * f.swayAmp * dt;
      if (f.y > ARENA_H + 4) {
        f.y = -4;
        f.x = Math.random() * ARENA_W;
      }
      if (f.x < -6) f.x = ARENA_W + 4;
      else if (f.x > ARENA_W + 6) f.x = -4;
    }
  }

  /* ---------------- 绘制 ---------------- */
  function buildArenaLayer() {
    const layer = document.createElement('canvas');
    layer.width = ARENA_W;
    layer.height = ARENA_H;
    const c = layer.getContext('2d');

    const bg = images.arena;
    if (bg) {
      c.imageSmoothingEnabled = !isDragonStage;
      c.drawImage(bg, 0, 0, ARENA_W, ARENA_H);

      // 每关使用各自的遮罩浓度：第一关夜色、第二关偏亮、第三关石门小径
      const overlay = currentStage.overlay != null ? currentStage.overlay : (isDragonStage ? 0.28 : 0.46);
      c.fillStyle = isDragonStage
        ? `rgba(8, 14, 28, ${overlay})`
        : `rgba(8, 18, 44, ${overlay})`;
      c.fillRect(0, 0, ARENA_W, ARENA_H);

      // 顶部渐暗，衬出 Boss 血条与头像
      const topShade = c.createLinearGradient(0, 0, 0, 130);
      topShade.addColorStop(0, 'rgba(3, 8, 22, .55)');
      topShade.addColorStop(1, 'rgba(3, 8, 22, 0)');
      c.fillStyle = topShade;
      c.fillRect(0, 0, ARENA_W, 130);
    } else {
      const sky = c.createLinearGradient(0, 0, 0, ARENA_H);
      sky.addColorStop(0, '#0a1736');
      sky.addColorStop(0.5, '#1c335f');
      sky.addColorStop(1, '#122345');
      c.fillStyle = sky;
      c.fillRect(0, 0, ARENA_W, ARENA_H);
    }

    // 场地椭圆线（低对比度，提示活动范围）
    c.strokeStyle = 'rgba(180, 210, 255, .16)';
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(640, 520, 620, 300, 0, 0, Math.PI * 2);
    c.stroke();

    // 四角标记
    c.strokeStyle = 'rgba(246, 202, 96, .35)';
    c.lineWidth = 3;
    const corners = [
      [26, 26, 1, 1],
      [ARENA_W - 26, 26, -1, 1],
      [26, ARENA_H - 26, 1, -1],
      [ARENA_W - 26, ARENA_H - 26, -1, -1],
    ];
    for (const [x, y, sx, sy] of corners) {
      c.beginPath();
      c.moveTo(x + sx * 26, y);
      c.lineTo(x, y);
      c.lineTo(x, y + sy * 26);
      c.stroke();
    }
    return layer;
  }

  function drawArena() {
    // 静态地图、遮罩、场地线一次性预渲染，每帧只贴一张图
    if (!layerCache.arena || layerCache.arenaSource !== images.arena) {
      layerCache.arena = buildArenaLayer();
      layerCache.arenaSource = images.arena;
    }
    ctx.imageSmoothingEnabled = !isDragonStage;
    ctx.drawImage(layerCache.arena, 0, 0);
  }

  function drawSnow() {
    // 第一关是雪花，第二关是飘落的火星；一次性批量绘制所有圆点
    if (!G.snow.length) return;
    ctx.fillStyle = isDragonStage
      ? 'rgba(255, 170, 90, .52)'
      : (isFairyStage ? 'rgba(255, 222, 186, .38)' : 'rgba(225, 240, 255, .52)');
    ctx.beginPath();
    for (const f of G.snow) {
      ctx.moveTo(f.x + f.r, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  function drawTelegraph() {
    const tg = G.telegraph;
    if (!tg || !G.boss) return;

    const b = G.boss;
    const ox = b.x;
    const oy = b.y + b.bob + BOSS_MUZZLE_OFFSET;
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 110);

    ctx.save();
    if (tg.type === 'wolf') {
      drawWolfLane(tg.laneX, tg.dir, 1);
      ctx.restore();
      return;
    }
    if (tg.type === 'dragon') {
      drawDragonLane(tg.laneY, tg.dir, 1);
      ctx.restore();
      return;
    }
    if (tg.type === 'iceWall') {
      drawIceWallTelegraph(pulse);
      ctx.restore();
      return;
    }
    if (tg.type === 'wolfHeads') {
      drawWolfHeadsTelegraph(tg, pulse);
      ctx.restore();
      return;
    }
    if (tg.type === 'glacier') {
      drawGlacierTelegraph(tg, pulse);
      ctx.restore();
      return;
    }
    if (tg.type === 'swords') {
      drawSwordsTelegraph(tg, pulse);
      ctx.restore();
      return;
    }
    if (tg.type === 'phase2Beams') {
      drawPhase2BeamTelegraph(tg, pulse);
      ctx.restore();
      return;
    }

    if (tg.type === 'ring') {
      const progress = 1 - tg.timer / tg.warn;
      ctx.setLineDash([10, 12]);
      ctx.strokeStyle = `rgba(255, 96, 84, ${(0.45 + 0.28 * pulse).toFixed(3)})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(ox, oy, 62 + progress * 70, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([]);
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2 + 0.12;
        const x1 = ox + Math.cos(a) * 122;
        const y1 = oy + Math.sin(a) * 122;
        ctx.strokeStyle = `rgba(255, 136, 118, ${(0.5 + 0.3 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x1 + Math.cos(a) * 26, y1 + Math.sin(a) * 26);
        ctx.stroke();
      }
    } else {
      const len = 1000;
      ctx.setLineDash([12, 10]);
      ctx.lineDashOffset = -performance.now() / 40;
      ctx.lineWidth = 2;
      for (const off of tg.offsets) {
        const a = tg.angle + off;
        const x2 = ox + Math.cos(a) * len;
        const y2 = oy + Math.sin(a) * len;
        const grad = ctx.createLinearGradient(ox, oy, x2, y2);
        grad.addColorStop(0, 'rgba(255, 110, 96, .08)');
        grad.addColorStop(0.35, `rgba(255, 104, 90, ${(0.5 + 0.24 * pulse).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 104, 90, 0)');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawWolfLane(laneX, dir, intensity) {
    const half = WOLF_LANE_WIDTH / 2;
    const x0 = laneX - half;
    const x1 = laneX + half;
    const t = performance.now();
    const pulse = 0.5 + 0.5 * Math.sin(t / 110);
    const a = intensity * (0.55 + 0.35 * pulse);

    ctx.save();
    const fill = ctx.createLinearGradient(x0, 0, x1, 0);
    fill.addColorStop(0, `rgba(255, 86, 76, ${(0.04 * intensity).toFixed(3)})`);
    fill.addColorStop(0.5, `rgba(255, 96, 84, ${(0.15 * intensity * (0.7 + 0.3 * pulse)).toFixed(3)})`);
    fill.addColorStop(1, `rgba(255, 86, 76, ${(0.04 * intensity).toFixed(3)})`);
    ctx.fillStyle = fill;
    ctx.fillRect(x0, 0, WOLF_LANE_WIDTH, ARENA_H);

    ctx.strokeStyle = `rgba(255, 108, 94, ${(0.72 * a).toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([14, 12]);
    ctx.lineDashOffset = -(t / 30);
    ctx.beginPath();
    ctx.moveTo(x0, 0);
    ctx.lineTo(x0, ARENA_H);
    ctx.moveTo(x1, 0);
    ctx.lineTo(x1, ARENA_H);
    ctx.stroke();
    ctx.setLineDash([]);

    // 冲击方向箭头
    const spacing = 120;
    const shift = ((t / 1000) * 170) % spacing;
    ctx.fillStyle = `rgba(255, 140, 120, ${(0.44 * a).toFixed(3)})`;
    for (let y = -spacing; y < ARENA_H + spacing; y += spacing) {
      const cy = dir > 0 ? y + shift : y - shift;
      const s = 15;
      ctx.beginPath();
      if (dir > 0) {
        ctx.moveTo(laneX, cy + s);
        ctx.lineTo(laneX - s, cy - s * 0.45);
        ctx.lineTo(laneX + s, cy - s * 0.45);
      } else {
        ctx.moveTo(laneX, cy - s);
        ctx.lineTo(laneX - s, cy + s * 0.45);
        ctx.lineTo(laneX + s, cy + s * 0.45);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawDragonLane(laneY, dir, intensity) {
    const half = DRAGON_LANE_H / 2;
    const y0 = laneY - half;
    const y1 = laneY + half;
    const t = performance.now();
    const pulse = 0.5 + 0.5 * Math.sin(t / 110);
    const a = intensity * (0.55 + 0.35 * pulse);

    ctx.save();
    const fill = ctx.createLinearGradient(0, y0, 0, y1);
    fill.addColorStop(0, `rgba(255, 80, 70, ${(0.07 * intensity).toFixed(3)})`);
    fill.addColorStop(0.5, `rgba(255, 92, 80, ${(0.26 * intensity * (0.72 + 0.28 * pulse)).toFixed(3)})`);
    fill.addColorStop(1, `rgba(255, 80, 70, ${(0.07 * intensity).toFixed(3)})`);
    ctx.fillStyle = fill;
    ctx.fillRect(0, y0, ARENA_W, DRAGON_LANE_H);

    ctx.strokeStyle = `rgba(255, 96, 84, ${(0.98 * a).toFixed(3)})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 12]);
    ctx.lineDashOffset = -(t / 30);
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.lineTo(ARENA_W, y0);
    ctx.moveTo(0, y1);
    ctx.lineTo(ARENA_W, y1);
    ctx.stroke();
    ctx.setLineDash([]);

    // 横向扫射方向箭头
    const spacing = 130;
    const shift = ((t / 1000) * 170) % spacing;
    ctx.fillStyle = `rgba(255, 160, 140, ${(0.72 * a).toFixed(3)})`;
    for (let x = -spacing; x < ARENA_W + spacing; x += spacing) {
      const cx = dir > 0 ? x + shift : x - shift;
      const s = 15;
      ctx.beginPath();
      if (dir > 0) {
        ctx.moveTo(cx + s, laneY);
        ctx.lineTo(cx - s * 0.45, laneY - s);
        ctx.lineTo(cx - s * 0.45, laneY + s);
      } else {
        ctx.moveTo(cx - s, laneY);
        ctx.lineTo(cx + s * 0.45, laneY - s);
        ctx.lineTo(cx + s * 0.45, laneY + s);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawDragon() {
    const d = G.dragon;
    if (!d) return;
    const half = DRAGON_LANE_H / 2;
    const t = performance.now();
    const flicker = 0.78 + 0.22 * Math.sin(t / 55);
    const img = images.dragon;

    ctx.save();
    // 已扫过的火焰尾迹
    const trailTop = d.laneY - half * 0.62;
    const trailH = half * 1.24;
    if (d.dir > 0) {
      const trail = ctx.createLinearGradient(0, 0, Math.max(1, d.x), 0);
      trail.addColorStop(0, 'rgba(255, 110, 36, 0)');
      trail.addColorStop(1, `rgba(255, 128, 48, ${(0.24 * flicker).toFixed(3)})`);
      ctx.fillStyle = trail;
      ctx.fillRect(0, trailTop, Math.max(0, d.x) + DRAGON_DRAW_W * 0.2, trailH);
    } else {
      const trail = ctx.createLinearGradient(d.x, 0, ARENA_W, 0);
      trail.addColorStop(0, `rgba(255, 128, 48, ${(0.24 * flicker).toFixed(3)})`);
      trail.addColorStop(1, 'rgba(255, 110, 36, 0)');
      ctx.fillStyle = trail;
      ctx.fillRect(d.x - DRAGON_DRAW_W * 0.2, trailTop, Math.max(0, ARENA_W - d.x) + DRAGON_DRAW_W * 0.2, trailH);
    }

    // 龙前方火焰喷吐
    const mouthX = d.x + d.dir * DRAGON_DRAW_W * 0.22;
    const reach = DRAGON_BREATH_LEN + 40;
    const tipX = mouthX + d.dir * reach;
    const fan = ctx.createLinearGradient(mouthX, 0, tipX, 0);
    fan.addColorStop(0, `rgba(255, 250, 195, ${(0.92 * flicker).toFixed(3)})`);
    fan.addColorStop(0.3, `rgba(255, 175, 62, ${(0.76 * flicker).toFixed(3)})`);
    fan.addColorStop(1, 'rgba(255, 76, 28, 0)');
    ctx.fillStyle = fan;
    ctx.beginPath();
    ctx.moveTo(mouthX, d.laneY - DRAGON_LANE_H * 0.1);
    ctx.lineTo(tipX, d.laneY - half * 0.8);
    ctx.lineTo(tipX, d.laneY + half * 0.8);
    ctx.lineTo(mouthX, d.laneY + DRAGON_LANE_H * 0.1);
    ctx.closePath();
    ctx.fill();

    const tipX2 = mouthX + d.dir * reach * 0.55;
    const core = ctx.createLinearGradient(mouthX, 0, tipX2, 0);
    core.addColorStop(0, `rgba(255, 255, 224, ${(0.9 * flicker).toFixed(3)})`);
    core.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.moveTo(mouthX, d.laneY - DRAGON_LANE_H * 0.035);
    ctx.lineTo(tipX2, d.laneY - half * 0.32);
    ctx.lineTo(tipX2, d.laneY + half * 0.32);
    ctx.lineTo(mouthX, d.laneY + DRAGON_LANE_H * 0.035);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 火龙精灵（素材面向左，向右飞时水平翻转）
    ctx.save();
    ctx.translate(d.x, d.laneY + Math.sin(d.anim * 10) * 3);
    if (d.dir > 0) ctx.scale(-1, 1);
    ctx.imageSmoothingEnabled = false;
    if (img) {
      const fw = img.width / 12;
      const fh = img.height / 8;
      const frame = Math.floor(d.anim * 12) % 3;
      ctx.drawImage(img, frame * fw, DRAGON_ROW * fh, fw, fh, -DRAGON_DRAW_W / 2, -DRAGON_DRAW_H / 2, DRAGON_DRAW_W, DRAGON_DRAW_H);
    } else {
      ctx.fillStyle = '#c0392b';
      ctx.beginPath();
      ctx.ellipse(0, 0, DRAGON_DRAW_W / 2.4, DRAGON_DRAW_H / 2.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function flameFrameAt(t) {
    let acc = 0;
    for (let i = 0; i < FLAME_FRAMES; i++) {
      acc += FLAME_DURATIONS[i];
      if (t < acc) return i;
    }
    return FLAME_FRAMES - 1;
  }

  function drawFlameWarnings() {
    if (!G.flames || !G.flames.length) return;
    const now = performance.now();
    const pulse = 0.5 + 0.5 * Math.sin(now / 100);
    for (const f of G.flames) {
      if (f.phase !== 'warn') continue;
      const progress = 1 - f.timer / f.warn;
      ctx.save();
      const grad = ctx.createRadialGradient(f.x, f.y, FLAME_HIT_R * 0.15, f.x, f.y, FLAME_HIT_R + 10);
      grad.addColorStop(0, `rgba(255, 130, 80, ${(0.10 + 0.08 * pulse).toFixed(3)})`);
      grad.addColorStop(0.72, `rgba(255, 92, 76, ${(0.22 + 0.12 * pulse).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 80, 60, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, FLAME_HIT_R + 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(255, 100, 86, ${(0.82 + 0.16 * pulse).toFixed(3)})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -(now / 30);
      ctx.beginPath();
      ctx.arc(f.x, f.y, FLAME_HIT_R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = 'rgba(255, 196, 120, .9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(f.x, f.y, FLAME_HIT_R - 9, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
      ctx.stroke();

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(now / 700);
      ctx.fillStyle = `rgba(255, 170, 96, ${(0.6 + 0.3 * pulse).toFixed(3)})`;
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(12, 0);
        ctx.lineTo(0, 4);
        ctx.lineTo(0, -4);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      ctx.restore();
    }
  }

  function drawFlameSlashes() {
    if (!G.flames || !G.flames.length) return;
    const img = images.flame;
    for (const f of G.flames) {
      if (f.phase !== 'active') continue;
      const frame = flameFrameAt(f.anim);
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.imageSmoothingEnabled = true;
      if (img) {
        const fw = img.width / FLAME_FRAMES;
        const fh = img.height;
        ctx.drawImage(img, frame * fw, 0, fw, fh, -FLAME_SIZE / 2, -FLAME_SIZE / 2, FLAME_SIZE, FLAME_SIZE);
      } else {
        ctx.strokeStyle = 'rgba(255, 160, 80, .85)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, 0, FLAME_SIZE * 0.38, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function emberRevealForDragon(d) {
    const tail = d.x - d.dir * DRAGON_DRAW_W * 0.46;
    if (d.dir > 0) {
      const x1 = clamp(tail, 0, ARENA_W);
      return x1 > 0 ? { x0: 0, x1, edge: tail, dir: d.dir } : null;
    }
    const x0 = clamp(tail, 0, ARENA_W);
    return x0 < ARENA_W ? { x0, x1: ARENA_W, edge: tail, dir: d.dir } : null;
  }

  function getEmberFrames() {
    const img = images.ember;
    if (!img) return null;
    if (layerCache.emberFrames && layerCache.emberSource === img) return layerCache.emberFrames;

    const frameW = img.width / EMBER_FIRE_FRAMES;
    const frameH = img.height;
    const tileH = DRAGON_LANE_H;
    const tileW = tileH * (frameW / frameH);
    const frames = [];
    for (let f = 0; f < EMBER_FIRE_FRAMES; f++) {
      const cv = document.createElement('canvas');
      cv.width = ARENA_W;
      cv.height = DRAGON_LANE_H;
      const c = cv.getContext('2d');

      const base = c.createLinearGradient(0, 0, 0, tileH);
      base.addColorStop(0, 'rgba(86, 14, 6, .66)');
      base.addColorStop(0.55, 'rgba(186, 46, 12, .58)');
      base.addColorStop(1, 'rgba(255, 150, 36, .66)');
      c.fillStyle = base;
      c.fillRect(0, 0, ARENA_W, tileH);

      c.imageSmoothingEnabled = false;
      for (let tx = 0; tx < ARENA_W; tx += tileW) {
        const column = Math.round(tx / tileW);
        const frame = ((f + column * 2) % EMBER_FIRE_FRAMES + EMBER_FIRE_FRAMES) % EMBER_FIRE_FRAMES;
        c.drawImage(img, frame * frameW, 0, frameW, frameH, tx, 0, tileW + 0.5, tileH);
      }
      frames.push(cv);
    }
    layerCache.emberFrames = frames;
    layerCache.emberSource = img;
    return frames;
  }

  function drawEmberField() {
    const img = images.ember;
    let laneY;
    let x0;
    let x1;
    let alpha = 1;
    let edge = null;
    let edgeDir = 0;

    if (G.emberField) {
      laneY = G.emberField.laneY;
      x0 = 0;
      x1 = ARENA_W;
      alpha = Math.min(1, G.emberField.time / 0.7);
    } else if (G.dragon) {
      const reveal = emberRevealForDragon(G.dragon);
      if (!reveal) return;
      laneY = G.dragon.laneY;
      x0 = reveal.x0;
      x1 = reveal.x1;
      edge = reveal.edge;
      edgeDir = reveal.dir;
    } else {
      return;
    }

    const top = laneY - DRAGON_LANE_H / 2;
    const width = Math.max(0, x1 - x0);
    if (width <= 0) return;
    const t = performance.now() / 1000;
    const flick = 0.5 + 0.5 * Math.sin(t * 4.4);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.rect(x0, top, width, DRAGON_LANE_H);
    ctx.clip();

    if (img) {
      // 5 帧整条火焰通道预先铺好，每帧只贴一张缓存图
      const frames = getEmberFrames();
      const frame = Math.floor(t / EMBER_FIRE_FRAME_TIME) % EMBER_FIRE_FRAMES;
      if (frames) ctx.drawImage(frames[frame], 0, top, ARENA_W, DRAGON_LANE_H);
    } else {
      const fallback = ctx.createLinearGradient(0, top, 0, top + DRAGON_LANE_H);
      fallback.addColorStop(0, 'rgba(120, 40, 24, .85)');
      fallback.addColorStop(0.5, 'rgba(220, 80, 32, .85)');
      fallback.addColorStop(1, 'rgba(120, 40, 24, .85)');
      ctx.fillStyle = fallback;
      ctx.fillRect(x0, top, width, DRAGON_LANE_H);
    }
    ctx.restore();

    // 龙尾正在点燃通道的高亮边
    if (edge !== null) {
      ctx.save();
      const ex0 = edge - edgeDir * 78;
      const ex1 = edge;
      const grad = ctx.createLinearGradient(ex0, 0, ex1, 0);
      grad.addColorStop(0, 'rgba(255, 160, 60, 0)');
      grad.addColorStop(1, `rgba(255, 224, 136, ${(0.5 + 0.25 * flick).toFixed(3)})`);
      ctx.fillStyle = grad;
      ctx.fillRect(Math.min(ex0, ex1), top, 78, DRAGON_LANE_H);
      ctx.strokeStyle = `rgba(255, 236, 170, ${(0.55 + 0.25 * flick).toFixed(3)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(edge, top + 4);
      ctx.lineTo(edge, top + DRAGON_LANE_H - 4);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawBossSlashWarn() {
    const w = G.bossSlashWarn;
    if (!w || !G.boss) return;
    const b = G.boss;
    const ox = b.x;
    const oy = b.y + b.bob + 6;
    const len = 600;
    const x2 = ox + Math.cos(w.angle) * len;
    const y2 = oy + Math.sin(w.angle) * len;
    const t = performance.now();
    const pulse = 0.5 + 0.5 * Math.sin(t / 100);

    ctx.save();
    // 预警光束
    ctx.strokeStyle = 'rgba(255, 86, 74, .14)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const grad = ctx.createLinearGradient(ox, oy, x2, y2);
    grad.addColorStop(0, `rgba(255, 112, 98, ${(0.8 + 0.16 * pulse).toFixed(3)})`);
    grad.addColorStop(0.7, `rgba(255, 96, 84, ${(0.65 + 0.2 * pulse).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(255, 96, 84, 0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3.5;
    ctx.setLineDash([15, 10]);
    ctx.lineDashOffset = -(t / 32);
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 标出斩击会分解的位置
    const sx = ox + Math.cos(w.angle) * SLASH_SHOT_SPLIT_DIST;
    const sy = oy + Math.sin(w.angle) * SLASH_SHOT_SPLIT_DIST;
    ctx.strokeStyle = `rgba(255, 120, 102, ${(0.55 + 0.25 * pulse).toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.arc(sx, sy, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawBossSlashShots() {
    if (!G.slashShots || !G.slashShots.length) return;
    const img = images.bossSlash;
    if (!img) return;
    for (const s of G.slashShots) {
      const h = s.h;
      const w = h * (img.width / img.height);
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.imageSmoothingEnabled = false;
      // 大斩击保留拖影，小斩击只画本体，减少绘制开销
      if (!s.split) {
        ctx.globalAlpha = 0.18;
        ctx.drawImage(img, -w / 2 - h * 0.22, -h / 2, w, h);
        ctx.globalAlpha = 0.32;
        ctx.drawImage(img, -w / 2 - h * 0.11, -h / 2, w, h);
      }
      ctx.globalAlpha = 1;
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
    }
  }

  function drawGlacierTelegraph(tg, pulse) {
    const t = performance.now();
    ctx.save();
    for (const spot of tg.spikes || []) {
      ctx.fillStyle = `rgba(255, 86, 74, ${(0.08 + 0.05 * pulse).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, GLACIER_SPIKE_RADIUS + 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(255, 112, 98, ${(0.58 + 0.25 * pulse).toFixed(3)})`;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 7]);
      ctx.lineDashOffset = -(t / 30);
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, GLACIER_SPIKE_RADIUS + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = `rgba(255, 140, 120, ${(0.4 + 0.2 * pulse).toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(spot.x - 12, spot.y);
      ctx.lineTo(spot.x + 12, spot.y);
      ctx.moveTo(spot.x, spot.y - 12);
      ctx.lineTo(spot.x, spot.y + 12);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGlacierSpikes() {
    if (!G.glacierSpikes.length) return;
    const img = images.glacierSpikeSheet;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (const spike of G.glacierSpikes) {
      let frame;
      if (spike.firing) {
        frame = 18 + Math.min(5, Math.floor((spike.fireAge / GLACIER_SPIKE_FADE) * 6));
      } else if (spike.age < GLACIER_SPIKE_GROW) {
        frame = clamp(Math.floor((spike.age / GLACIER_SPIKE_GROW) * 8), 0, 7);
      } else {
        frame = 8 + (Math.floor(spike.age * 8 + spike.spin) % 10);
      }
      if (img) {
        const sx = (frame % 5) * 96;
        const sy = Math.floor(frame / 5) * 96;
        ctx.drawImage(img, sx, sy, 96, 96, spike.x - 56, spike.y - 62, 112, 112);
      } else {
        ctx.fillStyle = 'rgba(130, 210, 255, .85)';
        ctx.beginPath();
        ctx.moveTo(spike.x, spike.y - 34);
        ctx.lineTo(spike.x + 20, spike.y + 18);
        ctx.lineTo(spike.x - 20, spike.y + 18);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawGlacierBossWarning(b) {
    if (G.glacierPhase !== 'ringWarn') return;
    const ox = b.x;
    const oy = b.y + b.bob + 6;
    const progress = 1 - clamp(G.glacierRingTimer / GLACIER_RING_WARN, 0, 1);
    const t = performance.now();
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 112, 98, .65)';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.lineDashOffset = -(t / 28);
    for (const r of [64, 84 + progress * 150]) {
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(255, 86, 74, .35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ox, oy, 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawGlacierShots() {
    const img = images.iceLanceSheet;
    const drawOne = (shot) => {
      ctx.save();
      ctx.translate(shot.x, shot.y);
      ctx.rotate(shot.angle);
      ctx.imageSmoothingEnabled = false;
      if (img) {
        const frame = Math.floor((G.time + shot.x * 0.01 + shot.y * 0.013) / 0.06) % 24;
        const f = frame < 0 ? frame + 24 : frame;
        const sx = (f % 5) * 96;
        const sy = Math.floor(f / 5) * 96;
        ctx.drawImage(img, sx, sy, 96, 96, -48, -48, 96, 96);
      } else {
        ctx.fillStyle = '#bfe9ff';
        ctx.beginPath();
        ctx.moveTo(34, 0);
        ctx.lineTo(-18, -10);
        ctx.lineTo(-10, 0);
        ctx.lineTo(-18, 10);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };
    for (const arrow of G.glacierArrows) drawOne(arrow);
    for (const shot of G.glacierRingShots) drawOne(shot);
  }

  function drawPhase2BeamTelegraph(tg, pulse) {
    const t = performance.now();
    ctx.save();
    for (const spot of tg.spots || []) {
      const cx = spot.x;
      const cy = spot.y;
      ctx.strokeStyle = `rgba(255, 96, 84, ${(0.24 + 0.16 * pulse).toFixed(3)})`;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([12, 10]);
      ctx.lineDashOffset = -(t / 30);
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, Math.max(0, cy - P2_BEAM_LAND_RADIUS));
      ctx.stroke();
      ctx.fillStyle = `rgba(255, 86, 74, ${(0.08 + 0.05 * pulse).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, P2_BEAM_LAND_RADIUS + 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(255, 112, 98, ${(0.6 + 0.25 * pulse).toFixed(3)})`;
      ctx.setLineDash([9, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, P2_BEAM_LAND_RADIUS + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = `rgba(255, 140, 120, ${(0.4 + 0.18 * pulse).toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy);
      ctx.lineTo(cx + 14, cy);
      ctx.moveTo(cx, cy - 14);
      ctx.lineTo(cx, cy + 14);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPhase2Beams() {
    if (!isFairyStage || !G.phase2Beams.length) return;
    for (const beam of G.phase2Beams) {
      if (beam.state === 'falling') {
        const progress = clamp(beam.fallT / P2_BEAM_FALL_TIME, 0, 1);
        const img = images.holyBeamLoop;
        const frame = (Math.floor((G.time * 20 + beam.frameSeed) % 36) + 36) % 36;
        // 下落与移动使用同一张循环光线图，尺寸完全一致
        const fallCenterY = -P2_BEAM_LEN / 2 + (beam.y + P2_BEAM_LEN / 2) * progress * progress;
        ctx.save();
        ctx.translate(beam.x, fallCenterY);
        ctx.rotate(-Math.PI / 2);
        ctx.imageSmoothingEnabled = false;
        if (img) {
          const sx = (frame % 6) * 96;
          const sy = Math.floor(frame / 6) * 96;
          ctx.drawImage(img, sx, sy, 96, 96, -P2_BEAM_LEN / 2, -P2_BEAM_WID / 2, P2_BEAM_LEN, P2_BEAM_WID);
        } else {
          ctx.fillStyle = 'rgba(255, 228, 150, .85)';
          ctx.fillRect(-P2_BEAM_LEN / 2, -12, P2_BEAM_LEN, 24);
        }
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = (1 - progress) * 0.45;
        ctx.fillStyle = '#ffe9a8';
        ctx.beginPath();
        ctx.arc(beam.x, beam.y, P2_BEAM_LAND_RADIUS * (0.7 + 0.4 * progress), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        const img = images.holyBeamLoop;
        const alpha = clamp(beam.life / 0.4, 0, 1);
        const frame = (Math.floor((G.time * 20 + beam.frameSeed) % 36) + 36) % 36;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(beam.x, beam.y);
        // 移动光柱保持竖直，和落下时一样；光束头部朝下
        ctx.rotate(-Math.PI / 2);
        ctx.imageSmoothingEnabled = false;
        if (img) {
          const sx = (frame % 6) * 96;
          const sy = Math.floor(frame / 6) * 96;
          ctx.drawImage(img, sx, sy, 96, 96, -P2_BEAM_LEN / 2, -P2_BEAM_WID / 2, P2_BEAM_LEN, P2_BEAM_WID);
        } else {
          ctx.fillStyle = 'rgba(255, 228, 150, .85)';
          ctx.fillRect(-P2_BEAM_LEN / 2, -12, P2_BEAM_LEN, 24);
        }
        ctx.restore();
      }
    }
  }

  function drawPhase2BeamShots() {
    if (!isFairyStage || !G.phase2BeamShots.length) return;
    const sprite = getLightShotSprite();
    ctx.imageSmoothingEnabled = true;
    for (const shot of G.phase2BeamShots) {
      const grow = clamp(shot.age / P2_BEAM_SHOT_EMERGE_TIME, 0, 1);
      const fadeStart = shot.life - 0.5;
      const fade = shot.age > fadeStart ? clamp((shot.life - shot.age) / 0.5, 0, 1) : 1;
      const size = (shot.r + 5.5) * (shot.age < P2_BEAM_SHOT_EMERGE_TIME ? 1.4 + 1.4 * grow : 2.8);
      ctx.save();
      ctx.globalAlpha = Math.min(1, grow * 1.2 + 0.15) * fade;
      ctx.translate(shot.x, shot.y);
      ctx.rotate(shot.rot);
      ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
      ctx.restore();
    }
  }

  /* ---------------- 第五关：摩根娜的绘制 ---------------- */
  function drawMorganaGrid() {
    if (!isMorganaStage || !G.morganaGrid) return;
    const grid = G.morganaGrid;
    const pulse = 0.5 + 0.5 * Math.sin(G.time * 14);
    if (grid.state === 'warn') {
      const t = performance.now();
      ctx.save();
      for (const line of grid.lines) {
        const isH = line.axis === 'h';
        ctx.fillStyle = `rgba(104, 38, 175, ${(0.10 + 0.06 * pulse).toFixed(3)})`;
        if (isH) ctx.fillRect(0, line.pos - MORGANA_GRID_HALF, ARENA_W, MORGANA_GRID_HALF * 2);
        else ctx.fillRect(line.pos - MORGANA_GRID_HALF, 0, MORGANA_GRID_HALF * 2, ARENA_H);
        ctx.strokeStyle = `rgba(204, 108, 255, ${(0.55 + 0.25 * pulse).toFixed(3)})`;
        ctx.lineWidth = 3;
        ctx.setLineDash([16, 12]);
        ctx.lineDashOffset = -(t / 30);
        ctx.beginPath();
        if (isH) {
          ctx.moveTo(0, line.pos);
          ctx.lineTo(ARENA_W, line.pos);
        } else {
          ctx.moveTo(line.pos, 0);
          ctx.lineTo(line.pos, ARENA_H);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
      return;
    }

    const img = images.voidBeamLoop;
    for (const line of grid.lines) {
      const frame = (Math.floor((G.time * 20 + line.seed) % 36) + 36) % 36;
      const isH = line.axis === 'h';
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = 'rgba(77, 27, 139, .24)';
      if (isH) ctx.fillRect(0, line.pos - MORGANA_GRID_HALF, ARENA_W, MORGANA_GRID_HALF * 2);
      else ctx.fillRect(line.pos - MORGANA_GRID_HALF, 0, MORGANA_GRID_HALF * 2, ARENA_H);
      if (img) {
        const sx = (frame % 6) * 96;
        const sy = Math.floor(frame / 6) * 96;
        if (isH) {
          ctx.drawImage(img, sx, sy, 96, 96, 0, line.pos - MORGANA_GRID_DRAW_H / 2, ARENA_W, MORGANA_GRID_DRAW_H);
        } else {
          ctx.translate(line.pos, ARENA_H / 2);
          ctx.rotate(-Math.PI / 2);
          ctx.drawImage(img, sx, sy, 96, 96, -ARENA_H / 2, -MORGANA_GRID_DRAW_H / 2, ARENA_H, MORGANA_GRID_DRAW_H);
        }
      } else {
        ctx.strokeStyle = 'rgba(176, 104, 255, .85)';
        ctx.lineWidth = 18;
        ctx.beginPath();
        if (isH) {
          ctx.moveTo(0, line.pos);
          ctx.lineTo(ARENA_W, line.pos);
        } else {
          ctx.moveTo(line.pos, 0);
          ctx.lineTo(line.pos, ARENA_H);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawMorganaReflectedShots() {
    if (!isMorganaStage || !G.morganaReflectedShots.length) return;
    const sprite = getVoidReflectSprite();
    ctx.imageSmoothingEnabled = true;
    for (const shot of G.morganaReflectedShots) {
      const mag = Math.hypot(shot.vx, shot.vy) || 1;
      ctx.save();
      ctx.strokeStyle = 'rgba(92, 32, 154, .5)';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(shot.x, shot.y);
      ctx.lineTo(shot.x - (shot.vx / mag) * 18, shot.y - (shot.vy / mag) * 18);
      ctx.stroke();
      const size = (shot.r + 5.5) * 3.5;
      ctx.translate(shot.x, shot.y);
      ctx.rotate(shot.rot);
      ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
      ctx.restore();
    }
  }

  function drawMorganaTeleportFx() {
    if (!isMorganaStage || !G.morganaTeleportFx.length) return;
    for (const fx of G.morganaTeleportFx) {
      const t = clamp(fx.age / fx.life, 0, 1);
      const alpha = (1 - t) * 0.9;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = fx.out ? 'rgba(190, 116, 255, .85)' : 'rgba(238, 202, 255, .95)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(fx.x, fx.y + 30, 34 + 52 * t, 14 + 20 * t, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(fx.x, fx.y - 10, 24 + 32 * t, 44 + 34 * t, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawMorganaSkeletons() {
    if (!isMorganaStage) return;
    const warn = G.morganaSkeletonWarn;
    if (warn) {
      const pulse = 0.5 + 0.5 * Math.sin(G.time * 22);
      for (const spawn of warn.spawns) {
        const y = spawn.y;
        const dir = spawn.dir;
        ctx.save();
        ctx.fillStyle = `rgba(112, 20, 46, ${(0.10 + 0.05 * pulse).toFixed(3)})`;
        ctx.fillRect(0, y - 30, ARENA_W, 60);
        ctx.strokeStyle = `rgba(255, 108, 146, ${(0.45 + 0.3 * pulse).toFixed(3)})`;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([14, 12]);
        ctx.lineDashOffset = G.time * 120 * dir;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(ARENA_W, y);
        ctx.stroke();
        ctx.setLineDash([]);

        const edge = dir > 0 ? 28 : ARENA_W - 28;
        ctx.fillStyle = `rgba(255, 176, 184, ${(0.74 + 0.22 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(edge + dir * 28, y);
        ctx.lineTo(edge - dir * 8, y - 21);
        ctx.lineTo(edge - dir * 8, y + 21);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(30, 4, 18, .4)';
        ctx.beginPath();
        ctx.ellipse(edge - dir * 10, y, 17, 28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      return;
    }

    if (!G.morganaSkeletons.length) return;
    const sheet = images.skeletonRun;
    for (const skeleton of G.morganaSkeletons) {
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, .3)';
      ctx.beginPath();
      ctx.ellipse(skeleton.x, skeleton.y + 34, 27, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(92, 36, 155, .2)';
      ctx.beginPath();
      ctx.ellipse(skeleton.x - skeleton.dir * 24, skeleton.y + 4, 34, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      if (sheet) {
        const frame = ((Math.floor(skeleton.age / MORGANA_SKELETON_FRAME_TIME) % MORGANA_SKELETON_FRAMES) + MORGANA_SKELETON_FRAMES) % MORGANA_SKELETON_FRAMES;
        ctx.imageSmoothingEnabled = true;
        ctx.translate(skeleton.x, skeleton.y);
        ctx.scale(skeleton.dir, 1);
        ctx.drawImage(
          sheet,
          frame * MORGANA_SKELETON_CELL, 0, MORGANA_SKELETON_CELL, MORGANA_SKELETON_CELL,
          -MORGANA_SKELETON_DRAW / 2, -MORGANA_SKELETON_DRAW / 2, MORGANA_SKELETON_DRAW, MORGANA_SKELETON_DRAW
        );
      } else {
        ctx.fillStyle = '#d9cfb4';
        ctx.beginPath();
        ctx.arc(skeleton.x, skeleton.y, 32, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawMorganaClones() {
    if (!isMorganaStage) return;
    const sprite = getMorganaCloneSprite();
    const h = currentStage.bossH;
    const w = h * currentStage.bossW;
    const warn = G.morganaCloneWarn;
    if (warn) {
      const pulse = 0.5 + 0.5 * Math.sin(G.time * 18);
      for (const target of warn.targets) {
        ctx.save();
        ctx.save();
        ctx.translate(target.x, target.y + 58);
        ctx.scale(1, 0.42);
        ctx.rotate(G.time * 1.4);
        ctx.strokeStyle = `rgba(196, 123, 255, ${(0.45 + 0.3 * pulse).toFixed(3)})`;
        ctx.lineWidth = 4;
        ctx.setLineDash([18, 12]);
        ctx.beginPath();
        ctx.arc(0, 0, 58, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = 'rgba(134, 70, 220, .55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (sprite) {
          ctx.globalAlpha = 0.16 + 0.16 * pulse;
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            sprite,
            target.x - w / 2,
            target.y - h / 2 + Math.sin(G.time * 1.5) * 4,
            w, h
          );
        }
        ctx.restore();
      }
      return;
    }

    if (!G.morganaClones.length) return;
    for (const clone of G.morganaClones) {
      const bob = Math.sin(G.time * 1.5 + clone.bobPhase) * 5;
      const cy = clone.y + bob;
      const fade = clone.life < 0.7 ? Math.max(0, clone.life / 0.7) : 1;
      ctx.save();
      ctx.globalAlpha = fade;
      const aura = ctx.createRadialGradient(clone.x, cy, 8, clone.x, cy, 96);
      aura.addColorStop(0, 'rgba(136, 74, 214, .22)');
      aura.addColorStop(1, 'rgba(136, 74, 214, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(clone.x, cy, 96, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(190, 120, 255, .5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(clone.x, cy + 58, 34, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(0, 0, 0, .28)';
      ctx.beginPath();
      ctx.ellipse(clone.x, cy + h * 0.5 - 2, w * 0.38, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      if (sprite) {
        ctx.imageSmoothingEnabled = false;
        ctx.globalAlpha = fade * (0.74 + 0.08 * Math.sin(G.time * 4 + clone.bobPhase));
        ctx.drawImage(sprite, clone.x - w / 2, cy - h / 2, w, h);
      } else {
        ctx.fillStyle = 'rgba(155, 95, 230, .75)';
        ctx.beginPath();
        ctx.arc(clone.x, cy, 32, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawSwordsTelegraph(tg, pulse) {
    const t = performance.now();
    ctx.save();
    for (const spot of tg.spots || []) {
      const cx = spot.x;
      const cy = spot.y - 16;
      ctx.fillStyle = `rgba(255, 86, 74, ${(0.08 + 0.05 * pulse).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, SWORD_LAND_RADIUS + 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(255, 112, 98, ${(0.58 + 0.25 * pulse).toFixed(3)})`;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -(t / 30);
      ctx.beginPath();
      ctx.arc(cx, cy, SWORD_LAND_RADIUS + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = `rgba(255, 140, 120, ${(0.4 + 0.18 * pulse).toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy);
      ctx.lineTo(cx + 14, cy);
      ctx.moveTo(cx, cy - 14);
      ctx.lineTo(cx, cy + 14);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFairyShield(b) {
    if (!isFairyStage || !G.fairySwords.length || !b) return;
    const cy = b.y + b.bob;
    const pulse = 0.5 + 0.5 * Math.sin(G.time * 4);
    ctx.save();
    ctx.strokeStyle = `rgba(255, 221, 140, ${(0.38 + 0.24 * pulse).toFixed(3)})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -(G.time * 30);
    ctx.beginPath();
    ctx.arc(b.x, cy + 5, 64 + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(160, 210, 255, .32)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(b.x, cy + 5, 55, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 246, 214, .94)';
    ctx.font = '700 16px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('减伤护盾', b.x, cy - 72);
    ctx.restore();
  }

  function drawFairySwords() {
    if (!isFairyStage || !G.fairySwords.length) return;
    const img = images.sword;
    for (const sword of G.fairySwords) {
      const progress = sword.state === 'falling'
        ? clamp(sword.fallT / SWORD_FALL_TIME, 0, 1)
        : 1;
      const baseY = sword.y - SWORD_FALL_START_OFFSET * (1 - progress * progress);

      if (sword.state === 'active') {
        ctx.fillStyle = 'rgba(0, 0, 0, .28)';
        ctx.beginPath();
        ctx.ellipse(sword.x, sword.y + 4, 26, 7, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(sword.x, baseY);
      ctx.scale(1, -1);
      ctx.imageSmoothingEnabled = true;
      if (img) {
        ctx.drawImage(img, -SWORD_DRAW_W / 2, 0, SWORD_DRAW_W, SWORD_DRAW_H);
      } else {
        ctx.fillStyle = '#e8eef7';
        ctx.fillRect(-7, 0, 14, SWORD_DRAW_H - 40);
        ctx.fillStyle = '#ffd35c';
        ctx.fillRect(-28, SWORD_DRAW_H - 42, 56, 10);
        ctx.fillStyle = '#aeb9c8';
        ctx.fillRect(-8, SWORD_DRAW_H - 32, 16, 32);
      }
      if (sword.hitFlash > 0 && img) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(0.6, sword.hitFlash * 6);
        ctx.drawImage(img, -SWORD_DRAW_W / 2, 0, SWORD_DRAW_W, SWORD_DRAW_H);
      }
      ctx.restore();

      if (sword.state === 'active') {
        const barW = 64;
        const barH = 8;
        const bx = sword.x - barW / 2;
        const by = sword.y - SWORD_DRAW_H - 20;
        ctx.fillStyle = 'rgba(6, 10, 22, .86)';
        ctx.fillRect(bx - 3, by - 3, barW + 6, barH + 6);
        ctx.fillStyle = 'rgba(255, 255, 255, .18)';
        ctx.fillRect(bx, by, barW, barH);
        ctx.fillStyle = '#ffe08a';
        ctx.fillRect(bx, by, barW * clamp(sword.hp / sword.maxHp, 0, 1), barH);
        ctx.strokeStyle = 'rgba(255, 255, 255, .78)';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, by, barW, barH);
      }
    }
  }

  function drawHolyBeams() {
    if (!isFairyStage || !G.holyBeams.length) return;
    const img = images.holyBeam;
    for (const beam of G.holyBeams) {
      const cy = beam.y - 16;
      if (beam.state === 'warn') {
        const pulse = 0.5 + 0.5 * Math.sin(G.time * 12);
        const t = performance.now();
        ctx.save();
        ctx.strokeStyle = `rgba(255, 96, 84, ${(0.26 + 0.16 * pulse).toFixed(3)})`;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([12, 10]);
        ctx.lineDashOffset = -(t / 30);
        ctx.beginPath();
        ctx.moveTo(beam.x, 0);
        ctx.lineTo(beam.x, Math.max(0, cy - SWORD_BEAM_RADIUS));
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 86, 74, ${(0.08 + 0.05 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(beam.x, cy, SWORD_BEAM_RADIUS + 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 112, 98, ${(0.6 + 0.25 * pulse).toFixed(3)})`;
        ctx.setLineDash([9, 7]);
        ctx.beginPath();
        ctx.arc(beam.x, cy, SWORD_BEAM_RADIUS + 5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      } else {
        const progress = clamp(beam.age / SWORD_BEAM_TIME, 0, 1);
        const frame = Math.min(35, Math.floor(progress * 36));
        const length = Math.max(80, cy);
        const width = 88;
        ctx.save();
        // 光柱从天空向下落到落点
        ctx.translate(beam.x, cy - length / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.imageSmoothingEnabled = false;
        if (img) {
          const sx = (frame % 6) * 96;
          const sy = Math.floor(frame / 6) * 96;
          ctx.drawImage(img, sx, sy, 96, 96, -length / 2, -width / 2, length, width);
        } else {
          ctx.fillStyle = 'rgba(255, 224, 138, .75)';
          ctx.fillRect(-length / 2, -16, length, 32);
        }
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = (1 - progress) * 0.55;
        ctx.fillStyle = '#ffe9a8';
        ctx.beginPath();
        ctx.arc(beam.x, cy, SWORD_BEAM_RADIUS * (0.7 + 0.5 * progress), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function drawHolyBursts() {
    if (!isFairyStage || !G.holyBursts.length) return;
    const sprite = getLightShotSprite();
    ctx.imageSmoothingEnabled = true;
    for (const shot of G.holyBursts) {
      const progress = clamp(shot.elapsed / shot.duration, 0, 1);
      const alpha = progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.28) : 1;
      const size = (shot.r + 5.5) * 3.1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(shot.x, shot.y);
      ctx.rotate(shot.rot);
      ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
      ctx.restore();
    }
  }

  function drawIceWallTelegraph(pulse) {
    const t = performance.now();
    ctx.save();
    for (let row = 0; row < ICE_WALL_ROWS; row++) {
      const y = ICE_WALL_TOP + row * ICE_WALL_ROW_STEP;
      ctx.fillStyle = `rgba(255, 86, 74, ${(0.08 + 0.06 * pulse).toFixed(3)})`;
      ctx.fillRect(ICE_WALL_LEFT, y, ICE_WALL_COLS * ICE_WALL_TILE_W, ICE_WALL_TILE_H);
      ctx.strokeStyle = `rgba(255, 112, 98, ${(0.58 + 0.25 * pulse).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 9]);
      ctx.lineDashOffset = -(t / 30);
      ctx.strokeRect(ICE_WALL_LEFT + 1, y + 1, ICE_WALL_COLS * ICE_WALL_TILE_W - 2, ICE_WALL_TILE_H - 2);
    }
    // 竖向分块提示
    ctx.setLineDash([]);
    ctx.strokeStyle = `rgba(255, 120, 102, ${(0.28 + 0.15 * pulse).toFixed(3)})`;
    ctx.lineWidth = 1.5;
    for (let row = 0; row < ICE_WALL_ROWS; row++) {
      const y = ICE_WALL_TOP + row * ICE_WALL_ROW_STEP;
      for (let col = 1; col < ICE_WALL_COLS; col++) {
        const x = ICE_WALL_LEFT + col * ICE_WALL_TILE_W;
        ctx.beginPath();
        ctx.moveTo(x, y + 4);
        ctx.lineTo(x, y + ICE_WALL_TILE_H - 4);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawWolfHeadsTelegraph(tg, pulse) {
    const lanes = Array.isArray(tg.lanes) && tg.lanes.length
      ? tg.lanes
      : [ICE_WOLF_HEAD_LANE_MIN, ICE_WOLF_HEAD_LANE_MAX];
    const half = ICE_TRAIL_HALF_H;
    const height = half * 2;
    const t = performance.now();
    ctx.save();
    // 两条红色走廊，分别对应左右两边冲来的冰狼头
    for (const laneY of lanes) {
      const top = laneY - half;
      ctx.fillStyle = `rgba(255, 86, 74, ${(0.08 + 0.05 * pulse).toFixed(3)})`;
      ctx.fillRect(0, top, ARENA_W, height);
      ctx.strokeStyle = `rgba(255, 112, 98, ${(0.58 + 0.25 * pulse).toFixed(3)})`;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([16, 12]);
      ctx.lineDashOffset = -(t / 26);
      ctx.beginPath();
      ctx.moveTo(0, top);
      ctx.lineTo(ARENA_W, top);
      ctx.moveTo(0, top + height);
      ctx.lineTo(ARENA_W, top + height);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = `rgba(255, 126, 108, ${(0.6 + 0.25 * pulse).toFixed(3)})`;
    const drawArrow = (x, y, dir) => {
      ctx.beginPath();
      ctx.moveTo(x + dir * 40, y);
      ctx.lineTo(x, y - 16);
      ctx.lineTo(x, y - 5);
      ctx.lineTo(x - dir * 70, y - 5);
      ctx.lineTo(x - dir * 70, y + 5);
      ctx.lineTo(x, y + 5);
      ctx.lineTo(x, y + 16);
      ctx.closePath();
      ctx.fill();
    };
    // 左来的头向右冲，右来的头向左冲
    drawArrow(520, lanes[0], 1);
    if (lanes.length > 1) drawArrow(760, lanes[1], -1);
    ctx.restore();
  }

  function drawIceWallTileFrame(frame, x, y, alpha) {
    const img = images.iceWallSheet;
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = alpha;
    if (!img) {
      ctx.fillStyle = 'rgba(150, 220, 255, .8)';
      ctx.fillRect(x, y, ICE_WALL_TILE_W, ICE_WALL_TILE_H);
      return;
    }
    const sx = (frame % 5) * 96 + 20;
    const sy = Math.floor(frame / 5) * 96 + 45;
    ctx.drawImage(img, sx, sy, 57, 33, x, y, ICE_WALL_TILE_W, ICE_WALL_TILE_H);
  }

  function drawIceWall() {
    const w = G.iceWall;
    if (!w) return;
    ctx.save();
    for (const tile of w.tiles) {
      let frame;
      if (w.age < ICE_WALL_SPAWN_TIME) {
        const local = w.age - tile.row * 0.04 - tile.col * 0.012;
        frame = clamp(Math.floor((local / ICE_WALL_SPAWN_TIME) * 8), 0, 7);
      } else {
        frame = 8 + (Math.floor(w.age * 8 + tile.row * 2.6 + tile.col * 1.3) % 11);
      }
      const alpha = 0.78 + 0.22 * (tile.hp / tile.maxHp);
      drawIceWallTileFrame(frame, tile.x, tile.y, alpha);
      if (tile.hitFlash > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const flash = Math.min(0.55, tile.hitFlash * 5.5);
        drawIceWallTileFrame(frame, tile.x, tile.y, flash);
        ctx.restore();
      }
    }
    for (const piece of w.breaking) {
      const frame = 19 + Math.min(4, Math.floor((piece.age / ICE_WALL_BREAK_TIME) * 5));
      drawIceWallTileFrame(frame, piece.x, piece.y, 1);
    }
    ctx.restore();
  }

  function drawIceHeads() {
    if (!G.iceHeads.length) return;
    const img = images.iceWolfHead;
    for (const head of G.iceHeads) {
      ctx.save();
      ctx.translate(head.x, head.y + Math.sin(head.age * 11) * 2);
      if (head.dir < 0) ctx.scale(-1, 1);
      ctx.imageSmoothingEnabled = true;
      if (img) {
        ctx.drawImage(img, -ICE_WOLF_HEAD_W / 2, -ICE_WOLF_HEAD_H / 2, ICE_WOLF_HEAD_W, ICE_WOLF_HEAD_H);
      } else {
        ctx.fillStyle = '#8ed8ff';
        ctx.beginPath();
        ctx.ellipse(0, 0, ICE_WOLF_HEAD_W * 0.4, ICE_WOLF_HEAD_H * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawIceTrail() {
    if (!G.iceTrails || !G.iceTrails.length) return;
    const half = ICE_TRAIL_HALF_H;
    const img = images.iceFlameSheet;
    for (const trail of G.iceTrails) {
      const x0 = Math.max(0, trail.left);
      const x1 = Math.min(ARENA_W, trail.right);
      if (x1 <= x0) continue;
      const fade = trail.released ? Math.min(1, Math.max(0, trail.timer) / 0.9) : 1;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, trail.laneY - half - 14, x1 - x0, half * 2 + 28);
      ctx.clip();
      const band = ctx.createLinearGradient(0, trail.laneY - half, 0, trail.laneY + half);
      band.addColorStop(0, 'rgba(110, 190, 255, 0)');
      band.addColorStop(0.5, `rgba(80, 165, 255, ${(0.17 * fade).toFixed(3)})`);
      band.addColorStop(1, 'rgba(200, 240, 255, 0)');
      ctx.fillStyle = band;
      ctx.fillRect(x0, trail.laneY - half, x1 - x0, half * 2);

      if (img) {
        ctx.imageSmoothingEnabled = false;
        const step = 48;
        const cycle = Math.floor(G.time / 0.075) % 24;
        const start = Math.floor(x0 / step) * step - step;
        for (let tx = start; tx < x1 + step; tx += step) {
          const col = Math.round(tx / step);
          const frame = (((cycle + col * 3) % 24) + 24) % 24;
          const sx = (frame % 5) * 96 + 30;
          const sy = Math.floor(frame / 5) * 96 + 28;
          ctx.globalAlpha = fade;
          ctx.drawImage(img, sx, sy, 36, 52, tx - 32, trail.laneY - 44, 64, 88);
        }
      } else {
        ctx.fillStyle = `rgba(150, 220, 255, ${(0.35 * fade).toFixed(3)})`;
        ctx.fillRect(x0, trail.laneY - half, x1 - x0, half * 2);
      }
      ctx.restore();
    }
  }

  function drawFreezeOverlay() {
    const p = G.player;
    if (!p || G.freezeTimer <= 0) return;
    const pulse = 0.5 + 0.5 * Math.sin(G.time * 18);
    ctx.save();
    ctx.fillStyle = `rgba(150, 225, 255, ${(0.16 + 0.06 * pulse).toFixed(3)})`;
    ctx.fillRect(p.x - 38, p.y - 58, 76, 108);
    ctx.strokeStyle = 'rgba(220, 248, 255, .9)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(p.x - 38, p.y - 58, 76, 108);
    ctx.strokeStyle = 'rgba(120, 200, 255, .55)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(p.x - 31, p.y - 51, 62, 94);
    ctx.fillStyle = 'rgba(225, 248, 255, .9)';
    for (let i = 0; i < 4; i++) {
      const x = p.x - 34 + i * 22;
      ctx.beginPath();
      ctx.moveTo(x, p.y + 46);
      ctx.lineTo(x + 6, p.y + 62);
      ctx.lineTo(x + 12, p.y + 46);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#eafaff';
    ctx.font = '800 20px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('冻结', p.x, p.y - 72);
    ctx.restore();
  }

  function drawFireballMarkers() {
    if (!G.fireballs || !G.fireballs.length) return;
    const now = performance.now();
    const pulse = 0.5 + 0.5 * Math.sin(now / 90);
    for (const b of G.fireballs) {
      if (b.landed) continue;
      const prog = clamp(b.t / b.fall, 0, 1);
      const r = FIREBALL_RADIUS;
      ctx.save();
      const g = ctx.createRadialGradient(b.x, b.y, r * 0.15, b.x, b.y, r + 8);
      g.addColorStop(0, `rgba(255, 120, 70, ${(0.12 + 0.10 * pulse).toFixed(3)})`);
      g.addColorStop(0.7, `rgba(255, 86, 70, ${(0.26 + 0.12 * pulse).toFixed(3)})`);
      g.addColorStop(1, 'rgba(255, 80, 60, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, r + 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(255, 100, 86, ${(0.85 + 0.15 * pulse).toFixed(3)})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([9, 7]);
      ctx.lineDashOffset = -(now / 28);
      ctx.beginPath();
      ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(255, 200, 130, .85)';
      ctx.lineWidth = 2;
      const inner = Math.max(4, r * (0.55 - 0.3 * prog));
      ctx.beginPath();
      ctx.arc(b.x, b.y, inner, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawFireballs() {
    if (!G.fireballs || !G.fireballs.length) return;
    const img = images.fireball;
    const now = performance.now() / 1000;
    for (const b of G.fireballs) {
      const frame = Math.floor(now / FIREBALL_FRAME_TIME + b.x * 0.013) % FIREBALL_FRAMES;
      if (!b.landed) {
        const prog = clamp(b.t / b.fall, 0, 1);
        const y = b.y - FIREBALL_START_OFFSET * (1 - prog);
        const size = FIREBALL_SIZE * (0.78 + 0.22 * prog);
        ctx.save();
        ctx.fillStyle = 'rgba(255, 130, 50, .18)';
        ctx.beginPath();
        ctx.arc(b.x, y, size * 0.62, 0, Math.PI * 2);
        ctx.fill();
        ctx.imageSmoothingEnabled = false;
        if (img) {
          const fw = img.width / FIREBALL_FRAMES;
          const fh = img.height;
          ctx.drawImage(img, frame * fw, 0, fw, fh, b.x - size / 2, y - size / 2, size, size);
        } else {
          ctx.fillStyle = '#ff7a1a';
          ctx.beginPath();
          ctx.arc(b.x, y, size * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else {
        const k = clamp(b.impact / 0.16, 0, 1);
        ctx.save();
        ctx.globalAlpha = k;
        const size = FIREBALL_SIZE * (1.15 + (1 - k) * 0.7);
        ctx.imageSmoothingEnabled = false;
        if (img) {
          const fw = img.width / FIREBALL_FRAMES;
          const fh = img.height;
          ctx.drawImage(img, (FIREBALL_FRAMES - 1) * fw, 0, fw, fh, b.x - size / 2, b.y - size / 2, size, size);
        } else {
          ctx.strokeStyle = 'rgba(255, 160, 80, .85)';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(b.x, b.y, size * 0.4, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  }

  function drawWolfChargeSprite() {
    const wc = G.wolfCharge;
    if (!wc) return;

    const img = images.wolf;
    ctx.save();
    ctx.translate(wc.laneX, wc.y);
    if (wc.dir < 0) ctx.rotate(Math.PI);
    ctx.imageSmoothingEnabled = false;
    if (img) {
      // 不使用昂贵的 shadowBlur，用一层半透明椭圆代替光晕
      ctx.fillStyle = 'rgba(130, 195, 255, .16)';
      ctx.beginPath();
      ctx.ellipse(0, 0, WOLF_W * 0.62, WOLF_H * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(img, -WOLF_W / 2, -WOLF_H / 2, WOLF_W, WOLF_H);
    } else {
      ctx.fillStyle = '#e8f4ff';
      ctx.beginPath();
      ctx.ellipse(0, 0, WOLF_W / 2.2, WOLF_H / 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFairyPhaseCircle(b) {
    if (!isFairyStage || G.fairyPhaseShift <= 0) return;
    const progress = clamp(1 - G.fairyPhaseShift / FAIRY_PHASE2_SHIFT_TIME, 0, 1);
    const reveal = Math.min(1, progress * 3.4);
    const fadeOut = Math.min(1, G.fairyPhaseShift / 0.35);
    const alpha = Math.min(reveal, fadeOut);
    const cx = b.x;
    const cy = b.y + b.bob + 62;
    const rx = 138 * (0.45 + 0.55 * Math.min(1, progress * 1.4));
    const ry = rx * 0.34;
    const pulse = 0.5 + 0.5 * Math.sin(G.time * 9);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = `rgba(255, 199, 76, ${(0.12 + 0.05 * pulse).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(255, 228, 148, ${(0.78 + 0.18 * pulse).toFixed(3)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 194, 72, .82)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.78, ry * 0.78, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    ctx.strokeStyle = 'rgba(255, 240, 184, .9)';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([14, 10]);
    ctx.lineDashOffset = -(G.time * 42);
    ctx.beginPath();
    ctx.arc(0, 0, rx * 0.62, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(255, 214, 114, .72)';
    ctx.lineWidth = 1.6;
    ctx.save();
    ctx.rotate(G.time * 0.4);
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(rx * 0.3, 0);
      ctx.lineTo(rx * 0.92, 0);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = 'rgba(255, 238, 176, .92)';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - G.time * 0.3;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * rx * 0.84, Math.sin(a) * rx * 0.84, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }

  function drawBoss() {
    const b = G.boss;
    const cy = b.y + b.bob;

    const phase2 = isFairyStage && b.phase === 2;
    const auraKey = currentLevel + ':' + (phase2 ? 2 : 1);
    if (!layerCache.bossAura || layerCache.bossAuraStage !== auraKey) {
      const auraCanvas = document.createElement('canvas');
      auraCanvas.width = 192;
      auraCanvas.height = 192;
      const ac = auraCanvas.getContext('2d');
      const auraColor = isDragonStage ? '255, 132, 66' : (isFairyStage ? (phase2 ? '255, 225, 165' : '255, 146, 116') : (isMorganaStage ? '158, 103, 255' : '120, 180, 255'));
      const aura = ac.createRadialGradient(96, 96, 6, 96, 96, 96);
      aura.addColorStop(0, `rgba(${auraColor}, .22)`);
      aura.addColorStop(1, `rgba(${auraColor}, 0)`);
      ac.fillStyle = aura;
      ac.fillRect(0, 0, 192, 192);
      layerCache.bossAura = auraCanvas;
      layerCache.bossAuraStage = auraKey;
    }
    ctx.drawImage(layerCache.bossAura, b.x - 96, cy + 5 - 96);

    const usePhase2Sprite = phase2 && images.bossPhase2;
    const h = usePhase2Sprite ? currentStage.phase2H : currentStage.bossH;
    const w = usePhase2Sprite ? h : h * currentStage.bossW;
    ctx.fillStyle = 'rgba(0, 0, 0, .35)';
    ctx.beginPath();
    ctx.ellipse(b.x, cy + h * 0.52, w * 0.42, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    const img = usePhase2Sprite ? images.bossPhase2 : images.boss;
    ctx.imageSmoothingEnabled = false;
    if (img) {
      ctx.drawImage(img, b.x - w / 2, cy - h / 2, w, h);
      if (b.hitFlash > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(0.8, b.hitFlash * 8);
        ctx.drawImage(img, b.x - w / 2, cy - h / 2, w, h);
        ctx.restore();
      }
    } else {
      ctx.fillStyle = isDragonStage ? '#ff9a5c' : '#8db6ff';
      ctx.beginPath();
      ctx.arc(b.x, cy, 34, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawPlayer() {
    const p = G.player;
    const h = 92;
    const w = h * (p.faceUp ? SPRITE.heroBackW : SPRITE.heroW);
    const img = p.faceUp ? images.heroBack : images.hero;

    ctx.fillStyle = 'rgba(0, 0, 0, .35)';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 34, 30, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    const alpha = p.invuln > 0 ? (Math.floor(p.invuln * 14) % 2 === 0 ? 0.4 : 0.9) : 1;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = false;
    if (img) {
      ctx.drawImage(img, p.x - w / 2, p.y + 46 - h, w, h);
    } else {
      ctx.fillStyle = '#ffc56e';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 30, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 判定点
    ctx.beginPath();
    ctx.arc(p.x, p.y + 2, PLAYER_HIT_R, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, .95)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.x, p.y + 2, PLAYER_HIT_R + 3, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(120, 225, 255, .9)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawPlayerShots() {
    const img = images.slash;
    for (const s of G.pShots) {
      ctx.save();
      ctx.translate(s.x, s.y);
      // 新月凸面朝向飞行方向：向上飞时旋转 180°
      if (s.dir < 0) ctx.rotate(Math.PI);
      if (img) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, -SLASH_W / 2, -SLASH_H / 2, SLASH_W, SLASH_H);
      } else {
        ctx.strokeStyle = 'rgba(255, 205, 92, .95)';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-SLASH_W / 3, 0);
        ctx.lineTo(SLASH_W / 3, 0);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function getLightShotSprite() {
    if (layerCache.lightShot) return layerCache.lightShot;
    const cv = document.createElement('canvas');
    cv.width = 64;
    cv.height = 64;
    const c = cv.getContext('2d');

    // 黄白色光弹：暖金色光晕 + 白色亮核
    const glow = c.createRadialGradient(32, 32, 2, 32, 32, 31);
    glow.addColorStop(0, 'rgba(255, 255, 245, 1)');
    glow.addColorStop(0.22, 'rgba(255, 246, 196, .98)');
    glow.addColorStop(0.42, 'rgba(255, 215, 105, .86)');
    glow.addColorStop(0.66, 'rgba(255, 186, 65, .42)');
    glow.addColorStop(1, 'rgba(255, 170, 40, 0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(32, 32, 31, 0, Math.PI * 2);
    c.fill();

    const core = c.createRadialGradient(32, 32, 0, 32, 32, 10);
    core.addColorStop(0, 'rgba(255, 255, 255, 1)');
    core.addColorStop(0.65, 'rgba(255, 252, 228, 1)');
    core.addColorStop(1, 'rgba(255, 230, 150, .9)');
    c.fillStyle = core;
    c.beginPath();
    c.arc(32, 32, 10, 0, Math.PI * 2);
    c.fill();

    c.save();
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = 'rgba(255, 246, 205, .75)';
    c.lineWidth = 2;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(10, 32);
    c.lineTo(54, 32);
    c.moveTo(32, 10);
    c.lineTo(32, 54);
    c.stroke();
    c.restore();

    layerCache.lightShot = cv;
    return cv;
  }

  function getMorganaShotSprite() {
    if (layerCache.morganaShot) return layerCache.morganaShot;
    const cv = document.createElement('canvas');
    cv.width = 64;
    cv.height = 64;
    const c = cv.getContext('2d');

    const glow = c.createRadialGradient(32, 32, 2, 32, 32, 31);
    glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
    glow.addColorStop(0.22, 'rgba(248, 239, 255, 1)');
    glow.addColorStop(0.44, 'rgba(193, 134, 255, .92)');
    glow.addColorStop(0.7, 'rgba(122, 60, 230, .45)');
    glow.addColorStop(1, 'rgba(72, 20, 160, 0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(32, 32, 31, 0, Math.PI * 2);
    c.fill();

    const core = c.createRadialGradient(32, 32, 0, 32, 32, 9);
    core.addColorStop(0, 'rgba(255, 255, 255, 1)');
    core.addColorStop(0.62, 'rgba(246, 235, 255, 1)');
    core.addColorStop(1, 'rgba(183, 120, 255, .95)');
    c.fillStyle = core;
    c.beginPath();
    c.arc(32, 32, 9, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = 'rgba(172, 96, 255, .85)';
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(32, 32, 12.5, 0, Math.PI * 2);
    c.stroke();

    layerCache.morganaShot = cv;
    return cv;
  }

  function getVoidReflectSprite() {
    if (layerCache.voidReflect) return layerCache.voidReflect;
    const cv = document.createElement('canvas');
    cv.width = 64;
    cv.height = 64;
    const c = cv.getContext('2d');

    const glow = c.createRadialGradient(32, 32, 4, 32, 32, 31);
    glow.addColorStop(0, 'rgba(95, 36, 150, .97)');
    glow.addColorStop(0.36, 'rgba(47, 16, 84, .97)');
    glow.addColorStop(0.64, 'rgba(119, 52, 196, .75)');
    glow.addColorStop(1, 'rgba(80, 30, 150, 0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(32, 32, 31, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = 'rgba(9, 3, 20, .98)';
    c.beginPath();
    c.arc(32, 32, 10.5, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(207, 133, 255, .95)';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(32, 32, 12.5, 0, Math.PI * 2);
    c.stroke();

    c.strokeStyle = 'rgba(153, 80, 235, .65)';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(13, 32);
    c.lineTo(51, 32);
    c.moveTo(32, 13);
    c.lineTo(32, 51);
    c.stroke();

    layerCache.voidReflect = cv;
    return cv;
  }

  function getMorganaCloneSprite() {
    if (layerCache.morganaClone) return layerCache.morganaClone;
    const img = images.boss;
    if (!img) return null;
    const cv = document.createElement('canvas');
    cv.width = img.naturalWidth || 124;
    cv.height = img.naturalHeight || 128;
    const c = cv.getContext('2d');
    c.imageSmoothingEnabled = false;
    c.drawImage(img, 0, 0, cv.width, cv.height);
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = 'rgba(120, 56, 190, .58)';
    c.fillRect(0, 0, cv.width, cv.height);
    c.fillStyle = 'rgba(230, 190, 255, .12)';
    c.fillRect(0, 0, cv.width, cv.height);
    layerCache.morganaClone = cv;
    return cv;
  }

  function getSnowflakeSprite() {
    if (layerCache.snowflake) return layerCache.snowflake;
    const cv = document.createElement('canvas');
    cv.width = 64;
    cv.height = 64;
    const c = cv.getContext('2d');
    c.translate(32, 32);

    // 光晕也预先烘焙到贴图里，不再使用每帧的 shadowBlur
    const glow = c.createRadialGradient(0, 0, 2, 0, 0, 30);
    glow.addColorStop(0, 'rgba(130, 195, 255, .28)');
    glow.addColorStop(1, 'rgba(130, 195, 255, 0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(0, 0, 30, 0, Math.PI * 2);
    c.fill();

    const arms = (width, color) => {
      c.lineWidth = width;
      c.strokeStyle = color;
      c.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        const dx = Math.cos(a);
        const dy = Math.sin(a);
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(dx * 24, dy * 24);
        c.moveTo(dx * 14, dy * 14);
        c.lineTo(dx * 21 + Math.cos(a + Math.PI / 3) * 7, dy * 21 + Math.sin(a + Math.PI / 3) * 7);
        c.moveTo(dx * 14, dy * 14);
        c.lineTo(dx * 21 + Math.cos(a - Math.PI / 3) * 7, dy * 21 + Math.sin(a - Math.PI / 3) * 7);
        c.stroke();
      }
    };
    arms(5, 'rgba(36, 76, 140, .85)');
    arms(2.2, 'rgba(244, 251, 255, 1)');

    c.beginPath();
    c.fillStyle = 'rgba(246, 252, 255, 1)';
    c.strokeStyle = 'rgba(36, 76, 140, .9)';
    c.lineWidth = 1.6;
    c.arc(0, 0, 3.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    layerCache.snowflake = cv;
    return cv;
  }

  function drawEnemyShots() {
    if (!G.eShots.length) return;
    const swordPhase = isFairyStage && G.boss && G.boss.phase === 2;
    const lightStage = isFairyStage && !swordPhase;
    const morganaShot = isMorganaStage;
    const sprite = morganaShot ? getMorganaShotSprite() : (lightStage ? getLightShotSprite() : getSnowflakeSprite());
    const trailLength = swordPhase ? 18 : (morganaShot ? 20 : 14);

    // 第一、三关雪花弹幕；第四关光弹/利剑；第五关摩根娜的紫白色机关枪弹幕
    ctx.save();
    ctx.strokeStyle = morganaShot
      ? 'rgba(196, 132, 255, .36)'
      : (swordPhase ? 'rgba(255, 232, 144, .32)' : (lightStage ? 'rgba(255, 221, 132, .34)' : 'rgba(160, 212, 255, .22)'));
    ctx.lineWidth = swordPhase || lightStage || morganaShot ? 3 : 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const s of G.eShots) {
      const mag = Math.hypot(s.vx, s.vy) || 1;
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - (s.vx / mag) * trailLength, s.y - (s.vy / mag) * trailLength);
    }
    ctx.stroke();
    ctx.restore();

    const swordImg = images.swordPhase2;
    const swordLen = 64;
    const swordWid = swordLen * 300 / 1100;
    ctx.imageSmoothingEnabled = true;
    for (const s of G.eShots) {
      if (swordPhase) {
        ctx.save();
        ctx.translate(s.x, s.y);
        // 剑尖朝向弹幕飞行方向
        ctx.rotate(Math.atan2(s.vy, s.vx) + Math.PI / 2);
        if (swordImg) {
          ctx.drawImage(swordImg, -swordWid / 2, -swordLen / 2, swordWid, swordLen);
        } else {
          ctx.fillStyle = '#ffe24a';
          ctx.beginPath();
          ctx.moveTo(0, -swordLen / 2);
          ctx.lineTo(swordWid * 0.65, 0);
          ctx.lineTo(0, swordLen / 2);
          ctx.lineTo(-swordWid * 0.65, 0);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
        continue;
      }
      const size = morganaShot
        ? (s.r + 5.5) * 3.4 * (1 + 0.06 * Math.sin(G.time * 18 + s.rot * 1.3))
        : (lightStage
          ? (s.r + 5.5) * 3.8 * (1 + 0.08 * Math.sin(G.time * 12 + s.rot * 1.7))
          : (s.r + 5.5) * (64 / 24));
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
      ctx.restore();
    }
  }

  function drawVignette() {
    if (!layerCache.vignette) {
      const cv = document.createElement('canvas');
      cv.width = ARENA_W;
      cv.height = ARENA_H;
      const c = cv.getContext('2d');
      const v = c.createRadialGradient(640, 360, 330, 640, 360, 800);
      v.addColorStop(0, 'rgba(0, 0, 0, 0)');
      v.addColorStop(1, 'rgba(0, 0, 0, .4)');
      c.fillStyle = v;
      c.fillRect(0, 0, ARENA_W, ARENA_H);
      layerCache.vignette = cv;
    }
    ctx.drawImage(layerCache.vignette, 0, 0);
  }

  function render() {
    ctx.save();
    ctx.clearRect(0, 0, ARENA_W, ARENA_H);

    if (G.shake > 0) {
      ctx.translate(
        (Math.random() - 0.5) * G.shake,
        (Math.random() - 0.5) * G.shake
      );
    }

    drawArena();
    drawSnow();
    drawEmberField();
    drawTelegraph();
    drawBossSlashWarn();
    drawFlameWarnings();
    drawFireballMarkers();
    drawIceTrail();
    drawGlacierSpikes();
    if (G.boss) drawGlacierBossWarning(G.boss);
    if (G.boss && G.fairyPhaseShift > 0) drawFairyPhaseCircle(G.boss);
    if (G.wolfCharge) drawWolfLane(G.wolfCharge.laneX, G.wolfCharge.dir, 0.45);
    drawMorganaTeleportFx();
    if (G.boss) drawBoss();
    if (G.boss) drawFairyShield(G.boss);
    if (G.wolfCharge) drawWolfChargeSprite();
    drawMorganaGrid();
    drawMorganaSkeletons();
    drawMorganaClones();
    drawEnemyShots();
    drawMorganaReflectedShots();
    if (G.player) drawPlayer();
    drawFlameSlashes();
    if (G.dragon) drawDragon();
    drawFireballs();
    drawBossSlashShots();
    drawPlayerShots();
    drawIceWall();
    drawGlacierShots();
    drawIceHeads();
    drawFreezeOverlay();
    drawFairySwords();
    drawHolyBeams();
    drawHolyBursts();
    drawPhase2Beams();
    drawPhase2BeamShots();
    drawVignette();

    ctx.restore();
  }

  /* ---------------- 自适应缩放 ---------------- */
  function resize() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const fit = Math.min(vw / ARENA_W, vh / ARENA_H);
    const cssW = Math.max(1, Math.round(ARENA_W * fit));
    const cssH = Math.max(1, Math.round(ARENA_H * fit));

    frameEl.style.width = cssW + 'px';
    frameEl.style.height = cssH + 'px';
    frameEl.style.setProperty('--u', String(cssW / ARENA_W));

    const dpr = Math.max(0.55, Math.min(window.devicePixelRatio || 1, 2) * renderScale);
    canvas.width = Math.max(1, Math.round(cssW * dpr));
    canvas.height = Math.max(1, Math.round(cssH * dpr));
    ctx.setTransform((cssW / ARENA_W) * dpr, 0, 0, (cssH / ARENA_H) * dpr, 0, 0);
  }

  // 帧时间持续偏高时自动降低画布渲染分辨率，优先保证操作流畅
  function monitorFramePerformance(rawDt) {
    if (rawDt <= 0 || rawDt > 0.12) return;
    const ms = rawDt * 1000;
    perfAvgMs += (ms - perfAvgMs) * 0.05;
    if (perfAvgMs > 22.5) {
      perfSlowTime += rawDt;
      if (perfSlowTime > 1.2 && renderScale > 0.65) {
        renderScale = Math.max(0.65, renderScale - 0.13);
        perfSlowTime = 0;
        perfAvgMs = 16.7;
        resize();
      }
    } else {
      perfSlowTime = Math.max(0, perfSlowTime - rawDt * 0.5);
    }
  }

  /* ---------------- 触屏操作 ---------------- */
  function setupTouchControls() {
    if (touchDpad) {
      // 十字方向键：支持多指同时按住方向键斜向移动，也支持按住后滑到相邻方向键
      const pointers = new Map();
      const syncDpad = () => {
        const dirs = new Set();
        for (const pointer of pointers.values()) {
          if (pointer.btn) dirs.add(pointer.btn.dataset.dir);
        }
        let x = 0;
        let y = 0;
        if (dirs.has('left')) x -= 1;
        if (dirs.has('right')) x += 1;
        if (dirs.has('up')) y -= 1;
        if (dirs.has('down')) y += 1;
        G.touch.active = dirs.size > 0;
        G.touch.x = x;
        G.touch.y = y;
        touchDpad.querySelectorAll('.touch-dpad__btn').forEach((btn) => {
          btn.classList.toggle('is-pressed', Array.from(pointers.values()).some((p) => p.btn === btn));
        });
      };
      const setPointerButton = (pointerId, btn) => {
        if (btn) pointers.set(pointerId, { btn });
        else pointers.delete(pointerId);
        syncDpad();
      };
      const buttonUnder = (clientX, clientY) => {
        const el = document.elementFromPoint(clientX, clientY);
        if (!el || !el.closest) return null;
        const btn = el.closest('.touch-dpad__btn');
        return btn && touchDpad.contains(btn) ? btn : null;
      };
      const insideDpad = (clientX, clientY) => {
        const rect = touchDpad.getBoundingClientRect();
        return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
      };
      touchDpad.addEventListener('pointerdown', (e) => {
        if (G.mode !== 'playing') return;
        const target = e.target.closest ? e.target.closest('.touch-dpad__btn') : null;
        if (!target) return;
        e.preventDefault();
        try { touchDpad.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
        setPointerButton(e.pointerId, target);
      });
      touchDpad.addEventListener('pointermove', (e) => {
        if (!pointers.has(e.pointerId)) return;
        e.preventDefault();
        const btn = buttonUnder(e.clientX, e.clientY);
        if (btn) {
          setPointerButton(e.pointerId, btn);
        } else if (!insideDpad(e.clientX, e.clientY)) {
          // 手指滑出整个十字键区域时松开方向
          setPointerButton(e.pointerId, null);
        }
        // 手指在中心或按钮间隙时保持上一个方向，避免断触
      });
      const releasePointer = (e) => {
        if (!pointers.has(e.pointerId)) return;
        setPointerButton(e.pointerId, null);
      };
      touchDpad.addEventListener('pointerup', releasePointer);
      touchDpad.addEventListener('pointercancel', releasePointer);
      touchDpad.addEventListener('lostpointercapture', releasePointer);
      touchDpad.addEventListener('contextmenu', (e) => e.preventDefault());
      resetDpadInput = () => {
        pointers.clear();
        syncDpad();
      };
    }

    if (btnTouchAttack) {
      const pressAttack = (e) => {
        if (G.mode !== 'playing') return;
        e.preventDefault();
        G.touch.shooting = true;
        btnTouchAttack.classList.add('is-pressed');
        try { btnTouchAttack.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
      };
      const releaseAttack = (e) => {
        if (e) e.preventDefault();
        G.touch.shooting = false;
        btnTouchAttack.classList.remove('is-pressed');
      };
      btnTouchAttack.addEventListener('pointerdown', pressAttack);
      btnTouchAttack.addEventListener('pointerup', releaseAttack);
      btnTouchAttack.addEventListener('pointercancel', releaseAttack);
      btnTouchAttack.addEventListener('lostpointercapture', releaseAttack);
      btnTouchAttack.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    if (btnTouchPause) {
      btnTouchPause.addEventListener('click', () => {
        if (G.mode === 'playing') pauseGame();
        else if (G.mode === 'paused') resumeGame();
      });
    }

    if (btnContinuePortrait) {
      btnContinuePortrait.addEventListener('click', () => {
        document.body.classList.add('allow-portrait');
        updateRotateHint();
      });
    }
  }

  /* ---------------- 主循环 ---------------- */
  let lastFrame = 0;
  function tick(now) {
    const rawDt = lastFrame ? (now - lastFrame) / 1000 : 0.016;
    const dt = Math.min(0.05, rawDt);
    lastFrame = now;

    updateSnow(dt);

    if (G.mode === 'intro') {
      G.introTimer -= dt;
      if (G.introTimer <= 0) {
        introEl.classList.add('is-hidden');
        startPreBattleStory();
      }
    } else if (G.mode === 'playing') {
      updatePlaying(dt);
      if (G.mode === 'playing') monitorFramePerformance(rawDt);
    }

    syncRotatePause();
    render();
    window.requestAnimationFrame(tick);
  }

  /* ---------------- 输入 ---------------- */
  window.addEventListener('keydown', (e) => {
    ensureGameMusic();
    const code = e.code;

    if (code === 'Escape') {
      if (G.mode === 'playing') {
        e.preventDefault();
        pauseGame();
      } else if (G.mode === 'paused') {
        e.preventDefault();
        resumeGame();
      }
      return;
    }

    if (G.mode !== 'playing') return;

    if (GAME_CODES.has(code)) {
      e.preventDefault();
      G.keys.add(code);
    }
  });

  window.addEventListener('keyup', (e) => {
    G.keys.delete(e.code);
  });

  window.addEventListener('blur', () => {
    G.keys.clear();
  });

  document.addEventListener('pointerdown', ensureGameMusic);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && G.mode === 'playing') pauseGame();
  });

  /* ---------------- 按钮 ---------------- */
  btnResume.addEventListener('click', resumeGame);
  btnPauseTitle.addEventListener('click', () => {
    window.location.href = 'index.html?skipIntro=1';
  });
  btnRetry.addEventListener('click', () => {
    resetRun(false);
  });
  btnResultTitle.addEventListener('click', () => {
    window.location.href = 'index.html?skipIntro=1';
  });
  if (btnNextLevel) {
    btnNextLevel.addEventListener('click', () => {
      const nextStage = STAGES[currentLevel + 1];
      if (nextStage) window.location.href = 'game.html?level=' + nextStage.id;
    });
  }

  window.addEventListener('resize', resize);
  window.addEventListener('resize', updateRotateHint);
  window.addEventListener('orientationchange', updateRotateHint);

  /* ---------------- 初始化 ---------------- */
  applyStageUi();
  if (isTouch) {
    const pauseDesc = pauseEl ? pauseEl.querySelector('.overlay__desc') : null;
    if (pauseDesc) pauseDesc.textContent = '左侧十字键移动　·　按住右侧「攻击」键向前射击';
  }
  setupTouchControls();
  updateRotateHint();
  resize();
  resetRun(true);
  writeSave({ startedAt: Date.now() });
  window.requestAnimationFrame(tick);

  // 调试入口：仅在地址栏带 ?debug 时暴露内部状态，便于本地测试
  if (urlParams.has('debug')) {
    window.__knight = {
      G,
      images,
      stage: currentStage,
      get renderScale() { return renderScale; },
      get perfAvgMs() { return perfAvgMs; },
    };
  }
})();
