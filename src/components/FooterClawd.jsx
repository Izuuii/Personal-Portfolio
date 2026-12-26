import { useEffect, useImperativeHandle, useRef, useState } from 'react';

const STATE_ORDER = ['wave', 'typing', 'walk', 'run', 'bounce', 'look'];

const STATE_LABELS = {
  idle: 'idle',
  wave: 'waving',
  typing: 'typing',
  walk: 'walking',
  run: 'running',
  bounce: 'bouncing',
  look: 'tracking',
};

const CLAWD_W = 14;
const CLAWD_H = 9;

// Kind flags for each LED cell in the dot-matrix canvas
const KIND_NONE = 0;
const KIND_CLAWD = 1;
const KIND_EYE = 2;
const KIND_PROP = 3;
const KIND_SPARK = 4;

/**
 * Interactive LED / halftone dot-matrix canvas featuring Clawd (Claude Code mascot)
 * standing on a dotted floor line and cycling/reacting across Wave, Typing, Walk,
 * Run, Bounce, and Look states.
 */
export default function FooterClawd({ apiRef, bannerRef }) {
  const canvasRef = useRef(null);
  const controllerRef = useRef(null);
  const [activeState, setActiveState] = useState('wave');

  useImperativeHandle(apiRef, () => ({
    celebrate: () => controllerRef.current?.celebrate(),
    cycleState: () => controllerRef.current?.cycleState(),
    ripple: () => controllerRef.current?.celebrate(),
  }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const banner = bannerRef?.current || canvas?.parentElement;
    if (!canvas || !banner) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const stillQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = banner.clientWidth || 800;
    let height = banner.clientHeight || 240;
    let cell = width < 520 ? 6 : 7;
    let cols = Math.max(24, Math.floor(width / cell));
    let rows = Math.max(18, Math.floor(height / cell));
    let offsetX = (width - (cols - 1) * cell) * 0.5;
    let offsetY = (height - (rows - 1) * cell) * 0.5;

    let heat = new Float32Array(cols * rows);
    let kind = new Uint8Array(cols * rows);

    const floorRow = () => rows - 3;

    // Clawd character simulation state
    const clawd = {
      x: Math.round(cols * 0.68), // float grid column of left edge
      targetX: Math.round(cols * 0.68),
      facing: 1,                  // 1 = right, -1 = left
      state: 'wave',
      stateTime: 0,
      stateDuration: 3.4,
      blinkTimer: 2.8,
      blinkLeft: 0,
      hopOffset: 0,
      wasOnGround: true,
    };

    const pointer = { x: -999, y: -999, active: false };
    const ripples = []; // { x, y, r, maxR, alpha }
    const sparks = [];  // { col, row, vy, vx, life, maxLife, kind }

    let visible = false;
    let greeted = false;
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const minCol = () => 3;
    const maxCol = () => Math.max(minCol() + 2, cols - CLAWD_W - 4);

    const clampX = (x) => Math.max(minCol(), Math.min(maxCol(), x));

    const spawnRipple = (px, py, maxR = Math.max(width, height) * 0.72) => {
      ripples.push({ x: px, y: py, r: 6, maxR, alpha: 1 });
      if (ripples.length > 4) ripples.shift();
    };

    const spawnSpark = (col, row, vx, vy, sparkKind = KIND_SPARK) => {
      sparks.push({ col, row, vx, vy, life: 0, maxLife: 0.75 + Math.random() * 0.45, kind: sparkKind });
      if (sparks.length > 24) sparks.shift();
    };

    const enterState = (next, opts = {}) => {
      clawd.state = next;
      clawd.stateTime = 0;
      clawd.hopOffset = 0;
      setActiveState(next);

      if (next === 'wave') {
        clawd.stateDuration = opts.duration ?? 3.2;
      } else if (next === 'typing') {
        clawd.stateDuration = opts.duration ?? 5.4;
        // Ensure enough room on the facing side for the dotted mini laptop
        if (clawd.x > cols - CLAWD_W - 10) clawd.facing = -1;
        else if (clawd.x < 9) clawd.facing = 1;
      } else if (next === 'walk' || next === 'run') {
        if (opts.targetX !== undefined) {
          clawd.targetX = clampX(opts.targetX);
        } else {
          // Pick a fresh destination at least 18 columns away
          const span = maxCol() - minCol();
          let dest = minCol() + Math.random() * span;
          if (Math.abs(dest - clawd.x) < Math.min(18, span * 0.4)) {
            dest = clawd.x > (minCol() + maxCol()) * 0.5 ? minCol() + span * 0.18 : minCol() + span * 0.78;
          }
          clawd.targetX = clampX(dest);
        }
        clawd.facing = clawd.targetX >= clawd.x ? 1 : -1;
        clawd.stateDuration = next === 'run' ? 4.5 : 7;
      } else if (next === 'bounce') {
        clawd.stateDuration = opts.duration ?? 2.6;
        clawd.wasOnGround = true;
      } else if (next === 'look') {
        clawd.stateDuration = opts.duration ?? 3.6;
      } else {
        clawd.stateDuration = opts.duration ?? 2.6;
      }
    };

    const pickNextAutoState = () => {
      const prev = clawd.state;
      // Natural lively rhythm: alternate motion (walk/run) and expressive spots (typing/wave/bounce/look)
      if (prev === 'walk' || prev === 'run') {
        const choices = ['typing', 'wave', 'bounce', 'look'];
        const next = choices[Math.floor(Math.random() * choices.length)];
        enterState(next);
      } else {
        const r = Math.random();
        if (r < 0.42) enterState('walk');
        else if (r < 0.68) enterState('run');
        else if (prev !== 'typing' && r < 0.86) enterState('typing');
        else enterState(prev === 'wave' ? 'bounce' : 'wave');
      }
    };

    const celebrate = () => {
      const cx = offsetX + (clawd.x + CLAWD_W * 0.5) * cell;
      const cy = offsetY + (floorRow() - 4) * cell;
      spawnRipple(cx, cy, Math.max(width, height) * 0.95);
      for (let i = 0; i < 6; i += 1) {
        spawnSpark(
          clawd.x + 2 + Math.random() * (CLAWD_W - 4),
          floorRow() - 7 - Math.random() * 2,
          (Math.random() - 0.5) * 8,
          -6 - Math.random() * 6,
          i % 2 === 0 ? KIND_SPARK : KIND_PROP
        );
      }
      enterState('bounce', { duration: 2.8 });
    };

    const cycleState = () => {
      const idx = STATE_ORDER.indexOf(clawd.state);
      const next = STATE_ORDER[(idx + 1) % STATE_ORDER.length];
      const cx = offsetX + (clawd.x + CLAWD_W * 0.5) * cell;
      const cy = offsetY + (floorRow() - 4) * cell;
      spawnRipple(cx, cy, 160);
      enterState(next);
    };

    controllerRef.current = { celebrate, cycleState };

    const stamp = (c, r, k, level = 1) => {
      const ic = Math.round(c);
      const ir = Math.round(r);
      if (ic < 0 || ic >= cols || ir < 0 || ir >= rows) return;
      const idx = ir * cols + ic;
      if (k === KIND_EYE) {
        heat[idx] = 0;
        kind[idx] = KIND_EYE;
        return;
      }
      if (level >= heat[idx] || kind[idx] !== KIND_CLAWD) {
        heat[idx] = Math.max(heat[idx], level);
        kind[idx] = k;
      }
    };

    const stampClawd = (t) => {
      const bx = Math.round(clawd.x);
      const by = floorRow() - CLAWD_H - Math.round(clawd.hopOffset);
      const st = clawd.state;

      // 1. Main body (cols 2..11, rows 1..6)
      for (let y = 1; y <= 6; y += 1) {
        for (let x = 2; x <= 11; x += 1) {
          stamp(bx + x, by + y, KIND_CLAWD, 1);
        }
      }

      // 2. Arms (left: 0..1, right: 12..13)
      let leftArmY = 3;
      let rightArmY = 3;

      if (st === 'wave') {
        // Right arm raises up and waves warmly!
        const waveUp = Math.sin(t * 11.5) > 0;
        rightArmY = waveUp ? 1 : 2;
        if (waveUp) {
          stamp(bx + 14, by, KIND_SPARK, 0.92);
          stamp(bx + 15, by + 1, KIND_SPARK, 0.72);
        } else {
          stamp(bx + 15, by + 2, KIND_SPARK, 0.65);
        }
      } else if (st === 'typing') {
        // Both arms patter rapidly at the keyboard
        const beat = Math.floor(t * 11) % 2;
        leftArmY = beat === 0 ? 3 : 4;
        rightArmY = beat === 0 ? 4 : 3;
      } else if (st === 'bounce' && clawd.hopOffset > 0.8) {
        // Joyful raised arms mid-hop
        leftArmY = 2;
        rightArmY = 2;
      } else if (st === 'run') {
        const stride = Math.floor(t * 10) % 2;
        leftArmY = stride === 0 ? 3 : 2;
        rightArmY = stride === 0 ? 2 : 3;
      }

      for (let dy = 0; dy < 2; dy += 1) {
        stamp(bx, by + leftArmY + dy, KIND_CLAWD, 1);
        stamp(bx + 1, by + leftArmY + dy, KIND_CLAWD, 1);
        stamp(bx + 12, by + rightArmY + dy, KIND_CLAWD, 1);
        stamp(bx + 13, by + rightArmY + dy, KIND_CLAWD, 1);
      }

      // 3. Four legs (cols 3, 5, 8, 10; rows 7..8) — animated alternating stride in WALK / RUN
      const legCols = [3, 5, 8, 10];
      let phase = -1;
      if (st === 'walk') phase = Math.floor(t * 6.5) % 2;
      else if (st === 'run') phase = Math.floor(t * 12) % 2;

      legCols.forEach((lx, i) => {
        const lifted =
          (phase === 0 && (i === 1 || i === 3)) ||
          (phase === 1 && (i === 0 || i === 2));
        stamp(bx + lx, by + 7, KIND_CLAWD, 1);
        if (!lifted) {
          stamp(bx + lx, by + 8, KIND_CLAWD, 1);
        }
      });

      // 4. Eyes — blink periodically and track pointer or movement direction
      const blinking = clawd.blinkLeft > 0;
      if (!blinking) {
        let eyeDx = 0;
        let eyeDy = 0;

        if (pointer.active && (st === 'look' || st === 'idle' || st === 'wave' || st === 'bounce')) {
          const headPxX = offsetX + (bx + CLAWD_W * 0.5) * cell;
          const headPxY = offsetY + (by + 2.5) * cell;
          const dx = pointer.x - headPxX;
          const dy = pointer.y - headPxY;
          if (Math.abs(dx) > 22) eyeDx = Math.sign(dx);
          if (dy < -42) eyeDy = -1;
          else if (dy > 42) eyeDy = 1;
        } else if (st === 'walk' || st === 'run') {
          eyeDx = clawd.facing;
        } else if (st === 'typing') {
          eyeDx = clawd.facing;
          eyeDy = 1;
        } else if (st === 'look') {
          const glance = Math.sin(t * 1.9);
          eyeDx = glance > 0.35 ? 1 : glance < -0.35 ? -1 : 0;
        }

        const leftEyeX = Math.max(3, Math.min(5, 4 + eyeDx));
        const rightEyeX = Math.max(8, Math.min(10, 9 + eyeDx));
        const eyeY = Math.max(2, Math.min(3, 2 + eyeDy));
        stamp(bx + leftEyeX, by + eyeY, KIND_EYE, 0);
        stamp(bx + rightEyeX, by + eyeY, KIND_EYE, 0);
      }

      // 5. Dotted mini-terminal prop during TYPING state
      if (st === 'typing') {
        const lx = clawd.facing >= 0 ? bx + CLAWD_W + 1 : bx - 6;
        const ly = floorRow() - 4;
        // Base keyboard bar (5 dots wide)
        for (let i = 0; i < 5; i += 1) {
          stamp(lx + i, ly + 3, KIND_PROP, 0.9);
        }
        // Angled laptop screen
        const sx = clawd.facing >= 0 ? lx + 3 : lx + 1;
        stamp(sx, ly, KIND_PROP, 0.85);
        stamp(sx, ly + 1, KIND_PROP, 0.85);
        stamp(sx, ly + 2, KIND_PROP, 0.9);
        stamp(sx + (clawd.facing >= 0 ? 1 : -1), ly, KIND_PROP, 0.65);
        // Blinking orange code prompt dot on screen
        if (Math.floor(t * 6) % 2 === 0) {
          stamp(sx + (clawd.facing >= 0 ? -1 : 1), ly + 1, KIND_SPARK, 1);
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const fl = floorRow();

      // Pass 1: Batched ambient dim LED dots (single draw call for performance)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.075)';
      ctx.beginPath();
      for (let r = 0; r < rows; r += 1) {
        if (r === fl) continue;
        const py = offsetY + r * cell;
        for (let c = 0; c < cols; c += 1) {
          const idx = r * cols + c;
          if (heat[idx] > 0.02 || kind[idx] === KIND_EYE) continue;
          const px = offsetX + c * cell;
          ctx.moveTo(px + 1, py);
          ctx.arc(px, py, 1.0, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      // Pass 2: Subtle dotted floor baseline
      const floorY = offsetY + fl * cell;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.beginPath();
      for (let c = 0; c < cols; c += 1) {
        const px = offsetX + c * cell;
        ctx.moveTo(px + 1.3, floorY);
        ctx.arc(px, floorY, 1.25, 0, Math.PI * 2);
      }
      ctx.fill();

      // Pass 3: Pointer aura + expanding halftone ripples
      if (pointer.active || ripples.length > 0) {
        for (let r = 0; r < rows; r += 1) {
          const py = offsetY + r * cell;
          for (let c = 0; c < cols; c += 1) {
            const idx = r * cols + c;
            if (heat[idx] > 0.2 || kind[idx] === KIND_EYE) continue;
            const px = offsetX + c * cell;

            let boost = 0;
            if (pointer.active) {
              const dp = Math.hypot(px - pointer.x, py - pointer.y);
              if (dp < 88) boost = Math.max(boost, (1 - dp / 88) * 0.42);
            }
            for (let k = 0; k < ripples.length; k += 1) {
              const rp = ripples[k];
              const dr = Math.abs(Math.hypot(px - rp.x, py - rp.y) - rp.r);
              if (dr < 20) {
                boost = Math.max(boost, (1 - dr / 20) * rp.alpha * 0.9);
              }
            }

            if (boost > 0.04) {
              ctx.fillStyle = `rgba(255, 106, 61, ${(boost * 0.72).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, 1.0 + boost * 1.55, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // Pass 4: Illuminated Dot-Matrix Clawd, dark eye cutouts, laptop prop & code sparks
      const litRadius = cell * 0.37;
      for (let r = 0; r < rows; r += 1) {
        const py = offsetY + r * cell;
        for (let c = 0; c < cols; c += 1) {
          const idx = r * cols + c;
          const k = kind[idx];
          const h = heat[idx];

          if (k === KIND_EYE) {
            const px = offsetX + c * cell;
            ctx.fillStyle = '#09090b';
            ctx.beginPath();
            ctx.arc(px, py, litRadius * 0.82, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }

          if (h <= 0.02) continue;
          const px = offsetX + c * cell;
          const rad = 1.0 + (litRadius - 1.0) * Math.min(1, h * 1.15);

          if (k === KIND_CLAWD) {
            // Iconic terracotta/coral LED glow (#D97757 -> brighter coral at full heat)
            ctx.fillStyle = `rgba(224, 118, 84, ${(0.18 + h * 0.82).toFixed(3)})`;
          } else if (k === KIND_PROP) {
            ctx.fillStyle = `rgba(226, 232, 240, ${(0.15 + h * 0.72).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(255, 106, 61, ${(0.22 + h * 0.78).toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const renderReduced = () => {
      heat.fill(0);
      kind.fill(KIND_NONE);
      clawd.state = 'wave';
      clawd.x = clampX(Math.round(cols * 0.68));
      clawd.hopOffset = 0;
      stampClawd(0.2);
      draw();
    };

    const step = (now) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      // Decay phosphor glow cleanly (clears old eyes immediately so eyes stay sharp)
      for (let i = 0; i < heat.length; i += 1) {
        if (kind[i] === KIND_EYE) {
          kind[i] = KIND_NONE;
          heat[i] = 0;
        } else if (heat[i] > 0) {
          heat[i] = Math.max(0, heat[i] - dt * 6.8);
          if (heat[i] === 0) kind[i] = KIND_NONE;
        }
      }

      // Natural blinking timer
      clawd.blinkTimer -= dt;
      if (clawd.blinkTimer <= 0) {
        clawd.blinkLeft = 0.14;
        clawd.blinkTimer = 2.6 + Math.random() * 3.2;
      }
      if (clawd.blinkLeft > 0) clawd.blinkLeft = Math.max(0, clawd.blinkLeft - dt);

      // Update state behavior
      clawd.stateTime += dt;

      if (clawd.state === 'walk' || clawd.state === 'run') {
        const speed = clawd.state === 'run' ? 16 : 6.5;
        const diff = clawd.targetX - clawd.x;
        if (Math.abs(diff) <= 0.45) {
          clawd.x = clawd.targetX;
          pickNextAutoState();
        } else {
          clawd.facing = Math.sign(diff);
          clawd.x = clampX(clawd.x + clawd.facing * speed * dt);
          // Occasional tiny motion dust spark while running
          if (clawd.state === 'run' && Math.random() < dt * 7) {
            spawnSpark(clawd.x + (clawd.facing > 0 ? 2 : CLAWD_W - 2), floorRow() - 1, -clawd.facing * 3, -2, KIND_SPARK);
          }
        }
      } else if (clawd.state === 'bounce') {
        const wave = Math.abs(Math.sin(clawd.stateTime * 5.8));
        clawd.hopOffset = wave * 3.2;
        const onGround = wave < 0.18;
        if (onGround && !clawd.wasOnGround) {
          spawnSpark(clawd.x + 2, floorRow() - 1, -3, -2.5, KIND_SPARK);
          spawnSpark(clawd.x + CLAWD_W - 2, floorRow() - 1, 3, -2.5, KIND_SPARK);
        }
        clawd.wasOnGround = onGround;
        if (clawd.stateTime >= clawd.stateDuration) {
          clawd.hopOffset = 0;
          pickNextAutoState();
        }
      } else if (clawd.state === 'typing') {
        // Periodic floating code-dot sparks rising from the mini terminal
        if (Math.random() < dt * 4.2) {
          const sx = clawd.facing >= 0 ? clawd.x + CLAWD_W + 3 : clawd.x - 4;
          spawnSpark(sx + (Math.random() - 0.5) * 1.5, floorRow() - 5, (Math.random() - 0.5) * 1.8, -4.2 - Math.random() * 2.5, Math.random() < 0.65 ? KIND_SPARK : KIND_PROP);
        }
        if (clawd.stateTime >= clawd.stateDuration) pickNextAutoState();
      } else if (clawd.stateTime >= clawd.stateDuration) {
        pickNextAutoState();
      }

      // Stamp Clawd + active props onto LED grid
      stampClawd(elapsed);

      // Update and stamp floating sparks
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        s.col += s.vx * dt;
        s.row += s.vy * dt;
        const fade = 1 - s.life / s.maxLife;
        stamp(s.col, s.row, s.kind, fade);
      }

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += dt * 340;
        rp.alpha = Math.max(0, 1 - rp.r / rp.maxR);
        if (rp.alpha <= 0.01) ripples.splice(i, 1);
      }

      draw();
    };

    const updateLoop = () => {
      cancelAnimationFrame(raf);
      if (stillQuery.matches) {
        renderReduced();
      } else if (visible && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = banner.clientWidth || 800;
      const nextH = banner.clientHeight || 240;
      const oldCols = cols;
      width = nextW;
      height = nextH;
      cell = width < 520 ? 6 : 7;
      cols = Math.max(24, Math.floor(width / cell));
      rows = Math.max(18, Math.floor(height / cell));
      offsetX = (width - (cols - 1) * cell) * 0.5;
      offsetY = (height - (rows - 1) * cell) * 0.5;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      heat = new Float32Array(cols * rows);
      kind = new Uint8Array(cols * rows);
      clawd.x = clampX((clawd.x / Math.max(1, oldCols)) * cols);
      clawd.targetX = clampX(clawd.targetX);
      if (stillQuery.matches) renderReduced();
    };

    const onPointerMove = (e) => {
      const rect = banner.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerEnter = () => {
      pointer.active = true;
      // Warm wave greeting when cursor enters banner if Clawd was just idling
      if (clawd.state === 'idle' || clawd.state === 'look') {
        enterState('wave', { duration: 2.4 });
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onBannerClick = (e) => {
      if (stillQuery.matches) return;
      // Ignore clicks on CTA buttons or links (those trigger celebrate() directly)
      if (e.target.closest('button, a')) return;

      const rect = banner.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      spawnRipple(px, py, 240);

      const clickedCol = Math.round((px - offsetX) / cell - CLAWD_W * 0.5);
      if (Math.abs(clickedCol - clawd.x) < 7) {
        // Clicked right on Clawd -> joyful bounce!
        enterState('bounce', { duration: 2.2 });
      } else {
        // Clicked elsewhere on the floor -> Clawd runs over there!
        enterState('run', { targetX: clickedCol });
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(banner);
    resize();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !greeted) {
        greeted = true;
        enterState('wave', { duration: 3.0 });
      }
      updateLoop();
    }, { threshold: 0.15 });
    io.observe(banner);

    banner.addEventListener('pointermove', onPointerMove, { passive: true });
    banner.addEventListener('pointerenter', onPointerEnter, { passive: true });
    banner.addEventListener('pointerleave', onPointerLeave);
    banner.addEventListener('click', onBannerClick);
    document.addEventListener('visibilitychange', updateLoop);
    stillQuery.addEventListener('change', updateLoop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      banner.removeEventListener('pointermove', onPointerMove);
      banner.removeEventListener('pointerenter', onPointerEnter);
      banner.removeEventListener('pointerleave', onPointerLeave);
      banner.removeEventListener('click', onBannerClick);
      document.removeEventListener('visibilitychange', updateLoop);
      stillQuery.removeEventListener('change', updateLoop);
    };
  }, [bannerRef]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />
      {/* Subtle interactive state switcher chip in top-right corner (keeps full bottom floor clear) */}
      <button
        type="button"
        onClick={() => controllerRef.current?.cycleState()}
        title="Click to switch Clawd's animation (or click anywhere on the banner)"
        className="absolute top-3.5 right-4 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.13] border border-white/12 text-[10px] font-mono text-white/75 hover:text-white transition-colors cursor-pointer select-none"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#ff6a3d] animate-pulse" />
        <span>clawd · {STATE_LABELS[activeState] || activeState}</span>
      </button>
    </>
  );
}
