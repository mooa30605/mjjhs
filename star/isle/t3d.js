/* ===== 3D 地景引擎 =====
   高程：內政部 20 公尺網格 DTM（OsmHackTW/terrain-rgb 圖磚）
   航照：國土測繪中心 正射影像。全部放在自己的檔案裡，不連外、不需金鑰。 */
const WORLDS = {
  mz: { x0: 3422, y0: 1789.25, w: 2, h: 2.75, z: 12, hmax: 671, up: 1.6, tex: 'mz_base', hgt: 'mz_h',
    patch: { jp: ['mz_jiupeng', 54769, 28633, 10], gk: ['mz_gangkou', 54762, 28658, 8] }, near: 900, far: 26000 },
  tw: { x0: 426, y0: 218, w: 4, h: 7, z: 9, hmax: 3880, up: 7, tex: 'tw_tex', hgt: 'tw_h', patch: {}, near: 24000, far: 620000 },
};
for (const k in WORLDS) { const W = WORLDS[k], la = Math.atan(Math.sinh(Math.PI * (1 - 2 * (W.y0 + W.h / 2) / 2 ** W.z))); W.m = 40075016.7 / 2 ** W.z * Math.cos(la); W.RX = W.w * W.m; W.RZ = W.h * W.m;
  W.xz = (lo, la) => [((lo + 180) / 360 * 2 ** W.z - W.x0) * W.m, ((1 - Math.asinh(Math.tan(la * Math.PI / 180)) / Math.PI) / 2 * 2 ** W.z - W.y0) * W.m];
  W.ll = (x, z) => { const X = x / W.m + W.x0, Y = z / W.m + W.y0; return [X / 2 ** W.z * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * Y / 2 ** W.z))) * 180 / Math.PI]; }; }

const loadJS = (() => { const c = {}; return u => c[u] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => { delete c[u]; no(new Error('讀不到 ' + u)); }; document.head.append(s); }); })();
/* 貼圖以 base64 放在 a/*.js，直接用檔案總管打開網頁也能跑 */
const TEX = {};
const texImg = async n => { if (TEX[n]) return TEX[n]; await loadJS('a/' + n + '.js'); const i = new Image(); i.src = window.PIX[n]; await i.decode(); return TEX[n] = i; };
const DEMS = {};
const loadDem = async k => { if (DEMS[k]) return DEMS[k]; const W = WORLDS[k], i = await texImg(W.hgt), t = document.createElement('canvas'), w = t.width = i.width, h = t.height = i.height, x = t.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0);
  const p = x.getImageData(0, 0, w, h).data, H = new Float32Array(w * h); for (let q = 0; q < H.length; q++) H[q] = (p[q * 4] / 255) ** 2 * W.hmax;
  const at = (X, Z) => { let c = Math.min(w - 1.001, Math.max(0, X / W.RX * w - .5)), r = Math.min(h - 1.001, Math.max(0, Z / W.RZ * h - .5)); const a = c | 0, b = r | 0; c -= a; r -= b; const q = b * w + a; return (H[q] * (1 - c) + H[q + 1] * c) * (1 - r) + (H[q + w] * (1 - c) + H[q + w + 1] * c) * r; };
  return DEMS[k] = { W, H, w, h, at, atLL: (lo, la) => at(...W.xz(lo, la)), cell: W.RX / w, px: (lo, la) => { const [X, Z] = W.xz(lo, la); return [X / W.RX * w, Z / W.RZ * h]; }, unpx: (c, r) => W.ll(c / w * W.RX, r / h * W.RZ) }; };

/* 水往低處流：由海面與圖邊往內淹（priority-flood），得到每一格的下游 */
const HYD = {};
const hydro = async k => { if (HYD[k]) return HYD[k]; const D = await loadDem(k), { H, w, h } = D, n = w * h, down = new Int32Array(n).fill(-2), F = new Float32Array(n);
  const hk = new Float32Array(n + 8), hv = new Int32Array(n + 8); let sz = 0;
  const push = (v, f) => { let i = sz++; while (i) { const p = (i - 1) >> 1; if (hk[p] <= f) break; hk[i] = hk[p]; hv[i] = hv[p]; i = p; } hk[i] = f; hv[i] = v; };
  const pop = () => { const v = hv[0], f = hk[--sz], q = hv[sz]; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= sz) break; if (c + 1 < sz && hk[c + 1] < hk[c]) c++; if (hk[c] >= f) break; hk[i] = hk[c]; hv[i] = hv[c]; i = c; } hk[i] = f; hv[i] = q; return v; };
  for (let i = 0; i < n; i++) { const c = i % w, r = i / w | 0; if (H[i] <= .4) { down[i] = -1; F[i] = 0; let land = false; for (const d of [-1, 1, -w, w]) { const j = i + d; if (j >= 0 && j < n && H[j] > .4) land = true; } if (land) push(i, 0); } else if (!c || !r || c == w - 1 || r == h - 1) { down[i] = -1; F[i] = H[i]; push(i, H[i]); } }
  const order = []; const nb = [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1];
  while (sz) { const i = pop(); order.push(i); const c = i % w; for (const d of nb) { const j = i + d; if (j < 0 || j >= n || Math.abs(j % w - c) > 1 || down[j] != -2) continue; down[j] = i; F[j] = Math.max(H[j], F[i] + .001); push(j, F[j]); } }
  const acc = new Float32Array(n); for (let q = order.length - 1; q >= 0; q--) { const i = order[q]; if (H[i] > .4) acc[i]++; if (down[i] >= 0) acc[down[i]] += acc[i]; }
  const path = i => { const o = [i]; while (down[i] >= 0 && o.length < 6000) o.push(i = down[i]); return o; };
  return HYD[k] = { D, down, acc, path, order }; };

const VS = `#version 300 es
precision highp float; uniform mat4 M; uniform vec2 R; uniform ivec2 G; uniform float up; layout(location=0) in vec3 a; out vec3 w; out vec3 n; out float hh;
void main(){ int c=gl_VertexID%G.x, r=gl_VertexID/G.x; hh=a.x; w=vec3((float(c)+.5)/float(G.x)*R.x,a.x*up,(float(r)+.5)/float(G.y)*R.y); n=vec3(-a.y*up,1.,-a.z*up); gl_Position=M*vec4(w,1.); }`;
const FS = `#version 300 es
precision highp float; in vec3 w; in vec3 n; in float hh; uniform vec2 R; uniform vec3 E; uniform vec4 P; uniform sampler2D B, D, O; uniform float hyp, ci, hm, fg; out vec4 o;
const vec3 HZ=vec3(.937,.922,.878);
vec3 ramp(float t){ vec3 a=vec3(.42,.60,.38),b=vec3(.80,.80,.52),c=vec3(.78,.60,.36),d=vec3(.55,.36,.24),e=vec3(.95,.93,.90); return t<.12?mix(a,b,t/.12):t<.35?mix(b,c,(t-.12)/.23):t<.7?mix(c,d,(t-.35)/.35):mix(d,e,(t-.7)/.3); }
void main(){ vec3 c=texture(B,w.xz/R).rgb; if(P.z>0.){ vec2 q=(w.xz-P.xy)/P.zw; vec2 e=min(q,1.-q); float k=smoothstep(0.,.05,min(e.x,e.y)); if(k>0.) c=mix(c,texture(D,q).rgb,k); }
 if(hyp>0.) c=mix(c,hh<.4?vec3(.55,.70,.74):ramp(clamp(hh/hm,0.,1.)),hyp);
 float l=dot(normalize(n),normalize(vec3(-.55,.95,-.5))); c*=mix(1.,.50+.60*l,hh>.4?1.:0.);
 if(ci>0.&&hh>.6){ float v=hh/ci,f=abs(fract(v-.5)-.5)/fwidth(v); float t=mod(floor(v+.5),5.)<.5?1.9:1.1; c=mix(c,vec3(.33,.18,.10),(1.-smoothstep(t-.6,t+.4,f))*.85); }
 vec4 q=texture(O,w.xz/R); c=mix(c,q.rgb/max(q.a,.001),q.a);
 float d=length(E-w); float f=1.-exp(-pow(d/fg,2.6)); vec2 e=min(w.xz/R,1.-w.xz/R); f=max(f,1.-smoothstep(0.,.05,min(e.x,e.y)));
 o=vec4(mix(c,HZ,f),1.); }`;

class Terrain {
  static async open(box, o) {
    const D = await loadDem(o.world), W = D.W, base = await texImg(W.tex), t = new Terrain(); Object.assign(t, { box, o, D, W, marks: [], S: null, raf: 0, hyp: o.hyp || 0, ci: o.ci || 0, dead: false });
    box.classList.add('t3d'); box.replaceChildren(); const cv = t.cv = document.createElement('canvas'); cv.tabIndex = 0; cv.setAttribute('aria-label', '立體地圖，可拖曳旋轉、滾輪縮放'); box.append(cv); t.layer = document.createElement('div'); t.layer.className = 'mks'; box.append(t.layer);
    t.ovc = document.createElement('canvas'); t.ovc.width = D.w * (o.ovs || 1); t.ovc.height = D.h * (o.ovs || 1); t.ov = t.ovc.getContext('2d'); t.ovk = o.ovs || 1;
    let gl = null; if (!o.flat && !window.NO3D) gl = cv.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' });
    if (gl) { try { t.gl = gl; t.setup(base); } catch (e) { console.warn(e); t.gl = null; const c2 = cv.cloneNode(); cv.replaceWith(c2); t.cv = c2; } }
    t.base = base; if (!t.gl) t.x2 = t.cv.getContext('2d');
    t.ui(); t.fly(o.cam, true); t.setMarks(o.marks || []); t.ro = new ResizeObserver(() => t.size()); t.ro.observe(box); t.size();
    if (t.gl && o.patch) { const p = W.patch[o.patch]; texImg(p[0]).then(i => { if (t.dead) return; t.tD = t.mk(i); const s = W.m / 2 ** (16 - W.z); t.P = [p[1] * s - W.x0 * W.m, p[2] * s - W.y0 * W.m, p[3] * s, p[3] * s]; t.draw(); }).catch(() => 0); }
    return t;
  }
  mk(i, rep) { const gl = this.gl, o = rep || gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, i === this.ovc); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    const mip = i !== this.ovc; if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an && mip) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); return o; }
  setup(base) {
    const gl = this.gl, { D, W } = this, { H, w, h } = D, vb = new Float32Array(w * h * 3), sx = W.RX / w, sz = W.RZ / h;
    for (let r = 0, k = 0; r < h; r++) for (let c = 0; c < w; c++, k++) { vb[k * 3] = H[k]; vb[k * 3 + 1] = (H[c < w - 1 ? k + 1 : k] - H[c ? k - 1 : k]) / (2 * sx); vb[k * 3 + 2] = (H[r < h - 1 ? k + w : k] - H[r ? k - w : k]) / (2 * sz); }
    const ib = new Uint32Array((w - 1) * (h - 1) * 6); let q = 0; for (let r = 0; r < h - 1; r++) for (let c = 0; c < w - 1; c++) { const k = r * w + c; ib[q++] = k; ib[q++] = k + w; ib[q++] = k + 1; ib[q++] = k + 1; ib[q++] = k + w; ib[q++] = k + w + 1; } this.n = q;
    const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); this.p = p; this.u = {}; for (const a of 'M R G up E P B D O hyp ci hm fg'.split(' ')) this.u[a] = gl.getUniformLocation(p, a);
    this.va = gl.createVertexArray(); gl.bindVertexArray(this.va); for (const [k, d] of [[gl.ARRAY_BUFFER, vb], [gl.ELEMENT_ARRAY_BUFFER, ib]]) { gl.bindBuffer(k, gl.createBuffer()); gl.bufferData(k, d, gl.STATIC_DRAW); } gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    this.tB = this.mk(base); this.tO = this.mk(this.ovc); this.P = [0, 0, 0, 0]; gl.enable(gl.DEPTH_TEST); this.cv.addEventListener('webglcontextlost', e => e.preventDefault());
  }
  /* 鏡頭：[經度, 緯度, 距離公尺, 俯角(0=正上方), 方位] */
  camOf(c) { const [x, z] = this.W.xz(c[0], c[1]); return { x, z, d: c[2], p: (c[3] ?? 55) * Math.PI / 180, b: (c[4] || 0) * Math.PI / 180 }; }
  view() { const { S, W, D } = this, sp = Math.sin(S.p), cp = Math.cos(S.p), fx = Math.sin(S.b), fz = -Math.cos(S.b), ty = Math.tan(.32), tx = ty * this.w / this.h2, y = D.at(S.x, S.z) * W.up * .7, dd = S.d * Math.max(1, 1.3 * this.h2 / this.w), E = [S.x - fx * sp * dd, y + cp * dd, S.z - fz * sp * dd]; E[1] = Math.max(E[1], D.at(E[0], E[2]) * W.up + dd * .03);
    let Z = [S.x - E[0], y - E[1], S.z - E[2]]; const l = Math.hypot(...Z); Z = Z.map(v => v / l); let X = [-fz, 0, fx], Y = [X[1] * Z[2] - X[2] * Z[1], X[2] * Z[0] - X[0] * Z[2], X[0] * Z[1] - X[1] * Z[0]]; const n = dd * .05, f = W.far * 4, dot = v => -(v[0] * E[0] + v[1] * E[1] + v[2] * E[2]), A = X.map(v => v / tx), C = Y.map(v => v / ty), k = (f + n) / (f - n), m = 2 * f * n / (f - n), row = [[...A, dot(A)], [...C, dot(C)], [...Z.map(v => v * k), k * dot(Z) - m], [...Z, dot(Z)]];
    return { M: new Float32Array([0, 1, 2, 3].flatMap(c => row.map(r => r[c]))), row, E, X, Y, Z, tx, ty }; }
  flatK() { const s = this.S, k = this.h2 / (s.d * .66); return { k, ox: this.w / 2 - s.x * k, oy: this.h2 / 2 - s.z * k }; }
  paint() {
    this.raf = 0; if (this.dead || !this.S || !this.w) return; const { cv, W, D } = this;
    if (this.north) this.north.style.transform = `rotate(${this.gl ? -this.S.b : 0}rad)`;
    if (this.gl) { const gl = this.gl, v = this.v = this.view(), u = this.u; gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(.937, .922, .878, 1); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT); gl.useProgram(this.p); gl.uniformMatrix4fv(u.M, false, v.M); gl.uniform2f(u.R, W.RX, W.RZ); gl.uniform2i(u.G, D.w, D.h); gl.uniform1f(u.up, W.up); gl.uniform3fv(u.E, v.E); gl.uniform4fv(u.P, this.P); gl.uniform1f(u.hyp, this.hyp); gl.uniform1f(u.ci, this.ci); gl.uniform1f(u.hm, W.hmax); gl.uniform1f(u.fg, Math.max(W.far, this.S.d * 2.4));
      [[this.tB, u.B], [this.tD || this.tB, u.D], [this.tO, u.O]].forEach(([t, l], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(l, i); }); gl.bindVertexArray(this.va); gl.drawElements(gl.TRIANGLES, this.n, gl.UNSIGNED_INT, 0);
    } else { const x = this.x2, r = cv.width / this.w, { k, ox, oy } = this.flatK(); x.setTransform(r, 0, 0, r, 0, 0); x.fillStyle = '#899FA4'; x.fillRect(0, 0, this.w, this.h2); if (this.hyp || this.ci) { this.flatImg ||= this.flatten(); } x.drawImage(this.hyp || this.ci ? this.flatImg : this.base, ox, oy, W.RX * k, W.RZ * k); x.drawImage(this.ovc, ox, oy, W.RX * k, W.RZ * k); }
    for (const m of this.marks) { const s = this.project(m.x, m.y, m.z); if (!s) { m.e.style.display = 'none'; continue; } m.e.style.display = ''; m.e.style.opacity = s[2] ? .55 : 1; m.e.style.transform = `translate(-50%,-100%) translate(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px)`; }
    this.o.onframe?.(this);
  }
  flatten() { const { H, w, h } = this.D, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), I = x.createImageData(w, h), hm = this.W.hmax, st = [[0, 107, 153, 97], [.12, 204, 204, 133], [.35, 199, 153, 92], [.7, 140, 92, 61], [1, 242, 237, 230]];
    for (let i = 0; i < H.length; i++) { const v = H[i]; let q = [140, 178, 189]; if (v > .4) { const t = Math.min(1, v / hm); let j = 0; while (j < 3 && t > st[j + 1][0]) j++; const a = st[j], b = st[j + 1], f = (t - a[0]) / (b[0] - a[0]); q = [1, 2, 3].map(n => a[n] + (b[n] - a[n]) * f); if (this.ci) { const g = Math.floor(v / this.ci); if (g != Math.floor((H[i + 1] || 0) / this.ci) || g != Math.floor((H[i + w] || 0) / this.ci)) q = [84, 46, 26]; } } I.data.set([...q, 255], i * 4); } x.putImageData(I, 0, 0); return c; }
  project(X, y, Z) { if (!this.gl) { const { k, ox, oy } = this.flatK(); return [ox + X * k, oy + Z * k, false]; } const v = this.v || this.view(), g = v.row.map(r => r[0] * X + r[1] * y + r[2] * Z + r[3]); if (g[3] < 1) return null; let hid = false; for (let i = 2; i < 34 && !hid; i++) { const a = i / 36, px = v.E[0] + (X - v.E[0]) * a, pz = v.E[2] + (Z - v.E[2]) * a; if (px < 0 || pz < 0 || px > this.W.RX || pz > this.W.RZ) continue; hid = v.E[1] + (y - v.E[1]) * a < this.D.at(px, pz) * this.W.up - this.D.cell * .3; } return [(g[0] / g[3] + 1) * this.w / 2, (1 - g[1] / g[3]) * this.h2 / 2, hid]; }
  pick(sx, sy) { const { W, D } = this; if (!this.gl) { const { k, ox, oy } = this.flatK(); const X = (sx - ox) / k, Z = (sy - oy) / k; return X < 0 || Z < 0 || X > W.RX || Z > W.RZ ? null : this.hit(X, Z); } const v = this.view(), a = (sx / this.w * 2 - 1) * v.tx, b = (1 - sy / this.h2 * 2) * v.ty, r = [0, 1, 2].map(i => v.Z[i] + v.X[i] * a + v.Y[i] * b), l = Math.hypot(...r), q = r.map(c => c / l); let t = this.S.d * .05, st = this.S.d * .006;
    for (let i = 0; i < 1400; i++, t += st) { const X = v.E[0] + q[0] * t, y = v.E[1] + q[1] * t, Z = v.E[2] + q[2] * t; if (y < 0 || (X > 0 && Z > 0 && X < W.RX && Z < W.RZ && y < D.at(X, Z) * W.up)) { return X < 0 || Z < 0 || X > W.RX || Z > W.RZ ? null : this.hit(X, Z); } } return null; }
  hit(X, Z) { const [lo, la] = this.W.ll(X, Z); return { lo, la, X, Z, h: this.D.at(X, Z), c: X / this.W.RX * this.D.w, r: Z / this.W.RZ * this.D.h }; }
  draw() { this.raf ||= requestAnimationFrame(() => this.paint()); }
  flush() { if (this.gl) this.mk(this.ovc, this.tO); this.draw(); }
  size() { const r = Math.min(devicePixelRatio || 1, 2); this.w = this.box.clientWidth; this.h2 = this.box.clientHeight; this.cv.width = Math.max(1, this.w * r | 0); this.cv.height = Math.max(1, this.h2 * r | 0); this.draw(); }
  setMarks(L) { this.layer.replaceChildren(); this.marks = L.map(m => { const [x, z] = this.W.xz(m.lo, m.la), e = document.createElement(m.on ? 'button' : 'span'); e.className = 'mk ' + (m.cls || ''); e.innerHTML = m.t; if (m.on) e.onclick = () => m.on(m, e); this.layer.append(e); return { e, x, z, y: this.D.at(x, z) * this.W.up, m }; }); this.draw(); }
  fly(c, jump) { cancelAnimationFrame(this.fl); const to = this.camOf(c); if (jump || !this.S || matchMedia('(prefers-reduced-motion:reduce)').matches) { this.S = to; this.draw(); return; } const a = { ...this.S }, D = Math.hypot(to.x - a.x, to.z - a.z), T = Math.min(3600, 1300 + D / this.W.RX * 3600), hop = Math.min(1, D / Math.max(a.d, to.d) * .5); let db = to.b - a.b; db = Math.atan2(Math.sin(db), Math.cos(db)); const t0 = performance.now(); const f = n => { if (this.dead) return; const t = Math.min(1, (n - t0) / T), e = t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, u = 4 * e * (1 - e); this.S = { x: a.x + (to.x - a.x) * e, z: a.z + (to.z - a.z) * e, d: a.d * (to.d / a.d) ** e * (1 + hop * u), p: a.p + (to.p - a.p) * e, b: a.b + db * e }; this.draw(); if (t < 1) this.fl = requestAnimationFrame(f); }; this.fl = requestAnimationFrame(f); }
  ui() { const { cv } = this, pts = new Map(); let pin = 0, mv = 0, W = this.W;
    const lim = () => { const S = this.S; S.p = Math.min(1.35, Math.max(0, S.p)); S.d = Math.min(W.RZ * 1.9, Math.max(W.near, S.d)); S.x = Math.min(W.RX * .97, Math.max(W.RX * .03, S.x)); S.z = Math.min(W.RZ * .97, Math.max(W.RZ * .03, S.z)); };
    const pan = (dx, dy) => { const S = this.S, k = S.d * .66 / this.h2, c = Math.cos(this.gl ? S.b : 0), s = Math.sin(this.gl ? S.b : 0); S.x -= (dx * c - dy * s) * k; S.z -= (dx * s + dy * c) * k; };
    cv.oncontextmenu = e => e.preventDefault(); const xy = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = e => { cancelAnimationFrame(this.fl); cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); pin = 0; if (pts.size == 1) mv = 0; if (this.o.grab?.(...xy(e), this)) this.held = true; };
    cv.onpointermove = e => { const o = pts.get(e.pointerId); if (!o) return; const dx = e.clientX - o[0], dy = e.clientY - o[1]; mv += Math.abs(dx) + Math.abs(dy); pts.set(e.pointerId, [e.clientX, e.clientY]); if (this.held) { this.o.drag?.(...xy(e), this); return; } const S = this.S; if (pts.size == 1) { if (e.buttons & 2 || e.shiftKey || !this.gl || this.o.pan) pan(dx, dy); else { S.b -= dx * .0055; S.p -= dy * .0045; } } else { const [a, b] = [...pts.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) S.d *= pin / g; pin = g; pan(dx / 2, dy / 2); } lim(); this.draw(); };
    cv.onpointerup = e => { pts.delete(e.pointerId); pin = 0; if (this.held) { this.held = false; this.o.drop?.(this); return; } if (mv < 9 && this.o.tap) { const h = this.pick(...xy(e)); if (h) this.o.tap(h, this); } }; cv.onpointercancel = e => { pts.delete(e.pointerId); this.held = false; };
    cv.addEventListener('wheel', e => { e.preventDefault(); cancelAnimationFrame(this.fl); this.S.d *= Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * .003); lim(); this.draw(); }, { passive: false });
    cv.onkeydown = e => { const S = this.S, k = { ArrowLeft: () => S.b -= .15, ArrowRight: () => S.b += .15, ArrowUp: () => S.p -= .1, ArrowDown: () => S.p += .1, '+': () => S.d *= .8, '-': () => S.d *= 1.25 }[e.key]; if (k) { e.preventDefault(); k(); lim(); this.draw(); } };
    const b = document.createElement('div'); b.className = 't3b'; b.innerHTML = `<button data-k="in" aria-label="拉近">＋</button><button data-k="out" aria-label="拉遠">－</button><button data-k="top">${this.gl ? '俯視' : '重設'}</button>`; b.onclick = e => { const k = e.target.dataset.k, S = this.S; if (k == 'in') S.d *= .7; if (k == 'out') S.d *= 1.4; if (k == 'top') { if (!this.gl) this.S = this.camOf(this.o.cam); else { const up = S.p < .2; this.fly([...this.W.ll(S.x, S.z), S.d, up ? 58 : 0, up ? S.b * 57.3 : 0]); } } lim(); this.draw(); }; this.box.append(b);
    const n = document.createElement('div'); n.className = 'north'; n.innerHTML = '<svg viewBox="0 0 40 40" width="46" height="46" aria-label="方向標"><circle cx="20" cy="20" r="18.5" fill="#F4EDDBee" stroke="#23323A"/><path d="M20 4 L25 20 L20 17.5 L15 20Z" fill="#934D40"/><path d="M20 36 L25 20 L20 22.5 L15 20Z" fill="#23323A"/><text x="20" y="13.6" font-size="7" text-anchor="middle" fill="#fff" font-family="sans-serif">N</text></svg>'; if (this.o.north !== false) { this.box.append(n); this.north = n.firstChild; } }
  close() { this.dead = true; cancelAnimationFrame(this.fl); cancelAnimationFrame(this.raf); this.ro?.disconnect(); this.gl?.getExtension('WEBGL_lose_context')?.loseContext(); }
}
