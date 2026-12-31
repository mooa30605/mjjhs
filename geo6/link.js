/* ===== 和學習星盤連線 =====
   在星盤裡打開時：用帳號代碼分開每個人的紀錄；過關時請星盤點亮星星、記下成績。帳號只以代碼傳進來，不會送到別的地方 */
const HOST = window.parent !== window ? window.parent : null, STARMAP = '../star/', RL = [4, 5, 6], LINK = (n => n >= 1 && n <= 2 ? n : 0)(Math.floor(+new URLSearchParams(location.search).get('l')));
let linked = false; const tell = m => { if (HOST && linked) HOST.postMessage(m, '*'); };
/* 星級：每一節全部做完，第一輪答對八成是 1，再過第二輪是 2，再過第三輪是 3。課文還沒載也算得出來 */
const starOf = n => { if (!full(n)) return 0; let v = 0; while (v < 3 && slot(n).r[v] && slot(n).r[v] - 1 >= Math.round(RL[v] * .8)) v++; return v; };
const crest = () => { if (!linked) return; ALLN.forEach(n => { const s = slot(n), v = starOf(n); if (v > (s.hv || 0)) { s.hv = v; tell({ t: 'geo6:crest', l: n, v }); save(); } }); };
const attempt = (n, r, ok, log) => { const at = RL.slice(0, r).reduce((a, b) => a + b, 0); tell({ t: 'geo6:attempt', l: n, n: ok, total: log.length, wrong: log.filter(x => !x.ok).map(x => LS[n].rounds[r].indexOf(x.q) + 1).filter(Boolean).map(i => at + i) }); crest(); };
/* 每一節的進度：0 還沒開始、1 練過題目、2 做完。有變才送，星盤的「我的旅程」會跟著亮 */
const nodeOf = n => KS(n).map(k => slot(n).n[k] ? 2 : rate(k) !== null ? 1 : 0);
let sentN = ''; self.saved = () => { if (!linked) return; const m = {}; ALLN.filter(n => LS[n].fix).forEach(n => m[n] = nodeOf(n)); const j = JSON.stringify(m); if (j !== sentN) { sentN = j; tell({ t: 'geo6:nodes', m }); } };
/* ?l=2&k=3 直接到 2-3 */
const ATN = LINK ? Object.keys(LS[LINK].fix || {})[+new URLSearchParams(location.search).get('k') - 1] : '';
if (HOST) { addEventListener('message', e => { const d = e.data || {}; if (e.source !== HOST || d.t !== 'geo6:init' || linked) return; linked = true;
    if (d.u && /^[a-z0-9]{4,16}$/.test(d.u)) { KEY = 'mz-geo9b:' + d.u; for (const k in ST) delete ST[k]; try { Object.assign(ST, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (x) { } SHAPE(); setLv(ST.lv || 'b'); }
    (d.lv || []).slice(0, 2).forEach((v, i) => { slot(i + 1).hv = Math.max(0, Math.min(3, Math.floor(+v) || 0)); }); for (const n in d.nd || {}) if (LS[n] && Array.isArray(d.nd[n])) d.nd[n].forEach((v, i) => { const k = KS(n)[i]; if (v === 2 && k) slot(+n).n[k] = 1; });
    save(); crest();
    if (ATN) history.replaceState(null, '', `#${LINK}/read/${ATN}`); else if (LINK > 1 || LINK && ST.seen) history.replaceState(null, '', '#' + LINK); else if (!location.hash.slice(1).includes('/')) history.replaceState(null, '', location.pathname + location.search); route(); });
  document.addEventListener('click', () => setTimeout(crest, 400)); addEventListener('load', () => HOST.postMessage({ t: 'geo6:ready' }, '*')); }
