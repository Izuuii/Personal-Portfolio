import { useEffect, useRef } from 'react';
import { ClaudeIcon, CodexIcon, GeminiIcon } from './Icons';

const AGENTS = [
  {
    id: 'claude',
    label: 'claude',
    color: '#D97757',
    emotes: ['pr✓', 'mcp', 'ship', 'diff'],
    clickLog: 'claude: ship it ✓',
    startX: 0.30,
    startY: 0.28,
    vx: 26,
    vy: 20,
  },
  {
    id: 'codex',
    label: 'codex',
    color: '#647EFF',
    emotes: ['>_', 'run✓', 'test', 'fix'],
    clickLog: 'codex: patch applied',
    startX: 0.72,
    startY: 0.50,
    vx: -24,
    vy: 22,
  },
  {
    id: 'gemini',
    label: 'gemini',
    color: '#9B72CB',
    emotes: ['✦', 'ctx+', 'plan', 'sync'],
    clickLog: 'gemini: context++',
    startX: 0.42,
    startY: 0.72,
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
const PAIR_LOGS = [
  'claude → codex: diff ok',
  'codex → gemini: spec parsed',
  'gemini → claude: ctx synced',
];

const PAGE_LOGS = {
  home: 'loaded /home overview',
  projects: 'inspecting /projects',
  experience: 'tracing /experience',
  stack: 'mounting 64 stack tools',
  certifications: 'verifying 15 creds',
};

const LINK_DISTANCE = 128;
const MIN_SEPARATION = 48;
const PAD_X = 28;
const PAD_TOP = 42;
const PAD_BOTTOM = 44;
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
 * Interactive retro dot-matrix sidebar sandbox where Claude, Codex, and Gemini
 * roam, exchange circular-dot LED beams, pop micro-emotes, log live status,
 * react to route navigation, and respond to cursor hover & direct clicks.
 */
export default function AgentPlayground({ currentPage = 'home' }) {
  const stageRef = useRef(null);
  const nodeRefs = useRef([]);
  const emoteRefs = useRef([]);
  const statusRef = useRef(null);
  const logRef = useRef(null);
  const tetherRefs = useRef([]);
  const gradRefs = useRef([]);
  const packetRefs = useRef([]);
  const rippleRefs = useRef([]);
  const reactToPageRef = useRef(null);
  const prevPageRef = useRef(currentPage);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const stillQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = stage.clientWidth || 208;
    let height = stage.clientHeight || 260;

    const bodies = AGENTS.map((a, i) => ({
      x: width * a.startX,
      y: Math.max(PAD_TOP, Math.min(height - PAD_BOTTOM, height * a.startY)),
      vx: a.vx,
      vy: a.vy,
      energy: 0,
      hop: 0,
      wanderPhase: i * 2.1 + 0.5,
      emoteTimer: 0,
      emoteIndex: 0,
    }));

    const ripples = [0, 1, 2].map(() => ({ active: false, x: 0, y: 0, t: 0, color: '#D97757' }));
    let rippleCursor = 0;
    let emoteCooldown = 1.6;
    let logLockUntil = 0;

    const spawnRipple = (x, y, color) => {
      const r = ripples[rippleCursor % ripples.length];
      rippleCursor += 1;
      r.active = true;
      r.x = x;
      r.y = y;
      r.t = 0;
      r.color = color;
    };

    let lastStatus = '';
    let lastLog = '';

    const setStatus = (text) => {
      if (text !== lastStatus && statusRef.current) {
        lastStatus = text;
        statusRef.current.textContent = text;
      }
    };

    const setLog = (text, holdSeconds = 0, nowTime = 0) => {
      if (holdSeconds > 0) {
        logLockUntil = nowTime + holdSeconds;
      } else if (nowTime < logLockUntil) {
        return;
      }
      if (text !== lastLog && logRef.current) {
        lastLog = text;
        logRef.current.textContent = text;
      }
    };

    const triggerEmote = (agentIdx, customText = null, duration = 1.35) => {
      const b = bodies[agentIdx];
      const el = emoteRefs.current[agentIdx];
      if (!b || !el) return;
      const agent = AGENTS[agentIdx];
      const text = customText || agent.emotes[b.emoteIndex % agent.emotes.length];
      b.emoteIndex += 1;
      b.emoteTimer = duration;
      el.textContent = text;
      el.classList.add('is-visible');
    };

    const pointer = { x: 0, y: 0, active: false };
    let syncTimer = 5.5;
    let syncRemaining = 0;
    let syncCenter = { x: width * 0.5, y: height * 0.5 };
    let elapsed = 0;

    const pickSyncSpot = () => {
      syncCenter = {
        x: Math.max(PAD_X + 26, Math.min(width - PAD_X - 26, width * (0.38 + Math.random() * 0.24))),
        y: Math.max(PAD_TOP + 26, Math.min(height - PAD_BOTTOM - 26, height * (0.36 + Math.random() * 0.28))),
      };
    };

    // React when user switches portfolio pages from the Sidebar
    reactToPageRef.current = (page) => {
      const msg = PAGE_LOGS[page] || `opened /${page}`;
      setLog(msg, 2.8, elapsed);
      setStatus(`/${page}`);
      if (stillQuery.matches) return;
      syncCenter = { x: width * 0.5, y: Math.max(PAD_TOP + 24, height * 0.48) };
      syncRemaining = 1.9;
      bodies.forEach((b) => { b.hop = 0.01; });
      const idx = Math.floor(Math.random() * AGENTS.length);
      triggerEmote(idx, page === 'home' ? '✦' : `/${page.slice(0, 4)}`, 1.45);
      spawnRipple(syncCenter.x, syncCenter.y, AGENTS[idx].color);
    };

    const renderFrame = (time) => {
      for (let i = 0; i < bodies.length; i += 1) {
        const b = bodies[i];
        const el = nodeRefs.current[i];
        if (!el) continue;

        const bob = Math.sin(time * (i === 0 ? 5.2 : 2.3) + i * 1.9) * (i === 0 ? 1.8 : 3.2);
        const hopOffset = -Math.sin(b.hop * Math.PI) * 10;
        const tilt = i === 0
          ? Math.max(-7, Math.min(7, b.vx * 0.14))
          : i === 1
            ? Math.sin(time * 1.6 + 1) * 5
            : Math.sin(time * 1.4) * 14 + b.energy * 16;
        const scale = 1 + b.energy * 0.11 + Math.sin(b.hop * Math.PI) * 0.09;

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
            pathEl.style.opacity = (0.24 + strength * 0.56).toFixed(3);
            pathEl.style.strokeDashoffset = `${(-time * 24).toFixed(1)}`;
          }

          const t1 = (time * 0.7 + p * 0.33) % 1;
          const t2 = 1 - ((time * 0.55 + p * 0.61 + 0.5) % 1);
          const pt1 = quadPoint(a.x, a.y, cx, cy, b.x, b.y, t1);
          const pt2 = quadPoint(a.x, a.y, cx, cy, b.x, b.y, t2);
          const pOp = Math.min(0.95, 0.3 + strength * 0.9);

          if (packetA) {
            packetA.setAttribute('cx', pt1.x.toFixed(1));
            packetA.setAttribute('cy', pt1.y.toFixed(1));
            packetA.style.opacity = pOp.toFixed(3);
          }
          if (packetB) {
            packetB.setAttribute('cx', pt2.x.toFixed(1));
            packetB.setAttribute('cy', pt2.y.toFixed(1));
            packetB.style.opacity = (pOp * 0.82).toFixed(3);
          }
        } else {
          if (pathEl) pathEl.style.opacity = '0';
          if (packetA) packetA.style.opacity = '0';
          if (packetB) packetB.style.opacity = '0';
        }
      }

      if (syncRemaining > 0 || activeLinks === 3) {
        setStatus('3-way sync');
        setLog('3-way mcp consensus ✓', 0, time);
      } else if (closestPairIdx >= 0) {
        setStatus(PAIR_LABELS[closestPairIdx]);
        setLog(PAIR_LOGS[closestPairIdx], 0, time);
      } else {
        setStatus('roaming');
        setLog('agents roaming...', 0, time);
      }

      for (let i = 0; i < ripples.length; i += 1) {
        const r = ripples[i];
        const circle = rippleRefs.current[i];
        if (!circle) continue;
        if (!r.active) {
          circle.style.opacity = '0';
          continue;
        }
        const radius = 12 + r.t * 50;
        circle.setAttribute('cx', r.x.toFixed(1));
        circle.setAttribute('cy', r.y.toFixed(1));
        circle.setAttribute('r', radius.toFixed(1));
        circle.setAttribute('stroke', r.color);
        circle.style.opacity = ((1 - r.t) * 0.62).toFixed(3);
      }
    };

    const renderReduced = () => {
      const spots = [
        [width * 0.32, Math.max(PAD_TOP, height * 0.34)],
        [width * 0.68, Math.max(PAD_TOP, height * 0.52)],
        [width * 0.44, Math.max(PAD_TOP, height * 0.70)],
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

    const step = (now) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      if (emoteCooldown > 0) emoteCooldown -= dt;

      // Update emote timers
      for (let i = 0; i < bodies.length; i += 1) {
        const b = bodies[i];
        if (b.emoteTimer > 0) {
          b.emoteTimer -= dt;
          if (b.emoteTimer <= 0) {
            b.emoteTimer = 0;
            emoteRefs.current[i]?.classList.remove('is-visible');
          }
        }
      }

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
          triggerEmote(Math.floor(Math.random() * AGENTS.length));
          emoteCooldown = 3.2;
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

          // Occasional micro-emote when pairing closely
          if (dist < LINK_DISTANCE * 0.72 && emoteCooldown <= 0) {
            triggerEmote(Math.random() < 0.5 ? ia : ib);
            emoteCooldown = 3.0 + Math.random() * 2.2;
          }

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
              if (emoteCooldown <= 0.8) {
                triggerEmote(ia);
                emoteCooldown = 2.8;
              }
            }
          }
        }
      }

      for (let i = 0; i < bodies.length; i += 1) {
        const b = bodies[i];

        b.wanderPhase += dt * (0.65 + i * 0.16);
        b.vx += Math.cos(b.wanderPhase) * 18 * dt;
        b.vy += Math.sin(b.wanderPhase * 1.2) * 18 * dt;

        if (syncRemaining > 0) {
          const orbitAngle = elapsed * 1.15 + (i * Math.PI * 2) / 3;
          const orbitR = Math.min(44, Math.max(26, Math.min(width, height) * 0.21));
          const gx = syncCenter.x + Math.cos(orbitAngle) * orbitR;
          const gy = syncCenter.y + Math.sin(orbitAngle) * orbitR;
          b.vx += (gx - b.x) * 2.4 * dt;
          b.vy += (gy - b.y) * 2.4 * dt;
          targetEnergy[i] = Math.max(targetEnergy[i], 0.9);
        }

        if (pointer.active) {
          const dx = pointer.x - b.x;
          const dy = pointer.y - b.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          if (dist < 130) {
            const nx = dx / dist;
            const ny = dy / dist;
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
        r.t += dt * 1.05;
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
      const rawX = e.clientX - rect.left;
      const rawY = e.clientY - rect.top;

      // Check if user clicked directly on a specific mascot
      let hitIdx = -1;
      let hitDist = Infinity;
      bodies.forEach((b, i) => {
        const d = Math.hypot(b.x - rawX, b.y - rawY);
        if (d < 30 && d < hitDist) {
          hitDist = d;
          hitIdx = i;
        }
      });

      if (hitIdx >= 0) {
        const target = bodies[hitIdx];
        target.hop = 0.01;
        target.energy = 1;
        triggerEmote(hitIdx, null, 1.5);
        spawnRipple(target.x, target.y, AGENTS[hitIdx].color);
        setLog(AGENTS[hitIdx].clickLog, 2.4, elapsed);
        return;
      }

      // Otherwise summon all 3 agents to gather at the clicked spot
      const cx = Math.max(PAD_X + 24, Math.min(width - PAD_X - 24, rawX));
      const cy = Math.max(PAD_TOP + 24, Math.min(height - PAD_BOTTOM - 24, rawY));
      syncCenter = { x: cx, y: cy };
      syncRemaining = 2.6;
      bodies.forEach((b) => { b.hop = 0.01; });
      triggerEmote(Math.floor(Math.random() * AGENTS.length), 'sync', 1.3);
      spawnRipple(cx, cy, AGENTS[2].color);
      setLog('ping · gathering agents', 2.2, elapsed);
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

  // Trigger a lively sync reaction whenever the active portfolio route changes
  useEffect(() => {
    if (prevPageRef.current === currentPage) return;
    prevPageRef.current = currentPage;
    reactToPageRef.current?.(currentPage);
  }, [currentPage]);

  return (
    <div
      ref={stageRef}
      title="Click a mascot or anywhere to sync Claude, Codex, and Gemini"
      className="agent-stage relative flex-1 min-h-[168px] my-3 rounded-xl border border-dotted border-base-300 bg-base-200/35 overflow-hidden cursor-pointer select-none flex flex-col justify-between"
    >
      {/* Subtle architectural dot grid */}
      <div className="absolute inset-0 bg-halftone-dots opacity-[0.07] pointer-events-none" aria-hidden="true" />

      {/* Minimal live status header */}
      <div className="relative z-10 flex items-center justify-between px-2.5 pt-2 pointer-events-none">
        <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-base-content/60">
          <span className="status-dot" />
          Agents
        </span>
        <span
          ref={statusRef}
          className="font-mono text-[9px] text-base-content/55 truncate max-w-[112px]"
        >
          roaming
        </span>
      </div>

      {/* Pure circular-dot LED sync tethers, signal packets, and dotted pulse rings */}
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
              strokeWidth="2.3"
              strokeDasharray="0.1 7.2"
              strokeLinecap="round"
              style={{ opacity: 0 }}
            />
            <circle
              ref={(el) => { packetRefs.current[p * 2] = el; }}
              r="2.7"
              fill={AGENTS[ia].color}
              style={{ opacity: 0 }}
            />
            <circle
              ref={(el) => { packetRefs.current[p * 2 + 1] = el; }}
              r="2.2"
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
            strokeWidth="2.1"
            strokeDasharray="0.1 6.5"
            strokeLinecap="round"
            style={{ opacity: 0 }}
          />
        ))}
      </svg>

      {/* The 3 dot-matrix mascot actors with fleeting micro-emote chips */}
      <div
        ref={(el) => { nodeRefs.current[0] = el; }}
        className="agent-actor"
        aria-label="Claude Code"
      >
        <span
          ref={(el) => { emoteRefs.current[0] = el; }}
          className="agent-emote"
          style={{ '--emote-color': AGENTS[0].color }}
        />
        <ClaudeIcon width={42} className="drop-shadow-[0_4px_10px_rgba(217,119,87,0.35)]" />
      </div>

      <div
        ref={(el) => { nodeRefs.current[1] = el; }}
        className="agent-actor"
        aria-label="OpenAI Codex"
      >
        <span
          ref={(el) => { emoteRefs.current[1] = el; }}
          className="agent-emote"
          style={{ '--emote-color': AGENTS[1].color }}
        />
        <CodexIcon size={40} className="drop-shadow-[0_4px_12px_rgba(88,112,255,0.35)]" />
      </div>

      <div
        ref={(el) => { nodeRefs.current[2] = el; }}
        className="agent-actor"
        aria-label="Google Gemini"
      >
        <span
          ref={(el) => { emoteRefs.current[2] = el; }}
          className="agent-emote"
          style={{ '--emote-color': AGENTS[2].color }}
        />
        <GeminiIcon size={34} className="drop-shadow-[0_4px_12px_rgba(142,117,255,0.38)]" />
      </div>

      {/* Live 1-line retro terminal ticker anchoring the bottom of the panel */}
      <div className="relative z-10 border-t border-dotted border-base-300/80 bg-base-100/55 px-2.5 py-1.5 flex items-center gap-1.5 font-mono text-[9px] text-base-content/65 pointer-events-none">
        <span className="text-accent font-bold shrink-0" aria-hidden="true">&gt;</span>
        <span ref={logRef} className="truncate">
          agents roaming...
        </span>
      </div>
    </div>
  );
}
