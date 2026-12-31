/* ===== 夜色的立體地圖：歐洲 u、從北極上方看的北半球 n，一次攤開一張 =====
   地形、海底：Terrain Tiles（SRTM、GMTED2010、ETOPO1、GEBCO）；海陸：Natural Earth。雨、氣溫、風：ERA5；海流：HYCOM。
   所有圖層都畫在同一張疊圖上，WebGL 只負責把它貼到真實的地形上。沒有 WebGL 的電腦改用平面版，功能相同。 */
const GEOS = {}; let GEO = null, WD = null;
const EA = (() => {
  let x0, x1, y0, y1, W = 1280, H = 818, AR = .639, L0 = 0, P0 = 0, sP = 0, cP = 1, HM = 6400, DIR = 'a/'; const R = 6371, D = Math.PI / 180, U0 = 34 / 7200000; let UP = U0;
  const un = (lo, la) => { const l = lo * D - L0, p = la * D, k = Math.sqrt(2 / (1 + sP * Math.sin(p) + cP * Math.cos(p) * Math.cos(l))), x = R * k * Math.cos(p) * Math.sin(l), y = R * k * (cP * Math.sin(p) - sP * Math.cos(p) * Math.cos(l)); return [(x - x0) / (x1 - x0), (y1 - y) / (y1 - y0) * AR]; };
  const ll = (u, v) => { const x = x0 + u * (x1 - x0), y = y1 - v / AR * (y1 - y0), r = Math.hypot(x, y) || 1e-9, c = 2 * Math.asin(r / 2 / R); return [(L0 + Math.atan2(x * Math.sin(c), r * cP * Math.cos(c) - y * sP * Math.sin(c))) / D, Math.asin(Math.cos(c) * sP + y * Math.sin(c) * cP / r) / D]; };
  const img = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
  const px = i => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height).data; };
  const E = { un, ll, AR, W, H, ready: 0, rg: '' };
  /* 取樣：高度（公尺）、每月氣溫、每月雨量、年雨量 */
  let hw, hh, HT = null, CW = 160, CH = 102; let KW = 200, KH = 128, DY = null, RM = null, CM = null, DP = null, TM = null, ZM = null, RD = null, TD = null, CO = null, PW = null;
  const bil = (A, w, h, u, v) => { let x = u * w - .5, y = v / AR * h - .5; x = Math.max(0, Math.min(w - 1.001, x)); y = Math.max(0, Math.min(h - 1.001, y)); const i = x | 0, j = y | 0, a = x - i, b = y - j, k = j * w + i; return (A[k] * (1 - a) + A[k + 1] * a) * (1 - b) + (A[k + w] * (1 - a) + A[k + w + 1] * a) * b; };
  const cell = (c, cw, X, Y, w, h, f) => { const A = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) A[j * w + i] = f(c[((Y + j) * cw + X + i) * 4]); return A; };
  E.h = (u, v) => HT ? bil(HT, hw, hh, u, v) : 0; E.height = () => ({ w: hw, h: hh, HT });
  const mon = (i, f) => { const c = px(i); CW = i.width / 4; CH = i.height / 3; return Array.from({ length: 12 }, (_, m) => cell(c, i.width, m % 4 * CW, (m >> 2) * CH, CW, CH, f)); };
  /* 圖還沒到，人已經換到別的地圖，就不要再算 */
  const still = i => { const me = E.rg; return i.then(v => E.rg === me ? v : new Promise(() => { })); };
  E.rain = () => RM ||= still(img(DIR + 'rain.webp')).then(i => RD = mon(i, v => (v / 255) ** 2 * 900));
  E.temp = () => TM ||= still(img(DIR + 'temp.webp')).then(i => TD = mon(i, v => v / 255 * 90 - 45));
  /* 一個地方十二個月的雨和氣溫；要先等 rain()、temp() */
  E.clim = (u, v) => ({ r: RD.map(a => bil(a, CW, CH, u, v)), t: TD.map(a => bil(a, CW, CH, u, v)) });
  E.climOk = () => !!(RD && TD);
  E.kz = () => ZM ||= img(DIR + 'kz.webp').then(i => { const c = px(i), A = new Uint8Array(i.width * i.height); for (let k = 0; k < A.length; k++) A[k] = Math.round(c[k * 4] / (E.rg === 'u' || E.rg === 'w' ? 25 : 20)); return { w: i.width, h: i.height, A }; });
  E.rainAt = (R, m, u, v) => { const a = Math.floor(m) % 12, f = m - Math.floor(m); return bil(R[a], CW, CH, u, v) * (1 - f) + (f ? bil(R[(a + 1) % 12], CW, CH, u, v) * f : 0); };
  /* 海流：公尺／秒，u 往東、v 往北 */
  E.cur = () => CM ||= still(img(DIR + 'cur.webp')).then(i => { const c = px(i), [w, h] = GEO.cur, g = v => { const q = (v - 128) / 127; return Math.abs(q) < .012 ? 0 : Math.sign(q) * q * q * 1.6; }; KW = w; KH = h; return [0, 1].map(k => cell(c, i.width, k * w, 0, w, h, g)); });
  E.curAt = (C, u, v) => [bil(C[0], KW, KH, u, v), bil(C[1], KW, KH, u, v)];
  /* 單格的圖：一月的海溫 sst、2016 年 1 月 24 日的氣溫 day */
  const one = (n, f) => still(img(DIR + n + '.webp')).then(i => { const A = cell(px(i), i.width, 0, 0, i.width, i.height, f), w = i.width, h = i.height; return (u, v) => bil(A, w, h, u, v); });
  E.sst = () => DP ||= one('sst', v => v / 255 * 33 - 3); E.day = () => DY ||= one('day', v => v / 255 * 90 - 50);
  /* 2016 年 1 月 14 到 26 日，每天下午兩點的氣溫，13 格 */
  E.cold = () => CO ||= still(img(DIR + 'cold.webp')).then(i => { const c = px(i), w = i.width / 4, h = Math.round(w * AR), A = Array.from({ length: 13 }, (_, k) => cell(c, i.width, k % 4 * w, (k >> 2) * h, w, h, v => v / 255 * 95 - 55)); return (k, u, v) => bil(A[k], w, h, u, v); });
  /* 太平洋 2015 年 12 月到 2016 年 2 月，每天的風，91 天 */
  E.pw = () => PW ||= still(img(DIR + 'pw.webp')).then(i => { const c = px(i), [w, h, n] = GEO.pw, A = Array.from({ length: n }, (_, k) => [0, 1].map(q => cell(c, i.width, k % 13 * w, (Math.floor(k / 13) * 2 + q) * h, w, h, v => (v - 128) / 5))); return (d, u, v) => { const k = Math.max(0, Math.min(n - 1.001, d)), j = k | 0, f = k - j; return [0, 1].map(q => bil(A[j][q], w, h, u, v) * (1 - f) + bil(A[j + 1][q], w, h, u, v) * f); }; });
  E.rad = (u, v) => Math.hypot(x0 + u * (x1 - x0), y1 - v / AR * (y1 - y0));

  /* ---- 疊圖 ---- */
  const OV = document.createElement('canvas'); const ox = OV.getContext('2d'); let ovNew = 1;
  E.layer = f => { ox.setTransform(1, 0, 0, 1, 0, 0); ox.globalAlpha = 1; ox.clearRect(0, 0, W, H); f?.(ox); ovNew = 1; E.wake(); };
  const tmp = document.createElement('canvas');
  E.field = (x, w, h, f) => { tmp.width = w; tmp.height = h; const q = tmp.getContext('2d'), I = q.createImageData(w, h); for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) { const c = f(i, j, j * w + i); if (c) { I.data[k] = c[0]; I.data[k + 1] = c[1]; I.data[k + 2] = c[2]; I.data[k + 3] = c[3]; } } q.putImageData(I, 0, 0); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(tmp, 0, 0, W, H); };
  /* 等值線：在格點上找通過的線段，接到疊圖上 */
  E.iso = (x, A, w, h, lv) => { x.beginPath(); const X = i => (i + .5) / w * W, Y = j => (j + .5) / h * H; for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const k = j * w + i, a = A[k] - lv, b = A[k + 1] - lv, c = A[k + w + 1] - lv, d = A[k + w] - lv, P = []; if (a * b < 0) P.push([i + a / (a - b), j]); if (b * c < 0) P.push([i + 1, j + b / (b - c)]); if (d * c < 0) P.push([i + d / (d - c), j + 1]); if (a * d < 0) P.push([i, j + a / (a - d)]); for (let q = 0; q + 1 < P.length; q += 2) { x.moveTo(X(P[q][0]), Y(P[q][1])); x.lineTo(X(P[q + 1][0]), Y(P[q + 1][1])); } } x.stroke(); };

  /* ---- 鏡頭 ---- */
  const K = E.K = { x: .46, z: .34, d: 1.1, p: 1, y: 0, e: 1, ox: 0, oy: 0 }; let fl = null, off = [0, 0], M = null, box, cv, gl, fxc, fx, marks = [], raf = 0, last = 0, live = 0, F = {};
  E.off = (a, b) => { off = [a, b]; }; E.hook = F;
  const m4 = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
  const FOV = .6;
  function mat() { const w = box.clientWidth || 1, h = box.clientHeight || 1, f = 1 / Math.tan(FOV / 2), n = .02, g = 8, P = [f * h / w, 0, 0, 0, 0, f, 0, 0, off[0] + K.ox, off[1] + K.oy, (g + n) / (n - g), -1, 0, 0, 2 * g * n / (n - g), 0], cp = Math.cos(K.p), sp = Math.sin(K.p), cy = Math.cos(K.y), sy = Math.sin(K.y), ex = K.x - .5 + K.d * cp * sy, ey = K.d * sp + (K.h || 0), ez = K.z - AR / 2 + K.d * cp * cy, fz = [cp * sy, sp, cp * cy], rx = [cy, 0, -sy], ux = [-sp * sy, cp, -sp * cy];
    const V = [rx[0], ux[0], fz[0], 0, rx[1], ux[1], fz[1], 0, rx[2], ux[2], fz[2], 0, -(rx[0] * ex + rx[1] * ey + rx[2] * ez), -(ux[0] * ex + ux[1] * ey + ux[2] * ez), -(fz[0] * ex + fz[1] * ey + fz[2] * ez), 1]; return m4(P, V); }
  /* 地圖上一點在畫面的位置；up 是離地公尺數 */
  E.at = (u, v, up = 0) => { const w = box.clientWidth, h = box.clientHeight; if (!gl) { const [s, a, b] = flat(); return [a + u * s, b + v * s - up * UP * s * .5, 1]; } const X = u - .5, Z = v - AR / 2, Y = (u > 0 && u < 1 && v > 0 && v < AR ? E.h(u, v) : 0) * UP + up * UP, q = M[3] * X + M[7] * Y + M[11] * Z + M[15]; return [((M[0] * X + M[4] * Y + M[8] * Z + M[12]) / q * .5 + .5) * w, (.5 - (M[1] * X + M[5] * Y + M[9] * Z + M[13]) / q * .5) * h, q]; };
  E.pt = (u, v, up = 0) => { if (!gl) { const [s, a, b] = flat(); return [a + u * s, b + v * s]; } const X = u - .5, Z = v - AR / 2, Y = up * UP, q = M[3] * X + M[7] * Y + M[11] * Z + M[15]; return [((M[0] * X + M[4] * Y + M[8] * Z + M[12]) / q * .5 + .5) * vw, (.5 - (M[1] * X + M[5] * Y + M[9] * Z + M[13]) / q * .5) * vh]; };
  E.pick = (sx, sy) => { if (!gl) { const [s, a, b] = flat(); return [(sx - a) / s, (sy - b) / s]; } let u = K.x, v = K.z; for (let i = 0; i < 14; i++) { const p = E.at(u, v), a = E.at(u + .002, v), b = E.at(u, v + .002), J = [(a[0] - p[0]) / .002, (b[0] - p[0]) / .002, (a[1] - p[1]) / .002, (b[1] - p[1]) / .002], d = J[0] * J[3] - J[1] * J[2] || 1, ex = sx - p[0], ey = sy - p[1]; u += Math.max(-.2, Math.min(.2, (J[3] * ex - J[1] * ey) / d)); v += Math.max(-.2, Math.min(.2, (J[0] * ey - J[2] * ex) / d)); } return [u, v]; };
  const flat = () => { const w = box.clientWidth, h = box.clientHeight, s = Math.min(w * (1 - Math.abs(off[0]) * .5), h / AR) / Math.max(.25, Math.min(1.15, K.d)) * .98; return [s, w / 2 - K.x * s + (off[0] + K.ox) * -w / 2, h / 2 - K.z * s + (off[1] + K.oy) * h / 2]; };
  E.fly = (c, ms = 2000, done) => { for (const k in c) if (!isFinite(c[k])) return; const t = { x: K.x, z: K.z, d: K.d, p: K.p, y: K.y, h: 0, e: K.e, ...c }; if (E.calm || ms < 20) { Object.assign(K, t); fl = null; E.wake(); done?.(); return; } fl = { a: { h: 0, ...K }, b: t, s: performance.now(), ms, done }; E.wake(); };
  E.marks = L => { marks = L; E.wake(); }; E.run = f => { live = f; E.wake(); }; E.wake = () => { if (!raf && E.ready) raf = requestAnimationFrame(frame); };
  E.zoom = k => E.fly({ d: Math.max(.16, Math.min(1.7, K.d * k)) }, 450);

  /* ---- WebGL ---- */
  let pr, U, nI, wall, wN = 0, cut = null, tex = {};
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const VS = `#version 300 es
precision highp float;in vec4 a;uniform mat4 M;uniform sampler2D T;uniform float up,ar,hm;out vec2 u;out float hh;out float wl;out vec2 wp;
void main(){vec3 p;if(a.w<.5){u=a.xy;float t=texture(T,vec2(u.x,u.y)).r*255.;hh=t<1.?0.:pow(max(t-1.,0.)/254.,1.6)*hm;p=vec3(u.x-.5,hh*up,(u.y-.5)*ar);wl=0.;wp=p.xz;}else{u=vec2(a.z,0.);hh=a.y;p=vec3(a.x,0.,0.);wl=1.;}gl_Position=M*vec4(p,1.);}`;
  const FS = `#version 300 es
precision highp float;in vec2 u;in float hh;in vec2 wp;uniform sampler2D B,O;uniform float mixo,seaDim;uniform vec3 bg,cut,tint;uniform float cutOn;out vec4 c;
void main(){if(cutOn>.5&&dot(cut.xy,wp)>cut.z)discard;vec3 b=texture(B,u).rgb;float g=dot(b,vec3(.3,.59,.11));b=mix(vec3(g),b,.94)*tint;vec4 o=texture(O,u);float gm=dot(textureLod(B,u,4.5).rgb,vec3(.3,.59,.11));float f=clamp(g/max(gm,.05),.55,1.55);b=b*(1.-o.a*mixo)+o.rgb*mixo*mix(1.,f,.8);
vec2 e=smoothstep(vec2(0.),vec2(.07,.09),u)*smoothstep(vec2(0.),vec2(.07,.09),1.-u);float k=e.x*e.y;c=vec4(mix(bg,b,k),1.);}`;
  const VW = `#version 300 es
precision highp float;in vec3 a;in vec2 b;uniform mat4 M;uniform float up;out vec2 s;void main(){s=b;gl_Position=M*vec4(a.x,a.y*up,a.z,1.);}`;
  const FW = `#version 300 es
precision highp float;in vec2 s;out vec4 c;void main(){float h=s.x,t=s.y;float y=mix(-900.,t,h);vec3 e=mix(vec3(.45,.38,.32),vec3(.72,.62,.50),clamp((y+900.)/5600.,0.,1.));float l=sin(y*.018+sin(t*.0012)*2.)*.5+.5;e*=.93+.10*smoothstep(.35,.75,l);if(t-y<70.+t*.012)e=vec3(.33,.30,.25);if(y<0.)e=mix(e,vec3(.50,.47,.43),.55);c=vec4(e,1.);}`;
  const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw gl.getProgramInfoLog(p); return p; };
  const mkT = (n, src, o = {}) => { if (tex[n]) gl.deleteTexture(tex[n]); const t = tex[n] = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + { T: 0, B: 1, O: 2 }[n]); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, n === 'O'); if (o.raw) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, o.w, o.h, 0, gl.RED, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, o.mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); if (o.mip) { gl.generateMipmap(gl.TEXTURE_2D); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); } };
  function start(base, raw) {
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); if (!pr) { pr = prog(VS, FS); wall = prog(VW, FW); const q = {}; U = n => q[n] ||= gl.getUniformLocation(pr, n); }
    const nx = Math.round((innerWidth < 700 ? 200 : 320) * (AR > .8 ? .78 : 1)), ny = Math.round(nx * AR), v = new Float32Array((nx + 1) * (ny + 1) * 4), ix = new Uint32Array(nx * ny * 6); let k = 0; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++, k += 4) { v[k] = i / nx; v[k + 1] = j / ny; } k = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; ix.set([a, b, a + 1, a + 1, b, b + 1], k); k += 6; } nI = ix.length;
    if (E.vao) { gl.deleteVertexArray(E.vao); E.bf.forEach(b => gl.deleteBuffer(b)); } E.bf = [gl.createBuffer(), gl.createBuffer()]; E.vao = gl.createVertexArray(); gl.bindVertexArray(E.vao); gl.bindBuffer(gl.ARRAY_BUFFER, E.bf[0]); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, E.bf[1]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    if (!E.va2) { E.va2 = gl.createVertexArray(); gl.bindVertexArray(E.va2); E.wb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, E.wb); const a = gl.getAttribLocation(wall, 'a'), b = gl.getAttribLocation(wall, 'b'); gl.enableVertexAttribArray(a); gl.enableVertexAttribArray(b); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(b, 2, gl.FLOAT, false, 20, 12); } gl.bindVertexArray(null);
    mkT('T', raw, { raw: 1, w: hw, h: hh }); mkT('B', base, { mip: 1 }); mkT('O', OV); gl.enable(gl.DEPTH_TEST); gl.clearColor(...BG, 1);
  }
  const BG = E.bg = [.0549, .098, .1412]; E.tint = [1, 1, 1];
  /* 沿著 A、B 切開；null 是合起來 */
  E.cut = (A, B) => { cut = null; if (A && gl) { const N = 420, dx = B[0] - A[0], dz = B[1] - A[1], n = Math.hypot(dx, dz) || 1, ex = [A[0] - dx / n * 2, A[1] - dz / n * 2]; let nx = -dz / n, nz = dx / n; if (nz < 0) { nx = -nx; nz = -nz; } const v = []; let t0 = 0, t1 = 0; const P = []; for (let i = 0; i <= N; i++) { const t = i / N, u = A[0] + dx * t, w = A[1] + dz * t, h = E.h(u, w); v.push(u - .5, h, w - AR / 2, 1, h, u - .5, -900, w - AR / 2, 0, h); } wN = (N + 1) * 2; gl.bindBuffer(gl.ARRAY_BUFFER, E.wb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); cut = [nx, nz, nx * (A[0] - .5) + nz * (A[1] - AR / 2)]; } E.wake(); };
  let vw = 1, vh = 1;
  /* 地名不要疊在一起：疊到了就換到點的上下左右，還是擠就先收起小字，最後才藏起名字、留下點。鏡頭飛的時候先照終點排好 */
  let tk = '', tp = '', tf = 0;
  document.fonts?.addEventListener?.('loadingdone', () => { tf++; E.wake(); });
  const SIDE = { top: (x, y, w, h) => [x - w / 2, y - 9 - h], rt: (x, y, w, h) => [x + 12, y - h / 2], lt: (x, y, w, h) => [x - 12 - w, y - h / 2], bt: (x, y, w, h) => [x - w / 2, y + 9] };
  const MOVE = [[0, 0], [0, -14], [0, 14], [0, -26], [0, 26], [.4, 0], [-.4, 0], [.4, -18], [-.4, -18], [.4, 18], [-.4, 18], [0, -40], [0, 40]];
  function tidy() {
    const T = fl ? { ...K, ...fl.b } : K, k = [T.x, T.z, T.d, T.p, T.y, T.e, T.ox, T.oy].map(v => (v || 0).toFixed(4)).join(), q = [k, vw, vh, tf, marks.length, marks[0].el.textContent].join('|') + (marks.id ||= Math.random());
    if (q === tk) return; const same = tp === k; tp = k; if (!same && !fl && tk.endsWith(marks.id)) { E.wake(); return; } tk = q;
    const sv = { ...K }; Object.assign(K, T); UP = U0 * K.e; if (gl) M = mat(); const P = marks.map(m => E.at(m.u, m.v, m.up || 0)); Object.assign(K, sv); UP = U0 * K.e; if (gl) M = mat();
    const o = box.getBoundingClientRect(), st = box.closest('.stage') || box, B = []; for (const [c, w] of [['.pin', 1.2], ['.wt', 1.2], ['.cap', .9], ['.lg', .9], ['.zoom', .6]]) for (const e of st.querySelectorAll(c)) { const b = e.getBoundingClientRect(); if (b.width && b.height && getComputedStyle(e).visibility !== 'hidden') { let [l, t, r1, b1] = [b.left - o.left, b.top - o.top, b.right - o.left, b.bottom - o.top]; if (c === '.cap') { const g = document.createRange(); g.selectNodeContents(e); const z = g.getBoundingClientRect(); r1 = z.right - o.left; } B.push([l - 2, t - 2, r1 + 2, b1 + 2, w]); } }
    const cut2 = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1])), rank = m => m.el.classList.contains('me') ? 0 : m.cl.includes('hot') ? 1 : m.fr ? 3 : 2, put = [];
    for (const m of marks) { m.cl ||= m.el.className.split(/\s+/); m.fr = m.cl.some(c => c === 'area' || c === 'sea' || c === 'cur'); m.own = ['rt', 'lt'].find(c => m.cl.includes(c)) || 'top'; m.el.classList.remove('ns', 'hd'); const b = m.el.querySelector('b'), z = m.el.querySelector('small'); m.sz = [b?.offsetWidth || 0, b?.offsetHeight || 0, z?.offsetWidth || 0, z?.offsetHeight || 0]; }
    const dots = marks.map((m, i) => m.fr ? null : [P[i][0] - 6, P[i][1] - 6, P[i][0] + 6, P[i][1] + 6, 1.4, i]).filter(Boolean);
    marks.map((m, i) => i).sort((a, b) => rank(marks[a]) - rank(marks[b]) || a - b).forEach(i => { const m = marks[i], [x, y] = P[i], [bw, bh, zw, zh] = m.sz; if (!bw || x < -60 || y < -40 || x > vw + 60 || y > vh + 40) return;
      const cost = R1 => { const a = (R1[2] - R1[0]) * (R1[3] - R1[1]); let c = 0; for (const b of B) c += cut2(R1, b) * b[4]; for (const b of put) c += cut2(R1, b) * 1.3; for (const b of dots) if (b[5] !== i) c += cut2(R1, b) * b[4]; const ins = Math.max(0, Math.min(R1[2], vw - 3) - Math.max(R1[0], 3)) * Math.max(0, Math.min(R1[3], vh - 2) - Math.max(R1[1], 2)); return (c + (a - ins) * 1.5) / a; };
      const best = (w, h) => { let z = null; const L = m.fr ? MOVE.map(([dx, dy]) => [null, x + (Math.abs(dx) < 1 ? dx * w : dx) - w / 2, y + dy - h / 2, (Math.abs(dx) < 1 ? dx * w : dx), dy]) : [m.own, ...['top', 'rt', 'lt', 'bt'].filter(s => s !== m.own)].map(s => [s, ...SIDE[s](x, y, w, h), 0, 0]); L.forEach(([s, l, t, dx, dy], n) => { const R1 = [l, t, l + w, t + h], c = cost(R1) + n * .012; if (!z || c < z.c - 1e-6) z = { c, s, R1, dx, dy }; }); return z; };
      let z = best(Math.max(bw, zw), bh + zh), top = rank(m) === 0; if (z.c > .22 && zh && !top) { const y2 = best(bw, bh); if (y2.c < z.c * .6) { z = y2; m.el.classList.add('ns'); } } if (z.c > .42 && !top) { m.el.classList.add('hd'); return; }
      m.dx = z.dx; m.dy = z.dy; if (z.s) { m.el.classList.remove('rt', 'lt', 'bt'); if (z.s !== 'top') m.el.classList.add(z.s); } put.push([z.R1[0] - 2, z.R1[1], z.R1[2] + 2, z.R1[3]]); });
  }
  function draw() {
    vw = box.clientWidth; vh = box.clientHeight;
    UP = U0 * K.e;
    const r = Math.min(innerWidth < 700 ? 1.6 : 1.5, devicePixelRatio || 1), w = Math.round(box.clientWidth * r), h = Math.round(box.clientHeight * r); if (!w || !h) return;
    if (fxc.width !== w || fxc.height !== h) { fxc.width = w; fxc.height = h; } fx.setTransform(1, 0, 0, 1, 0, 0); fx.clearRect(0, 0, w, h); fx.setTransform(r, 0, 0, r, 0, 0);
    if (gl) { if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } M = mat(); gl.viewport(0, 0, w, h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (ovNew) { gl.activeTexture(gl.TEXTURE2); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, OV); ovNew = 0; }
      gl.useProgram(pr); gl.bindVertexArray(E.vao); gl.uniformMatrix4fv(U('M'), false, M); gl.uniform1i(U('T'), 0); gl.uniform1i(U('B'), 1); gl.uniform1i(U('O'), 2); gl.uniform1f(U('up'), UP); gl.uniform1f(U('ar'), AR); gl.uniform1f(U('hm'), HM); gl.uniform1f(U('mixo'), 1); gl.uniform3fv(U('bg'), BG); gl.uniform3fv(U('tint'), E.tint); gl.uniform1f(U('cutOn'), cut ? 1 : 0); gl.uniform3fv(U('cut'), cut || [0, 0, 0]); gl.drawElements(gl.TRIANGLES, nI, gl.UNSIGNED_INT, 0);
      if (cut) { gl.useProgram(wall); gl.bindVertexArray(E.va2); gl.uniformMatrix4fv(gl.getUniformLocation(wall, 'M'), false, M); gl.uniform1f(gl.getUniformLocation(wall, 'up'), UP); gl.drawArrays(gl.TRIANGLE_STRIP, 0, wN); } gl.bindVertexArray(null);
    } else { const [s, a, b] = flat(), x = cv.getContext('2d'); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } x.setTransform(r, 0, 0, r, 0, 0); x.fillStyle = `rgb(${BG.map(v => v * 255 | 0)})`; x.fillRect(0, 0, w, h); x.drawImage(E.base, a, b, s, s * AR); x.drawImage(OV, a, b, s, s * AR); const q = `${BG.map(v => v * 255 | 0)}`; for (const [X, Y, w1, h1, dx, dy] of [[a, b, s * .07, s * AR, 1, 0], [a + s, b, -s * .07, s * AR, 1, 0], [a, b, s, s * .06, 0, 1], [a, b + s * AR, s, -s * .06, 0, 1]]) { const g = x.createLinearGradient(X, Y, X + (dx ? w1 : 0), Y + (dy ? h1 : 0)); g.addColorStop(0, `rgba(${q},1)`); g.addColorStop(1, `rgba(${q},0)`); x.fillStyle = g; x.fillRect(X - (dx ? Math.sign(w1) : 0), Y - (dy ? Math.sign(h1) : 0), w1, h1); } }
    if (marks.length) tidy();
    for (const m of marks) { const p = E.at(m.u, m.v, m.up || 0); m.el.style.transform = `translate(${(p[0] + (m.dx || 0)).toFixed(1)}px,${(p[1] + (m.dy || 0)).toFixed(1)}px) translate(var(--ax,-50%),var(--ay,-100%))`; }
    F.over?.(fx, E);
  }
  function frame(t) { raf = 0; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; let more = 0; if (fl) { const q = Math.min(1, (t - fl.s) / fl.ms), e = q < .5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2; for (const k in fl.b) K[k] = fl.a[k] + (fl.b[k] - fl.a[k]) * e; const f = fl; if (q >= 1) { fl = null; f.done?.(); } more = 1; } if (live && !document.hidden && E.seen !== false) { live(dt, t / 1000); more = 1; } draw(); if (more) E.wake(); }
  E.redraw = () => E.wake();

  /* 換一張地圖：投影馬上換，圖檔等要看的時候才載 */
  const VQ = (document.currentScript?.src.match(/\?v=\w+$/) || [''])[0]; /* 版本號跟著 ea.js 自己的，更新後不會拿到舊檔 */
  const js = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u + VQ; s.onload = ok; s.onerror = no; document.head.append(s); }), got = {}; E.js = js;
  E.geo = k => got[k] ||= Promise.all([`a/${k}/geo.js`, ...(k === 'u' ? ['a/u/hi.js'] : [])].map(js)).catch(e => { delete got[k]; throw e; });
  E.use = async k => { if (E.rg === k) return; await E.geo(k); if (E.rg === k) return; GEO = GEOS[k]; ({ x0, x1, y0, y1, W, H } = GEO); HM = GEO.hm; AR = (y1 - y0) / (x1 - x0); L0 = GEO.L0 * D; P0 = GEO.P0 * D; sP = Math.sin(P0); cP = Math.cos(P0); DIR = `a/${k}/`; Object.assign(E, { rg: k, AR, W, H, ready: 0 }); CO = PW = RM = CM = DP = DY = TM = ZM = RD = TD = HT = cut = fl = null; live = 0; marks = []; F.tap = F.over = null; OV.width = W; OV.height = H; ovNew = 1; E.onuse?.(); };
  let setup = 0;
  E.boot = async b => { const me = E.rg;
    if (!setup) { setup = 1; box = b; cv = document.createElement('canvas'); fxc = document.createElement('canvas'); fxc.className = 'fxc'; fx = fxc.getContext('2d'); box.prepend(cv, fxc); try { gl = window.NO3D ? null : cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' }); } catch (e) { gl = null; } events(); }
    const [hi, bi] = await Promise.all([img(DIR + 'h.webp'), img(DIR + (innerWidth * (devicePixelRatio || 1) < 1100 ? 'base_s.webp' : 'base.webp'))]); if (E.rg !== me) return; E.base = bi; hw = hi.width; hh = hi.height; const a = px(hi), raw = new Uint8Array(hw * hh); HT = new Float32Array(hw * hh); for (let i = 0; i < raw.length; i++) { const v = raw[i] = a[i * 4]; HT[i] = v < 1 ? 0 : ((v - 1) / 254) ** 1.6 * HM; }
    try { if (gl) start(bi, raw); } catch (e) { console.warn(e); gl = null; const n = document.createElement('canvas'); cv.replaceWith(n); cv = n; } if (!gl) box.classList.add('flat');
    M = gl && mat(); E.ready = 1; ovNew = 1; E.wake(); return E; };
  function events() { cv.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); }); new ResizeObserver(() => E.wake()).observe(box); new IntersectionObserver(q => { E.seen = q[0].isIntersecting; E.wake(); }).observe(box);
    /* 手指：左右轉動，上下留給網頁捲動；兩指縮放。滑鼠：拖曳轉動和抬頭低頭 */
    const pt = new Map(); let mv = 0, d0 = 0, k0 = 0; box.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; if (F.down?.(e)) return; pt.set(e.pointerId, [e.clientX, e.clientY]); mv = 0; if (pt.size === 2) { const [a, b] = [...pt.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); k0 = K.d; } });
    addEventListener('pointermove', e => { if (F.move?.(e)) return; const p = pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; mv += Math.abs(dx) + Math.abs(dy); pt.set(e.pointerId, [e.clientX, e.clientY]); fl = null; if (pt.size === 2) { const [a, b] = [...pt.values()]; K.d = Math.max(.16, Math.min(1.7, k0 * d0 / Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])))); } else if (gl) { K.y -= dx * .004; if (e.pointerType === 'mouse') K.p = Math.max(.32, Math.min(1.45, K.p + dy * .004)); } else if (e.pointerType === 'mouse') { const s = flat()[0]; K.x -= dx / s; K.z -= dy / s; } E.wake(); });
    const up = e => { F.up?.(e); if (pt.delete(e.pointerId) && mv < 8 && e.type === 'pointerup') { const r = box.getBoundingClientRect(); F.tap?.(...E.pick(e.clientX - r.left, e.clientY - r.top)); } }; addEventListener('pointerup', up); addEventListener('pointercancel', up); }
  return E;
})();
