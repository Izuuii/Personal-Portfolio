import { BufferAttribute, BufferGeometry, Color, Plane, Points, Raycaster, ShaderMaterial, Vector2, Vector3 } from 'three';
import { createStage, damp } from './stage';

// A slow sea of dots behind the contact card. It lifts under the pointer, and `ripple()` sends a ring across it.
export default function mountContact(host, { accent }) {
  const { scene, camera, view, pointer, still, dpr, loop, dispose } = createStage(host, { fov: 30 });
  camera.position.set(0, 0, 12);

  const cols = 150, rows = 44;
  const grid = new Float32Array(cols * rows * 3);
  for (let i = 0; i < cols * rows; i++) grid.set([((i % cols) / (cols - 1) - 0.5) * 30, 0, (Math.floor(i / cols) / (rows - 1)) * 15 - 11], i * 3);
  const uniforms = {
    uTime: { value: 0 }, uDpr: { value: dpr }, uWide: { value: 1 }, uAccent: { value: new Color(accent) },
    uPointer: { value: new Vector2(5, 0) }, uLift: { value: 0 }, uSource: { value: new Vector2(5, 0) }, uRing: { value: 9 },
  };
  const sea = new Points(new BufferGeometry().setAttribute('position', new BufferAttribute(grid, 3)), new ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      uniform float uTime, uDpr, uRing, uWide, uLift; uniform vec2 uSource, uPointer; varying float vA, vHot;
      void main() {
        vec3 p = position;
        float w = sin(p.x * .55 + uTime * .8) * .26 + sin(p.z * .9 - uTime * .6 + p.x * .25) * .24;
        float ring = exp(-pow(distance(p.xz, uSource) - uRing * 7., 2.) * 1.6) * exp(-uRing * 1.4);
        vec2 toPointer = p.xz - uPointer;
        float lift = exp(-dot(toPointer, toPointer) * .32) * uLift;
        w += ring * 1.4 + lift * .8;
        p.y += w;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uDpr * (27. / -mv.z) * (.75 + w * 1.3 + ring);
        float side = mix(1., smoothstep(-.8, .3, gl_Position.x / gl_Position.w), uWide);
        vA = (.16 + .84 * side) * smoothstep(-11., -4., p.z) * (.45 + w * .8 + ring);
        vHot = clamp(smoothstep(.3, .52, w) * .9 + ring * 1.5 + lift, 0., 1.);
      }`,
    fragmentShader: `uniform vec3 uAccent; varying float vA, vHot; void main() {
      gl_FragColor = vec4(mix(vec3(1.), uAccent, vHot), vA * smoothstep(.5, .36, length(gl_PointCoord - .5)));
      #include <colorspace_fragment>
    }`,
  }));
  sea.frustumCulled = false;
  scene.add(sea);

  const ray = new Raycaster();
  const hit = new Vector3();
  const water = new Plane(new Vector3(0, 1, 0), 0);
  const ndc = new Vector2();

  loop((t, dt) => {
    const halfH = 12 * Math.tan((15 * Math.PI) / 180);
    sea.position.y = -halfH * 0.7;
    water.constant = halfH * 0.7;
    uniforms.uWide.value = view.w > 640 ? 1 : 0;
    uniforms.uTime.value = still ? 2 : t;
    uniforms.uRing.value += dt * 0.75;

    ray.setFromCamera(ndc.set(pointer.x, Math.min(pointer.y, -0.25)), camera);
    const over = pointer.inside && !still && ray.ray.intersectPlane(water, hit);
    if (over) uniforms.uPointer.value.lerp(ndc.set(hit.x, Math.max(-6, hit.z)), 1 - Math.exp(-5 * dt));
    uniforms.uLift.value = damp(uniforms.uLift.value, over ? 1 : 0, 3, dt);
  });

  return {
    ripple() {
      if (still) return;
      uniforms.uSource.value.copy(uniforms.uPointer.value);
      uniforms.uRing.value = 0;
    },
    dispose,
  };
}
