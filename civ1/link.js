/* ===== 和學習星盤連線 =====
   在星盤裡打開時：用帳號代碼分開每個人的紀錄；讀完的節、過關和成績請星盤記下。紀錄簿和提案單寫的字只留在這臺裝置 */
const QS = new URLSearchParams(location.search), LINK = (n => n >= 1 && n <= 6 ? n : 1)(Math.floor(+QS.get('l'))), LK = Math.floor(+QS.get('k')) || 0;
let linked = false, sentN = ''; const tell = m => { if (linked) window.parent.postMessage(m, location.origin); };
/* 星級：每一節都做完，第一輪答對八成是 1，再過第二輪是 2，再過第三輪是 3 */
const starOf = i => { if (!full(i)) return 0; let v = 0; while (v < 3 && (D(i).q[v]?.best ?? -1) >= Math.round(LS[i].rounds[v].length * .8)) v++; return v; };
const crest = () => { if (linked) LS.forEach((_, i) => { const v = starOf(i); if (v > (ST.hv[i] || 0)) { ST.hv[i] = v; tell({ t: 'civ1:crest', l: i + 1, v }); save(); } }); };
self.saved = () => { if (!linked) return; const m = {}; LS.forEach((l, i) => { m[i + 1] = l.nodes.map(n => ST.n[n.k] ? 2 : 0); }); const j = JSON.stringify(m); if (j === sentN) return; sentN = j; tell({ t: 'civ1:nodes', m }); crest(); };
self.attempted = (i, r, ok, wrong) => { const N = LS[i].rounds.map(q => q.length), at = N.slice(0, r).reduce((a, b) => a + b, 0); tell({ t: 'civ1:attempt', l: i + 1, n: ok, total: N[r], wrong: wrong.map(x => at + x) }); crest(); };
if (INSTAR) {
  addEventListener('message', e => { const d = e.data || {}; if (e.source !== window.parent || e.origin !== location.origin || d.t !== 'civ1:init' || linked) return; linked = true;
    KEY = d.u && /^[a-z0-9]{4,16}$/.test(d.u) ? 'mz-civ7a:' + d.u : 'mz-civ7a';
    for (const k in ST) delete ST[k]; Object.assign(ST, { lv: 'b', n: {}, d: {}, story: 1, pl: {} }); try { Object.assign(ST, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (x) { } ST.hv ??= {};
    (d.lv || []).slice(0, 6).forEach((v, i) => { ST.hv[i] = Math.max(0, Math.min(3, Math.floor(+v) || 0)); });
    for (const n in d.nd || {}) if (LS[n - 1] && Array.isArray(d.nd[n])) d.nd[n].forEach((v, j) => { const k = LS[n - 1].nodes[j]?.k; if (v === 2 && k) ST.n[k] = 1; });
    save(); crest(); if (LINK === 1 && !LK && !Object.keys(ST.n).length) return home();
    setL(LINK - 1); lesson(LK && nk[LK - 1] ? '#s-' + nk[LK - 1] : ''); });
  const hi = () => window.parent.postMessage({ t: 'civ1:ready' }, location.origin); document.readyState === 'complete' ? hi() : addEventListener('load', hi);
}
