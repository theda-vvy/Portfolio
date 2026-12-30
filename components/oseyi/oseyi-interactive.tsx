'use client';
/* oxlint-disable next/no-img-element -- The still scarf sits underneath the moving one. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef, type CSSProperties } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { Field, watchPointer } from '@/components/show/motion';
import { Original } from '@/components/show/original';
import { oseyiHorse, oseyiInner, oseyiLetters, oseyiRing, oseyiStar } from '@/lib/marks/oseyi';
import { cavalry, equestrian, legacyBind } from '@/lib/originals/oseyi';

const oval = ([cx, cy, rx, ry, turn]: number[], grow = 0) => ({ cx, cy, rx: rx + grow, ry: ry + grow, transform: `rotate(${((turn * 180) / Math.PI).toFixed(2)} ${cx} ${cy})` });
const middle = oseyiRing.map((value, index) => (value + oseyiInner[index]) / 2);

/** The horse in the O. The ring is drawn in one stroke, then the horse rises inside it. */
export function Crest({ id }: { id: string }) {
  return (
    <>
      <defs>
        <mask id={`${id}-ring`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="250" height="258"><ellipse className="oa-draw" {...oval(middle)} rx={middle[2] + 2} ry={middle[3]} fill="none" stroke="#fff" strokeWidth="38" pathLength={1} /></mask>
        <clipPath id={`${id}-inside`}><ellipse {...oval(oseyiInner, 0.6)} /></clipPath>
        <clipPath id={`${id}-horse`}><ellipse {...oval(oseyiInner, -1.6)} /></clipPath>
      </defs>
      <g mask={`url(#${id}-ring)`}><path d={oseyiHorse} clipRule="evenodd" fillRule="evenodd" /></g>
      <g clipPath={`url(#${id}-inside)`}><g className="oa-rear"><path d={oseyiHorse} fillRule="evenodd" clipPath={`url(#${id}-horse)`} /></g></g>
      <path className="oa-star" d={oseyiStar} />
    </>
  );
}

/** OSEYI and ADAMS step out from behind the horse. Near the pointer it rears a little. */
export function OseyiLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const horse = box.querySelector<SVGGElement>('.oa-rear')!;
    let lift = 0, speed = 0, goal = 0, clock = 0;
    const move = (event: PointerEvent) => { const area = box.getBoundingClientRect(); const far = Math.hypot(event.clientX - area.left - area.width * 0.45, (event.clientY - area.top - area.height / 2) * 1.4); goal = Math.exp(-((far / 260) ** 2)); };
    window.addEventListener('pointermove', move, { passive: true });
    return {
      frame(_, dt) { clock += dt; if (clock < 3.4) return; for (let k = 0; k < 3; k += 1) { speed += ((60 * (goal - lift) - 6 * speed) * dt) / 3; lift += (speed * dt) / 3; } horse.style.setProperty('--lift', lift.toFixed(4)); },
      stop() { window.removeEventListener('pointermove', move); },
    };
  });
  return (
    <div ref={ref} className="oa-logo">
      <svg viewBox="-2 -26 884 154" role="img" aria-label="Oseyi Adams">
        <defs>
          <clipPath id="oa-left"><rect x="-10" y="-30" width="340" height="170" /></clipPath>
          <clipPath id="oa-right"><rect x="478" y="-30" width="420" height="170" /></clipPath>
        </defs>
        <g clipPath="url(#oa-left)"><g className="oa-word oa-word-left">{oseyiLetters.slice(0, 5).map((letter) => <path key={letter.x} d={letter.d} />)}</g></g>
        <g clipPath="url(#oa-right)"><g className="oa-word oa-word-right">{oseyiLetters.slice(5).map((letter) => <path key={letter.x} d={letter.d} transform="translate(151 0)" />)}</g></g>
        <g transform="translate(332 -25) scale(.7)"><Crest id="oa-logo" /></g>
      </svg>
    </div>
  );
}

/** Two horses back to back, from the Equestrian pattern file. Each pair rises as the pointer rides past. */
export function Equestrian() {
  return <Original className="oa-equestrian" art={equestrian} label="The equestrian pattern: pairs of blue horses, back to back, on navy." span={1900} small={1000} from={[0, 40]} ground="#02254B" ink="#0662C6" lit="#D4DEF2" lift={16} reach={0.12} />;
}

/** The Cavalry pattern file: rows of small ovals, with the horse in every eighth. */
export function Cavalry() {
  return <Original className="oa-tile" art={cavalry} label="The cavalry pattern: rows of small green ovals, some holding the horse." span={900} small={620} from={[0, 0]} ground="#334F30" ink="#436E3E" lit="#CFE3B4" grow={0.22} />;
}

/** The rope, from THE LEGACY BIND file. The strands catch the light one after another. */
export function LegacyBind() {
  return <Original className="oa-tile" art={legacyBind} label="A thick twisted rope, looping across a wine red ground." span={1051} small={1051} ground="#751D36" ink="#4D0016" lit="#D9476B" />;
}

const vertex = `attribute vec2 p;uniform float t,s;uniform vec2 m,scale;varying vec2 uv;varying vec3 n;
float h(vec2 q){float d=1.-q.y;float a=.018+.075*d;
 float z=sin(q.x*5.2+t*1.15+q.y*2.4)*a+sin(q.x*9.+q.y*5.-t*1.6)*a*.34+sin(q.y*6.5-t*1.3+q.x*1.7)*a*.42;
 float r=distance(q,m);return z+s*(.12*exp(-r*r*22.)+.035*sin(r*26.-t*7.)*exp(-r*5.));}
void main(){float e=.006;float z=h(p);n=normalize(vec3((h(p-vec2(e,0.))-h(p+vec2(e,0.)))/(2.*e),(h(p-vec2(0.,e))-h(p+vec2(0.,e)))/(2.*e),1.));
 vec2 q=(p*2.-1.)*.84;q.x+=z*.35*(1.-p.y);q.y+=z*.12;float w=1.-z*.5;uv=p;gl_Position=vec4(q*scale,0.,w);}`;
const pixel = `precision highp float;uniform sampler2D k;varying vec2 uv;varying vec3 n;
void main(){vec3 c=texture2D(k,vec2(uv.x,1.-uv.y)).rgb;vec3 v=normalize(n);vec3 l=normalize(vec3(-.55,.6,1.));
 float d=dot(v,l)/dot(vec3(0.,0.,1.),l);float g=pow(max(dot(reflect(-l,v),vec3(0.,0.,1.)),0.),18.);
 gl_FragColor=vec4(c*mix(.42,1.,clamp(d*.92,0.,1.25))+g*.1,1.);}`;

/** The scarf, as cloth. It hangs from its top edge, and the pointer sends a ripple through it. */
export function Scarf({ src, srcSet }: { src: string; srcSet: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const canvas = box.querySelector('canvas')!, picture = box.querySelector('img')!;
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) return { frame() {} };
    const program = gl.createProgram()!;
    for (const [kind, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, pixel]] as const) { const shader = gl.createShader(kind)!; gl.shaderSource(shader, text); gl.compileShader(shader); gl.attachShader(program, shader); }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return { frame() {} };
    // oxlint-disable-next-line react/react-compiler -- A WebGL call, not a React hook.
    gl.useProgram(program);
    const side = 110, points = new Float32Array((side + 1) ** 2 * 2), order = new Uint16Array(side * side * 6);
    for (let y = 0, k = 0; y <= side; y += 1) for (let x = 0; x <= side; x += 1) { points[k++] = x / side; points[k++] = y / side; }
    for (let y = 0, k = 0; y < side; y += 1) for (let x = 0; x < side; x += 1) { const a = y * (side + 1) + x; order.set([a, a + 1, a + side + 1, a + 1, a + side + 2, a + side + 1], k); k += 6; }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, order, gl.STATIC_DRAW);
    const place = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name), t = at('t'), s = at('s'), m = at('m'), scale = at('scale');
    let ready = false, power = 0, x = 0.5, y = 0.5;
    const load = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      const square = document.createElement('canvas'); square.width = square.height = 2048;
      square.getContext('2d')!.drawImage(picture, 0, 0, 2048, 2048);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, square);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      const finer = gl.getExtension('EXT_texture_filter_anisotropic'); if (finer) gl.texParameterf(gl.TEXTURE_2D, finer.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      ready = true;
    };
    if (picture.complete && picture.naturalWidth) load(); else picture.addEventListener('load', load, { once: true });
    const fit = () => { const sharp = Math.min(window.devicePixelRatio || 1, 2); canvas.width = Math.round(box.clientWidth * sharp); canvas.height = Math.round(box.clientHeight * sharp); gl.viewport(0, 0, canvas.width, canvas.height); const ratio = box.clientWidth / box.clientHeight; gl.uniform2f(scale, ratio > 1 ? 1 / ratio : 1, ratio > 1 ? 1 : ratio); };
    fit();
    const size = new ResizeObserver(fit); size.observe(box);
    const pointer = watchPointer(box);
    return {
      frame(time, dt) {
        if (!ready) return;
        const near = pointer.at, soft = 1 - Math.exp(-dt * 6);
        power += ((near.near ? 1 : 0) - power) * (1 - Math.exp(-dt * 3.4));
        if (near.near) { x += ((near.x - 0.08) / 0.84 - x) * soft; y += (1 - (near.y - 0.08) / 0.84 - y) * soft; }
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(t, time); gl.uniform1f(s, power); gl.uniform2f(m, x, y);
        gl.drawElements(gl.TRIANGLES, order.length, gl.UNSIGNED_SHORT, 0);
        box.dataset.moving = '';
      },
      stop() { size.disconnect(); pointer.stop(); },
    };
  });
  return <div ref={ref} className="oa-scarf" role="img" aria-label="A silk scarf with tan horses and red ropes on a pink ground, moving as if in a light wind."><img src={src} srcSet={srcSet} sizes="(max-width: 700px) 100vw, 50vw" alt="" loading="lazy" decoding="async" /><canvas /></div>;
}

/** The six colours, each with the horse that comes alive under the pointer. */
export function Colours({ list }: { list: { name: string; ground: string; ink: string }[] }) {
  return (
    <Field className="oa-colours" label="The horse in six colours: black, stable green, estate wine, cavalry blue, horizon blue and golden hour." reach={0.14} pace={0.24} slant={0}>
      {list.map((one) => <div key={one.name} data-cell="" className="oa-colour" style={{ background: one.ground, color: one.ink } as CSSProperties}><svg viewBox="-4 -4 218 226" aria-hidden="true"><path d={oseyiHorse} fillRule="evenodd" /><path className="oa-star" d={oseyiStar} /></svg></div>)}
    </Field>
  );
}
