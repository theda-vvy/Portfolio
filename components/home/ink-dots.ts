/**
 * A small WebGL point renderer for the homepage name. Every dot knows two places: one in the name
 * and one in a project's drawing. The page only moves a few numbers; the GPU works out each dot.
 */

const VERTEX = `
attribute vec4 seed;   // x order, y drift, z spin, w tint
attribute vec3 home;   // place in the name: x, y, radius
attribute vec3 away;   // place in the project drawing: x, y, radius
attribute vec4 tone;   // colour in the project drawing
uniform vec2 view; uniform vec2 pointer;
uniform float ratio, mix_, time, press, reach, loose, scale, solid;
uniform vec3 ink, accent;
varying vec4 colour; varying float size;
float ease(float x){ x = clamp(x, 0., 1.); return x*x*x*(x*(x*6. - 15.) + 10.); }
void main(){
  // Dots leave and arrive in reading order, with a little disorder.
  // mix_ runs 0 to 1 on the way out and 1 to 2 on the way back.
  float turn = mix_ < 1. ? clamp(mix_*1.7 - .7*seed.x, 0., 1.) : 1. - clamp((mix_ - 1.)*1.7 - .7*seed.x, 0., 1.);
  float e = ease(turn), flight = sin(3.14159265*e);
  vec2 way = away.xy - home.xy;
  vec2 p = mix(home.xy, away.xy, e);
  p += vec2(-way.y, way.x)*flight*(.12 + .30*seed.z);
  float wander = scale*flight*(.25 + seed.y);
  p += wander*vec2(sin(p.y/scale*1.9 + time*1.1 + seed.z*5.), cos(p.x/scale*1.6 - time*.9 + seed.y*5.))*.55;
  p.y += e*(1. - flight)*sin(time*.9)*scale*.018;
  float radius = mix(home.z, away.z, e)*(1. + flight*(seed.y*1.3 - .45));
  vec3 c = mix(ink, tone.rgb, smoothstep(.15, .85, e));
  c = mix(c, accent, step(.86, seed.w)*flight);

  // Loose: before the first gathering, and again as the page scrolls away.
  float l = ease(clamp(loose*1.5 - .5*seed.y, 0., 1.));
  float a = seed.z*6.2831853 + time*.12 + l*1.6;
  vec2 far = vec2(cos(a)*view.x*(.12 + .5*seed.w), sin(a)*view.y*(.10 + .46*seed.y));
  p = mix(p, view*.5 + far, l);
  radius *= mix(1., .35 + .8*seed.y, l);
  c = mix(c, accent, step(.9, seed.w)*l);

  // The pointer parts the dots and tints them the accent, which is the ink itself for now.
  vec2 d = p - pointer; float near = exp(-dot(d, d)/(reach*reach))*press;
  p += normalize(d + .001)*near*reach*(.10 + .30*seed.y*seed.y) + vec2(-d.y, d.x)*near*.22;
  c = mix(c, accent, min(1., near*1.9));
  radius *= 1. - .25*near;

  // Dots at rest under the solid name are hidden, so its edges stay sharp.
  float under = solid*(1. - smoothstep(0., .006, e))*(1. - smoothstep(.03, .16, near));
  colour = vec4(c, (1. - .45*l)*(1. - under)*smoothstep(0., 60., p.y)); // fades out at the top edge
  size = max(radius, 0.)*2.*ratio;
  gl_PointSize = size + 2.;
  gl_Position = vec4(p.x/view.x*2. - 1., 1. - p.y/view.y*2., 0., 1.);
  if (radius <= .05) gl_Position = vec4(9.);
}`;

const FRAGMENT = `
precision mediump float;
varying vec4 colour; varying float size;
void main(){
  float d = length(gl_PointCoord - .5)*(size + 2.);
  float a = clamp(size*.5 - d + .5, 0., 1.)*colour.a;
  gl_FragColor = vec4(colour.rgb*a, a);
}`;

export type Dots = { count: number; place: Float32Array; tone: Uint8Array };
export type Frame = { mix: number; time: number; press: number; loose: number; reach: number; scale: number; solid: number; pointer: [number, number] };

/** Deterministic noise, so a resize does not reshuffle the dots. */
function random(start: number) {
  let state = start;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Turns a picture into dots, the way a halftone screen does: one dot per cell, larger where the
 * picture is darker. The cell size is chosen so the picture uses about `count` dots.
 */
export function halftone(
  draw: (context: CanvasRenderingContext2D) => void,
  width: number,
  height: number,
  count: number,
  options: { solid: boolean },
): Dots {
  const OVER = 3;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const place = new Float32Array(count * 3);
  const tone = new Uint8Array(count * 4).fill(255);
  if (!context || width < 1 || height < 1) return { count, place, tone };

  const sample = (cell: number) => {
    const step = cell / OVER;
    canvas.width = Math.ceil(width / step) + OVER;
    canvas.height = Math.ceil(height / step) + OVER;
    context.setTransform(1 / step, 0, 0, 1 / step, 0, 0);
    draw(context);
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
    const found: number[][] = [];
    const rowHeight = cell * 0.866;
    for (let row = 0; row * rowHeight < height; row++) {
      const top = Math.round((row * rowHeight) / step);
      const shift = row % 2 ? Math.round(OVER / 2) : 0;
      for (let left = shift; left + OVER <= canvas.width; left += OVER) {
        let alpha = 0, r = 0, g = 0, b = 0;
        for (let y = 0; y < OVER; y++) for (let x = 0; x < OVER; x++) {
          const at = ((top + y) * canvas.width + left + x) * 4;
          const a = data[at + 3] ?? 0;
          alpha += a; r += data[at] * a; g += data[at + 1] * a; b += data[at + 2] * a;
        }
        const cover = alpha / (OVER * OVER * 255);
        if (!alpha || cover < 0.3) continue;
        r /= alpha; g /= alpha; b /= alpha;
        const light = (0.3 * r + 0.59 * g + 0.11 * b) / 255;
        // Pale areas still need ink to show on paper, so they get small, slightly deeper dots.
        const radius = options.solid ? 0.5 * cell * Math.sqrt(cover) : cell * Math.sqrt(cover) * (0.24 + 0.32 * Math.pow(1 - light, 0.6));
        const deepen = options.solid ? 1 : 1 - 0.42 * Math.max(0, light - 0.45) / 0.55;
        found.push([(left - shift + OVER / 2) * step + (row % 2 ? cell / 2 : 0), row * rowHeight + cell / 2, radius, r * deepen, g * deepen, b * deepen]);
      }
    }
    return found;
  };

  let cell = Math.max(1.2, Math.sqrt((width * height * 0.4) / count));
  let found = sample(cell);
  for (let attempt = 0; attempt < 5 && found.length && (found.length > count || found.length < count * 0.9); attempt++) {
    cell = Math.max(0.9, cell * Math.sqrt(found.length / (count * 0.96)));
    found = sample(cell);
  }
  if (!found.length) return { count, place, tone };

  // Both pictures are put in the same loose left-to-right order, so dots travel together.
  const jitter = random(7);
  const order = found.map((dot, index) => ({ index, key: dot[0] / width + (jitter() - 0.5) * 0.3 })).sort((a, b) => a.key - b.key);
  for (let i = 0; i < count; i++) {
    // Spare dots share a place with another, unseen until the picture comes apart.
    const dot = found[order[Math.min(order.length - 1, Math.floor((i / count) * order.length))].index];
    place.set([dot[0], dot[1], dot[2]], i * 3);
    tone.set([dot[3], dot[4], dot[5], 255], i * 4);
  }
  return { count, place, tone };
}

function build(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

const rgb = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);

/** Returns null where WebGL is missing, and the plain name stays. */
export function createInk(canvas: HTMLCanvasElement, count: number, ink: string, accent: string) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, premultipliedAlpha: true });
  const program = gl && build(gl);
  if (!gl || !program) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const attribute = (name: string, size: number, type: number, normal: boolean) => {
    const buffer = gl.createBuffer();
    const at = gl.getAttribLocation(program, name);
    return (data: Float32Array | Uint8Array) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, size, type, normal, 0, 0);
    };
  };
  const setSeed = attribute('seed', 4, gl.FLOAT, false);
  const setHome = attribute('home', 3, gl.FLOAT, false);
  const setAway = attribute('away', 3, gl.FLOAT, false);
  const setTone = attribute('tone', 4, gl.UNSIGNED_BYTE, true);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = Object.fromEntries(['view', 'pointer', 'ratio', 'mix_', 'time', 'press', 'reach', 'loose', 'scale', 'solid', 'ink', 'accent'].map((name) => [name, uniform(name)]));

  const noise = random(11);
  const seed = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) seed.set([(i / count) * 0.85 + noise() * 0.15, noise(), noise(), noise()], i * 4);
  setSeed(seed);
  setHome(new Float32Array(count * 3));
  setAway(new Float32Array(count * 3));
  setTone(new Uint8Array(count * 4));
  gl.uniform3fv(at.ink, rgb(ink));
  gl.uniform3fv(at.accent, rgb(accent));

  let view: [number, number] = [1, 1];
  let ratio = 1;
  return {
    resize(width: number, height: number) {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      view = [width, height];
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    setName(dots: Dots) { setHome(dots.place); },
    setProject(dots: Dots) { setAway(dots.place); setTone(dots.tone); },
    draw(frame: Frame) {
      gl.uniform2fv(at.view, view);
      gl.uniform2fv(at.pointer, frame.pointer);
      gl.uniform1f(at.ratio, ratio);
      gl.uniform1f(at.mix_, frame.mix);
      gl.uniform1f(at.time, frame.time);
      gl.uniform1f(at.press, frame.press);
      gl.uniform1f(at.reach, frame.reach);
      gl.uniform1f(at.loose, frame.loose);
      gl.uniform1f(at.scale, frame.scale);
      gl.uniform1f(at.solid, frame.solid);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    destroy() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
