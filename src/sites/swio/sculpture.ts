import {
  CatmullRomCurve3,
  Mesh,
  Group,
  Scene,
  OrthographicCamera,
  ShaderMaterial,
  Vector3,
  TubeGeometry,
  SphereGeometry,
  WebGLRenderer,
} from "three";

// Centreline in logo pixel coordinates, with depth for each crossing.
const path = [
  [53, 7, -10],
  [41, 6.8, -12],
  [27, 8.8, -10],
  [17, 12, -6],
  [14.6, 16, 0],
  [19, 19.6, 7],
  [32, 20.4, 12],
  [49, 20.6, 13],
  [64, 21.4, 8],
  [69.5, 25.4, 0],
  [65, 29.6, -8],
  [53, 32.6, -12],
  [38, 33.2, -9],
  [26, 32, -5],
  [23.7, 29.5, 0],
  [29, 27, 6],
  [41, 26.8, 9],
  [53, 29, 8],
  [60, 33, 2],
  [59, 37, -4],
  [53, 40.8, -8],
  [42, 42, -6],
  [33, 41, -2],
  [32.4, 39.5, 2],
  [37, 38, 5],
  [45, 38.4, 7],
  [52.7, 41, 4],
  [54, 44, 0],
  [51.8, 46.5, -4],
  [45, 48.7, -3],
  [40.8, 47.3, 0],
  [43, 46.2, 3],
  [47.7, 47.3, 3],
  [48.4, 50, 1],
  [44.2, 54, 0],
];
function radius(t: number) {
  return 3.22 - 2.33 * Math.pow(t, 1.65) - 0.75 * Math.pow(t, 22);
}
export function mount(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new Scene(),
    model = new Group(),
    camera = new OrthographicCamera(-36, 36, 32, -32, 0.1, 180);
  camera.position.z = 95;
  const curve = new CatmullRomCurve3(
    path.map(([x, y, z]) => new Vector3(x - 42, 28 - y, z)),
  );
  const segments = 420,
    sides = 32;
  const tube = new TubeGeometry(curve, segments, 1, sides, false);
  const pos = tube.attributes.position;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments,
      center = curve.getPointAt(t),
      r = radius(t);
    for (let j = 0; j <= sides; j++) {
      const k = i * (sides + 1) + j;
      const v = new Vector3()
        .fromBufferAttribute(pos, k)
        .sub(center)
        .multiplyScalar(r)
        .add(center);
      pos.setXYZ(k, v.x, v.y, v.z);
    }
  }
  // Two broad studio softboxes and a thin rim reflection, all in view space.
  const material = new ShaderMaterial({
    vertexShader: `varying vec3 n;varying float depth;
void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);depth=p.z+95.;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec3 n;varying float depth;
void main(){
vec3 N=normalize(n);vec3 R=reflect(vec3(0.,0.,-1.),N);
float light=dot(N,normalize(vec3(-.35,.75,.62)))*.5+.5;
float ao=smoothstep(-14.,12.,depth);
vec3 c=mix(vec3(.065,.0006,.002),vec3(1.,.009,.019),pow(light,1.6))*(.42+.76*ao);
float band=exp(-pow(abs(R.y-.59)*8.,2.))*smoothstep(.05,.6,R.z);
float edge=pow(1.-abs(N.z),3.);
float shine=pow(max(0.,dot(R,normalize(vec3(-.8,.6,.4)))),24.);
c+=vec3(1.,.76,.67)*(.29*band+.83*shine+.24*edge);
c+=vec3(.95,.055,.032)*pow(max(0.,dot(R,normalize(vec3(.52,-.85,-.3)))),8.)*.6;
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,
  });
  model.add(new Mesh(tube, material));
  const sphere = new SphereGeometry(1, 48, 32);
  for (const [v, r] of [
    [curve.getPoint(0), radius(0)],
    [new Vector3(21, 19.5, -9), 3.69],
  ] as const) {
    const ball = new Mesh(sphere, material);
    ball.position.copy(v);
    ball.scale.setScalar(r);
    model.add(ball);
  }
  scene.add(model);
  // Keep the mark front-facing at rest. Render only when the view changes.
  let targetX = 0,
    targetY = 0,
    frame = 0,
    last = 0,
    visible = false;
  function requestDraw() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    frame = 0;
    const blend = 1 - Math.exp(-Math.min(now - last, 40) / 130);
    last = now;
    const dx = targetX - model.rotation.x,
      dy = targetY - model.rotation.y;
    if (Math.abs(dx) + Math.abs(dy) > 0.00015) {
      model.rotation.x += dx * blend;
      model.rotation.y += dy * blend;
      requestDraw();
    } else model.rotation.set(targetX, targetY, 0);
    renderer.render(scene, camera);
    canvas.style.opacity = "1";
  }
  function pointer(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const box = canvas.getBoundingClientRect();
    targetX = ((e.clientY - box.top) / box.height - 0.5) * 0.092;
    targetY = ((e.clientX - box.left) / box.width - 0.5) * 0.144;
    requestDraw();
  }
  function reset() {
    targetX = targetY = 0;
    requestDraw();
  }
  const resize = new ResizeObserver(() => {
    const w = Math.min(
      1280,
      Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
    );
    renderer.setSize(w, Math.round((w * 64) / 72), false);
    requestDraw();
  });
  resize.observe(canvas);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) requestDraw();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });
  view.observe(canvas);
  canvas.addEventListener("pointermove", pointer);
  canvas.addEventListener("pointerleave", reset);
  canvas.addEventListener("pointercancel", reset);
  return () => {
    visible = false;
    cancelAnimationFrame(frame);
    view.disconnect();
    resize.disconnect();
    canvas.removeEventListener("pointermove", pointer);
    canvas.removeEventListener("pointerleave", reset);
    canvas.removeEventListener("pointercancel", reset);
    tube.dispose();
    sphere.dispose();
    material.dispose();
    renderer.dispose();
  };
}
