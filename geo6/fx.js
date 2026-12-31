/* ===== 滿州的名字、餐盤、共用的圖 ===== */
/* 八個村和幾個小地方。at 是標籤的位置，不是聚落的位置；ev：0 查得到紀錄、1 說法不只一種、2 沒查到 */
const EVN = ['查得到紀錄', '說法不只一種', '還沒查到由來'];
const VIL = { 滿州: [120.834, 22.021], 永靖: [120.803, 22.009], 里德: [120.866, 22.026], 港口: [120.831, 21.984], 響林: [120.826, 22.046], 長樂: [120.836, 22.083], 九棚: [120.876, 22.094], 港仔: [120.873, 22.127] };
const FOUND = { tw: ['港仔'], chg: ['長樂'], env: ['港口'], ppl: ['九棚', '里德', '永靖'], use: ['滿州'] };
const gotV = () => Object.keys(FOUND).filter(k => slot(1).w?.[k]).flatMap(k => FOUND[k]);
const JLS = [120.862, 21.985];
/* 滿州的地圖：採集到的村子蓋上朱紅色，沒採集到的留白 */
const mzV = (o = {}) => { const G = o.got || gotV(), hl = o.hl || []; return { rg: 'z', cam: o.cam || [120.83, wide() ? 22.055 : 22.045, wide() ? .92 : .9, 1.16, 0], layer: LY.both(LY.ctry(n => hl.includes(n) ? 'rgba(180,55,42,.42)' : G.includes(n) ? 'rgba(180,55,42,.17)' : 'rgba(246,248,240,.5)'), o.layer), marks: [...Object.entries(VIL).filter(([n]) => !o.only || o.only.includes(n)).map(([n, at]) => G.includes(n) || hl.includes(n) || o.all ? LAB(n, at, 'area' + (hl.includes(n) ? ' sel' : G.includes(n) ? ' got' : '')) : LAB('？', at, 'area no')), ...(o.marks || [])], ...o.v, cap: o.cap ?? '', run: o.run }; };
/* 臺灣的鄉鎮：用「縣市＋鄉鎮」的全名 */
const TWN = (L, o = {}) => ({ rg: 't', cam: o.cam || (wide() ? [120.9, 23.62, 1.36, 1.2, 0] : [120.9, 23.32, 1.52, 1.2, 0]), layer: L ? LY.spot(n => L.includes(n), () => 'rgba(180,55,42,.4)') : null, marks: [], ...o });
const near = (c, d = .5, p = 1.12) => [c[0], c[1], d, p, 0];
/* 古今對照的小卡 */
const NAMES = (...L) => `<ol class="nmv">${L.map((n, i) => `<li${i === L.length - 1 ? ' class="now"' : ''}><b>${n[0]}</b>${n[1] ? `<small>${n[1]}</small>` : ''}</li>`).join('')}</ol>`;
const PIN = (svg, c) => `${svg}${c ? PC(c) : ''}`;
/* 地形小剖面 */
const TER = { 崎: () => SVX(150, '一段斜坡', `${PF('M0 128 96 122 292 44 400 38V150H0Z', '#C9D2AE')}${PL('M0 128 96 122 292 44 400 38', '#3C4A45', 4)}${PL('M122 96 262 40M248 34 264 39 254 53', '#B4372A', 5)}${PT(196, 124, '斜斜的，不好走')}`),
  湖: () => SVX(150, '四邊高、中間低的小盆地', `${PF('M0 30Q50 34 92 92 150 116 200 116 250 116 308 92 350 34 400 30V150H0Z', '#C9D2AE')}${PL('M0 30Q50 34 92 92 150 116 200 116 250 116 308 92 350 34 400 30', '#3C4A45', 4)}${PF('M176 116V98L194 84 212 98V116Z', '#B4372A')}${PF('M218 116V102L232 91 246 102V116Z', '#B4372A')}${PT(200, 62, '四邊高，中間低')}`),
  崙: () => SVX(150, '平地上的一座小沙丘', `${PF('M0 118H110Q150 62 200 62 250 62 292 118H400V150H0Z', '#D9CFA4')}${PL('M0 118H110Q150 62 200 62 250 62 292 118H400', '#3C4A45', 4)}${PL('M330 104Q346 98 362 104T394 104', '#2B6377', 4)}${PT(200, 44, '高一點點的小丘')}${PT(56, 104, '平地')}`),
  埔: () => SVX(150, '一大片平坦的草地', `${PF('M0 92H400V150H0Z', '#C9D2AE')}${PL('M0 92H400', '#3C4A45', 4)}${PL(Array.from({ length: 13 }, (_, i) => `M${22 + i * 30} 91 ${17 + i * 30} 76M${22 + i * 30} 91V72M${22 + i * 30} 91 ${28 + i * 30} 77`).join(''), '#3C7A4E', 3)}${PT(200, 50, '平平的一大片')}`),
  坑: () => SVX(150, '兩座山中間的谷地', `${PF('M0 24 60 30 178 118H222L340 30 400 24V150H0Z', '#C9D2AE')}${PL('M0 24 60 30 178 118H222L340 30 400 24', '#3C4A45', 4)}${PL('M182 122H218', '#2B6377', 6)}${PT(200, 64, '山和山中間')}`),
  崁: () => SVX(150, '河階或海邊的一段陡崖', `${PF('M0 44H196L214 114H400V150H0Z', '#C9D2AE')}${PL('M0 44H196L214 114H400', '#3C4A45', 4)}${PL('M236 50V104M226 92 236 106 246 92', '#B4372A', 5)}${PT(98, 34, '上面平')}${PT(322, 100, '下面平')}`) };
/* 餐盤：六格。on 是已經查到的 */
const DISH = { rice: ['白飯', '臺東池上'], veg: ['高麗菜', '雲林西螺'], pork: ['炒肉片', '屏東'], tofu: ['滷豆腐', '屏東的工廠'], fruit: ['香蕉', '高雄旗山'], bean: ['紅豆湯', '屏東東港'] }, DK = Object.keys(DISH), GIFTK = { grow: 'rice', sell: 'veg', chain: 'pork', eat: 'tofu', safe: 'fruit', hawk: 'bean' };
const kr = v => v < 1000 ? Math.round(v / 10) * 10 : Math.round(v / 100) * 100;
const DKM = { rice: kr(KM7.rice), veg: kr(KM7.veg), pork: kr(KM7.pork) + kr(KM7.corn), tofu: kr(KM7.tofu) + kr(KM7.soy), fruit: kr(KM7.fruit), bean: kr(KM7.bean) }, DALL = sum(Object.values(DKM));
const FOODS = { rice: '<path d="M40 128Q44 66 100 62 156 66 160 128Z" fill="#FBFBF4"/><path d="M58 112l8-5M80 92l8 4M104 82l8-4M126 100l8 4M96 112l9-3M72 78l6 4M138 118l7-4" stroke="#B9BFAE" stroke-width="3.4" stroke-linecap="round"/>',
  veg: '<path d="M44 118Q40 84 74 82 84 62 112 74 146 66 152 98 168 118 146 130H58Z" fill="#B7CB8C"/><path d="M58 118Q82 92 108 116M96 100Q122 78 142 106M74 94Q90 84 100 92" fill="none" stroke="#6F9254" stroke-width="4" stroke-linecap="round"/>',
  pork: '<path d="M46 116Q40 92 66 88 92 82 98 100 100 120 76 126 52 128 46 116Z" fill="#A8604A"/><path d="M98 100Q104 74 134 80 162 86 156 108 146 126 120 122 98 118 98 100Z" fill="#96503D"/><path d="M58 110Q70 98 86 102M110 100Q126 90 144 98" fill="none" stroke="#E2B49A" stroke-width="5" stroke-linecap="round"/>',
  tofu: '<path d="M46 84 92 76 98 112 52 122Z" fill="#E6D3A4"/><path d="M106 82 152 88 146 126 102 118Z" fill="#DDC58F"/><path d="M46 84 92 76 98 112 52 122ZM106 82 152 88 146 126 102 118Z" fill="none" stroke="#8C6B3A" stroke-width="3.4" stroke-linejoin="round"/>',
  fruit: '<path d="M52 82Q62 128 112 130 142 130 156 112 118 116 92 100 74 88 68 72Z" fill="#E5C04E"/><path d="M68 72 62 62M152 113l7-3" stroke="#6B5428" stroke-width="6" stroke-linecap="round"/><path d="M62 86Q78 118 120 122" fill="none" stroke="#B08D2C" stroke-width="3"/>',
  bean: '<circle cx="100" cy="100" r="46" fill="#7B3B35"/><circle cx="100" cy="100" r="46" fill="none" stroke="#F6F8F0" stroke-width="6"/><path d="M80 92q6-6 11 0t-1 9-10 0zM106 84q6-6 11 0t-1 9-10 0zM98 110q6-6 11 0t-1 9-10 0zM122 104q6-6 11 0t-1 9-10 0z" fill="#4C1F1C"/>' };
const TRAY = (on = [], me) => { const P = { rice: [16, 16], veg: [216, 16], pork: [416, 16], tofu: [16, 176], bean: [216, 176], fruit: [416, 176] }; return `<svg class="tray" viewBox="0 0 632 336" role="img" aria-label="營養午餐的餐盤，查到 ${on.length} 樣">${`<rect x="2" y="2" width="628" height="332" rx="26" fill="#C6CEC6" stroke="#7C8A7C" stroke-width="3"/>`}${DK.map(k => { const [x, y] = P[k], o = on.includes(k); return `<g transform="translate(${x} ${y})"><rect width="200" height="144" rx="18" fill="${o ? '#E9EDE4' : '#BCC6BD'}" stroke="${me === k ? '#B4372A' : '#93A093'}" stroke-width="${me === k ? 5 : 2}"/>${o ? `<g transform="translate(12 -20) scale(.88)">${FOODS[k]}</g><text x="100" y="136" text-anchor="middle">${DISH[k][0]}</text>` : `<text x="100" y="70" text-anchor="middle" class="q">？</text><text x="100" y="126" text-anchor="middle" class="nq">${DISH[k][0]}</text>`}</g>`; }).join('')}</svg>`; };
const gotD = () => Object.keys(GIFTK).filter(k => slot(2).w?.[k]).map(k => GIFTK[k]), kmNow = () => sum(gotD().map(k => DKM[k]));
const odo = v => `<div class="odo" aria-label="${num(v)} 公里">${String(Math.round(v)).padStart(5, '0').split('').map((c, i, a) => `<b class="${a.slice(0, i + 1).every(z => z === '0') && i < a.length - 1 ? 'z' : ''}">${c}</b>`).join('')}<span>公里</span></div>`;
/* 國內的路 */
const roadV = (k, o = {}) => { const P = ROAD[k], c = [Math.min(...P.map(p => p[0])) / 2 + Math.max(...P.map(p => p[0])) / 2, (P[0][1] + (wide() ? 22.0 : 21.8)) / 2]; return { rg: 't', cam: o.cam || near(c, clamp((P[0][1] - 21.9) / (wide() ? 1.9 : 1.75), .42, 1.04), 1.1), run: [grow(P, '#B4372A', 2600)], marks: [TOWN(DISH[k][1], P[0], 'hot ' + (P[0][0] > 121 ? 'rt' : 'lt'), DISH[k][0]), TOWN('滿州', MZ, 'hot rt')], cap: `沿著公路，大約 ${num(kr(KM7[k]))} 公里。`, ...o.v }; };
