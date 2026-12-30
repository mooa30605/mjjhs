/* ===== 詞和圖互相指：點課文裡有虛線的詞，旁邊的圖會換成這個詞；圖上的詞也能點 ===== */
const WP = (() => {
  const C = { ink: '#2B3235', soft: '#6A716C', paper: '#F6F3EB', rust: '#8F4330', teal: '#3F6B72', sea: '#A9C2C2', deep: '#5E8790', green: '#8A9A72', leaf: '#5F7450', ochre: '#C39A55', tan: '#DCCBA6', earth: '#B79A78', brown: '#8C6B4E', snow: '#EEF0EC', sky: '#DDE4E0', blue: '#4A7F96', grey: '#A6AAA2', skin: '#D6B18E' };
  const f1 = v => Math.round(v * 10) / 10;
  const sm = p => { let d = `M${f1(p[0][0])} ${f1(p[0][1])}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c; d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; } return d; };
  const P = (d, f = 'none', s = 'none', w = 1.6, x = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
  const R = (x, y, w, h, f = 'none', s = 'none', r = 0, k = 1.4) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${k}"/>`;
  const O = (x, y, r, f = 'none', s = 'none', k = 1.6, ry) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${r}" ry="${ry || r}" fill="${f}" stroke="${s}" stroke-width="${k}"/>`;
  const g = (x, y, s, b) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${b}</g>`;
  /* 字：t 一般、h 重點（粗）、l 有底框，放在圖上也看得清楚 */
  const t = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${o.z || 18}" text-anchor="${o.a || 'middle'}" fill="${o.c || C.ink}"${o.h ? ' class="h"' : ''}>${s}</text>`;
  const h = (x, y, s, o = {}) => t(x, y, s, { z: 21, c: C.rust, h: 1, ...o });
  const wd = (s, z) => [...s].reduce((a, c) => a + (c.charCodeAt() > 255 ? z : z * .56), 0);
  const l = (x, y, s, o = {}) => { const z = o.z || 18, w = wd(s, z) + 16, a = o.a || 'middle', X = a === 'start' ? x : a === 'end' ? x - w : x - w / 2; return R(X, y - z - 1, w, z + 9, o.on ? C.rust : '#F6F3EBEE', 'none', 3) + t(X + w / 2, y, s, { z, c: o.on ? '#FFFDF6' : o.c || C.ink, h: o.on || o.h }); };
  /* 箭頭：愈粗愈強 */
  const ar = (p, c = C.rust, w = 6, o = {}) => { const n = p.length, [x, y] = p[n - 1], q = p.length > 2 ? p[n - 2] : p[0], a = Math.atan2(y - q[1], x - q[0]) + (o.t || 0), L = w * 2 + 6, B = [x - Math.cos(a) * L * .8, y - Math.sin(a) * L * .8], e = p.slice(0, -1).concat([B]); return P(sm(e), 'none', '#F6F3EBCC', w + 4) + P(sm(e), 'none', c, w, o.d ? `stroke-dasharray="${o.d}"` : '') + `<path d="M${f1(x)} ${f1(y)}L${f1(x - Math.cos(a - .48) * L)} ${f1(y - Math.sin(a - .48) * L)}L${f1(x - Math.cos(a + .48) * L)} ${f1(y - Math.sin(a + .48) * L)}Z" fill="${c}" stroke="#F6F3EBCC" stroke-width="1.5" paint-order="stroke"/>`; };
  const ln = (x1, y1, x2, y2, c = C.ink, w = 1.6, d) => `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" fill="none" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''} stroke-linecap="round"/>`;
  /* 量長度用的線 */
  const dim = (x1, y1, x2, y2, c = C.ink) => { const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, u = Math.cos(a) * 6, v = Math.sin(a) * 6; return ln(x1, y1, x2, y2, c, 2) + ln(x1 - u, y1 - v, x1 + u, y1 + v, c, 2) + ln(x2 - u, y2 - v, x2 + u, y2 + v, c, 2); };
  const gnd = (p, f = C.green, b = 300, s = 'none', w) => P(sm(p) + `L${p[p.length - 1][0]} ${b}L${p[0][0]} ${b}Z`, f, s, w);
  const bg = (f = C.sky) => R(0, 0, 480, 300, f);
  /* 小圖件：座標都是腳底中間 */
  const man = (x, y, s = 1, c = C.teal, o = {}) => g(x, y, s, P('M-5 0L-4 -22M5 0L4 -22', 'none', C.ink, 5) + P(o.sk ? 'M-9 -44Q0 -50 9 -44L13 -14H-13Z' : 'M-9 -44Q0 -50 9 -44L8 -20H-8Z', c) + P(`M-9 -42L-13 -25M9 -42L${o.up ? '17 -56' : '13 -25'}`, 'none', c, 4.4) + O(0, -55, 7.6, C.skin) + P('M-8 -56Q-8 -65 0 -65Q8 -65 8 -56Q3 -61 -8 -56Z', o.old ? '#C9CCC6' : '#33302E') + (o.old ? P('M15 0V-26Q15 -31 10 -30', 'none', C.brown, 2.4) : '') + (o.bag ? R(13, -13, 13, 13, C.brown, 'none', 2) : '') + (o.hat ? P('M-13 -59H13L0 -70Z', C.ochre) : '') + (o.cap ? P('M-9 -60Q0 -73 9 -60Z', C.ochre) : ''));
  const kid = (x, y, s = 1, c = C.ochre) => man(x, y, s * .62, c);
  const home = (x, y, s = 1, c = C.paper, r = C.brown) => g(x, y, s, R(-20, -26, 40, 26, c, C.ink, 0, 1.2) + P('M-26 -25L0 -46L26 -25Z', r, C.ink, 1.2) + R(-5, -16, 10, 16, C.brown));
  const tower = (x, y, s = 1, hh = 90, c = '#C9CEC6') => g(x, y, s, R(-15, -hh, 30, hh, c, C.ink, 0, 1.1) + Array.from({ length: (hh - 14) / 13 | 0 }, (_, i) => R(-10, -hh + 8 + i * 13, 7, 6, '#77868A') + R(3, -hh + 8 + i * 13, 7, 6, '#77868A')).join(''));
  const fac = (x, y, s = 1, c = '#C8BFAE', o = {}) => g(x, y, s, (o.no ? '' : P('M22 -74Q30 -86 24 -94Q36 -96 34 -108', 'none', '#9BA19C', 5)) + R(17, -70, 11, 44, C.brown, C.ink, 0, 1) + P('M-36 0V-32L-18 -44V-32L0 -44V-32L18 -44V-32H36V0Z', c, C.ink, 1.2) + [-26, -8, 10].map(q => R(q, -20, 11, 9, '#77868A')).join(''));
  const shop = (x, y, s = 1, c = C.rust) => g(x, y, s, R(-24, -40, 48, 40, C.paper, C.ink, 0, 1.2) + P('M-28 -30L-24 -44H24L28 -30Z', c, C.ink, 1.2) + R(-18, -24, 20, 15, C.sky, C.ink, 0, 1) + R(7, -25, 12, 25, C.brown));
  const tree = (x, y, s = 1, c = C.leaf) => g(x, y, s, P('M0 0V-14', 'none', C.brown, 4) + P('M0 -52Q18 -34 12 -14Q0 -8 -12 -14Q-18 -34 0 -52Z', c));
  const rice = (x, y, w = 80, n = 6, c = C.green, hh = 14) => Array.from({ length: n }, (_, i) => P(`M${f1(x + (i + .5) * w / n)} ${y}q-4 -${hh * .6} -6 -${hh}m6 ${hh}q0 -${hh * .7} 1 -${hh + 3}m-1 ${hh + 3}q4 -${hh * .6} 7 -${hh - 2}`, 'none', c, 2)).join('');
  const ship = (x, y, s = 1, c = C.rust, o = {}) => g(x, y, s, (o.f ? '' : [C.ochre, C.teal, C.grey, C.ochre].map((k, i) => R(-34 + i * 15, -24, 14, 10, k) + (i % 3 ? R(-34 + i * 15, -34, 14, 10, C.brown) : '')).join('')) + R(28, -38, 12, 24, C.paper, C.ink, 0, 1) + P('M-50 -14H50L42 0H-42Z', c, C.ink, 1.2) + (o.f ? P('M-6 -14V-48L-30 -18', 'none', C.ink, 1.8) : ''));
  const truck = (x, y, s = 1, c = C.teal) => g(x, y, s, R(-28, -28, 36, 23, c, C.ink, 1, 1.1) + P('M9 -22H21L28 -13V-5H9Z', C.paper, C.ink, 1.1) + O(-17, -4, 5, C.ink) + O(18, -4, 5, C.ink));
  const plane = (x, y, s = 1, a = 0, c = C.paper) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${P('M34 0Q30 -5 20 -5H6L-8 -26H-15L-8 -5H-22L-29 -13H-34L-30 0L-34 13H-29L-22 5H-8L-15 26H-8L6 5H20Q30 5 34 0Z', c, C.ink, 1.3)}</g>`;
  const fish = (x, y, s = 1, c = C.blue) => g(x, y, s, P('M-14 0Q0 -12 14 0Q0 12 -14 0ZM-12 0L-24 -8V8Z', c) + O(7, -2, 1.6, C.paper));
  const cow = (x, y, s = 1, c = '#F4F1E8') => g(x, y, s, P('M-18 0V-14M-10 0V-14M12 0V-14M19 0V-14', 'none', C.ink, 4) + P('M-24 -34Q0 -40 24 -34L27 -42L38 -38L40 -26L28 -22L22 -11H-22Q-28 -20 -24 -34Z', c, C.ink, 1.3) + P('M-14 -36Q-4 -38 -2 -28Q-12 -20 -16 -28ZM8 -36Q16 -37 15 -26Q8 -24 8 -36Z', C.ink));
  const sheep = (x, y, s = 1) => g(x, y, s, P('M-9 0V-9M-4 0V-9M7 0V-9M11 0V-9', 'none', C.ink, 2.6) + P('M-15 -14Q-19 -24 -8 -25Q0 -31 8 -25Q18 -24 15 -14Q10 -7 0 -8Q-11 -7 -15 -14Z', '#F2EEE2', C.ink, 1.1) + O(18, -20, 5, C.ink, 'none', 0, 4));
  const bird = (x, y, s = 1, c = C.ink, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${P('M0 0Q-10 -13 -28 -8Q-16 -7 -8 4L-3 10H3L8 4Q16 -7 28 -8Q10 -13 0 0Z', c)}</g>`;
  const sun = (x, y, r = 20, c = '#D9A74E') => O(x, y, r, c) + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return ln(x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6), x + Math.cos(a) * (r + 13), y + Math.sin(a) * (r + 13), c, 2.6); }).join('');
  const cloud = (x, y, s = 1, c = '#F4F5F1') => g(x, y, s, P('M-34 8Q-46 6 -42 -6Q-36 -16 -24 -12Q-18 -28 0 -25Q16 -26 20 -12Q36 -16 40 -3Q42 8 32 8Z', c, '#8D9896', 1.2));
  const rain = (x, y, w = 60, n = 6, hh = 34, c = C.blue) => Array.from({ length: n * 2 }, (_, i) => ln(x - w / 2 + (i % n + .5 + (i >= n ? .4 : 0)) * w / n, y + (i >= n ? hh * .55 : 0), x - w / 2 + (i % n + .3 + (i >= n ? .4 : 0)) * w / n, y + (i >= n ? hh * .55 : 0) + hh * .36, c, 2.4)).join('');
  const wav = (x1, x2, y, c = '#F6F3EB99', w = 2) => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 24) d += 'q6 -6 12 0t12 0'; return P(d, 'none', c, w); };
  const drop = (x, y, s = 1, c = C.blue) => g(x, y, s, P('M0 -14Q11 1 8 7Q0 16 -8 7Q-11 1 0 -14Z', c));
  const coin = (x, y, s = 1, w = '元') => g(x, y, s, O(0, 0, 15, C.ochre, C.brown, 1.6) + t(0, 6, w, { z: 16, c: '#4A3422', h: 1 }));
  const no = (x, y, r = 16) => P(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, 'none', '#A33A30', 5);
  const pap = (x, y, s = 1) => g(x, y, s, R(-14, -36, 28, 36, C.paper, C.ink, 1) + [-28, -21, -14].map(q => ln(-8, q, 8, q, C.grey, 2)).join(''));
  /* 橫條圖 [[字, 數, 顏色, 數的寫法]] */
  const bars = (L, o = {}) => { const mx = o.max || Math.max(...L.map(q => q[1])), y0 = o.y || 60, st = o.st || 56, x = o.x || 130; return L.map((q, i) => t(x - 10, y0 + i * st + 24, q[0], { a: 'end' }) + R(x, y0 + i * st, (o.w || 230) * q[1] / mx, 34, q[2] || C.grey) + t(x + (o.w || 230) * q[1] / mx + 8, y0 + i * st + 24, q[3] || q[1], { a: 'start', h: 1 })).join(''); };
  /* 流程圖 [[標題, 小字, 圖], …]，hot 是要看的那一格 */
  const flow = (L, o = {}) => { const n = L.length, w = (456 - (n - 1) * 26) / n, y = o.y || 66, H = o.hh || 168; return L.map((q, i) => { const x = 12 + i * (w + 26), on = o.hot === undefined || o.hot === i; return R(x, y, w, H, on ? '#FFFDF6' : '#EFEBDF', on ? C.rust : C.grey, 4, on ? 2.2 : 1.4) + g(x + w / 2, y + H - 62, 1, q[2] || '') + t(x + w / 2, y + H - 34, q[0], { h: 1, z: n > 3 ? 17 : 19, c: on ? C.rust : C.ink }) + t(x + w / 2, y + H - 12, q[1] || '', { z: n > 3 ? 14 : 15.5, c: C.soft }) + (i < n - 1 ? ar([[x + w + 3, y + H / 2], [x + w + 24, y + H / 2]], C.ink, 3) : ''); }).join(''); };
  /* 左右比較 */
  const two = (a, b, o = {}) => R(0, 0, 237, 300, o.a || C.sky) + R(243, 0, 237, 300, o.b || C.sky) + `<svg x="0" y="0" width="237" height="300" viewBox="0 0 237 300">${a[1]}</svg><svg x="243" y="0" width="237" height="300" viewBox="0 0 237 300">${b[1]}</svg>` + l(118, 28, a[0], { h: 1, on: o.hot === 0 }) + l(361, 28, b[0], { h: 1, on: o.hot === 1 });
  /* 折線 */
  const line = (v, x, y, w, hh, lo, hi, c = C.rust) => P(sm(v.map((q, i) => [x + w * i / (v.length - 1), y + hh - hh * (q - lo) / (hi - lo)])), 'none', c, 3.4);
  const svg = (b, alt, vb = '0 0 480 300') => `<svg viewBox="${vb}" role="img" aria-label="${alt}">${b}</svg>`;
  const kit = { C, sm, P, R, O, g, t, h, l, ar, ln, dim, gnd, bg, man, kid, home, tower, fac, shop, tree, rice, ship, truck, plane, fish, cow, sheep, bird, sun, cloud, rain, wav, drop, coin, no, pap, bars, flow, two, line, svg, f1 };

  /* ---- 顯示 ---- */
  let on = null, tip = null, card = null, raf = 0;
  const wide = () => innerWidth >= (api.bp || 901);
  const all = s => [...document.querySelectorAll(s)];
  const LW = () => api.words?.() || {}, LP = () => api.pics?.() || {};
  /* 圖上寫的名字如果是課文的重要詞，畫虛線、可以點 */
  const link = (root, skip) => { const W = LW(); root.querySelectorAll('.dl b,.nt,svg text').forEach(e => { const w = e.dataset.w0 || e.textContent; if (!W[w] || !LP()[w] || w === skip || e.closest('button')) return; const b = e.closest('.dl,.nt') || e; b.classList.add('wpw'); b.dataset.wpw = w; b.setAttribute('role', 'button'); b.setAttribute('tabindex', '0'); }); };
  const arrows = (host, at, L) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'wpa'); host.append(s); const step = () => { if (!s.isConnected) return; const W = host.clientWidth, H = host.clientHeight; s.innerHTML = L.map(a => { const p = a.p.map(q => at(q, a.up)).filter(Boolean).map(q => [q[0], q[1]]); return p.length > 1 ? ar(p, a.c || C.rust, (a.w || 7) * (W < 600 ? .75 : 1)) : ''; }).join(''); raf = requestAnimationFrame(step); }; step(); };
  function hide(back = 1) { if (!on) return; on = null; cancelAnimationFrame(raf); tip?.remove(); card?.remove(); all('.wpa').forEach(e => e.remove()); tip = card = null; all('.wpon').forEach(e => { e.classList.remove('wpon'); e.removeAttribute('aria-expanded'); }); document.body.classList.remove('wping', 'wpfig', 'wpn'); if (back) api.back?.(); }
  function show(w, el) {
    const W = LW(), o = LP()[w]?.(), was = on; hide(0); if (!W[w]) { if (was) api.back?.(); return; }
    on = { w, el }; const st = api.stage(); all(api.sel).filter(e => e.textContent === w).forEach(e => { e.classList.add('wpon'); e.setAttribute('aria-expanded', 'true'); });
    if (o) { document.body.classList.add('wping'); document.body.classList.toggle('wpn', !wide()); document.body.classList.toggle('wpfig', !!(o.fig || o.img)); card = document.createElement('div'); card.className = 'wpc' + (o.fig || o.img ? ' f' : ''); card.innerHTML = `<div class="wph"><div><b>${w}</b><p>${o.see}</p>${el ? '' : `<p class="wpd">${W[w]}</p>`}</div><button class="wpx" aria-label="回到原來的圖">×</button></div>${o.fig ? `<div class="wpf">${svg(o.fig, w + '。' + o.see.replace(/<[^>]+>/g, ''))}</div>` : ''}${o.img ? `<div class="wpf"><img src="${o.img}" alt="${w}"></div>` : ''}${o.src ? `<p class="wps">${o.src}</p>` : ''}`; (api.host?.() || st).append(card); if (o.map) api.map(o.map); else if (was) api.back?.(1); if (o.map?.ar) arrows(api.world(), api.at, o.map.ar); link(st, w); link(card, w); }
    if (el) { tip = document.createElement('div'); tip.className = 'wpt'; tip.setAttribute('role', 'status'); tip.innerHTML = `<b>${w}</b>　${W[w]}`; document.body.append(tip); place(el); }
  }
  function place(el) { const r = [...el.getClientRects()], a = r[0], z = r[r.length - 1], col = (el.closest('p,li,section') || el).getBoundingClientRect(), W = tip.offsetWidth, H = tip.offsetHeight; tip.style.left = Math.max(12, Math.min(a.left, Math.max(col.right, a.left + 40) - W, innerWidth - W - 12)) + scrollX + 'px'; const top = wide() ? 70 : api.stage().getBoundingClientRect().bottom, up = z.bottom + H + 18 > innerHeight && a.top - H - 12 > top; tip.style.top = (up ? a.top - H - 10 : z.bottom + 10) + scrollY + 'px'; const c = z.bottom + H + 18 - innerHeight; if (!up && c > 0) scrollBy({ top: c, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  /* 繼續往下讀，詞離開畫面，圖就回原樣 */
  addEventListener('scroll', () => { const e = on?.el; if (!e) return; const r = e.getBoundingClientRect(), top = wide() ? 50 : api.stage().getBoundingClientRect().bottom - 8; if (!e.isConnected || r.bottom < top || r.top > innerHeight) hide(); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape') hide(); if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.wpw) { e.preventDefault(); show(e.target.dataset.wpw); } });
  addEventListener('hashchange', () => hide(0));
  /* 在各冊自己的點擊處理之前先接手 */
  document.addEventListener('click', e => { if (!api.ready?.()) return; const x = e.target.closest('.wpx'), p = e.target.closest('[data-wpw]'), w = e.target.closest(api.sel); if (x) { e.stopPropagation(); return hide(); } if (p) { e.stopPropagation(); return show(p.dataset.wpw); } if (w) { e.stopPropagation(); e.preventDefault(); return on?.el === w ? hide() : show(w.textContent, w); } if (on && !e.target.closest('.wpc,.wpt')) { const act = e.target.closest('button,a,input,summary'); if (!e.target.closest('canvas,.stage,.jscene')) hide(!(act && act.closest('header,nav'))); } }, true);
  const api = { kit, show, hide, link, get on() { return on?.w || ''; } };
  return api;
})();
