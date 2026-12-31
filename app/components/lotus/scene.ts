import { ART, DISH, LAYERS, PETALS, PLANTS, overHead, overStem, type LayerName, type Plant } from "./plants";
import { createWater } from "./water";

const SHEET = "/images/home/lotus-layers.webp";
const TICK = 1 / 120;

const LAYER_VERTEX = `#version 300 es
in vec2 corner;              // 0..1 across the layer
uniform vec4 box;            // art x, y, width, height
uniform vec2 sheetAt, sheetSize, art;
uniform vec2 base, neck;
uniform vec3 join;           // axis (0 = x, 1 = y), stem end, head start
uniform float sway, tilt;
uniform vec3 petal;          // turn, growth, unused
out vec2 uv;

vec2 turn(vec2 p, vec2 about, float a) {
  float c = cos(a), s = sin(a);
  return about + mat2(c, s, -s, c) * (p - about);
}

void main() {
  vec2 p = box.xy + corner * box.zw;
  uv = (sheetAt + corner * box.zw) / sheetSize;
  p = turn(neck + (p - neck) * (1. + petal.y), neck, petal.x);

  // The stem bends like a reed: rooted at the base, freest at the neck.
  // The head rides on the end of it and tips a little further.
  float along = mix(p.x, p.y, join.x);
  float head = smoothstep(join.y, join.z, along);
  float up = clamp((base.y - p.y) / (base.y - neck.y), 0., 1.);
  p = mix(p, turn(p, neck, tilt), head);
  p.x += sway * mix(pow(up, 1.6), 1., head);

  gl_Position = vec4(p / art * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}`;

const LAYER_FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D sheet;
uniform float opacity;
out vec4 color;
void main() { color = texture(sheet, uv) * opacity; }`;

const DISH_FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D sheet;
uniform sampler2D surface;   // slope xy, drag xy
uniform vec2 sheetAt, sheetSize;
uniform vec4 box, dish;      // dish: centre, radii
uniform float radius;        // dish radius as a fraction of the grid
out vec4 color;

void main() {
  vec2 p = uv * sheetSize - sheetAt + box.xy;
  vec2 q = (p - dish.xy) / dish.zw;
  float wet = 1. - smoothstep(.9, .985, length(q));
  vec4 s = texture(surface, .5 + q * radius) * wet;

  // The pebbles sit proud of the water, so it moves them less.
  float pebbles = 1. - smoothstep(.85, 1.05, length((p - vec2(563., 1052.)) / vec2(250., 56.)));
  float give = mix(1., .3, pebbles);

  // Foreshortened: the dish is seen from low down.
  vec2 bend = (s.xy * -80. - s.zw * 7.) * vec2(1., .5) * give;
  color = texture(sheet, uv + bend / sheetSize);

  // Light comes over the right shoulder, as in the window behind.
  float facing = dot(s.xy, normalize(vec2(-.6, .8)));
  float glint = smoothstep(.03, .2, facing);
  color.rgb *= 1. + clamp(facing, -.22, .22) * 1.5 * give;
  color.rgb += vec3(1., .985, .95) * glint * .24 * give * color.a;
  color.rgb = min(color.rgb, color.a);
}`;

type Spring = { at: number; speed: number };

/** Swings `spring` toward `target`; damping 1 settles without overshoot. */
function swing(spring: Spring, target: number, pace: number, damping: number) {
  const w = pace * Math.PI * 2;
  spring.speed += ((target - spring.at) * w * w - 2 * damping * w * spring.speed) * TICK;
  spring.at += spring.speed * TICK;
}

/** Eases a value toward ±limit so hard flicks don't look clipped. */
const soften = (value: number, limit: number) => limit * Math.tanh(value / limit);

function compile(gl: WebGL2RenderingContext, fragment: string) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, LAYER_VERTEX],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "corner");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  const known = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!known.has(name)) known.set(name, gl.getUniformLocation(program, name));
    return known.get(name)!;
  };
  return { program, at };
}

/** Draws the arrangement on `canvas` and lets the pointer play with it.
 *  Calls `onLive(true)` once the canvas can stand in for the image, and
 *  resolves to a cleanup function. */
export async function startLotusScene(
  root: HTMLElement,
  canvas: HTMLCanvasElement,
  onLive: (live: boolean) => void,
): Promise<() => void> {
  const nothing = () => {};
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl || gl.isContextLost()) return nothing;

  const sheetImage = new Image();
  sheetImage.src = SHEET;
  try {
    await sheetImage.decode();
  } catch {
    return nothing;
  }

  const plain = compile(gl, LAYER_FRAGMENT);
  const watery = compile(gl, DISH_FRAGMENT);
  if (!plain || !watery) return nothing;

  const texture = (filter: number) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  const sheet = texture(gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheetImage);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

  const water = createWater();
  const surface = texture(gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, water.size, water.size, 0, gl.RGBA, gl.FLOAT, water.read());

  // Every layer is the same fine grid, so stems can curve.
  const COLS = 12;
  const ROWS = 48;
  const grid: number[] = [];
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++)
      for (const [cx, cy] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]])
        grid.push((x + cx) / COLS, (y + cy) / ROWS);
  const vao = gl.createVertexArray();
  const vertices = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(grid), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const plants = PLANTS.map((plant) => ({
    plant,
    sway: { at: 0, speed: 0 },
    tilt: { at: 0, speed: 0 },
  }));
  const bloom: Spring = { at: 0, speed: 0 };
  let blooming = false;

  /* ── Drawing ───────────────────────────────────────────────────────── */

  function drawLayer(
    { program, at }: NonNullable<ReturnType<typeof compile>>,
    name: LayerName,
    plant?: Plant,
    { sway = 0, tilt = 0, turn = 0, grow = 0, opacity = 1 } = {},
  ) {
    const [x, y, w, h, sx, sy] = LAYERS[name];
    gl!.useProgram(program);
    gl!.uniform4f(at("box"), x, y, w, h);
    gl!.uniform2f(at("sheetAt"), sx, sy);
    gl!.uniform2f(at("sheetSize"), sheetImage.width, sheetImage.height);
    gl!.uniform2f(at("art"), ART.width, ART.height);
    gl!.uniform2f(at("base"), ...(plant?.base ?? ([0, 1] as const)));
    gl!.uniform2f(at("neck"), ...(plant?.neck ?? ([0, 0] as const)));
    const [axis, stemEnd, headStart] = plant?.join ?? (["y", 1, 0] as const);
    gl!.uniform3f(at("join"), axis === "y" ? 1 : 0, stemEnd, headStart);
    gl!.uniform1f(at("sway"), sway);
    gl!.uniform1f(at("tilt"), tilt);
    gl!.uniform3f(at("petal"), turn, grow, 0);
    gl!.uniform1f(at("opacity"), opacity);
    gl!.drawArrays(gl!.TRIANGLES, 0, COLS * ROWS * 6);
  }

  function draw() {
    if (!canvas.width || gl!.isContextLost()) return;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);

    gl!.activeTexture(gl!.TEXTURE1);
    gl!.bindTexture(gl!.TEXTURE_2D, surface);
    gl!.texSubImage2D(gl!.TEXTURE_2D, 0, 0, 0, water.size, water.size, gl!.RGBA, gl!.FLOAT, water.read());
    gl!.activeTexture(gl!.TEXTURE0);
    gl!.bindTexture(gl!.TEXTURE_2D, sheet);

    gl!.useProgram(watery!.program);
    gl!.uniform1i(watery!.at("surface"), 1);
    gl!.uniform4f(watery!.at("dish"), DISH.x, DISH.y, DISH.rx, DISH.ry);
    gl!.uniform1f(watery!.at("radius"), water.radius / water.size);
    drawLayer(watery!, "dish");

    for (const { plant, sway, tilt } of plants) {
      const pose = {
        sway: soften(sway.at, plant.reach),
        tilt: soften(tilt.at, 0.07) + (soften(sway.at, plant.reach) / plant.reach) * 0.035,
      };
      drawLayer(plain!, plant.layer, plant, pose);
      if (plant.layer !== "bud") continue;
      const open = Math.max(0, bloom.at);
      for (const petal of PETALS)
        drawLayer(plain!, petal.layer, plant, {
          ...pose,
          turn: petal.open * open,
          grow: petal.grow * open - (petal.layer === "petalsWithin" ? 0.06 : 0),
          opacity: petal.layer === "petalsWithin" ? Math.min(1, open * 5) : 1,
        });
    }
  }

  /* ── Time ──────────────────────────────────────────────────────────── */

  let frame = 0;
  let last = 0;
  let owed = 0;

  function tick() {
    let energy = water.step() * 40;
    for (const { plant, sway, tilt } of plants) {
      swing(sway, 0, plant.pace, 0.17);
      swing(tilt, 0, plant.pace * 1.5, 0.16);
      energy = Math.max(energy, Math.abs(sway.at), Math.abs(sway.speed) / 5, Math.abs(tilt.at) * 100, Math.abs(tilt.speed) * 20);
    }
    swing(bloom, blooming ? 1 : 0, blooming ? 0.38 : 0.28, 1);
    return Math.max(energy, Math.abs(bloom.at - (blooming ? 1 : 0)) * 20, Math.abs(bloom.speed) * 20);
  }

  function loop(now: number) {
    owed = Math.min(owed + (now - last) / 1000, 0.05);
    last = now;
    let energy = 1;
    for (; owed >= TICK; owed -= TICK) energy = tick();
    // Nothing visibly moving: settle exactly and stop until touched again.
    if (energy < 0.05) {
      water.still();
      for (const { sway, tilt } of plants) sway.at = sway.speed = tilt.at = tilt.speed = 0;
      bloom.at = blooming ? 1 : 0;
      bloom.speed = 0;
      frame = 0;
    } else {
      frame = requestAnimationFrame(loop);
    }
    draw();
  }

  function wake() {
    if (frame) return;
    last = performance.now();
    owed = TICK;
    frame = requestAnimationFrame(loop);
  }

  /* ── Pointer ───────────────────────────────────────────────────────── */

  let from: { x: number; y: number } | null = null;
  let budTimer = 0;
  const bud = PLANTS[0];
  const flower = PLANTS[PLANTS.length - 1];

  function toArt(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * ART.width,
      y: ((event.clientY - box.top) / box.height) * ART.height,
    };
  }
  const toDish = ({ x, y }: { x: number; y: number }) =>
    [(x - DISH.x) / DISH.rx, (y - DISH.y) / DISH.ry] as const;
  const inWater = (p: { x: number; y: number }) =>
    Math.hypot(...toDish(p)) < 0.97 && !overHead(flower, p.x, p.y);

  function setBlooming(next: boolean) {
    if (next === blooming) return;
    blooming = next;
    wake();
  }

  function onMove(event: PointerEvent) {
    const to = toArt(event);
    const a = from;
    from = to;
    if (event.pointerType === "mouse")
      setBlooming(overHead(bud, to.x - soften(plants[0].sway.at, bud.reach), to.y, blooming ? 1.35 : 1.1));
    if (!a) return;

    const dx = to.x - a.x;
    const dy = to.y - a.y;
    const moved = Math.hypot(dx, dy);
    if (!moved) return;
    let touched = false;

    if (inWater(a) && inWater(to)) {
      water.stroke(...toDish(a), ...toDish(to));
      touched = true;
    }

    // Check along the way too, so a quick pass still brushes what it crosses.
    const samples = Math.min(Math.ceil(moved / 12), 24);
    for (let i = 1; i <= samples; i++) {
      const x = a.x + (dx * i) / samples;
      const y = a.y + (dy * i) / samples;
      for (const { plant, sway, tilt } of plants) {
        const head = overHead(plant, x, y);
        if (!head && !overStem(plant, x, y)) continue;
        touched = true;
        const brush = (head ? 1 : 0.6) / samples;
        sway.speed += soften(dx, 60) * brush * 0.5 * (plant.reach / 12);
        // Pressing on one side of a head tips it that way.
        const side = Math.max(-1, Math.min(1, (x - plant.neck[0]) / plant.head[2]));
        if (head) tilt.speed += (soften(dy, 60) * side + soften(dx, 60) * 0.3) * brush * 0.006;
      }
    }
    if (touched) wake();
  }

  function onDown(event: PointerEvent) {
    const p = toArt(event);
    from = p;
    if (inWater(p)) {
      water.drop(...toDish(p));
      wake();
    }
    // There's no hover on touch, so a tap opens the bud for a moment.
    if (event.pointerType !== "mouse" && overHead(bud, p.x, p.y, 1.5)) {
      setBlooming(true);
      window.clearTimeout(budTimer);
      budTimer = window.setTimeout(() => setBlooming(false), 2600);
    }
  }

  function onLeave(event: PointerEvent) {
    from = null;
    if (event.pointerType === "mouse") setBlooming(false);
  }

  /* ── Set up and tear down ──────────────────────────────────────────── */

  const resize = () => {
    // At least 2×, close to the artwork's own size, to keep it crisp.
    const scale = Math.min(Math.max(window.devicePixelRatio, 2), 3);
    const width = Math.min(Math.round(canvas.clientWidth * scale), ART.width);
    const height = Math.round((width * canvas.clientHeight) / canvas.clientWidth);
    if (!width || (canvas.width === width && canvas.height === height)) return;
    canvas.width = width;
    canvas.height = height;
    draw();
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  resize();

  const onLost = () => onLive(false);
  canvas.addEventListener("webglcontextlost", onLost);
  root.addEventListener("pointermove", onMove);
  root.addEventListener("pointerdown", onDown);
  root.addEventListener("pointerleave", onLeave);
  root.addEventListener("pointercancel", onLeave);
  onLive(true);

  return () => {
    cancelAnimationFrame(frame);
    window.clearTimeout(budTimer);
    sizes.disconnect();
    canvas.removeEventListener("webglcontextlost", onLost);
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerdown", onDown);
    root.removeEventListener("pointerleave", onLeave);
    root.removeEventListener("pointercancel", onLeave);
    gl.deleteTexture(sheet);
    gl.deleteTexture(surface);
    gl.deleteBuffer(vertices);
    gl.deleteVertexArray(vao);
    gl.deleteProgram(plain.program);
    gl.deleteProgram(watery.program);
  };
}
