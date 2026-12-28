import { useEffect, useRef } from "react";

/* Fondo de metal líquido, único y fijo detrás de toda la página: la imagen se ve siempre y, si el equipo puede, un shader la hace fluir. */
const VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const FS = `precision highp float;varying vec2 v;uniform sampler2D t;uniform float s;uniform vec2 r,i,m;uniform float k;
void main(){
  vec2 u=vec2(v.x,1.-v.y);float a=r.x/r.y,b=i.x/i.y;
  vec2 c=a>b?vec2(1.,b/a):vec2(a/b,1.);
  vec2 q=vec2(u.x*a,u.y);
  vec2 d=vec2(sin(q.y*3.1+s*.33+sin(q.x*2.3+s*.21)),cos(q.x*2.7-s*.27+sin(q.y*2.1-s*.19)))*.021;
  d+=vec2(sin(q.y*7.3-s*.41+d.x*30.),cos(q.x*6.1+s*.37))*.005;
  vec2 w=q-vec2(m.x*a,m.y);d+=w*exp(-dot(w,w)*9.)*-.22*k;
  vec2 x=(u-.5)*c*.93+.5+d;
  gl_FragColor=vec4(texture2D(t,x).rgb,1.);
}`;

export default function Metal() {
  const canvas = useRef(null);
  const img = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = canvas.current, pic = img.current;
    let gl, raf = 0, on = false, live = true, time = 0, last = 0, force = 0, want = 0;
    const mouse = [0.7, 0.4], aim = [0.7, 0.4], loc = {};

    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 1.5);
      el.width = Math.max(1, el.clientWidth * d);
      el.height = Math.max(1, el.clientHeight * d);
      gl.viewport(0, 0, el.width, el.height);
    };
    const upload = () => {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pic);
      gl.uniform2f(loc.i, pic.naturalWidth, pic.naturalHeight);
    };
    const frame = (n) => {
      raf = on ? requestAnimationFrame(frame) : 0;
      time += Math.min(n - last, 50) / 1000;
      last = n;
      force += (want - force) * 0.05;
      want *= 0.985;
      for (const j of [0, 1]) mouse[j] += (aim[j] - mouse[j]) * 0.08;
      gl.uniform1f(loc.s, time);
      gl.uniform1f(loc.k, force);
      gl.uniform2f(loc.m, mouse[0], mouse[1]);
      gl.uniform2f(loc.r, el.width, el.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const move = (e) => {
      const b = el.getBoundingClientRect();
      aim[0] = (e.clientX - b.left) / b.width;
      aim[1] = (e.clientY - b.top) / b.height;
      want = 1;
    };
    const lost = (e) => { e.preventDefault(); on = false; el.style.opacity = 0; };
    let ro, io;

    const start = () => {
      if (!live) return;
      gl = el.getContext("webgl", { antialias: false, powerPreference: "low-power" });
      if (!gl) return;
      const prog = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        gl.attachShader(prog, sh);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);
      for (const n of ["s", "r", "i", "m", "k"]) loc[n] = gl.getUniformLocation(prog, n);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.bindAttribLocation(prog, 0, "p");
      gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      upload();
      size();
      pic.addEventListener("load", upload);
      ro = new ResizeObserver(size);
      ro.observe(el);
      io = new IntersectionObserver(([e]) => {
        on = e.isIntersecting;
        if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      });
      io.observe(el);
      el.addEventListener("webglcontextlost", lost);
      addEventListener("pointermove", move, { passive: true });
      el.style.opacity = 1;
    };
    if (pic.complete && pic.naturalWidth) start();
    else pic.addEventListener("load", start, { once: true });

    return () => {
      live = false; on = false;
      cancelAnimationFrame(raf);
      ro?.disconnect(); io?.disconnect();
      pic.removeEventListener("load", start);
      pic.removeEventListener("load", upload);
      removeEventListener("pointermove", move);
      el.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return (
    <div className="metal" aria-hidden="true">
      <picture>
        <source media="(max-width: 760px)" srcSet="img/metal-m.webp" />
        <img ref={img} src="img/metal.webp" alt="" fetchpriority="high" />
      </picture>
      <canvas ref={canvas} />
    </div>
  );
}
