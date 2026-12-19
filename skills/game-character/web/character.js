/* Game Character • MIT. Classic script for offline projects and host canvases. */
(() => {
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  const smooth = (v) => {
    const x = clamp(v);
    return x * x * (3 - 2 * x);
  };
  const mix = (a, b, u) => a + (b - a) * u;
  const lerpAt = (frame, row, index) => {
    const i = Math.min(13, Math.floor(row));
    return mix(frame[i * 3 + index], frame[i * 3 + index + 3], row - i);
  };

  // Display-only keyframes. A baked track contains no runtime solver.
  function sample(track, state, position) {
    const frames = track[state];
    const t = clamp(position) * (frames.length - 1);
    const i = Math.min(frames.length - 2, Math.floor(t));
    return frames[i].map(
      (v, k) => mix(v, frames[i + 1][k], t - i) / track.scale
    );
  }

  // Each horizontal mesh row is affine along x. Interpolate its two edges and
  // sample in device scanlines to avoid the seams of clipped Canvas triangles.
  // Do this on a transparent local surface so flashes never tint the host scene.
  function paint(layer, image, pose, height, frame, flash, dissolve) {
    const w = image.naturalWidth || image.width;
    const h = image.naturalHeight || image.height;
    const ax = pose.anchor[0] / pose.width;
    const ay = pose.anchor[1] / pose.height;
    // Sampling close to native resolution avoids softening fine ink outlines
    // twice on small previews and maintains straight, antialiased contours.
    const H = Math.ceil(
      Math.min(
        Math.max(height, Math.min(h, height * 1.7)),
        (2048 * h) / w,
        1024
      )
    );
    const W = Math.max(1, Math.round((w * H) / h));
    const pad = Math.ceil(H * 0.45);
    if (layer.width !== W + 2 * pad || layer.height !== H + 2 * pad) {
      layer.width = W + 2 * pad;
      layer.height = H + 2 * pad;
    }
    const ctx = layer.getContext('2d');
    ctx.clearRect(0, 0, layer.width, layer.height);
    if (!frame) {
      ctx.drawImage(image, pad, pad, W, H);
    } else {
      const pivot = clamp(ay) * 14;
      const baseX = lerpAt(frame, pivot, 0);
      const baseY = lerpAt(frame, pivot, 2);
      const yAt = (r) => pad + H * (r / 14 + frame[3 * r + 2] - baseY);
      for (let r = 0; r < 14; r++) {
        const top = yAt(r);
        const bottom = yAt(r + 1);
        const span = bottom - top;
        if (span < 0.01) continue;
        const i = r * 3;
        for (let y = Math.round(top); y < Math.round(bottom); y++) {
          const t = clamp((y + 0.5 - top) / span);
          const dx = (mix(frame[i], frame[i + 3], t) - baseX) * H;
          const dw = mix(frame[i + 1], frame[i + 4], t) * W;
          const sh = h / (span * 14);
          const sy = clamp(((r + t) * h) / 14 - sh / 2, 0, Math.max(0, h - sh));
          ctx.drawImage(image, 0, sy, w, sh, pad + dx - ax * dw, y, W + dw, 1);
        }
      }
    }
    if (flash > 0) {
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = 'rgba(255,246,220,' + clamp(flash) + ')';
      ctx.fillRect(0, 0, layer.width, layer.height);
      ctx.globalCompositeOperation = 'source-over';
    }
    if (dissolve > 0) {
      // The feet disappear last. Never rotate an intact standing drawing onto a corner.
      const cut = pad + H * (1.08 * dissolve - 0.11);
      const mask = ctx.createLinearGradient(0, cut, 0, cut + H * 0.11);
      mask.addColorStop(0, 'rgba(0,0,0,0)');
      mask.addColorStop(1, '#000');
      ctx.globalCompositeOperation = 'destination-in';
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, layer.width, layer.height);
      ctx.globalCompositeOperation = 'source-over';
    }
    return { x: pad + W * ax, y: pad + H * ay, scale: 1 / H };
  }

  // A single source image has no hidden limbs. Move the center of gravity,
  // not the entire cutout. Never skew the face or animate the collision body.
  function deformation({ hip, shoulder, nod, crouch, width, torque }, spring) {
    const rows = [];
    for (let k = 0; k <= 14; k++) {
      const i = k * 3;
      const h = 1 - k / 14;
      const pelvis = smooth((h - 0.025) / 0.39);
      const ribs = smooth((h - 0.34) / 0.3);
      const neck = smooth((h - 0.66) / 0.18);
      const chest = ribs * (1 - neck);
      const mass = 0.74 * smooth(h / 0.59) + 0.26 * smooth((h - 0.43) / 0.33);
      rows.push(
        hip * pelvis +
          (shoulder - hip) * ribs +
          nod * neck +
          (spring?.[i] ?? 0),
        width * mass * (1 - 0.85 * neck) +
          torque * chest +
          (spring?.[i + 1] ?? 0),
        crouch * mass + (spring?.[i + 2] ?? 0)
      );
    }
    return rows;
  }

  // The same UV-to-world mapping as paint(), before the caller's facing
  // transform. Keep effects attached even on a moving, non-centred mesh.
  function project(shape, mesh, [x, y]) {
    const ax = shape.anchor[0] / shape.width;
    const ay = shape.anchor[1] / shape.height;
    const row = clamp(y) * 14;
    const pivot = clamp(ay) * 14;
    const scale = shape.scale || 1;
    return [
      scale *
        ((((x - ax) * shape.width) / shape.height) *
          (1 + lerpAt(mesh, row, 1)) +
          lerpAt(mesh, row, 0) -
          lerpAt(mesh, pivot, 0)),
      scale * (y - ay + lerpAt(mesh, row, 2) - lerpAt(mesh, pivot, 2)),
    ];
  }

  async function create({
    manifest,
    images = {},
    baked,
    onHit,
    baseURL = document.baseURI,
  }) {
    const { tier, preset, poses, timing, motion } = manifest;
    const pro = tier === 'pro';
    if (!poses?.idle || !timing || !motion)
      throw new Error('Missing character configuration.');
    if (pro && !baked && !globalThis.GameCharacterSpring)
      throw new Error('The Pro character needs its local motion extension.');
    if (baked && (baked.preset !== preset || !baked.scale))
      throw new Error('Preview keyframes do not match this preset.');
    const loaded = {};
    for (const key of [
      'idle',
      'windup',
      'attack',
      'recover',
      'hurt',
      'death',
    ]) {
      const pose = poses[key];
      if (!pose || (!pro && key !== 'idle')) continue;
      let img = images[key];
      if (!img) {
        img = new Image();
        img.src = new URL(pose.file, baseURL).href;
      }
      if (img.decode && !img.naturalWidth) await img.decode();
      if (!(img.naturalWidth || img.width))
        throw new Error('Empty texture for ' + key);
      loaded[key] = img;
    }
    const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
    const layer = document.createElement('canvas');
    const spring =
      pro && !baked ? globalThis.GameCharacterSpring(manifest) : null;
    const heavy = preset === 'knight',
      caster = preset === 'mage',
      jelly = preset === 'slime';
    const chargeMs = manifest.cast?.chargeMs ?? 1200;
    let charging = false;
    let charge = 0;
    const hand = loaded.attack ? poses.attack : poses.idle;
    const reach = clamp(
      ((hand.width - hand.anchor[0]) / hand.height) * (hand.scale || 1),
      0.2,
      1.25
    );
    let elapsed = 0,
      state = 'idle',
      pose = 'idle',
      hit = false,
      hits = 0;
    let direction = manifest.facing === -1 ? -1 : 1;
    let speed = 0,
      stride = 0;
    let frame = spring?.step(0, 0, 'idle');

    function play(next) {
      if (next === 'reset') {
        hits = speed = stride = 0;
        direction = manifest.facing === -1 ? -1 : 1;
        spring?.reset();
        frame = spring?.step(0, 0, 'idle');
        next = 'idle';
      } else if (state === 'death' || (next === 'attack' && state !== 'idle'))
        return false;
      if (!['idle', 'attack', 'hurt', 'death'].includes(next)) return false;
      charging = false;
      charge = 0;
      state = next;
      elapsed = 0;
      hit = false;
      pose =
        state === 'attack' && loaded.windup
          ? 'windup'
          : (state === 'hurt' || state === 'death') && loaded.hurt
            ? 'hurt'
            : 'idle';
      spring?.start(state);
      return true;
    }

    function startCharge() {
      if (!caster || !play('attack')) return false;
      charging = true;
      return true;
    }

    function release() {
      if (!charging) return false;
      charging = false;
      return true;
    }

    function step(dtSeconds, axis = 0) {
      if (!Number.isFinite(dtSeconds) || dtSeconds < 0)
        throw new RangeError('Use seconds >= 0');
      const dt = Math.min(dtSeconds, 2);
      const n = Math.max(1, Math.ceil(dt * 120));
      let distance = 0;
      for (let i = 0; i < n; i++) {
        const h = dt / n;
        elapsed += h * 1000;
        if (charging) {
          // Hold only the windup. The input and spring clocks keep running.
          elapsed = Math.min(elapsed, timing.impactMs * 0.6);
          charge = Math.min(1, charge + (h * 1000) / chargeMs);
          if (charge > 1 - 1e-9) charge = 1;
        }
        const input = state === 'idle' ? clamp(axis, -1, 1) : 0;
        if (input) direction = Math.sign(input);
        speed = mix(speed, Math.abs(input), 1 - Math.exp(-22 * h));
        stride += speed * h * 15;
        distance += input * h * manifest.height * 0.88;
        if (state === 'attack') {
          const { impactMs, attackMs } = timing;
          const recovery = (elapsed - impactMs) / (attackMs - impactMs);
          // Switch drawings during the fast parts of the swing. Only one solid
          // silhouette is rendered, including in slow motion.
          const key =
            elapsed < impactMs * 0.72
              ? 'windup'
              : recovery < 0.35 || elapsed - impactMs <= 1000 / 30
                ? 'attack'
                : recovery < 0.76
                  ? 'recover'
                  : 'idle';
          pose = loaded[key] ? key : 'idle';
          if (!hit && elapsed + 1e-6 >= impactMs) {
            hit = true;
            hits++;
            spring?.impact();
            onHit?.({
              index: hits,
              impactMs,
              facing: direction,
              ...(caster ? { charge } : {}),
            });
          }
        }
        if (state === 'death') {
          elapsed = Math.min(elapsed, timing.deathMs);
          if (elapsed >= timing.deathMs * 0.34)
            pose = loaded.death ? 'death' : 'idle';
        }
        if (
          state !== 'death' &&
          state !== 'idle' &&
          elapsed + 1e-6 >= timing[state + 'Ms']
        )
          play('idle');
        // Hold the mesh at contact without freezing input or the gameplay clock.
        const holding =
          state === 'attack' &&
          hit &&
          elapsed - timing.impactMs <
            (timing.attackMs - timing.impactMs) * 0.12;
        if (spring && !holding) frame = spring.step(h, input, state);
      }
      return distance;
    }

    function sampleMotion() {
      const cycle = state === 'idle' ? timing.breathMs : timing[state + 'Ms'];
      const u =
        state === 'idle' ? (elapsed % cycle) / cycle : clamp(elapsed / cycle);
      const low = reduced?.matches;
      let hip = 0,
        shoulder = 0,
        nod = 0,
        crouch = 0,
        width = 0,
        torque = 0;
      let flash = 0,
        dissolve = 0,
        drive = 0,
        windup = 0,
        opacity = 1,
        drop = 0;
      if (state === 'idle') {
        const t = u * Math.PI * 2;
        const breath = motion.breath * (low ? 0.18 : 1);
        const wave = Math.sin(t);
        // A delayed shoulder cycle leaves the lower legs still.
        hip = breath * 0.35 * wave + speed * 0.032;
        shoulder = breath * 0.62 * Math.sin(t - 0.52) + speed * 0.075;
        nod = breath * 0.22 * Math.sin(t - 1.24);
        crouch = -wave * breath + speed * 0.042 * Math.abs(Math.sin(stride));
        width = crouch * (jelly ? 1.6 : 0.34);
        torque = breath * 0.7 * Math.cos(t);
      } else if (state === 'attack') {
        const lead = elapsed / timing.impactMs;
        const post = (elapsed - timing.impactMs) / (cycle - timing.impactMs);
        // Lead with the hip and release from the shoulder. The impact pose
        // rests briefly while the simulation and contact clock keep advancing.
        const load = heavy ? 0.78 : caster ? 0.74 : 0.62;
        const reachPeak = heavy ? 0.18 : caster ? 0.12 : 0.16;
        windup = smooth(lead / 0.6) * (1 - smooth((lead - load) / (1 - load)));
        drive =
          smooth((lead - load) / (1 - load)) *
          (1 - smooth((post - reachPeak) / 0.47));
        const hips =
          smooth((lead - load + 0.13) / (1.07 - load)) *
          (1 - smooth((post - 0.1) / 0.46));
        const bounce = Math.sin(Math.PI * clamp((post - 0.48) / 0.47));
        const weight = motion.lunge * (loaded.attack ? 0.29 : 0.54);
        const brace = low ? 0.25 : 1;
        hip = (weight * 0.56 * hips - 0.039 * windup - 0.012 * bounce) * brace;
        shoulder = (weight * drive - 0.063 * windup - 0.019 * bounce) * brace;
        nod = (-0.016 * hips + 0.012 * windup) * brace;
        const press = heavy ? 0.083 : caster ? -0.03 : jelly ? 0.113 : 0.062;
        crouch =
          (windup * press +
            (heavy ? 0.044 : caster ? 0.058 : 0.02) * drive +
            0.021 * bounce) *
          brace;
        width = crouch * (jelly ? 1.7 : 0.32);
        torque =
          (drive * (loaded.attack ? 0.032 : 0.11) - 0.032 * windup) * brace;
      } else if (state === 'hurt') {
        const kick = smooth(u / 0.16) * (1 - smooth((u - 0.17) / 0.62));
        const wobble = Math.sin(3 * Math.PI * u) * (1 - u);
        const force = motion.recoil * (loaded.hurt ? 0.65 : 1);
        shoulder = -force * kick;
        hip =
          -force * 0.47 * smooth(u / 0.28) * (1 - smooth((u - 0.28) / 0.63));
        nod = -force * 0.32 * wobble;
        crouch = 0.051 * kick + 0.017 * wobble;
        width = crouch * 0.35;
        flash = (low ? 0.1 : 0.68) * (1 - smooth(elapsed / 82));
      } else if (state === 'death') {
        const fall = smooth((u - 0.12) / 0.42);
        shoulder = -0.11 * smooth(u / 0.16) * (1 - fall);
        hip = -0.05 * smooth(u / 0.22) * (1 - fall);
        if (pose === 'death') {
          drop =
            0.14 * (1 - smooth((u - 0.34) / 0.16)) +
            0.024 * Math.sin(Math.PI * clamp((u - 0.5) / 0.18));
          crouch = 0.045 * Math.sin(Math.PI * clamp((u - 0.45) / 0.13));
        } else {
          crouch = 0.16 * fall;
          width = crouch * 0.21;
          dissolve = smooth((u - 0.3) / 0.7);
        }
        opacity = 1 - 0.21 * fall;
      }
      const impact = timing.impactMs / timing.attackMs;
      const keyframe =
        state === 'attack' && u >= impact
          ? impact + Math.max(0, u - impact - (1 - impact) * 0.12) / 0.88
          : u;
      const rig = baked && pro ? sample(baked, state, keyframe) : frame;
      const mesh = deformation(
        { hip, shoulder, nod, crouch, width, torque },
        rig
      );
      return { mesh, flash, dissolve, drive, windup, opacity, drop, shoulder };
    }

    function draw(ctx, x, floorY, height = manifest.height) {
      if (!(height > 0)) return;
      const r = sampleMotion();
      const shape = poses[pose];
      const size = height * (shape.scale || 1);
      const resolution =
        size * Math.hypot(ctx.getTransform().a, ctx.getTransform().b);
      if (!resolution) return;
      const d = paint(
        layer,
        loaded[pose],
        shape,
        resolution,
        r.mesh,
        r.flash,
        r.dissolve
      );
      ctx.save();
      ctx.translate(x, floorY - height * r.drop);
      ctx.scale(direction * size * d.scale, size * d.scale);
      ctx.globalAlpha *= r.opacity;
      ctx.drawImage(layer, -d.x, -d.y);
      ctx.restore();
    }

    return {
      play,
      startCharge,
      release,
      get charging() {
        return charging;
      },
      get charge() {
        return charge;
      },
      step,
      draw,
      reach,
      get state() {
        return state;
      },
      get pose() {
        return pose;
      },
      get hits() {
        return hits;
      },
      get elapsedMs() {
        return elapsed;
      },
      get facing() {
        return direction;
      },
      set facing(v) {
        if (v === 1 || v === -1) direction = v;
      },
      get profile() {
        return !pro ? 'basic' : baked ? 'baked' : 'spring';
      },
      get motion() {
        const { drive, windup, shoulder, mesh } = sampleMotion();
        const motion = { drive, windup, shoulder };
        if (caster && state === 'attack') {
          const preparing = elapsed < timing.impactMs * 0.72;
          const uv = preparing
            ? (manifest.cast?.origin ?? [0.72, 0.32])
            : (manifest.cast?.contact ?? [0.94, 0.35]);
          motion.palm = project(poses[pose], mesh, uv);
        }
        return motion;
      },
    };
  }
  globalThis.GameCharacter = { create };
})();
