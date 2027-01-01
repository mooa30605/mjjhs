/* ===== 羊皮卷軸：一條時間，三排事情（臺灣、中國、世界）=====
   SC.go(年, {ev:事件代號, ms})  年用西元，西元前是負的。中間那條紅線永遠是「現在讀到這裡」 */
const EV = [
  /* 排, 開始年, 結束年(0 表示一個點), 寫在卷上的字, 代號, 在地球上的位置 [經,緯,放大], 要讀完哪一節才會寫上去, 說明 */
  ['t', -48000, -3000, '長濱文化', 'changbin', [121.48, 23.4, 26], 'cave', '課本寫距今約五萬年到五千年前。住在海邊山洞，會用火，敲石頭做工具。'],
  ['t', -4500, -2300, '大坌坑文化', 'tapen', [121.41, 25.14, 26], 'farm', '新石器時代早期。陶器上壓著粗粗的繩紋，已經會種東西。'],
  ['t', -2000, 0, '鵝鑾鼻', 'eluan', [120.85, 21.92, 40], 'farm', '鵝鑾鼻的貝器工坊，約 4,200 到 3,800 年前。恆春半島的人在這裡磨貝殼斧頭和魚鉤。'],
  ['t', -1300, -300, '圓山、卑南', 'peinan', [121.12, 22.79, 26], 'farm', '新石器時代晚期。圓山留下貝塚，卑南留下石板棺和玉器。'],
  ['t', 60, 1550, '十三行文化', 'ssh', [121.4, 25.16, 26], 'iron', '課本寫距今約兩千年到四百年前。會煉鐵，也和海外交換東西。'],
  ['t', 1624, 0, '荷蘭人', 'voc', [120.16, 23, 26], 'b3', '1624 年，荷蘭人到臺灣南部。他們寫日誌、記帳，臺灣從這時候開始，有大量文字留下來。'],
  ['t', 1626, 0, '西班牙人', 'spain', [121.6, 25.12, 26], 'b3', '1626 年起，西班牙人占領北部的雞籠和淡水。1642 年被荷蘭人趕走。'],
  ['t', 1636.95, 0, 'Tartar 訂約', 'tartar', [120.78, 22.05, 34], 'b4', '1636 年 12 月，瑯嶠的領袖 Tartar 和荷蘭人訂下和約。瑯嶠就是今天的恆春半島一帶。'],
  ['t', 1644, 0, '地方會議', 'landdag', [120.2, 23, 28], 'c3', '1644 年起，荷蘭人每年召集各社長老，頒發權杖。'],
  ['t', 1652.7, 0, '郭懷一', 'kuo', [120.2, 23, 28], 'b4', '1652 年，漢人受不了重稅，由郭懷一帶頭反抗荷蘭人，最後失敗。'],
  ['t', 1661.3, 0, '鄭成功', 'koxinga', [120.08, 23.05, 28], 'b5', '1661 年從鹿耳門登陸，1662 年荷蘭人撤離臺灣。'],
  ['t', 1684, 0, '納入清帝國版圖', 'qing', [120.2, 23, 26], 'd1', '1684 年，康熙皇帝聽了施琅的建議，把臺灣納入版圖。'],
  ['t', 1700, 0, '新港文書', 'sinckan', [120.31, 23.07, 30], 'c5', '新港社的人用羅馬字母寫自己的話，和漢人訂契約。一直用到十九世紀初。卷上放的位置是大約。'],
  ['t', 1722, 0, '立石劃界', 'line', [120.78, 24.27, 26], 'd3', '1722 年，清廷立石頭當界線，不准漢人進入原住民的土地。'],
  ['t', 1740, 0, '「熟番」「生番」', 'fan', [120.9, 23.6, 22], 'name', '清帝國看有沒有納稅、服勞役來分。這是官府取的名稱，今天不這樣叫人。'],
  ['t', 1760, 0, '瑠公圳完工', 'canal', [121.54, 24.97, 26], 'e1', '1760 年，把新店溪的水引進臺北盆地。'],
  ['t', 1786, 0, '林爽文事件', 'lin', [120.6, 24, 24], 'f2', '1786 年。清代三大民變之一。後來官兵一路追到車城。'],
  ['t', 1812, 0, '噶瑪蘭廳', 'kav', [121.75, 24.76, 26], 'd4', '1812 年，清廷在今天的宜蘭設廳。'],
  ['t', 1860, 0, '開港通商', 'port', [121.44, 25.17, 24], 'e3', '清帝國戰敗後，開放淡水、雞籠、安平、打狗。'],
  ['t', 1867.2, 0, '羅妹號', 'rover', [120.81, 21.8, 40], 'd5', '1867 年 3 月，美國船羅妹號在七星岩觸礁。'],
  ['t', 1869.15, 0, '南岬之盟', 'agree', [120.84, 22, 40], 'd5', '1869 年 2 月，卓杞篤和李仙得留下書面約定：遇難的船舉紅旗，就不攻擊。'],
  ['t', 1871.85, 0, '琉球船難', 'ryukyu', [120.88, 22.12, 40], 'd5', '1871 年，琉球的船漂到八瑤灣，在今天的滿州鄉海邊。'],
  ['t', 1874.35, 0, '牡丹社事件', 'mudan', [120.77, 22.11, 40], 'd5', '1874 年，日本拿琉球船難當理由，出兵恆春半島。'],
  ['t', 1879, 0, '恆春城完工', 'gate', [120.745, 22.003, 44], 'd6', '1875 年動工，1879 年完工。'],
  ['t', 1882, 0, '牛津學堂', 'oxford', [121.44, 25.17, 28], 'f4', '馬偕在淡水辦的學校，1882 年落成。'],
  ['t', 1885.8, 0, '臺灣建省', 'prov', [121.51, 25.04, 24], 'd6', '清法戰爭後，1885 年宣布建省，劉銘傳是第一任巡撫。'],
  ['t', 1935, 0, '「高砂族」', 'taka', [120.9, 23.6, 22], 'name', '日治時期的官方名稱。'],
  ['t', 1994, 0, '1994　「原住民」寫進憲法', 'name94', [121.51, 25.04, 26], 'name', '族人自己爭取來的名稱。1997 年再改成「原住民族」。'],
  ['c', -32500, 0, '山頂洞人', 'upper', [115.93, 39.69, 7], '', '在北京周口店。新的定年是 3 萬 5 千到 3 萬 3 千多年前，留下骨針和裝飾品。'],
  ['c', -5000, 0, '河姆渡', 'hemudu', [121.35, 29.96, 9], '', '在浙江，大約 7,000 年前，已經在種稻、蓋木頭房子。'],
  ['c', -3300, -2300, '良渚古城', 'liangzhu', [119.99, 30.4, 9], '', '在浙江，有城牆、水壩和大量玉器，可是還沒有確定的文字。'],
  ['c', -2300, -1900, '陶寺', 'taosi', [111.5, 35.88, 9], '', '在山西，有大型的城和觀測太陽的地方。'],
  ['c', -1600, -1046, '商', 'shang', [114.31, 36.12, 9], '', '約 3,200 年前，商朝人把占卜的事刻在龜甲和牛骨上，叫甲骨文。'],
  ['c', -1046, -256, '周', 'zhou', [108.9, 34.3, 7], '', ''],
  ['c', -221, 220, '秦、漢', 'han', [108.9, 34.3, 7], '', ''],
  ['c', 220, 581, '魏晉南北朝', 'wei', [112.4, 34.6, 7], '', ''],
  ['c', 581, 907, '隋、唐', 'tang', [108.9, 34.3, 7], '', ''],
  ['c', 960, 1279, '宋', 'song', [114.3, 34.8, 7], '', ''],
  ['c', 1279, 1368, '元', 'yuan', [116.4, 39.9, 7], '', ''],
  ['c', 1368, 1644, '明', 'ming', [116.4, 39.9, 7], '', '1368 年開始。十五世紀前期，鄭和的船隊好幾次下西洋。'],
  ['c', 1644, 1912, '清', 'ching', [116.4, 39.9, 7], '', ''],
  ['c', 1661, 0, '康熙即位', 'kangxi', [116.4, 39.9, 7], '', '1661 年，八歲的康熙當上皇帝。二十多年後，他決定留下臺灣。'],
  ['c', 1723, 0, '雍正禁教', 'yongzheng', [116.4, 39.9, 7], '', '1723 年，雍正皇帝禁止傳教士在中國傳教。'],
  ['c', 1793, 0, '英使馬加爾尼來華', 'macartney', [116.4, 39.9, 7], '', '1793 年，英國派馬加爾尼來見乾隆皇帝，想談通商。'],
  ['c', 1735, 0, '乾隆即位', 'qianlong', [116.4, 39.9, 7], '', '乾隆當了六十年皇帝。'],
  ['c', 1840, 0, '鴉片戰爭', 'opium', [113.5, 22.8, 7], '', '1840 到 1842 年，清帝國敗給英國。'],
  ['c', 1851, 0, '太平天國', 'taiping', [118.8, 32.06, 7], '', '1851 年起事，1864 年結束，死了非常多人。'],
  ['c', 1860.8, 0, '英法聯軍進北京', 'anglo', [116.4, 39.9, 7], '', '清帝國戰敗，開放更多港口，臺灣的港口也在裡面。'],
  ['c', 1884.6, 0, '清法戰爭', 'french', [119.45, 26, 7], '', '1884 年為了越南開戰，戰火燒到基隆、淡水、澎湖。'],
  ['c', 1894.6, 0, '甲午戰爭', 'jiawu', [122.2, 37.5, 6], '', '1894 到 1895 年，清帝國敗給日本。'],
  ['c', 1994, 0, '1994　三峽大壩動工', 'dam', [111, 30.82, 9], '', '長江上的大水壩，1994 年 12 月動工。'],
  ['w', -29000, 0, '肖維岩洞壁畫', 'chauvet', [4.42, 44.39, 7], '', '在法國。三萬多年前的人，在洞裡畫了獅子、犀牛和馬。'],
  ['w', -3500, 0, '楔形文字', 'uruk', [45.64, 31.32, 6], '', '大約西元前 3500 年，兩河流域的蘇美人用蘆葦在濕泥板上壓出文字。在今天的伊拉克。'],
  ['w', -2500, 0, '埃及金字塔', 'pyramid', [31.13, 29.98, 6], '', '古埃及人蓋的國王陵墓。最大的那一座，大約四千五百年前蓋的。'],
  ['w', -500, 0, '佛教創立', 'buddha', [83, 25.3, 5], '', '大約西元前六世紀，在印度。'],
  ['w', 610, 0, '伊斯蘭教創立', 'islam', [39.83, 21.42, 5], '', '610 年，在阿拉伯半島。'],
  ['w', 1300, 0, '文藝復興', 'renai', [11.25, 43.77, 6], '', '十四世紀起，從義大利開始。達文西、米開朗基羅都是這個時候的人。'],
  ['w', -2100, 0, '塔廟', 'ur', [46.1, 30.96, 6], '', '兩河流域的烏爾，在今天的伊拉克。用泥磚一層一層蓋起來的高臺。'],
  ['w', -1330, 0, '圖坦卡門', 'tut', [32.6, 25.74, 6], '', '埃及的少年國王，名字刻在墳墓裡，所以我們到今天都知道他叫什麼。'],
  ['w', -27, 476, '羅馬帝國', 'rome', [12.48, 41.9, 5], '', '西元前 27 年建立。395 年分裂，476 年西羅馬帝國滅亡。'],
  ['w', 1021, 0, '維京人', 'vinland', [-55.53, 51.6, 5], '', '維京人到了北美洲，在今天的加拿大紐芬蘭。科學家數木頭的年輪，算出他們 1021 年在這裡砍過樹。'],
  ['w', 1250, 0, '毛利人', 'nz', [174.8, -38, 4], 'sea', '毛利人的祖先，大約 1230 到 1280 年之間到了紐西蘭。這是南島語族最晚到達的大島之一。'],
  ['w', 1492, 0, '哥倫布', 'columbus', [-74.5, 24, 4], '', '1492 年，哥倫布的船隊從西班牙到了美洲。'],
  ['w', 1602, 0, '荷蘭東印度公司', 'vocw', [4.9, 52.37, 6], 'b1', '1602 年，荷蘭的幾家貿易公司合併成一家，可以自己打仗、訂條約。'],
  ['w', 1620, 0, '五月花號', 'mayflower', [-70.7, 41.96, 4], '', '1620 年，一群英國人坐船到北美洲定居。'],
  ['w', 1632, 0, '泰姬瑪哈陵', 'taj', [78.04, 27.17, 6], '', '印度皇帝為去世的皇后蓋的陵墓，1632 年動工。'],
  ['w', 1636, 0, '哈佛大學', 'harvard', [-71.1, 42.4, 5], '', '1636 年創立，在今天的美國。'],
  ['w', 1649, 0, '英國國王被處死', 'charles', [-0.1, 51.5, 6], '', '1649 年，查理一世和國會打仗，輸了，被判死刑。'],
  ['w', 1666, 0, '倫敦大火', 'fire', [-0.1, 51.5, 6], '', '1666 年，倫敦燒掉一大片。'],
  ['w', 1687, 0, '牛頓的力學', 'newton', [0.12, 52.2, 6], '', '1687 年，牛頓出版《自然哲學的數學原理》。'],
  ['w', 1719, 0, '《魯賓遜漂流記》', 'crusoe', [-0.1, 51.5, 6], '', '1719 年在倫敦出版。船難的故事，那時候很多人愛看。'],
  ['w', 1776, 0, '美國獨立', 'usa', [-75.15, 39.95, 5], '', '1776 年，北美洲的十三個殖民地宣布獨立。'],
  ['w', 1789, 0, '法國大革命', 'france', [2.35, 48.85, 6], '', '1789 年，法國人推翻國王的統治。'],
  ['w', 1825, 0, '蒸汽火車', 'train', [-1.55, 54.52, 6], '', '1825 年，英國有了第一條用蒸汽火車頭的公共鐵路。'],
  ['w', 1859, 0, '《物種起源》', 'darwin', [-0.1, 51.5, 6], '', '1859 年，達爾文出版。'],
  ['w', 1865, 0, '美國廢奴', 'abolish', [-77, 38.9, 5], '', '1865 年，美國修改憲法，廢除奴隸制度。'],
  ['w', 1868, 0, '明治維新', 'meiji', [139.7, 35.7, 7], '', '1868 年，日本新政府成立，開始學西方。六年後出兵臺灣。'],
  ['w', 1876, 0, '電話', 'phone', [-71.06, 42.36, 5], '', '1876 年，貝爾打出第一通電話。'],
  ['w', 1879.8, 0, '電燈', 'bulb', [-74.3, 40.6, 5], '', '1879 年，愛迪生做出實用的燈泡。'],
  ['w', 1888, 0, '巴西廢奴', 'brazil', [-43.2, -22.9, 4], '', '1888 年，巴西廢除奴隸制度。'],
  ['w', 1994, 0, '1994　南非全民選舉', 'za', [28.2, -25.7, 5], '', '南非第一次讓所有種族的人投票，曼德拉當選總統。']
];
/* 卷軸上只放歷史課本有的（第一冊六課，和課本的「世界史時間走廊」）。下面這些課本沒有，不畫在卷上；課文裡點到還是會出現說明卡 */
const OFF = new Set('eluan tartar rover agree gate liangzhu taosi taiping dam chauvet ur tut vinland nz mayflower taj harvard charles fire crusoe train darwin abolish phone bulb brazil za'.split(' '));
/* 每件事的代表文物：[圖檔, 名稱, 一句話] */
const OB = { changbin: ['chop', '打製石器', '敲出來的利邊，可以切、可以砍。'], tapen: ['pot', '繩紋陶罐', '用繩子在濕的陶土上壓出花紋。'], eluan: ['shelladze', '貝斧', '用大貝殼磨成的斧頭。'], peinan: ['jade', '人獸形玉器', '兩個人頭上頂著一隻動物。'], ssh: ['face', '人面陶罐', '罐子上有眼睛、鼻子和嘴巴。'], upper: ['needle', '骨針和珠子', '會縫東西，也愛漂亮。'], hemudu: ['rice', '稻穀', '長江下游很早就種稻。'], liangzhu: ['cong', '玉琮', '外面方、裡面圓的玉器。'], shang: ['bone', '甲骨', '刻上占卜的事，是中國很早的文字。圖上的刻痕是示意，不是真的字。'], ming: ['ming', '明代銅錢', '左邊洪武通寶，右邊萬曆通寶。錢上寫著皇帝的年號，一看就知道是什麼時候的錢。'], chauvet: ['horse', '岩洞裡的馬', '用木炭畫在洞壁上。'], uruk: ['tablet', '泥板', '刻在濕泥上，用來記帳。圖上的刻痕是示意，不是真的字。'], ur: ['ziggurat', '塔廟', '用泥磚一層一層蓋高。'], tut: ['mask', '黃金面具', '圖坦卡門木乃伊臉上的面具。'], vinland: ['pin_', '環頭別針', '維京人用來別住斗篷。'], voc: ['ship', '荷蘭商船', '載著香料、絲綢和瓷器，走半個地球。'], vocw: ['spice', '胡椒和丁香', '歐洲人出海，最想買的就是香料。'], tartar: ['knife', '佩刀', '照刀的樣子畫的示意，不是 Tartar 的刀。'], landdag: ['cane', '權杖', '課本說杖上有荷蘭東印度公司的徽章。圖上只畫了杖頭的銀。'], kuo: ['sugar', '甘蔗和蔗糖', '漢人種甘蔗，荷蘭人賣糖。'], koxinga: ['cannon', '鐵炮', '圍城打了九個月。'], sinckan: ['deed', '兩種文字的契約', '一邊羅馬字母，一邊漢字。墨跡是示意。'], line: ['stele', '界碑', '用一塊石頭，說這裡不能過去。'], port: ['tea', '茶箱', '開港以後，茶是賣最多的。'], agree: ['flag', '紅旗', '船遇難了，舉紅旗求救。'], gate: ['gate', '城門', '恆春城的樣子，示意。'], oxford: ['forceps', '拔牙鉗', '馬偕幫很多人拔牙。'], prov: ['rail', '鐵軌', '劉銘傳開始蓋鐵路。'], nz: ['hook', '骨魚鉤', '在海上生活，少不了魚鉤。'] };
const SC = (() => {
  /* 時間不是等比例：越早壓得越短。轉折點 [年, 位置] */
  const KT = [[-48000, 0], [-8000, 1.05], [-5000, 1.5], [0, 2.95], [1600, 4.1], [1620, 5.1], [1665, 8.7], [1700, 9.7], [1850, 12.3], [1900, 16.3], [2026, 16.93]], END = 16.93;
  const X = y => { for (let i = 1; i < KT.length; i++) if (y <= KT[i][0] || i === KT.length - 1) { const [a, p] = KT[i - 1], [b, q] = KT[i]; return p + (y - a) / (b - a) * (q - p); } }, Y = x => { for (let i = 1; i < KT.length; i++) if (x <= KT[i][1] || i === KT.length - 1) { const [a, p] = KT[i - 1], [b, q] = KT[i]; return a + (x - p) / (q - p) * (b - a); } };
  const TK = [[-48000, '5 萬年前'], [-38000, '4 萬年前'], [-28000, '3 萬年前'], [-18000, '2 萬年前'], [-8000, '1 萬年前'], [-5000, '7,000 年前'], [-4000, '6,000 年前'], [-3000, '5,000 年前'], [-2000, '4,000 年前'], [-1000, '3,000 年前'], [0, '2,000 年前'], [500, '西元 500 年'], [1000, '西元 1000 年'], [1600, '1600 年'], [1610, '1610 年'], [1620, '1620 年'], [1630, '1630 年'], [1640, '1640 年'], [1650, '1650 年'], [1660, '1660 年'], [1680, '1680 年'], [1700, '1700 年'], [1720, '1720 年'], [1740, '1740 年'], [1760, '1760 年'], [1780, '1780 年'], [1800, '1800 年'], [1820, '1820 年'], [1840, '1840 年'], [1850, '1850 年'], [1860, '1860 年'], [1870, '1870 年'], [1880, '1880 年'], [1890, '1890 年'], [1900, '1900 年'], [2000, '2000 年']];
  const ERA = [['史前時代', -48000, 1600, 1], ['大航海', 1600, 1683, 2], ['清帝國', 1683, 1895, 3], ['日治', 1895, 1945, 0], ['中華民國', 1945, 2026, 0]];
  let el, strip, K = 700, pos = X(-3300), an = null, drag = null, W = 1, on = '', user = 0;
  const say = y => { const b = 2000 - y; return y < 200 ? (b >= 9500 ? `約 ${(b / 10000).toFixed(b % 10000 < 500 || b % 10000 > 9500 ? 0 : 1)} 萬年前` : `約 ${(Math.round(b / 100) * 100).toLocaleString('en-US')} 年前`) : `西元 ${Math.floor(y)} 年`; };
  const put = () => { strip.style.transform = `translate3d(${(W / 2 - pos * K).toFixed(1)}px,0,0)`; const y = Y(pos), n = el.querySelector('.now b'); n.textContent = say(clamp(y, -48000, 2026)); const p = el.querySelector('.riv i'); const i = ERA.findIndex(e => y < e[2]), e = ERA[i < 0 ? 4 : i], sg = el.querySelectorAll('.riv span')[i < 0 ? 4 : i]; el.querySelectorAll('.riv span').forEach(s => s.classList.toggle('on', s === sg)); p.style.left = `${sg.offsetLeft + sg.offsetWidth * clamp((X(y) - X(e[1])) / (X(e[2]) - X(e[1])), 0.01, .99)}px`; };
  const tick = now => { if (an) { const t = clamp((now - an.s) / an.ms, 0, 1), e = t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; pos = an.a + (an.b - an.a) * e; put(); if (t < 1) requestAnimationFrame(tick); else an = null; } };
  function go(y, o = {}) { user = 0; const b = X(y); mark(o.ev || []); if (Math.abs(b - pos) < .002) return put(); if (calm || o.ms === 0) { pos = b; an = null; return put(); } const run = !!an; an = { a: pos, b, s: performance.now(), ms: o.ms || clamp(700 + Math.abs(b - pos) * 420, 800, 2200) }; if (!run) requestAnimationFrame(tick); }
  const mark = L => { L = [].concat(L); el.querySelectorAll('.se').forEach(e => e.classList.toggle('hot', L.includes(e.dataset.ev))); };
  /* 還沒讀到的那一節，字先空著；讀完才寫上去 */
  const fill = (k, anime) => el.querySelectorAll(`.se[data-n="${k}"]`).forEach(e => { const w = e.classList.contains('blank'); e.classList.remove('blank'); if (w && anime) { e.classList.remove('ink'); void e.offsetWidth; e.classList.add('ink'); } e.setAttribute('aria-label', e.textContent); });
  function build() { const RW = { t: 0, c: 1, w: 2 }; strip.innerHTML = `<div class="ice" style="left:${X(-28000) * K}px;width:${(X(-9000) - X(-28000)) * K}px"></div>` + TK.map(([y, t]) => `<span class="tk" style="left:${X(y) * K}px">${t}</span>`).join('') + EV.filter(e => !OFF.has(e[4])).map(([r, a, b, t, id, , n]) => { const l = X(a) * K, w = b ? (X(b) - X(a)) * K : 0; return `<button class="se r${RW[r]}${b && id !== 'eluan' ? ' bar' : ''}${OB[id] ? ' ob' : ''}${n ? ' blank' : ''}${r === 'c' && !b && a > 1640 && a < 1912 ? ' inb' : ''}" data-ev="${id}" data-n="${n}" style="left:${l.toFixed(1)}px;${b && id !== 'eluan' ? `width:${w.toFixed(1)}px` : ''}" aria-label="${n ? '還沒寫上去的一格' : t}">${OB[id] ? `<img src="a/s_${OB[id][0]}.webp" alt="" draggable="false">` : ''}<span>${t}</span></button>`; }).join(''); }
  function size() { W = el.clientWidth; const k = innerWidth > 960 ? 700 : innerWidth > 640 ? 620 : 540; if (k !== K || !strip.innerHTML) { K = k; build(); self.scrollReady?.(); } strip.style.width = `${(END + 1) * K}px`; el.style.setProperty('--px', `${K}px`); put(); }
  function init(e, tap) { el = e; el.innerHTML = `<div class="sheet"><div class="strip"></div></div><div class="lane" aria-hidden="true"><b>臺灣</b><b>中國</b><b>世界</b></div><i class="rol l"></i><i class="rol r"></i><div class="now"><b></b></div><button class="opn" aria-expanded="false">展開時間卷軸</button><div class="riv" aria-hidden="true">${ERA.map((x, i) => `<span style="flex:${[5, 1.5, 2, 1.3, 1.5][i]}">${x[0]}</span>`).join('')}<i></i></div>`; strip = el.querySelector('.strip'); size(); new ResizeObserver(size).observe(el);
    const sh = el.querySelector('.sheet'); let mv = 0, tm = 0; const isO = () => el.classList.contains('open'), op = v => { clearTimeout(tm); if (v === isO()) return; el.classList.toggle('open', v); el.querySelector('.opn').setAttribute('aria-expanded', v); sh.tabIndex = v ? 0 : -1; };
    /* 平常縮起來：滑鼠移上去展開，移開就收；觸控點一下展開，點別的地方或往下捲就收；鍵盤按「展開時間卷軸」 */
    el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(tm); tm = setTimeout(() => op(true), 90); } }); el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !drag) { clearTimeout(tm); tm = setTimeout(() => op(false), 260); } });
    let y0 = 0; el.addEventListener('click', e => { if (!isO()) { y0 = scrollY; op(true); e.stopPropagation(); if (e.target.closest('.opn')) sh.focus({ preventScroll: true }); } }, true); document.addEventListener('pointerdown', e => { if (isO() && !el.contains(e.target) && !e.target.closest('#card')) op(false); }); addEventListener('scroll', () => { if (isO() && !el.matches(':hover') && Math.abs(scrollY - y0) > 90) op(false); }, { passive: true }); el.addEventListener('keydown', e => { if (e.key === 'Escape') op(false); }); el.addEventListener('focusout', e => { if (!el.contains(e.relatedTarget) && !el.matches(':hover') && e.relatedTarget) op(false); });
    sh.addEventListener('pointerdown', e => { if (!isO()) return; drag = [e.clientX, pos]; mv = 0; an = null; }); addEventListener('pointermove', e => { if (!drag) return; const d = e.clientX - drag[0]; mv = Math.max(mv, Math.abs(d)); if (mv > 5) { user = 1; sh.classList.add('dg'); pos = clamp(drag[1] - d / K, 0, END); put(); } }); addEventListener('pointerup', () => { drag = null; sh.classList.remove('dg'); }); addEventListener('pointercancel', () => { drag = null; sh.classList.remove('dg'); });
    sh.addEventListener('click', e => { if (mv > 5) { mv = 0; return; } const b = e.target.closest('.se'); if (b) tap(b.dataset.ev, b.classList.contains('blank')); });
    sh.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); an = null; pos = clamp(pos + e.deltaX / K, 0, END); put(); } }, { passive: false }); sh.tabIndex = -1; sh.setAttribute('role', 'region'); sh.setAttribute('aria-label', '時間卷軸，左右拖動或按方向鍵看不同的年代'); sh.addEventListener('keydown', e => { const d = { ArrowLeft: -.15, ArrowRight: .15 }[e.key]; if (d) { an = null; pos = clamp(pos + d, 0, END); put(); e.preventDefault(); } }); }
  return { init, go, fill, mark, say, X, Y, ev: id => EV.find(e => e[4] === id), get year() { return Y(pos); } };
})();
