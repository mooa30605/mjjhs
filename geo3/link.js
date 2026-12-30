/* ===== 和學習星盤連線 =====
   在星盤裡打開時：用帳號代碼分開每個人的紀錄；過關時請星盤點亮星星、記下成績。帳號只以代碼傳進來，不會送到別的地方 */
const HOST = window.parent !== window ? window.parent : null, STARMAP = 'https://script.google.com/macros/s/AKfycbyN7nshB4mNe_DS0A7dkKmGGeMZ6Lo5Tjr8SqnXyqTYd_ZOwcR3NwEb88C4vtWznAj8/exec', LINK = (n => n >= 1 && n <= 6 ? n : 0)(Math.floor(+new URLSearchParams(location.search).get('l')));
let linked = false; const tell = m => { if (HOST && linked) HOST.postMessage(m, '*'); };
/* 星級：節點全部做完，白環答對八成是 1，再過琥珀環是 2，再過金環是 3 */
const starOf = n => { if (doneN(n) < nN(n)) return 0; let v = 0; while (v < 3 && slot(n).r[v] && slot(n).r[v] - 1 >= Math.round(LS[n].rounds[v].length * .8)) v++; return v; };
const crest = () => { if (!linked) return; [1, 2, 3, 4, 5, 6].forEach(n => { const s = slot(n), v = starOf(n); if (v > (s.hv || 0)) { s.hv = v; tell({ t: 'geo3:crest', l: n, v }); save(); } }); };
const attempt = (n, r, ok, log) => { const at = LS[n].rounds.slice(0, r).reduce((a, q) => a + q.length, 0); tell({ t: 'geo3:attempt', l: n, n: ok, total: log.length, wrong: log.filter(x => !x.ok).map(x => LS[n].rounds[r].indexOf(x.q) + 1).filter(Boolean).map(i => at + i) }); crest(); };
if (HOST) { addEventListener('message', e => { const d = e.data || {}; if (e.source !== HOST || d.t !== 'geo3:init' || linked) return; linked = true;
    if (d.u && /^[a-z0-9]{4,16}$/.test(d.u)) { KEY = 'mz-geo8a:' + d.u; for (const k in ST) delete ST[k]; try { Object.assign(ST, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (x) { } ['L', 'c', 'self', 'due', 'why'].forEach(k => ST[k] ||= {}); }
    (d.lv || []).slice(0, 6).forEach((v, i) => { const s = slot(i + 1); s.hv = Math.max(0, Math.min(3, Math.floor(+v) || 0)); }); save(); crest();
    if (LINK > 1 || LINK && ST.seen) history.replaceState(null, '', '#' + LINK); else if (!location.hash.slice(1).includes('/')) history.replaceState(null, '', location.pathname + location.search); route(); });
  document.addEventListener('click', () => setTimeout(crest, 400)); addEventListener('load', () => HOST.postMessage({ t: 'geo3:ready' }, '*')); }
