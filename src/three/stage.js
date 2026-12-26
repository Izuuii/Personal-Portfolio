import { PerspectiveCamera, Scene, WebGLRenderer } from 'three';

export const damp = (from, to, speed, dt) => from + (to - from) * (1 - Math.exp(-speed * dt));
export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A transparent WebGL canvas that fills `host`, only draws while visible, and cleans up after itself.
// With reduced motion it draws a single settled frame instead of looping.
export function createStage(host, { fov = 32 } = {}) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  const canvas = renderer.domElement;
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  host.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  const scene = new Scene();
  const camera = new PerspectiveCamera(fov, 1, 0.1, 100);
  const still = prefersStill();
  const view = { w: 1, h: 1 };
  const pointer = { x: 0, y: 0, inside: false };

  let frame = null;
  let raf = 0;
  let visible = false;
  let last = 0;
  let time = 0;

  const draw = (dt) => {
    time += dt;
    frame?.(time, dt);
    renderer.render(scene, camera);
  };
  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    draw(dt);
  };
  const settle = () => { for (let i = 0; i < 40; i++) frame?.((time += 0.2), 0.2); renderer.render(scene, camera); };
  const update = () => {
    cancelAnimationFrame(raf);
    if (still) { if (frame) settle(); return; }
    if (visible && !document.hidden && frame) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };

  const resize = new ResizeObserver(() => {
    view.w = host.clientWidth || 1;
    view.h = host.clientHeight || 1;
    renderer.setSize(view.w, view.h, false);
    camera.aspect = view.w / view.h;
    camera.updateProjectionMatrix();
    if (still) { if (frame) settle(); } else if (visible && frame) draw(0);
  });
  resize.observe(host);

  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
  seen.observe(host);

  const onMove = (e) => {
    const r = host.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    pointer.inside = Math.abs(pointer.x) <= 1 && Math.abs(pointer.y) <= 1;
  };
  const onLeave = () => { pointer.inside = false; };
  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  document.addEventListener('visibilitychange', update);

  return {
    renderer, scene, camera, view, pointer, still, dpr,
    loop(fn) { frame = fn; update(); },
    refresh: () => { if (still && frame) settle(); },
    dispose() {
      cancelAnimationFrame(raf);
      frame = null;
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', update);
      scene.traverse((o) => {
        o.geometry?.dispose();
        for (const m of [o.material].flat()) { m?.map?.dispose(); m?.dispose?.(); }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
