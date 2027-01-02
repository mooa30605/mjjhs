/* ===== 學習紀錄：島嶼和星盤共用這一份 =====
   一顆節點星＝讀到段落最後＋答對檢核題＋解開對應的關卡（沒有對應關卡的節點只要前兩項）
   一顆課星＝會考練習 10 題答對 8 題；隔天以後再通過一次，顏色往上一級：白 → 琥珀 → 金 */
const MZ = (() => {
  const API = 'https://script.google.com/macros/s/AKfycbyN7nshB4mNe_DS0A7dkKmGGeMZ6Lo5Tjr8SqnXyqTYd_ZOwcR3NwEb88C4vtWznAj8/exec'; // 學校後台；空白時紀錄只留在這台裝置
  const LESSONS = [
    { id: 'i1', n: '位置、地圖與座標系統', zone: '定位台地', t: '落山風把空拍機吹走了', st: { p1: '目擊者說的路線', p2: '量出飛行距離', p3: '解開座標訊號', p4: '飛行紀錄的時間', p5: '照片是在哪裡拍的？' }, nodes: [
      ['a_pos', '相對與絕對位置', ['p1'], '我在哪裡？兩種說法', '相對位置要靠別人，絕對位置靠座標。'],
      ['a_map', '地圖四要素', [], '地圖要有四樣東西', '圖名、比例尺、方向標、圖例，少一樣就容易看錯。'],
      ['a_scale', '比例尺換算', ['p2'], '比例尺：把世界縮進一張紙', '比例尺後面的數字愈小，地圖愈詳細。'],
      ['a_grid', '經緯度座標', ['p3'], '經線和緯線：給地球畫格子', '緯線管南北，經線管東西，交叉就是座標。'],
      ['a_tz', '時區與時差', ['p4'], '時區：地球上永遠有人在吃早餐', '往東走，時間愈來愈快；每 15 度差 1 小時。'],
      ['a_zone', '四季與氣候帶', ['p5'], '四季和氣候帶：太陽照得直不直', '太陽直射就熱，斜射就冷；南北半球季節相反。']] },
    { id: 'i2', n: '位置對臺灣的影響', zone: '十字港', t: '為什麼老鷹年年都來滿州？', st: { p1: '誰在呼叫臺灣？', p2: '規畫飛行路線', p3: '魚都躲在哪裡？', p4: '把海水放掉', p5: '找出最省時間的轉運站' }, nodes: [
      ['b_area', '臺灣的範圍', [], '臺灣有多大？', '臺灣不只一座島，還有澎湖、金門、馬祖和許多離島。'],
      ['b_rel', '海陸與鄰國位置', ['p1'], '站在地球上看臺灣', '臺灣在最大的大洲和最大的大洋中間。'],
      ['b_eco', '洋流與候鳥中繼站', ['p2', 'p3'], '天上和海裡的十字路口', '候鳥在臺灣休息，寒暖流在臺灣相會。'],
      ['b_ice', '冰河期與特有生物', ['p4'], '走路到臺灣的動物', '冰河期海水變少，臺灣海峽變成陸地。'],
      ['b_trade', '貿易樞紐', ['p5'], '四百年的貿易高手', '臺灣資源不多，靠位置做生意。']] },
    { id: 'i3', n: '臺灣的地形', zone: '皺褶山脈', t: '海底的石頭，怎麼跑到快四千公尺高？', st: { p1: '你就是板塊', p2: '五張謎語卡', p3: '切開滿州的山', p4: '村長的決定' }, nodes: [
      ['c_force', '內營力與外營力', ['p1'], '一座被推高的島', '板塊把島推高，風雨把島磨低。'],
      ['c_five', '五大地形', ['p2'], '五種地形，兩個問題', '先問高不高，再問平不平。'],
      ['c_cont', '等高線判讀', ['p3'], '等高線：把山壓成一張紙', '線密坡陡，線疏坡緩；谷的尖端指向高處。'],
      ['c_prof', '其他表現地形的方式', [], '同一座山，五種畫法', '從上面看用等高線，從側面看用剖面圖。'],
      ['c_land', '土地利用與保育', ['p4'], '土地能給多少，我們就用多少', '先看地形，再決定怎麼用。']] },
    { id: 'i4', n: '臺灣的海域', zone: '潮間海岸', t: '同一個鄉，兩種海', st: { p1: '九棚和佳樂水的證詞', p2: '海浪雕刻師', p3: '四張照片，四個方向', p4: '海巡艇出動', p5: '離島身世之謎' }, nodes: [
      ['d_type', '沙岸與岩岸', ['p1', 'p2'], '海岸有軟有硬', '沙岸是堆出來的，岩岸是切出來的。'],
      ['d_coast', '臺灣四類海岸', ['p3'], '繞臺灣一圈，四種海岸', '西沙、北灣、東斷、南珊。'],
      ['d_zone', '領海與經濟海域', ['p4'], '海上也有國界', '12 浬是國土，200 浬是資源。'],
      ['d_isle', '離島的成因', ['p5'], '離島的身世', '看它是「斷開的」、「長出來的」還是「噴出來的」。'],
      ['d_prob', '海域利用與問題', [], '海給我們的，和我們欠海的', '海洋資源會用完，要留一點給明天。']] },
    { id: 'i5', n: '臺灣的氣候', zone: '風向丘', t: '颱風薔琵來的那兩天', st: { p1: '風往哪裡吹？', p2: '四張沒寫名字的氣候圖', p3: '季風造雨機', p4: '落山風的祕密', p5: '颱風來之前的 24 小時' }, nodes: [
      ['e_wx', '天氣因子與風', ['p1'], '看懂一陣風', '風從高氣壓吹向低氣壓，名字看它從哪裡來。'],
      ['e_rain', '三種降水', ['p3'], '雨是怎麼下來的？', '空氣上升、變冷、凝結，就下雨。'],
      ['e_climo', '氣候圖判讀', ['p2'], '一張圖讀完一年', '紅線看冷熱，藍柱看乾溼。'],
      ['e_tw', '臺灣的氣候特色', ['p4'], '臺灣的氣候，看季風的臉色', '夏天西南風，冬天東北風；山擋住誰，誰就乾。'],
      ['e_dis', '氣象災害', ['p5'], '天氣生氣的時候', '梅雨、颱風、寒流、乾旱，各有各的季節。']] },
    { id: 'i6', n: '臺灣的水文', zone: '水滴谷', t: '雨下得這麼多，為什麼還會缺水？', st: { p1: '水滴賽跑', p2: '河川身分證', p3: '水庫管理員的一年', p4: '地下的存款' }, nodes: [
      ['f_cycle', '水循環與可用水', [], '水從哪裡來，又去了哪裡？', '雨很多，留得住的很少，分給每個人的更少。'],
      ['f_basin', '集水區、流域、分水嶺', ['p1'], '一滴雨的選擇', '山脊決定雨水往哪邊流。'],
      ['f_river', '臺灣河川的特色', ['p2'], '短、急、混濁、時多時少', '臺灣的河留不住水，還帶著很多沙。'],
      ['f_dev', '水庫、攔河堰與地下水', ['p3'], '把水留下來的三個方法', '上游水庫、中下游攔河堰、地下抽水，各有代價。'],
      ['f_save', '水資源保育', ['p4'], '讓水慢慢走', '山上種樹、河川防汙、地下補水。']] }
  ];
  const LS = (box, k, v) => { try { const s = window[box]; if (v === undefined) return JSON.parse(s.getItem(k)); v === null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v)); } catch (e) { } return null; };
  const get = k => LS('localStorage', k), put = (k, v) => LS('localStorage', k, v);
  const CN = '一二三四五六七八九十', today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const EMPTY = () => ({ p: {}, c: {}, goal: {}, best: {}, lock: {}, self: {}, card: {}, seen: {}, ck: {}, rd: {}, rt: {}, ex: {}, ext: {}, bk: {}, last: 'i1', lv: 2 });

  /* 誰在用：登入只留在這個分頁，關掉就登出，共用平板不會看到別人的紀錄 */
  let me = LS('sessionStorage', 'mz-me') || { acc: '', role: 'guest' };
  const KEY = (a = me.acc) => 'geo7a-isles-v1' + (a ? ':' + a : '');
  const load = a => ({ ...EMPTY(), ...(get(KEY(a)) || {}) });
  const store = (st, a) => put(KEY(a), st);
  const setMe = m => { me = m || { acc: '', role: 'guest' }; LS('sessionStorage', 'mz-me', me.acc ? me : null); };

  /* 老師看學生畫面：換成一個沒有通行碼的學生身分，紀錄只在這台裝置。1 開始、0 回來、2 清空（換一個新的編號） */
  const sim = n => { const t = me.sim || me; if (!n) return me.sim && setMe(t); if (t.role != 'teacher') return; const k = (+get('mz-simn') || 1) + (n > 1 ? 1 : 0); put('mz-simn', k); setMe({ acc: `${t.acc}~sim${k}`, role: 'student', name: '模擬學生', demo: t.demo, sim: t }); };

  /* 節點和課的狀態 */
  const code = (l, k) => `${l[1]}-${k + 1}`, lesson = id => LESSONS.find(l => l.id == id), nth = id => CN[id[1] - 1];
  const find = c => { for (const L of LESSONS) { const k = L.nodes.findIndex(n => n[0] == c); if (k >= 0) return { L, k, n: L.nodes[k], code: code(L.id, k) }; } return null; };
  const ofStage = (l, p) => { const L = lesson(l), k = L ? L.nodes.findIndex(n => n[2].includes(p)) : -1; return k < 0 ? null : { code: code(l, k), n: L.nodes[k] }; };
  const node = (st, l, n) => { const [c, , need] = n, sv = need.filter(p => st.p[l]?.[p]).length, part = [!!st.rd?.[c], !!st.ck?.[c]?.ok, ...(need.length ? [sv == need.length] : [])], q = st.c[c]; return { part, lit: part.every(Boolean), any: part.some(Boolean) || sv > 0, sv, need, sec: st.rt?.[c] || 0, rate: q && q[1] ? q[0] / q[1] : null, first: st.ck?.[c]?.f }; };
  const state = (st, L) => { const ns = L.nodes.map(n => node(st, L.id, n)), ex = st.ex?.[L.id] || {}, best = st.best[L.id] || 0, lv = Math.min(3, Math.max(ex.r || 0, best >= 8 ? 1 : 0)); return { ns, lit: ns.filter(n => n.lit).length, all: ns.length, best, lv, full: best >= 10, ex, again: lv > 0 && lv < 3 && ex.d != today(), started: lv > 0 || ns.some(n => n.any) }; };
  const LV = ['還沒點亮', '第一輪通過', '第二輪通過', '第三輪通過'];
  /* 接下來走哪裡：先把這一課的節點走完，再做會考練習；六課都亮了，就回頭走下一輪 */
  const next = st => {
    for (const L of LESSONS) { const s = state(st, L); if (s.lv) continue; const k = s.ns.findIndex(n => !n.lit); if (k < 0) return { L, go: `${L.id}/test`, t: '會考練習', k: -1 }; const n = s.ns[k], c = L.nodes[k][0]; return { L, k, c, go: n.part[0] && n.part[1] && n.need.length ? `${L.id}/${n.need.find(p => !st.p[L.id]?.[p])}` : `${L.id}/${c}`, t: `${code(L.id, k)} ${L.nodes[k][1]}`, new: !s.started }; }
    const r = LESSONS.filter(L => state(st, L).again)[0]; return r ? { L: r, go: `${r.id}/test`, t: '再走一輪', k: -1, again: 1 } : null;
  };
  const weak = (st, n = 3) => LESSONS.flatMap(L => L.nodes.map((x, k) => ({ L, k, c: x[0], name: x[1], code: code(L.id, k), r: node(st, L.id, x).rate }))).filter(x => x.r !== null && x.r < .7).sort((a, b) => a.r - b.r).slice(0, n);
  const count = st => LESSONS.filter(L => state(st, L).lv).length;

  /* 學習時間（分鐘）：rt 裡 v_a 到 v_n 是每一冊；第一冊以前只記每一段讀了幾秒，沒有 v_a 就用那個加起來 */
  const mins = (st, k) => { const r = st.rt || {}, one = v => r['v_' + v] ?? (v == 'a' ? Math.round(Object.keys(r).filter(c => !/^v_/.test(c)).reduce((n, c) => n + r[c], 0) / 30) / 2 : 0); return k ? one(k) : 'abcdefghijklmn'.split('').reduce((n, v) => n + one(v), 0); };
  const hm = m => m < 1 ? '不到 1 分鐘' : m < 60 ? `${Math.floor(m)} 分鐘` : `${Math.floor(m / 60)} 小時${Math.floor(m % 60) ? ` ${Math.floor(m % 60)} 分` : ''}`;
  /* 計時：頁面看得到、一分半鐘內有動過才算，每半分鐘記一次 */
  const clock = (k, win, add) => { let act = Date.now(), n = 0; const f = () => { act = Date.now(); }; for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchmove', 'scroll']) win.addEventListener(e, f, { passive: true, capture: true }); const iv = setInterval(() => { if (document.hidden || Date.now() - act > 90000) return; if (++n >= 6) { n = 0; add('v_' + k); } }, 5000); return () => clearInterval(iv); };
  const tick = (st, c) => { st.rt ||= {}; st.rt[c] = Math.min(90000, mins(st, c[2]) + .5); };

  /* 做完一次會考練習：同一天只算一輪，隔天以後再通過才往上一級 */
  const exam = (st, l, good, total, wrong) => { const e = (st.ex ||= {})[l] ||= { r: 0, n: 0 }, d = today(); e.n++; let up = 0; if (l != 'exam' && good >= total * .8 && e.d != d) { if (e.r < 3) { e.r++; up = e.r; } e.d = d; } event({ s: 'g7a.' + l, g: good, n: total, w: wrong }); return up; };

  /* 兩台裝置的紀錄合在一起：只增不減 */
  const merge = (a, b) => { if (a === undefined || a === null) return b; if (b === undefined || b === null) return a; if (Array.isArray(a) && Array.isArray(b)) return (b[1] || 0) > (a[1] || 0) ? b : a; if (typeof a == 'number' && typeof b == 'number') return Math.max(a, b); if (typeof a == 'object' && typeof b == 'object') { const o = { ...a }; for (const k in b) o[k] = merge(a[k], b[k]); return o; } return a > b ? a : b; };
  const PACK = ['p', 'c', 'best', 'lock', 'ck', 'rd', 'rt', 'ex', 'ext', 'bk'], pack = st => Object.fromEntries(PACK.map(k => [k, st[k] || {}]));

  /* 送到學校的紀錄表：先排隊，讀完一段或考完一次才送；斷線就留著，下次再送 */
  const QK = () => 'mz-q:' + me.acc; let timer = 0, busy = false;
  const live = () => !!(API && me.token);
  const event = e => { if (!me.acc || me.demo || me.sim) return; const q = get(QK()) || []; q.push({ t: Date.now(), ...e }); put(QK(), q.slice(-200)); touch(1500); };
  /* 什麼時候送：點亮節點後 4 秒、考完 1.5 秒；其他小變動最多等一分鐘併成一次，免得全班一起塞車 */
  let due = 0, dirty = false; const touch = (ms = 60000) => { if (!live()) return; dirty = true; const at = Date.now() + ms + Math.random() * ms * .4; if (due && due <= at) return; due = at; clearTimeout(timer); timer = setTimeout(sync, at - Date.now()); };
  const call = async (action, q = {}) => { const r = await fetch(API, { method: 'POST', body: JSON.stringify({ action, token: me.token || me.sim?.token, ...q }) }); return r.json(); };
  const again = () => { due = 0; touch(40000); };
  async function sync() { if (!live() || busy) return; busy = true; due = 0; dirty = false; clearTimeout(timer); try { const ev = get(QK()) || [], r = await call('sync', { progress: pack(load()), events: ev }); if (r.ok) { const left = (get(QK()) || []).slice(ev.length); put(QK(), left.length ? left : null); const st = load(); for (const k of PACK) st[k] = merge(st[k], r.progress?.[k]); store(st); dispatchEvent(new Event('mz-sync')); } else if (r.code == 'login') { setMe(null); dispatchEvent(new Event('mz-out')); } else if (r.retry) again(); } catch (e) { again(); } busy = false; }
  addEventListener('pagehide', () => { if (!live()) return; const ev = get(QK()) || []; if (!(ev.length || dirty) || !navigator.sendBeacon) return; navigator.sendBeacon(API, JSON.stringify({ action: 'sync', token: me.token, progress: pack(load()), events: ev })); });
  addEventListener('online', () => touch(1000));

  const refresh = () => { me = LS('sessionStorage', 'mz-me') || { acc: '', role: 'guest' }; };
  return { API, refresh, LESSONS, LV, CN, EMPTY, today, get me() { return me; }, setMe, sim, KEY, load, store, get, put, code, lesson, nth, find, ofStage, node, state, next, weak, count, mins, hm, clock, tick, exam, merge, pack, event, touch, sync, call, live };
})();
