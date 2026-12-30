/* ===== 舊信 ===== */
const STAMP = '<svg class="stamp" viewBox="0 0 60 74" aria-hidden="true"><rect width="60" height="74" fill="#EFE4CC"/><rect x="5" y="5" width="50" height="64" fill="#7C8F86"/><path d="M5 52Q18 38 30 47T55 40V69H5Z" fill="#4E6259"/><path d="M5 60Q22 50 36 57T55 54V69H5Z" fill="#3C4E47"/><path d="M12 26Q20 18 29 25L31 22L33 25Q42 17 49 23Q41 24 35 31L33 37H29L27 31Q21 25 12 26Z" fill="#EFE4CC"/><text x="50" y="65" text-anchor="end" font-size="11" fill="#EFE4CC">貳圓</text></svg>';
const postmark = d => `<svg class="pm" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#7A3B2E" stroke-width="3"><circle cx="60" cy="60" r="50"/><circle cx="60" cy="60" r="33" stroke-width="2"/></g><g fill="#7A3B2E" text-anchor="middle" font-size="15"><text x="60" y="25">滿　州</text><text x="60" y="65">${d}</text><text x="60" y="107">送　達</text></g></svg>`;
const envHTML = (name, o = {}) => `<span class="env ${o.cls || ''}" ${o.style ? `style="${o.style}"` : ''} aria-hidden="true">${name === '　' ? '' : STAMP}${name === '　' ? '' : '<span class="ad">臺灣省　　　縣　　　鎮<br>　　　路　　巷　　　號</span>'}<span class="nm">${name}${name === '　' ? '' : '<small>收</small>'}</span><span class="fr">滿州　老師　寄</span>${o.pm ? postmark(o.pm) : ''}</span>`;
/* 畢業照：信送到一封，那個人就清楚一點 */
const photo = t => `<figure class="photo"><div><img src="a/photo.webp" alt="褪色的黑白照片，六個學生站在老教室前面，臉已經看不清楚"><i style="${maskOf(stars())}"></i></div><figcaption>${t || '民國 65 年 6 月　畢業紀念'}</figcaption></figure>`;
const maskOf = a => { const g = a.length ? a.map(n => { const E = [-9, 19, 33.6, 50.6, 64, 79, 109]; return `linear-gradient(90deg,#0000 ${E[n - 1] - 1}%,#000 ${E[n - 1] + 1}%,#000 ${E[n] - 1}%,#0000 ${E[n] + 1}%)`; }).join(',') : 'linear-gradient(#0000,#0000)'; return `-webkit-mask:${g};mask:${g}`; };
let lastFocus;
function letter(kind) {
  const re = kind === 'reply', sev = kind === 'seven', box = $('#desk'), who = sev ? '　' : re ? '老師' : L.name; lastFocus = document.activeElement;
  const body = sev ? STORY.seven : re ? L.reply : L.letter.body, clue = t => t.replace(/\{([\w-]+)\|(.+?)\}/g, '<a class="clue" href="#" data-to="$1">$2</a>');
  box.className = 'desk ' + (re ? 're' : ''); box.hidden = false; document.body.classList.add('reading'); if (T) T.pause = true;
  box.innerHTML = `<div class="dt"><button data-plain>改成橫排</button><button data-shut>收起來</button></div><button class="open1" aria-label="拆開信封">${envHTML(who, { cls: re ? 'new' : 'big', pm: re ? S.pass || '' : '' })}<b>點信封，拆開它</b></button><div class="sheet" hidden><i></i><i></i><i></i><div class="tx" tabindex="0" aria-label="信的內容">${body.map(p => `<p>${clue(p)}</p>`).join('')}</div></div><p class="after" hidden>${sev ? '' : re ? (L.after || '') : L.letter.note || '信裡畫線的句子就是線索。點一句，開始找。'}</p>`;
  $('.open1', box).focus({ preventScroll: true });
  $('.open1', box).onclick = () => { box.classList.add('opening'); setTimeout(() => { $('.sheet', box).hidden = false; requestAnimationFrame(() => box.classList.add('opened')); }, calm ? 0 : 900); setTimeout(() => { const af = $('.after', box), tx = $('.tx', box); if (!af) return; if (tx.scrollWidth > tx.clientWidth + 8) af.textContent = '往右滑，把信看完。' + af.textContent; af.hidden = false; tx.focus({ preventScroll: true }); if (kind === 'old') { S.read = 1; save(); mark(); } if (sev) { ST.seven = 1; save(); } }, calm ? 30 : 2900); };
  box.onclick = e => { if (e.target.closest('[data-shut]')) { shut(); if (sev) last(); } const b = e.target.closest('[data-plain]'); if (b) { box.classList.toggle('plain'); b.textContent = box.classList.contains('plain') ? '改成直排' : '改成橫排'; } };
}
function shut() { const b = $('#desk'); if (b.hidden) return; b.hidden = true; b.innerHTML = ''; document.body.classList.remove('reading'); if (T) { T.pause = false; T.wake(); } lastFocus?.isConnected && lastFocus.focus({ preventScroll: true }); }
addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });

/* ===== 總覽 ===== */
const PLACES = [['臺北', 121.53, 25.05], ['臺中', 120.67, 24.15], ['高雄', 120.31, 22.63], ['花蓮', 121.605, 23.98], ['臺東', 121.14, 22.755], ['玉山', 120.957, 23.47]];
let night = 0;
const prog = n => { const s = ST.L[n], l = LS[n]; if (s?.star) return '已送達'; if (!s) return ''; const k = l.nodes.filter((_, i) => fullN(n, i + 1)).length; return k || s.read ? `線索 ${k} / ${l.nodes.length}` : ''; };
function cover() {
  main.onclick = null; bbOff(); $('nav.tabs').hidden = true; L = S = null; N = 0; topping = true; cur = 'cover'; night = 0; tapMap = null; fx.innerHTML = ''; document.body.className = 'topping'; $('.tip').hidden = true; scrollTo(0, 0); const n = stars().length, nx = [1, 2, 3, 4, 5, 6].find(i => !star(i));
  main.innerHTML = `<div class="hero"><h1><span>六封沒有</span><span>寄到的信</span></h1><p class="sub">國中地理　七年級下學期（第二冊）</p><p class="lead">${STORY.lead[n] || STORY.lead[1]}</p><div class="row"><button class="go" ${nx ? `data-les="${nx}"` : 'data-seven'}>${nx ? n || slot(nx).read ? `打開${LS[nx].name}的信` : '打開鐵盒' : '拆第七封信'}</button>${!nx && ST.seven ? '<button class="go s" data-room="lamp">最後一盞燈</button>' : ''}<button class="go s ph" data-z="night">看夜晚</button></div>
    <ol class="six">${[1, 2, 3, 4, 5, 6].map(i => `<li><button data-les="${i}"><b>${LS[i].name}</b><span>第${CN[i - 1]}課　${LS[i].topic}</span><i>${prog(i)}</i></button></li>`).join('')}</ol>
    <ul class="six ex"><li><button data-room="board"><b>黑板</b><span>複習　例題、名詞、錯題</span><i>${ST.bad.length ? ST.bad.length + ' 題要補' : ''}</i></button></li><li><button data-room="atlas"><b>地圖櫃</b><span>深入　各縣市的真實資料</span><i>${ST.atlas ? '看過了' : ''}</i></button></li><li><button data-room="exam"><b>第七封信</b><span>會考練習　六課混合</span><i>${ST.exam ? '最高 ' + ST.exam + ' 題' : ''}</i></button></li><li><button data-room="marks"><b>批改簿</b><span>分析　哪裡會了、哪裡要補</span><i>${Object.keys(CON).filter(k => rate(k) !== null && rate(k) < .8).length || ''}${Object.keys(CON).some(k => rate(k) !== null && rate(k) < .8) ? ' 個要補' : ''}</i></button></li></ul>${HOST ? '' : `<p class="demo"><a href="${STARMAP}">回學習星盤</a></p>`}</div>
    <div class="tin"><div class="fan">${[1, 2, 3, 4, 5, 6].map((i, k) => `<button data-les="${i}" aria-label="拿起${LS[i].name}的信" class="${i === nx ? 'up' : ''}" style="--r:${[-9, -5, -2, 2, 5, 9][k]}deg">${envHTML(LS[i].name, { pm: star(i) ? slot(i).pass : '' })}</button>`).join('')}</div><div class="box"></div></div>`;
  coverView(true);
}
function coverView(first) {
  const tall = innerWidth <= 900, a = first && !calm && T && !T.seen, cam = tall ? { x: .505, z: .56, d: 2.2, p: .92, y: -.32 } : { x: .515, z: .565, d: 1.22, p: .72, y: -.45 };
  stage.className = 'stage ' + (night ? 'night' : ''); cap.textContent = ''; bars3 = null; if (T) T.mist = 1; T?.things?.([]); glow = [HM, ...stars().map(i => LS[i].home)];
  const near = a => stars().some(i => Math.hypot(LS[i].home[0] - a[0], LS[i].home[1] - a[1]) < 11);
  marks([...PLACES.filter(p => !near(G(p[1], p[2]))).map(p => ({ at: G(p[1], p[2]), t: p[0], c: 'geo' })), { at: HM, t: '滿州', s: '老教室', c: 'hot' }, ...stars().filter(i => i < 6).map(i => ({ at: LS[i].home, t: LS[i].name, s: LS[i].place, c: 'hot' }))]);
  if (!T) return; T.seen = 1; T.layers(night ? { nt: 1, li: 1 } : {}); off = tall ? [0, .14] : [-.30, -.12];
  if (a) { Object.assign(T.K, { ...cam, d: cam.d * 1.25, p: 1.35, y: -1.1 }); T.fly(cam, 3200, () => topping && T.idle(cam.y)); } else T.fly(cam, 1800, () => topping && T.idle(cam.y));
}
const prologue = () => cine(STORY.pro, { cls: 'put', cam: [47, 89, 4.2, .5, .3], glow: [HM], skip: 1, btn: '打開鐵盒', ms: 9000 }, () => { ST.pro = 1; save(); open(1); });

/* ===== 一課 ===== */
const needN = (n, k) => { const l = LS[n]; return l.secs.filter(s => s.node === k && s.act).map(s => s.id).concat(l.check[k] ? ['q' + k] : []); }, fullN = (n, k) => { const s = ST.L[n]; return !!s && needN(n, k).every(x => s.n[x]); };
const full = k => fullN(N, k), count = () => L.nodes.filter((_, i) => full(i + 1)).length, did = k => { S.n[k] = 1; save(); mark(); };
const code = k => k === 'r' ? '複習' : k === 'd' ? '深入' : `${N}-${k}`;
const tocHTML = () => `<ol class="toc">${L.nodes.map((n, i) => `<li><button data-to="${n[2]}" data-n="${i + 1}">${N}-${i + 1}　${n[0]}<small>${n[1]}</small><i></i></button></li>`).join('')}<li><button data-to="s-r" data-n="r">複習　把線索再想一遍<small>名詞配對和是非題，舊的觀念也會混進來</small><i></i></button></li><li><button data-to="${L.secs.find(s => s.node === 'd').id}" data-n="d">深入　${L.deep}<small>課本以外，用真實資料多想一步</small><i></i></button></li></ol>`;
const sec = (id, code, title, html, c = '') => `<section id="${id}" class="${c}">${code ? `<p class="code">${code}</p>` : ''}${title ? `<h2>${title.replace(/[^，？。]+[，？。]?/g, '<span>$&</span>')}</h2>` : ''}${html}</section>`;
const shard = n => `<div class="shard" data-n="${n}" role="status"></div>`;
function mark() {
  if (!L) return; $$('.toc [data-n]').forEach(e => { const k = isNaN(e.dataset.n) ? e.dataset.n : +e.dataset.n, nd = k === 'r' ? ['r'] : needN(N, k); e.querySelector('i').textContent = nd.every(x => S.n[x]) ? k > 0 ? '已解開' : '做完了' : nd.some(x => S.n[x]) ? '進行中' : ''; });
  $$('.shard').forEach(e => { const k = +e.dataset.n, miss = needN(N, k).filter(x => !S.n[x]).length; e.classList.toggle('got', !miss); e.innerHTML = miss ? `<b>地址碎片 ${k}</b>這個節點還有 ${miss} 件事沒完成，做完就會拿到碎片。` : `<b>拿到地址碎片 ${k}</b>${L.shards[k - 1]}`; }); send(); end();
}
const candid = () => S.lv === 1 ? L.homes.filter(h => !h.hard) : L.homes;
const kmTo = h => { const P = [HM, h].map(p => { const [u, v] = TW.pc(...p); const la = Math.atan(Math.sinh(Math.PI * (1 - 2 * (218 + v * 7) / 512))), lo = ((u - .5) * 7 + 428) / 512 * 2 * Math.PI; return [la, lo]; }), a = Math.sin((P[0][0] - P[1][0]) / 2) ** 2 + Math.cos(P[0][0]) * Math.cos(P[1][0]) * Math.sin((P[0][1] - P[1][1]) / 2) ** 2; return Math.round(12742 * Math.asin(Math.sqrt(a))); };
function send() {
  const b = $('#s-send .in'); if (!b) return; const c = count(), nn = L.nodes.length, ready = c === nn || S.lv === 3;
  b.innerHTML = S.sent ? `<h2>信送到了</h2><div class="mark ok">送達<small>${L.full}</small></div>${L.arrive.map(p => `<p>${p}</p>`).join('')}<p><b>最後一步：到「作答」完成 10 題，答對 8 題，信就會蓋上郵戳，${L.name}會回信。</b></p><div class="row"><button class="go" data-tab="test">去蓋郵戳</button><button class="go s" data-resend>再送一次</button></div>` :
    `<h2>${L.where}</h2><div class="lv" role="group" aria-label="難度">${['簡單', '完整', '挑戰'].map((t, i) => `<button data-lv="${i + 1}" aria-pressed="${S.lv === i + 1}">${t}</button>`).join('')}</div><p class="soft">${[`有${CN[nn - 1]}塊碎片，四個地點。`, `有${CN[nn - 1]}塊碎片，六個地點。`, '不看碎片，只靠信裡的話，從六個地點找出來。'][S.lv - 1]}</p>${S.lv < 3 ? `<ol class="sh">${L.shards.map((t, i) => `<li>${full(i + 1) ? t : `（還沒拿到，先完成節點 ${N}-${i + 1}）`}</li>`).join('')}</ol>` : `<p class="slip">「${L.letter.clue.join('……')}」</p>`}
    <p>${ready ? '把信投到你認為對的地方：' : `還差 ${nn - c} 塊碎片。也可以選「挑戰」，直接試試看。`}</p><div class="pick">${candid().map(h => `<button data-home="${L.homes.indexOf(h)}" ${ready ? '' : 'disabled'}>${h.n}</button>`).join('')}</div><div id="back" role="status"></div>`;
  if (cur === 's-send') VIEW['s-send']();
}
/* 信從滿州飛起來，沿著弧線落到目的地 */
function deliver(i) {
  if (flying || S.sent || (count() < L.nodes.length && S.lv < 3)) return; const h = L.homes[i], stay = h.ok && N === 6, A = TW.pc(...HM), B = TW.pc(...h.at), t0 = performance.now(), TT = calm || !T ? 1 : stay ? 1800 : 3000, far = Math.hypot(A[0] - B[0], A[1] - B[1]); $('#back').innerHTML = '';
  if (cur !== 's-send') { cur = 's-send'; VIEW['s-send'](); } flying = 1; fx.innerHTML = '<svg class="route"><polyline/></svg><span class="fly">' + envHTML(L.name) + '</span>'; const e = $('.fly', fx), line = $('polyline', fx), pos = q => [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q, .006 + Math.sin(q * Math.PI) * (.03 + far * .13)];
  const step = t => { const k = Math.min(1, Math.max(0, t - t0) / TT), q = k * k * (3 - 2 * k); if (T) { const p = T.at(...pos(q)), n = T.at(...pos(Math.min(1, q + .02))); e.style.transform = `translate(${p[0]}px,${p[1]}px) translate(-50%,-50%) rotate(${stay ? 0 : (Math.atan2(n[1] - p[1], n[0] - p[0]) * 57.3 + 90) * .5}deg)`; line.setAttribute('points', Array.from({ length: 41 }, (_, j) => T.at(...pos(q * j / 40)).slice(0, 2).map(v => v.toFixed(1)).join()).join(' ')); }
    if (k < 1) return requestAnimationFrame(step); setTimeout(() => { flying = 0; fx.innerHTML = '';
      if (h.ok) { S.sent = 1; if (S.pass) S.star = 1; save(); crest(N); cine(L.lit(kmTo(h.at)), { cls: 'night', cam: L.litCam, pins: [{ t: L.place, s: L.name + '的家', at: h.at, c: 'hot' }], glow: [HM, h.at], btn: '繼續' }, () => { mark(); cur = ''; spot(); $('#s-send').scrollIntoView(); }); } else { $('#back').innerHTML = `<div class="mark no">退件<small>${h.n}</small></div><p><b>退件原因：</b>${h.why}</p><button class="go s" data-to="${h.go}">回去看這一段</button>`; $('#back').scrollIntoView({ block: 'nearest' }); spot(); } }, calm ? 0 : 500); };
  requestAnimationFrame(step);
}
const SKY = { b: [[310,5],[314,58],[239,80],[215,42],[162,38],[118,30],[59,64]], t: [[513,93],[510,104],[398,182],[391,197],[287,287],[287,302]] };
const skySVG = () => { const { b, t } = SKY, c = L ? count() / L.nodes.length : 0; return `<svg viewBox="-6 -24 640 356" role="img" aria-label="大熊座：北斗七星是第一冊，三台六星是第二冊"><polyline points="${[b[6], b[5], b[4], b[3], b[0], b[1], b[2], b[3]].join(' ')}" fill="none" stroke="#8FA1B0" opacity=".6"/>${b.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="#DDE5EA"/>`).join('')}<text x="60" y="112">北斗七星　第一冊</text><path d="M513 93L510 104M398 182L391 197M287 287L287 302" stroke="#8FA1B0"/>${t.map((p, i) => star(i + 1) ? `<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="#F3D9A4" opacity=".22"/><circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#FFF3D6"/>` : `<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="${i + 1 === N ? '#DDE5EA' : '#7F8E9A'}"/>${i + 1 === N ? `<circle cx="${p[0]}" cy="${p[1]}" r="16" fill="none" stroke="#F3D9A4" stroke-width="2.4" stroke-dasharray="${100.5 * c} 101" transform="rotate(-90 ${p[0]} ${p[1]})"/>` : ''}`).join('')}<text x="624" y="150" text-anchor="end">上台　第一、二課</text><text x="374" y="196" text-anchor="end">中台　第三、四課</text><text x="308" y="302">下台　第五、六課</text></svg>`; };
function end() {
  const b = $('#s-end .in'); if (!b) return; const nx = N < 6 ? `<button class="go" data-les="${N + 1}">打開${LS[N + 1].name}的信</button>` : stars().length === 6 ? '<button class="go" data-seven>鐵盒底下，還有一封信</button>' : '';
  b.innerHTML = S.star ? `<h2>地上亮一盞燈，天上亮一顆星。</h2><div class="sky">${skySVG()}</div><figure class="duo"><div><i style="--x:${N - 1};--y:0" role="img" aria-label="${L.name}十五歲的素描"></i><i style="--x:${N - 1};--y:1" role="img" aria-label="${L.name}現在的素描，五十年後"></i></div><figcaption><span>民國 65 年</span><span>現在</span></figcaption></figure><button class="desk1" data-letter="reply">${envHTML('老師', { cls: 'new', pm: S.pass || '' })}<span><b>${L.name}回信了</b>${L.replyNote}<em>拆開來看</em></span></button><p>照片裡，${L.name}的臉清楚了。<b>${L.face}</b></p>${photo()}<div class="row">${nx}<button class="go s" data-top>回總覽</button></div>` : `<h2>等${L.name}的回信</h2><div class="sky">${skySVG()}</div><p>已經解開 ${count()} 個節點${S.sent ? '，信也送到了' : ''}。${S.sent ? '到「作答」答對 8 題，' : '把信送到，再到「作答」答對 8 題，'}這顆星就會亮起來。</p><div class="row"><button class="go" data-tab="test">去作答</button></div>`;
}
let VIEW = {};
const reView = () => VIEW[cur]?.(), goSec = id => { if (WP.on || id === cur || !VIEW[id] || flying || topping || document.body.classList.contains('cine')) return; cur = id; fx.innerHTML = ''; tapMap = null; VIEW[id](); };
const spot = () => { if (topping || document.body.classList.contains('testing')) return; const y = innerHeight * (innerWidth <= 900 ? .64 : .5), e = $$('section').find(e => { const q = e.getBoundingClientRect(); return q.top <= y && q.bottom > y; }); if (e) goSec(e.id); };
function viewsOf() {
  VIEW = { 's-open': () => { view('day', HOME, [{ t: '滿州', s: '老教室', at: HM, c: 'hot' }], N === 1 ? '恆春半島的東邊，就是滿州。秋天有灰面鵟鷹飛過。' : ''); glow = [HM]; }, 's-letter': () => view('night', HOME, [me()], N === 1 ? '天黑了，滿州只有幾點光。有一盞，整夜都沒有關。' : ''),
    's-send': () => { S.sent ? view('night', L.litCam, [{ t: L.place, s: L.name + '　已送達', at: L.home, c: 'hot' }]) : view('dim', [50, 51, .92, small() ? 1.35 : .98, -.1], [me(), ...candid().filter(h => !(N === 6 && h.ok)).map(h => ({ t: h.s || h.n, at: h.at, on: 'h' + L.homes.indexOf(h) }))]); if (!S.sent && small()) off = [0, .27]; glow = S.sent ? [HM, L.home] : [HM, ...stars().map(i => LS[i].home)]; },
    's-end': () => { const a = stars(); view(S.star ? 'night' : 'dim', [52, 50, 1.02, .8, -.35], [me(), ...a.filter(i => i < 6).map(i => ({ t: LS[i].name, s: LS[i].place, at: LS[i].home, c: 'hot' }))]); if (small()) off = [0, .2]; glow = [HM, ...a.map(i => LS[i].home)]; }, 's-r': () => view('day', TW1) };
  L.secs.forEach(s => { VIEW[s.id] = () => { const v = typeof s.view === 'function' ? s.view(s.act) : s.view; if (v) view(...v); if (s.cols != null) dataMap(s.cols); if (s.act?.type === 'map') { marks(s.act.places.map((p, i) => ({ t: p[0], at: p[1], on: 'm' + i }))); } if (s.act?.type === 'lamps') { tapMap = s.act.add; s.act.draw(); } }; if (s.act) s.act.sec = s.id; });
  L.nodes.forEach((_, i) => { const p = L.secs.filter(s => s.node === i + 1).at(-1); VIEW['s-q' + (i + 1)] = () => view(...(L.check[i + 1].view || ['day', TW1])); });
}
function read() {
  document.body.className = ''; cur = ''; viewsOf(); const body = L.nodes.map((n, i) => L.secs.filter(s => s.node === i + 1).map(secHTML).join('') + sec('s-q' + (i + 1), `${N}-${i + 1}　檢查一下`, '', `<div class="q1"></div>${shard(i + 1)}`)).join('');
  main.innerHTML = sec('s-open', '第' + CN[N - 1] + '封', '', `<h1>${L.name}的信</h1><p class="soft">${L.sub}</p>${N === 1 ? `<p>${STORY.one[0]}</p>${photo()}<p>${STORY.one[1]}</p><p class="lid">${STORY.lid}</p><p>${STORY.one[2]}</p>` : L.intro.map(p => `<p>${p}</p>`).join('') + photo()}`, 'open')
    + sec('s-letter', '拆信', '', `<button class="desk1" data-letter="old">${envHTML(L.name)}<span><b>寫給${L.name}的信</b>信封上的地址被水暈開了，看不出要寄到哪裡。<em>${S.read ? '再看一次信' : '拆開這封信'}</em></span></button><p>信裡有${CN[L.nodes.length - 1]}條線索，一條一條解開，就能知道${L.name}住在哪裡。</p>${tocHTML()}`)
    + body + sec('s-send', '投遞', '', '<div class="in"></div>') + sec('s-end', '', '', '<div class="in"></div>')
    + sec('s-r', '複習', '把線索再想一遍。', '<p>隔幾天再回來做一次，會記得更久。題目每次都不一樣。</p><div class="play" id="rv"></div>') + L.secs.filter(s => s.node === 'd').map(secHTML).join('') + sec('s-src', '', '', `<details><summary>資料來源和說明</summary><p class="soft">${L.credit}</p><p class="soft">${STORY.credit}</p></details><div class="row"><button class="go s" data-top>回總覽</button></div>`);
  L.secs.forEach(s => { if (s.act) ACT[s.act.type]($('#' + s.id + ' .play'), s.act, () => did(s.id)); }); L.nodes.forEach((_, i) => askQ($('#s-q' + (i + 1) + ' .q1'), L.check[i + 1], () => did('q' + (i + 1)))); review(); mark(); VIEW['s-src'] = () => 0;
}
const secHTML = s => sec(s.id, `${code(s.node)}　${s.k}`, s.h, word(s.p) + (s.act ? '<div class="play"></div>' : '') + (s.more ? `<div class="plus">${s.more}</div>` : ''));
/* 複習：這一課的名詞和是非題，混一題以前學過的 */
const wordQ = (n, w) => { const l = LS[n], o = shuf(Object.keys(l.words).filter(x => x !== w)).slice(0, 3); return { q: `「${l.words[w]}」說的是哪一個名詞？`, o: [w, ...o], why: `${w}：${l.words[w]}` }; }, tfQ = t => ({ q: '這句話對不對？　' + t[0], o: t[1] ? ['對', '不對'] : ['不對', '對'], why: t[2], no: t[2] });
function review() { const b = $('#rv'), go = () => { const old = N > 1 ? [1 + Math.floor(Math.random() * (N - 1))] : []; quiz(b, shuf([...shuf(Object.keys(L.words)).slice(0, 4).map(w => wordQ(N, w)), ...shuf(L.tf).slice(0, 4).map(tfQ), ...old.flatMap(n => [wordQ(n, shuf(Object.keys(LS[n].words))[0]), tfQ(shuf(LS[n].tf)[0])])]), r => { const k = 8 + (N > 1 ? 2 : 0); if (r >= k - 2) did('r'); b.innerHTML = `<p class="left">第一次就答對 ${r} / ${k} 題</p><p>${r >= k - 2 ? '觀念很穩了。' : '錯的觀念先回課文看一下，再做一次。'}</p><button class="go s" data-rv>換一組再做</button>`; }); }; b.innerHTML = '<button class="go" data-rv>開始複習</button>'; b.addEventListener('click', e => { if (e.target.closest('[data-rv]')) go(); }); }
function test() {
  document.body.className = 'testing'; fx.innerHTML = ''; cur = 'test'; view('dim', TW1); const nn = L.nodes.length, per = nn === 3 ? [3, 3, 4] : [3, 3, 2, 2], Q = shuf(per.flatMap((k, i) => shuf(L.test.filter(q => q.n === i + 1)).slice(0, k)));
  main.innerHTML = '<section class="open"></section>'; quiz($('section'), Q, (r, w, log) => { const ok = r >= 8, d = new Date().toLocaleDateString('zh-TW'), was = S.star; S.best = Math.max(S.best || 0, r); if (ok) S.pass = d; if (S.pass && S.sent) S.star = 1; save(); attempt(N, r, log); if (ok) crest(N);
    $('section').innerHTML = `<h2>第一次就答對 ${r} / 10 題</h2>${ok ? `<div class="mark ok">郵戳<small>${d}</small></div><p>${S.star ? `信蓋上郵戳了。${L.name}的回信到了。` : '郵戳蓋好了，不過信還沒送到。先回去把信投到對的地方。'}</p><div class="row"><button class="go" data-back="${S.star ? 's-end' : 's-send'}">${S.star ? `讀${L.name}的回信` : '回去投遞'}</button></div>` : '<p>答對 8 題就能蓋郵戳，看看下面的分析，補一下就好。</p>'}${analyse(log)}<div class="row"><button class="go s" data-room="marks">看老師的批改簿</button><button class="go s" data-tab="test">換一組題目再試</button></div>`; }, { top: 1, conf: 1 });
}
const bar = () => { const h = document.documentElement; $('.bar i').style.width = Math.min(100, 100 * h.scrollTop / Math.max(1, h.scrollHeight - innerHeight)) + '%'; spot(); };
const place0 = () => stage.style.top = innerWidth <= 900 && !topping ? $('header').offsetHeight - 1 + 'px' : '';
function show(t, id) { topping = false; $('nav.tabs').hidden = !L; $$('[role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t)); $('.tip').hidden = true; t === 'read' ? read() : test(); place0(); scrollTo(0, 0); if (id && t === 'read') { $('#' + id).scrollIntoView({ behavior: 'instant' }); goSec(id); } bar(); }
function open(n, t = 'read', id) { main.onclick = null; bbOff(); N = n; L = LS[n]; S = slot(n); show(t, id); }
/* 三個房間：黑板、地圖櫃、第七封信 */
function room(k) { main.onclick = null; bbOff(); L = S = null; N = 0; topping = false; cur = k; fx.innerHTML = ''; tapMap = null; document.body.className = 'room'; $('nav.tabs').hidden = true; $('.tip').hidden = true; VIEW = {}; ROOM[k](); place0(); scrollTo(0, 0); bar(); }
const last = () => { stars().length === 6 && !(ST.lampat && ST.stay?.ok) ? room('lamp') : 0; };

Object.assign(WP, { bp: 901, sel: 'main .word', ready: () => !!L && document.body.className.split(' ').every(c => !['topping', 'testing', 'cine', 'reading', 'room'].includes(c)), words: () => L?.words, pics: () => PICS2[N], stage: () => stage, world: () => $('.world'), at: (q, up) => T?.at(...TW.pc(...q), up || .01), map: o => { fx.innerHTML = ''; const sm = innerWidth <= 900, c = o.cam.slice(); if (sm) c[2] *= .82; view('day', c, o.pins, '', 1500); if (sm) off = [0, .26]; }, back: () => { fx.innerHTML = ''; reView(); spot(); } });
addEventListener('scroll', bar, { passive: true });
let rz, rw = innerWidth; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (innerWidth === rw) return; rw = innerWidth; place0(); topping ? coverView() : reView(); }, 200); });
document.addEventListener('click', e => {
  const f = s => e.target.closest(s), tip = $('.tip'); let b;
  if (b = f('.word')) { tip.textContent = b.textContent + '：' + (L?.words[b.textContent] || ''); tip.hidden = false; return; } tip.hidden = true;
  if (f('[data-cine]')) return cineEnd();
  if (b = f('[data-pin]')) { const p = b.dataset.pin, i = +p.slice(1); if (p[0] === 'h') deliver(i); else if (p[0] === 'c') pick(i); else L?.secs.find(s => s.id === cur)?.act?.hit?.(i); }
  else if (b = f('[data-lamp]')) L?.secs.find(s => s.id === cur)?.act?.rm?.(+b.dataset.lamp);
  else if (b = f('[data-home]')) deliver(+b.dataset.home);
  else if (b = f('[data-lv]')) { S.lv = +b.dataset.lv; save(); send(); }
  else if (f('[data-resend]')) { S.sent = 0; save(); mark(); }
  else if (b = f('[data-les]')) { const n = +b.dataset.les; if (n === 1 && !ST.pro) prologue(); else open(n, 'read', slot(n).read ? 's-letter' : ''); }
  else if (b = f('[data-room]')) room(b.dataset.room); else if (f('[data-seven]')) finale();
  else if (f('[data-top]')) { place0(); cover(); place0(); } else if (b = f('[data-letter]')) letter(b.dataset.letter); else if (b = f('[data-z]')) zoomBy(b.dataset.z);
  else if (b = f('[data-tab]')) show(b.dataset.tab); else if (b = f('[data-back]')) show('read', b.dataset.back);
  else if (b = f('[data-to]')) { e.preventDefault(); shut(); $('#' + b.dataset.to)?.scrollIntoView(); }
});

cover();
(async () => { let t = null; try { t = window.NO3D ? null : await openTW($('.world'), opt); } catch (e) { console.warn(e); $('.world canvas')?.remove(); } T = t || await flatTW($('.world'), opt); $('.world').classList.add('ready'); if (topping) coverView(true); else if (ROOM[cur]) room(cur); else { const c = cur; cur = ''; c === 'test' ? view('dim', TW1) : VIEW[c] ? goSec(c) : 0; } })();
