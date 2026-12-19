/* MIT. Local sparring demo. Only the host connects visual contacts to gameplay. */
(async () => {
  const find = (id) => document.getElementById(id);
  const actions = document.querySelectorAll('[data-action]');
  const scene = find('stage');
  const ctx = scene.getContext('2d');
  const data = globalThis.CHARACTER_MANIFEST;
  const slow = find('speed');
  const audio = find('audio');
  const keys = new Set();
  const touches = new Map();
  const sounds = {};
  let pace = 1;
  let sound = false;
  let previous, previousRange, previousHold;
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.onload = resolve;
      tag.onerror = () => reject(new Error('Missing ' + src));
      tag.src = src;
      document.head.appendChild(tag);
    });
  }

  try {
    if (!data) throw new Error('Missing manifest.js');
    const advanced = data.tier === 'pro';
    const mage = data.preset === 'mage';
    const locale =
      new URLSearchParams(location.search).get('lang') || navigator.language;
    const zh = mage && /^zh\b/i.test(locale);
    const primary = document.querySelector('[data-action="attack"]');
    const sky = new Image();
    sky.src = 'arena.jpg';
    const opponent = new Image();
    opponent.src = 'assets/target.png';
    if (advanced) {
      await loadScript('rig.js');
      await loadScript('pro.js');
    }
    const actor = await GameCharacter.create({ manifest: data });
    await Promise.all([sky.decode(), opponent.decode()]);
    for (const key of ['swing', 'impact', 'hurt', 'reset']) {
      sounds[key] = new Audio('sfx/' + key + '.wav');
      sounds[key].volume = 0.5;
    }
    function onCue(key) {
      if (!sound) return;
      const voice = sounds[key];
      voice.currentTime = 0;
      voice.play().catch(() => {});
    }
    const duel = GameCharacterDuel.create({
      actor,
      manifest: data,
      opponent,
      onCue,
    });
    document.title = data.name + ' · Game Character';
    find('name').textContent = data.name;
    find('tier').textContent = advanced ? 'Pro' : 'Free';
    find('preset').textContent = data.preset;
    find('motion').textContent =
      data.timing.attackMs +
      ' ms attack · ' +
      data.timing.impactMs +
      ' ms impact';
    if (mage) {
      const seconds = (data.cast?.chargeMs ?? 1200) / 1000;
      find('motion').textContent = zh
        ? '长按 J 或空格蓄力，松开施法 · ' + seconds + ' 秒蓄满'
        : 'Hold J or Space · Release to cast · ' + seconds + ' s to full power';
      find('mode').textContent = zh ? '法术训练场' : 'Spell practice';
      find('attack').textContent = zh ? '蓄力' : 'Charge';
      primary
        .querySelector('path')
        .setAttribute('d', 'M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9Z');
      scene.setAttribute(
        'aria-label',
        zh
          ? '方向键移动，长按 J 或空格蓄力，松开施法。K 受击，L 倒地，R 重置。'
          : 'Arrow keys move. Hold J or Space to charge. Release to cast. K takes a hit, L falls and R resets.'
      );
      if (zh) {
        document.documentElement.lang = 'zh-CN';
        document.querySelector('nav').setAttribute('aria-label', '角色动作');
        for (const [id, label] of Object.entries({
          score: '命中',
          hurt: '受击',
          death: '倒地',
          reset: '重置',
        }))
          find(id).textContent = label;
        audio.setAttribute('aria-label', '音效');
        slow.setAttribute('aria-label', '慢动作');
      }
    }

    audio.onclick = () => {
      sound = !sound;
      audio.setAttribute('aria-pressed', String(sound));
      if (sound) onCue('reset');
      else for (const voice of Object.values(sounds)) voice.pause();
    };
    slow.onclick = () => {
      pace = pace === 1 ? 0.35 : 1;
      slow.setAttribute('aria-pressed', String(pace !== 1));
    };
    // Let Space attack after pointer input, while Tab + Space still activates controls.
    document.addEventListener('click', (event) => {
      if (event.detail > 0) event.target.closest('button')?.blur();
    });
    // A tap may start and finish between draws. Give short taps one step.
    let tapDirection = 0;
    let tapLeft = 0;
    function startStep(direction) {
      tapDirection = direction;
      tapLeft = actor.state === 'idle' ? 0.155 : 0;
    }
    function act(action) {
      tapLeft = 0;
      if (duel.play(action)) owner = null;
    }
    // Only the initiating key/pointer can release a held spell. Treat
    // interruption or lost capture as a cancellation, never a delayed cast.
    let owner = null;
    function begin(id) {
      if (!duel.play('charge')) return;
      owner = id;
      tapLeft = 0;
    }
    function end(id, cancel = false) {
      if (id !== owner) return;
      owner = null;
      if (cancel) duel.play('idle');
      else duel.release();
    }
    for (const button of actions) {
      if (mage && button === primary) {
        button.onpointerdown = (event) => {
          if (event.button !== 0) return;
          button.setPointerCapture(event.pointerId);
          begin(event.pointerId);
        };
        button.onpointerup = (event) => end(event.pointerId);
        button.onpointercancel = button.onlostpointercapture = (event) =>
          end(event.pointerId, true);
        // Preserve a single activation via Enter or assistive technology.
        button.onclick = (event) => {
          if (event.detail === 0) act('attack');
        };
      } else button.onclick = () => act(button.dataset.action);
    }
    for (const button of document.querySelectorAll('[data-move]')) {
      if (zh)
        button.setAttribute(
          'aria-label',
          button.dataset.move === '-1' ? '向左' : '向右'
        );
      button.onpointerdown = (event) => {
        button.setPointerCapture(event.pointerId);
        touches.set(event.pointerId, Number(button.dataset.move));
        startStep(Number(button.dataset.move));
        button.dataset.held = 'true';
      };
      button.onlostpointercapture = (event) => {
        touches.delete(event.pointerId);
        button.dataset.held = 'false';
      };
      button.onclick = (event) => {
        if (event.detail === 0) startStep(Number(button.dataset.move));
      };
    }
    const moves = { ArrowLeft: -1, ArrowRight: 1, KeyA: -1, KeyD: 1 };
    const commands = {
      KeyJ: 'attack',
      Space: 'attack',
      KeyK: 'hurt',
      KeyL: 'death',
      KeyR: 'reset',
    };
    window.addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.code;
      if (
        key === 'Space' &&
        event.target.matches?.('button:focus-visible') &&
        !(mage && event.target === primary)
      )
        return;
      if (!moves[key] && !commands[key]) return;
      event.preventDefault();
      if (moves[key]) {
        keys.add(key);
        if (!event.repeat) startStep(moves[key]);
      }
      if (event.repeat || !commands[key]) return;
      if (mage && commands[key] === 'attack') begin(key);
      else act(commands[key]);
    });
    window.addEventListener('keyup', (event) => {
      keys.delete(event.code);
      end(event.code);
    });
    function cancelInput() {
      if (duel.charging) act('idle');
      keys.clear();
      touches.clear();
      tapLeft = 0;
    }
    window.addEventListener('blur', cancelInput);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelInput();
    });
    function axis() {
      let v = 0;
      for (const key of keys) v += moves[key];
      for (const t of touches.values()) v += t;
      return touches.size || keys.size
        ? Math.sign(v)
        : tapLeft > 0
          ? tapDirection
          : 0;
    }
    function resize() {
      const ratio = Math.min(2, devicePixelRatio || 1);
      scene.width = Math.round(scene.clientWidth * ratio);
      scene.height = Math.round(scene.clientHeight * ratio);
    }
    resize();
    new ResizeObserver(resize).observe(scene);
    let last = performance.now();
    function tick(now) {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05)) * pace;
      last = now;
      duel.step(dt, axis());
      tapLeft = Math.max(0, tapLeft - dt);
      duel.draw(ctx, 0, 0, scene.width, scene.height, sky);
      if (duel.charging) {
        const power = Math.floor(100 * duel.charge) + '%';
        if (find('power').textContent !== power)
          find('power').textContent = power;
        primary.style.setProperty('--power', String(duel.charge));
      }
      if (previous !== actor.state || previousHold !== duel.charging) {
        previous = actor.state;
        previousHold = duel.charging;
        primary.dataset.held = String(duel.charging);
        find('power').hidden = !duel.charging;
        find('state').textContent = duel.charging
          ? zh
            ? '蓄力'
            : 'Charging'
          : zh
            ? { idle: '就绪', attack: '施法', hurt: '受击', death: '倒地' }[
                previous
              ]
            : mage && previous === 'attack'
              ? 'Casting'
              : previous;
        for (const button of actions) {
          button.disabled =
            (previous === 'death' && button.dataset.action !== 'reset') ||
            (button.dataset.action === 'attack' &&
              previous !== 'idle' &&
              !duel.charging);
        }
      }
      const range = previous === 'death' ? null : duel.inRange;
      if (previousRange !== range) {
        previousRange = range;
        find('range').textContent =
          range === null
            ? zh
              ? '按 R 起身'
              : 'Down'
            : range
              ? zh
                ? '射程内'
                : 'In range'
              : zh
                ? '射程外'
                : 'Out of reach';
        find('range').dataset.near = String(range === true);
        find('hint').textContent =
          range === null
            ? zh
              ? '按 R 重置'
              : 'Press R to reset'
            : mage
              ? zh
                ? 'A / D 移动 · 蓄力增加射程'
                : 'A/D to move · Charge for more reach'
              : range
                ? 'J to strike · A/D to move'
                : 'Move closer to land a hit';
      }
      const count = String(duel.hits).padStart(2, '0');
      if (find('hits').textContent !== count) find('hits').textContent = count;
      requestAnimationFrame(tick);
    }
    globalThis.actor = actor;
    globalThis.duel = duel;
    tick(last);
  } catch (error) {
    find('state').textContent = 'Error';
    find('error').hidden = false;
    find('error').textContent =
      'Could not start the demo. Open the full generated web folder. ' +
      error.message;
    console.error(error);
  }
})();
