/* ===== 和學習星盤連線 =====
   在星盤裡打開時：用帳號分開每個人的紀錄；過關時請星盤點亮星星、記下成績。帳號只以代碼傳進來，不會送到別的地方 */
let linked = false; const tell = m => { if (HOST && linked) HOST.postMessage(m, '*'); };
/* 一課一天最多亮一級 */
const crest = n => { const s = slot(n), d = new Date().toLocaleDateString('zh-TW'); if (!s.star || s.cd === d) return; s.cd = d; save(); tell({ t: 'geo2:crest', l: n }); };
const attempt = (n, r, log) => tell({ t: 'geo2:attempt', l: n, n: r, total: log.length, wrong: log.filter(x => !x.ok).map(x => LS[n].test.findIndex(q => q.q === x.q.q) + 1).filter(x => x > 0) });
if (HOST) { addEventListener('message', e => { const d = e.data || {}; if (e.source !== HOST || d.t !== 'geo2:init' || linked) return; linked = true;
    if (d.u && /^[a-z0-9]{4,16}$/.test(d.u)) { KEY = 'mz-geo7b:' + d.u; for (const k in ST) delete ST[k]; try { Object.assign(ST, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (x) { } ST.L ||= {}; ST.bad ||= []; ST.c ||= {}; ST.self ||= {}; ST.bb ||= {}; }
    (d.lv || []).slice(0, 6).forEach((v, i) => { if (v > 0) { const s = slot(i + 1); if (!s.star) Object.assign(s, { star: 1, sent: 1, read: 1, pass: s.pass || '星盤已點亮', cd: s.cd || '' }); } }); save(); topping ? cover() : L && open(N); });
  HOST.postMessage({ t: 'geo2:ready' }, '*'); }
/* 網址後面的 ?l=3 直接打開第三課 */
{ const n = +new URLSearchParams(location.search).get('l'); if (n >= 1 && n <= 6 && (n > 1 || ST.pro)) open(n, 'read', slot(n).read ? 's-letter' : ''); }
