/* ===== 東亞立體地圖 =====
   地形、海陸：NASA GEBCO_08、Natural Earth；氣候：GPCP、ERA-Interim，再用測站常年值校正。
   一張地圖反覆使用：所有圖層都畫在同一張疊圖上，WebGL 只負責把它貼到真實的地形上。沒有 WebGL 的電腦改用平面版，功能相同。 */
const EA = (() => {
  const { x0, x1, y0, y1, W, H } = GEO, AR = (y1 - y0) / (x1 - x0), R = 6371, D = Math.PI / 180, L0 = 108 * D, P0 = 35 * D, sP = Math.sin(P0), cP = Math.cos(P0), U0 = 40 / 6400000; let UP = U0;
  const un = (lo, la) => { const l = lo * D - L0, p = la * D, k = Math.sqrt(2 / (1 + sP * Math.sin(p) + cP * Math.cos(p) * Math.cos(l))), x = R * k * Math.cos(p) * Math.sin(l), y = R * k * (cP * Math.sin(p) - sP * Math.cos(p) * Math.cos(l)); return [(x - x0) / (x1 - x0), (y1 - y) / (y1 - y0) * AR]; };
  const ll = (u, v) => { const x = x0 + u * (x1 - x0), y = y1 - v / AR * (y1 - y0), r = Math.hypot(x, y) || 1e-9, c = 2 * Math.asin(r / 2 / R); return [(L0 + Math.atan2(x * Math.sin(c), r * cP * Math.cos(c) - y * sP * Math.sin(c))) / D, Math.asin(Math.cos(c) * sP + y * Math.sin(c) * cP / r) / D]; };
  const img = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
  const px = i => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height).data; };
  const E = { un, ll, AR, W, H, ready: 0 };
  /* 取樣：高度（公尺）、每月氣溫、每月雨量、年雨量 */
  let hw, hh, HT, CW = 128, CH = 88, TM, PM, PA;
  const bil = (A, w, h, u, v) => { let x = u * w - .5, y = v / AR * h - .5; x = Math.max(0, Math.min(w - 1.001, x)); y = Math.max(0, Math.min(h - 1.001, y)); const i = x | 0, j = y | 0, a = x - i, b = y - j, k = j * w + i; return (A[k] * (1 - a) + A[k + 1] * a) * (1 - b) + (A[k + w] * (1 - a) + A[k + w + 1] * a) * b; };
  E.h = (u, v) => bil(HT, hw, hh, u, v); E.t = (m, u, v) => { const a = Math.floor(m) % 12, f = m - Math.floor(m); return bil(TM[a], CW, CH, u, v) * (1 - f) + (f ? bil(TM[(a + 1) % 12], CW, CH, u, v) * f : 0); }; E.p = (m, u, v) => bil(PM[m], CW, CH, u, v); E.pa = (u, v) => bil(PA, CW, CH, u, v);
  E.grid = () => ({ w: CW, h: CH, TM, PM, PA }); E.height = () => ({ w: hw, h: hh, HT });
  const wv = (k, u, v) => { const g = GEO.wind[k], w = 40, h = 28, X = u * (x1 - x0), Y = v / AR * (y1 - y0), x = Math.max(0, Math.min(w - 1.001, (X - 80) / (x1 - x0 - 160) * (w - 1))), y = Math.max(0, Math.min(h - 1.001, (Y - 80) / (y1 - y0 - 160) * (h - 1))), i = x | 0, j = y | 0, a = x - i, b = y - j, q = j * w + i, f = A => (A[q] * (1 - a) + A[q + 1] * a) * (1 - b) + (A[q + w] * (1 - a) + A[q + w + 1] * a) * b; return [f(g[0]) / 10, -f(g[1]) / 10]; };
  E.wind = (s, u, v) => { const a = wv(1, u, v), b = wv(7, u, v); return [a[0] * (1 - s) + b[0] * s, a[1] * (1 - s) + b[1] * s]; }; /* s：0 是 1 月，1 是 7 月 */

  /* ---- 疊圖 ---- */
  const OV = document.createElement('canvas'); OV.width = W; OV.height = H; const ox = OV.getContext('2d'); let ovNew = 1;
  E.layer = f => { ox.setTransform(1, 0, 0, 1, 0, 0); ox.globalAlpha = 1; ox.clearRect(0, 0, W, H); f?.(ox); ovNew = 1; E.wake(); };
  const tmp = document.createElement('canvas');
  E.field = (x, w, h, f) => { tmp.width = w; tmp.height = h; const q = tmp.getContext('2d'), I = q.createImageData(w, h); for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) { const c = f(i, j, j * w + i); if (c) { I.data[k] = c[0]; I.data[k + 1] = c[1]; I.data[k + 2] = c[2]; I.data[k + 3] = c[3]; } } q.putImageData(I, 0, 0); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(tmp, 0, 0, W, H); };
  /* 等值線：在格點上找通過的線段，接到疊圖上 */
  E.iso = (x, A, w, h, lv) => { x.beginPath(); const X = i => (i + .5) / w * W, Y = j => (j + .5) / h * H; for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const k = j * w + i, a = A[k] - lv, b = A[k + 1] - lv, c = A[k + w + 1] - lv, d = A[k + w] - lv, P = []; if (a * b < 0) P.push([i + a / (a - b), j]); if (b * c < 0) P.push([i + 1, j + b / (b - c)]); if (d * c < 0) P.push([i + d / (d - c), j + 1]); if (a * d < 0) P.push([i, j + a / (a - d)]); for (let q = 0; q + 1 < P.length; q += 2) { x.moveTo(X(P[q][0]), Y(P[q][1])); x.lineTo(X(P[q + 1][0]), Y(P[q + 1][1])); } } x.stroke(); };

  /* ---- 鏡頭 ---- */
  const K = E.K = { x: .5, z: .34, d: 1.3, p: 1, y: 0, e: 1 }; let fl = null, off = [0, 0], M = null, box, cv, gl, fxc, fx, marks = [], raf = 0, last = 0, live = 0, F = {};
  E.off = (a, b) => { off = [a, b]; }; E.hook = F;
  const m4 = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
  const FOV = .62;
  function mat() { const w = box.clientWidth || 1, h = box.clientHeight || 1, f = 1 / Math.tan(FOV / 2), n = .02, g = 8, P = [f * h / w, 0, 0, 0, 0, f, 0, 0, off[0], off[1], (g + n) / (n - g), -1, 0, 0, 2 * g * n / (n - g), 0], cp = Math.cos(K.p), sp = Math.sin(K.p), cy = Math.cos(K.y), sy = Math.sin(K.y), ex = K.x - .5 + K.d * cp * sy, ey = K.d * sp + (K.h || 0), ez = K.z - AR / 2 + K.d * cp * cy, fz = [cp * sy, sp, cp * cy], rx = [cy, 0, -sy], ux = [-sp * sy, cp, -sp * cy];
    const V = [rx[0], ux[0], fz[0], 0, rx[1], ux[1], fz[1], 0, rx[2], ux[2], fz[2], 0, -(rx[0] * ex + rx[1] * ey + rx[2] * ez), -(ux[0] * ex + ux[1] * ey + ux[2] * ez), -(fz[0] * ex + fz[1] * ey + fz[2] * ez), 1]; return m4(P, V); }
  /* 地圖上一點在畫面的位置；up 是離地公尺數 */
  E.at = (u, v, up = 0) => { const w = box.clientWidth, h = box.clientHeight; if (!gl) { const [s, a, b] = flat(); return [a + u * s, b + v * s - up * UP * s * .5, 1]; } const X = u - .5, Z = v - AR / 2, Y = (u > 0 && u < 1 && v > 0 && v < AR ? E.h(u, v) : 0) * UP + up * UP, q = M[3] * X + M[7] * Y + M[11] * Z + M[15]; return [((M[0] * X + M[4] * Y + M[8] * Z + M[12]) / q * .5 + .5) * w, (.5 - (M[1] * X + M[5] * Y + M[9] * Z + M[13]) / q * .5) * h, q]; };
  E.pick = (sx, sy) => { if (!gl) { const [s, a, b] = flat(); return [(sx - a) / s, (sy - b) / s]; } let u = K.x, v = K.z; for (let i = 0; i < 14; i++) { const p = E.at(u, v), a = E.at(u + .002, v), b = E.at(u, v + .002), J = [(a[0] - p[0]) / .002, (b[0] - p[0]) / .002, (a[1] - p[1]) / .002, (b[1] - p[1]) / .002], d = J[0] * J[3] - J[1] * J[2] || 1, ex = sx - p[0], ey = sy - p[1]; u += Math.max(-.2, Math.min(.2, (J[3] * ex - J[1] * ey) / d)); v += Math.max(-.2, Math.min(.2, (J[0] * ey - J[2] * ex) / d)); } return [u, v]; };
  const flat = () => { const w = box.clientWidth, h = box.clientHeight, s = Math.min(w * (1 - Math.abs(off[0]) * .5), h / AR) / Math.max(.25, Math.min(1.15, K.d)) * .98; return [s, w / 2 - K.x * s + off[0] * -w / 2, h / 2 - K.z * s + off[1] * h / 2]; };
  E.fly = (c, ms = 2000, done) => { for (const k in c) if (!isFinite(c[k])) return; const t = { x: K.x, z: K.z, d: K.d, p: K.p, y: K.y, h: 0, e: K.e, ...c }; if (E.calm || ms < 20) { Object.assign(K, t); fl = null; E.wake(); done?.(); return; } fl = { a: { h: 0, ...K }, b: t, s: performance.now(), ms, done }; E.wake(); };
  E.marks = L => { marks = L; E.wake(); }; E.run = f => { live = f; E.wake(); }; E.wake = () => { if (!raf && E.ready) raf = requestAnimationFrame(frame); };
  E.zoom = k => E.fly({ d: Math.max(.16, Math.min(1.7, K.d * k)) }, 450);

  /* ---- WebGL ---- */
  let pr, U, nI, wall, wN = 0, cut = null, tex = {};
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const VS = `#version 300 es
precision highp float;in vec4 a;uniform mat4 M;uniform sampler2D T;uniform float up,ar;out vec2 u;out float hh;out float wl;out vec2 wp;
void main(){vec3 p;if(a.w<.5){u=a.xy;float t=texture(T,vec2(u.x,u.y)).r*255.;hh=t<1.?0.:pow(max(t-1.,0.)/254.,1.6)*6400.;p=vec3(u.x-.5,hh*up,(u.y-.5)*ar);wl=0.;wp=p.xz;}else{u=vec2(a.z,0.);hh=a.y;p=vec3(a.x,0.,0.);wl=1.;}gl_Position=M*vec4(p,1.);}`;
  const FS = `#version 300 es
precision highp float;in vec2 u;in float hh;in vec2 wp;uniform sampler2D B,O;uniform float mixo,seaDim;uniform vec3 bg,cut,tint;uniform float cutOn;out vec4 c;
void main(){if(cutOn>.5&&dot(cut.xy,wp)>cut.z)discard;vec3 b=texture(B,u).rgb;float g=dot(b,vec3(.3,.59,.11));b=mix(vec3(g),b,.80)*tint;vec4 o=texture(O,u);b=b*(1.-o.a*mixo)+o.rgb*mixo*mix(1.,g*1.32,.72);
vec2 e=smoothstep(vec2(0.),vec2(.07,.09),u)*smoothstep(vec2(0.),vec2(.07,.09),1.-u);float k=e.x*e.y;c=vec4(mix(bg,b,k),1.);}`;
  const VW = `#version 300 es
precision highp float;in vec3 a;in vec2 b;uniform mat4 M;uniform float up;out vec2 s;void main(){s=b;gl_Position=M*vec4(a.x,a.y*up,a.z,1.);}`;
  const FW = `#version 300 es
precision highp float;in vec2 s;out vec4 c;void main(){float h=s.x,t=s.y;float y=mix(-900.,t,h);vec3 e=mix(vec3(.45,.38,.32),vec3(.72,.62,.50),clamp((y+900.)/5600.,0.,1.));float l=sin(y*.018+sin(t*.0012)*2.)*.5+.5;e*=.93+.10*smoothstep(.35,.75,l);if(t-y<70.+t*.012)e=vec3(.33,.30,.25);if(y<0.)e=mix(e,vec3(.50,.47,.43),.55);c=vec4(e,1.);}`;
  const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw gl.getProgramInfoLog(p); return p; };
  const mkT = (n, src, o = {}) => { const t = tex[n] = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + { T: 0, B: 1, O: 2 }[n]); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, n === 'O'); if (o.raw) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, o.w, o.h, 0, gl.RED, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, o.mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); if (o.mip) { gl.generateMipmap(gl.TEXTURE_2D); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); } };
  function start(base, raw) {
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); pr = prog(VS, FS); wall = prog(VW, FW); U = n => gl.getUniformLocation(pr, n);
    const nx = innerWidth < 700 ? 200 : 320, ny = Math.round(nx * AR), v = new Float32Array((nx + 1) * (ny + 1) * 4), ix = new Uint32Array(nx * ny * 6); let k = 0; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++, k += 4) { v[k] = i / nx; v[k + 1] = j / ny; } k = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; ix.set([a, b, a + 1, a + 1, b, b + 1], k); k += 6; } nI = ix.length;
    E.vao = gl.createVertexArray(); gl.bindVertexArray(E.vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    E.va2 = gl.createVertexArray(); gl.bindVertexArray(E.va2); E.wb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, E.wb); const a = gl.getAttribLocation(wall, 'a'), b = gl.getAttribLocation(wall, 'b'); gl.enableVertexAttribArray(a); gl.enableVertexAttribArray(b); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(b, 2, gl.FLOAT, false, 20, 12); gl.bindVertexArray(null);
    mkT('T', raw, { raw: 1, w: hw, h: hh }); mkT('B', base, { mip: 1 }); mkT('O', OV); gl.enable(gl.DEPTH_TEST); gl.clearColor(...BG, 1);
  }
  const BG = E.bg = [.914, .906, .875]; E.tint = [1, 1, 1];
  /* 沿著 A、B 切開；null 是合起來 */
  E.cut = (A, B) => { cut = null; if (A && gl) { const N = 420, dx = B[0] - A[0], dz = B[1] - A[1], n = Math.hypot(dx, dz) || 1, ex = [A[0] - dx / n * 2, A[1] - dz / n * 2]; let nx = -dz / n, nz = dx / n; if (nz < 0) { nx = -nx; nz = -nz; } const v = []; let t0 = 0, t1 = 0; const P = []; for (let i = 0; i <= N; i++) { const t = i / N, u = A[0] + dx * t, w = A[1] + dz * t, h = E.h(u, w); v.push(u - .5, h, w - AR / 2, 1, h, u - .5, -900, w - AR / 2, 0, h); } wN = (N + 1) * 2; gl.bindBuffer(gl.ARRAY_BUFFER, E.wb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); cut = [nx, nz, nx * (A[0] - .5) + nz * (A[1] - AR / 2)]; } E.wake(); };
  function draw() {
    UP = U0 * K.e;
    const r = Math.min(innerWidth < 700 ? 1.6 : 1.5, devicePixelRatio || 1), w = Math.round(box.clientWidth * r), h = Math.round(box.clientHeight * r); if (!w || !h) return;
    if (fxc.width !== w || fxc.height !== h) { fxc.width = w; fxc.height = h; } fx.setTransform(1, 0, 0, 1, 0, 0); fx.clearRect(0, 0, w, h); fx.setTransform(r, 0, 0, r, 0, 0);
    if (gl) { if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } M = mat(); gl.viewport(0, 0, w, h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (ovNew) { gl.activeTexture(gl.TEXTURE2); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, OV); ovNew = 0; }
      gl.useProgram(pr); gl.bindVertexArray(E.vao); gl.uniformMatrix4fv(U('M'), false, M); gl.uniform1i(U('T'), 0); gl.uniform1i(U('B'), 1); gl.uniform1i(U('O'), 2); gl.uniform1f(U('up'), UP); gl.uniform1f(U('ar'), AR); gl.uniform1f(U('mixo'), 1); gl.uniform3fv(U('bg'), BG); gl.uniform3fv(U('tint'), E.tint); gl.uniform1f(U('cutOn'), cut ? 1 : 0); gl.uniform3fv(U('cut'), cut || [0, 0, 0]); gl.drawElements(gl.TRIANGLES, nI, gl.UNSIGNED_INT, 0);
      if (cut) { gl.useProgram(wall); gl.bindVertexArray(E.va2); gl.uniformMatrix4fv(gl.getUniformLocation(wall, 'M'), false, M); gl.uniform1f(gl.getUniformLocation(wall, 'up'), UP); gl.drawArrays(gl.TRIANGLE_STRIP, 0, wN); } gl.bindVertexArray(null);
    } else { const [s, a, b] = flat(), x = cv.getContext('2d'); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } x.setTransform(r, 0, 0, r, 0, 0); x.fillStyle = `rgb(${BG.map(v => v * 255 | 0)})`; x.fillRect(0, 0, w, h); x.drawImage(E.base, a, b, s, s * AR); x.drawImage(OV, a, b, s, s * AR); const q = `${BG.map(v => v * 255 | 0)}`; for (const [X, Y, w1, h1, dx, dy] of [[a, b, s * .07, s * AR, 1, 0], [a + s, b, -s * .07, s * AR, 1, 0], [a, b, s, s * .06, 0, 1], [a, b + s * AR, s, -s * .06, 0, 1]]) { const g = x.createLinearGradient(X, Y, X + (dx ? w1 : 0), Y + (dy ? h1 : 0)); g.addColorStop(0, `rgba(${q},1)`); g.addColorStop(1, `rgba(${q},0)`); x.fillStyle = g; x.fillRect(X - (dx ? Math.sign(w1) : 0), Y - (dy ? Math.sign(h1) : 0), w1, h1); } }
    for (const m of marks) { const p = E.at(m.u, m.v, m.up || 0); m.el.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(var(--ax,-50%),var(--ay,-100%))`; }
    F.over?.(fx, E);
  }
  function frame(t) { raf = 0; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; let more = 0; if (fl) { const q = Math.min(1, (t - fl.s) / fl.ms), e = q < .5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2; for (const k in fl.b) K[k] = fl.a[k] + (fl.b[k] - fl.a[k]) * e; const f = fl; if (q >= 1) { fl = null; f.done?.(); } more = 1; } if (live && !document.hidden && E.seen !== false) { live(dt, t / 1000); more = 1; } draw(); if (more) E.wake(); }
  E.redraw = () => E.wake();

  E.boot = async b => {
    box = b; cv = document.createElement('canvas'); fxc = document.createElement('canvas'); fxc.className = 'fxc'; fx = fxc.getContext('2d'); box.prepend(cv, fxc);
    const [hi, ci, bi] = await Promise.all([img('a/h.webp'), img('a/clim.webp'), img('a/base.webp')]); E.base = bi; hw = hi.width; hh = hi.height; const a = px(hi), raw = new Uint8Array(hw * hh); HT = new Float32Array(hw * hh); for (let i = 0; i < raw.length; i++) { const v = raw[i] = a[i * 4]; HT[i] = v < 1 ? 0 : ((v - 1) / 254) ** 1.6 * 6400; }
    const c = px(ci), cw = ci.width; TM = []; PM = []; PA = new Float32Array(CW * CH); for (let m = 0; m < 24; m++) { const A = new Float32Array(CW * CH), X = m % 6 * CW, Y = (m / 6 | 0) * CH; for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) { const v = c[((Y + j) * cw + X + i) * 4]; A[j * CW + i] = m < 12 ? v / 255 * 84 - 42 : (v / 255) ** 2 * 700; if (m > 11) PA[j * CW + i] += A[j * CW + i]; } (m < 12 ? TM : PM).push(A); }
    try { gl = window.NO3D ? null : cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' }); if (gl) start(bi, raw); } catch (e) { console.warn(e); gl = null; const n = document.createElement('canvas'); cv.replaceWith(n); cv = n; } if (!gl) box.classList.add('flat');
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); }); M = gl && mat(); E.ready = 1; new ResizeObserver(() => E.wake()).observe(box); new IntersectionObserver(q => { E.seen = q[0].isIntersecting; E.wake(); }).observe(box);
    /* 手指：左右轉動，上下留給網頁捲動；兩指縮放。滑鼠：拖曳轉動和抬頭低頭 */
    const pt = new Map(); let mv = 0, d0 = 0, k0 = 0; box.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; if (F.down?.(e)) return; pt.set(e.pointerId, [e.clientX, e.clientY]); mv = 0; if (pt.size === 2) { const [a, b] = [...pt.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); k0 = K.d; } });
    addEventListener('pointermove', e => { if (F.move?.(e)) return; const p = pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; mv += Math.abs(dx) + Math.abs(dy); pt.set(e.pointerId, [e.clientX, e.clientY]); fl = null; if (pt.size === 2) { const [a, b] = [...pt.values()]; K.d = Math.max(.16, Math.min(1.7, k0 * d0 / Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])))); } else if (gl) { K.y -= dx * .004; if (e.pointerType === 'mouse') K.p = Math.max(.32, Math.min(1.45, K.p + dy * .004)); } else if (e.pointerType === 'mouse') { const s = flat()[0]; K.x -= dx / s; K.z -= dy / s; } E.wake(); });
    const up = e => { F.up?.(e); if (pt.delete(e.pointerId) && mv < 8 && e.type === 'pointerup') { const r = box.getBoundingClientRect(); F.tap?.(...E.pick(e.clientX - r.left, e.clientY - r.top)); } }; addEventListener('pointerup', up); addEventListener('pointercancel', up); E.wake(); return E;
  };
  return E;
})();
