/* ===== 共用：狀態、3D 臺灣、鏡頭 ===== */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('main'), stage = $('.stage'), fx = $('.fx'), cap = $('.cap');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let KEY = 'mz-geo7b'; const ST = {}; try { Object.assign(ST, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
ST.L ||= {}; ST.bad ||= []; const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} self.saved?.(); };
const LS = {}, G = (lo, la) => TW.un(...TW.ll(lo, la));
let L = null, S = null, N = 0; // 目前這一課
const slot = n => { const s = ST.L[n] ||= {}; s.n ||= {}; s.lv ||= 1; s.lamps ||= []; return s; };
const star = n => (ST.L[n] || {}).star, stars = () => [1, 2, 3, 4, 5, 6].filter(star);
const mix = a => a.map((t, i) => [Math.random(), t, i]).sort((x, y) => x[0] - y[0]), shuf = a => mix(a).map(x => x[1]);
const word = h => h.replace(/\[([^\]<>]+)\]/g, '<button class="word">$1</button>'), CN = ['一', '二', '三', '四', '五', '六'];
const HM = [46.5, 93.4];

let T = null, off = [0, 0], glow = [], topping = false, cur = '', flying = 0, bars3 = null;
const uv = m => TW.pc(...m.at);
function marks(list) { const layer = $('.mks'); layer.innerHTML = ''; const K = list.map(m => { const el = document.createElement(m.on !== undefined ? 'button' : 'div'), [x, z] = uv(m); el.className = 'dl ' + (m.c || ''); el.innerHTML = `<b>${m.t}</b>${m.s ? `<small>${m.s}</small>` : ''}`; if (m.on !== undefined) el.dataset.pin = m.on; layer.append(el); return { x, z, el, far: m.far, lift: m.lift ?? (m.c === 'geo' ? .002 : .008) }; }); T?.marks(K); T?.redraw(); if (L && typeof WP !== 'undefined') WP.link(layer, WP.on); }
const small = () => stage.clientHeight < 450;
const camOf = c => { const [x, z] = TW.pc(c[0], c[1]); return { x, z, d: Math.max(.2, T.full().d * (small() ? 1.16 : 1) * (c[2] === 1 ? 1 : 1.12) / c[2]), p: c[3] ?? .95, y: c[4] ?? 0 }; };
const pin = (t, at, s, c) => ({ t, at, s, c }), me = c => pin('滿州', HM, '', c);
/* day 白天、night 有燈的夜、dim 燈很暗、put 沒開燈 */
const view = (cls, c, p = [], t = '', ms = 2200) => { stage.className = 'stage ' + cls; cap.textContent = t; glow = cls.includes('day') ? [] : [HM]; bars3 = null; if (T) T.mist = 1; T?.things?.([]); off = [0, 0]; if (!T) return; T.layers(cls.includes('day') ? {} : { nt: 1, li: cls.includes('put') ? 0 : cls.includes('dim') ? .16 : 1 }); marks(p); T.fly(camOf(c), ms); };
const TW1 = [50, 50.5, .94, .95, -.12], HOME = [47, 88, 3.3, .46, .35];
const sound = 0;

/* ===== 全螢幕的一幕：開場、燈亮、結局 ===== */
let cineDone = null;
function cine(lines, o, done) {
  document.body.classList.add('cine'); cineDone = done; $('.wz').hidden = true; view(o.cls, o.cam, o.pins || [], '', o.ms || 5200); glow = o.glow || glow; const b = $('#cine'); b.hidden = false;
  b.innerHTML = `<div>${lines.map((t, i) => `<p style="--i:${i}">${t}</p>`).join('')}<div class="row" style="--i:${lines.length}"><button class="go" data-cine>${o.btn || '繼續'}</button></div></div>${o.skip ? '<button class="skip" data-cine>跳過</button>' : ''}`; setTimeout(() => T?.redraw(), 60);
}
function cineEnd() { const b = $('#cine'); b.hidden = true; b.innerHTML = ''; document.body.classList.remove('cine'); $('.wz').hidden = false; const d = cineDone; cineDone = null; d?.(); }

/* 沒有 WebGL 的電腦：改用平面地圖，活動照樣能做 */
async function flatTW(box, o) {
  const D = await TW.land(), N = 768, cv = document.createElement('canvas'), x = cv.getContext('2d'); let M = o.marks, li = 0, nt = 0; box.prepend(cv); box.classList.add('flat');
  const mk = f => { const c = document.createElement('canvas'); c.width = c.height = N; const q = c.getContext('2d'), I = q.createImageData(N, N); for (let i = 0; i < N * N; i++) I.data.set(f(i), i * 4); q.putImageData(I, 0, 0); return c; };
  const base = mk(i => { const h = D.h[i], s = Math.max(.5, Math.min(1.3, 1 + ((D.h[i + 1] || 0) - (D.h[i - 1] || 0) + (D.h[i + N] || 0) - (D.h[i - N] || 0)) * 4)); return h < 0 ? [150, 175, 174, 255] : (h < .03 ? [178, 178, 140] : h < .5 ? [112, 126, 92] : [160, 152, 138]).map(v => v * s).concat(255); }), lamp = mk(i => [255, 205, 130, D.li[i * 4] * (D.h[i] > 0)]);
  const k = () => { const w = box.clientWidth, h = box.clientHeight, s = Math.min(h / .84, w / .40) * (topping ? .86 : 1); return [s, w / 2 - .5 * s - off[0] * w / 2, h / 2 - .49 * s + off[1] * h / 2, w, h]; }, at = (u, v, up = 0) => { const [s, a, b] = k(); return [a + u * s, b + v * s - up * s * .8, false]; };
  const api = { K: {}, D, at, full: () => ({ d: 1 }), layers(v) { nt = v.nt || 0; li = v.li || 0; api.redraw(); }, marks(L) { M = L; }, fly(c, ms, f) { api.redraw(); f?.(); }, idle() {}, zoom() {}, wake() {}, redraw() { requestAnimationFrame(() => { const [s, a, b, w, h] = k(), r = Math.min(2, devicePixelRatio || 1); cv.width = w * r; cv.height = h * r; x.scale(r, r); x.fillStyle = 'rgb(150,175,174)'; x.fillRect(0, 0, w, h); x.drawImage(base, a, b, s, s); if (nt) { x.fillStyle = 'rgba(13,20,31,.78)'; x.fillRect(0, 0, w, h); x.globalAlpha = li; x.drawImage(lamp, a, b, s, s); x.globalAlpha = 1; } for (const m of M) { const p = at(m.x, m.z); m.el.style.transform = `translate(${p[0]}px,${p[1] - 14}px) translate(-50%,-100%)`; } o.frame(api); }); } };
  box.addEventListener('click', e => { if (e.target !== cv) return; const q = cv.getBoundingClientRect(), [s, a, b] = k(); o.tap(null, [(e.clientX - q.left - a) / s, (e.clientY - q.top - b) / s]); }); new ResizeObserver(api.redraw).observe(box); return api;
}
let tapMap = null; // 點地圖時要做的事
const opt = { marks: [], show: (m, K) => !m.far || K.d < .8, off: () => off, scrolls: () => !topping, lamps: () => glow.map(g => TW.pc(g[0], g[1])), tap(b, q, K, x, y) { if (q) tapMap?.(...TW.un(...q), x, y); }, lost() { location.reload(); },
  frame(t) { $$('[data-at]', fx).forEach(e => { const p = t.at(...TW.pc(...e.dataset.at.split(',').map(Number))); e.style.transform = `translate(${p[0]}px,${p[1]}px) translate(-50%,-50%)`; });
    if (bars3) { const s = $('.cols', fx); if (s) s.innerHTML = bars3.map(b => { const [u, v] = TW.pc(...b.at), p = t.at(u, v), q = t.at(u, v, b.h); return `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="${b.col}"/>`; }).join(''); } } };
function zoomBy(k) { if (k === 'night') { night = night ? 0 : 1; stage.classList.toggle('night', !!night); T?.layers(night ? { nt: 1, li: 1 } : {}); $$('[data-z=night]').forEach(b => b.textContent = night ? '看白天' : '看夜晚'); return; } if (k === 'all') return topping ? coverView() : reView(); T?.zoom(k === 'in' ? .75 : 1.33); }
