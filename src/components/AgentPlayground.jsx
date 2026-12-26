import { useEffect, useRef } from 'react';
import { ClaudeIcon, CodexIcon, GeminiIcon } from './Icons';

const AGENTS = [
  {
    id: 'claude',
    label: 'claude',
    color: '#D97757',
    startX: 0.30,
    startY: 0.28,
    vx: 26,
    vy: 20,
  },
  {
    id: 'codex',
    label: 'codex',
    color: '#647EFF',
    startX: 0.72,
    startY: 0.52,
    vx: -24,
    vy: 22,
  },
  {
    id: 'gemini',
    label: 'gemini',
    color: '#9B72CB',
    startX: 0.42,
    startY: 0.78,
    vx: 22,
    vy: -26,
  },
];

const PAIRS = [
  [0, 1],
  [1, 2],
  [2, 0],
];

const PAIR_LABELS = ['claude ↔ codex', 'codex ↔ gemini', 'gemini ↔ claude'];

const LINK_DISTANCE = 128;
const MIN_SEPARATION = 48;
const PAD_X = 28;
const PAD_TOP = 38;
const PAD_BOTTOM = 26;
const MAX_SPEED = 62;
const MIN_SPEED = 18;

function quadPoint(x1, y1, cx, cy, x2, y2, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * x1 + 2 * mt * t * cx + t * t * x2,
    y: mt * mt * y1 + 2 * mt * t * cy + t * t * y2,
  };
}

/**
 * Interactive sidebar sandbox where Claude (pixel Clawd), Codex (blue cloud >_),
 * and Gemini roam, form live sync beams, exchange signal sparks, gather in
 * collaborative orbits, and playfully react to hover & clicks.
 */
export default function AgentPlayground() {
  const stageRef = useRef(null);
  const nodeRefs = useRef([]);
  const statusRef = useRef(null);
  const tetherRefs = useRef([]);
  const gradRefs = useRef([]);
  const packetRefs = useRef([]);
  const rippleRefs = useRef([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const stillQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = stage.clientWidth || 208;
    let height = stage.clientHeight || 260;

    const bodies = AGENTS.map((a, i) => ({
      x: width * a.startX,
      y: Math.max(PAD_TOP, height * a.startY),
      vx: a.vx,
      vy: a.vy,
      energy: 0,
      hop: 0,
      wanderPhase: i * 2.1 + 0.5,
    }));

    const ripples = [0, 1, 2].map(() => ({ active: false, x: 0, y: 0, t: 0, color: '#D97757' }));
    let rippleCursor = 0;

    const spawnRipple = (x, y, color) => {
      const r = ripples[rippleCursor % ripples.length];
      rippleCursor += 1;
      r.active = true;
      r.x = x;
      r.y = y;
      r.t = 0;
      r.color = color;
    };

    const pointer = { x: 0, y: 0, active: false };
    let syncTimer = 5.5;
    let syncRemaining = 0;
    let syncCenter = { x: width * 0.5, y: height * 0.54 };
    let lastStatus = '';

    const setStatus = (text) => {
      if (text !== lastStatus && statusRef.current) {
        lastStatus = text;
        statusRef.current.textContent = text;
      }
    };

    const pickSyncSpot = () => {
      syncCenter = {
        x: Math.max(PAD_X + 26, Math.min(width - PAD_X - 26, width * (0.38 + Math.random() * 0.24))),
        y: Math.max(PAD_TOP + 26, Math.min(height - PAD_BOTTOM - 26, height * (0.38 + Math.random() * 0.28))),
      };
    };

    const renderFrame = (time) => {
      for (let i = 0; i < bodies.length; i += 1) {
        const b = bodies[i];
        const el = nodeRefs.current[i];
        if (!el) continue;

        // Character-specific motion personality
        const bob = Math.sin(time * (i === 0 ? 5.2 : 2.3) + i * 1.9) * (i === 0 ? 1.8 : 3.2);
        const hopOffset = -Math.sin(b.hop * Math.PI) * 9;
        const tilt = i === 0
          ? Math.max(-7, Math.min(7, b.vx * 0.14))
          : i === 1
            ? Math.sin(time * 1.6 + 1) * 5
            : Math.sin(time * 1.4) * 14 + b.energy * 16;
        const scale = 1 + b.energy * 0.11 + Math.sin(b.hop * Math.PI) * 0.08;

        el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${(b.y + bob + hopOffset).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }

      let activeLinks = 0;
      let closestPairIdx = -1;
      let closestPairDist = Infinity;

      for (let p = 0; p < PAIRS.length; p += 1) {
        const [ia, ib] = PAIRS[p];
        const a = bodies[ia];
        const b = bodies[ib];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const pathEl = tetherRefs.current[p];
        const gradEl = gradRefs.current[p];
        const packetA = packetRefs.current[p * 2];
        const packetB = packetRefs.current[p * 2 + 1];

        const maxD = syncRemaining > 0 ? LINK_DISTANCE * 1.25 : LINK_DISTANCE;
        if (dist < maxD && dist > 1) {
          activeLinks += 1;
          if (dist < closestPairDist) {
            closestPairDist = dist;
            closestPairIdx = p;
          }
          const strength = 1 - dist / maxD;
          const nx = -dy / dist;
          const ny = dx / dist;
          const bend = Math.sin(time * 1.1 + p * 1.8) * 14 + (p === 1 ? -10 : 10);
          const cx = (a.x + b.x) * 0.5 + nx * bend;
          const cy = (a.y + b.y) * 0.5 + ny * bend;

          if (gradEl) {
            gradEl.setAttribute('x1', a.x.toFixed(1));
            gradEl.setAttribute('y1', a.y.toFixed(1));
            gradEl.setAttribute('x2', b.x.toFixed(1));
            gradEl.setAttribute('y2', b.y.toFixed(1));
          }
          if (pathEl) {
            pathEl.setAttribute('d', `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
            pathEl.style.opacity = (0.18 + strength * 0.52).toFixed(3);
            pathEl.style.strokeDashoffset = `${(-time * 22).toFixed(1)}`;
          }

          const t1 = (time * 0.7 + p * 0.33) % 1;
          const t2 = 1 - ((time * 0.55 + p * 0.61 + 0.5) % 1);
          const pt1 = quadPoint(a.x, a.y, cx, cy, b.x, b.y, t1);
          const pt2 = quadPoint(a.x, a.y, cx, cy, b.x, b.y, t2);
          const pOp = Math.min(0.95, 0.25 + strength * 0.9);

          if (packetA) {
            packetA.setAttribute('cx', pt1.x.toFixed(1));
            packetA.setAttribute('cy', pt1.y.toFixed(1));
            packetA.style.opacity = pOp.toFixed(3);
          }
          if (packetB) {
            packetB.setAttribute('cx', pt2.x.toFixed(1));
            packetB.setAttribute('cy', pt2.y.toFixed(1));
            packetB.style.opacity = (pOp * 0.8).toFixed(3);
          }
        } else {
          if (pathEl) pathEl.style.opacity = '0';
          if (packetA) packetA.style.opacity = '0';
          if (packetB) packetB.style.opacity = '0';
        }
      }

      if (syncRemaining > 0 || activeLinks === 3) {
        setStatus('3-way sync');
      } else if (closestPairIdx >= 0) {
        setStatus(PAIR_LABELS[closestPairIdx]);
      } else {
        setStatus('roaming');
      }

      for (let i = 0; i < ripples.length; i += 1) {
        const r = ripples[i];
        const circle = rippleRefs.current[i];
        if (!circle) continue;
        if (!r.active) {
          circle.style.opacity = '0';
          continue;
        }
        const radius = 10 + r.t * 48;
        circle.setAttribute('cx', r.x.toFixed(1));
        circle.setAttribute('cy', r.y.toFixed(1));
        circle.setAttribute('r', radius.toFixed(1));
        circle.setAttribute('stroke', r.color);
        circle.style.opacity = ((1 - r.t) * 0.45).toFixed(3);
      }
    };

    const renderReduced = () => {
      const spots = [
        [width * 0.32, Math.max(PAD_TOP, height * 0.34)],
        [width * 0.68, Math.max(PAD_TOP, height * 0.54)],
        [width * 0.44, Math.max(PAD_TOP, height * 0.74)],
      ];
      bodies.forEach((b, i) => {
        b.x = spots[i][0];
        b.y = spots[i][1];
        b.energy = 0.2;
      });
      renderFrame(0);
    };

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const step = (now) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      if (syncRemaining > 0) {
        syncRemaining -= dt;
        if (syncRemaining <= 0) {
          bodies.forEach((b, i) => {
            const angle = (i / bodies.length) * Math.PI * 2 + elapsed;
            b.vx += Math.cos(angle) * 32;
            b.vy += Math.sin(angle) * 32;
            b.hop = 0.01;
          });
          spawnRipple(syncCenter.x, syncCenter.y, AGENTS[0].color);
          syncTimer = 6.5 + Math.random() * 4;
        }
      } else {
        syncTimer -= dt;
        if (syncTimer <= 0) {
          pickSyncSpot();
          syncRemaining = 3.2;
          spawnRipple(syncCenter.x, syncCenter.y, AGENTS[1].color);
        }
      }

      const targetEnergy = [0, 0, 0];

      // Pairwise proximity & playful bounce
      for (let p = 0; p < PAIRS.length; p += 1) {
        const [ia, ib] = PAIRS[p];
        const a = bodies[ia];
        const b = bodies[ib];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;

        if (dist < LINK_DISTANCE) {
          const prox = 1 - dist / LINK_DISTANCE;
          targetEnergy[ia] = Math.max(targetEnergy[ia], prox);
          targetEnergy[ib] = Math.max(targetEnergy[ib], prox);

          if (dist < MIN_SEPARATION) {
            const nx = dx / dist;
            const ny = dy / dist;
            const push = (MIN_SEPARATION - dist) * 2.6;
            a.vx -= nx * push * dt * 8;
            a.vy -= ny * push * dt * 8;
            b.vx += nx * push * dt * 8;
            b.vy += ny * push * dt * 8;
            if (dist < MIN_SEPARATION * 0.78 && a.hop === 0 && b.hop === 0) {
              a.hop = 0.01;
              b.hop = 0.01;
              spawnRipple((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, AGENTS[ia].color);
            }
          }
        }
      }

      for (let i = 0; i < bodies.length; i += 1) {
        const b = bodies[i];

        b.wanderPhase += dt * (0.65 + i * 0.16);
        b.vx += Math.cos(b.wanderPhase) * 18 * dt;
        b.vy += Math.sin(b.wanderPhase * 1.2) * 18 * dt;

        // Cozy 3-way collaboration orbit
        if (syncRemaining > 0) {
          const orbitAngle = elapsed * 1.15 + (i * Math.PI * 2) / 3;
          const orbitR = Math.min(44, Math.max(26, Math.min(width, height) * 0.22));
          const gx = syncCenter.x + Math.cos(orbitAngle) * orbitR;
          const gy = syncCenter.y + Math.sin(orbitAngle) * orbitR;
          b.vx += (gx - b.x) * 2.4 * dt;
          b.vy += (gy - b.y) * 2.4 * dt;
          targetEnergy[i] = Math.max(targetEnergy[i], 0.9);
        }

        // Playful cursor attraction / swirl when hovering inside the panel
        if (pointer.active) {
          const dx = pointer.x - b.x;
          const dy = pointer.y - b.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          if (dist < 130) {
            const nx = dx / dist;
            const ny = dy / dist;
            // Orbit around pointer smoothly instead of piling on top of it
            const pull = dist > 42 ? 28 : -36;
            const swirl = 34;
            b.vx += (nx * pull - ny * swirl) * dt;
            b.vy += (ny * pull + nx * swirl) * dt;
            targetEnergy[i] = Math.max(targetEnergy[i], 0.9);
          }
        }

        const speed = Math.hypot(b.vx, b.vy) || 0.001;
        if (speed > MAX_SPEED) {
          b.vx = (b.vx / speed) * MAX_SPEED;
          b.vy = (b.vy / speed) * MAX_SPEED;
        } else if (speed < MIN_SPEED && syncRemaining <= 0) {
          b.vx = (b.vx / speed) * MIN_SPEED;
          b.vy = (b.vy / speed) * MIN_SPEED;
        }

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        const maxX = Math.max(PAD_X + 8, width - PAD_X);
        const maxY = Math.max(PAD_TOP + 8, height - PAD_BOTTOM);

        if (b.x < PAD_X) { b.x = PAD_X; b.vx = Math.abs(b.vx) * 0.9; }
        else if (b.x > maxX) { b.x = maxX; b.vx = -Math.abs(b.vx) * 0.9; }

        if (b.y < PAD_TOP) { b.y = PAD_TOP; b.vy = Math.abs(b.vy) * 0.9; }
        else if (b.y > maxY) { b.y = maxY; b.vy = -Math.abs(b.vy) * 0.9; }

        if (b.hop > 0) {
          b.hop += dt * 2.4;
          if (b.hop >= 1) b.hop = 0;
        }

        b.energy += (targetEnergy[i] - b.energy) * Math.min(1, dt * 5);
      }

      for (let i = 0; i < ripples.length; i += 1) {
        const r = ripples[i];
        if (!r.active) continue;
        r.t += dt * 1.1;
        if (r.t >= 1) r.active = false;
      }

      renderFrame(elapsed);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (stillQuery.matches) renderReduced();
      else if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const onResize = () => {
      const nextW = stage.clientWidth || 208;
      const nextH = stage.clientHeight || 260;
      const sx = width ? nextW / width : 1;
      const sy = height ? nextH / height : 1;
      width = nextW;
      height = nextH;
      bodies.forEach((b) => {
        b.x = Math.max(PAD_X, Math.min(width - PAD_X, b.x * sx));
        b.y = Math.max(PAD_TOP, Math.min(height - PAD_BOTTOM, b.y * sy));
      });
      if (stillQuery.matches) renderReduced();
    };

    const onPointerMove = (e) => {
      const rect = stage.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onClick = (e) => {
      if (stillQuery.matches) return;
      const rect = stage.getBoundingClientRect();
      const cx = Math.max(PAD_X + 24, Math.min(width - PAD_X - 24, e.clientX - rect.left));
      const cy = Math.max(PAD_TOP + 24, Math.min(height - PAD_BOTTOM - 24, e.clientY - rect.top));
      syncCenter = { x: cx, y: cy };
      syncRemaining = 2.6;
      bodies.forEach((b) => { b.hop = 0.01; });
      spawnRipple(cx, cy, AGENTS[2].color);
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(stage);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('click', onClick);
    document.addEventListener('visibilitychange', start);
    stillQuery.addEventListener('change', start);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', start);
      stillQuery.removeEventListener('change', start);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      title="Click to sync Claude, Codex, and Gemini"
      className="agent-stage relative flex-1 min-h-[150px] my-3 rounded-xl border border-dotted border-base-300/80 bg-base-200/35 overflow-hidden cursor-pointer select-none"
    >
      {/* Subtle architectural dot grid */}
      <div className="absolute inset-0 bg-halftone-dots opacity-[0.07] pointer-events-none" aria-hidden="true" />

      {/* Minimal live status header */}
      <div className="relative z-10 flex items-center justify-between px-2.5 pt-2 pointer-events-none">
        <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-base-content/55">
          <span className="status-dot" />
          Agents
        </span>
        <span
          ref={statusRef}
          className="font-mono text-[9px] text-base-content/50 truncate max-w-[110px]"
        >
          roaming
        </span>
      </div>

      {/* Live sync tethers, signal packets, and ripples */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        <defs>
          {PAIRS.map(([ia, ib], idx) => (
            <linearGradient
              key={idx}
              ref={(el) => { gradRefs.current[idx] = el; }}
              id={`sidebar-agent-link-${idx}`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="100"
              y2="100"
            >
              <stop offset="0%" stopColor={AGENTS[ia].color} />
              <stop offset="100%" stopColor={AGENTS[ib].color} />
            </linearGradient>
          ))}
        </defs>

        {PAIRS.map(([ia, ib], p) => (
          <g key={`${ia}-${ib}`}>
            <path
              ref={(el) => { tetherRefs.current[p] = el; }}
              fill="none"
              stroke={`url(#sidebar-agent-link-${p})`}
              strokeWidth="1.35"
              strokeDasharray="3.5 5"
              strokeLinecap="round"
              style={{ opacity: 0 }}
            />
            <circle
              ref={(el) => { packetRefs.current[p * 2] = el; }}
              r="2.4"
              fill={AGENTS[ia].color}
              style={{ opacity: 0 }}
            />
            <circle
              ref={(el) => { packetRefs.current[p * 2 + 1] = el; }}
              r="2"
              fill={AGENTS[ib].color}
              style={{ opacity: 0 }}
            />
          </g>
        ))}

        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            ref={(el) => { rippleRefs.current[i] = el; }}
            fill="none"
            strokeWidth="1.25"
            style={{ opacity: 0 }}
          />
        ))}
      </svg>

      {/* The 3 dot-matrix mascot actors: Claude (Clawd), Codex (cloud >_), Gemini */}
      <div
        ref={(el) => { nodeRefs.current[0] = el; }}
        className="agent-actor"
        aria-label="Claude Code"
      >
        <ClaudeIcon width={42} className="drop-shadow-[0_4px_10px_rgba(217,119,87,0.35)]" />
      </div>

      <div
        ref={(el) => { nodeRefs.current[1] = el; }}
        className="agent-actor"
        aria-label="OpenAI Codex"
      >
        <CodexIcon size={40} className="drop-shadow-[0_4px_12px_rgba(88,112,255,0.35)]" />
      </div>

      <div
        ref={(el) => { nodeRefs.current[2] = el; }}
        className="agent-actor"
        aria-label="Google Gemini"
      >
        <GeminiIcon size={34} className="drop-shadow-[0_4px_12px_rgba(142,117,255,0.38)]" />
      </div>
    </div>
  );
}
