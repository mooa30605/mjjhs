/* ===== 和學習星盤連線 =====
   在星盤裡打開時：用帳號代碼分開每個人的紀錄；讀完的節、過關和成績請星盤記下。帳號只以代碼傳進來，不會送到別的地方 */
const LINK = (n => n >= 1 && n <= 6 ? n : 0)(Math.floor(+new URLSearchParams(location.search).get('l'))), LK = Math.floor(+new URLSearchParams(location.search).get('k')) || 0;
let linked = false, sentN = ''; const tell = m => { if (linked) window.parent.postMessage(m, location.origin); };
/* 星級：每一節都做完，第一輪答對八成是 1，再過第二輪是 2，再過第三輪是 3 */
const starOf = i => { if (!full(i)) return 0; let v = 0; while (v < 3 && (ST.q[i]?.[v]?.best ?? -1) >= Math.round(LS[i].rounds[v].length * .8)) v++; return v; };
const crest = () => { if (!linked) return; LS.forEach((_, i) => { const v = starOf(i); ST.hv_ ||= {}; if (v > (ST.hv_[i] || 0)) { ST.hv_[i] = v; tell({ t: 'his1:crest', l: i + 1, v }); save(); } }); };
self.saved = () => { if (!linked) return; const m = {}; LS.forEach((_, i) => { m[i + 1] = nk(i).map(k => ST.n[k] ? 2 : 0); }); const j = JSON.stringify(m); if (j === sentN) return; sentN = j; tell({ t: 'his1:nodes', m }); crest(); };
self.attempted = (i, r, ok, wrong) => { const R_ = LS[i].rounds.map(q => q.length), at = R_.slice(0, r).reduce((a, b) => a + b, 0); tell({ t: 'his1:attempt', l: i + 1, n: ok, total: R_[r], wrong: wrong.map(x => at + x) }); crest(); };
if (INSTAR) {
  addEventListener('message', e => { const d = e.data || {}; if (e.source !== window.parent || e.origin !== location.origin || d.t !== 'his1:init' || linked) return; linked = true;
    KEY = d.u && /^[a-z0-9]{4,16}$/.test(d.u) ? 'mz-his7a:' + d.u : 'mz-his7a';
    for (const k in ST) delete ST[k]; Object.assign(ST, { lv: 'b', n: {}, self: {} }); try { Object.assign(ST, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (x) { } ST.q ??= {}; ST.hv_ ??= {};
    (d.lv || []).slice(0, 6).forEach((v, i) => { ST.hv_[i] = Math.max(0, Math.min(3, Math.floor(+v) || 0)); });
    for (const n in d.nd || {}) if (LS[n - 1] && Array.isArray(d.nd[n])) d.nd[n].forEach((v, j) => { const k = nk(n - 1)[j]; if (v === 2 && k) ST.n[k] = 1; });
    save(); crest(); scrollReady();
    if (LINK && (LINK > 1 || LK || ST.seen)) { closeOp(); ci = LINK - 1; hold = -1e9; lesson(LK && nk()[LK - 1] ? '#s-' + nk()[LK - 1] : ''); if (!LK) scrollTo(0, 0); } else { home(); opening(0); } });
  const hi = () => window.parent.postMessage({ t: 'his1:ready' }, location.origin); document.readyState === 'complete' ? hi() : addEventListener('load', hi);
}
