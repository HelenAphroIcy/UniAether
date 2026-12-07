// UniAether · data/minerals.js — 26 minerals: habits, optics and colour cards (colour, layering, rarity, fluorescence, notes).
// Licensed CC BY-NC 4.0 (see LICENSE-DATA.md). Sources for each mineral are in data/sources.js.
const MINERALS = {
  fluorite: {
    zh: '萤石', en: 'Fluorite', formula: 'CaF₂', sys: { zh: '等轴晶系', en: 'Cubic' }, mohs: 4,
    optics: { ior: 1.434, inner: 0.75, frost: .1, soft: .04, var: .7, clear: .9, terr: .2, step: 5, cleave: 1, lus: 1, disp: 1 },
    clusters: {
      main: [
        () => { const R = tilt(-.45, .28, .1); return [{ R, t: C0, s: 1.05, form: CUBE_F }, { R: tilt(.35, .45, -.2), t: add(C0, [-.95, -.48, .42]), s: .62, form: CUBE_F }, { R: tilt(-.9, .1, .4), t: add(C0, [.92, -.58, -.28]), s: .52, form: CUBE_F }]; },
        () => { const R = tilt(.4, .3, -.12); return [{ R, t: C0, s: 1.1, form: CUBE_T }, { R: mul(R, rotY(.35)), t: add(C0, [.3, .82, -.22]), s: .7, form: CUBE_T }]; },
      ],
      twin: [() => { const R = tilt(-.5, .25, .1); return [{ R, t: C0, s: 1.05, form: CUBE_F }, { R: mul(R, TWIN60), t: C0, s: .9, form: CUBE_F }, { R: tilt(.4, -.2, .3), t: add(C0, [1.0, -.65, .45]), s: .42, form: CUBE_F }]; }],
      octH3: [() => { const R = tilt(.35, .66, .28); return [{ R, t: add(C0, [0, -.3, 0]), s: 1.21, form: OCT_S }, { R: tilt(-.5, .7, .4), t: add(C0, [-.88, -1.22, .42]), s: .41, form: OCT_S }, { R: tilt(1.1, -.3, -.5), t: add(C0, [.85, -1.32, .32]), s: .29, form: OCT_S }]; }],
      oct: [() => { const R = tilt(-.3, .2, .2); return [{ R, t: C0, s: 1.35, form: OCT_P }, { R: tilt(.7, -.4, .5), t: add(C0, [.98, -.6, .38]), s: .46, form: OCT_P }, { R: tilt(-1, .5, -.3), t: add(C0, [-.95, -.7, .3]), s: .4, form: OCT_P }, { R: tilt(.2, .9, .1), t: add(C0, [.2, -.9, -.75]), s: .33, form: OCT_P }]; }],
    },
    colors: [
      { id: 'blueviolet', zh: '蓝紫', en: 'Blue-violet', hex: '#7664cc', rarity: 'common', raw: FLUORITE, cause: { zh: '蓝和紫一层层、一块块地长在一起', en: 'Blue and violet growing together in layers and sectors' }, uvNote: { zh: '长波紫外灯下发蓝光', en: 'Glows blue under long-wave UV' } },
      { id: 'purple', zh: '葡萄紫', en: 'Grape purple', hex: '#7a52c4', rarity: 'common', cause: { zh: '紫色来自钙的微小胶体散射光', en: 'Violet: light scattered by tiny calcium colloids' } },
      { id: 'emerald', zh: '翠绿', en: 'Emerald green', hex: '#3aa158', vivid: 0.4, zone: 'heart', glow: '#86b8ff', glowK: .3, habit: 'twin', rarity: 'common', uv: '#62a8ff', where: { zh: '英国威尔溪谷 · 罗杰利矿', en: 'Rogerley Mine, Weardale' }, cause: { zh: '立方体的贯穿双晶，心里一团白雾', en: 'Interpenetrant cubes with a frosted heart' }, uvNote: { zh: '荧光亮到日光下就会泛蓝；紫外灯下是很亮的蓝（铕）', en: 'Bright enough to turn blue in daylight; brilliant blue under UV (europium)' } },
      { id: 'mint', zh: '薄荷绿', en: 'Mint', hex: '#9fdcc4', rarity: 'common', optics: { clear: .95, frost: .05 }, where: { zh: '湖南郴州一带', en: 'Chenzhou, Hunan' }, cause: { zh: '淡淡的绿，一叠清透的立方体', en: 'A pale green stack of clear cubes' } },
      { id: 'okorusu', zh: '苹果绿 · 紫角', en: 'Apple green, violet corners', hex: '#a5cf5e', hex2: '#8456c8', zone: 'rim', rarity: 'uncommon', uv: '#a274ff', where: { zh: '纳米比亚 · 奥科鲁苏矿', en: 'Okorusu Mine, Namibia' }, cause: { zh: '绿的立方体，角和棱上一圈紫', en: 'Green cubes with violet at the corners' }, uvNote: { zh: '紫外灯下发紫光', en: 'Glows purple under UV' } },
      { id: 'skyblue', zh: '浅蓝', en: 'Sky blue', hex: '#8fbdf0', rarity: 'uncommon', cause: { zh: '蓝色来自钇和氟空位一起形成的色心', en: 'Blue: an yttrium and fluorine-vacancy colour centre' } },
      { id: 'banded', zh: '绿心紫边', en: 'Green heart, violet rim', hex: '#4fb184', hex2: '#8a64cc', zone: 'band', rarity: 'uncommon', where: { zh: '浙江武义一带', en: 'Wuyi, Zhejiang' }, cause: { zh: '一层层长大：心里绿，中间无色，皮是紫的', en: 'Grown in layers: green heart, clear band, violet skin' } },
      { id: 'honey', zh: '蜜黄', en: 'Honey yellow', hex: '#f4d266', depth: .4, rarity: 'uncommon', cause: { zh: '黄色来自氧取代氟形成的色心', en: 'Yellow: oxygen replacing fluorine' } },
      { id: 'amber', zh: '琥珀 · 紫心', en: 'Amber, violet phantom', hex: '#e09a32', hex2: '#8b3a9c', zone: 'core', rarity: 'rare', where: { zh: '纳米比亚 · 奥科鲁苏矿', en: 'Okorusu Mine, Namibia' }, cause: { zh: '琥珀色的立方体里包着一颗紫色的幻影', en: 'Amber cubes around a raspberry-violet phantom' } },
      { id: 'pink', zh: '粉红', en: 'Pink', hex: '#f0a0b2', habit: 'oct', rarity: 'rare', optics: { frost: .12, var: .4 }, where: { zh: '内蒙古赤峰 · 黄岗矿', en: 'Huanggang mines, Inner Mongolia' }, cause: { zh: '粉色来自钇和氧的色心；粉的萤石是最少见的颜色之一', en: 'Pink: the YO₂ colour centre; one of the rarest colours' } },
      { id: 'pinkoct', zh: '粉色八面体', en: 'Pink octahedra', hex: '#f7c6cf', glow: '#ffd8cc', glowK: .4, vivid: .9, depth: 1.15, habit: 'octH3', rarity: 'rare', optics: { skin: 0, clear: .97, frost: .03, terr: .5, terrW: .15, step: 7, vox: 2, voxR: .66, voxN: 3, voxG: .08, voxF: 2, voxW: .12, voxC: 1, voxL: .5, hiF: .5, var: .2, prjK: .6, stri: .3, starK: 6, shaft: 1.2, shaftN: 6, shaftW: .2, shaftD: 0, shaftT: 1 }, where: { zh: '阿尔卑斯勃朗峰一带 · 秘鲁 Huanzala 矿', en: 'Mont Blanc, the Alps · Huanzala mine, Peru' }, cause: { zh: '粉色来自钇和氧的色心（YO₂）', en: 'Pink: the YO₂ colour centre' } },   // 粉萤石卡（N° 03）定稿的颜色（Helen 2026-12-06「平衡甲」），卡页用
      { id: 'inky', zh: '墨紫', en: 'Inky violet', hex: '#3a2a58', depth: 1.25, rarity: 'mythic', cause: { zh: '紫到发黑；黑色的萤石最少见', en: 'Violet so deep it reads black; black fluorite is among the rarest' } },
      { id: 'colorless', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'mythic', optics: { clear: .99, frost: .02, var: .2 }, cause: { zh: '纯的氟化钙本来就是无色的，有杂质才有颜色，所以无色最少见', en: 'Pure CaF₂ is colourless; colour comes from impurities, so clear stones are rare' } },
    ],
  },
  spinel: {
    zh: '尖晶石', en: 'Spinel', formula: 'MgAl₂O₄', sys: { zh: '等轴晶系', en: 'Cubic' }, mohs: 8,
    optics: { skin: 0.15, ada: .2, ior: 1.718, inner: 0.75, frost: .03, soft: .03, var: .12, clear: .97, terr: .32, step: 7, cleave: 0, lus: 1.45, disp: 2.6 },
    clusters: {
      main: [
        () => { const R = tilt(-.55, .42, .18); return [{ R, t: C0, s: 1.45, form: OCT_B }, { R: tilt(.9, -.3, .5), t: add(C0, [.78, -.55, .38]), s: .46, form: OCT_S }]; },
        () => [{ R: tilt(.6, .5, -.2), t: C0, s: 1.4, form: OCT_B }],
        () => [{ R: tilt(-.4, .3, .12), t: C0, s: 1.3, form: OCT_S }, { R: tilt(1.1, .6, -.4), t: add(C0, [-.84, -.5, .34]), s: .56, form: OCT_B }, { R: tilt(-.9, -.5, .7), t: add(C0, [.78, -.68, -.2]), s: .42, form: OCT_S }],
      ],
      twin: [() => { const tg = norm([.18, .78, .6]), ax = norm([N111[1] * tg[2] - N111[2] * tg[1], N111[2] * tg[0] - N111[0] * tg[2], N111[0] * tg[1] - N111[1] * tg[0]]), R = mul(rotY(.25), axis(ax, Math.acos(dot(N111, tg)))), h = macleHalves(.55); return [{ R, t: C0, s: 1.65, form: h.up }, { R: mul(R, R180), t: C0, s: 1.65, form: h.down }]; }],
    },
    colors: [
      { id: 'pink', zh: '粉红', en: 'Pink', hex: '#f08ab0', rarity: 'common', uv: '#ff3b58', cause: { zh: '铬带来粉红', en: 'Chromium gives the pink' }, uvNote: { zh: '铬让它在紫外灯下发红光', en: 'Chromium makes it glow red under UV' } },
      { id: 'lavender', zh: '薰衣草', en: 'Lavender', hex: '#b8a6e0', rarity: 'common', where: { zh: '越南陆安', en: 'Luc Yen, Vietnam' }, cause: { zh: '颜色多来自铁，铁会压住荧光', en: 'Coloured mostly by iron, which quenches fluorescence' } },
      { id: 'violet', zh: '紫罗兰', en: 'Violet', hex: '#8452c6', rarity: 'common', cause: { zh: '紫色多来自铁，或铬、钒和铁一起', en: 'Purple from iron, or chromium, vanadium and iron together' } },
      { id: 'grey', zh: '灰', en: 'Grey', hex: '#9da3b0', rarity: 'common', cause: { zh: '灰色来自二价铁', en: 'Grey comes from ferrous iron' } },
      { id: 'black', zh: '黑', en: 'Black', hex: '#24232e', depth: 1.4, rarity: 'common', optics: { clear: .9 }, cause: { zh: '铁多到几乎不透光', en: 'So much iron that little light passes' } },
      { id: 'peach', zh: '桃粉', en: 'Peach', hex: '#f5ae98', rarity: 'uncommon', cause: { zh: '粉里带一点橙', en: 'Pink with a touch of orange' } },
      { id: 'orange', zh: '橙', en: 'Orange', hex: '#f27a3c', rarity: 'uncommon', cause: { zh: '尖晶石的颜色里有橙色', en: 'Spinel also comes in orange' } },
      { id: 'red', zh: '红', en: 'Red', hex: '#cf2a40', vivid: 0.5, rarity: 'rare', uv: '#ff2b40', where: { zh: '缅甸莫谷 · 大理岩里', en: 'Mogok, Myanmar · in marble' }, cause: { zh: '纯正的红比纯正的红宝石还难找', en: 'Pure red is said to be rarer than pure red ruby' }, uvNote: { zh: '铬发红光；铁多的深红会弱一些', en: 'Chromium glows red; deep reds with more iron glow less' } },
      { id: 'neon', zh: '霓虹粉', en: 'Neon pink', hex: '#ec6aa6', vivid: 0.5, depth: 0.55, habit: 'twin', rarity: 'rare', uv: '#ff3a6c', where: { zh: '坦桑尼亚马亨盖', en: 'Mahenge, Tanzania' }, cause: { zh: '铬多铁少；尖晶石律双晶，扁扁的三角', en: 'Much chromium, little iron; a flat spinel-law twin' }, uvNote: { zh: '紫外灯下红光最亮', en: 'The brightest red glow under UV' } },
      { id: 'cobalt', zh: '钴蓝', en: 'Cobalt blue', hex: '#2f55d6', rarity: 'mythic', where: { zh: '越南陆安 · 大理岩里的细脉', en: 'Luc Yen, Vietnam · a vein in marble' }, cause: { zh: '颜色来自钴；最稀有的尖晶石颜色', en: 'Coloured by cobalt; the rarest spinel colour' } },
      { id: 'colorless', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'mythic', cause: { zh: '天然无色的尖晶石几乎找不到', en: 'Natural colourless spinel is almost unknown' } },
    ],
  },
  garnet: {
    zh: '石榴石', en: 'Garnet', formula: 'X₃Y₂(SiO₄)₃', sys: { zh: '等轴晶系', en: 'Cubic' }, mohs: '6.5–7.5',
    fact: { zh: '几乎什么颜色都有；翠榴石的色散比钻石还高', en: 'Garnets come in almost every colour; demantoid has more fire than diamond' },
    optics: { skin: 0.2, ada: .15, ior: 1.78, inner: 0.75, frost: .04, soft: .03, var: .14, clear: .95, terr: .16, step: 7, cleave: 0, lus: 1.1, disp: 2.2 },
    clusters: {
      main: [
        () => [{ R: tilt(.785, .62, 0), t: C0, s: 1.5, form: GAR_D }, { R: tilt(1.1, .75, .3), t: add(C0, [-.9, -.64, .4]), s: .56, form: GAR_D }],
        () => [{ R: tilt(-.3, .95, .4), t: C0, s: 1.55, form: GAR_T }],
        () => [{ R: tilt(1.1, .75, .3), t: add(C0, [.12, .04, 0]), s: 1.3, form: GAR_D }, { R: tilt(.785, .62, 0), t: add(C0, [.92, -.6, .3]), s: .62, form: GAR_T }, { R: tilt(-.3, .95, .4), t: add(C0, [-.86, -.66, -.2]), s: .46, form: GAR_D }],
      ],
      druse: [() => [{ R: tilt(.785, .62, 0), t: add(C0, [0, -.1, 0]), s: .78, form: GAR_D }, { R: tilt(-.3, .95, .4), t: add(C0, [-.92, -.42, .2]), s: .62, form: GAR_D }, { R: tilt(1.1, .75, .3), t: add(C0, [.88, -.5, .1]), s: .66, form: GAR_D }, { R: tilt(.2, 1.1, -.5), t: add(C0, [-.3, -.78, .62]), s: .5, form: GAR_D }, { R: tilt(-.9, .6, .8), t: add(C0, [.42, -.86, -.55]), s: .46, form: GAR_D }]],
    },
    colors: [
      { id: 'almandine', zh: '深红', en: 'Deep red', hex: '#c02a40', depth: 0.75, rarity: 'common', cause: { zh: '铁铝榴石：含铁，紫红到深红，是最常见的红色石榴石', en: 'Almandine: iron-bearing, purplish to deep red; the everyday red garnet' } },
      { id: 'pyrope', zh: '血红', en: 'Blood red', hex: '#d02848', depth: 0.55, rarity: 'common', cause: { zh: '镁铝榴石：纯的是无色的，红色来自混进来的其他成分', en: 'Pyrope: colourless when pure; its red comes from other elements mixed in' } },
      { id: 'hessonite', zh: '桂榴石', en: 'Hessonite', hex: '#d88a48', depth: 0.6, rarity: 'common', cause: { zh: '钙铝榴石里金橙到棕的一种', en: 'A golden orange to brown variety of grossular' } },
      { id: 'rhodolite', zh: '玫瑰紫红', en: 'Rhodolite', hex: '#d0508e', vivid: 0.3, depth: 0.55, rarity: 'uncommon', cause: { zh: '介于镁铝榴石和铁铝榴石之间，玫瑰红到紫红', en: 'Between pyrope and almandine: rose red to purple-red' } },
      { id: 'spessartine', zh: '锰铝橙', en: 'Spessartine', hex: '#e8823e', depth: 0.65, rarity: 'uncommon', cause: { zh: '锰铝榴石：橙色来自锰', en: 'Spessartine: manganese gives the orange' } },
      { id: 'topazolite', zh: '黄榴石', en: 'Topazolite', hex: '#e2c25a', depth: 0.5, optics: { ada: .5 }, rarity: 'uncommon', cause: { zh: '钙铁榴石里黄到黄棕的一种', en: 'A yellow to yellow-brown variety of andradite' } },
      { id: 'melanite', zh: '黑榴石', en: 'Melanite', hex: '#2a2628', depth: 2, rarity: 'uncommon', optics: { ada: .5, clear: .86 }, cause: { zh: '钙铁榴石里黑色的一种', en: 'A black variety of andradite' } },
      { id: 'mandarin', zh: '芬达橙', en: 'Mandarin', hex: '#f6923a', vivid: 0.55, depth: 0.6, rarity: 'rare', where: { zh: '纳米比亚、尼日利亚', en: 'Namibia, Nigeria' }, cause: { zh: '锰铝榴石里最鲜亮的橙，常叫「芬达」', en: 'The most vivid orange spessartine, often called “Fanta”' } },
      { id: 'tsavorite', zh: '沙弗莱', en: 'Tsavorite', hex: '#2e9a58', vivid: 0.55, depth: 0.7, rarity: 'rare', where: { zh: '肯尼亚、坦桑尼亚', en: 'Kenya, Tanzania' }, cause: { zh: '钙铝榴石里翠绿的一种，颜色来自钒和铬', en: 'An emerald-green grossular, coloured by vanadium and chromium' } },
      { id: 'uvarovite', zh: '钙铬榴石', en: 'Uvarovite', hex: '#1f8a48', depth: 1.4, habit: 'druse', rarity: 'rare', cause: { zh: '只有绿色的一种石榴石，晶体小，常一粒粒长成一片', en: 'The garnet that only comes in green; small crystals, often in a glittering crust' } },
      { id: 'mali', zh: '马里黄绿', en: 'Mali garnet', hex: '#cdd46a', depth: 0.55, rarity: 'rare', where: { zh: '马里，1990 年代发现', en: 'Mali, found in the 1990s' }, cause: { zh: '钙铝和钙铁榴石之间，黄到黄绿，火彩比一般的钙铝榴石好', en: 'Between grossular and andradite: yellow to yellow-green, with more fire than plain grossular' } },
      { id: 'demantoid', zh: '翠榴石', en: 'Demantoid', hex: '#4cbc3c', vivid: 0.6, depth: 0.75, rarity: 'mythic', optics: { ada: .6, ior: 1.885, disp: 4.4, lus: 1.9 }, where: { zh: '俄罗斯乌拉尔；纳米比亚也有', en: 'Ural Mountains, Russia; also Namibia' }, cause: { zh: '钙铁榴石里绿的一种，色散 0.057，比钻石的 0.044 还高；乌拉尔的里面常有一束像马尾一样散开的纤维', en: 'Green andradite with dispersion 0.057, above diamond’s 0.044; Ural stones often hold a fan of fibres like a horse’s tail' } },
      { id: 'colorchange', zh: '变色蓝榴石', en: 'Colour-change', hex: '#5f86a6', depth: 0.7, inc: { hex: '#94508c', note: { zh: '白炽灯下变成紫红', en: 'Turns purplish red under incandescent light' } }, rarity: 'mythic', where: { zh: '马达加斯加贝基利，1990 年代末发现', en: 'Bekily, Madagascar, found in the late 1990s' }, cause: { zh: '镁铝和锰铝榴石之间，日光下偏蓝，灯光下变紫红；最少见的石榴石', en: 'Pyrope–spessartine that looks bluish in daylight and purplish red in lamplight; the rarest garnet' } },
    ],
  },
  diamond: {
    zh: '金刚石', en: 'Diamond', formula: 'C', sys: { zh: '等轴晶系', en: 'Cubic' }, mohs: 10,
    fact: { zh: '大约三成的钻石在长波紫外灯下发光，多数是蓝光', en: 'About a third of diamonds glow under long-wave UV, mostly blue' },
    optics: { ada: 1, ior: 2.417, inner: 0.8, etch: .8, etchT: 0, frost: .02, soft: .03, var: .1, clear: .99, terr: .22, step: 6, cleave: 0, lus: 2.4, disp: 3.8 },
    clusters: {
      main: [
        () => [{ R: tilt(-.45, .4, .15), t: C0, s: 1.5, form: DIA_O }, { R: tilt(.9, -.3, .6), t: add(C0, [.84, -.6, .38]), s: .5, form: DIA_O }],
        () => [{ R: tilt(.55, .5, -.2), t: C0, s: 1.45, form: DIA_O }],
      ],
      macle: [() => { const tg = norm([.2, .8, .56]), ax = norm([N111[1] * tg[2] - N111[2] * tg[1], N111[2] * tg[0] - N111[0] * tg[2], N111[0] * tg[1] - N111[1] * tg[0]]), R = mul(rotY(.4), axis(ax, Math.acos(dot(N111, tg)))), h = macleHalves(.32); return [{ R, t: C0, s: 1.75, form: h.up }, { R: mul(R, R180), t: C0, s: 1.75, form: h.down }]; }],
    },
    colors: [
      { id: 'colorless', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'common', uv: '#86aaff', cause: { zh: '纯的碳是无色的', en: 'Pure carbon is colourless' }, uvNote: { zh: '大约三成的钻石在长波紫外灯下发光，其中九成五以上是蓝光', en: 'About a quarter to a third of diamonds glow under long-wave UV; over 95% of those glow blue' } },
      { id: 'cape', zh: '淡黄', en: 'Light yellow', hex: '#f4e8a8', depth: .6, rarity: 'common', cause: { zh: '一点点氮让钻石带黄', en: 'A little nitrogen tints it yellow' } },
      { id: 'brown', zh: '香槟棕', en: 'Champagne', hex: '#c9a07c', depth: .6, habit: 'macle', rarity: 'common', cause: { zh: '彩色钻石里最常见的颜色；可能和晶体里平行的变形纹有关，成因还在研究', en: 'The most common fancy colour; perhaps tied to parallel strain lines in the crystal, still being studied' } },
      { id: 'canary', zh: '浓黄', en: 'Intense yellow', hex: '#f2cf48', depth: .7, rarity: 'uncommon', cause: { zh: '氮越多，黄得越浓', en: 'The more nitrogen, the deeper the yellow' } },
      { id: 'grey', zh: '灰', en: 'Grey', hex: '#a7acb6', rarity: 'uncommon', cause: { zh: '带灰的钻石', en: 'A greyish diamond' } },
      { id: 'black', zh: '黑', en: 'Black', hex: '#2b2a30', depth: 3.2, rarity: 'uncommon', optics: { clear: .7 }, cause: { zh: '看上去是黑的，本体的颜色其实可能接近无色、棕或橄榄绿', en: 'It looks black, but the body colour itself may be near colourless, brown or olive green' } },
      { id: 'pink', zh: '粉', en: 'Pink', hex: '#f2a8c2', depth: .8, rarity: 'rare', cause: { zh: '可能来自晶体里粉色的变形纹和色心，成因还没完全确定', en: 'Perhaps from pink strain lines and colour centres in the crystal; the cause is not settled' } },
      { id: 'blue', zh: '蓝', en: 'Blue', hex: '#7aa6dc', depth: .85, rarity: 'rare', where: { zh: '历史上出自印度；近年南非库里南矿也出过', en: 'Historically India; lately also the Cullinan Mine, South Africa' }, cause: { zh: '硼带来蓝色', en: 'Boron gives the blue' } },
      { id: 'orange', zh: '橙', en: 'Orange', hex: '#f2a25a', depth: .75, rarity: 'mythic', cause: { zh: '红、绿、紫、橙是最稀有的几种', en: 'Red, green, purple and orange are the rarest' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#86c494', rarity: 'mythic', cause: { zh: '天然的辐射让碳原子挪了位置；德累斯顿绿钻有 41 克拉', en: 'Natural radiation knocked carbon atoms out of place; the Dresden Green weighs 41 carats' } },
      { id: 'purple', zh: '紫', en: 'Purple', hex: '#a07ac8', rarity: 'mythic', cause: { zh: '最稀有的几种之一，紫色和氢有关', en: 'Among the rarest; the purple is linked to hydrogen' } },
      { id: 'red', zh: '红', en: 'Red', hex: '#c83a50', rarity: 'mythic', cause: { zh: '最稀有：1957 到 1987 年，GIA 没出过一张颜色只写「红」的报告', en: 'The rarest: from 1957 to 1987 GIA issued no report with “red” as the only colour term' } },
    ],
  },
  tourmaline: {
    zh: '碧玺', en: 'Tourmaline', formula: 'Na(Li,Al)₃Al₆(BO₃)₃Si₆O₁₈(OH)₄', sys: { zh: '三方晶系', en: 'Trigonal' }, mohs: '7–7.5', axial: .45, axR: [-1.3, 1.75, 0],   // 碧玺沿长轴常常一段一段换颜色：单色的也让两头带一点变化
    fact: { zh: '一根晶体上常常一段一段换颜色', en: 'One crystal often changes colour section by section' },
    optics: { skin: 0, ior: 1.63, inner: 0.75, frost: .05, soft: .03, var: .22, clear: .94, terr: .14, step: 9, cleave: 0, lus: 1.25, disp: 2.2, stri: 1, striB: .6, oD: .35, conch: .5 },   // 碧玺：柱面上满是顺长轴的细纹和浅槽；顺着 c 轴看颜色深得多（二色性）
    clusters: {
      main: [
        () => [{ R: tilt(.35, .1, .42), t: add(C0, [.16, .04, 0]), s: 1.0, form: TOUR(1.55, .3) }, { R: tilt(-.6, .16, -.6), t: add(C0, [-.86, -.52, .4]), s: .62, form: TOUR(1.35, .3) }],   // 细长一些，别太敦实
        () => [{ R: tilt(-.25, .08, -.34), t: add(C0, [-.1, .04, 0]), s: .98, form: TOUR(1.6, .3) }, { R: tilt(.8, .1, .6), t: add(C0, [.8, -.42, .3]), s: .6, form: TOUR(1.4, .3) }, { R: tilt(-1.3, -.15, -.85), t: add(C0, [-.8, -.68, -.25]), s: .46, form: TOUR(1.2, .3) }],
      ],
      tall: [() => [{ R: tilt(.4, .05, .1), t: add(C0, [.05, -.05, 0]), s: .98, form: TOUR(1.5, .42) }, { R: tilt(-.9, .12, -.55), t: add(C0, [-.88, -.6, .45]), s: .5, form: TOUR(1.1, .4) }]],
      classic: [   // 11-24 以前的晶形，定过稿的帕拉伊巴还用它
        () => [{ R: tilt(.35, .1, .5), t: add(C0, [.2, .06, 0]), s: 1.22, form: TOUR(1.3, .38) }, { R: tilt(-.6, .16, -.66), t: add(C0, [-1.02, -.55, .42]), s: .7, form: TOUR(1.1, .4) }],
        () => [{ R: tilt(-.25, .08, -.4), t: add(C0, [-.12, .04, 0]), s: 1.18, form: TOUR(1.4, .38) }, { R: tilt(.8, .1, .64), t: add(C0, [.95, -.42, .3]), s: .72, form: TOUR(1.2, .4) }, { R: tilt(-1.3, -.15, -.9), t: add(C0, [-.95, -.72, -.25]), s: .56, form: TOUR(1.1, .4) }],
      ],
      trio: [() => [{ R: tilt(.35, .16, .1), t: add(C0, [.12, -.18, 0]), s: 1.06, form: TOUR2(1.48, .31) }, { R: tilt(-.25, .14, -.24), t: add(C0, [-.68, -.7, .33]), s: .7, form: TOUR2(1.4, .31) }, { R: tilt(.95, .16, .4), t: add(C0, [.7, -1.1, .37]), s: .47, form: TOUR2(1.25, .33) }]],   // 一小簇：一根高的，旁边一根矮的、脚下一根小的，都朝上、微微分开；顶微微朝着人   // 一小簇：一根高的，旁边一根矮的、脚下一根小的，都朝上、微微分开
      flat: [() => [{ R: tilt(.3, .1, .2), t: add(C0, [.12, .05, 0]), s: 1.12, form: TOURF(1.05, .52) }, { R: tilt(-.75, .18, -.72), t: add(C0, [-1.02, -.56, .42]), s: .6, form: TOURF(1.0, .44) }]],
      stub: [() => [{ R: tilt(.4, .2, .42), t: C0, s: 1.42, form: TOUR(.85, .48) }, { R: tilt(-.8, .1, -.7), t: add(C0, [-1.0, -.55, .46]), s: .72, form: TOUR(.75, .46) }]],
    },
    colors: [
      { id: 'pink', zh: '粉红', en: 'Pink', hex: '#f29ab8', rarity: 'common', cause: { zh: '粉色和红色来自锰', en: 'Pink and red come from manganese' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#4f9e6e', rarity: 'common', cause: { zh: '绿色多来自铁，有时加上钛', en: 'Green comes mostly from iron, sometimes with titanium' } },
      { id: 'mint', zh: '薄荷绿', en: 'Mint', hex: '#a3dcc0', rarity: 'common', optics: { clear: .97 }, cause: { zh: '很浅的绿，像海沫', en: 'A very pale, seafoam green' } },
      { id: 'schorl', zh: '黑', en: 'Black', hex: '#26252c', depth: 1.4, rarity: 'common', optics: { clear: .9 }, cause: { zh: '黑碧玺富含铁；碧玺里大约九成五都是它', en: 'Black schorl is rich in iron; it makes up about 95% of all tourmaline' } },
      { id: 'melon', zh: '西瓜碧玺', en: 'Watermelon', hex: '#f497b6', depth: 1.05, hex2: '#45a86e', zone: 'melon', axial: 0, habit: 'flat', rarity: 'uncommon', cause: { zh: '粉红的心，绿色的皮，横着切开像西瓜', en: 'A pink core in a green skin; cut across, it looks like a watermelon' } },
      { id: 'rubellite', zh: '红', en: 'Red', hex: '#d63d62', vivid: 0.45, rarity: 'uncommon', cause: { zh: '浓的粉红到红，也来自锰', en: 'Deep pink to red, also from manganese' } },
      { id: 'indicolite', zh: '蓝', en: 'Blue', hex: '#3f7fc4', rarity: 'uncommon', cause: { zh: '蓝色来自铁', en: 'Blue comes from iron' } },
      { id: 'teal', zh: '蓝绿', en: 'Teal', hex: '#3f9c9a', rarity: 'uncommon', cause: { zh: '绿色和蓝色的成因混在一起', en: 'The causes of green and blue mixed together' } },
      { id: 'peach', zh: '桃色', en: 'Peach', hex: '#f4b49a', rarity: 'uncommon', cause: { zh: '粉里带一点橙', en: 'Pink with a touch of orange' } },
      { id: 'purple', zh: '紫', en: 'Purple', hex: '#ac80cc', rarity: 'uncommon', cause: { zh: '紫到紫红', en: 'Purple to reddish purple' } },
      { id: 'bicolor', zh: '双色', en: 'Bicolour', hex: '#7cbc86', hex2: '#ec88aa', bands: ['#58bea0', '#78ccb0', '#a6dfc8', '#edf5de', '#fceae3', '#f092b2', '#ec82a8'], bandW: .07, pure: true, depth: 1.55, habit: 'trio', optics: { disp: .9, striB: 1, oD: .45, termL: 1 }, rarity: 'uncommon', cause: { zh: '一根晶体两头两种颜色：长的时候周围的成分变了，颜色就跟着变', en: 'Two colours along one crystal: the chemistry around it changed as it grew' } },
      { id: 'tricolor', zh: '三色', en: 'Tricolour', hex: '#5aa676', hex2: '#ec88aa', bands: ['#5aa676', '#66ae80', '#dfece4', '#eef2ee', '#f4b6c8', '#ee9cb6', '#ea86a8'], rarity: 'rare', cause: { zh: '三段颜色，中间常隔着一段几乎无色的', en: 'Three colours along one crystal, often with a nearly colourless band between' } },
      { id: 'rainbow', zh: '彩虹', en: 'Rainbow', hex: '#86c47a', hex2: '#f08cb0', depth: 1.45, sw: ['#e8d470', '#5c94d6'], bands: ['#5c94d6', '#56b4c0', '#84c47a', '#e8d470', '#f4ac80', '#f088b0', '#b896e0'], rarity: 'mythic', cause: { zh: '一根晶体上一段一段换颜色，像彩虹', en: 'Colour after colour along one crystal, like a rainbow' } },
      { id: 'canary', zh: '金丝雀黄', en: 'Canary', hex: '#f2da58', depth: .4, habit: 'stub', rarity: 'rare', cause: { zh: '明亮的黄，碧玺里少见', en: 'A bright yellow, uncommon in tourmaline' } },
      { id: 'chrome', zh: '铬绿', en: 'Chrome green', hex: '#2f9a52', vivid: 0.5, habit: 'stub', rarity: 'rare', where: { zh: '坦桑尼亚', en: 'Tanzania' }, cause: { zh: '叫铬碧玺，其实主要是钒上的色，和许多巴西、非洲的祖母绿一样', en: 'Called chrome tourmaline, but coloured mostly by vanadium, like many Brazilian and African emeralds' } },
      { id: 'paraiba', zh: '帕拉伊巴', en: 'Paraíba', hex: '#2ccad0', vivid: 1, depth: .85, glow: '#8ff3ec', glowK: 1.25, habit: 'classic', optics: { gem: 0, skin: 0, stri: .7, striB: 0, oD: 0 }, rarity: 'mythic', where: { zh: '巴西帕拉伊巴州；后来尼日利亚、莫桑比克也找到了含铜的', en: 'Paraíba, Brazil; copper-bearing stones later found in Nigeria and Mozambique' }, cause: { zh: '霓虹一样的蓝绿来自铜，铜在别的碧玺里不上色', en: 'The neon blue-green comes from copper, which colours no other tourmaline' } },
      { id: 'achroite', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'mythic', cause: { zh: '无色的碧玺很少见', en: 'Colourless tourmaline is rare' } },
    ],
  },
  corundum: {
    zh: '刚玉', en: 'Corundum', formula: 'Al₂O₃', sys: { zh: '三方晶系', en: 'Trigonal' }, mohs: 9,
    fact: { zh: '红宝石和蓝宝石都是刚玉，只是颜色不同', en: 'Ruby and sapphire are both corundum, in different colours' },
    axial: .3, axR: [-1.3, 1.3, 0],
    optics: { skin: 0.15, ada: .3, ior: 1.765, inner: 0.75, frost: .03, soft: .03, var: .15, clear: .97, terr: .1, step: 6, cleave: 0, lus: 1.6, disp: 2.3 },
    clusters: {
      main: [
        () => [{ R: tilt(.35, .3, .32), t: C0, s: 1.42, form: BARREL(1.3) }],
        () => [{ R: tilt(-.4, .22, -.25), t: add(C0, [-.12, .06, 0]), s: 1.36, form: BARREL(1.25, .62, .17) }, { R: tilt(.8, .5, .7), t: add(C0, [.98, -.66, .4]), s: .64, form: BARREL(1.1, .6, .22) }],
      ],
      tab: [
        () => [{ R: tilt(.3, .3, .2), t: add(C0, [.08, .04, 0]), s: 1.3, form: BERYL(.32, .82, .07) }, { R: tilt(-.6, .45, .5), t: add(C0, [-1.0, -.62, .5]), s: .6, form: BERYL(.32, .8, .07) }],
        () => [{ R: tilt(-.2, .22, -.26), t: C0, s: 1.35, form: BERYL(.26, .82, .06) }],
      ],
    },
    colors: [
      { id: 'blue', zh: '蓝宝石', en: 'Blue sapphire', hex: '#3b5fc4', vivid: 0.3, depth: 0.9, rarity: 'common', cause: { zh: '蓝色来自铁和钛之间的电荷转移', en: 'Blue comes from charge transfer between iron and titanium' } },
      { id: 'yellow', zh: '黄', en: 'Yellow', hex: '#f4d060', depth: .32, rarity: 'common', cause: { zh: '黄色多来自三价铁', en: 'Yellow comes mostly from ferric iron' } },
      { id: 'pink', zh: '粉', en: 'Pink', hex: '#f39ab8', depth: .8, rarity: 'uncommon', cause: { zh: '粉色来自铬，再加一点铁', en: 'Pink comes from chromium with a little iron' } },
      { id: 'ruby', zh: '红宝石', en: 'Ruby', hex: '#dc2c4c', vivid: 0.6, habit: 'tab', rarity: 'uncommon', uv: '#ff2a3a', cause: { zh: '铬带来红色，也让它在紫外灯下发红光', en: 'Chromium makes it red, and makes it glow red under UV' }, uvNote: { zh: '铬发红光；铁多的红宝石荧光弱', en: 'Chromium glows red; rubies with more iron glow less' } },
      { id: 'purple', zh: '紫', en: 'Purple', hex: '#8a4fb8', rarity: 'uncommon', cause: { zh: '铬加上铁和钛', en: 'Chromium with iron and titanium' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#4f8f6a', rarity: 'uncommon', cause: { zh: '绿色来自铁', en: 'Green comes from iron' } },
      { id: 'white', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'uncommon', cause: { zh: '最纯的刚玉是无色的', en: 'In its purest state, corundum is colourless' } },
      { id: 'orange', zh: '橙', en: 'Orange', hex: '#f2984a', depth: .55, rarity: 'rare', cause: { zh: '纯正的橙色少见', en: 'Pure orange is rare' } },
      { id: 'pigeon', zh: '鸽血红', en: 'Pigeon’s blood', hex: '#d4163a', vivid: 0.85, habit: 'tab', glow: '#ff5a6e', glowK: 0.45, rarity: 'rare', uv: '#ff2236', where: { zh: '缅甸莫谷', en: 'Mogok, Myanmar' }, cause: { zh: '铬多铁少，荧光强，像从里面亮起来', en: 'Much chromium, little iron: a strong glow, as if lit from within' }, uvNote: { zh: '红光很强，阳光下也看得出', en: 'A strong red glow, visible even in sunlight' } },
      { id: 'padpa', zh: '帕帕拉恰', en: 'Padparadscha', hex: '#f5aa96', vivid: 0.35, depth: .5, rarity: 'mythic', uv: '#ff8a4a', where: { zh: '斯里兰卡', en: 'Sri Lanka' }, cause: { zh: '粉里带橙、橙里带粉，颜色柔和', en: 'Pinkish orange to orangey pink, in soft tones' }, uvNote: { zh: '有的在紫外灯下发橙光', en: 'Some glow orange under UV' } },
      { id: 'parti', zh: '多色蓝宝石', en: 'Parti sapphire', hex: '#6a9ab0', depth: .75, sw: ['#4a6cc4', '#e8cc62'], bands: ['#4a6cc4', '#4f7cc0', '#5e9ca0', '#7cb08c', '#d4cc7a', '#e6c860', '#e8c85c'], rarity: 'rare', where: { zh: '澳大利亚；美国蒙大拿也有', en: 'Australia; also Montana, USA' }, cause: { zh: '一块石头里分出蓝、绿、黄几个色区：长的时候铁和钛进得不均匀', en: 'Separate blue, green and yellow zones in one stone: iron and titanium went in unevenly as it grew' } },
      { id: 'kashmir', zh: '克什米尔蓝', en: 'Kashmir blue', hex: '#5a7ae0', vivid: 0.45, depth: 0.75, rarity: 'mythic', optics: { frost: .14, clear: .9 }, cause: { zh: '像丝绒一样微微朦胧的蓝，来自极细的包裹体', en: 'A velvety, slightly sleepy blue from tiny inclusions' } },
    ],
  },
  quartz: {
    zh: '石英', en: 'Quartz', formula: 'SiO₂', sys: { zh: '三方晶系', en: 'Trigonal' }, mohs: 7, axial: .25, axR: [-1.05, 1.5, 0],
    fact: { zh: '玫瑰水晶大多是块体，不长晶面；长成透明晶体的晶体玫瑰水晶极少见', en: 'Rose quartz is almost always massive, with no crystal faces; crystalline rose quartz is exceptionally rare' },
    optics: { skin: 0.1, ior: 1.544, inner: 0.75, frost: .03, soft: .03, var: .12, clear: .97, terr: .2, step: 9, cleave: 0, lus: 1.1, disp: 1.0, stri: .5, striD: 1, conch: 1 },
    clusters: {
      main: [
        () => [{ R: tilt(.4, .22, .3), t: add(C0, [.1, .02, 0]), s: 1.35, form: QTZ(1.15) }, { R: tilt(-.7, .2, -.5), t: add(C0, [-.9, -.6, .4]), s: .66, form: QTZ(1.0, .4) }, { R: tilt(1.2, .3, .7), t: add(C0, [.86, -.66, -.3]), s: .5, form: QTZ(.9, .38) }],
        () => [{ R: tilt(-.3, .3, -.42), t: C0, s: 1.3, form: QTZ(.85, .44, true) }],
      ],
      block: [() => [{ R: tilt(.35, .3, .1), t: C0, s: 1.55, form: RQB }], () => [{ R: tilt(-.5, .5, .3), t: C0, s: 1.45, form: RQB }, { R: tilt(.9, .2, -.6), t: add(C0, [.92, -.6, .3]), s: .55, form: RQB }]],
      rosexl: [() => [{ R: tilt(.3, .12, .14), t: add(C0, [.04, .46, .02]), s: .9, form: QTZ(.36, .46) }, { R: tilt(-.9, .5, .62), t: add(C0, [-.4, .08, .24]), s: .74, form: QTZ(.3, .44) }, { R: tilt(1.3, .42, -.7), t: add(C0, [.42, -.04, -.14]), s: .7, form: QTZ(.3, .44) }, { R: tilt(.2, .3, 2.7), t: add(C0, [-.02, -.58, .1]), s: .8, form: QTZ(.34, .46) }, { R: tilt(-.4, .9, -.3), t: add(C0, [.3, .98, -.2]), s: .55, form: QTZ(.32, .42) }]],   // 粉色石英晶簇：一簇短而尖的小晶体，往上下两头长，像一根小柱子
      enh: [() => { const R = mul(rotX(-.1), mul(rotZ(-.055), rotY(.5236 - .28))), R2 = mul(rotX(-.04), mul(rotZ(-.24), rotY(.5236 - .62)));
        const cut = (c, n, P) => { n = norm(n); const nl = app(tr(c.R), n); return FR([nl[0], nl[1], nl[2], (n[0] * (P[0] - c.t[0]) + n[1] * (P[1] - c.t[1]) + n[2] * (P[2] - c.t[2])) / c.s]); };   // 一道斜的断口：法线和它经过的一点（都按世界方向给）
        const col = (R, x, z, s, w, ySh, yB, zx) => { const L = (ySh - yB) / (1.95 * s); return { R, t: [x, (.95 * ySh + yB) / 1.95, z], s, form: QTZ(L, w, false, zx) }; };   // 一根柱子：肩膀（柱面到锥面）在 ySh，断口底在 yB
        const A = col(R, -.02, -.05, 1.3, .405, 1.16, -1.5, .09), B = col(R, -.6, .3, .6, .41, .72, -1.4, .07), Cc = col(R2, .64, -.12, .5, .42, -.66, -1.5, .06);
        A.form.push(cut(A, [.72, -.69, .05], [.5, -1.38, .2])); B.form.push(cut(B, [-.93, -.3, .1], [-.9, -.64, .3])); Cc.form.push(cut(Cc, [.8, -.6, 0], [.98, -1.2, -.12]));
        return [A, B, Cc].map(c => ({ R: c.R, t: add(C0, c.t), s: c.s, form: c.form })); }],   // 水胆水晶：照 ISARO 里代表玩家的那一颗的样子（Helen 12-05：「整体造型尽量接近游戏里面玩家所代表的那颗水胆水晶」）。一根立着的主晶，晶尖完整，一个大的菱面朝前；左前靠着一根矮一截、平行长的小晶体；右后贴着一颗更小的、往外歪一点的（游戏里这里是一截宽的矮柱；三根一样直的并排像火箭，所以换成歪的小晶体）；底下是从母岩上断下来的断口，三根各带一道斜的。整簇往后仰一点、往右歪 3°。水腔竖着，在主晶肩膀下面。她后来说「也不用完全按着 isaro 现在游戏里的，也可以让 isaro 里的之后对齐我们的」，所以以这一颗为准
      small: [() => [{ R: tilt(.3, .25, .2), t: add(C0, [0, .05, 0]), s: 1.0, form: QTZ(1.0, .4) }, { R: tilt(-.8, .3, -.6), t: add(C0, [-.72, -.48, .3]), s: .7, form: QTZ(.95, .4) }, { R: tilt(1.0, .2, .6), t: add(C0, [.7, -.55, -.25]), s: .62, form: QTZ(.9, .38) }, { R: tilt(-.2, .5, .9), t: add(C0, [.15, -.8, .5]), s: .48, form: QTZ(.8, .36) }]],
    },
    colors: [
      { id: 'rock', zh: '白水晶', en: 'Rock crystal', hex: '#f5f7fb', rarity: 'common', cause: { zh: '纯的二氧化硅是无色的；石英是地壳里最常见的矿物之一', en: 'Pure silica is colourless; quartz is one of the most abundant minerals in the crust' } },
      { id: 'enhydro', zh: '水胆水晶', en: 'Enhydro quartz', hex: '#f5f6f7', glow: '#f7f8fb', glowK: .4, habit: 'enh', rarity: 'rare', acc: { deepL: [.31, .41, .55], midL: [.62, .67, .76], deepC: [.42, .55, .68], back: [.975, .975, .99], rimB: [1.03, 1.03, 1.04], loT: [.98, .99, 1.01], hiT: [1.012, 1.004, .99], hid: [[1, .955, .95], [.93, .985, .965], [.94, .955, 1], [1, .975, .93]], hidA: .12, env: [[.74, .79, .88], [.92, .94, .98], [1, .975, .965], [.94, .98, .97]] }, optics: { enh: 1, prjD: 1, prjH: 1, prjV: 1, prjS: 1, prjT: 1, gemV: 1, gemL: 1, stars: 4, gemX: .35, gemA: 1, gemPh: 1.1, gemB: 1, gemZ: .32, prj: [.85, .86, .9], root: [.62, 1.5, .7], feat: .5, gemG: .9, enhR: .18, enhH: .28, enhC: [-.07, .3, .12], enhB: .145, enhBc: .09, skin: 0, clear: .99, frost: .01, disp: .45, inner: .9, gem: 1, gemC: 1, gemW: 1.05, gemLo: .42, gemD: .06, gemF: .54, gemE: .1, gemP: 2, gemS: .7, gemH: .08, gemHO: .2, terr: .08, termL: .7, lus: 1.5, stri: .5, striB: .14, gemT: .3 }, cause: { zh: '长的时候封进了一腔流体；降温时流体比晶体缩得快，析出一颗气泡，转动时它跟着走', en: 'It sealed a pocket of fluid as it grew; cooling, the fluid shrank faster than the crystal and a bubble formed, which moves as the stone is turned' } },   // 无色的料（Helen 12-05：「偏向是无色的样子」；看了第八稿：「颜色有些沉重，不够清透」）。亮面是干净的、带一点暖的珠白；暗处往一种浅的、干净的冰色里深（acc.deepC），不用灰，不带紫。gemC 那一支管里面一块块背面的深浅：gemW 正对着的那块、gemLo 斜的那几块最深到哪、gemD 往底深多少、gemF 背光的面深多少、gemG 背光面远离光的那一头透亮多少、gemE 面的边上聚多少；gemS 两道玻璃反光；gemH 一点全息的淡彩。纹路分三层：面上的生长纹（gemT 往深色里走多少、gemZ 一段密一段空）、背面的纹隔着石头看过来（gemB）、里面的幻影（gemPh）。立体靠两样补回来（第九稿她说「立体感确实弱了一点」）：gemA 晶体之间互相挡光、gemX 背光面靠棱的一圈深一点。gemV 棱的厚度（里侧一条带、最边上一线白、受光的棱收成珠白；和海蓝宝、碧玺的棱一个画法）。prjD 纸上投影里的细处（每对面落下的一小片光、面交界处的一线细亮、几颗晶体叠着的地方、晶尖那一段往远处淡出去；Helen 12-05：「投影也可以更做细致点」）。root 根部的奶白（从哪到哪、多浓）。水腔和水珠见 shader 里「水胆」一段

      { id: 'smoky', zh: '烟晶', en: 'Smoky quartz', hex: '#8a7a6c', depth: .9, rarity: 'common', cause: { zh: '茶色到近黑，来自铝和天然的辐射形成的色心', en: 'Tea-brown to nearly black, from colour centres made by aluminium and natural radiation' } },
      { id: 'amethyst', zh: '紫水晶', en: 'Amethyst', hex: '#9a6cc8', rarity: 'common', cause: { zh: '紫色来自晶格里的铁，再经过天然的辐射', en: 'The violet comes from iron in the lattice, set by natural radiation' } },
      { id: 'rose', zh: '玫瑰水晶', en: 'Rose quartz', hex: '#f7c2ce', vivid: 0.7, depth: 0.55, habit: 'block', rarity: 'uncommon', phantom: 0, glow: '#ffe2ec', glowK: 0.6, optics: { frost: .75, clear: .42, inner: .35, terr: 0, var: .06, lus: .8 }, cause: { zh: '没有晶面的致密块体，柔柔的粉、雾雾的；颜色来自极细的、和蓝线石相近的纤维。有招桃花的美好寓意', en: 'A massive piece with no crystal faces, soft pink and misty; the colour comes from tiny fibres related to dumortierite. Long given the sweet meaning of drawing love' } },
      { id: 'finerose', zh: '冰透玫瑰', en: 'Fine rose quartz', hex: '#f6b0c6', vivid: 0.7, depth: 0.6, habit: 'block', rarity: 'rare', phantom: 0, glow: '#ffd8e6', glowK: 0.5, optics: { frost: .45, clear: .65, inner: .4, terr: 0, var: .06, lus: .9 }, where: { zh: '巴西米纳斯吉拉斯，加利莱亚附近；马达加斯加', en: 'Near Galiléia, Minas Gerais, Brazil; Madagascar' }, cause: { zh: '颜色更浓、更通透的玫瑰水晶，最好的常被留作标本，拍卖价很高', en: 'Deeper, clearer rose quartz; the finest is often kept as specimens and sells high at auction' } },
      { id: 'starrose', zh: '星光玫瑰水晶', en: 'Star rose quartz', hex: '#f6bccb', vivid: 0.6, depth: 0.65, habit: 'block', rarity: 'mythic', phantom: 0, ast: 1, glow: '#ffd8e2', glowK: 0.5, optics: { frost: .65, clear: .5, inner: .35, terr: 0, var: .06, lus: .8 }, where: { zh: '巴西、马达加斯加', en: 'Brazil, Madagascar' }, cause: { zh: '里面的纤维顺着三个方向排开，光一照，浮出一颗六道光的星；转动时星跟着走', en: 'Its fibres lie in three directions, so light raises a six-rayed star that follows as you turn it' } },
      { id: 'xlrose', zh: '晶体玫瑰水晶', en: 'Crystalline rose quartz', hex: '#f9c8c6', hex2: '#f4b0b0', zone: 'core', vivid: 0.8, depth: .1, habit: 'rosexl', glow: '#ffe6e8', glowK: 1.3, hidC: ['#f8c6c2', '#f8c0cc', '#efc6e0', '#fcdcd4'], hidA: .24, optics: { skin: 0, clear: .99, frost: .01, inner: .9, lus: 1.35, disp: 1.5, gem: .5 }, rarity: 'mythic', where: { zh: '巴西米纳斯吉拉斯，伊利亚矿', en: 'Lavra da Ilha, Minas Gerais, Brazil' }, cause: { zh: '长成透明晶簇的玫瑰水晶，比块状的稀有得多；1970 年巴西发现伊利亚矿以前，一两毫米以上的晶体几乎没人见过', en: 'Rose quartz grown as clear crystal clusters, far rarer than the massive kind; before Lavra da Ilha in Brazil was found in 1970, crystals over a millimetre or two were almost unknown' } },
      { id: 'pinkq', zh: '粉水晶', en: 'Pink quartz', hex: '#f8d0d4', hex2: '#f2bcc4', zone: 'core', vivid: 0.8, depth: .12, habit: 'small', glow: '#ffe8ec', glowK: 1.1, hidC: ['#f8ccd0', '#f6c8d4', '#f0d0e2', '#fce0dc'], hidA: .2, optics: { skin: 0, clear: .99, frost: .01, inner: .85, lus: 1.25, disp: 1.5, gem: .4 }, rarity: 'rare', where: { zh: '巴西；马达加斯加也出过', en: 'Brazil; also Madagascar' }, cause: { zh: '能长成透明晶体的粉色石英，很少见；颜色来自铝和磷取代硅后经辐射形成的色心，见光会慢慢褪色', en: 'Pink quartz that grows as clear crystals, and is rare; its colour centre comes from aluminium and phosphorus plus radiation, and it fades in light' } },
      { id: 'citrine', zh: '黄水晶', en: 'Citrine', hex: '#f0cc6a', depth: .6, rarity: 'rare', cause: { zh: '天然的黄水晶很少，多是淡黄；市面上的大多是紫水晶或烟晶加热出来的', en: 'Natural citrine is rare and usually pale; most on the market is heated amethyst or smoky quartz' } },
      { id: 'ametrine', zh: '紫黄晶', en: 'Ametrine', hex: '#b88ab0', sw: ['#a678d0', '#f0c458'], bands: ['#a070cc', '#a678d0', '#b086cc', '#f2d47a', '#f0c458'], rarity: 'rare', where: { zh: '玻利维亚阿纳伊矿，几乎是唯一的商业产地', en: 'Anahí Mine, Bolivia, almost the only commercial source' }, cause: { zh: '一颗晶体里一半紫一半黄：长的时候温度高的部分成了黄水晶，温度低的部分留成紫水晶', en: 'Half violet, half gold in one crystal: the parts that grew hotter turned citrine, the cooler parts stayed amethyst' } },
      { id: 'prasiolite', zh: '绿水晶', en: 'Prasiolite', hex: '#b8d8a0', depth: .6, rarity: 'mythic', cause: { zh: '紫水晶加热到一定温度会变绿；天然的绿水晶非常少', en: 'Amethyst heated to the right temperature turns green; natural prasiolite is very rare' } },
    ],
  },
  beryl: {
    zh: '绿柱石', en: 'Beryl', formula: 'Be₃Al₂Si₆O₁₈', sys: { zh: '六方晶系', en: 'Hexagonal' }, mohs: '7.5–8',
    fact: { zh: '祖母绿、海蓝宝、摩根石都是绿柱石', en: 'Emerald, aquamarine and morganite are all beryl' },
    axial: .35, axR: [-1.35, 1.35, 0],
    optics: { skin: 0.35, ior: 1.575, inner: 0.75, stri: .35, conch: .55, frost: .04, soft: .03, var: .1, clear: .96, terr: .12, step: 8, cleave: 0, lus: 1.1, disp: 1.8 },
    clusters: {
      main: [
        () => [{ R: tilt(.45, .2, .26), t: add(C0, [.1, 0, 0]), s: 1.38, form: BERYL(1.35) }, { R: tilt(-.5, .25, -.48), t: add(C0, [-.92, -.6, .42]), s: .74, form: BERYL(1.15, .48) }],
        () => [{ R: tilt(-.35, .16, -.18), t: C0, s: 1.42, form: BERYL(1.3, .52, .14) }],
      ],
      stub: [
        () => [{ R: tilt(.4, .55, .2), t: C0, s: 1.55, form: BERYL(.48, .72, .1) }, { R: tilt(-.7, .4, -.4), t: add(C0, [1.08, -.66, .4]), s: .68, form: BERYL(.5, .7, .1) }],
      ],
    },
    colors: [
      { id: 'aqua', zh: '海蓝宝', en: 'Aquamarine', hex: '#94d6ee', glowK: 0.22, glow: '#dcf6ff', vivid: 0.7, depth: 0.5, rarity: 'common', optics: { clear: .98 }, cause: { zh: '蓝色来自铁', en: 'Blue comes from iron' } },
      { id: 'green', zh: '浅绿', en: 'Green beryl', hex: '#a8d8a0', rarity: 'common', cause: { zh: '浅浅的绿，比祖母绿淡', en: 'A light green, paler than emerald' } },
      { id: 'goshen', zh: '无色', en: 'Goshenite', hex: '#f5f7fb', rarity: 'common', cause: { zh: '纯的绿柱石是无色的；最早在美国马萨诸塞州的戈申发现', en: 'Pure beryl is colourless; first found at Goshen, Massachusetts' } },
      { id: 'helio', zh: '金绿柱石', en: 'Heliodor', hex: '#ecdc6a', depth: .45, optics: { skin: .6 }, rarity: 'uncommon', cause: { zh: '黄色来自三价铁；名字在希腊语里是「太阳的礼物」', en: 'Yellow from ferric iron; the name is Greek for “gift from the sun”' } },
      { id: 'golden', zh: '金黄', en: 'Golden beryl', hex: '#f2bf52', depth: .42, rarity: 'uncommon', cause: { zh: '黄到橙黄，也来自铁', en: 'Yellow to orangey yellow, also from iron' } },
      { id: 'morgan', zh: '摩根石', en: 'Morganite', hex: '#f4b8b0', habit: 'stub', rarity: 'uncommon', cause: { zh: '粉到桃色来自锰；以收藏家 J. P. 摩根命名', en: 'Pink to peach from manganese; named after the collector J. P. Morgan' } },
      { id: 'aquamorgan', zh: '粉身蓝顶', en: 'Pink with a blue cap', hex: '#f2bcb4', sw: ['#f4b8b0', '#86c0e2'], bands: ['#f4b4ac', '#f4b8b0', '#f4bab2', '#f2c0b8', '#f0c8c4', '#a8d0e6', '#86c0e2'], rarity: 'rare', where: { zh: '巴西米纳斯吉拉斯，上世纪六十年代', en: 'Minas Gerais, Brazil, in the 1960s' }, cause: { zh: '一根晶体身子是粉的摩根石，顶上戴一顶蓝的海蓝宝帽子；这样的双色绿柱石很少见', en: 'A pink morganite body under a blue aquamarine cap; bicoloured beryl like this is rare' } },
      { id: 'emerald', zh: '祖母绿', en: 'Emerald', hex: '#18a463', vivid: 0.65, depth: 0.85, rarity: 'uncommon', uv: '#a8404c', optics: { frost: .09, clear: .93 }, cause: { zh: '铬和钒带来绿色', en: 'Chromium and vanadium make it green' }, uvNote: { zh: '天然祖母绿在长波紫外灯下常有弱到中等的红光', en: 'Natural emeralds often show a weak to moderate red glow under long-wave UV' } },
      { id: 'deepaqua', zh: '深海蓝', en: 'Deep aquamarine', hex: '#4aa4dc', vivid: 0.6, depth: 0.85, rarity: 'rare', cause: { zh: '同样来自铁，颜色更浓，更少见', en: 'Also from iron, deeper and rarer' } },
      { id: 'etched', zh: '溶蚀海蓝宝', en: 'Etched aquamarine', hex: '#22c3ba', glow: '#8ef5ea', glowK: 0.4, vivid: 0.9, depth: .72, etch: .85, etchT: 2, rarity: 'rare', optics: { skin: 0, clear: .97, stri: .8 }, where: { zh: '巴基斯坦开伯尔-普赫图赫瓦、中国新疆都有记录；乌克兰沃伦的绿柱石也以大蚀坑出名', en: 'Recorded from Khyber Pakhtunkhwa, Pakistan, and Xinjiang, China; beryl from Volyn, Ukraine is known for its large etch pits' }, cause: { zh: '晶体长好以后又被后来的流体溶蚀：底面上是六边形的蚀坑，柱面上是顺着长轴压扁的六边形', en: 'Dissolved by later fluids after it grew: hexagonal pits on the basal face, hexagons squeezed along the length on the prism faces' } },
      { id: 'maxixe', zh: '深蓝', en: 'Maxixe blue', hex: '#2f4fb0', rarity: 'rare', cause: { zh: '很深的蓝；见光或受热会慢慢褪色', en: 'A very deep blue that slowly fades in light or heat' } },
      { id: 'red', zh: '红色绿柱石', en: 'Red beryl', hex: '#c8304f', habit: 'stub', rarity: 'mythic', where: { zh: '美国犹他州 · 瓦瓦山', en: 'Wah Wah Mountains, Utah' }, cause: { zh: '锰带来树莓一样的红；几乎只在瓦瓦山找到，晶体很小', en: 'Manganese gives a raspberry red; found almost only in the Wah Wah Mountains, in small crystals' } },
    ],
  },
  apatite: {
    zh: '磷灰石', en: 'Apatite', formula: 'Ca₅(PO₄)₃(F,Cl,OH)', sys: { zh: '六方晶系', en: 'Hexagonal' }, mohs: 5,
    fact: { zh: '霓虹蓝绿的磷灰石常被拿来和帕拉伊巴碧玺比', en: 'Neon blue-green apatite is often compared with Paraíba tourmaline' },
    axial: .35, axR: [-1.15, 1.4, 0],
    optics: { skin: 0.2, res: .2, ior: 1.635, inner: 0.75, conch: .6, frost: .06, soft: .03, var: .18, clear: .94, terr: .12, step: 7, cleave: 0, lus: 1.2, disp: 1.7 },
    clusters: {
      main: [
        () => [{ R: tilt(.4, .2, .3), t: add(C0, [.08, .02, 0]), s: 1.35, form: APAT(1.15, .48) }, { R: tilt(-.6, .25, -.55), t: add(C0, [-.95, -.58, .42]), s: .7, form: APAT(1.0, .46) }],
        () => [{ R: tilt(-.35, .14, -.3), t: C0, s: 1.4, form: APAT(1.1, .5) }],
      ],
      stub: [() => [{ R: tilt(.5, .35, .35), t: C0, s: 1.45, form: APAT(.7, .55) }, { R: tilt(-.8, .3, -.6), t: add(C0, [-1.0, -.55, .45]), s: .72, form: APAT(.6, .52) }, { R: tilt(1.2, .2, .7), t: add(C0, [.95, -.62, -.2]), s: .55, form: APAT(.6, .52) }]],
    },
    colors: [
      { id: 'yellow', zh: '黄', en: 'Yellow', hex: '#f0d660', depth: .45, habit: 'stub', rarity: 'common', uv: '#e48ad0', where: { zh: '墨西哥', en: 'Mexico' }, cause: { zh: '明亮的黄', en: 'A bright yellow' }, uvNote: { zh: '紫外灯下发紫粉色的光，长波下更亮', en: 'Glows purplish pink under UV, brighter in long-wave' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#7cbf72', rarity: 'common', uv: '#d4ee6a', cause: { zh: '磷灰石最常见的颜色之一', en: 'One of apatite’s most common colours' }, uvNote: { zh: '紫外灯下发绿黄色的光', en: 'Glows greenish yellow under UV' } },
      { id: 'mint', zh: '海沫绿', en: 'Seafoam', hex: '#a6dcc6', rarity: 'common', optics: { clear: .97 }, cause: { zh: '浅浅的海沫绿', en: 'A pale seafoam green' } },
      { id: 'blue', zh: '蓝', en: 'Blue', hex: '#4f8fd0', vivid: 0.4, glow: '#9cc8ff', glowK: .3, rarity: 'uncommon', uv: '#86b4ff', cause: { zh: '各种深浅的蓝都有', en: 'Found in almost every shade of blue' }, uvNote: { zh: '紫外灯下发蓝到浅蓝的光', en: 'Glows blue to light blue under UV' } },
      { id: 'colorless', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'uncommon', cause: { zh: '纯的磷灰石是无色的', en: 'Pure apatite is colourless' } },
      { id: 'violet', zh: '紫', en: 'Violet', hex: '#9a74c8', rarity: 'rare', uv: '#d4ee6a', cause: { zh: '紫色的磷灰石少见', en: 'Violet apatite is uncommon' }, uvNote: { zh: '长波紫外灯下常发绿黄色的光', en: 'Often glows greenish yellow under long-wave UV' } },
      { id: 'pink', zh: '粉', en: 'Pink', hex: '#f2a8c0', rarity: 'rare', cause: { zh: '粉色的磷灰石少见', en: 'Pink apatite is uncommon' } },
      { id: 'neon', zh: '霓虹蓝绿', en: 'Neon blue-green', hex: '#20d6cf', vivid: 1, glow: '#70fbef', glowK: 1, rarity: 'mythic', where: { zh: '马达加斯加', en: 'Madagascar' }, cause: { zh: '电光一样的蓝绿，常被拿来和帕拉伊巴碧玺比', en: 'An electric blue-green, often compared with Paraíba tourmaline' } },
    ],
  },
  topaz: {
    zh: '黄玉', en: 'Topaz', formula: 'Al₂SiO₄(F,OH)₂', sys: { zh: '斜方晶系', en: 'Orthorhombic' }, mohs: 8,
    fact: { zh: '市面上的蓝黄玉几乎都是无色的经过辐照再加热', en: 'Almost all blue topaz sold is colourless topaz, irradiated and heated' },
    axial: .35, axR: [-1.1, 1.46, 0],
    optics: { skin: 0.3, ior: 1.62, inner: 0.75, stri: .5, frost: .03, soft: .03, var: .1, clear: .97, terr: .15, step: 7, cleave: 0, lus: 1.2, disp: 1.8 },
    clusters: {
      main: [
        () => [{ R: tilt(.5, .2, .3), t: add(C0, [.06, .02, 0]), s: 1.3, form: TOPAZ(1.1) }, { R: tilt(-.7, .25, -.55), t: add(C0, [-.98, -.6, .42]), s: .62, form: TOPAZ(.9) }],
        () => [{ R: tilt(-.3, .16, -.26), t: C0, s: 1.35, form: TOPAZ(1.0) }],
      ],
    },
    colors: [
      { id: 'colorless', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'common', cause: { zh: '天然的黄玉大多数是无色的', en: 'Most natural topaz is colourless' } },
      { id: 'champagne', zh: '淡黄', en: 'Pale yellow', hex: '#f2e2a8', depth: 0.42, rarity: 'common', cause: { zh: '最常见的天然颜色之一', en: 'One of the most common natural colours' } },
      { id: 'sherry', zh: '雪莉酒色', en: 'Sherry', hex: '#d8a070', depth: 0.42, rarity: 'common', cause: { zh: '黄里带棕，像雪莉酒', en: 'Yellow with a touch of brown, like sherry' } },
      { id: 'golden', zh: '金橙', en: 'Golden', hex: '#f2b450', depth: 0.36, rarity: 'uncommon', cause: { zh: '黄到橙，常叫「珍贵黄玉」', en: 'Yellow to orange, often called “precious” topaz' } },
      { id: 'green', zh: '淡绿', en: 'Pale green', hex: '#c4e2b8', depth: 0.5, rarity: 'uncommon', cause: { zh: '很淡的绿', en: 'A very pale green' } },
      { id: 'blue', zh: '天然淡蓝', en: 'Natural pale blue', hex: '#cde6f6', depth: 0.36, rarity: 'rare', cause: { zh: '天然的蓝很少，通常很淡；市面上的蓝黄玉几乎都是无色的经过辐照再加热', en: 'Natural blue is rare and usually pale; almost all blue topaz in shops is irradiated and heated colourless topaz' } },
      { id: 'imperial', zh: '帝王黄玉', en: 'Imperial', hex: '#f5a462', vivid: 0.35, depth: 0.45, rarity: 'rare', where: { zh: '巴西 · 欧鲁普雷图', en: 'Ouro Preto, Brazil' }, cause: { zh: '橙到粉橙；据说 1881 年巴西皇帝佩德罗二世到访时收到一块，从此叫「帝王」', en: 'Orange to pinkish orange; said to be named “imperial” after Emperor Pedro II was given one in 1881' } },
      { id: 'imp2', zh: '橙到粉', en: 'Orange to pink', hex: '#f4ae86', sw: ['#f6c08a', '#ee9aa0'], bands: ['#f6c08a', '#f6bc88', '#f4b484', '#f4ae86', '#f2a88a', '#f0a092', '#ee9aa0'], depth: .55, rarity: 'rare', where: { zh: '巴西 · 欧鲁普雷图', en: 'Ouro Preto, Brazil' }, cause: { zh: '一根晶体底下是浅橙，到尖上变成粉橙', en: 'Light orange at the base, turning pinkish orange at the tip' } },
      { id: 'pink', zh: '粉', en: 'Pink', hex: '#f4b2c4', depth: 0.42, rarity: 'mythic', cause: { zh: '天然粉色极少；粉和红来自铬', en: 'Natural pink is extremely rare; pink and red come from chromium' } },
      { id: 'red', zh: '红', en: 'Red', hex: '#d8506a', depth: 0.62, rarity: 'mythic', where: { zh: '巴西 · 有些晶体的尖上', en: 'Brazil · the tips of some crystals' }, cause: { zh: '红色的黄玉极其少见', en: 'Red topaz is exceedingly rare' } },
    ],
  },
  chrysoberyl: {
    zh: '金绿宝石', en: 'Chrysoberyl', formula: 'BeAl₂O₄', sys: { zh: '斜方晶系', en: 'Orthorhombic' }, mohs: 8.5,
    fact: { zh: '亚历山大变石日光下是绿，白炽灯下变红', en: 'Alexandrite is green in daylight and red under incandescent light' },
    optics: { skin: 0.2, ior: 1.75, inner: 0.75, frost: .04, soft: .03, var: .15, clear: .95, terr: .2, step: 6, cleave: 0, lus: 1.5, disp: 1.9 },
    clusters: {
      main: [
        () => { const R = tilt(.3, .55, .18); return [0, 1, 2].map(k => ({ R: mul(R, rotY(k * Math.PI / 3)), t: C0, s: 1.35, form: CHRY() })); },   // 三连晶：三块板转着 60° 长在一起，看起来像六边形，边上有凹口
        () => { const R = tilt(-.4, .45, -.2); return [{ R, t: C0, s: 1.3, form: CHRY(.62, .24, .62) }, { R: mul(R, rotY(Math.PI / 3)), t: C0, s: 1.3, form: CHRY(.62, .24, .62) }]; },   // V 形双晶：只有两块
      ],
      single: [() => [{ R: tilt(.4, .42, .3), t: C0, s: 1.4, form: CHRY(.6, .36, .7) }, { R: tilt(-.7, .4, -.4), t: add(C0, [-.95, -.6, .45]), s: .6, form: CHRY(.6, .34, .7) }]],
    },
    colors: [
      { id: 'yellowgreen', zh: '黄绿', en: 'Yellow-green', hex: '#d0dc66', vivid: 0.7, depth: 0.32, rarity: 'common', cause: { zh: '普通的金绿宝石是黄绿色，颜色来自铁', en: 'Ordinary chrysoberyl is yellowish green, coloured by iron' } },
      { id: 'honey', zh: '蜜黄', en: 'Honey', hex: '#eec25a', vivid: 0.6, depth: 0.3, rarity: 'common', cause: { zh: '蜜一样的黄', en: 'A honey yellow' } },
      { id: 'brown', zh: '金棕', en: 'Golden brown', hex: '#c89a58', depth: 0.45, rarity: 'common', cause: { zh: '黄到金棕', en: 'Yellow to golden brown' } },
      { id: 'lemon', zh: '柠檬黄', en: 'Lemon', hex: '#eee070', vivid: 0.6, depth: 0.3, habit: 'single', rarity: 'uncommon', cause: { zh: '清亮的柠檬黄', en: 'A clear lemon yellow' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#8fbf6a', vivid: 0.6, depth: 0.5, rarity: 'uncommon', cause: { zh: '偏绿的金绿宝石', en: 'A greener chrysoberyl' } },
      { id: 'catseye', zh: '猫眼', en: 'Cat’s-eye', hex: '#dcc070', depth: 0.4, habit: 'single', rarity: 'rare', optics: { frost: .3, clear: .82 }, where: { zh: '斯里兰卡', en: 'Sri Lanka' }, cause: { zh: '平行的细针状包裹体，让磨成弧面的石头上浮起一道光；「蜜和奶」的颜色最好', en: 'Parallel needle-like inclusions raise a line of light on a cabochon; “milk and honey” is the finest colour' } },
      { id: 'alexandrite', zh: '亚历山大变石', en: 'Alexandrite', hex: '#3f9a7c', pl: .78, plAx: ['#2e9a78', '#e2a03c', '#b8406e'], inc: { hex: '#a83c66', plAx: ['#9a3a78', '#d8883c', '#b83a54'], note: { zh: '白炽灯下变成红到紫红：它在绿和红两处都透光，日光偏蓝绿就看起来绿，灯光偏红就看起来红', en: 'Under incandescent light it turns red to purplish red: it lets through both green and red, so bluish daylight makes it look green and reddish lamplight makes it look red' } }, rarity: 'mythic', uv: '#ff3a48', cause: { zh: '铬让它日光下是绿，白炽灯下变成红到紫红；转动时还能分别看到绿、橙黄、紫红三种颜色', en: 'Chromium makes it green in daylight and red to purplish red under incandescent light; turning it also shows green, orange-yellow and purplish red' }, uvNote: { zh: '铬在长波紫外灯下发红光', en: 'Chromium glows red under long-wave UV' } },
    ],
  },
  zoisite: {
    zh: '坦桑石', en: 'Tanzanite', formula: 'Ca₂Al₃(SiO₄)(Si₂O₇)O(OH)', sys: { zh: '斜方晶系', en: 'Orthorhombic' }, mohs: '6–7',
    fact: { zh: '转着看，同一颗会在蓝和紫之间换', en: 'Turn it and the same crystal shifts between blue and violet' },
    optics: { skin: 0.15, ior: 1.69, inner: 0.75, frost: .03, soft: .03, var: .1, clear: .97, terr: .22, step: 12, cleave: 0, lus: 1.2, disp: 1.4, stri: .9, conch: .45 },
    clusters: {
      main: [
        () => [{ R: tilt(.45, .2, .3), t: add(C0, [.06, .02, 0]), s: 1.32, form: ZOI(1.1, .44, 1) }, { R: tilt(-.7, .25, -.55), t: add(C0, [-.92, -.6, .4]), s: .62, form: ZOI(.9, .4) }],
        () => [{ R: tilt(-.3, .18, -.3), t: C0, s: 1.36, form: ZOI(1.05, .46, 2) }],
      ],
      block: [() => [{ R: tilt(.35, .3, .1), t: C0, s: 1.5, form: RQB }]],
    },
    colors: [
      { id: 'tanzanite', zh: '蓝紫', en: 'Blue-violet', hex: '#6a64c8', pl: 1, plAx: ['#4a70e2', '#9a4cc8', '#b05aa8'], rarity: 'common', where: { zh: '坦桑尼亚 · 梅勒拉尼，1967 年发现；只有这一个产地', en: 'Merelani, Tanzania, found in 1967; its only source' }, cause: { zh: '颜色来自钒；几乎都经过加热，去掉了棕色，留下蓝和紫两种', en: 'Coloured by vanadium; nearly all is heated to remove the brown, leaving blue and violet' } },
      { id: 'raw', zh: '原色', en: 'Unheated', hex: '#b08a7c', pl: 1, plAx: ['#6a86da', '#c24e78', '#c8bc58'], rarity: 'common', where: { zh: '坦桑尼亚 · 梅勒拉尼', en: 'Merelani, Tanzania' }, cause: { zh: '刚挖出来的多是带棕的；顺着三个方向看分别是蓝、紫红、黄绿', en: 'Fresh from the mine it is mostly brownish; along its three directions it shows blue, purple-red and yellow-green' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#8ab878', rarity: 'uncommon', cause: { zh: '绿色的黝帘石', en: 'Green zoisite' } },
      { id: 'thulite', zh: '锰黝帘石', en: 'Thulite', hex: '#e8a0b0', habit: 'block', rarity: 'uncommon', phantom: 0, optics: { frost: .72, clear: .32, inner: .3, terr: 0 }, where: { zh: '挪威 · 泰勒马克', en: 'Telemark, Norway' }, cause: { zh: '粉到红、不透明的成块的黝帘石，颜色来自锰', en: 'Pink to red, opaque, massive zoisite coloured by manganese' } },
      { id: 'yellow', zh: '黄', en: 'Yellow', hex: '#e8d070', depth: .7, rarity: 'rare', where: { zh: '坦桑尼亚 · 梅勒拉尼', en: 'Merelani, Tanzania' }, cause: { zh: '黄色的黝帘石，有时被叫成「黄色坦桑石」，其实只有蓝和紫才算坦桑石', en: 'Yellow zoisite, sometimes sold as “yellow tanzanite”, though only blue and violet count as tanzanite' } },
      { id: 'blue', zh: '纯蓝', en: 'Pure blue', hex: '#4a62cc', pl: .9, plAx: ['#3e64da', '#7056cc', '#5060d0'], rarity: 'rare', cause: { zh: '越接近纯蓝越珍贵', en: 'The closer to pure blue, the more prized' } },
      { id: 'orange', zh: '橙', en: 'Orange', hex: '#eea060', depth: .7, rarity: 'mythic', cause: { zh: '黝帘石里最少见的颜色之一', en: 'One of the rarest colours of zoisite' } },
    ],
  },
  peridot: {
    zh: '橄榄石', en: 'Peridot', formula: '(Mg,Fe)₂SiO₄', sys: { zh: '斜方晶系', en: 'Orthorhombic' }, mohs: '6.5–7',
    fact: { zh: '绿色来自它自己成分里的铁；有的橄榄石来自陨石', en: 'Its green comes from the iron in its own formula; some peridot fell from space' },
    optics: { skin: 0.35, ior: 1.67, inner: 0.75, frost: .04, soft: .03, var: .1, clear: .96, terr: .15, step: 8, cleave: 0, lus: 1.2, disp: 1.6 },
    clusters: {
      main: [
        () => [{ R: tilt(.5, .35, .3), t: C0, s: 1.4, form: PERI() }, { R: tilt(-.8, .3, -.4), t: add(C0, [-.92, -.6, .4]), s: .6, form: PERI(.7) }],
        () => [{ R: tilt(-.4, .4, .2), t: C0, s: 1.45, form: PERI(.9, .52, .36) }],
      ],
    },
    colors: [
      { id: 'lime', zh: '黄绿', en: 'Lime', hex: '#b6d24a', depth: .7, rarity: 'common', where: { zh: '美国亚利桑那 · 圣卡洛斯', en: 'San Carlos, Arizona, USA' }, cause: { zh: '量最大的产地出的多是偏黄的绿、颗粒小', en: 'The biggest source gives mostly yellowish green in small sizes' } },
      { id: 'olive', zh: '橄榄绿', en: 'Olive', hex: '#94ac42', depth: .8, rarity: 'common', cause: { zh: '名字就来自橄榄一样的绿；铁越多，绿得越深', en: 'Named for its olive green; more iron, deeper green' } },
      { id: 'brownish', zh: '褐绿', en: 'Brownish green', hex: '#a4a058', depth: .8, rarity: 'uncommon', cause: { zh: '带一点褐色的绿', en: 'Green with a touch of brown' } },
      { id: 'yellow', zh: '金黄绿', en: 'Golden green', hex: '#ccc84a', depth: .65, rarity: 'uncommon', cause: { zh: '三价铁让它偏黄', en: 'Ferric iron pushes it toward yellow' } },
      { id: 'burma', zh: '缅甸翠绿', en: 'Burmese green', hex: '#74ba3e', vivid: 0.35, rarity: 'rare', where: { zh: '缅甸 · 莫谷', en: 'Mogok, Myanmar' }, cause: { zh: '颜色和净度都很好，量少', en: 'Fine colour and clarity, in small amounts' } },
      { id: 'zabargad', zh: '古岛绿', en: 'Zabargad green', hex: '#82b84c', rarity: 'rare', where: { zh: '埃及 · 扎巴贾德岛，红海', en: 'Zabargad Island, Red Sea, Egypt' }, cause: { zh: '公元前三百年左右就开始开采的老产地，颜色是饱满不暗的中绿；现在已经不开了', en: 'Mined from about 300 BC; a rich, not-too-dark medium green; long since closed' } },
      { id: 'pallasite', zh: '陨石橄榄石', en: 'Pallasite peridot', hex: '#d2b850', depth: .7, rarity: 'mythic', where: { zh: '来自石铁陨石', en: 'From pallasite meteorites' }, cause: { zh: '嵌在铁镍陨石里的橄榄石，是从天上掉下来的宝石', en: 'Olivine set in iron-nickel meteorites: a gem that fell from the sky' } },
    ],
  },
  cordierite: {
    zh: '堇青石', en: 'Cordierite', formula: '(Mg,Fe)₂Al₄Si₅O₁₈', sys: { zh: '斜方晶系', en: 'Orthorhombic' }, mohs: '7–7.5',
    fact: { zh: '传说维京航海者用它的薄片在阴天找太阳', en: 'Legend says Viking navigators used thin slices of it to find the sun on cloudy days' },
    optics: { skin: 0.25, res: .15, ior: 1.545, inner: 0.75, frost: .04, soft: .03, var: .1, clear: .96, terr: .15, step: 8, cleave: 0, lus: 1.1, disp: 1.0 },
    clusters: {
      main: [
        () => [{ R: tilt(.42, .2, .16), t: C0, s: 1.4, form: CORD(.8, .58) }, { R: tilt(-.7, .42, -.4), t: add(C0, [-.95, -.62, .45]), s: .58, form: CORD(.5, .58) }],
        () => [{ R: tilt(-.38, .24, -.2), t: C0, s: 1.36, form: CORD(.95, .56, .14) }],
      ],
      single: [() => [{ R: tilt(.35, .24, .2), t: C0, s: 1.42, form: CORD(.78, .6) }]],
    },
    colors: [
      { id: 'iolite', zh: '蓝紫', en: 'Violet-blue', hex: '#5a64c6', pl: 1, plAx: ['#4650c4', '#f2eedc', '#8e9ed0'], rarity: 'common', where: { zh: '印度、斯里兰卡、马达加斯加、坦桑尼亚', en: 'India, Sri Lanka, Madagascar, Tanzania' }, cause: { zh: '宝石级的堇青石叫「iolite」，颜色来自铁；顺着一个方向看是深蓝紫，换个方向几乎无色或淡黄，再换一个是浅蓝灰', en: 'Gem cordierite is called iolite and is coloured by iron; one direction shows deep violet-blue, another almost colourless or pale yellow, a third light blue-grey' } },
      { id: 'violet', zh: '紫', en: 'Violet', hex: '#7a5ec2', pl: 1, plAx: ['#5e44bc', '#b49cdc', '#c4a072'], rarity: 'uncommon', cause: { zh: '偏紫的堇青石，转动时是浅紫、深紫和黄棕', en: 'Violet iolite turns light violet, dark violet and yellow-brown' } },
      { id: 'deep', zh: '深蓝', en: 'Deep blue', hex: '#3e4eb4', depth: 1.4, pl: 1, plAx: ['#2c3cb4', '#e2dcc0', '#5a72d0'], rarity: 'rare', where: { zh: '印度', en: 'India' }, cause: { zh: '最深的蓝被认为和蓝宝石一样来自铁和钛之间的电荷转移；它熔点低，没法像蓝宝石那样靠加热变深，颜色都是天然的', en: 'The deepest blue is thought to share sapphire’s iron–titanium charge transfer; its low melting point means it cannot be heated deeper, so the colour is natural' } },
      { id: 'grey', zh: '灰蓝', en: 'Greyish blue', hex: '#97a2cc', depth: .65, pl: .7, plAx: ['#7e8ecc', '#dcd8c4', '#a6b0d0'], rarity: 'common', cause: { zh: '有的颜色发灰，或淡得几乎无色', en: 'Some are greyish or so pale they look almost colourless' } },
      { id: 'bloodshot', zh: '血丝堇青石', en: 'Bloodshot iolite', hex: '#6c5eb2', pl: .7, plAx: ['#5a52bc', '#cdb6a0', '#8e96cc'], sw: ['#6c5eb2', '#c8584a'], spk: { k: .9, c: '#e0563e' }, habit: 'single', rarity: 'rare', where: { zh: '斯里兰卡', en: 'Sri Lanka' }, cause: { zh: '里面平行排着赤铁矿的小薄片，透出一层红色的闪光', en: 'Parallel platelets of hematite inside give a red glittering sheen' } },
    ],
  },
  zircon: {
    zh: '锆石', en: 'Zircon', formula: 'ZrSiO₄', sys: { zh: '四方晶系', en: 'Tetragonal' }, mohs: 7.5,
    fact: { zh: '色散 0.039，火彩接近钻石', en: 'Dispersion 0.039, close to diamond' },
    axial: .3, axR: [-1.26, 1.26, 0],
    optics: { skin: 0.2, ada: .75, res: .15, ior: 1.95, inner: 0.75, frost: .03, soft: .03, var: .15, clear: .96, terr: .12, step: 6, cleave: 0, lus: 1.85, disp: 3.4 },
    clusters: {
      main: [
        () => [{ R: tilt(.45, .25, .32), t: add(C0, [.06, .02, 0]), s: 1.35, form: ZIRC(.75) }, { R: tilt(-.7, .3, -.6), t: add(C0, [-.95, -.6, .42]), s: .62, form: ZIRC(.6) }],
        () => [{ R: tilt(-.3, .2, -.3), t: C0, s: 1.42, form: ZIRC(.55, .52, .82) }],
      ],
    },
    colors: [
      { id: 'brown', zh: '棕', en: 'Brown', hex: '#c08a5c', depth: .55, rarity: 'common', cause: { zh: '宝石级的锆石常常是棕色的', en: 'Gem-quality zircon is usually brown' } },
      { id: 'golden', zh: '金黄', en: 'Golden', hex: '#f0c45a', depth: .42, rarity: 'common', cause: { zh: '金黄色，有天然的，也有加热出来的', en: 'Golden yellow, natural or heat-treated' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#8fb86a', rarity: 'uncommon', optics: { frost: .1, clear: .9 }, cause: { zh: '绿色的常是被自身放射性慢慢损伤过的「低型」锆石', en: 'Green zircon is often “low” zircon, slowly damaged by its own radioactivity' } },
      { id: 'colorless', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'uncommon', cause: { zh: '色散 0.039，火彩接近钻石的 0.044', en: 'Dispersion 0.039, close to diamond’s 0.044' } },
      { id: 'orange', zh: '橙', en: 'Orange', hex: '#f2a052', depth: .45, rarity: 'uncommon', cause: { zh: '好看的橙色', en: 'An attractive orange' } },
      { id: 'blue', zh: '天然蓝', en: 'Natural blue', hex: '#7cc6e4', rarity: 'rare', cause: { zh: '天然的蓝很少见；市面上的蓝锆石几乎都是棕色的加热出来的', en: 'Natural blue is rare; almost all blue zircon sold is heated brown zircon' } },
      { id: 'pink', zh: '粉', en: 'Pink', hex: '#f0a6b8', rarity: 'rare', cause: { zh: '粉色的锆石少见', en: 'Pink zircon is uncommon' } },
      { id: 'red', zh: '红', en: 'Red', hex: '#d24c58', rarity: 'mythic', where: { zh: '缅甸', en: 'Myanmar' }, cause: { zh: '红色的少见，很受珍视', en: 'Red is rare and highly valued' } },
    ],
  },
  wulfenite: {
    zh: '钼铅矿', en: 'Wulfenite', formula: 'PbMoO₄', sys: { zh: '四方晶系', en: 'Tetragonal' }, mohs: 3,
    fact: { zh: '钼铅矿是亚利桑那州的州矿物', en: 'Wulfenite is Arizona’s state mineral' },
    optics: { ada: .5, res: .5, ior: 2.3, inner: 0.55, frost: .05, soft: .03, var: .12, clear: .92, terr: .22, step: 6, cleave: 0, lus: 1.9, disp: 2.4 },
    clusters: {
      main: [
        () => [{ R: tilt(.3, .55, .2), t: add(C0, [.12, .05, 0]), s: 1.2, form: WULF() }, { R: tilt(-.9, .9, -.5), t: add(C0, [-.85, -.35, .35]), s: .78, form: WULF(.85, .15) }, { R: tilt(1.3, 1.25, .6), t: add(C0, [.8, -.62, -.1]), s: .6, form: WULF(.85, .15) }],
        () => [{ R: tilt(-.25, .7, -.18), t: C0, s: 1.3, form: WULF(.9, .19) }, { R: tilt(.9, 1.1, .7), t: add(C0, [.92, -.5, .2]), s: .62, form: WULF(.85, .15) }],
      ],
    },
    colors: [
      { id: 'orange', zh: '橙', en: 'Orange', hex: '#f8982e', vivid: 0.7, depth: 1.0, rarity: 'common', cause: { zh: '黄、橙、红色来自少量的铬', en: 'Small amounts of chromium give its yellows, oranges and reds' } },
      { id: 'yellow', zh: '黄', en: 'Yellow', hex: '#f2d05a', vivid: 0.6, depth: 0.95, rarity: 'common', cause: { zh: '亮黄色；黄色的也叫「黄铅矿」', en: 'Bright yellow; the yellow form is sometimes called “yellow lead ore”' } },
      { id: 'honey', zh: '蜜黄', en: 'Honey', hex: '#e8b45a', depth: 1.25, rarity: 'common', cause: { zh: '蜜一样的黄', en: 'A honey yellow' } },
      { id: 'redorange', zh: '红橙', en: 'Red-orange', hex: '#ec7444', vivid: 0.65, depth: 1.15, rarity: 'uncommon', cause: { zh: '橙里带红', en: 'Orange with red in it' } },
      { id: 'brown', zh: '棕', en: 'Brown', hex: '#b88a60', depth: 1.3, rarity: 'uncommon', cause: { zh: '灰、绿、棕、黑都少见一些', en: 'Grey, green, brown and black are less common' } },
      { id: 'red', zh: '深红', en: 'Red', hex: '#e2583e', vivid: 0.6, depth: 1.25, rarity: 'rare', where: { zh: '美国亚利桑那州 · 红云矿', en: 'Red Cloud Mine, Arizona' }, cause: { zh: '红云矿以深红的板状晶体出名；钼铅矿是亚利桑那州的州矿物', en: 'Red Cloud is famous for its deep red plates; wulfenite is Arizona’s state mineral' } },
      { id: 'olive', zh: '橄榄绿', en: 'Olive', hex: '#b4b46a', depth: 1.3, rarity: 'rare', cause: { zh: '橄榄绿的少见', en: 'Olive green is uncommon' } },
      { id: 'colorless', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'mythic', cause: { zh: '纯的钼铅矿是无色的，但很难找到', en: 'Pure wulfenite is colourless, but hard to find' } },
    ],
  },
  apophyllite: {
    zh: '鱼眼石', en: 'Apophyllite', formula: 'KCa₄Si₈O₂₀(F,OH)·8H₂O', sys: { zh: '四方晶系', en: 'Tetragonal' }, mohs: '4.5–5',
    fact: { zh: '底面一刮就分层，那一面泛着珍珠一样的光，所以叫鱼眼石', en: 'It splits easily across its base, which shines like pearl; hence “fish-eye stone”' },
    optics: { skin: 0.1, pearl: 1, ior: 1.537, inner: 0.75, stri: .75, frost: .04, soft: .03, var: .1, clear: .96, terr: .28, step: 10, cleave: 0, lus: 1.2, disp: 1.0 },
    clusters: {
      main: [
        () => [{ R: tilt(.4, .2, .25), t: add(C0, [.06, .02, 0]), s: 1.32, form: APO(1.05) }, { R: tilt(-.7, .25, -.5), t: add(C0, [-.92, -.6, .4]), s: .66, form: APO(.9) }, { R: tilt(1.0, .3, .6), t: add(C0, [.88, -.64, -.3]), s: .52, form: APO(.8) }],
        () => [{ R: tilt(-.35, .18, -.2), t: C0, s: 1.4, form: APO(1.1, .48) }],
      ],
      cube: [() => [{ R: tilt(.55, .45, .2), t: C0, s: 1.4, form: APOC() }, { R: tilt(-.6, .3, .7), t: add(C0, [-.9, -.62, .4]), s: .6, form: APOC(.45) }]],
    },
    colors: [
      { id: 'colorless', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'common', cause: { zh: '清清透透的一根，柱面上有细细的竖纹', en: 'Water-clear, with fine upright striations on the prism' } },
      { id: 'white', zh: '白', en: 'White', hex: '#eef0f2', habit: 'cube', rarity: 'common', uv: '#f2eec4', optics: { frost: .32, clear: .72 }, cause: { zh: '近乎立方的短柱，平顶泛着珍珠光', en: 'A near-cubic block with a pearly flat top' }, uvNote: { zh: '有的在紫外灯下发黄白色的光', en: 'Some glow yellow or white under UV' } },
      { id: 'palegreen', zh: '淡绿', en: 'Pale green', hex: '#c6e4bc', rarity: 'uncommon', where: { zh: '印度浦那一带', en: 'Around Pune, India' }, cause: { zh: '印度德干玄武岩里常见的浅绿', en: 'The soft green so common in India’s Deccan basalts' } },
      { id: 'yellow', zh: '淡黄', en: 'Pale yellow', hex: '#f0e4a8', depth: .7, rarity: 'uncommon', cause: { zh: '淡淡的黄', en: 'A pale yellow' } },
      { id: 'green', zh: '翠绿', en: 'Green', hex: '#6cc48a', rarity: 'rare', where: { zh: '印度浦那 · 帕尚采石场', en: 'Pashan quarries, Pune, India' }, cause: { zh: '翠绿的鱼眼石很受收藏家喜欢；最好的出自浦那的帕尚采石场', en: 'Collectors prize green apophyllite; the finest came from the Pashan quarries near Pune' } },
      { id: 'pink', zh: '粉', en: 'Pink', hex: '#f2bccb', rarity: 'rare', where: { zh: '德国哈茨山 · 圣安德烈亚斯贝格', en: 'St. Andreasberg, Harz Mountains, Germany' }, cause: { zh: '粉色的少见；老产地圣安德烈亚斯贝格出过很受追捧的粉色晶体', en: 'Pink is rare; the old St. Andreasberg locality gave much-sought pink crystals' } },
      { id: 'red', zh: '红', en: 'Red', hex: '#d8707a', depth: .8, rarity: 'mythic', cause: { zh: '红色的鱼眼石极少见', en: 'Red apophyllite is very rare' } },
    ],
  },
  tugtupite: {
    zh: '硅铍铝钠石', en: 'Tugtupite', formula: 'Na₄BeAlSi₄O₁₂Cl', sys: { zh: '四方晶系', en: 'Tetragonal' }, mohs: '4–6.5',
    fact: { zh: '放在阳光下颜色会变深，放进暗处又慢慢褪回去', en: 'Sunlight deepens its colour; in the dark it slowly fades back' },
    optics: { res: .45, ior: 1.5, inner: 0.4, frost: .5, soft: .04, var: .1, clear: .55, terr: 0, step: 6, cleave: 0, lus: .9, disp: 1.0 },
    clusters: {
      main: [() => [{ R: tilt(.35, .3, .1), t: C0, s: 1.5, form: RQB }], () => [{ R: tilt(-.5, .5, .3), t: C0, s: 1.4, form: RQB }, { R: tilt(.9, .2, -.6), t: add(C0, [.92, -.6, .3]), s: .55, form: RQB }]],
      xl: [() => [{ R: tilt(.3, .3, .2), t: add(C0, [0, -.1, 0]), s: .8, form: ZIRC(.7, .5) }, { R: tilt(-.6, .4, .7), t: add(C0, [-.86, -.42, .2]), s: .6, form: ZIRC(.6, .5) }, { R: tilt(.9, .2, -.4), t: add(C0, [.84, -.5, .1]), s: .62, form: ZIRC(.65, .5) }, { R: tilt(-.2, .8, .3), t: add(C0, [-.3, -.78, .62]), s: .46, form: ZIRC(.6, .5) }, { R: tilt(1.4, .3, .9), t: add(C0, [.42, -.86, -.55]), s: .42, form: ZIRC(.6, .5) }]],
    },
    colors: [
      { id: 'white', zh: '白', en: 'White', hex: '#f2eef0', rarity: 'common', phantom: 0, uv: '#ff9a5a', cause: { zh: '最早在格陵兰找到的是白色的；强光一照会泛粉', en: 'The first finds in Greenland were white; strong sunlight turns it pink' }, uvNote: { zh: '长波紫外灯下发橙光；短波下是天然矿物里最亮的红光之一', en: 'Glows orange under long-wave UV; under short-wave, one of the brightest reds of any mineral' } },
      { id: 'pink', zh: '淡粉', en: 'Pale pink', hex: '#f4c2d0', rarity: 'common', phantom: 0, uv: '#ff9a5a', glow: '#ffd2dc', glowK: .3, cause: { zh: '淡淡的粉；颜色会随光变深，在暗处又慢慢褪', en: 'A pale pink that deepens in light and slowly fades in the dark' }, uvNote: { zh: '长波紫外灯下发橙光', en: 'Glows orange under long-wave UV' } },
      { id: 'magenta', zh: '玫红', en: 'Magenta', hex: '#d8508a', rarity: 'uncommon', phantom: 0, uv: '#ff8a50', glow: '#ffb0cc', glowK: .3, where: { zh: '格陵兰 · 伊利马萨克', en: 'Ilímaussaq, Greenland' }, cause: { zh: '从淡粉到鲜艳的玫红', en: 'From pale pink to vivid magenta' }, uvNote: { zh: '长波紫外灯下发橙光', en: 'Glows orange under long-wave UV' } },
      { id: 'red', zh: '樱桃红', en: 'Cherry red', hex: '#c42a4a', depth: .8, rarity: 'rare', phantom: 0, uv: '#ff7a46', optics: { frost: .35, clear: .68 }, where: { zh: '格陵兰 · 克瓦内山，1965 年', en: 'Kvanefjeld, Greenland, 1965' }, cause: { zh: '1965 年找到更深的红色以后，它才成了宝石', en: 'Only after deeper red was found in 1965 did it become a gemstone' }, uvNote: { zh: '长波紫外灯下发橙光', en: 'Glows orange under long-wave UV' } },
      { id: 'xl', zh: '晶体', en: 'Crystals', hex: '#d03a58', depth: .8, habit: 'xl', rarity: 'mythic', uv: '#ff7a46', optics: { frost: .1, clear: .9, inner: .7 }, where: { zh: '格陵兰 · 塔塞克坡，2002 年以后', en: 'Taseq Slope, Greenland, after 2002' }, cause: { zh: '它几乎总是成块的；能看到小晶体的标本极少', en: 'It is almost always massive; specimens with tiny crystals are very rare' }, uvNote: { zh: '紫外灯下发光', en: 'Glows under UV' } },
    ],
  },
  spodumene: {
    zh: '锂辉石', en: 'Spodumene', formula: 'LiAlSi₂O₆', sys: { zh: '单斜晶系', en: 'Monoclinic' }, mohs: '6.5–7',
    fact: { zh: '紫锂辉在强光下颜色会慢慢褪', en: 'Kunzite slowly fades in strong light' },
    axial: .4, axR: [-1.25, 1.4, 0],
    optics: { skin: 0.2, ior: 1.67, inner: 0.75, stri: .9, conch: .3, etch: .85, etchT: 1, frost: .05, soft: .03, var: .12, clear: .95, terr: .3, step: 9, cleave: 0, lus: 1.15, disp: 1.7 },
    clusters: {
      main: [
        () => [{ R: tilt(.5, .2, .3), t: add(C0, [.08, .03, 0]), s: 1.32, form: SPOD(1.25) }, { R: tilt(-.6, .3, -.55), t: add(C0, [-.95, -.58, .42]), s: .66, form: SPOD(1.0, .24, .46) }],
        () => [{ R: tilt(-.3, .15, -.32), t: C0, s: 1.36, form: SPOD(1.15, .28, .52) }],
      ],
    },
    colors: [
      { id: 'kunzite', zh: '紫锂辉', en: 'Kunzite', hex: '#e8a6d0', rarity: 'common', uv: '#ff9a7a', cause: { zh: '浅粉到紫，来自锰；强光下颜色会慢慢褪', en: 'Pale pink to violet from manganese; the colour slowly fades in strong light' }, uvNote: { zh: '长波紫外灯下发粉到橙的光，短波下弱一些', en: 'Glows pink to orange under long-wave UV, weaker in short-wave' } },
      { id: 'lilac', zh: '丁香紫', en: 'Lilac', hex: '#c8b0e4', rarity: 'common', uv: '#ff9a7a', cause: { zh: '淡淡的丁香紫，也是锰', en: 'A soft lilac, also from manganese' }, uvNote: { zh: '紫外灯下发粉到橙的光', en: 'Glows pink to orange under UV' } },
      { id: 'triphane', zh: '无色', en: 'Colourless', hex: '#f5f7fb', rarity: 'common', cause: { zh: '无色到淡黄的叫「三色」：从三个方向看颜色不一样', en: 'Colourless to pale yellow stones are called triphane, “appearing threefold”, for their strong trichroism' } },
      { id: 'yellow', zh: '黄', en: 'Yellow', hex: '#ece27a', depth: .45, rarity: 'uncommon', cause: { zh: '黄色来自铁', en: 'Yellow comes from iron' } },
      { id: 'yellowgreen', zh: '黄绿', en: 'Yellow-green', hex: '#c8e08a', rarity: 'uncommon', cause: { zh: '淡淡的黄绿', en: 'A soft yellow-green' } },
      { id: 'blue', zh: '蓝', en: 'Blue', hex: '#a8c8ec', rarity: 'rare', cause: { zh: '蓝色的锂辉石少见', en: 'Blue spodumene is uncommon' } },
      { id: 'hiddenite', zh: '翠绿锂辉', en: 'Hiddenite', hex: '#5cb47c', vivid: 0.4, rarity: 'mythic', where: { zh: '美国北卡罗来纳州', en: 'North Carolina, USA' }, cause: { zh: '翠绿来自铬，非常少见；以宝石学家希登命名', en: 'Emerald green from chromium, very rare; named after the gemmologist William Earl Hidden' } },
      { id: 'bicolor', zh: '紫到绿', en: 'Lilac to green', hex: '#c8b4dc', sw: ['#c8a0dc', '#9ccc8c'], bands: ['#c8a0dc', '#cca6de', '#d4b6e0', '#dcccdc', '#d2e2b4', '#b4d69c', '#9ccc8c'], rarity: 'rare', uv: '#ff8ab4', where: { zh: '阿富汗 · 努尔斯坦', en: 'Nuristan, Afghanistan' }, cause: { zh: '一根晶体下半截是紫，到尖上变成绿', en: 'Purple in the lower part, green at the tip' }, uvNote: { zh: '下面紫的那段在紫外灯下发粉光', en: 'The purple lower part glows pink under UV' } },
    ],
  },
  titanite: {
    zh: '榍石', en: 'Titanite', formula: 'CaTiSiO₅', sys: { zh: '单斜晶系', en: 'Monoclinic' }, mohs: '5–5.5',
    fact: { zh: '色散 0.051，比钻石还高', en: 'Dispersion 0.051, higher than diamond' },
    optics: { skin: 0.15, ada: .65, res: .3, ior: 1.95, inner: 0.75, frost: .04, soft: .03, var: .2, clear: .94, terr: .15, step: 7, cleave: 0, lus: 1.8, disp: 4.0 },
    clusters: {
      main: [
        () => [{ R: tilt(.4, .5, .25), t: C0, s: 1.4, form: SPHN() }, { R: tilt(-.8, .7, -.4), t: add(C0, [-.95, -.6, .45]), s: .62, form: SPHN() }],
        () => [{ R: tilt(-.35, .65, -.2), t: C0, s: 1.45, form: SPHN(.4, 1.0, .18) }],
      ],
    },
    colors: [
      { id: 'yellowgreen', zh: '黄绿', en: 'Yellow-green', hex: '#c8d65a', depth: .5, rarity: 'common', cause: { zh: '最常见、也最受欢迎的颜色；铁少时是黄和绿', en: 'The most popular colour; little iron gives yellow and green' } },
      { id: 'yellow', zh: '金黄', en: 'Golden', hex: '#ecc458', depth: .45, rarity: 'common', cause: { zh: '蜜黄到金黄', en: 'Honey yellow to golden' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#8cbc64', rarity: 'common', cause: { zh: '绿色', en: 'Green' } },
      { id: 'brown', zh: '棕', en: 'Brown', hex: '#b88458', depth: .6, rarity: 'common', cause: { zh: '铁多了就是棕到黑', en: 'More iron gives brown to black' } },
      { id: 'orange', zh: '橙', en: 'Orange', hex: '#f0a050', depth: .5, rarity: 'rare', cause: { zh: '橙色少见', en: 'Orange is rare' } },
      { id: 'chrome', zh: '铬绿', en: 'Chrome green', hex: '#4cae64', vivid: 0.4, rarity: 'rare', cause: { zh: '铬带来的翠绿，最稀有、最值钱', en: 'An emerald green from chromium, the rarest and most valuable' } },
      { id: 'pink', zh: '粉红', en: 'Pink', hex: '#ec9cb0', rarity: 'mythic', cause: { zh: '粉到红很少见；粉色来自锰', en: 'Pink to red is rare; pink comes from manganese' } },
    ],
  },
  moonstone: {
    zh: '月光石', en: 'Moonstone', formula: 'KAlSi₃O₈', sys: { zh: '单斜晶系', en: 'Monoclinic' }, mohs: '6–6.5',
    fact: { zh: '那层浮动的光，是长石里一层层极薄的正长石和钠长石交替，把光散射出来的', en: 'The floating glow comes from microscopically thin, alternating layers of orthoclase and albite scattering the light' },
    optics: { ior: 1.52, inner: 0.5, frost: .3, soft: .05, var: .08, clear: .82, terr: .2, step: 7, cleave: 0, lus: 1.05, disp: .9, phantom: 0, lab: 1, labW: .7, labS: .7, labZ: 1.2 }, labN: [.1, 1, .2],   // 游彩：层的法线大致朝上
    clusters: {
      main: [
        () => [{ R: tilt(.4, .3, .2), t: C0, s: 1.25, form: ADU() }, { R: tilt(-.8, .4, -.3), t: add(C0, [-.92, -.62, .45]), s: .52, form: ADU(.55, .6) }],
        () => [{ R: tilt(-.45, .28, -.15), t: C0, s: 1.28, form: ADU(.7, .6) }],
      ],
      block: [() => [{ R: tilt(.35, .3, .1), t: C0, s: 1.45, form: RQB }]],
    },
    colors: [
      { id: 'blue', zh: '蓝光', en: 'Blue sheen', hex: '#eef1f6', depth: .35, labW: .12, labK: .95, glow: '#8cb6ff', glowK: 0.6, film: { k: .5, h: .44, r: .03 }, sw: ['#8fb6f4', '#eef1f6'], optics: { frost: .14, clear: .94 }, rarity: 'rare', where: { zh: '斯里兰卡 · 米蒂亚戈达一带', en: 'Meetiyagoda area, Sri Lanka' }, cause: { zh: '几乎无色、透明，里面浮着一层电光一样的蓝；这种蓝光的最珍贵，最好的来自斯里兰卡', en: 'Nearly colourless and clear, with an electric-blue glow floating inside; this blue sheen is the most prized, and the finest comes from Sri Lanka' } },
      { id: 'white', zh: '白光', en: 'White sheen', hex: '#eceaee', depth: .4, labW: .85, labK: .75, glow: '#f4f2ff', glowK: .4, film: { k: .5, h: .45, r: .02 }, sw: ['#ffffff', '#dcdae4'], optics: { frost: .5, clear: .72 }, rarity: 'common', where: { zh: '印度、斯里兰卡', en: 'India, Sri Lanka' }, cause: { zh: '乳白的底子，上面浮着一层银白的光；最常见的一种', en: 'A milky body with a silvery-white sheen; the most common kind' } },
      { id: 'peach', zh: '蜜桃', en: 'Peach', hex: '#f7d2ba', depth: .3, labW: .88, labK: .7, glow: '#fff0e4', glowK: .45, film: { k: .5, h: .9, r: .02 }, sw: ['#f6d4bc', '#f2c4a4'], optics: { frost: .45, clear: .74 }, rarity: 'common', where: { zh: '印度', en: 'India' }, cause: { zh: '淡橙粉的底子，光是白到银色的', en: 'A pale orange-pink body with a white to silvery sheen' } },
      { id: 'grey', zh: '灰', en: 'Grey', hex: '#9e9ca6', depth: .75, labW: .6, labK: .85, glow: '#e8ecf6', glowK: .2, film: { k: .5, h: .45, r: .03 }, sw: ['#d6d8e4', '#a9a8b6'], optics: { frost: .35, clear: .78 }, rarity: 'uncommon', where: { zh: '印度', en: 'India' }, cause: { zh: '灰色的底子，光浮在上面更显眼', en: 'A grey body that makes the sheen stand out' } },
      { id: 'orange', zh: '橙', en: 'Orange', hex: '#ec9a66', depth: .55, labW: .85, labK: .7, glow: '#ffe8d4', glowK: .4, film: { k: .5, h: .9, r: .02 }, sw: ['#f2c6a4', '#e9a274'], optics: { frost: .4, clear: .76 }, rarity: 'uncommon', where: { zh: '印度', en: 'India' }, cause: { zh: '更浓的橙色', en: 'A deeper orange' } },
      { id: 'rainbow', zh: '彩虹月光石', en: 'Rainbow moonstone', hex: '#f1f1f4', depth: .35, labW: .15, labS: .5, labZ: .8, labK: .9, glow: '#d8e4ff', glowK: .3, film: { k: .5, h: .4, r: .16 }, sw: ['#8fb6f4', '#f0c870'], optics: { frost: .22, clear: .9 }, rarity: 'uncommon', where: { zh: '印度、马达加斯加', en: 'India, Madagascar' }, cause: { zh: '其实是一种近乎透明的拉长石：光散成蓝、紫、金好几种颜色；市面上常和月光石放在一起卖', en: 'Actually a nearly clear labradorite: the light breaks into blue, violet and gold; the trade usually sells it alongside moonstone' } },
    ],
  },
  euclase: {
    zh: '蓝柱石', en: 'Euclase', formula: 'BeAlSiO₄(OH)', sys: { zh: '单斜晶系', en: 'Monoclinic' }, mohs: 7.5,
    fact: { zh: '名字来自希腊语「容易裂开」：它有一个方向的解理非常完全', en: 'Its name is Greek for “easily broken”: it has one perfect cleavage' },
    optics: { skin: 0.25, ior: 1.66, inner: 0.75, frost: .03, soft: .03, var: .1, clear: .96, terr: .15, step: 8, cleave: 0, lus: 1.25, disp: 1.2 },
    clusters: {
      main: [
        () => [{ R: tilt(.5, .5, .3), t: C0, s: 1.3, form: EUC() }, { R: tilt(-.6, .45, -.35), t: add(C0, [-.92, -.62, .45]), s: .62, form: EUC(1.05, .36) }],
        () => [{ R: tilt(-.3, .22, -.2), t: C0, s: 1.4, form: EUC(1.35, .42) }],
      ],
    },
    colors: [
      { id: 'colorless', zh: '无色', en: 'Colourless', hex: '#f3f6f6', depth: .3, rarity: 'common', where: { zh: '巴西米纳斯吉拉斯 · 欧鲁普雷图', en: 'Ouro Preto, Minas Gerais, Brazil' }, cause: { zh: '大多数蓝柱石是无色的；刻面以后亮得很', en: 'Most euclase is colourless; faceted, it is exceptionally bright' } },
      { id: 'paleblue', zh: '浅蓝', en: 'Pale blue', hex: '#c2e2f0', depth: .55, rarity: 'common', where: { zh: '巴西米纳斯吉拉斯 · 欧鲁普雷图', en: 'Ouro Preto, Minas Gerais, Brazil' }, cause: { zh: '颜色大多来自微量的铁', en: 'Most of its colour comes from traces of iron' } },
      { id: 'blue', zh: '天蓝', en: 'Sky blue', hex: '#7cbde6', pl: .6, plAx: ['#d4ecf6', '#94c6ee', '#58a8c8'], rarity: 'uncommon', where: { zh: '巴西', en: 'Brazil' }, cause: { zh: '蓝的蓝柱石，转动时在无色、浅蓝和偏绿的蓝之间换', en: 'Blue euclase turns between colourless, pale blue and a greener blue' } },
      { id: 'zimbabwe', zh: '津巴布韦深蓝', en: 'Zimbabwe blue', hex: '#4472d0', depth: 1.1, pl: .9, plAx: ['#2e4cc0', '#6aa6ea', '#3ab0cc'], rarity: 'rare', where: { zh: '津巴布韦 · 米亚米一带（Lost Hope 矿）', en: 'Miami area, Zimbabwe (Lost Hope Mine)' }, cause: { zh: '浓的、略带绿的深蓝；转动时深蓝、天蓝、青色三种', en: 'An intense, slightly greenish deep blue; turning it shows deep blue, sky blue and cyan' } },
      { id: 'colombia', zh: '哥伦比亚蓝绿', en: 'Colombian blue-green', hex: '#3ea8b4', vivid: 0.4, depth: .9, rarity: 'rare', where: { zh: '哥伦比亚 · 契沃尔', en: 'Chivor, Colombia' }, cause: { zh: '和祖母绿长在一起，绿蓝色来自铬和钒；在查尔斯滤色镜下发红', en: 'Grows with emerald; its greenish blue comes from chromium and vanadium, and it shows red under a Chelsea filter' } },
      { id: 'green', zh: '黄绿', en: 'Lime green', hex: '#c6dc8a', depth: .7, rarity: 'uncommon', where: { zh: '巴西', en: 'Brazil' }, cause: { zh: '偏黄的绿；史密森博物馆里最大的一颗蓝柱石有 144 克拉，就是巴西的黄绿色', en: 'A yellowish green; the largest euclase at the Smithsonian, 144 carats, is a lime green from Brazil' } },
      { id: 'pink', zh: '粉橙', en: 'Pink-orange', hex: '#f0b2a2', depth: .6, pl: .8, plAx: ['#f0a2b6', '#f2b886', '#f4c6b6'], rarity: 'mythic', where: { zh: '巴西巴伊亚 · 利夫拉门图', en: 'Livramento de Nossa Senhora, Bahia, Brazil' }, cause: { zh: '粉色来自三价锰，转动时在粉和橙之间换', en: 'Its pink comes from trivalent manganese; turning it moves between pink and orange' } },
      { id: 'violet', zh: '紫', en: 'Violet', hex: '#9c80d2', depth: .8, rarity: 'mythic', where: { zh: '巴西', en: 'Brazil' }, cause: { zh: '紫色最少见，也最受追捧', en: 'Violet is the rarest and most sought-after colour' } },
    ],
  },
  kyanite: {
    zh: '蓝晶石', en: 'Kyanite', formula: 'Al₂SiO₅', sys: { zh: '三斜晶系', en: 'Triclinic' }, mohs: '4.5–7',
    fact: { zh: '顺着长的方向和横着刮，硬度差很多', en: 'Its hardness differs a lot along and across the crystal' },
    axial: .3, axR: [-1.4, 1.5, 0],
    optics: { ior: 1.72, inner: 0.55, frost: .07, soft: .04, var: .3, clear: .92, terr: .35, step: 10, cleave: 0, lus: 1.25, disp: 1.6 },
    clusters: {
      main: [
        () => { const base = add(C0, [0, -1.15, 0]), up = (R, L) => add(base, app(R, [0, L, 0])); const A = tilt(.25, .12, .36), B = tilt(-.5, .2, -.1), D = tilt(.9, -.1, .62);   // 一簇从同一处散开的刀片
          return [{ R: A, t: up(A, 1.5), s: 1.0, form: BLADE(1.5, .42, .11) }, { R: B, t: up(B, 1.32), s: .9, form: BLADE(1.45, .38, .1) }, { R: D, t: up(D, 1.1), s: .78, form: BLADE(1.4, .36, .1) }]; },
        () => [{ R: tilt(-.2, .6, .4), t: C0, s: 1.3, form: BLADE(1.5, .4, .12) }],
      ],
    },
    colors: [
      { id: 'blue', zh: '蓝', en: 'Blue', hex: '#6f9ad6', hex2: '#3a5fc0', zone: 'core', rarity: 'common', cause: { zh: '蓝色来自铁和钛的电荷转移，和蓝宝石相似；中间常有一道更深的蓝', en: 'Blue from iron–titanium charge transfer, like sapphire; often with a deeper streak through the middle' } },
      { id: 'pale', zh: '浅蓝', en: 'Pale blue', hex: '#a8c6ec', rarity: 'common', cause: { zh: '浅蓝，常一块深一块浅', en: 'Pale blue, often patchy' } },
      { id: 'grey', zh: '灰白', en: 'Grey-white', hex: '#c8ccd6', rarity: 'common', optics: { frost: .14 }, cause: { zh: '灰白色的也很常见', en: 'Grey to white is common too' } },
      { id: 'teal', zh: '蓝绿', en: 'Teal', hex: '#3f9a9c', rarity: 'uncommon', where: { zh: '肯尼亚 · 乌姆巴河谷', en: 'Umba Valley, Kenya' }, cause: { zh: '很深的蓝绿', en: 'A deep teal' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#7cbc8c', rarity: 'uncommon', cause: { zh: '绿色来自钒或铬', en: 'Green comes from vanadium or chromium' } },
      { id: 'bluegreen', zh: '蓝心绿边', en: 'Blue core, green rim', hex: '#6a9ad4', hex2: '#6ab890', zone: 'rim', rarity: 'rare', where: { zh: '巴西巴伊亚', en: 'Bahia, Brazil' }, cause: { zh: '中间蓝、外面一圈绿', en: 'Blue in the middle, a green rim outside' } },
      { id: 'nepal', zh: '尼泊尔深蓝', en: 'Nepal blue', hex: '#3c5cc4', rarity: 'rare', where: { zh: '尼泊尔', en: 'Nepal' }, cause: { zh: '尼泊尔从 1995 年起出产很蓝的透明蓝晶石', en: 'Nepal has produced clear, deeply blue kyanite since 1995' } },
      { id: 'orange', zh: '橙', en: 'Orange', hex: '#f0a050', depth: .55, rarity: 'mythic', where: { zh: '坦桑尼亚 · 洛利翁多附近', en: 'Near Loliondo, Tanzania' }, cause: { zh: '橙色来自锰；2008 年起才有报道', en: 'Orange from manganese; first reported in 2008' } },
    ],
  },
  labradorite: {
    zh: '拉长石', en: 'Labradorite', formula: '(Ca,Na)(Al,Si)₄O₈', sys: { zh: '三斜晶系', en: 'Triclinic' }, mohs: '6–6.5',
    fact: { zh: '颜色不在石头里，是极薄的层把光反射回来', en: 'The colour is not in the stone: thin layers reflect the light back' },
    optics: { ior: 1.56, inner: 0.3, frost: .1, soft: .03, var: .1, clear: .8, terr: .2, step: 8, cleave: 0, lus: 1.05, disp: 1.2, lab: 1 }, labN: [.15, 1, -.1],   // 晕彩层的法线，大致平行于顶上那个大面
    clusters: {
      main: [
        () => [{ R: tilt(.4, .45, .2), t: C0, s: 1.35, form: TBLK() }],
        () => [{ R: tilt(-.5, .35, -.25), t: add(C0, [.05, .03, 0]), s: 1.25, form: TBLK(.75, .5, .4) }, { R: tilt(.9, .7, .6), t: add(C0, [-.9, -.55, .4]), s: .5, form: TBLK() }],
      ],
    },
    colors: [
      { id: 'blue', zh: '蓝光', en: 'Blue flash', hex: '#5c616c', depth: 1.25, sw: ['#6fa8f0', '#5a606c'], rarity: 'common', film: { k: .5, h: .42, r: .06 }, cause: { zh: '颜色不在石头里：是光在极薄的层与层之间干涉出来的；最常见的是蓝', en: 'The colour is not in the stone: light interferes between extremely thin layers; blue is the most common' } },
      { id: 'gold', zh: '金光', en: 'Gold flash', hex: '#5c616c', depth: 1.25, sw: ['#f0c860', '#5a606c'], rarity: 'common', film: { k: .5, h: .9, r: .06 }, cause: { zh: '层厚一点就是金和橙，薄一点是蓝和紫', en: 'Thicker layers give gold and orange; thinner ones blue and violet' } },
      { id: 'green', zh: '绿光', en: 'Green flash', hex: '#5c616c', depth: 1.25, sw: ['#7cd09a', '#5a606c'], rarity: 'uncommon', film: { k: .5, h: .72, r: .06 }, cause: { zh: '绿色的晕彩', en: 'A green flash' } },
      { id: 'peacock', zh: '孔雀蓝绿', en: 'Peacock', hex: '#5c616c', depth: 1.25, sw: ['#4cc0c8', '#5a606c'], rarity: 'uncommon', film: { k: .5, h: .56, r: .1 }, cause: { zh: '蓝和绿一起', en: 'Blue and green together' } },
      { id: 'orange', zh: '橙红光', en: 'Orange-red flash', hex: '#5c616c', depth: 1.25, sw: ['#f08a60', '#5a606c'], rarity: 'rare', film: { k: .5, h: 0, r: .06 }, cause: { zh: '偏红和紫的晕彩少见一些', en: 'Reddish and violet displays are less common' } },
      { id: 'violet', zh: '紫光', en: 'Violet flash', hex: '#5c616c', depth: 1.25, sw: ['#a888e8', '#5a606c'], rarity: 'rare', film: { k: .5, h: .26, r: .06 }, cause: { zh: '紫色的晕彩', en: 'A violet flash' } },
      { id: 'spectrolite', zh: '光谱石', en: 'Spectrolite', hex: '#4e535e', depth: 1.3, sw: ['#f0c860', '#6fa8f0'], rarity: 'mythic', film: { k: .58, h: .7, r: .32 }, where: { zh: '芬兰 · 于勒迈', en: 'Ylämaa, Finland' }, cause: { zh: '一块石头里能看到从红、橙、金、绿到蓝、紫整条光谱', en: 'A single stone can show the whole spectrum, red through gold and green to blue and violet' } },
    ],
  },
  amazonite: {
    zh: '天河石', en: 'Amazonite', formula: 'KAlSi₃O₈', sys: { zh: '三斜晶系', en: 'Triclinic' }, mohs: '6–6.5',
    fact: { zh: '叫「亚马逊石」，可亚马逊河沿岸并没有确认过的产地', en: 'Named after the Amazon, though no deposit along the river has been confirmed' },
    optics: { ior: 1.53, inner: 0, frost: .8, soft: .06, var: .12, clear: .3, terr: .08, step: 8, cleave: 0, lus: 1.0, disp: .6, phantom: 0 },
    clusters: {
      main: [
        () => [{ R: tilt(.4, .4, .2), t: C0, s: 1.35, form: TBLK(.72, .6, .55) }, { R: tilt(-.8, .5, -.4), t: add(C0, [-.92, -.6, .45]), s: .56, form: TBLK(.7, .55, .5) }],
        () => [{ R: tilt(-.45, .35, -.25), t: C0, s: 1.4, form: TBLK(.68, .64, .5) }],
      ],
    },
    colors: [
      { id: 'pikes', zh: '蓝绿', en: 'Blue-green', hex: '#4ebaa8', depth: 1.1, glow: '#a4ecdc', glowK: .5, vein: { k: .55, m: 1, c: '#f4f3ec' }, sw: ['#4ebaa8', '#f4f3ec'], rarity: 'common', uv: '#a6b06a', where: { zh: '美国科罗拉多 · 派克斯峰一带，常和烟晶长在一起', en: 'Pikes Peak area, Colorado, USA, often with smoky quartz' }, cause: { zh: '颜色来自微量的铅和结构里的水，再经过天然的辐射；白色的细纹是析出来的钠长石', en: 'Its colour comes from traces of lead and structural water, set by natural radiation; the white streaks are exsolved albite' }, uvNote: { zh: '紫外灯下有一点弱的橄榄绿光', en: 'A weak olive-green glow under UV' } },
      { id: 'green', zh: '绿', en: 'Green', hex: '#7cc9a0', depth: 1, glow: '#bcf0d4', glowK: .5, vein: { k: .45, m: 1, c: '#f4f3ec' }, sw: ['#7cc9a0', '#f4f3ec'], rarity: 'common', where: { zh: '巴西、马达加斯加', en: 'Brazil, Madagascar' }, cause: { zh: '偏绿的天河石', en: 'A greener amazonite' } },
      { id: 'pale', zh: '淡绿', en: 'Pale green', hex: '#b6ddcc', depth: .8, glow: '#e0f6ec', glowK: .5, vein: { k: .35, m: 1, c: '#f6f5ef' }, sw: ['#b6ddcc', '#f6f5ef'], rarity: 'common', cause: { zh: '颜色的深浅跟铅和水的多少有关，少一些就淡', en: 'How deep the colour runs depends on the lead and water; with less, it is pale' } },
      { id: 'ilmen', zh: '条纹天河石', en: 'Perthite amazonite', hex: '#5cbcae', depth: 1.05, glow: '#ace8de', glowK: .5, vein: { k: .85, m: 1, c: '#f6f4ec' }, sw: ['#5cbcae', '#f6f4ec'], rarity: 'uncommon', where: { zh: '俄罗斯 · 伊尔门山', en: 'Ilmen Mountains, Russia' }, cause: { zh: '白色的钠长石条纹特别多，像一层层格子；天然的天河石几乎都有一点这种纹', en: 'Full of white albite streaks like a grid; natural amazonite nearly always shows a little of this' } },
      { id: 'robin', zh: '知更鸟蛋蓝', en: 'Robin’s-egg blue', hex: '#6ccad8', vivid: 0.3, depth: .95, glow: '#b4eef6', glowK: .5, vein: { k: .25, m: 1, c: '#f6f5ef' }, sw: ['#6ccad8', '#f6f5ef'], rarity: 'rare', where: { zh: '美国科罗拉多 · 特勒县', en: 'Teller County, Colorado, USA' }, cause: { zh: '偏蓝的天河石，像知更鸟蛋壳的颜色', en: 'A bluer amazonite, the colour of a robin’s egg' } },
      { id: 'teal', zh: '深青', en: 'Deep teal', hex: '#1e9ca2', depth: 1.25, glow: '#6cd2d2', glowK: .5, vein: { k: .2, m: 1, c: '#f4f3ec' }, sw: ['#1e9ca2', '#f4f3ec'], rarity: 'rare', where: { zh: '埃塞俄比亚 · 孔索', en: 'Konso, Ethiopia' }, cause: { zh: '很深的青绿色大晶体', en: 'Large crystals of a deep turquoise-green' } },
    ],
  },
  rhodonite: {
    zh: '蔷薇辉石', en: 'Rhodonite', formula: 'MnSiO₃', sys: { zh: '三斜晶系', en: 'Triclinic' }, mohs: '5.5–6',
    fact: { zh: '名字来自希腊语 rhodon，意思是「玫瑰」', en: 'Its name comes from the Greek rhodon, “rose”' },
    optics: { ior: 1.73, inner: 0.4, frost: .4, soft: .05, var: .14, clear: .58, terr: .1, step: 7, cleave: 0, lus: 1.05, disp: .8, phantom: 0 },
    clusters: {
      main: [
        () => [{ R: tilt(.45, .35, .25), t: C0, s: 1.35, form: RHOX() }, { R: tilt(-.7, .5, -.3), t: add(C0, [-.92, -.6, .45]), s: .58, form: RHOX(.7, .4, .6) }],
        () => [{ R: tilt(-.4, .3, -.2), t: C0, s: 1.4, form: RHOX(.78, .45, .58) }],
      ],
      block: [() => [{ R: tilt(.35, .3, .1), t: C0, s: 1.5, form: RQB }], () => [{ R: tilt(-.5, .5, .3), t: C0, s: 1.42, form: RQB }, { R: tilt(.9, .2, -.6), t: add(C0, [.92, -.6, .3]), s: .55, form: RQB }]],
    },
    colors: [
      { id: 'veined', zh: '粉红黑脉', en: 'Pink with black veins', hex: '#ec8298', depth: .9, habit: 'block', optics: { inner: 0, frost: .82, clear: .26 }, glow: '#ffc8d4', glowK: .42, vein: { k: .95, m: 0, c: '#2a2228' }, sw: ['#e27c8e', '#2a2228'], rarity: 'common', where: { zh: '俄罗斯乌拉尔、澳大利亚、加拿大等', en: 'The Urals, Australia, Canada and elsewhere' }, cause: { zh: '整块的蔷薇辉石：粉到玫红；黑色树枝状的细脉是锰的氧化物，是后来沿着裂隙氧化出来的', en: 'Massive rhodonite, pink to rose; the black, branching veins are manganese oxide formed later along cracks' } },
      { id: 'rose', zh: '玫瑰粉', en: 'Rose pink', hex: '#f0a0b2', depth: .85, habit: 'block', optics: { inner: 0, frost: .82, clear: .26 }, glow: '#ffc8d4', glowK: .42, vein: { k: .4, m: 0, c: '#2e262c' }, sw: ['#ea9aaa', '#2e262c'], rarity: 'common', cause: { zh: '粉到红的颜色来自锰；黑脉少的一种', en: 'The pink to red comes from manganese; this one has few black veins' } },
      { id: 'red', zh: '玫红', en: 'Rose red', hex: '#d8546e', depth: .95, habit: 'block', optics: { inner: 0, frost: .82, clear: .26 }, glow: '#ffc8d4', glowK: .42, vein: { k: .6, m: 0, c: '#28222a' }, sw: ['#d2526c', '#28222a'], rarity: 'uncommon', cause: { zh: '更浓、更红的', en: 'Deeper and redder' } },
      { id: 'brownred', zh: '棕红', en: 'Brownish red', hex: '#bc6660', depth: .95, habit: 'block', optics: { inner: 0, frost: .82, clear: .26 }, glow: '#ffc8d4', glowK: .42, vein: { k: .55, m: 0, c: '#2a2224' }, sw: ['#b6625c', '#2a2224'], rarity: 'uncommon', cause: { zh: '偏棕的红', en: 'A brownish red' } },
      { id: 'orange', zh: '橙红', en: 'Orange-red', hex: '#e2603e', depth: .9, glow: '#ff9a72', glowK: .25, optics: { frost: .06, clear: .93, inner: .7 }, rarity: 'rare', cause: { zh: '透明的蔷薇辉石也有橙红色的', en: 'Transparent rhodonite also comes in orange-red' } },
      { id: 'brazil', zh: '巴西樱桃红', en: 'Brazilian cherry red', hex: '#cc3048', depth: 1.05, glow: '#ff6a7c', glowK: .3, optics: { frost: .05, clear: .94, inner: .72 }, rarity: 'rare', where: { zh: '巴西米纳斯吉拉斯 · 孔塞列鲁拉法耶蒂（莫罗达米纳）', en: 'Morro da Mina, Conselheiro Lafaiete, Minas Gerais, Brazil' }, cause: { zh: '透明的红色晶体，是出透明晶体最好的两个产地之一', en: 'Transparent red crystals from one of the two finest localities for them' } },
      { id: 'brokenhill', zh: '布罗肯希尔血红', en: 'Broken Hill blood red', hex: '#bc2238', depth: 1.15, glow: '#ff5a6a', glowK: .32, optics: { frost: .04, clear: .95, inner: .75 }, rarity: 'mythic', where: { zh: '澳大利亚新南威尔士 · 布罗肯希尔', en: 'Broken Hill, New South Wales, Australia' }, cause: { zh: '透明的厚板状晶体，深血红色；大多留作标本，刻面的很少', en: 'Clear, thick tabular crystals of deep blood red; most stay as specimens and few are faceted' } },
    ],
  },
};
