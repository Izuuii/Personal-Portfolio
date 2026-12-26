import { useEffect, useRef } from 'react';

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

// Folds of light: a plane is bent by a few sine waves, and its creases are lit.
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time, dark, phone;

float hash(vec2 v) { return fract(sin(dot(v, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / size;
  float aspect = size.x / size.y;
  vec2 q = (uv - 0.5) * vec2(aspect, 1.0);

  // Along and across the diagonal that joins the two corners
  vec2 s = vec2(dot(q, vec2(0.80, 0.60)), dot(q, vec2(-0.60, 0.80)));
  float t = time * 0.16;
  for (float i = 1.0; i < 4.0; i++) {
    s.y += 0.20 / i * sin(s.x * 1.9 * i + t * (0.9 + 0.3 * i) + i * 1.7);
    s.x += 0.16 / i * sin(s.y * 2.3 * i - t * (0.7 + 0.2 * i) + i * 0.6);
  }
  float wave = sin(s.y * 12.0 + s.x * 1.8 - t * 1.2);
  float fold = 0.5 + 0.5 * wave;
  float crease = pow(fold, 7.0);

  // Strongest in the upper right and lower left, faint where the text is
  float a = 1.0 - smoothstep(0.0, mix(0.95, 0.62, phone), length((uv - vec2(1.0, 1.0)) * vec2(min(aspect, 1.3), 1.0)));
  float b = 1.0 - smoothstep(0.0, mix(0.85, 0.40, phone), length((uv - vec2(0.0, 0.0)) * vec2(min(aspect, 1.3), 1.0)));
  float place = max(a, b);

  vec3 low = mix(vec3(1.00, 0.70, 0.50), vec3(0.50, 0.13, 0.17), dark);
  vec3 high = mix(vec3(1.00, 0.42, 0.24), vec3(1.00, 0.40, 0.20), dark);
  vec3 color = mix(low, high, crease);
  float alpha = place * (0.06 + 0.20 * fold * fold + 0.20 * crease) * mix(0.85, 1.0, dark);
  alpha += (hash(gl_FragCoord.xy) - 0.5) / 160.0 * step(0.01, alpha);   // hides colour banding
  alpha = clamp(alpha, 0.0, 1.0);
  gl_FragColor = vec4(color * alpha, alpha);
}`;

function createScene(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = Object.fromEntries(['size', 'time', 'dark', 'phone'].map((name) => [name, gl.getUniformLocation(program, name)]));
  return { gl, at };
}

/** Slow folds of orange light behind every page. Without WebGL the plain glow in index.css remains. */
export default function Backdrop() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const scene = createScene(canvas);
    if (!scene) return undefined;
    const { gl, at } = scene;
    const root = document.documentElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isDark = () => (root.dataset.theme === 'dark' ? 1 : 0);
    let dark = isDark();
    let frame = 0;
    let last = 0;
    let time = 14;

    const draw = () => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.size, canvas.width, canvas.height);
      gl.uniform1f(at.time, time);
      gl.uniform1f(at.dark, dark);
      gl.uniform1f(at.phone, window.innerWidth < 1024 ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 30) return;   // about 30 frames a second is plenty for something this slow
      const step = Math.min(now - last, 100) / 1000;
      last = now;
      time += step;
      dark += (isDark() - dark) * Math.min(1, step * 6);
      draw();
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (still.matches) { dark = isDark(); draw(); } else if (!document.hidden) frame = requestAnimationFrame(tick);
    };

    // The image is soft, so half resolution looks the same and costs a quarter.
    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth / 2));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight / 2));
      draw();
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const theme = new MutationObserver(() => { if (still.matches) start(); });
    theme.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    document.addEventListener('visibilitychange', start);
    still.addEventListener('change', start);
    start();

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      theme.disconnect();
      document.removeEventListener('visibilitychange', start);
      still.removeEventListener('change', start);
    };
  }, []);

  return (
    <div className="page-backdrop" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
