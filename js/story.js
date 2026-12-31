(function () {
  'use strict';

  /* ---------------- 角色立绘 ---------------- */
  const CHARACTERS = {
    alice: { name: '艾莉丝', root: 'alice', image: 'assets/story-alice.webp' },
    ireina: { name: '依蕾娜', root: 'ireina', image: 'assets/story-ireina.webp' },
    ireinaMagic: { name: '依蕾娜（魔法武装）', root: 'ireina', image: 'assets/story-ireina-magic.webp' },
    yankai: { name: '炎铠', root: 'yankai', image: 'assets/story-yankai.webp' },
    elsa: { name: '艾露莎', root: 'elsa', image: 'assets/story-elsa.webp' },
    elsaMagic: { name: '艾露莎（魔法武装）', root: 'elsa', image: 'assets/story-elsa-magic.webp' },
    morgana: { name: '摩根娜', root: 'morgana', image: 'assets/story-morgana.webp' },
  };

  /* ---------------- 剧情文本 ----------------
     约定：
     - speaker 为 null 时是旁白；旁白默认隐藏立绘。
     - 台词中的非说话角色保留在场景里，但会变暗。
     - 同一角色的“魔法武装”和普通形态会自动切换立绘。
  */
  const STORIES = {
    '1:pre': {
      cast: ['alice', 'ireina'],
      lines: [
        { speaker: null, text: '寒冷的雪原之上，一位身穿铠甲的橙发女骑士，手握羊皮纸地图，一步一步走着，身后留下一道道踏过的雪印。骑士名为艾莉丝，目标是打败帝国所有骑士，成为最强的骑士。' },
        { speaker: null, text: '这不，她的面前，其中一个目标出现:白狼少女依蕾娜。' },
        { speaker: 'ireina', text: '你是谁？' },
        { speaker: 'alice', text: '要打败你的人。' },
      ],
    },
    '1:post': {
      cast: ['alice', 'ireina'],
      lines: [
        { speaker: 'alice', text: '你输了。' },
        { speaker: 'ireina', text: '你个混蛋，趁人没反应过来就发起攻击，你这是突袭！' },
        { speaker: 'alice', text: '对了，城里怎么走呀？' },
        { speaker: 'ireina', text: '谁要告诉你，你自己找吧，哼~' },
      ],
    },

    '2:pre': {
      cast: ['alice', 'yankai'],
      lines: [
        { speaker: null, text: '一道草原小道上，艾莉丝漫无目的的走着，很显然她是迷路了，这时，天上一道黑影掠过，一条火焰巨龙落下，在一旁的水池里舔着水喝。龙背上，一位身穿龙鳞铠甲的骑士跳下。' },
        { speaker: 'alice', text: '喂，你知道城里怎么去啊。' },
        { speaker: 'yankai', text: '我不叫喂，我叫炎铠，我知道城里怎么去，来打一架吧，赢了我就告诉你。' },
        { speaker: 'alice', text: '我也正有此意。' },
      ],
    },
    '2:post': {
      cast: ['alice', 'yankai'],
      lines: [
        { speaker: 'yankai', text: '真厉害，你赢了。从这里，再往那里就到城里了。' },
        { speaker: 'alice', text: '好，我知道了。' },
        { speaker: 'yankai', text: '等一下等一下，你走反了。' },
      ],
    },

    '3:pre': {
      cast: ['alice', 'ireina'],
      lines: [
        { speaker: null, text: '通过炎铠的指引，艾莉丝终于来到了维多利亚城，但在城门口，一位不速之客挡住了她。' },
        { speaker: 'ireina', text: '呵哈哈哈，我就知道没有我的指引你也会来到城里，不过也到此为止了，这次我会击败你的，魔法武装！' },
        { speaker: 'ireinaMagic', text: '让你尝尝我真正的实力吧。' },
        { speaker: 'alice', text: '手下败将而已，放马过来吧。' },
      ],
    },
    '3:post': {
      cast: ['alice', 'ireinaMagic'],
      lines: [
        { speaker: 'ireinaMagic', text: '别打啦，别打了，再打我就要被打死了。(一边说着，一边解除魔法武装）' },
        { speaker: 'alice', text: '投降吧。' },
        { speaker: 'ireina', text: '我投降，我投降，你进城去吧。' },
      ],
    },

    '4:pre': {
      cast: ['alice', 'elsa'],
      lines: [
        { speaker: null, text: '进入维多利亚城，中央广场上，一位红发骑士正在巡视，那正是艾莉丝进城的首要目标，妖精骑士艾露莎。' },
        { speaker: null, text: '艾莉丝拍向艾露莎的后背......' },
        { speaker: 'elsa', text: '？，你是？' },
        { speaker: 'alice', text: '骑士艾莉丝，向你发出挑战。' },
        { speaker: 'elsa', text: '哦这样呀，先等一下，四周的人群先撤离一下，这里有点事情要处理，有些危险，（等人群撤离），来吧。' },
        { speaker: 'alice', text: '哦！' },
      ],
    },
    '4:mid': {
      cast: ['alice', 'elsa'],
      lines: [
        { speaker: 'elsa', text: '很厉害嘛，那么我也得拿出真本事了，魔法武装！如天使般闪耀的星辰妖精！' },
        { speaker: 'elsaMagic', text: '让你尝尝这招的厉害。' },
      ],
    },
    '4:post': {
      cast: ['alice', 'elsa'],
      lines: [
        { speaker: null, text: '艾露莎的魔法武装解除，身上带伤瘫坐在地上。' },
        { speaker: 'elsa', text: '很厉害嘛，话说为啥要挑战我呀？' },
        { speaker: 'alice', text: '我要打败帝国所有厉害的骑士，然后成为最强的那个骑士。' },
        { speaker: 'elsa', text: '哦哦，很厉害的梦想啊。' },
        { speaker: null, text: '就在两人闲聊之时，一旁出一个紫色法阵，一个白发魔法师从法阵出现。' },
      ],
    },

    '5:pre': {
      cast: ['alice', 'elsa', 'morgana'],
      lines: [
        { speaker: 'alice', text: '你是谁？' },
        { speaker: 'elsa', text: '这是，帝国大法师摩根娜。' },
        { speaker: 'morgana', text: '橙发那个，就是你一直在挑战各个帝国骑士是吧，你已经把帝国搅得不得安宁了，收手吧，我还能饶过你。' },
        { speaker: 'alice', text: '才不要哩，帝国大法师是吧，也有挑战的意义。' },
      ],
    },
    '5:post': {
      cast: ['elsa', 'morgana'],
      lines: [
        { speaker: null, text: '仅仅几招下去，艾莉丝就被打的不省人事。' },
        { speaker: 'morgana', text: '丫头，就这点本事，还得练呐，艾露莎，还能动吧，把她拖下去。' },
        { speaker: 'elsa', text: '啊......是！' },
      ],
    },
  };

  // 台词里括号中的内容是动作描写，只用于演出，不显示在对话框里。
  function stripActionText(text) {
    return text
      .replace(/[（(][^（）()]*[）)]/g, '')
      .replace(/[，,]\s*[，,]/g, '，')
      .replace(/[，,]\s*([。！？!?])/g, '$1')
      .replace(/^[，,、]\s*/, '')
      .trim();
  }

  Object.keys(STORIES).forEach((sceneKey) => {
    for (const line of STORIES[sceneKey].lines) {
      if (line.speaker) line.text = stripActionText(line.text);
    }
  });

  let els = null;
  let active = null;
  const preloadedImages = [];

  function preloadImages() {
    Object.keys(CHARACTERS).forEach((key) => {
      const char = CHARACTERS[key];
      if (!char || !char.image) return;
      const img = new Image();
      img.src = char.image;
      preloadedImages.push(img);
    });
  }

  function ensureElements() {
    if (els) return els;
    const layer = document.getElementById('story-layer');
    const bg = document.getElementById('story-bg');
    const cast = document.getElementById('story-cast');
    const name = document.getElementById('story-name');
    const text = document.getElementById('story-text');
    const hint = document.getElementById('story-hint');
    const skip = document.getElementById('story-skip');
    if (!layer || !cast || !name || !text || !hint || !skip) return null;
    els = { layer, bg, cast, name, text, hint, skip };
    els.layer.addEventListener('pointerdown', (event) => {
      if (!active) return;
      if (event.target && event.target.closest && event.target.closest('.story-layer__skip')) return;
      event.preventDefault();
      advance();
    });
    els.skip.addEventListener('pointerdown', (event) => event.stopPropagation());
    els.skip.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (active) finishActive(true);
    });
    return els;
  }

  function getSpeakerChar(speaker) {
    return speaker && CHARACTERS[speaker] ? CHARACTERS[speaker] : null;
  }

  function advance() {
    if (!active) return;
    if (active.index < active.lines.length - 1) {
      active.index += 1;
      paintLine();
    } else {
      finishActive(true);
    }
  }

  function onKeyDown(event) {
    if (!active) return;
    if (event.target && event.target.id === 'story-skip') return;
    if (event.code !== 'Space' && event.code !== 'Enter') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.repeat) return;
    advance();
  }

  function attachInput() {
    window.addEventListener('keydown', onKeyDown, true);
  }

  function detachInput() {
    window.removeEventListener('keydown', onKeyDown, true);
  }

  function finishActive(result) {
    if (!active) return;
    const session = active;
    active = null;
    detachInput();
    if (els) {
      els.layer.hidden = true;
      els.cast.hidden = true;
      els.name.hidden = true;
    }
    document.body.classList.remove('is-story-active');
    session.resolve(result);
  }

  function positionsForCount(count) {
    if (count <= 1) return [50];
    if (count === 2) return [30, 70];
    if (count === 3) return [15, 50, 85];
    return Array.from({ length: count }, (_, i) => ((i + 0.5) / count) * 100);
  }

  function renderCast(activeId) {
    const cast = active.cast;
    els.cast.dataset.count = String(cast.length);
    const signature = cast.join('|');
    if (els.cast.dataset.signature !== signature) {
      els.cast.dataset.signature = signature;
      els.cast.textContent = '';
      const positions = positionsForCount(cast.length);
      cast.forEach((id, index) => {
        const char = CHARACTERS[id];
        if (!char) return;
        const slot = document.createElement('div');
        slot.className = 'story-character';
        slot.dataset.character = id;
        slot.style.left = positions[index] + '%';
        const img = document.createElement('img');
        img.src = char.image;
        img.alt = char.name;
        img.draggable = false;
        slot.appendChild(img);
        els.cast.appendChild(slot);
      });
    }
    const slots = Array.from(els.cast.children);
    slots.forEach((slot, index) => {
      const id = cast[index];
      const isActive = Boolean(activeId) && id === activeId;
      slot.classList.toggle('is-active', isActive);
      slot.classList.toggle('is-dim', !isActive);
    });
  }

  function paintLine() {
    if (!active || !els) return;
    const line = active.lines[active.index];
    const speakerChar = getSpeakerChar(line.speaker);
    let activeId = null;

    if (speakerChar) {
      activeId = line.speaker;
      const speakerRoot = speakerChar.root || line.speaker;
      const existingIndex = active.cast.findIndex((id) => {
        const char = CHARACTERS[id];
        return char && (char.root || id) === speakerRoot;
      });
      if (existingIndex >= 0) {
        active.cast[existingIndex] = line.speaker;
      } else {
        active.cast.push(line.speaker);
      }
    }

    if (speakerChar || line.showCast) {
      els.cast.hidden = false;
      renderCast(activeId);
    } else {
      els.cast.hidden = true;
    }

    if (speakerChar) {
      els.name.hidden = false;
      els.name.textContent = speakerChar.name;
      els.name.classList.remove('is-narration');
      els.text.classList.remove('is-narration');
    } else {
      els.name.hidden = true;
      els.name.textContent = '';
      els.text.classList.add('is-narration');
    }

    els.text.textContent = line.text;
    els.hint.textContent = active.index >= active.lines.length - 1 ? '点击结束' : '点击 / 空格继续';
  }

  function has(sceneKey) {
    return Object.prototype.hasOwnProperty.call(STORIES, sceneKey);
  }

  function play(sceneKey, options) {
    const scene = STORIES[sceneKey];
    if (!scene) return Promise.resolve(false);
    if (active) {
      console.warn('KnightStory: a story scene is already active');
      return Promise.resolve(false);
    }
    if (!ensureElements()) return Promise.resolve(false);

    return new Promise((resolve) => {
      if (els.bg) {
        const background = options && options.background;
        els.bg.style.backgroundImage = background ? 'url("' + background + '")' : '';
      }
      els.cast.textContent = '';
      els.cast.dataset.signature = '';
      els.cast.hidden = true;
      els.name.hidden = true;
      els.text.textContent = '';
      els.text.classList.remove('is-narration');
      els.layer.hidden = false;
      document.body.classList.add('is-story-active');
      active = {
        scene,
        lines: scene.lines,
        index: 0,
        cast: scene.cast.slice(),
        resolve,
      };
      attachInput();
      paintLine();
    });
  }

  preloadImages();

  window.KnightStory = {
    has,
    play,
    skip: () => finishActive(true),
    advance,
    isActive: () => Boolean(active),
    characters: CHARACTERS,
    scenes: STORIES,
  };
})();
