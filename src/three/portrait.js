import { CircleGeometry, Color, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, Plane, Raycaster, ShaderMaterial, Vector2, Vector3 } from 'three';
import { createStage, damp } from './stage';

const SIZE = 10;                 // world width of the picture
const CROP = [176, 34, 690];     // x, y and width of the square cut from the 1024px photo

const LIGHT_INK = new Color('#09090b');
const DARK_INK = new Color('#f4f4f5');
const LIGHT_ACCENT = new Color('#cf3a10');
const DARK_ACCENT = new Color('#ff6a3d');

// How dark each cell of the photo is, as a dot diameter from 0 to 1.
async function readDots(src, n) {
  const img = new Image();
  img.src = src;
  await img.decode();
  let from = img;
  let rect = [CROP[0], CROP[1], CROP[2], CROP[2]];
  for (const s of [n * 4, n * 2, n]) {
    const c = document.createElement('canvas');
    c.width = c.height = s;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingQuality = 'high';
    g.drawImage(from, ...rect, 0, 0, s, s);
    from = c;
    rect = [0, 0, s, s];
  }
  const px = from.getContext('2d').getImageData(0, 0, n, n).data;
  return Float32Array.from({ length: n * n }, (_, i) => {
    const dark = 1 - (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
    return dark < 0.06 ? 0 : Math.sqrt(dark);
  });
}

// The portrait as a sheet of ink dots: they fly in, ripple, bulge toward the pointer,
// and adapt cleanly between dark ink (light mode) and bright off-white ink (dark mode).
export default async function mountPortrait(host, { src }) {
  const n = 92;
  const sizes = await readDots(src, n);
  const { scene, camera, pointer, still, loop, refresh, dispose } = createStage(host, { fov: 30 });

  const keep = [];
  for (let i = 0; i < sizes.length; i++) if (sizes[i]) keep.push(i);
  const pos = new Float32Array(keep.length * 2);
  const size = new Float32Array(keep.length);
  const rand = new Float32Array(keep.length);
  keep.forEach((cell, k) => {
    pos[k * 2] = (((cell % n) + 0.5) / n - 0.5) * SIZE;
    pos[k * 2 + 1] = (0.5 - (Math.floor(cell / n) + 0.5) / n) * SIZE;
    size[k] = sizes[cell];
    rand[k] = Math.random();
  });
  const circle = new CircleGeometry(0.5, 12);
  const geo = new InstancedBufferGeometry();
  geo.index = circle.index;
  geo.setAttribute('position', circle.attributes.position);
  geo.setAttribute('aPos', new InstancedBufferAttribute(pos, 2));
  geo.setAttribute('aSize', new InstancedBufferAttribute(size, 1));
  geo.setAttribute('aRand', new InstancedBufferAttribute(rand, 1));
  geo.instanceCount = keep.length;

  const isDarkTheme = () => document.documentElement.dataset.theme === 'dark';
  let darkMix = isDarkTheme() ? 1 : 0;

  const shared = { uIn: { value: 0 }, uTime: { value: 0 }, uPush: { value: 0 }, uPointer: { value: new Vector2(99, 99) } };
  const layer = (color, back, scale) => {
    const mesh = new Mesh(geo, new ShaderMaterial({
      uniforms: { ...shared, uColor: { value: color.clone() }, uBack: { value: back }, uScale: { value: (SIZE / n) * scale } },
      vertexShader: `
        attribute vec2 aPos; attribute float aSize; attribute float aRand;
        uniform float uIn, uTime, uPush, uBack, uScale; uniform vec2 uPointer;
        void main() {
          float arrive = smoothstep(aRand * .45, .55 + aRand * .45, uIn);
          vec2 away = aPos - uPointer;
          float push = exp(-dot(away, away) * .8) * uPush;
          vec3 p = vec3(aPos, aSize * 1.1 + push * 1.3 + sin(uTime * .9 + aPos.x * .9 + aPos.y * .6) * .12);
          p.xy += normalize(away + .001) * push * .28;
          p.xy *= 1. + (1. - arrive) * (aRand * .9);
          p.z += (1. - arrive) * (aRand * 14. - 4.);
          p += vec3(uBack * .16, -uBack * .1, -uBack);
          float s = aSize * uScale * (1. - push * .12) * smoothstep(0., .3, uIn);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p + vec3(position.xy * s, 0.), 1.);
        }`,
      fragmentShader: `uniform vec3 uColor; void main() { gl_FragColor = vec4(uColor, 1.);
        #include <colorspace_fragment>
      }`,
    }));
    mesh.frustumCulled = false;
    return mesh;
  };

  const back = layer(darkMix ? DARK_ACCENT : LIGHT_ACCENT, 1.3, 1.25);
  back.material.depthWrite = false;
  const front = layer(darkMix ? DARK_INK : LIGHT_INK, 0, 1.34);
  front.renderOrder = 1;
  const sheet = new Group();
  sheet.add(back, front);
  scene.add(sheet);
  camera.position.z = 17.6;

  const applyColors = (m) => {
    front.material.uniforms.uColor.value.copy(LIGHT_INK).lerp(DARK_INK, m);
    back.material.uniforms.uColor.value.copy(LIGHT_ACCENT).lerp(DARK_ACCENT, m);
  };

  const themeObserver = new MutationObserver(() => {
    if (still) {
      darkMix = isDarkTheme() ? 1 : 0;
      applyColors(darkMix);
      refresh();
    }
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  let goal = 1;
  let look = { x: 0, y: 0 };
  const ray = new Raycaster();
  const hit = new Vector3();
  const plane = new Plane();
  const normal = new Vector3();
  const ndc = new Vector2();

  loop((t, dt) => {
    const targetDark = isDarkTheme() ? 1 : 0;
    darkMix = still ? targetDark : damp(darkMix, targetDark, 8, dt);
    applyColors(darkMix);

    shared.uTime.value = still ? 0 : t;
    const speed = goal ? 0.8 : 2.2;
    shared.uIn.value = goal ? Math.min(1, shared.uIn.value + dt * speed) : Math.max(0, shared.uIn.value - dt * speed);
    if (!goal && shared.uIn.value <= 0.25) goal = 1;

    // The head follows the pointer anywhere on the page; the dots only bulge under it.
    const clampTo = (v) => Math.max(-1, Math.min(1, v * 0.35));
    look = { x: damp(look.x, still ? 0 : clampTo(pointer.x), 4, dt), y: damp(look.y, still ? 0 : clampTo(pointer.y), 4, dt) };
    sheet.rotation.y = look.x * 0.42 + (still ? 0 : Math.sin(t * 0.5) * 0.06);
    sheet.rotation.x = -look.y * 0.26;

    ndc.set(pointer.x, pointer.y);
    ray.setFromCamera(ndc, camera);
    normal.set(0, 0, 1).applyQuaternion(sheet.quaternion);
    plane.setFromNormalAndCoplanarPoint(normal, sheet.position);
    if (pointer.inside && ray.ray.intersectPlane(plane, hit)) {
      sheet.worldToLocal(hit);
      ndc.set(hit.x, hit.y);
      shared.uPointer.value.lerp(ndc, shared.uPointer.value.x > 50 ? 1 : 1 - Math.exp(-10 * dt));
    }
    shared.uPush.value = damp(shared.uPush.value, pointer.inside && !still ? 1 : 0, 5, dt);
  });

  return {
    dispose: () => {
      themeObserver.disconnect();
      dispose();
    },
    scatter: () => { if (!still) goal = 0; },
  };
}
