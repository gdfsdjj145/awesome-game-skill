/* MIT. Optional practice scene. No game rules or damage are attached to the actor. */
(() => {
  const tau = Math.PI * 2;
  const clip = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(v, hi));
  const ease = (x) => 1 - (1 - clip(x)) ** 3;
  const colors = {
    paper: ['#f1a23b', '#fff0a1'],
    slime: ['#4ac995', '#edff93'],
    knight: ['#398cec', '#99f5ff'],
    wuxia: ['#f76322', '#ffc947'],
    mage: ['#8b52fa', '#ffb4fa'],
  };

  function halo(ctx, x, y, radius, color, strength) {
    if (strength <= 0 || radius <= 0) return;
    const fill = ctx.createRadialGradient(x, y, 0, x, y, radius);
    fill.addColorStop(0, color);
    fill.addColorStop(0.36, color + '85');
    fill.addColorStop(1, color + '00');
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha *= strength;
    ctx.fillStyle = fill;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    ctx.restore();
  }
  function shadow(ctx, x, radius) {
    ctx.save();
    ctx.translate(x, 0);
    ctx.scale(radius, radius * 0.19);
    const haze = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    haze.addColorStop(0, '#070d18f0');
    haze.addColorStop(0.59, '#080e18a0');
    haze.addColorStop(1, '#07101c00');
    ctx.fillStyle = haze;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  function dust(ctx, x, age, color, side) {
    if (age < 0 || age >= 0.36) return;
    const t = age / 0.36;
    ctx.save();
    ctx.translate(x, 0);
    ctx.globalAlpha *= 0.55 * (1 - t);
    for (let i = 1; i <= 12; i++) {
      const dir = i % 4 === 0 ? -side : side;
      const px = dir * (0.05 + ease(t) * (i * 0.032));
      const py = -(0.02 + 0.011 * i) * Math.sin(t * Math.PI);
      ctx.fillStyle = i % 3 ? color : '#ffeed4';
      ctx.beginPath();
      ctx.ellipse(px, py, 0.022 * (1 - t), 0.006, dir * 0.43, 0, tau);
      ctx.fill();
    }
    ctx.restore();
  }

  // Stroke a tapered, curved pressure ridge, keeping the center of the pose visible.
  function streak(ctx, x, y, distance, bend, color, width) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - distance, y + bend * 0.42);
    ctx.quadraticCurveTo(x - distance * 0.31, y + bend, x, y);
    ctx.quadraticCurveTo(
      x - distance * 0.36,
      y + bend + width,
      x - distance,
      y + bend * 0.42
    );
    ctx.fill();
  }
  function impactFx(ctx, x, y, age, inks, kind) {
    const heavy = kind === 'knight';
    const magic = kind === 'mage';
    const t = clip(age / (heavy ? 0.39 : 0.31));
    if (t === 1) return;
    const force = heavy ? 1.1 : kind === 'paper' || kind === 'slime' ? 0.72 : 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(force, force);
    const spike = (1 - t) ** 2;
    // Dark contact rim behind warm scatter, with a narrow white-hot center.
    ctx.globalAlpha *= spike;
    ctx.strokeStyle = '#502012';
    ctx.lineWidth = 0.012;
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      0.025 + 0.13 * ease(t),
      0.085 + 0.33 * ease(t),
      -0.3,
      0,
      tau
    );
    ctx.stroke();
    ctx.strokeStyle = inks[1];
    ctx.lineWidth = 0.006;
    ctx.stroke();
    for (let i = 0; i < 23; i++) {
      const angle = i * 2.399 + (i % 3 === 0 ? 0.17 : 0);
      const length = (0.12 + 0.053 * (i % 7)) * (0.43 + 0.65 * ease(t));
      const start = length * (0.12 + 0.8 * ease(t));
      ctx.save();
      ctx.translate(i % 2 ? t * 0.18 : -t * 0.08, 0.31 * t * t);
      ctx.rotate(angle);
      const radius = (0.007 + 0.006 * (i % 3)) * (1 - t);
      ctx.beginPath();
      ctx.moveTo(start, 0);
      ctx.lineTo(start + (length - start) * 0.22, -radius);
      ctx.lineTo(length, 0);
      ctx.lineTo(start + (length - start) * 0.36, radius * 0.46);
      ctx.closePath();
      ctx.fillStyle = i % 3 === 0 ? '#fff6da' : inks[i % 2];
      ctx.fill();
      ctx.restore();
    }
    ctx.globalCompositeOperation = 'lighter';
    ctx.rotate(-0.2);
    ctx.fillStyle = inks[1];
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const angle = (i * Math.PI) / 8;
      const radius = (i % 2 ? 0.038 : i % 4 ? 0.12 : 0.255) * spike;
      ctx.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
    }
    ctx.fill();
    if (magic) {
      ctx.lineWidth = 0.008;
      ctx.strokeStyle = inks[1];
      ctx.beginPath();
      ctx.arc(0, 0, 0.12 + 0.31 * t, 0, tau);
      ctx.stroke();
    }
    ctx.restore();
    halo(ctx, x, y, 0.24, inks[0], spike * 0.52);
    halo(ctx, x, y, 0.085, '#fff5cb', spike * 0.94);
  }

  function spell(
    ctx,
    palm,
    toX,
    toY,
    phase,
    after,
    charge,
    charging,
    clock,
    quiet,
    inks
  ) {
    const [x, y] = palm;
    ctx.save();
    ctx.translate(x, y);
    const gold = charge === 1 ? '#fff3a3' : '#ffecff';
    if (phase < 0.72) {
      const power = ease(phase / 0.6);
      const r = 0.029 + charge * 0.035;
      ctx.globalAlpha *= power;
      halo(ctx, 0, 0, r * 3.5, inks[0], 0.8);
      halo(ctx, 0, 0, r * 1.65, inks[1], 0.88);
      if (!quiet) {
        ctx.strokeStyle = inks[1];
        ctx.lineWidth = 0.005;
        for (let i = 0; i < 3; i++) {
          const a = clock * 3 + (i * tau) / 3;
          ctx.beginPath();
          ctx.arc(0, 0, r + 0.06, a, a + 1.31);
          ctx.stroke();
        }
        for (let i = 0; i < 16; i++) {
          const a = i * 2.4 - clock * 1.7;
          const d = r + 0.14 * ((i * 0.17 + 1 - ((clock * 1.75) % 1)) % 1);
          ctx.fillStyle = i % 3 ? inks[1] : gold;
          ctx.beginPath();
          ctx.arc(
            d * Math.cos(a),
            d * Math.sin(a),
            i % 3 ? 0.004 : 0.008,
            0,
            tau
          );
          ctx.fill();
        }
      }
      if (charging) {
        ctx.strokeStyle = gold;
        ctx.lineWidth = 0.007;
        ctx.beginPath();
        ctx.arc(0, 0, r + 0.022, -tau / 4, tau * (charge - 0.25));
        ctx.stroke();
      }
    } else {
      // Extend from the transformed palm. The tip reaches the actual post
      // only at contact, or stops in empty space for an out-of-range cast.
      const dx = toX - x,
        dy = toY - y;
      const length = Math.hypot(dx, dy) * clip((phase - 0.72) / 0.28);
      const strength = 1 - clip(after / 0.15);
      ctx.rotate(Math.atan2(dy, dx));
      ctx.globalAlpha *= strength;
      ctx.lineCap = 'round';
      const width = 0.022 + charge * 0.018;
      const bend = quiet
        ? 0
        : Math.min(length * 0.2, 0.055) * Math.sin(phase * 9);
      for (const [color, weight, curve] of [
        [inks[0] + '66', 3.4, 0],
        [inks[1], 0.22, -bend * 2],
        [inks[1], 1.15, bend],
        [gold, 0.53, bend],
      ]) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(length * 0.52, curve, length, 0);
        ctx.strokeStyle = color;
        ctx.lineWidth = width * weight;
        ctx.stroke();
      }
      halo(ctx, length, 0, width * 2.7, inks[1], 0.95);
    }
    halo(ctx, 0, 0, 0.052 + charge * 0.031, gold, 0.92);
    ctx.restore();
  }

  function create({
    actor,
    manifest,
    opponent,
    onCue,
    onImpact,
    reducedMotion,
  }) {
    const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
    const isQuiet = () =>
      typeof reducedMotion === 'function'
        ? reducedMotion()
        : (reducedMotion ?? reduced?.matches);
    const { timing, preset, poses } = manifest;
    const magic = preset === 'mage';
    const heavy = preset === 'knight';
    const pro = manifest.tier === 'pro';
    const inks = colors[preset] || colors.paper;
    const facing = manifest.facing === -1 ? -1 : 1;
    const reach = actor.reach;
    const near = reach + 0.27,
      far = reach + 0.95,
      limit = reach + 0.48;
    const spawn = reach + 0.38;
    const extraReach = magic ? (manifest.cast?.extraReach ?? 0.3) : 0;
    const inRange = () => distance <= limit + actor.charge * extraReach;
    let distance = spawn,
      age = 99,
      hurtAge = 99,
      clock = 0,
      hits = 0;
    let swing = false,
      connected = false;
    const opponentW = opponent.naturalWidth || opponent.width;
    const opponentH = opponent.naturalHeight || opponent.height;
    const hand = poses.attack ?? poses.idle;
    const contactHeight =
      (hand.anchor[1] / hand.height - (manifest.cast?.contact?.[1] ?? 0.35)) *
      (hand.scale ?? 1);
    const targetH = magic ? clip(contactHeight / 0.54, 0.84, 1.12) : 0.89;
    const targetW = (targetH * opponentW) / opponentH;
    const mask = document.createElement('canvas');
    mask.width = opponentW;
    mask.height = opponentH;
    const matte = mask.getContext('2d');
    matte.drawImage(opponent, 0, 0);
    matte.globalCompositeOperation = 'source-in';
    matte.fillStyle = '#fff6c8';
    matte.fillRect(0, 0, mask.width, mask.height);
    const foot = poses.idle.anchor[0] / poses.idle.height;
    // Fit the widest rear silhouette without zooming at a pose transition.
    const extent =
      Math.max(
        0.42,
        ...Object.values(poses).map(
          (pose) => (pose.anchor[0] * (pose.scale ?? 1)) / pose.height
        )
      ) + 0.06;
    const kinetic = () => clip(1 - age / 0.23) ** 2;

    function play(action) {
      if (action === 'charge') {
        if (!magic || !actor.startCharge()) return false;
        action = 'attack';
      } else if (!actor.play(action)) return false;
      if (action === 'reset') {
        distance = spawn;
        age = hurtAge = 99;
        hits = 0;
        connected = false;
        onCue?.('reset');
      } else if (action === 'attack') {
        swing = false;
        connected = false;
      } else if (action === 'hurt' || action === 'death') {
        hurtAge = 0;
        onCue?.('hurt');
      }
      return true;
    }
    function step(dt, axis = 0) {
      const n = Math.max(1, Math.ceil(Math.min(dt, 2) * 120));
      const delta = Math.min(dt, 2) / n;
      for (let k = 0; k < n; k++) {
        clock += delta;
        age += delta;
        hurtAge += delta;
        const before = actor.hits;
        const attacking = actor.state === 'attack';
        if (
          attacking &&
          !actor.charging &&
          !swing &&
          actor.elapsedMs + delta * 1000 >= timing.impactMs * 0.68
        ) {
          swing = true;
          onCue?.('swing');
        }
        const travel = actor.step(delta, axis);
        actor.facing = facing;
        distance = clip(
          distance - (facing * travel) / manifest.height,
          near,
          far
        );
        if (actor.hits > before && inRange()) {
          age = 0;
          connected = true;
          hits++;
          onImpact?.({
            index: hits,
            impactMs: timing.impactMs,
            distance,
            ...(magic ? { charge: actor.charge } : {}),
          });
          onCue?.('impact');
        }
      }
    }

    function draw(ctx, x, y, w, h, background) {
      if (w <= 0 || h <= 0) return;
      const quiet = isQuiet();
      const rightPad = Math.max(0.38, targetW / 2 + 0.12);
      const fit = extent + distance + rightPad + 0.12;
      const H = Math.min(h * 0.64, w / fit);
      const left = (w - H * (distance + rightPad - extent)) / 2;
      const dy = h * 0.85;
      const { drive, windup, shoulder, palm } = actor.motion;
      const strike = actor.state === 'attack';
      const kick = kinetic();
      const pre = actor.elapsedMs / timing.impactMs;
      const contactX = distance - targetW * 0.18;
      const swingX = inRange()
        ? contactX
        : Math.min(distance - targetW / 2 - 0.13, reach + 0.09);
      // Only melee steps in. Spells travel from the hand, never by sliding
      // the whole character or moving its feet to the target.
      const root = magic
        ? 0
        : drive * (swingX - reach - Math.max(0, shoulder) * 0.82) -
          windup * 0.016;
      const burst =
        actor.state === 'death' ? actor.elapsedMs / timing.deathMs : 0;
      const reachY = -targetH * 0.54 - (pro && !magic ? 0.065 : 0);
      const after = (actor.elapsedMs - timing.impactMs) / 1000;
      const brake = heavy ? 0.055 : 0.035;
      const stagger = clip((age - brake) / 0.46);
      const push =
        age < brake
          ? 0.18 * ease(age / brake)
          : 0.18 + 0.82 * ease(stagger * 5.6) - ease((stagger - 0.23) / 0.77);
      const shake = quiet ? 0 : kick * (heavy ? 0.018 : 0.011);
      const zoom = quiet
        ? 1
        : 1 + kick * 0.024 + windup * (pro ? 0.016 : 0.006);
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      ctx.clip();
      ctx.translate(
        w * 0.5 + shake * H * Math.cos(87 * age),
        h * 0.53 + shake * H * 0.38 * Math.sin(103 * age)
      );
      ctx.scale(zoom, zoom);
      ctx.translate(-w * 0.5, -h * 0.53);
      if (background) {
        const bw = background.naturalWidth || background.width;
        const bh = background.naturalHeight || background.height;
        const scale = Math.max(w / bw, h / bh) * 1.01;
        ctx.drawImage(
          background,
          (w - bw * scale) / 2,
          (h - bh * scale) * 0.785,
          bw * scale,
          bh * scale
        );
        const shade = ctx.createLinearGradient(0, 0, 0, h);
        shade.addColorStop(0, 'rgba(4,9,19,0.63)');
        shade.addColorStop(0.34, 'rgba(6,8,21,0.06)');
        shade.addColorStop(0.81, 'rgba(1,7,14,0.12)');
        shade.addColorStop(1, 'rgba(0,5,15,0.67)');
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, w, h);
      }
      if (!quiet) {
        ctx.save();
        ctx.fillStyle = '#090b19';
        ctx.globalAlpha *= windup * (pro ? 0.14 : 0.04) + kick * 0.085;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
      ctx.translate(facing === 1 ? left : w - left, dy);
      ctx.scale(H * facing, H);
      if (!quiet) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 1; i <= 21; i++) {
          const px =
            ((((i * 0.219 + clock * 0.015) % 1) - 0.5) * w) / H +
            distance * 0.5;
          const py = -0.08 - ((i * 0.318 + clock * 0.013) % 1) * 0.94;
          ctx.fillStyle = i % 3 ? '#ffd98e' : '#ffba59';
          ctx.globalAlpha = 0.33 + 0.24 * Math.cos(clock * 1.7 + i);
          ctx.beginPath();
          ctx.arc(px, py, 0.0025 + (i % 3) * 0.001, 0, tau);
          ctx.fill();
        }
        ctx.restore();
      }
      shadow(ctx, distance, targetW * 0.62);
      ctx.save();
      ctx.globalAlpha *= 1 - 0.58 * burst;
      shadow(ctx, root, Math.max(0.38, Math.min(0.65, foot * 1.1)));
      ctx.restore();
      // Rock the opponent about the base, then let it overshoot once.
      ctx.save();
      ctx.translate(distance, 0);
      ctx.rotate(
        push * (heavy ? 0.26 : 0.19) -
          Math.sin(stagger * 10) * Math.exp(-stagger * 4) * 0.048
      );
      ctx.translate(0, 0.016 * push);
      ctx.drawImage(opponent, -targetW / 2, -targetH, targetW, targetH);
      if (age < 0.105) {
        ctx.globalAlpha *= (1 - age / 0.105) * (quiet ? 0.12 : 0.52);
        ctx.drawImage(mask, -targetW / 2, -targetH, targetW, targetH);
      }
      ctx.restore();
      if (!magic && !quiet && strike) {
        const trail = clip((pre - 0.55) / 0.45) * (1 - clip(after / 0.19)) ** 2;
        halo(ctx, 0.13, reachY, 0.38, inks[0], windup * 0.14);
        ctx.save();
        ctx.globalAlpha *= windup * (pro ? 0.85 : 0.35);
        if (windup > 0 && pro) {
          for (let i = 1; i <= 5; i++) {
            const k = i % 2 ? 1 : -1;
            const xx = 0.16 + 0.08 * i;
            streak(
              ctx,
              xx,
              reachY + 0.024 * i,
              0.84 + 0.1 * i,
              k * (0.18 + 0.052 * i) * (heavy ? 0.55 : 1),
              inks[i % 2],
              0.006 + 0.008 * windup
            );
          }
        }
        ctx.restore();
        if (trail > 0) {
          ctx.save();
          ctx.globalAlpha *= trail * 0.77;
          const fx = swingX - 0.02 - (1 - drive) * 0.34;
          for (let i = 0; i < (pro ? 7 : 3); i++) {
            streak(
              ctx,
              fx,
              reachY + (i - 2) * 0.012,
              0.8 + (i % 4) * 0.16,
              (i % 2 ? 1 : -1) * (0.14 + i * 0.036) * (heavy ? 0.46 : 1),
              inks[i % 2],
              0.023 + (i % 3) * 0.016
            );
          }
          ctx.restore();
        }
      }
      ctx.save();
      // Actor.draw works in the caller's coordinate system. Mirror the whole
      // encounter, then cancel that mirror here so its facing is applied once.
      ctx.translate(root, 0);
      ctx.scale(facing, 1);
      actor.draw(ctx, 0, 0, 1);
      ctx.restore();
      if (
        magic &&
        strike &&
        after < Math.min(0.15, (timing.attackMs - timing.impactMs) * 0.00035)
      ) {
        // A short cast dissipates along its ray, before the post. It never
        // reverses back through the caster's own hand.
        const stopX = Math.min(
          distance - targetW / 2 - 0.07,
          reach + 0.25 + actor.charge * extraReach
        );
        const fraction = inRange()
          ? 1
          : clip((stopX - palm[0]) / Math.max(0.001, contactX - palm[0]));
        spell(
          ctx,
          palm,
          palm[0] + fraction * (contactX - palm[0]),
          palm[1] + fraction * (reachY - palm[1]),
          pre,
          after,
          actor.charge,
          actor.charging,
          clock,
          quiet,
          inks
        );
      }
      if (!quiet) {
        if (!magic && strike && after >= 0 && after < 0.19) {
          ctx.save();
          ctx.globalAlpha *= (1 - after / 0.19) ** 2;
          streak(ctx, swingX, reachY, pro ? 0.33 : 0.24, -0.08, inks[1], 0.024);
          if (pro) streak(ctx, swingX, reachY, 0.42, 0.12, '#fff2bc', 0.018);
          ctx.restore();
        }
        if (strike) dust(ctx, root - 0.15, after + 0.02, '#f5ddbc', -1);
        if (burst > 0.32) dust(ctx, 0, (burst - 0.32) * 0.79, '#f5ddbc', 1);
        dust(ctx, distance, age, '#deb494', 1);
        impactFx(ctx, contactX, reachY, age, inks, preset);
        impactFx(ctx, 0.02, -0.54, hurtAge, ['#ed4a17', '#ffdf83'], 'hurt');
      }
      ctx.restore();
    }
    return {
      step,
      play,
      release: actor.release,
      get charging() {
        return actor.charging;
      },
      get charge() {
        return actor.charge;
      },
      draw,
      get state() {
        return actor.state;
      },
      get inRange() {
        return inRange();
      },
      get distance() {
        return distance;
      },
      get hits() {
        return hits;
      },
      get impact() {
        return kinetic();
      },
      get connected() {
        return connected;
      },
    };
  }
  globalThis.GameCharacterDuel = { create };
})();
