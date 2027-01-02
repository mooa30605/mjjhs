/* ===== 共用：紀錄、小工具 ===== */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wide = () => innerWidth > 960;
const INSTAR = window.parent !== window && /[?&]l=/.test(location.search); // 在學習星盤裡打開
let KEY = INSTAR ? '' : 'mz-civ7a'; const ST = { lv: 'b', n: {}, d: {}, story: 1, pl: {} };
if (!INSTAR) try { Object.assign(ST, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { }
if (ST.self) { ST.d[0] = { self: ST.self, q: ST.q || {}, note: ST.note || {} }; delete ST.self; delete ST.q; delete ST.note; }
const save = () => { if (KEY) try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } self.saved?.(); };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mix = a => a.map((t, i) => [Math.random(), t, i]).sort((x, y) => x[0] - y[0]).map(x => [x[1], x[2]]);
const CN = ['一', '二', '三', '四', '五', '六', '七', '八'];
const WORDALL = [{}, {}, {}, {}, {}, {}]; let li = 0, WORDS = WORDALL[0];
const D = (i = li) => ST.d[i] ||= { self: {}, q: {}, note: {} };
const ACT = {}, LAW = {}, PEOPLE = {};
const word = h => h.replace(/\{([^}|\[]*)\[([^\]]+)\]([^}|]*)\|([^}]+)\}/g, (_, a, w, b, k) => a.length > b.length ? `{${a}|${k}}[${w}]${b}` : `${a}[${w}]{${b}|${k}}`).replace(/\[([^\]<>]+)\]/g, (_, w) => WORDS[w] ? `<span role="button" tabindex="0" class="word" data-w="${w}">${w}</span>` : w).replace(/\{([^}|]+)\|([^}]+)\}/g, (_, t, k) => `<span role="button" tabindex="0" class="law" data-law="${k}">${t}</span>`);
