import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

// The drawing cut into layers, back to front: [name, x, y, width, height] on its 1024px canvas.
// Put together they are identical to /projects_engine.png.
const BEHIND = [
  ['base', 0, 0, 1024, 1024], ['agent', 498, 0, 526, 444], ['fingers', 0, 0, 341, 812],
];
const FRONT = [
  ['data', 227, 653, 268, 304], ['connectors', 444, 669, 322, 277], ['services', 688, 549, 252, 237],
  ['apis', 616, 374, 264, 276], ['cable', 640, 397, 78, 81], ['core', 308, 418, 348, 303],
  ['tools', 466, 503, 215, 233], ['engine', 241, 253, 343, 305], ['arrow', 429, 288, 25, 64],
  ['plug', 291, 110, 243, 204], ['cartridge', 340, 449, 68, 97], ['thumb', 291, 478, 79, 99],
];

// Pins between ENGINE and AGENT, drawn longer while the two are apart: top edge, bottom edge.
const PINS = [[499, 331, 501, 346], [532, 351, 545, 357.5], [554, 365, 562, 370], [580, 392, 580, 412.5]];

// Where data travels: pipes and traces that are already in the drawing.
const FLOWS = [
  'M350 322 L398 350 Q404 356 404 366 V398',
  'M832 521 L850 509 Q865 502 865 516 V576',
  'M476 842 L512 861 L536 849',
  'M557 875 L512 897 L468 873',
  'M460 902 L512 932 L570 902',
  'M750 699 Q712 706 710 736 V766',
  'M622 706 V794',
  'M548 800 Q578 806 578 838',
  'M857 730 V794 Q857 800 850 804 L752 862 Q740 870 728 863 L716 856',
  'M764 780 L834 819 Q842 825 834 831 L728 893 Q716 899 706 893 L694 886',
  'M290 704 L180 769 Q170 776 180 783 L240 819',
];

const slide = (d) => ({ x: d * 0.866, y: d * -0.5 });

function Layer({ layer: [name, x, y, w, h] }) {
  return (
    <img
      data-piece={name}
      src={`/engine/${name}.webp`}
      alt=""
      width={w}
      height={h}
      draggable="false"
      className="absolute max-w-none"
      style={{ left: x, top: y, width: w, height: h }}
    />
  );
}

/** The "engine" drawing, animated: it assembles itself, then the agent block keeps docking. */
export default function EngineIllustration({ alt }) {
  const frame = useRef(null);
  const rig = useRef(null);
  const [near, setNear] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); seen.disconnect(); } }, { rootMargin: '600px' });
    seen.observe(frame.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return undefined;
    const root = rig.current;
    const fit = new ResizeObserver(() => { root.style.transform = `scale(${frame.current.clientWidth / 1024})`; });
    fit.observe(frame.current);

    let gone = false;
    let watch;
    const ctx = gsap.context(() => {}, root);
    const piece = (...names) => names.map((n) => root.querySelector(`[data-piece="${n}"]`));

    Promise.all([...root.querySelectorAll('img')].map((i) => i.decode())).then(() => {
      if (gone) return;
      ctx.add(() => {
        const [agent] = piece('agent');
        const [cable] = piece('cable');
        const pins = root.querySelectorAll('[data-pin]');
        const dock = { gap: 0 };
        const press = { d: 0 };

        // The agent slides along its pins; its cable stretches, fixed at the end plugged into APIS.
        const showDock = () => {
          const { x, y } = slide(dock.gap);
          gsap.set(agent, { x, y });
          cable.style.transformOrigin = '0 0';
          cable.style.transform = `matrix(${1 - x * 0.00836},${-y * 0.00836},${-x * 0.01449},${1 - y * 0.01449},${x * 1.423},${y * 1.423})`;
          pins.forEach((pin, i) => {
            const [x1, y1, x2, y2] = PINS[i];
            pin.style.opacity = dock.gap > 0.4 ? 1 : 0;
            pin.setAttribute('d', `M${x1} ${y1} L${x1 + x} ${y1 + y} M${x2} ${y2} L${x2 + x} ${y2 + y}`);
            pin.previousSibling.style.opacity = dock.gap > 0.4 ? 1 : 0;
            pin.previousSibling.setAttribute('d', `M${x1} ${y1} L${x1 + x} ${y1 + y} L${x2 + x} ${y2 + y} L${x2} ${y2}Z`);
          });
        };
        const showPress = () => gsap.set(piece('thumb', 'fingers', 'cartridge'), slide(press.d));

        const flow = gsap.fromTo('[data-flow]', { strokeDashoffset: 44 }, { strokeDashoffset: 0, duration: 1.5, ease: 'none', repeat: -1 });
        const drift = gsap.timeline()
          .to(piece('plug'), { y: -13, duration: 1.7, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0)
          .to(piece('arrow'), { y: 6, duration: 0.7, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0);
        drift.pause();

        const work = gsap.timeline({ repeat: -1, repeatDelay: 2.2, paused: true, defaults: { onUpdate: showDock } })
          .to(dock, { gap: 21, duration: 0.75, ease: 'power2.inOut' })
          .to(flow, { timeScale: 0.12, duration: 0.5, onUpdate: undefined }, 0)
          .to(dock, { gap: 17, duration: 0.45, ease: 'sine.inOut' })
          .to(dock, { gap: 21, duration: 0.45, ease: 'sine.inOut' })
          .to(dock, { gap: 0, duration: 0.26, ease: 'power3.in' })
          .to(press, { d: 7, duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1, repeatDelay: 0.12, onUpdate: showPress }, '+=0.15')
          .to(flow, { timeScale: 3, duration: 0.2, onUpdate: undefined }, '<')
          .to(flow, { timeScale: 1, duration: 1.4, onUpdate: undefined }, '+=0.5');

        const drop = (names, from, at) => intro.from(piece(...names), { ...from, duration: 0.62, ease: 'back.out(1.25)' }, at)
          .from(piece(...names), { opacity: 0, duration: 0.18 }, at);
        const intro = gsap.timeline({ paused: true, onComplete: () => { drift.play(); work.play(); } });
        intro.from(piece('base', 'joints'), { opacity: 0, duration: 0.45 }, 1.0);   // late: on its own it is only scraps between blocks
        drop(['data'], { x: -150, y: 87 }, 0.1);
        drop(['connectors'], { x: 60, y: 150 }, 0.22);
        drop(['services'], { x: 170, y: 98 }, 0.34);
        drop(['core'], { y: -190 }, 0.46);
        drop(['apis', 'cable'], { x: 190, y: -110 }, 0.58);
        drop(['tools'], { x: 30, y: 210 }, 0.7);
        drop(['engine', 'arrow'], { y: -260 }, 0.84);
        drop(['plug'], { y: -260 }, 1.0);
        intro.from(piece('fingers', 'thumb', 'cartridge'), { x: -330, y: 190, duration: 0.7, ease: 'power3.out' }, 1.05)
          .from(piece('fingers', 'thumb', 'cartridge', 'agent'), { opacity: 0, duration: 0.12 }, 1.05);
        intro.from(agent, { x: 400, y: -231, duration: 0.8, ease: 'power3.out' }, 1.15);
        intro.fromTo('[data-flows]', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.9);

        let started = false;
        const running = [flow, drift, work, intro];
        watch = new IntersectionObserver(([e]) => {
          if (!started) {
            if (e.intersectionRatio < 0.35) return;
            started = true;
            intro.play();
          } else if (e.isIntersecting) {
            (intro.progress() < 1 ? [flow, intro] : [flow, drift, work]).forEach((a) => a.resume());
          } else running.forEach((a) => a.pause());
        }, { threshold: [0, 0.35] });
        watch.observe(frame.current);
      });
      setLive(true);
    }).catch(() => {});   // a layer failed to load: the still drawing stays up

    return () => { gone = true; watch?.disconnect(); fit.disconnect(); ctx.revert(); setLive(false); };
  }, [near]);

  return (
    <div ref={frame} className="engine-frame relative aspect-square" role="img" aria-label={alt}>
      <img src="/projects_engine.png" alt="" className={`engine-monochrome engine-blend absolute inset-0 w-full h-full ${live ? 'opacity-0' : ''}`} />
      {near && (
        <div ref={rig} aria-hidden="true" className={`engine-blend absolute left-0 top-0 origin-top-left ${live ? '' : 'invisible'}`} style={{ width: 1024, height: 1024 }}>
          <div className="engine-monochrome absolute inset-0">
            {BEHIND.map((l) => <Layer key={l[0]} layer={l} />)}
            <svg data-piece="joints" className="absolute inset-0" width="1024" height="1024" fill="none" stroke="#000" strokeWidth="3.2">
              <path d="M345 264 V284 H354.5 V264" fill="#fff" stroke="none" />
              <path d="M345.2 264 V284 M354.6 264 V284" />
              {PINS.map((p) => (
                <g key={p.join()}>
                  <path fill="#fff" stroke="none" opacity="0" />
                  <path data-pin="" opacity="0" />
                </g>
              ))}
            </svg>
            {FRONT.map((l) => <Layer key={l[0]} layer={l} />)}
          </div>
          <svg data-flows="" className="engine-flows absolute inset-0" width="1024" height="1024" fill="none" stroke="#ff6a3d" strokeWidth="10" strokeLinecap="round">
            {FLOWS.map((d) => <path key={d} data-flow="" d={d} strokeDasharray="0.1 43.9" />)}
          </svg>
        </div>
      )}
    </div>
  );
}
