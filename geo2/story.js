/* ===== 故事主線、結局和三個房間 ===== */
const STORY = {
  pro: ['民國六十六年，冬天。', '滿州的老教室裡，有一位老師寫了六封信，<br>給六個離開家的學生。', '信沒有寄出去。', '五十年後，你打開了這個鐵盒。'],
  lead: ['五十年前，老師寫了六封信給畢業的學生，信卻留在滿州的鐵盒裡。讀懂信裡的地理線索，把信送到他們手上。', '第一盞燈亮了。還有五封信，在等一個會看地圖的人。', '兩盞燈亮了。照片裡，有兩個人的樣子慢慢清楚了。', '三盞燈亮了，一半的人已經收到信。', '四盞燈亮了。他們開始互相打聽彼此的消息。', '五盞燈亮了。只剩一封信，沒有人知道該寄到哪裡。', '六盞燈都亮了。鐵盒底下，好像還有東西。'],
  one: ['滿州的老教室要整理，你在櫃子後面找到一個生鏽的鐵盒。裡面有一張民國 65 年的畢業照、一條紅圍巾，還有六封貼好郵票、從來沒有寄出的信。', '信是當年的老師寫給六個學生的。鐵盒的蓋子裡，用小刀刻著一句話：', '你抬頭看了看教室的燈。奇怪，學校搬走這麼久了，燈泡卻是新的。'],
  lid: '等六盞燈都亮了，我就知道你們都到家了。',
  seven: ['讀到這封信的你：', '我不知道你是誰，也不知道你幾歲。不過，你把六封信都送到了，你一定看得懂地圖，也看得懂人。', '我教了一輩子地理。很多人以為，地理就是背山、背河、背城市的名字。其實地理只問一件事：人，為什麼住在那裡？', '有人為了弟弟妹妹，有人為了一片稻子，有人為了一條沒有開完的路，有人為了一盞燈。', '你以後也會離開家，或是留下來。兩個都好。', '只是有一天，當你要決定住在哪裡，請想一想：那裡的人需要什麼？你又能給他們什麼？', '如果你走得很遠，晚上迷了路，記得滿州有一間教室，燈一直是亮的。', '老師'],
  credit: '人物、信件和老教室的故事是虛構的；地形、人口和產業的數字是真的。地形：內政部 20 公尺網格數值地形模型，山的高度約放大八倍。夜間燈光：NASA Black Marble（2016 年）。河川由地形計算；海的深淺、道路、市鎮、船和風車是示意，位置和大小是大致畫的。信紙、信封、郵票都是自己畫的。六個人的素描是用 Canva 的 AI 產圖功能畫的，不是真人。字型：思源宋體、芫荽（手寫字），都是開源字型。黑板的粉筆字筆順：Make Me a Hanzi（文鼎開放字型授權）。立體地圖沒有畫出金門和馬祖。點重要詞出現的說明圖是自己畫的示意圖，裡面的亞洲和臺灣海峽地圖用 Natural Earth（公有領域）。課文依學習內容重新撰寫，沒有使用課本圖片。'
};
/* 結局：六封都送到以後 */
function finale() {
  if (stars().length < 6) return cover();
  cine(['過年前一天晚上，一台中型巴士開進滿州。', '阿德這一次，開到了底。', '車門打開，下來五個頭髮都白了的人。', '教室的燈亮著。阿海站在門口，手上握著一把鑰匙。', '「你們怎麼這麼慢。」'], { cls: 'night', cam: [47, 90, 5, .5, .3], pins: [], glow: [HM, ...[1, 2, 3, 4, 5].map(i => LS[i].home)], btn: '看鐵盒底下的信', ms: 9000 }, () => { cover(); letter('seven'); });
}
const SETS = [
  ['題組一　兩個鄉鎮', '甲鄉：人口 6,900 人，面積 142 平方公里，65 歲以上占 24%，居民多種黑豆和捕魚。乙區：人口 21 萬人，面積 5.7 平方公里，居民多在公司和商店上班。', [
    { go: 's-km', q: '下列哪一個敘述正確？', o: ['乙區的人口密度比甲鄉高很多', '甲鄉的人口密度比乙區高', '兩地的人口密度差不多', '甲鄉的面積比乙區小'], why: '甲鄉約每平方公里 49 人，乙區約 37,000 人。' },
    { go: 's-22', q: '甲鄉已經達到哪一種標準？', o: ['超高齡社會', '高齡化社會但還不到高齡社會', '還沒有高齡化', '少子化已經結束'], why: '老年人口超過 20% 就是超高齡社會。' },
    { go: 's-12', q: '甲鄉的年輕人搬到乙區工作。對甲鄉來說，「工作機會少」是什麼？', o: ['推力', '拉力', '扶養比', '出超'], why: '家鄉讓人離開的原因是推力。' }]],
  ['題組二　一件外套的旅行', '一家公司在臺灣研發防水布料，把布送到越南縫成外套，再用貨櫃船運到美國，最後在網路上賣給消費者。', [
    { go: 's-41b', q: '公司把縫製的工作放在越南，最主要的考量是什麼？', o: ['勞力', '原料', '動力', '氣候'], why: '縫製需要大量人力，越南的工資比較低。' },
    { go: 's-52', q: '外套用貨櫃船運送，而不用飛機，最可能的原因是什麼？', o: ['數量多、運費低，不需要趕時間', '船的速度比較快', '外套容易壞掉', '美國沒有機場'], why: '海運載量大、運費低。' },
    { go: 's-43', q: '「在網路上賣給消費者」屬於哪一種商業活動？', o: ['無店鋪銷售', '批發', '第一級產業', '國際移工'], why: '沒有實體店面。' }]],
  ['題組三　夜裡的燈', '小芳看夜間燈光圖，發現臺灣西部有一大片連在一起的亮光，中央一大片黑，東部只有一條細細的光。', [
    { go: 's-why', q: '中央一大片黑的地方，最可能是哪裡？', o: ['中央山脈', '臺北盆地', '嘉南平原', '臺灣海峽'], why: '高山地區人口稀少。' },
    { go: 's-why', q: '東部的光排成一條細線，最主要和什麼有關？', o: ['花東縱谷和沿海的狹長平地', '科學園區的形狀', '高速鐵路的路線', '漁船排隊出海'], why: '人口集中在狹長的平地上。' },
    { go: 's-53', q: '小芳發現北部的亮光愈來愈往外擴張，和周圍連在一起。這最能說明什麼？', o: ['都會區正在擴大', '人口都搬到山上', '工廠全部關門', '農地愈來愈多'], why: '都市向外延伸，形成都會區。' }]],
  ['題組四　池上的選擇', '池上的稻農遇到三個困難：每家的田都很小、大家吃的米愈來愈少、進口米比較便宜。後來他們成立產銷班、辦稻田音樂會，還和食品公司合作做米餅乾。', [
    { go: 's-32b', q: '「進口米比較便宜」的競爭，和臺灣加入哪一個組織最有關係？', o: ['世界貿易組織（WTO）', '東南亞國協', '歐洲聯盟', '聯合國教科文組織'], why: '加入 WTO 後開放農產品市場。' },
    { go: 's-32b', q: '「辦稻田音樂會」屬於哪一種轉型？', o: ['休閒農業', '遠洋漁業', '重工業', '產業外移'], why: '讓農村成為可以體驗的地方。' },
    { go: 's-31', q: '「和食品公司合作做米餅乾」，把哪兩級產業結合在一起？', o: ['第一級和第二級', '第一級和第三級', '第二級和第三級', '只有第三級'], why: '種稻是第一級，加工成餅乾是第二級。' }]]];
const rn = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const back = '<div class="row"><button class="go s" data-top>回總覽</button></div>';
const allQ = () => [1, 2, 3, 4, 5, 6].flatMap(n => LS[n].test);
const ROOM = {
  board: () => boardRoom(),
  marks: () => marksRoom(),
  atlas: () => atlasRoom(),
  /* 第七封信：會考練習 */
  exam() { view('dim', TW1); glow = [HM, ...stars().map(i => LS[i].home)]; VIEW = { exam: () => T?.fly(camOf(TW1), 900) }; const n = stars().length;
    main.innerHTML = sec('s-e1', '會考練習', '', `<h1>第七封信</h1><p>鐵盒底下還有一封信，信封上沒有名字。</p><p>${n === 6 ? '六封信都送到了，可以拆開它了。' : `要等六封信都送到，才能拆開。現在送到了 ${n} 封。`}</p>${n === 6 ? '<div class="row"><button class="go" data-seven>拆第七封信</button></div>' : ''}<p>在那之前，先把六課混在一起考考看。真正的會考，不會告訴你這一題是第幾課。</p><ul class="plain"><li>20 題：14 題混合題，加上 2 個題組</li><li>每次題目都不一樣，答錯的會寫到「老教室的黑板」</li></ul><div class="row"><button class="go${n === 6 ? ' s' : ''}" data-ex>開始會考練習</button></div>${back}`, 'open');
    main.onclick = e => { if (cur !== 'exam' || !e.target.closest('[data-ex]')) return; const Q = [...shuf([1, 2, 3, 4, 5, 6].flatMap((n, i) => shuf(LS[n].test).slice(0, i < 2 ? 3 : 2))), ...shuf(SETS).slice(0, 2).flatMap(s => s[2].map(q => ({ ...q, set: s })))]; main.innerHTML = '<section class="open"></section>'; scrollTo(0, 0);
      quiz($('section'), Q, (r, w, log) => { ST.exam = Math.max(ST.exam || 0, r); save(); $('section').innerHTML = `<h2>第一次就答對 ${r} / 20 題</h2><p>${r >= 16 ? '很厲害，六課的觀念都很穩。' : r >= 12 ? '大部分都懂了，再補幾個觀念就好。' : '沒關係，知道哪裡不會，就是進步的開始。'}</p>${analyse(log)}<div class="row"><button class="go" data-room="marks">看老師的批改簿</button><button class="go s" data-room="board">去黑板補錯題</button><button class="go s" data-room="exam">再考一次</button><button class="go s" data-top>回總覽</button></div>`; }, { top: 1, conf: 1 }); }; },
  /* 最後一盞燈：校長想問的問題。沒有對錯、不計分，回答只存在這台裝置 */
  lamp() { const at = [HM, ...[1, 2, 3, 4, 5].map(i => LS[i].home)], A = ST.stay ||= {}; A.r ||= []; pins = [pin('滿州', HM), ...[1, 2, 3, 4, 5].map(i => ({ t: LS[i].name, at: LS[i].home, c: 'geo' }))]; view('night', [50, 50.5, .94, .95, -.12], pins, ''); glow = at; VIEW = { lamp: () => T?.fly(camOf(TW1), 900) };
    const list = () => A.a === 'q' ? [...WHY.y[1], ...WHY.n[1]] : WHY[A.a][1];
    const tie = () => { const g = {}; list().forEach(([t, k]) => A.r.includes(t) && k && (g[k] ||= []).push(t)); const ks = Object.keys(g); return ks.length ? `<p>用第一課的地理眼光看你的理由：</p><ul class="plain">${ks.map(k => `<li><b>${k}</b>　${g[k].join('、')}</li>`).join('')}</ul>` : ''; };
    const why = () => { $$('[data-stay]').forEach(b => b.setAttribute('aria-pressed', A.a === b.dataset.stay)); if (!A.a) return $('#why').innerHTML = '';
      $('#why').innerHTML = `<p class="left">${WHY[A.a][0]}</p><p class="soft">可以選好幾個，也可以用自己的話寫。</p><div class="pick" role="group" aria-label="理由">${list().map(([t], i) => `<button data-why="${i}" aria-pressed="${A.r.includes(t)}">${t}</button>`).join('')}</div><label class="own">我自己的話<textarea id="own" rows="3" maxlength="300" placeholder="想到什麼就寫什麼，不寫也可以"></textarea></label><p class="soft">你的回答只存在這台裝置，不會送出去，也不算分數。</p><div class="row"><button class="go" data-okstay>寫好了，去點我的燈</button></div>`; $('#own').value = A.t || ''; $('#own').oninput = e => { A.t = e.target.value; save(); can(); }; can(); };
    const can = () => { $('[data-okstay]').disabled = !A.r.length && !(A.t || '').trim(); };
    const draw = () => { const p = ST.lampat; tapMap = A.ok ? (x, y) => { ST.lampat = [+x.toFixed(1), +y.toFixed(1)]; save(); draw(); } : null;
      $('#mine').innerHTML = !A.ok ? '' : `<p class="left">${p ? '你的燈，亮了。' : '現在，把你的燈點在地圖上。'}</p>` + (p ? `${tie()}<p>${WHY[A.a][2]}</p><p>想法會變。過幾年再回來，答案可以改。燈的位置，也可以重新點。</p><figure class="photo"><div><img src="a/photo3.webp" alt="傍晚，六個頭髮白了的人站在老教室前面，教室的窗戶都亮著燈，最右邊空了一個位置"></div><figcaption>過年　老教室前面　重拍了一張</figcaption></figure><p>六個人都站回原來的位置。這一次，秀琴看著鏡頭。風很大，美惠把那條紅圍巾解下來，先圍在從最北邊回來的阿珠脖子上。拍照的時候，他們說，最旁邊要空一格。</p><p><b>那個位置，是留給你的。</b></p><div class="row"><button class="go" data-top>回總覽</button><button class="go s" data-letter7>再讀一次第七封信</button></div>` : '<p class="soft">點一下地圖上的任何地方。想去國外，就點在海上。之後還可以改。</p>'); glow = p ? [...at, p] : at; marks(p ? [...pins, { t: '我的燈', at: p, c: 'hot' }] : pins); T?.redraw(); };
    main.innerHTML = sec('s-l1', '最後一盞燈', '', `<h1>你以後，還會待在滿州嗎？</h1><p>想像一下：畢業以後、大學以後，甚至開始工作了，你會住在哪裡？</p><p>六封信裡，阿海留了下來，另外五個人離開了。每個人都有自己的理由。這一題沒有標準答案。</p><div class="pick big" role="group" aria-label="你的想法">${[['y', '會，我想留下來'], ['n', '不會，我想出去看看'], ['q', '還沒想好']].map(([k, t]) => `<button data-stay="${k}">${t}</button>`).join('')}</div><div id="why"></div><div id="mine" role="status"></div>`, 'open');
    main.onclick = e => { const f = x => e.target.closest(x); let b; if (f('[data-letter7]')) return letter('seven');
      if (b = f('[data-stay]')) { if (A.a !== b.dataset.stay) { A.a = b.dataset.stay; A.r = []; A.ok = 0; save(); why(); draw(); } $('#why').scrollIntoView({ block: 'nearest' }); }
      else if (b = f('[data-why]')) { const t = list()[+b.dataset.why][0]; A.r = A.r.includes(t) ? A.r.filter(x => x !== t) : [...A.r, t]; b.setAttribute('aria-pressed', A.r.includes(t)); save(); can(); if (A.ok) { if (!A.r.length && !(A.t || '').trim()) A.ok = 0; draw(); } }
      else if (f('[data-okstay]')) { A.ok = 1; A.d = new Date().toLocaleDateString('zh-TW'); save(); draw(); $('#mine').scrollIntoView(); } }; why(); draw(); }
};
/* 理由和它在地理課的名字；沒有名字的，是自己想做的事 */
const WHY = {
  y: ['是什麼讓你想要留下來？', [['家人和朋友都在這裡', '滿州的拉力'], ['喜歡這裡的山、海和風', '滿州的拉力'], ['這裡有我想做的工作', '滿州的拉力'], ['外面的房子貴、人又擠', '外地的推力'], ['想讓滿州變得更好', '自己想做的事']], '阿海也留下來了。每天天黑，他都去開教室的燈，給會回來的人看。'],
  n: ['是什麼讓你想到外面的城市去看一看？', [['想讀的學校在外地', '外地的拉力'], ['外地有我想做的工作', '外地的拉力'], ['在滿州看病、買東西比較遠', '滿州的推力'], ['先出去學本領，以後再回來', '暫時遷移'], ['想看看不一樣的生活', '自己想做的事']], '阿珠、阿明、秀琴、美惠和阿德也離開了，在別的地方點亮自己的燈。過了五十年，他們還是記得教室的那一盞。'],
  q: ['哪些事情，會影響你的決定？', [], '不用急。阿海守著教室五十年，也有好幾次想過要走。']
};
