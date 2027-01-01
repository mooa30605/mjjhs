/* ===== 共用：紀錄、圖、小工具 ===== */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wide = () => innerWidth > 960;
/* 在星盤裡打開時（網址有 ?l=），先空著，等星盤說是誰再讀那個人的紀錄，見 link.js */
const INSTAR = window.parent !== window && /[?&]l=/.test(location.search);
let KEY = INSTAR ? '' : 'mz-his7a'; const ST = { lv: 'b', n: {}, self: {} }; if (!INSTAR) try { Object.assign(ST, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { }
const save = () => { if (KEY) try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } self.saved?.(); };
const mix = a => a.map((t, i) => [Math.random(), t, i]).sort((x, y) => x[0] - y[0]).map(x => [x[1], x[2]]);
const CN = ['一', '二', '三', '四', '五', '六'];
const word = h => h.replace(/\[([^\]<>]+)\]/g, (_, w) => WORDS[w] ? `<span class="word" role="button" tabindex="0" data-w="${w}">${w}</span>` : w);
/* 證物的圖：全部是自己畫的示意圖 */
const ART = { adzeL: '貝斧', layer: '切開的土層', chop: '打製石器', hunt: '骨魚鉤、貝殼和石片', cavelife: '骨魚鉤、貝殼和石片', spot: '有繩紋的陶罐', jade: '人獸形玉器', axe: '磨製石斧', ys3: '貝塚的斷面', face: '人面陶罐', iron: '鐵刀和鐵渣', agate: '玻璃珠和瑪瑙珠', glass: '玻璃手環', axes: '左邊是打製，右邊是磨製', coffin: '石板棺', coin: '淳化元寶和五銖錢' };
const src = k => `a/${k === 'cavelife' ? 'hunt' : k}.webp`, SK = '示意圖，不是實物照片';
const ph = k => ART[k] ? `<figure><img src="${src(k)}" alt="${ART[k]}的示意圖"><figcaption>${ART[k]}<small>${SK}</small></figcaption></figure>` : '';
const photo = k => ({ k: 'p-' + k, h: `<figure class="big"><img src="${src(k)}" alt="${ART[k]}的示意圖"><figcaption>${ART[k]}。${SK}</figcaption></figure>` });
