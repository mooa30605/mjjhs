/* ===== 頁面：開場、地圖、六課 ===== */
const PREVIEW = 0; /* 1 是校長預覽：會出現捷徑，還有等里德長輩看過的段落 */
const STN = [['老鐵山', '遼東半島', LD], ['泉州', '福建', [118.6, 24.9]], ['三江平原', '黑龍江', [132.6, 47.2]], ['義烏', '浙江', [120.07, 29.3]], ['束草', '韓國', [128.6, 38.2]], ['栃木', '日本', [139.8, 36.7]]], TP = ['中國的自然環境', '中國的人口成長與文化遷移', '中國的產業發展與地區差異', '中國的經濟發展與全球關連', '東北亞的自然環境', '東北亞的經濟發展'];
const LBP = i => [' lt', ' lt', '', ' lt', ' rt', wide() ? ' rt' : ''][i];
let cur = '', NO = 1, SPY = [], spyAt = null; const head = $('header');
const nN = n => Object.keys(LS[n].fix).length, asked = n => !!ST.L[n]?.n?.ring;
const ringSvg = (n, N = 5) => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="none" stroke="#CFC9BA" stroke-width="8"/>${Array.from({ length: N }, (_, i) => { const a = i * 360 / N - 88, b = a + 360 / N - 6, p = d => [24 + 17 * Math.cos(d * Math.PI / 180), 24 + 17 * Math.sin(d * Math.PI / 180)].map(v => v.toFixed(2)); return i < n ? `<path d="M${p(a)}A17 17 0 0 1 ${p(b)}" stroke="#9A4A33" stroke-width="8" fill="none"/>` : ''; }).join('')}</svg>`;

/* ---- 開場：報告是真的，只有阿海是小說人物 ---- */
const OP = [
  { h: `<h1 class="vt">抬頭的人</h1><div class="cv"><p>八年級上學期　地理</p><p>1984 年十月，滿州國中的學生和家長抬頭數鷹。這一次，你變成鷹，從天上往回看。</p><div class="row"><button class="go" data-op="1">走到橋上</button><button class="go s" data-home>直接看地圖</button></div><p class="fic">1984 年的調查、數字和地點都查得到紀錄。只有開場的阿海是小說人物。山的形狀是真的，從滿州往北看。</p></div>`, cls: 'c0' },
  { h: '<p>每年十月，鷹會來。</p><p>今年也來了。</p>' },
  { h: '<p>遊客散了以後，里德橋上還有一個人。</p><p>他是阿海，老教室的燈就是他開的。這本書裡，只有他是編出來的人。</p>' },
  { h: '<p class="q">我年輕的時候，十月的晚上，這些山上全是燈。</p><p class="q">那是打鷹的燈。有的人家打來吃，有的拿去賣。</p><p class="srcl">阿海說的話是小說，內容有紀錄：1982 年開始取締以前，鷹來的晚上，滿山都是獵燈；打到的鷹，將近一半自己吃。1986 年調查報告，頁 22、24</p>' },
  { h: '<p>他拿出一本舊報告，放在你手上。</p><div class="rep"><small>保育研究報告第 10 號　屏東縣滿州國中合作</small><b>滿州地區獵捕灰面鷲之調查</b><small>林世松、林孟雄<br>墾丁國家公園管理處，民國 75 年 6 月</small></div><p>這本報告是真的。灰面鷲，就是現在說的灰面鵟鷹。</p>' },
  { h: '<p>1984 年十月，學校發出 5,200 張觀察表。看到鷹的那天，就填一張交回來。</p><div class="rep frm"><b>滿州鄉過境灰面鷲研究問卷調查表</b><ul><li>氣候</li><li>風力</li><li>本日灰面鷲數量</li><li>棲息林相</li><li>棲息地形</li><li>飛來方向</li><li>離開方向</li><li>狩獵燈具數量</li></ul><small>照原表節錄，頁 58</small></div>' },
  { h: '<p>還有十八位學生的家長，每天清晨和下午抬頭數。</p><div class="d84 op84" role="group" aria-label="1984 年 10 月 8 日到 25 日，每天數到的鷹">' + Y84.d.slice(1).map((d, i) => `<button data-d="${d}" aria-label="10 月 ${d} 日，${Y84.n[i + 1]} 隻次"><i style="height:${Y84.n[i + 1] / 38.89}%"></i><span>${d}</span></button>`).join('') + '</div><p class="srcl">1984 年 10 月 8 日到 25 日，報告頁 64。同一隻鷹可能被數好幾次，所以叫「隻次」。</p><p role="status">哪一天，鷹突然不見了？點那一天。</p>', lock: 1 },
  { h: '<p>站在橋上，只看得到這一段天空。</p><p>牠們從哪裡來？路上看到了什麼？得飛上去看。</p>', btn: '變成一隻鷹' }
];
let RD = null;
function opening(i = 0) { const o = OP[i]; document.body.className = 'opening'; $('#scene')?.classList.add('on'); if (!RD) RD = Ridge($('#scene canvas'), { t: 0, birds: 56 }); Object.assign(RD, { t: 0, go: 0, lift: 0, birds: 56, crowd: 0 }); RD.play(); RD.man = i > 1; $('.fict').hidden = i < 2; if (i > 1) boot(); const b = $('#scene .tx'); b.className = 'tx ' + (o.cls || ''); b.innerHTML = o.h + (i ? `<div class="row"><button class="go" data-op="${i + 1}" ${o.lock ? 'hidden' : ''}>${o.btn || '繼續'}</button></div>` : ''); if (i) b.querySelector('.go:not([hidden])')?.focus({ preventScroll: true }); $('.skip').hidden = !i; }
$('#scene').onclick = e => { let b; if (e.target.closest('[data-home]')) return go('map'); if (b = e.target.closest('[data-en]')) return ending(+b.dataset.en); if (b = e.target.closest('[data-to]')) return go(b.dataset.to); if (b = e.target.closest('[data-op]')) { const i = +b.dataset.op; if (i < OP.length) return opening(i); ST.seen = 1; save(); return go('map'); } if (b = e.target.closest('[data-d]')) { const bx = $('#scene .tx'), d = +b.dataset.d, v = Y84.n[Y84.d.indexOf(d)]; $$('[data-d]', bx).forEach(x => x.setAttribute('aria-pressed', x === b)); if (d !== 11) return say(bx, `10 月 ${d} 日，${v.toLocaleString()} 隻次。${d === 10 ? '這是最多的一天。看看隔天。' : '再找找看，哪一天一下子少了十分之九？'}`); say(bx, '10 月 10 日有 3,889 隻次，隔天只剩 346。牠們去哪裡了？'); $('[data-op]', bx).hidden = false; } };
const closeOp = () => { $('#scene').classList.remove('on'); RD?.stop(); };

/* ---- 六站地圖 ---- */
const doneN = n => Object.keys(LS[n]?.fix || {}).filter(k => slot(n).n[k]).length;
function home() { document.body.className = 'home'; closeOp(); head.innerHTML = '<button class="brand" data-go="open">抬頭的人</button>'; const D = due(), nx = [1, 2, 3, 4, 5, 6].find(n => !asked(n)), T = [1, 2, 3, 4, 5, 6].filter(asked).length;
  main.innerHTML = `<section class="sc"><h1>變成鷹，沿路看過去</h1><p>1984 年，滿州國中的學生和家長在地上數鷹。牠們從哪裡來？一路六站，每一站，你都是一隻不同的鷹。${T ? T < 6 ? `你走過 ${T} 站了，下一站是${STN[nx - 1][0]}。` : '六站都走過了，回滿州吧。' : ''}</p>${D.length ? `<p class="due">上次不穩的觀念，今天再問你一次：<button class="go s" data-prac="${D[0]}">${CON[D[0]].t}</button></p>` : ''}
  <ol class="stn">${STN.map((s, i) => { const n = i + 1, k = doneN(n), N = nN(n); return `<li class="${n === nx ? 'nx' : ''}"><button data-go="${n}">${ringSvg(k, N)}<b>${s[0]}</b><span>${TP[i]}</span><em>${k ? `${k} / ${N}` : asked(n) ? '走過了' : n === nx ? T ? '下一站' : '從這裡開始' : ''}</em></button></li>`; }).join('')}</ol>
  ${T === 6 || ST.fin ? '<div class="row"><button class="go" data-go="end">回到滿州</button></div>' : ''}
  <h2 class="h2s">你也來記錄</h2><ul class="lnk"><li><button data-go="form"><b>今年的觀察表</b><span>照 1984 年的格式，記下你看到的鷹</span></button></li><li><button data-go="mine"><b>替一樣東西戴環</b><span>從手機或球鞋開始，往回找它從哪裡來</span></button></li></ul>
  <h2 class="h2s">複習和資料</h2><ul class="lnk"><li><button data-go="exam"><b>整冊會考練習</b><span>六課混在一起，20、30、30 題，越來越難</span></button></li><li><button data-go="facts"><b>怎麼知道是真的</b><span>把紀錄、推測和想像分開</span></button></li><li><button data-go="src"><b>史料和出處</b><span>每一站用了哪些紀錄，從哪裡查到</span></button></li></ul>
  <p class="soft">六站照課本的順序，不是鷹飛的順序。地圖上的實線有追蹤紀錄，虛線是推測。</p><div class="row"><button class="go s" data-go="open">重看開場</button>${HOST ? '' : `<a class="go s" href="${STARMAP}">到學習星盤</a>`}<button class="go s" data-clear>清除這台裝置的紀錄</button></div>${PREVIEW ? '<div class="pv"><p>校長預覽用，上線前會拿掉</p><div class="row"><button class="go s" data-go="4/read/ring">獵燈和里德村（待長輩看過）</button><button class="go s" data-go="end">直接看結局</button></div></div>' : ''}</section>`; SPY = [];
  view({ cam: [122, 35.6, 1.12, .92, 0], run: [...tracked(), flock(TRK.tg, 1, { col: JAPAN, dash: [], w: .0001, s: 1.6, v: .03 }), ...japan(wide() ? 14 : 8)], lg: trackLg(), marks: [{ t: '滿州', s: '1984 年', at: MZ, c: 'hot rt' }, ...STN.map((s, i) => ({ t: s[0], s: s[1], at: s[2], on: i, c: (asked(i + 1) ? 'pin ok' : 'pin') + LBP(i) }))], cap: '' }, 1600); scrollTo(0, 0); }

/* ---- 哪些是真的 ---- */
const SRC = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`, KUGAI = 'https://www.city.miyakojima.lg.jp/soshiki/kyouiku/syougaigakusyu/hakubutsukan/files/2015kugaikatsu.pdf';
const FACT = { type: 'sort', head: '動手　先分分看', task: '七句話，有的查得到紀錄，有的是照線索推的，有的是編的。', labels: ['查得到紀錄', '合理推測', '故事想像'], cards: [
  ['1984 年十月，滿州國中的學生和家長一起記錄灰面鵟鷹。', 0, '調查報告在 1986 年出版，封面就寫著「屏東縣滿州國中合作」。', '你在開場看過那本報告。'],
  ['阿海站在里德橋上，把報告交給你。', 2, '報告是真的，阿海是編出來的人。', '畫面上，他的旁邊一直寫著四個字。'],
  ['有戴環的灰面鵟鷹，在臺灣被找到。', 0, '統計到 1975 年底，臺灣有 6 隻。在哪個鄉鎮，紀錄沒有寫。', '研究的人寫下過這個數字。'],
  ['日本的鷹，秋天大多不經過臺灣。', 1, '這是從腳環和少數幾隻鷹的衛星追蹤推出來的。追蹤更多隻，答案可能會改。', '沒有人追蹤過每一隻日本的鷹。'],
  ['1984 年 10 月 10 日，觀察員一共記下 3,889 隻次。', 0, '數字在報告第 64 頁。「隻次」表示同一隻可能被數好幾次，所以不能說「那天有 3,889 隻不同的鷹」。', '數字這麼清楚，想想看它從哪裡來。'],
  ['老鐵山過境的鷹，有些會飛到滿州。', 1, '兩個地方都看得到灰面鵟鷹，可是還沒有一隻從頭追到尾。', '兩地都有同一種鷹，可是有人追蹤過嗎？'],
  ['鷹飛過停戰線的時候，心裡很難過。', 2, '發報器只能告訴我們牠在哪裡，不能告訴我們牠在想什麼。', '有哪一種儀器，量得到鷹的心情？']
], fin: '故事可以想像，但要讓人看得出來哪裡是想像。這本書裡你變成鷹，寫的都是「從那個位置看得到什麼」，不寫鷹在想什麼。' };
function facts() { document.body.className = 'home fx'; closeOp(); head.innerHTML = '<button class="brand" data-go="map">抬頭的人</button>'; SPY = [];
  main.innerHTML = `<section class="sc"><h1>怎麼知道是真的？</h1><p>看到一句話，先問三個問題：誰記下來的？什麼時候記的？別的地方也查得到嗎？</p></section><section class="act" id="fa"></section>
  <section class="sc"><h2>查得到紀錄</h2><ul class="fl"><li>1984 年十月，滿州國中發出 5,200 張觀察表，收回可以用的 3,332 張。另外有十八位學生的家長，每天固定數鷹和獵燈。</li><li>2008 年十月，臺灣的研究者替五隻鷹背上發報器。兩隻在海上失去訊號，另外三隻隔年回到北方繁殖，秋天又往南飛。地圖上的紅線就是牠們。</li><li>2003 年，一隻鷹 9 月 28 日離開日本栃木縣，10 月 16 日到沖繩。</li><li>1964 到 1970 年，有人在宮古島一帶替灰面鵟鷹戴環，放走 2,455 隻，後來找到 95 隻，其中臺灣 6 隻。</li><li>地形、氣溫、雨量、風，都是真的資料。</li></ul>
  <h2>合理推測</h2><ul class="fl"><li>日本的鷹主要沿著琉球的島往南，直接到菲律賓，少數才經過臺灣。</li><li>老鐵山的鷹，可能有一些會到滿州，還沒有人追蹤到。</li></ul>
  <h2>故事想像</h2><ul class="fl"><li>阿海，和他在橋上說的話。</li><li>你「變成鷹」。看到的地形和季節是真的，可是沒有人能真的用鷹的眼睛看。</li><li>活動裡標明「假設」或「練習用」的情境，例如一個家的五十年、六塊水田、布娃娃工廠。</li></ul>
  <h2>讀 1984 年的數字，要小心</h2><ul class="fl"><li>數的是「隻次」。鷹一直繞圈，同一隻可能被數好幾次，也可能被不同的人數到。</li><li>打了幾隻鷹，是學生和家長自己填的，表上還要寫名字。報告自己也說，有些人可能沒有老實寫。</li><li>表格裡有少數數字加起來對不上，差十幾隻。我們照原表使用，沒有改。</li></ul>
  <div class="row"><button class="go" data-go="src">看每一站的史料</button><button class="go s" data-go="map">回到地圖</button></div></section>`;
  mount($('#fa'), FACT); SPY = []; scrollTo(0, 0);
  view({ cam: [124.2, 31, .86, .9, 0], run: [...tracked(), flock(TRK.tg, 1, { col: JAPAN, dash: [], w: .0001, s: 1.6, v: .03 }), ...japan(wide() ? 12 : 6)], marks: [{ t: '滿州', at: MZ, c: 'hot lt' }, { t: '栃木縣', s: '2003 年 9 月 28 日', at: [139.8, 36.7], c: 'geo' }, { t: '沖繩', s: '10 月 16 日', at: [127.9, 26.4], c: 'geo rt' }, { t: '老鐵山', at: LD, c: 'geo lt' }], lg: trackLg(), cap: '照公開的路線圖描繪，位置誤差約 50 公里。' }, 1400); }

/* ---- 觀察卡 ---- */
const card = n => { const L = LS[n], S = slot(n).n; return `<div class="card5"><p><b>觀察卡　${L.name}</b></p><dl>${Object.entries(L.card).map(([k, [a, b]]) => `<div class="${S[k] ? 'ok' : ''}"><dt>${a}</dt><dd>${S[k] ? b : `<button data-see="${k}">還沒填</button>`}</dd></div>`).join('')}</dl></div>`; };
const refresh = n => { $$('[data-card]').forEach(e => e.innerHTML = card(n)); const r = $('.prog'); if (r) { r.innerHTML = ringSvg(doneN(n), nN(n)) + `<span>${doneN(n)} / ${nN(n)}</span>`; r.setAttribute('aria-label', `觀察卡填了 ${doneN(n)} 格，共 ${nN(n)} 格`); } };

/* ---- 一滴水 ---- */
function dropView() { const R = GEO.riv.cj, P = []; for (let i = 0; i < R.length; i += 2) P.push([R[i] / GEO.W, R[i + 1] / GEO.H * EA.AR]); let d = 0, hs = 0, wait = 0; const n = P.length - 1, at = q => { const i = Math.min(n - 1, q | 0), t = q - i; return [lerp(P[i][0], P[i + 1][0], t), lerp(P[i][1], P[i + 1][1], t)]; }, low = [];
  return { cam: [95, 33, .5, .62, -.1], layer: LY.river, cap: '一滴水從青藏高原出發。', on() { let m = 9e9; for (let i = 0; i <= n; i++) { let h = 9e9; for (const [a, b] of [[0, 0], [.004, 0], [-.004, 0], [0, .004], [0, -.004]]) h = Math.min(h, EA.h(P[i][0] + a, P[i][1] + b)); m = Math.min(m, h); low[i] = m; } }, run: { step(dt) { if ((wait += dt) < 1.6) return; const i = Math.min(n - 1, d | 0), h = lerp(low[i], low[i + 1], d - i), s = clamp((low[i] - low[Math.min(n, i + 4)]) / 260, .35, 2.4); d = Math.min(n, d + dt * 7 * s); const p = at(d); EA.K.x = lerp(EA.K.x, p[0] + .03, dt * 1.6); EA.K.z = lerp(EA.K.z, p[1], dt * 1.6); $('.cap').innerHTML = d >= n ? '到海了。從五千公尺一路掉到海平面，水的力量就藏在這段落差裡。' : `海拔約 <b>${(Math.round(h / 10) * 10).toLocaleString()}</b> 公尺。${s > 1.1 ? '這裡很陡，水流得急。' : s < .5 ? '這裡很平，水慢慢流。' : ''}`; }, draw(x, E) { for (let k = 14; k >= 0; k--) { const p = E.at(...at(Math.max(0, d - k * .16)), 600); x.beginPath(); x.arc(p[0], p[1], 7 - k * .38, 0, 7); x.fillStyle = k ? `rgba(63,116,134,${.5 - k * .03})` : '#F7F5EC'; x.fill(); if (!k) { x.strokeStyle = '#2B5566'; x.lineWidth = 3; x.stroke(); } } } } }; }

/* ---- 捲到哪裡，地圖就換到哪裡 ---- */
const spy = (el, v) => el && SPY.push([el, v]);
function look() { if (!SPY.length || WP.on) return; const y = wide() ? innerHeight * .46 : stage.getBoundingClientRect().bottom + (innerHeight - stage.getBoundingClientRect().bottom) * .4; let b = SPY[0]; for (const s of SPY) if (s[0].getBoundingClientRect().top <= y) b = s; if (b !== spyAt) { spyAt = b; cur = b[0].dataset.k || ''; $$('.tog button', b[0]).forEach(t => t.setAttribute('aria-pressed', t.dataset.v === ({ wind: '7', ppl: '99' }[t.parentNode.dataset.tog] || ''))); if (b[1]) { const r = b[1](); if (r?.cam) view(r); } } }
let lk = 0; addEventListener('scroll', () => { if (!lk) lk = requestAnimationFrame(() => { lk = 0; look(); }); }, { passive: true }); addEventListener('resize', look);

/* 做一個活動 */
function mount(box, a, done) { box.innerHTML = `<h3>${a.head}</h3>${a.task ? `<p>${a.task}</p>` : ""}<div class="play"></div>`; ACT[a.type]($('.play', box), a, done || (() => { })); if (a.scene) SPY.push([box, () => { a.scene(); }, a.hit]); return a; }
const WINDSTOP = [['蒙古', [103, 46.5, .5, .75, 0], '大陸很冷。空氣又冷又重，往外吹。這時候的風很乾。', [[104, 47.5], '高氣壓', 'hot']], ['東海', [124.5, 29.5, .44, .75, 0], '風吹過溫暖的海，一路吸水氣，慢慢變溼。', [[124.5, 29.5], '吸水氣', 'hot']], ['臺灣東北部', [121.9, 25.1, .2, .7, 0], '溼溼的風撞上山，往上抬，變冷，下雨。所以宜蘭、基隆的冬天常常在下雨。', [[121.75, 24.9], '迎風面', 'hot']], ['恆春半島', [120.9, 22.6, .2, .7, .2], '水氣掉光了。風越過中央山脈的尾端往下衝，又乾又強，就是落山風。', [[120.8, 22.05], '滿州', 'hot']]];
function gale(box) { let k = 0; const w = winds({ s: 0 }), sc = () => { const s = WINDSTOP[k]; view({ cam: s[1], ex: k > 1 ? .5 : 1, run: w, marks: [{ t: s[3][1], at: s[3][0], c: s[3][2] }], cap: `一月的風　${s[0]}` }, 2400); }, show = () => { box.innerHTML = `<div class="tog">${WINDSTOP.map((s, i) => `<button data-g="${i}" aria-pressed="${i === k}">${s[0]}</button>`).join('')}</div><p role="status">${WINDSTOP[k][2]}</p>${k < 3 ? '<button class="go" data-gn>跟著風走</button>' : ''}`; }; box.onclick = e => { const b = e.target.closest('[data-g]'); if (b) k = +b.dataset.g; else if (e.target.closest('[data-gn]')) k++; else return; show(); sc(); }; show(); return sc; }

/* ---- 一課 ---- */
const heroView = () => ({ ex: .7, cam: [121.05, 38.25, .155, .56, .1], run: flock(LTS, wide() ? 30 : 16, { v: .005, w: .03, s: .85 }), marks: [{ t: '老鐵山', s: '遼東半島最南端', at: LD, c: 'hot rt' }, { t: '渤海海峽', at: [120.72, 38.3], c: 'geo lt' }, { t: '山東半島', at: [121.2, 37.2], c: 'geo rt' }], cap: '十月，北風。鷹從陸地的最南端過海。' });
LS[1].hero = heroView; LS[1].sayv = () => ({ cam: [119.5, 31.6, .72, .84, 0], layer: LY.brd, marks: [{ t: '老鐵山', at: LD, c: 'hot' }, { t: '滿州', at: MZ, c: 'geo' }], run: [flock(LTS, wide() ? 12 : 8), ...tracked()], lg: keys([[REAL, '2009 年秋，三隻鷹被追蹤到的路線']]), cap: '老鐵山到滿州，直線大約 1,850 公里。' });
/* 鷹看得到的、要問人才知道的 */
const clue = (n, t) => t.replace(/\{([^|]+)\|([^}]+)\}/g, `<a class="clue" href="#${n}/read/$1" data-see="$1">$2</a>`);
function lesson(n, tab = 'read', at) { document.body.className = tab === 'read' ? 'les' : 'les quiz'; closeOp(); NO = n; const L = LS[n]; SPY = []; spyAt = null;
  head.innerHTML = `<button class="brand" data-go="map">抬頭的人</button><div class="tabs" role="tablist">${[['read', '課文重點'], ['test', '作答'], ['review', '回顧檢核']].map(([k, t]) => `<button role="tab" data-tab="${k}" aria-selected="${k === tab}">${t}</button>`).join('')}</div><button class="prog" data-see="card"></button>`; main.innerHTML = '<div id="pane"></div>'; refresh(n); if (tab === 'read') read(n); else { view(L.hero()); tab === 'test' ? test(n) : review(n); }
  if (at) requestAnimationFrame(() => { $('#s-' + at)?.scrollIntoView({ block: 'start', behavior: 'auto' }); look(); }); else { scrollTo(0, 0); look(); } }
function read(n) { const L = LS[n], S = slot(n), P = $('#pane');
  P.innerHTML = `<section class="sc hero" id="s-top"><p class="sub">${L.sub}</p><h1>${L.title}</h1>${L.lead.map(t => `<p>${t}</p>`).join('')}</section>
  <section class="sc" id="s-say"><p class="who"><b>你是一隻灰面鵟鷹</b><em class="j${L.hawk[0]}">${L.hawk[1]}</em></p><p class="soft">${L.hawk[2]}</p>
  <h3 class="h3s">你從天上看見</h3><blockquote>${L.see.map(t => `<p>${clue(n, t)}</p>`).join('')}</blockquote>
  <h3 class="h3s">天上看不到，要查紀錄才知道</h3><ul class="rec">${L.rec.map(([t, src]) => `<li>${clue(n, t)}${src ? `<small>${src}</small>` : ''}</li>`).join('')}</ul><p class="soft">畫線的地方是線索，後面都有一段課文。照順序往下讀，或直接點你好奇的那一條。</p><div data-card></div></section>
  ${L.nodes.map(o => `<section class="sc node" id="s-${o.k}" data-k="${o.k}"><h2>${o.h.replace(/。$/, '')}</h2><p class="sub">${o.t}</p><p class="one">${o.one}</p>${word(o.p)}</section>${o.act ? `<section class="act" id="a-${o.k}"></section>` : ''}${o.act2 ? `<section class="act" id="b-${o.k}"></section>` : ''}<section class="sc tail">${o.deep ? `<details><summary>${o.deep[0]}</summary><p>${word(o.deep[1])}</p></details>` : ''}<div class="chk" id="c-${o.k}"></div></section>`).join('')}
  ${n === 1 ? extra1() : extras(L)}
  ${stop84(n)}
  <section class="sc" id="s-ask"><p class="sub">帶走一個問題</p><h2>${L.ask.q}</h2><div class="op" id="askme">${L.ask.o.map((t, i) => `<button data-a="${i}" aria-pressed="${S.a === i}">${t}</button>`).join('')}</div><p role="status">${S.a === undefined ? '沒有標準答案，也不計分。' : L.ask.re}</p></section>
  <section class="sc" id="s-end"><p>這一課的課文看完了。去作答，看看自己真的會了幾成。</p><div class="row"><button class="go" data-tab="test">去作答</button>${n < 6 ? `<button class="go s" data-go="${n + 1}">下一站：${STN[n][0]}</button>` : ''}<button class="go s" data-go="map">回到地圖</button></div><details class="cred"><summary>資料從哪裡來</summary><p>${L.credit}</p></details></section>`;
  spy($('#s-top'), L.hero); spy($('#s-say'), L.sayv);
  L.nodes.forEach(o => { spy($('#s-' + o.k), o.view); if (o.act) mount($('#a-' + o.k), o.act); if (o.act2) mount($('#b-' + o.k), o.act2); askQ($('#c-' + o.k), o.check, f => { const nw = !S.n[o.k]; rec(o.k, f); S.n[o.k] = 1; save(); if (nw) { refresh(n); const c = L.card[o.k], b = document.createElement('p'); b.className = 'got'; b.innerHTML = `觀察卡「${c[0]}」填好了：<b>${c[1]}</b>`; $('#c-' + o.k).append(b); } }); });
  n === 1 ? wire1(S, L) : wireN(n, S, L); refresh(n);
  $('#askme').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; S.a = +b.dataset.a; save(); $$('#askme button').forEach(x => x.setAttribute('aria-pressed', x === b)); say($('#s-ask'), L.ask.re); }; }

/* 第一課自己的四段 */
const extra1 = () => `<section class="sc" id="s-cut"><h2>切開中國</h2><p>前面五段，地形和雨是分開看的。現在自己拉一條線，把地圖切開，看看地底下的高低，和地面上的雨，是怎麼疊在一起的。</p></section><section class="act" id="a-cut"></section>
  <section class="sc" id="s-year"><h2>數字變大，就是鷹變多嗎？</h2><p>老鐵山每年秋天都有人數鷹。先看數字，再想一想能說什麼。</p><div id="year"></div></section>
  <section class="sc" id="s-gale"><p class="sub">補充延伸</p><h2>跟著這陣風，走到滿州</h2><p>把鷹吹過渤海的那陣風，和吹倒你家門口盆栽的落山風，是同一陣風。中間發生了什麼事？</p><div id="gale"></div></section>
  <section class="sc" id="s-sea"><p class="sub">補充延伸</p><h2>為什麼要等風？</h2><p>鷹過海的時候，不太拍翅膀。牠在陸地上找到往上升的熱空氣，一圈一圈繞高，再把高度換成距離，一路滑過去。海上幾乎沒有熱空氣，飛低了就只能自己拍。</p><p>你來安排這趟飛行，讓牠拍最少的翅膀。</p><div class="act" id="a-sea"></div><p class="soft">用的是簡化的數字：無風時，每下降 1 公尺可以前進 10 公尺。真的鷹會一直調整。</p></section>
  <section class="sc" id="s-card"><div class="act" id="a-chain"></div><div data-card></div></section>`;
function wire1(S, L) {
  mount($('#a-cut'), { type: 'cut', head: '動手　拉一條線', task: '在地圖上拖動 A 和 B，再按「切開」。試試看完成這兩件事：' });
  years($('#year')); spy($('#s-year'), heroView); spy($('#s-gale'), gale($('#gale'))); ACT.strait($('#a-sea'), {}, () => { S.n.sea = 1; save(); }); spy($('#s-sea'), heroView);
  mount($('#a-chain'), { type: 'order', ...L.chain }, () => { S.n.chain = 1; save(); refresh(1); });
  wire84(1, S); }
/* 其他五課共用 */
const extras = L => L.extra.map(e => `<section class="sc" id="s-${e.id}">${e.sub ? `<p class="sub">${e.sub}</p>` : ''}<h2>${e.h}</h2>${word(e.p)}</section>${e.act ? `<section class="act" id="a-${e.id}"></section>` : ''}`).join('') + '<section class="sc" id="s-card"><div data-card></div></section>';
function wireN(n, S, L) { L.extra.forEach(e => { spy($('#s-' + e.id), e.view); if (e.act) mount($('#a-' + e.id), e.act, () => { S.n[e.id] = 1; save(); }); }); spy($('#s-card'), L.hero); wire84(n, S); }

/* 兩個年份：老鐵山數到的猛禽 */
function years(b) { const D = [['從前', null, '沒有固定數'], ['2023', 85567], ['2025', 116504, '數了 83 天'], ['2026', 188042, '數了 82 天']], m = 188042; b.innerHTML = `<div class="yrs" role="img" aria-label="老鐵山秋天數到的猛禽：2023 年 85,567 隻，2025 年 116,504 隻，2026 年 188,042 隻，2018 年以前沒有固定計數">${D.map(d => `<div><b>${d[1] ? d[1].toLocaleString() : '？'}</b><i class="${d[1] ? '' : 'none'}" style="height:${d[1] ? d[1] / m * 100 : 62}%"></i><span>${d[0]}</span><small>${d[2] || ''}</small></div>`).join('')}</div><p class="soft">老鐵山每年秋天數到的猛禽，不只灰面鵟鷹一種。保護區從 2018 年起，每年固定派人去數。</p><div id="yq"></div>`;
  askQ($('#yq'), { q: '從 2025 到 2026 年，數到的鷹多了六成。可以直接說「鷹變多了六成」嗎？', o: ['還不行，也可能是天氣好、風向對，比較多鷹剛好從這裡過', '可以，數字變大就是鷹變多', '不行，因為鷹根本不能數'], why: '兩年數的天數差不多，這讓比較公平一點。可是風向一變，鷹就換路走。要連續看很多年，才知道是不是真的變多。沒有數字的那些年，也不表示沒有鷹，只表示沒有人固定在數。' }); }

/* ---- 作答：三輪 ---- */
const RN = [['白環', '基礎', '先確定課文讀懂了'], ['琥珀環', '進階', '換一個情境，還認得出來嗎'], ['金環', '挑戰', '兩個觀念合在一起，像會考題']];
function test(n) { const S = slot(n), Q = LS[n].rounds, day = S.d ||= [], open = r => !r || S.free || (S.r[r - 1] && day[r - 1] !== today()) || (!S.r[r - 1] && S.hv >= r); $('#pane').innerHTML = `<section class="sc"><h2>三輪，越來越難</h2><p>每輪做完，隔天再開下一輪。隔一天還記得，才是真的記得。</p>${HOST ? '<p class="soft">課文的節點全部做完，再答對這一輪的八成，星盤上這一課的星就會亮。</p>' : ''}<ol class="rd">${RN.map((x, r) => `<li class="r${r}"><button ${open(r) ? `data-round="${r}"` : 'disabled'}><i></i><b>${x[0]}　${x[1]} ${Q[r].length} 題</b><span>${x[2]}</span><em>${S.r[r] ? `最好 ${S.r[r] - 1} / ${Q[r].length}` : open(r) ? '可以開始' : S.r[r - 1] ? '明天開放' : '先做上一輪'}</em></button></li>`).join('')}</ol>${S.free || !PREVIEW ? '' : '<p class="soft">校長預覽用，上線前會拿掉：<button class="go s" data-free>現在就打開三輪</button></p>'}</section>`; }
function round(n, r) { const S = slot(n); $('#pane').innerHTML = `<section class="sc"><p class="sub">${RN[r][0]}　${RN[r][1]}</p><div id="qz"></div></section>`; scrollTo(0, 0); quiz($('#qz'), LS[n].rounds[r], (ok, log) => { S.r[r] = Math.max(S.r[r], ok + 1); (S.d ||= [])[r] ||= today(); save(); attempt(n, r, ok, log); $('#qz').innerHTML = `<h2>第一次就答對 ${ok} / ${log.length} 題</h2>${analyse(log)}<div class="row"><button class="go" data-tab="review">到回顧檢核</button><button class="go s" data-tab="test">回到三輪</button><button class="go s" data-round="${r}">再做一次</button></div>`; scrollTo(0, 0); }, 1); }

/* ---- 事件 ---- */
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
function route() { const [p, t, a] = location.hash.slice(1).split('/'); if (p === 'open' || !p && !ST.seen) return opening(0); if (p === 'facts') return facts(); if (p === 'src') return sources(); if (p === 'form') return obs(); if (p === 'end') return ending(0); if (p === 'mine') return mine(); if (p === 'exam') return exam(); if (+p && LS[p]) { lesson(+p, t || 'read', a); if (PRAC && t === 'review') { const k = PRAC; PRAC = ''; practice(k); } return; } home(); }
addEventListener('hashchange', route);
Object.assign(WP, { bp: 961, sel: 'main .word', ready: () => !!SPY.length && document.body.classList.contains('les') && !document.body.classList.contains('quiz'), words: () => LS[NO].words, pics: () => PICS3[NO], stage: () => stage, world: () => stage, at: (q, up) => EA.at(...EA.un(...q), up || 1500), map: async o => { const sm = innerWidth <= 961, v = { ...o.v }; if (sm && v.cam) { v.cam = v.cam.slice(); v.cam[2] *= 1.22; } EA.off(0, sm ? .22 : 0); await view(v, 1300); }, back: () => { EA.off(0, 0); const r = spyAt?.[1]?.(); if (r?.cam) view(r, 1300); look(); } });
let PRAC = ''; const TOG = { ppl: v => { const b = LS[2].nodes[1].view(); view({ ...b, stay: 1, layer: LY.people(+v, 4.2) }, 1); }, prov: v => EA.layer(LY.prov(v === '' ? undefined : +v)), wind: v => { const jan = v === '1', b = LS[1].nodes[3].view(); view(jan ? { ...b, layer: LY.rainM(0), run: winds({ s: 0 }), marks: [{ t: '高', at: [103, 47.5], c: 'hi' }, { t: '低', at: [141, 40], c: 'lo' }], cap: '一月。風從大陸往海上吹，大部分地方幾乎不下雨。' } : b, 900); } };
document.addEventListener('click', e => { const q = s => e.target.closest(s); let b; $('.tip')?.remove();
  if (b = q('.word')) { const w = b.textContent, t = document.createElement('div'); t.className = 'tip'; t.setAttribute('role', 'status'); t.innerHTML = `<b>${w}</b>　${LS[NO].words[w] || ''}`; document.body.append(t); return; }
  if (b = q('[data-go]')) return go(b.dataset.go); if (b = q('[data-tab]')) return go(NO + '/' + b.dataset.tab); if (b = q('[data-round]')) return round(NO, +b.dataset.round); if (q('[data-free]')) { slot(NO).free = 1; save(); return test(NO); } if (b = q('[data-prac]')) { const k = b.dataset.prac, n = CON[k].n; if (!$('#pane') || NO !== n || location.hash.slice(1).split('/')[1] !== 'review') { PRAC = k; return go(n + '/review'); } document.body.className = 'les quiz'; $$('.tabs button').forEach(t => t.setAttribute('aria-selected', t.dataset.tab === 'review')); return practice(b.dataset.prac); }
  if (b = q('[data-self]')) { const [k, j] = b.dataset.self.split('|'), y = scrollY; ST.self[k] = +j; save(); review(NO); scrollTo(0, y); return $(`[data-self="${k}|${j}"]`)?.focus({ preventScroll: true }); }
  if (b = q('[data-w]')) { const p = b.parentNode, i = +b.dataset.w; ST.why[p.dataset.why] = i; save(); $$('button', p).forEach(x => x.setAttribute('aria-pressed', x === b)); p.nextElementSibling.textContent = WHY[i][1]; return; }
  if (b = q('[data-see]')) { e.preventDefault(); const k = b.dataset.see, t = $('#s-' + k); return t ? t.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }) : go((CON[k]?.n || NO) + '/read/' + k); }
  if (b = q('[data-tog] button')) { $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)); return TOG[b.parentNode.dataset.tog](b.dataset.v || b.dataset.n || ''); }
  if (b = q('[data-view]')) { const o = LS[NO].nodes.find(x => x.views?.[b.dataset.view]); return view(o.views[b.dataset.view]()); }
  if (b = q('[data-pin]')) { if (document.body.classList.contains('home')) return go(String(+b.dataset.pin + 1)); return spyAt?.[2]?.(+b.dataset.pin); }
  if (b = q('[data-z]')) return EA.zoom(+b.dataset.z);
  if (b = q('[data-clear]')) { if (b.dataset.sure) { localStorage.removeItem(KEY); Object.keys(ST).forEach(k => delete ST[k]); ST.L = {}; ST.c = {}; ST.self = {}; ST.due = {}; ST.why = {}; return go('open'); } b.dataset.sure = 1; b.textContent = '再按一次就清除'; } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('.tip')?.remove(); });
if (LINK > 1 || LINK && ST.seen) history.replaceState(null, '', '#' + LINK);
route();
