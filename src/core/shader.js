// UniAether · core/shader.js — the whole look in one fragment shader (WebGL2). Every pixel traces a ray through the crystals:
// faces, refraction, absorption by thickness, colour zoning, pleochroism, dispersion, films, the projection on the ground, the structure lines.
// —— 实时的那一版：同一套画法搬进着色器（WebGL2），可以转、可以看它长大；勾边的颜色跟着受光走 ——
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float;
out vec4 outC;
uniform vec2 uRes; uniform float uQ, uTime, uUV, uZm;
uniform mat3 uR[5]; uniform vec3 uT[5]; uniform float uS[5]; uniform float uF[5];
uniform vec3 uL, uLF;
uniform vec4 uStar[8]; uniform float uHue[8];
uniform vec4 uP[90];   // 每颗晶体最多18个晶面：法线和到中心的距离（在它自己的坐标里）
uniform float uG[5]; uniform float uLine, uSet, uProj;   // 生长：每颗晶体长到哪了；线画到哪了；玻璃定下来没有；投影显出来多少
const int K = 5, M = 18;
const float CAP = .2;
const float U = 142., SE = .5591929, CE = .8290376;
const vec2 C = vec2(384., 660.), ZC = vec2(384., 422.);   // ZC：拉近时不动的那一点（石头的中心）；uZm = 放大倍数减一，0 就是原样
const vec3 PAPER = vec3(.953, .949, .965), NIGHT = vec3(.098, .1137, .2196), DEEP0 = vec3(.329, .282, .588), GLOW0 = vec3(.847, .949, .918);
#define DEEP uDeepC
#define ETB (step(1.5, uEtchT) - step(2.5, uEtchT))   // 绿柱石的蚀象（etchT 2）；etchT 3 是碧玺锥面上的三角生长丘，不算
#define GLOW uGlowC
// 色带：萤石沿着立方体一层层长大，每一层留下自己的颜色。从心到皮：海绿、一线蜜色、青蓝、一道深紫的幻影线、淡丁香、紫、最外一层靛紫
uniform float uFrost, uSoft, uVar, uClear, uTerr, uStep;
uniform float uRimI, uBkL, uBkP, uEdI, uTerrW, uVox, uVoxR, uVoxN, uVoxG, uVoxF, uVoxW, uVoxC, uVoxL, uHiF, uHiA, uShaft, uShaftN, uPrjK, uShaftW, uShaftD, uShaftT; uniform float uCleave, uLus, uDisp, uGemK, uAda, uGrs, uPearl, uSkin, uSkinS, uBandW, uOD, uStriB, uFeat, uGlowL, uVib, uTermL;   // 光泽的种类：金刚光泽、树脂/油脂光泽、底面上的珍珠光泽（不写就是玻璃光泽）
uniform vec3 uDeepL, uMidL, uDeepC, uGlowC, uUVa, uUVb, uUVc, uUVg, uUVh, uBack, uEnv0, uEnv1, uEnv2, uEnv3, uHiT, uLoT, uRimB;
uniform vec3 uHid[4]; uniform float uStri, uStriD, uConch, uEtch, uEtchT, uGem; uniform float uHidA, uFilmK, uFilmH, uFilmR, uCOff, uFilmW, uZAx, uBand, uChord, uIn, uIOR, uPh, uAst, uPl, uLab, uGlowK, uSpk, uVein, uVeinM; uniform vec3 uAxR, uLabN, uGlowCol, uPlA, uPlB, uPlC, uSpkCol, uVeinCol, uLabX;
uniform vec3 uZ[7];
uniform float uWarm, uStain, uAlpha; uniform int uDbg;   // uDbg：调试时一层层关掉看（1 映的环境、2 条纹、4 颜料、8 结构线、16 背面、32 窗、64 表皮）
uniform float uK[5];   // UniAether：0 是晶体（一组晶面），1 是磨圆的矿石球
uniform float uGemC, uGemLo, uGemW, uGemE, uGemD, uGemP, uGemH, uGemHO, uGemF, uGemS, uGemT, uGemG, uGemZ, uGemB, uGemPh, uGemA, uGemX, uGemV, uGemL, uPrjD, uPrjH, uPrjV, uPrjS, uPrjT, uEnh, uEnhW; uniform vec3 uRoot; uniform vec3 uEC; uniform vec4 uEP[14]; uniform vec4 uEB, uEBn, uES[3], uEBs[2], uEBk; uniform sampler2D uScene; uniform float uEnhPass; uniform vec3 uPrj;   // 水胆：第一颗晶体里的液腔（负晶：腔心、最多 14 个腔壁）和里面的气泡（位置和半径；贴壁的方向和压扁多少）
#define Z0 uZ[0]
#define Z1 uZ[1]
#define Z2 uZ[2]
#define Z3 uZ[3]
#define Z4 uZ[4]
#define Z5 uZ[5]
#define Z6 uZ[6]
float zb(float a, float r){ return smoothstep(a - uSoft, a + uSoft, r); }
// 细的色带单独算：光线穿过一层很薄的立方壳，走了多长
float shell(int k, vec3 o, vec3 d, float a, float w){ if (uK[k] > .5) { float bb = dot(o, d), b2 = dot(o, o) - bb * bb; if (b2 >= a * a) return 0.; float c = sqrt(max(1e-4, 1. - b2 / (a * a))); return 2. * min(w / max(c, .06), sqrt(a * a - b2)); }   // 球里的一层薄壳
  float tn = -1e9, tf = 1e9, cn = 1., cf = 1., hn = 1., hf = 1.;
  for (int i = 0; i < M; i++) { vec4 P = uP[k * M + i]; float dn = dot(P.xyz, d), c = P.w * a - dot(P.xyz, o); if (dn < -1e-6) { float t = c / dn; if (t > tn) { tn = t; cn = -dn; hn = P.w; } } else if (dn > 1e-6) { float t = c / dn; if (t < tf) { tf = t; cf = dn; hf = P.w; } } else if (c < 0.) return 0.; }
  if (tn >= tf) return 0.; float half_ = (tf - tn) * .5; return min(hn * w / max(cn, .06), half_) + min(hf * w / max(cf, .06), half_); }
vec3 lines(int k, vec3 o, vec3 d){ float F = uF[k], g = uG[k]; vec3 t = vec3(0.); if (uBand > .5) return t;   // 沿长轴分段的石头没有一圈圈的色壳：不然绿的那段外面裹一层粉、粉的那段里面夹一层绿，两种颜色叠成灰
  if (g >= .36) t += Z1 * shell(k, o, d, .36 * F, .04 * F); if (g >= .62) t += Z3 * shell(k, o, d, .62 * F, .03 * F); if (g >= .78) t += Z3 * .6 * shell(k, o, d, .78 * F, .018 * F); if (g >= .985) t += Z6 * shell(k, o, d, .985 * F, .028 * F); return t; }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y); }
float sand(vec2 p, float sc){ vec2 r = vec2(p.x * .8 + p.y * .6, p.y * .8 - p.x * .6); return (vn(r / sc) - .5) * 1.3 + (hash(floor(p)) - .5) * .55 + (vn(r / (sc * 2.7) + 40.) - .5) * .8; }
vec3 toWorld(vec3 v){ return vec3(v.x, CE * v.y + SE * v.z, -SE * v.y + CE * v.z); }
vec3 toView(vec3 w){ return vec3(w.x, CE * w.y - SE * w.z, SE * w.y + CE * w.z); }
vec3 PN(int k, int i){ return uP[k * M + i].xyz; }
vec3 NRM(int k, int i, vec3 p){ return uK[k] > .5 ? normalize(p) : PN(k, i); }   // 这一点的法线：晶体看是哪个面，球看这一点
vec2 tgradN(vec3 n, vec3 D, vec3 ax, vec3 ay){ float dd = dot(n, D); dd = abs(dd) < 1e-4 ? 1e-4 : dd; return vec2(dot(n, ax), dot(n, ay)) / dd; }
// 这一点在第几层：晶体按自己的晶面一层层往外长，长到最外面是1
float gauge(int k, vec3 p){ if (uK[k] > .5) return length(p); float g = 0.; for (int i = 0; i < M; i++) { vec4 P = uP[k * M + i]; g = max(g, dot(P.xyz, p) / P.w); } return g; }
// 一扇窗映在石头上：边是直的，中间有窗棂。通透的石头靠这种干净利落的反光
float window(vec3 r, vec3 W){ vec3 wu = normalize(cross(vec3(0., 1., 0.), W)), wv = cross(W, wu); float f = dot(r, W); if (f < .2) return 0.; float a = dot(r, wu) / f, b = dot(r, wv) / f;
  return (1. - smoothstep(.30, .312, abs(a))) * (1. - smoothstep(.21, .222, abs(b))) * smoothstep(.01, .02, abs(a - .05)) * smoothstep(.008, .018, abs(b + .03)); }
const vec3 WA = vec3(-.766, .287, .575), WB = vec3(.6247, .3123, .7155);
float gaugeI(int k, vec3 p, out int gi){ float g = 0.; gi = 0; if (uK[k] > .5) return length(p); for (int i = 0; i < M; i++) { vec4 P = uP[k * M + i]; float v = dot(P.xyz, p) / P.w; if (v > g) { g = v; gi = i; } } return g; }
float fhash(vec3 n, float k){ return fract(sin(dot(n, vec3(12.9898, 78.233, 37.719)) + k * 1.7) * 43758.5453); }
// 贝壳状断口的一圈圈弧：rq 是面上离敲击点的位置（像素）。给出第几圈（带小数）、走一像素过几圈、这一段弧留不留
vec3 conchRing(vec2 rq, vec3 nl, float ii){ float rr = length(rq), an = atan(rq.y, rq.x), sc = .8 + .5 * fhash(nl, 53.), w = sqrt(rr * sc) * .8 + (vn(vec2(an * 2.2, rr / 70.) + 3.) - .5) * .22;
  return vec3(w, .8 * sqrt(sc) / (2. * sqrt(max(rr, 1.))), smoothstep(.2, .45, vn(vec2(floor(w) * 1.7, an * 1.6 + ii)))); }
// 解理面上的细台阶：u 是垂直于台阶方向的位置，v 是沿着台阶的位置（像素）。给出台阶的坐标和这一段有没有
vec2 clvStep(float u, float v, float ii){ float w = u / 27. + (vn(vec2(v / 95., 1.3 + ii)) - .5) * .4; return vec2(w, smoothstep(.3, .5, vn(vec2(v / 46., floor(w) * 1.3))) * step(.5, hash(vec2(floor(w), 3.7 + ii)))); }
// 生长扇区：每个晶面往里对着的那一块，颜色深浅和偏向各不一样（有的几乎无色，有的很浓）
vec3 sector(int k, int gi, vec3 sig){ vec3 n = PN(k, gi); float h1 = fhash(n, float(k)), h2 = fract(h1 * 7.13 + .37), m = dot(sig, vec3(.3333)); vec3 alt = h2 < .5 ? uZ[2] : uZ[5]; alt = alt / max(1e-4, dot(alt, vec3(.3333))) * m;
  return mix(sig, alt, .55 * uVar * step(.3, h2)) * mix(1. - .78 * uVar, 1. + .35 * uVar, h1); }
vec2 tgrad(int k, int i, vec3 D, vec3 ax, vec3 ay){ vec3 n = PN(k, i); return vec2(dot(n, ax), dot(n, ay)) / dot(n, D); }
vec3 sigmaAt(float r){ vec3 c = Z0 * (.5 + .5 * smoothstep(.04, .26, r)); c = mix(c, Z2, smoothstep(.36 - uSoft * .6, .36 + uSoft * .6, r)); c = mix(c, Z4, zb(.62, r)); c = mix(c, Z5, zb(.95, r)); return c * 1.0; }
float gG = 0., gN = 0.;   // 宝石通透：溶蚀海蓝宝那一套（看得进去、背面像刻面、里面的棱线、亮的窗）。gG：写明了的（溶蚀海蓝宝、玫瑰水晶，原样不动）；gN：没写的，按每块石头自己有多通透来开，暗下去的地方往它自己的深色走、不发灰
float gAF = -1., gRM = 0.; int gAK = -1; vec3 gDl = vec3(0., 1., 0.), gDw = vec3(0., 1., 0.);
vec3 sigmaAx(float a){ if (uBand > .5) { vec3 c = uZ[0]; for (int i = 1; i < 7; i++) { float e = float(i) / 7.; c = mix(c, uZ[i], smoothstep(e - uBandW, e + uBandW, a)); } return c; } vec3 c = Z0; c = mix(c, Z2, smoothstep(.27, .33, a)); c = mix(c, Z4, smoothstep(.52, .58, a)); c = mix(c, Z5, smoothstep(.78, .84, a)); return c; }
vec3 sigZ(int j, vec3 pp, float rho){ vec3 s0 = sigmaAt(j == gAK ? mix(rho, gRM, uChord) : rho); if (uZAx < .001) return s0; float a = clamp((pp.y / uF[j] - uAxR.x) / (uAxR.y - uAxR.x), 0., 1.); if (j == gAK) a = mix(a, gAF, .72); return mix(s0, sigmaAx(a), uZAx); }
vec3 sigP(int j, vec3 s){ if (gAK < 0 || uPl + uOD < .001) return s; vec3 dl = j == gAK ? gDl : normalize(transpose(uR[j]) * gDw); s *= 1. + uOD * pow(abs(dl.y), 3.); if (uPl < .001) return s; vec3 w = dl * dl;   // 顺着 c 轴看吸收得更多（碧玺的二色性：从顶上往下看几乎是黑绿的）
  w *= w; w /= max(1e-4, w.x + w.y + w.z); return mix(s, w.x * uPlA + w.y * uPlB + w.z * uPlC, uPl); }   // 多色性：顺着晶体三个方向看，吸掉的光不一样
float lineA(float d, float w){ return clamp(w + .9 - d, 0., 1.); }

vec3 lad4(float t, vec3 a, vec3 b, vec3 c, vec3 d){ return t < 1. ? mix(a, b, t) : (t < 2. ? mix(b, c, t - 1.) : mix(c, d, clamp(t - 2., 0., 1.))); }
float lad4f(float t, float a, float b, float c, float d){ return t < 1. ? mix(a, b, t) : (t < 2. ? mix(b, c, t - 1.) : mix(c, d, clamp(t - 2., 0., 1.))); }
float lightOn(vec3 n){ return max(0., dot(n, uL)) + .55 * max(0., dot(n, uLF)); }
// 一个面映出来的环境：从上到下是亮的天、冷的白、一道珍珠粉、灰紫、深靛，左前方还有一块窗光。面是平的，所以整面一起换颜色
vec3 envR(vec3 r){ float u = r.y; vec3 c = uEnv0; c = mix(c, uEnv1, smoothstep(-.42, -.36, u)); c = mix(c, uEnv2, smoothstep(-.02, .04, u)); c = mix(c, uEnv3, smoothstep(.25, .31, u)); c = mix(c, vec3(1., .99, .97), smoothstep(.6, .66, u));
  return mix(c, vec3(1.), smoothstep(.8, .86, dot(r, vec3(-.766, .287, .575)))); }
// 小星闪：四角星落在受光的顶点上。芯是白的，四道细光一长一短，外面一圈很淡的紫、青或粉
vec3 starry(vec3 col, vec2 pix){
  for (int i = 0; i < 8; i++) { vec4 st = uStar[i]; if (st.w < .02) continue; vec2 d = pix - st.xy; float sz = st.z, I = st.w; if (abs(d.x) > sz * 1.3 || abs(d.y) > sz * 1.3) continue;
    d = vec2(.9902 * d.x - .1395 * d.y, .1395 * d.x + .9902 * d.y); float r = length(d), R = sz * (.19 + .12 * I);
    // 四芒星：四个尖，四条往里收的弧边，边是利落的；竖的一对尖长一点，往尖上慢慢淡下去
    vec2 e = abs(vec2(d.x * 1.34, d.y)) / R; float a = pow(e.x, .58) + pow(e.y, .58), star = (1. - smoothstep(.93, 1.02, a)) * (.5 + .5 * exp(-r / (R * .42)));
    vec2 e2 = abs(vec2(d.x + d.y, d.x - d.y)) * .7071 / (R * .3); float star2 = (1. - smoothstep(.9, 1.02, pow(e2.x, .62) + pow(e2.y, .62))) * .8;                 // 中间斜着一颗小的
    vec2 eo = abs(vec2(d.x * 1.34, d.y)) / (R * 1.09); float rim = clamp((1. - smoothstep(.93, 1.02, pow(eo.x, .58) + pow(eo.y, .58))) - (1. - smoothstep(.93, 1.02, a)), 0., 1.);   // 星的外沿一线分出来的颜色
    float core = exp(-r * r / (R * R * .01 + .7)), glow = exp(-r * r / (R * R * .2));
    vec3 aura = mix(mix(vec3(.74, .64, .96), vec3(.54, .86, .86), smoothstep(.25, .5, uHue[i])), vec3(.98, .72, .84), smoothstep(.62, .88, uHue[i])); aura = mix(aura, vec3(.4, .62, 1.), uUV);
    col = mix(col, aura, glow * I * .3); col = mix(col, aura * .45 + .55, rim * I * .55);
    col = mix(col, mix(vec3(1.), vec3(.92, .96, 1.), uUV), clamp(max(star, star2) + core, 0., 1.) * min(1., I * 1.3)); }
  return col;
}
// 一条光线穿过第k颗立方体（在它自己的坐标里算）：从哪个面进、哪个面出
bool box(int k, vec3 o, vec3 d, out float tn, out float tf, out int an, out int af, out vec3 ol, out vec3 dl){
  mat3 Rt = transpose(uR[k]); ol = Rt * (o - uT[k]); dl = Rt * d; float s = uS[k]; tn = -1e9; tf = 1e9; an = 0; af = 0; bool hit = true;
  if (uK[k] > .5) { float b = dot(ol, dl), h = b * b - dot(ol, ol) + s * s; if (h < 0. || s < 1e-4) { tn = 1e9; tf = -1e9; return false; } h = sqrt(h); tn = -b - h; tf = -b + h; return true; }   // 球：光线和球面的两个交点
  for (int i = 0; i < M; i++) { vec4 P = uP[k * M + i]; float dn = dot(P.xyz, dl), c = P.w * s - dot(P.xyz, ol);
    if (dn < -1e-6) { float t = c / dn; if (t > tn) { tn = t; an = i; } } else if (dn > 1e-6) { float t = c / dn; if (t < tf) { tf = t; af = i; } } else if (c < 0.) hit = false; }
  return hit && tf > tn && s > 1e-4;
}
// 落在第i个面上的点，离这个面最近的棱有多少像素；顺便给出沿棱的位置、棱那边是哪个面
float faceEdge(int k, vec3 p, int i, vec3 dl, vec3 ax, vec3 ay, float s, out float along, out int nb){
  if (uK[k] > .5) { along = 0.; nb = i; return 1e9; }   // 球没有棱
  vec3 n = PN(k, i); float dn = dot(n, dl); vec3 px = ax - dl * (dot(n, ax) / dn), py = ay - dl * (dot(n, ay) / dn); float best = 1e9; nb = i;
  for (int j = 0; j < M; j++) { if (j == i) continue; vec4 P = uP[k * M + j]; if (dot(P.xyz, P.xyz) < .5) continue; float g = length(vec2(dot(P.xyz, px), dot(P.xyz, py))); if (g < 1e-6) continue; float dd = (P.w * s - dot(P.xyz, p)) / g; if (dd < best) { best = dd; nb = j; } }
  vec3 e = cross(n, PN(k, nb)); along = dot(p, e / max(1e-6, length(e))); return best;
}
// 全息的淡彩：薄荷、天青、薰衣草、蔷薇、蜜桃，首尾相接
const vec3 HOLO[5] = vec3[5](vec3(.72, .94, .86), vec3(.70, .87, .99), vec3(.84, .79, 1.), vec3(1., .81, .90), vec3(1., .90, .80));
vec3 holo(float h){ h = fract(h) * 5.; int i = int(floor(h)); float f = fract(h); f = f * f * (3. - 2. * f); return mix(HOLO[i], HOLO[(i + 1) % 5], f); }
// 纸和投影：从纸上这一点朝光看，穿过了多厚、什么颜色的晶体
float gPH = 1.;   // 投影里的色相只给直接看到的纸；隔着晶体看纸的时候关掉（晶体自己的样子不动）
void ground(vec2 pix, out vec3 day, out vec3 uvc){
  vec3 G = vec3((pix.x - C.x) / U, 0., (pix.y - C.y) / (U * SE)), gx = vec3(1. / U, 0., 0.), gy = vec3(0., 0., 1. / (U * SE));
  float lo = 1e9, hi = -1e9, din = 0., hd = 1e9; float tn[K]; float tf[K]; vec3 ol[K]; vec3 dl[K]; bool ok[K]; int gA[K]; int gB[K];
  for (int k = 0; k < K; k++) { int an, af; ok[k] = box(k, G, uL, tn[k], tf[k], an, af, ol[k], dl[k]); gA[k] = an; gB[k] = af; if (uS[k] < 1e-4) { ok[k] = false; continue; }
    { vec3 gc = uT[k] - uL * (uT[k].y / uL.y); hd = min(hd, length(vec2((G.x - gc.x) * U, (G.z - gc.z) * U * SE)) - uS[k] * U * 1.2); }
    mat3 Rt = transpose(uR[k]); vec3 ax = Rt * gx, ay = Rt * gy, D = dl[k];
    float dd = (tf[k] - tn[k]) / max(1e-6, length(tgradN(NRM(k, an, ol[k] + tn[k] * D), D, ax, ay) - tgradN(NRM(k, af, ol[k] + tf[k] * D), D, ax, ay)));
    if (ok[k] && tf[k] > 0.) { din = max(din, dd); lo = min(lo, max(tn[k], 0.)); hi = max(hi, tf[k]); } else ok[k] = false; }
  vec3 tau = vec3(0.); float gIn = 0., gGr = 0.;
  if (hi > lo) { float dt = (hi - lo) / 8.; for (int q = 0; q < 8; q++) { float t = lo + (float(q) + .5) * dt; for (int k = 0; k < K; k++) { if (ok[k] && t >= tn[k] && t <= tf[k]) { vec3 p = ol[k] + t * dl[k]; int gi; float rho = gaugeI(k, p, gi) / uF[k]; gIn += 1.; if (rho <= uG[k]) { gGr += 1.; tau += sector(k, gi, sigP(k, sigZ(k, p, rho))) * dt; break; } } } } }   // 还没长到的地方不吸收
  float lf = vn(pix / 150.) - .5, fib = hash(floor(pix)) - .5, m = smoothstep(0., 2.6, din), ring = m * (1. - smoothstep(3., 10., din)), core = smoothstep(.3, .95, din / (U * .5)) * .7, wash = 1. + (vn(pix / 46.) - .5) * .16;
  for (int k = 0; k < K; k++) { if (ok[k]) tau += lines(k, ol[k], dl[k]); }
  float pK = mix(1., uPrjK, gPH); tau *= pK; ring *= pK;   // prjK：纸上直接看到的投影淡一些（隔着晶体看到的不变）
  vec3 S = .44 + .56 * pow(exp(-tau * .8 / (1. + tau * .3)), vec3(wash)); S += ((1. - (1. - S) * .2) - S) * core; S *= 1. - .1 * ring; S *= 1. - .02 * (vn(pix / 1.7) - .5);
  { float gU = (uGem > -.5 || ETB * step(.001, uEtch) > .5) ? 0. : uGemK * smoothstep(.86, .97, uClear) * (1. - smoothstep(.05, .24, uFrost)) * smoothstep(.35, .7, uIn);   // 通透的宝石料：投在纸上的光带着它自己的颜色，浓一些；中间是聚过来的一道亮
    if (gU > .001) { vec3 Tn = pow(exp(-tau * 1.35 / (1. + tau * .3)), vec3(wash)), S2 = .24 + .76 * Tn; S2 += ((1. - (1. - S2) * .4) - S2) * core; S2 *= 1. - .08 * ring; S2 *= 1. - .02 * (vn(pix / 1.7) - .5); S = mix(S, S2, gU); } }
  if (uEnh > .001 && ok[0]) { float s = uS[0]; vec3 De = dl[0], pe = ol[0] - uEC * s; float ta = -1e9, tb = 1e9; bool hE = true;   // 水胆在纸上的投影：水腔那一块更亮，气泡是里面一个带亮心的小圈
    for (int j = 0; j < 14; j++) { vec4 P = uEP[j]; if (dot(P.xyz, P.xyz) < .5) continue; float dn = dot(P.xyz, De), c = P.w * s - dot(P.xyz, pe); if (dn < -1e-6) ta = max(ta, c / dn); else if (dn > 1e-6) tb = min(tb, c / dn); else if (c < 0.) hE = false; }
    if (hE && tb > ta) { float w = clamp((tb - ta) / (.3 * s), 0., 1.) * uEnh * uSet; S += (1. - S) * .5 * w;
      float Rb = uEB.w * s; vec3 oc2 = pe - uEB.xyz * s; float B2 = dot(oc2, De), bq = sqrt(max(0., dot(oc2, oc2) - B2 * B2)) / Rb;
      if (bq < 1.) { float cov = clamp((1. - bq) * Rb * U, 0., 1.) * uEnh * uSet; float fine = step(.001, uPrjD); S *= mix(vec3(1.), mix(vec3(.8, .84, .95), vec3(.84, .89, .97), fine), smoothstep(mix(.45, .68, fine), mix(.8, .93, fine), bq) * cov); S += (1. - S) * .7 * (1. - smoothstep(.1, mix(.55, .42, fine), bq)) * cov; if (fine > .5) S += (vec3(1.05) - S) * .5 * exp(-pow((bq - .5) / .09, 2.)) * cov * step(0., B2 * 0. + oc2.x * 0. + 1.) * smoothstep(-.2, .6, dot(normalize(oc2 - De * B2 + 1e-6), normalize(vec3(.6, 0., .5)))); } } }
  if (uGemC > .001) { float cK = smoothstep(.12, .5, core);   // 无色的料：纸上的投影不是白的。边上一圈它自己浅浅的影子，中间是聚过来的光，比纸还亮一点；影子和光交界的地方分出一线淡彩
    vec3 shd = mix(uPrj, vec3(1.045, 1.045, 1.035), cK); shd *= mix(vec3(1.), holo(din / 70. + pix.x / 260.) * 1.1, .3 * (1. - cK) * smoothstep(4., 16., din)); S *= mix(vec3(1.), shd, min(1., uGemC));
    if (uPrjD > .001) { float nL = 0., cau = 0., drk = 0., fct = 0., hAc = 0., vK = 1.; for (int k = 0; k < K; k++) { if (!ok[k]) continue; nL += 1.; mat3 Rt = transpose(uR[k]); vec3 ax = Rt * gx, ay = Rt * gy; float al_; int nb_;   // 投影里的细处：光穿过的是一颗有面的晶体，不是一块板。每一对「进的面、出的面」落下一小片深浅略不同的光；面和面交界的地方聚成一线细亮，旁边一线很淡的暗；几颗晶体的投影叠着的地方深一点；离纸越高的那一段（晶尖的投影）越虚、越淡
        float e1 = faceEdge(k, ol[k] + tn[k] * dl[k], gA[k], dl[k], ax, ay, uS[k], al_, nb_), e2 = faceEdge(k, ol[k] + tf[k] * dl[k], gB[k], dl[k], ax, ay, uS[k], al_, nb_), eM = min(e1, e2);
        cau = max(cau, exp(-eM * eM / 1.4)); drk = max(drk, exp(-(eM - 2.6) * (eM - 2.6) / 2.2)); fct += fhash(vec3(float(gA[k]) * 1.7, float(gB[k]) * 2.3, float(k) + .5), 7.) - .5; hAc += fhash(vec3(float(gA[k]) * 2.9, float(gB[k]) * 1.3, float(k) + 3.5), 13.) - .5;
        if (uPrjV > .001) { vec3 n1 = normalize(NRM(k, gA[k], ol[k] + tn[k] * dl[k])), n2 = normalize(NRM(k, gB[k], ol[k] + tf[k] * dl[k])), Dn = normalize(dl[k]); vK = min(vK, mix(.16, 1., smoothstep(.3, .95, -dot(n1, n2))) * smoothstep(.06, .5, min(abs(dot(n1, Dn)), abs(dot(n2, Dn))))); } }   // 虚实：光从一对几乎平行的面直着穿过去的那几片是「实」的；从一对斜着的面穿过去，光被折走了，那几片是「虚」的。面朝光越正越实，所以晶体一转，虚实跟着变
      float far = smoothstep(1.4, 5.4, lo), nr = 1. - .55 * far, inK = smoothstep(2., 7., din) * uPrjD;
      vec3 Sb = S; S *= 1. + fct * .075 * nr * inK; S *= 1. - .028 * max(0., nL - 1.) * inK; S *= 1. - .035 * drk * nr * inK; S += (vec3(1.06, 1.06, 1.05) - S) * cau * .55 * nr * inK;
      vec3 hM = vec3(1.); if (uPrjH * gPH > .001) { float hh = .04 + lo * .125 + hAc / max(1., nL) * .24 + (vn(pix / 120.) - .5) * .16; vec3 hc = holo(hh); hc /= dot(hc, vec3(.3, .55, .15));   // 投影里的色相变化：从晶体脚下到晶尖的投影，薄荷、天青、薰衣草、蔷薇慢慢走过去；每一小片（进的面、出的面）偏一点；纸上再有一点很慢的游移。只转色相，深浅不动
        hM = mix(vec3(1.), hc, min(1., uPrjH * .42) * smoothstep(1., 6., din) * mix(1., .4, cK)); S *= hM; Sb *= hM; }
      if (uPrjV > .001) { float pv = min(1., uPrjV), sol = vK * mix(1., .6, far);   // 虚的那几片：退回到接近纸色，只留一层很淡的影和色，没有面的线；实的那几片：原样，再亮一线。离纸越高（晶尖的投影）边越软
        vec3 veil = mix(mix(vec3(1.), Sb, .36), mix(vec3(1.), uPrj, .5) * mix(vec3(1.), hM, 1.5), uPrjT), hard = S + (vec3(1.055, 1.055, 1.05) - S) * .2 * (1. - far); S = mix(S, mix(veil, hard, sol), pv);
        m = smoothstep(0., 2.6 + uPrjS * 14. * far, din) * (uSet > .999 ? 1. : smoothstep(0., .45, gIn > 0. ? gGr / gIn : 1.) * mix(.35, 1., uSet)); }   // 出场时：只有已经长出来的那一段才有投影；玻璃定下来以前只有三成多的深浅
      S = mix(vec3(1.), S, mix(1., .5, far * uPrjD)); } }
  float halo = exp(-max(hd, 0.) / 30.) * (1. - m);
  day = PAPER * (1. + lf * .018 + fib * .014) * mix(vec3(1.), S, m * uProj) * (1. - vec3(.05, .04, .025) * halo * uProj);
  float mu = smoothstep(0., 13., din), hu = exp(-max(hd, 0.) / 30.);                                                       // 紫外灯下还是那块投影，边缘往里羽化一点，和外面那圈柔光接上
  uvc = NIGHT * (1. + lf * .16 + fib * .05) + uUVg * mix(hu * .4, .62, mu) * .42 * uProj;
}
// UniAether：最后一步。星闪、白炽灯的暖、低品相的污渍、透明背景（预乘 alpha）
vec3 blob(vec2 pix, vec2 at, vec2 r, vec3 c, float k){ float d = length((pix - at) / r); return mix(vec3(1.), c, k * clamp(1. - d / .7, 0., 1.)); }
vec3 stainAt(vec2 pix){ vec3 m = blob(pix, vec2(334.4, 312.), vec2(79.2, 72.8), vec3(.784, .761, .847), .85) * blob(pix, vec2(510.4, 468.), vec2(61.6, 93.6), vec3(.745, .722, .816), .8)
  * blob(pix, vec2(404.8, 603.2), vec2(96.8, 62.4), vec3(.808, .788, .871), .85) * blob(pix, vec2(264., 520.), vec2(44., 52.), vec3(.769, .745, .839), .8); return mix(vec3(1.), m, uStain); }
vec4 finish(vec3 c, vec2 pix, float a){
  vec3 s = starry(c, pix), glint = max(s - c, vec3(0.));
  if (uWarm > .001) { float r = length((pix - vec2(440., 437.)) / 560.); vec3 w = mix(vec3(1., .941, .871), vec3(1., .851, .706), smoothstep(0., .62, r)); w = mix(w, vec3(.984, .812, .651), smoothstep(.62, 1., r)); s *= mix(vec3(1.), w, .5 * uWarm); }
  if (uStain > .001) s *= stainAt(pix);
  if (uAlpha > .5) { float ga = clamp(max(glint.r, max(glint.g, glint.b)), 0., 1.); return vec4(min(s, vec3(1.)) * a + glint * (1. - a), clamp(a + ga * (1. - a), 0., 1.)); }
  return vec4(s, 1.); }
float aaLine(float f, float wid, float fw) {   // 一道细棱：f=0 处最亮，到 wid 淡完。fw：一个像素占一道的多少。线边按一个像素抹平；比一个像素还细时变宽、变淡，平均亮度不变
  float a = max(fw, 1e-4), w = max(wid, a), v = (1. - smoothstep(0., w, f)) * smoothstep(-a * .5, a * .5, f) + 1. - smoothstep(-a * .5, a * .5, 1. - f);
  return min(v, 1.) * wid / w;
}
vec3 deepC(vec3 c, float a){ return pow(max(c, vec3(.002)), vec3(1. + a)); }   // 更深更浓：像光在石头里多走了一段。浅色几乎不变，有颜色的地方变深、变纯，不会变灰
vec3 liftC(vec3 c, float a){ float v = max(c.r, max(c.g, c.b)); return c * mix(1., clamp(.96 / max(v, .05), 1., 1.4), a); }   // 更亮但不发白：三个通道按同一个比例提亮，颜色还在
// 水胆里的那一团气。它是软的：一颗会拉长、会晃的椭球，后面拖着两小颗（走得快才离开，停下来就并回去）；再被水腔的壁「切」出来——贴着壁的地方是平的，中间留一层薄薄的水膜，转角是圆的。所以它走到哪儿，边就跟着那儿的腔壁变
float sminE(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float enhBub(vec3 x, float s){
  vec3 q = x - uEB.xyz * s, a = uEBn.xyz; float e = uEBn.w, ie = inversesqrt(e), al = dot(q, a); vec3 qs = (q - a * al) / ie + a * (al / e);
  float d = (length(qs) - uEB.w * s) * min(e, ie);
  for (int g = 0; g < 2; g++) { vec4 S = uEBs[g]; if (S.w > 1e-4) d = sminE(d, length(x - S.xyz * s) - S.w * s, .07 * s); }
  float w = -1e9, kc = uEBk.y * s; for (int j = 0; j < 14; j++) { vec4 P = uEP[j]; if (dot(P.xyz, P.xyz) < .5) continue; w = -sminE(-w, -(dot(P.xyz, x) - P.w * s), kc * .6); }
  return -sminE(-d, -(w + uEBk.x * s), kc); }
vec3 enhBubN(vec3 x, float s){ const vec2 e = vec2(1., -1.); float h = .004 * s; return normalize(e.xyy * enhBub(x + e.xyy * h, s) + e.yyx * enhBub(x + e.yyx * h, s) + e.yxy * enhBub(x + e.yxy * h, s) + e.xxx * enhBub(x + e.xxx * h, s)); }
// 水腔里的一点，在「没有气泡的那张画面」上是什么颜色（气泡折射的就是它）
vec3 enhScene(vec3 xl, float s, int k, vec3 fb){ vec3 v = toView(uT[k] + uR[k] * (xl + uEC * s)); vec2 sp = vec2(C.x + v.x * U, C.y - v.y * U); if (uZm != 0.) sp = ZC + (sp - ZC) * (1. + uZm); vec2 uv = vec2(sp.x * uQ / uRes.x, 1. - sp.y * uQ / uRes.y); vec4 c = texture(uScene, clamp(uv, .002, .998)); return c.a > .98 ? c.rgb : fb; }
vec3 gemShade(vec3 c, float f, vec3 bt){   // 刻面一块亮一块暗：暗的那块颜色更浓、偏向背面的冷色，不是蒙一层灰；亮的那块透着光
  if (f < 1.) { float a = 1. - f; return deepC(c, a * 1.3) * (1. - .08 * a); }   // 暗的那块：像光在石头里多走了一段，颜色更深更浓（不乘灰）
  return liftC(c, min(1., (f - 1.) * 2.2)); }
void main(){
  vec2 pix = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uQ; if (uZm != 0.) pix = ZC + (pix - ZC) / (1. + uZm);
  vec2 wv = (vec2(vn(pix / 52.), vn(pix / 52. + vec2(31., 7.))) - .5) * 2.4;            // 棱线轻轻晃一点，像手画的
  float x = (pix.x + wv.x - C.x) / U, y = -(pix.y + wv.y - C.y) / U;
  vec3 o = toWorld(vec3(x, y, 0.)), d = vec3(0., -SE, -CE), dox = vec3(1. / U, 0., 0.), doy = toWorld(vec3(0., -1. / U, 0.)), LV = toView(uL);
  float TN[K]; float TF[K]; vec3 OL[K]; vec3 DL[K]; vec3 AX[K]; vec3 AY[K]; bool OK[K]; int AN[K]; int AF[K]; float SD[K];
  int near = -1; float tn = 1e9, tfar = -1e9, dOut = 1e9;   // dOut：离最近一颗晶体大概还有多少像素（紫外灯下的光晕用）
  for (int k = 0; k < K; k++) { OK[k] = box(k, o, d, TN[k], TF[k], AN[k], AF[k], OL[k], DL[k]); mat3 Rt = transpose(uR[k]); AX[k] = Rt * dox; AY[k] = Rt * doy;
    vec3 D = DL[k]; int an = AN[k], af = AF[k];
    SD[k] = (TF[k] - TN[k]) / max(1e-6, length(tgradN(NRM(k, an, OL[k] + TN[k] * D), D, AX[k], AY[k]) - tgradN(NRM(k, af, OL[k] + TF[k] * D), D, AX[k], AY[k])));
    if (uS[k] < 1e-4) { OK[k] = false; continue; }
    { vec3 pc = OL[k] - DL[k] * dot(OL[k], DL[k]); dOut = min(dOut, (gauge(k, pc) - uS[k]) * U * .66); }
    if (OK[k]) { if (TN[k] < tn) { tn = TN[k]; near = k; } tfar = max(tfar, TF[k]); } }
  vec3 day, uvc;
  if (near < 0) { ground(pix, day, uvc); float g = exp(-max(dOut, 0.) / 24.); uvc += uUVh * g * g * .62 * uProj; if (uGlowK > .001) { float hg = exp(-max(dOut, 0.) / 38.) * uGlowK * (.9 + .1 * sin(uTime * 1.1)); day = mix(day, day * (1. - .1 * hg) + uGlowCol * .2 * hg, hg); } outC = finish(mix(day, uvc, uUV), pix, 0.); return; }
  int k = near, i = AN[k]; float s = uS[k]; vec3 Dl = DL[k], p = OL[k] + tn * Dl;
  gG = max(ETB * step(.001, uEtch), max(uGem, 0.)); gN = (uGem > -.5 || gG > .5) ? 0. : uGemK * smoothstep(.86, .97, uClear) * (1. - smoothstep(.05, .24, uFrost)) * smoothstep(.35, .7, uIn) * (1. - uK[k]);   // 没写 gem 的：越清透、越不雾、里面看得越深，开得越多（球不开）
  vec3 gBT = uBack / max(.05, max(uBack.r, max(uBack.g, uBack.b)));   // 暗下去的刻面往哪个颜色走：背面的那种冷一点的同色
  vec3 nw = uR[k] * NRM(k, i, p), nv = toView(nw); float th = tfar - tn;

  gPH = 0.; ground(pix + vec2(-nv.x, nv.y) * .1 * th * U * uSet, day, uvc); gPH = 1.; gAK = k; gAF = clamp(((OL[k].y + (tn + th * .5) * Dl.y) / uF[k] - uAxR.x) / (uAxR.y - uAxR.x), 0., 1.); gRM = gauge(k, OL[k] + (tn + th * .5) * Dl) / uF[k]; { vec3 rr = refract(Dl, NRM(k, i, p), 1. / max(uIOR, 1.01)); gDl = dot(rr, rr) > .5 ? normalize(rr) : normalize(Dl); gDw = normalize(uR[k] * gDl); }   // 多色性按折进去以后的方向算：不同的面透出不同的颜色                           // 折射：隔着这个面看，后面的纸和投影挪开一点
  vec3 tau = vec3(0.); float len = 0., fg = 0., dt = th / 16., jit = hash(floor(pix * uQ) + 7.3), flu = 0.;                              // 体色：顺着视线一段段吸收（中心绿、外圈紫）；只算已经长出来的那部分
  for (int q = 0; q < 16; q++) { float t = tn + (float(q) + .3 + .4 * jit) * dt; bool grown = false; float din2 = 0., dout2 = 1e9; vec3 sg2 = vec3(0.);
    for (int j = 0; j < K; j++) { if (OK[j] && t >= TN[j] && t <= TF[j]) { vec3 pp = OL[j] + t * DL[j]; int gi; float rho = gaugeI(j, pp, gi) / uF[j];
        if (rho <= uG[j]) { if (!grown) sg2 = sector(j, gi, sigP(j, sigZ(j, pp, rho))); grown = true; din2 = max(din2, (uG[j] - rho) * uF[j]); } else dout2 = min(dout2, (rho - uG[j]) * uF[j]); } }
    if (grown) { tau += sg2 * dt; len += dt; flu += dot(sg2, vec3(.3333)) * dt; } float sd = grown ? din2 : dout2; fg += exp(-sd * sd / .0018) * dt; }
  for (int j = 0; j < K; j++) { if (OK[j]) tau += lines(j, OL[j], DL[j]); }
  day *= exp(-tau / (1. + tau * CAP)); { vec3 hu1 = day / max(.001, max(day.r, max(day.g, day.b))); float lr = len / max(s, 1e-3), core = smoothstep(.2, .7, lr) * (1. - smoothstep(1., 2.4, lr)); day = mix(day, mix(min(vec3(1.), day * 1.2 + hu1 * .05), liftC(day, .55), gN), core * mix(.42, .64, max(gG, gN)) * (1. + .25 * gN) * uSet * float((uDbg & 4096) == 0)); }   // 透光：光穿过的地方亮起来，带着石头自己的颜色 if (uGlowK > .001) { float gk = (1. - exp(-len * 1.3)) * uGlowK * (.93 + .07 * sin(uTime * 1.1)); day = mix(day, day * .55 + uGlowCol * .62, gk * .55 * uSet); day += uGlowCol * gk * gk * .16 * uSet; }                                                       // 路很长的地方（贴着外圈看过去）不让它一直深下去
  if (uGlowK > 1.001) { float nk = min(1., uGlowK - 1.), lr2 = len / max(s, 1e-3), cr2 = smoothstep(.15, .6, lr2) * (1. - smoothstep(1.2, 2.6, lr2));   // 霓虹（帕拉伊巴）：像里面亮着灯，光走得多的地方透出一层电光蓝
    day = mix(day, uGlowCol * (.82 + .3 * cr2), nk * (.22 + .42 * cr2) * uSet); day = max(day, uGlowCol * nk * .32 * uSet); }
  if (gN > .001) { float vG = max(day.r, max(day.g, day.b)); vec3 hG = day / max(.001, vG); float gk = (1. - exp(-len * 1.5)) * gN * uGlowL; day = mix(day, hG * mix(vG, 1., .5), gk * uSet); }   // 通透的宝石料：光走得多的地方透出它自己的颜色，更亮也更纯
  { float fx_ = len * .3 + flu * 2.4, e1 = 1. - exp(-1.1 * fx_), e2 = 1. - exp(-.28 * fx_); vec3 gc = mix(uUVa, uUVb, e1); gc = mix(gc, uUVc, e2 * e2 * .8); uvc = uvc * .5 + gc * (.22 + .85 * e1); }
  { float gl = min(.6, fg * 1.3) * (1. - uSet); day = mix(day, vec3(.9, 1., .96), gl); uvc += vec3(.3, .5, .9) * gl; }                // 正在长的那一层微微发亮
  int m1 = AF[k], m2 = AF[k]; float tirK = 0., inE = 1e9, inE2 = 1e9, inL = 0.;
  vec3 vxC = vec3(0.); float vxA = 0., shA = 0.;   // 阶梯幻影的颜色和浓淡，留着在表面那几层之后再叠一次（voxL）
  if (uIn > .001 && uK[k] < .5) { vec3 nF = PN(k, i), Dr = refract(Dl, nF, 1. / uIOR); if (dot(Dr, Dr) < .5) Dr = Dl;   // 光进石头时拐个弯：透过每个正面，看到的是被折过的、另一组背面
    float t1 = 1e9; for (int j = 0; j < M; j++) { vec4 P = uP[k * M + j]; float dn = dot(P.xyz, Dr); if (dn > 1e-5) { float t = (P.w * s - dot(P.xyz, p)) / dn; if (t < t1) { t1 = t; m1 = j; } } }
    vec3 q1 = p + t1 * Dr, n1 = PN(k, m1); float c1 = dot(Dr, n1); tirK = smoothstep(.85, 1.15, uIOR * uIOR * (1. - c1 * c1));   // 角度太斜出不去：整个反射回石头里（全反射）
    vec3 Dr2 = reflect(Dr, n1); float t2 = 1e9; for (int j = 0; j < M; j++) { if (j == m1) continue; vec4 P = uP[k * M + j]; float dn = dot(P.xyz, Dr2); if (dn > 1e-5) { float t = (P.w * s - dot(P.xyz, q1)) / dn; if (t < t2) { t2 = t; m2 = j; } } }
    vec3 q2 = q1 + min(t2, 4. * s) * Dr2;
    for (int j = 0; j < M; j++) { vec4 P = uP[k * M + j]; if (dot(P.xyz, P.xyz) < .5) continue; if (j != m1) inE = min(inE, (P.w * s - dot(P.xyz, q1)) * U * .9); if (j != m2) inE2 = min(inE2, (P.w * s - dot(P.xyz, q2)) * U * .9); }
    float thK = TF[k] - TN[k]; inL = t1 + tirK * min(t2, 3. * s); vec3 sg = tau / max(len, 1e-3); float ext = clamp(inL - thK, -.6 * thK, 1.3 * s);
    day *= mix(vec3(1.), exp(-sg * ext / (1. + sg * max(ext, 0.) * CAP)), uIn * uSet);                       // 路走得长的那几块颜色更浓，短的更透
    vec3 o2 = refract(Dr2, -PN(k, m2), uIOR); if (dot(o2, o2) < .5) o2 = reflect(Dr2, PN(k, m2)); vec3 ow = uR[k] * o2;
    vec3 e2 = envR(ow); float sp = pow(max(0., dot(ow, uL)), 6.), lum = dot(day, vec3(.3, .55, .15)), body = max(.04, max(day.r, max(day.g, day.b)));
    vec3 refl = (e2 * (.78 + .5 * sp) + sp * .35) * (day / body) * mix(1., lum / body + .25, .5);             // 反射回来的那几块：带着这块石头的颜色，映着周围的光
    if (gN > .001) refl = mix(refl, deepC(day, .35) * (.98 + .2 * sp) + sp * .08, gN);   // 通透的宝石料：里面反光的那几块映的是它自己深一点的颜色，不映周围的灰（不然细长的晶体上会出一条灰黑的竖带）
    vec3 dayR0 = day; day = mix(day, refl, tirK * uIn * .7 * (1. - .6 * uGlowK) * uSet);   // dayR0：反光之前的颜色。无色的料（gemC）里面反光的那几块不去映周围的蓝紫，不然整颗蒙一层；它的颜色全由下面 gemC 那一段给
    float hq = fhash(PN(k, m1) + 1.7 * PN(k, m2), float(k) + 2.), st4 = floor(hq * 4.) / 3.; vec3 dayG = mix(day, dayR0, min(1., uGemC) * .8); day *= mix(1., mix(.82 + .36 * st4, .5 + .92 * st4, gG), uIn * .7 * (1. - .5 * uGlowK) * (1. - gN) * uSet * float((uDbg & 512) == 0));   // 每一小块一档明暗，像一格一格的
    day *= mix(1., .62 + .52 * smoothstep(2., 48., inE) + .1 * smoothstep(0., 3. * s, t1), gG * uIn * uSet);   // 溶蚀海蓝宝：透过去的每一块背面像宝石的一个刻面——中间亮、靠棱的地方暗一圈，越深的那块越亮一点
    float rootK = 0.; if (uGemC > .001) {   // 无色的料（水胆水晶）：不乘灰。正对着我们的那块背面是透的、亮的（后面就是纸的白）；斜的那几块才分深浅，一块一档；里面全反射的那几块像小镜子，再深一点。深的地方往它自己那种冷的深色里调，像水彩里一笔淡墨；每一块的冷色略有不同（偏紫、偏冰青、偏藕），像映着周围
      float ob = smoothstep(.93, .55, c1), lv = mix(uGemW, mix(uGemLo, 1.15, st4), ob), rimE = 1. - smoothstep(2., 40., inE), rim2 = 1. - smoothstep(2., 90., inE), hv = fract(hq * 7.31);   // 正对着的那块背面不再是纸的白（uGemW），它也有一点自己的颜色：这颗石头要有「体」
      vec2 pvC = toView(uR[k] * ((p + q1) * .5)).xy / (s * 1.3); float ayC = clamp(((p.y + q1.y) * .5 / s - uAxR.x) / (uAxR.y - uAxR.x), 0., 1.), dpC = (1. - smoothstep(0., .6, ayC)) * uGemD, bF_ = lightOn(nw);   // 越往底越深；每块背面靠棱的一圈深一点（宽宽的一圈，不是一条线）
      float fC = mix(1., lv, uIn * .85 * uSet) * (1. - (.08 * rimE + .1 * rim2) * gG * uIn * uSet) * mix(1., .88, tirK * uSet) * (1. - dpC * uSet);
      float gT = smoothstep(-.3, .6, dot(pvC, vec2(.6, -.8))), shF = 1. - smoothstep(.1, .5, bF_); fC *= 1. - uGemF * shF * (1. - uGemG * gT) * uSet;   // 面的明暗：背着光的那几个面，整面深一档；光从左后上方穿过整颗石头，在背光面远离光的那一头聚起来，所以这几个面上头深、往下往右慢慢透亮（玻璃和水都是这样）
      if (fC < 1.) fC = mix(fC, 1., .3 * smoothstep(.42, .8, bF_) * uSet);   // 受光的面浅一些
      vec3 sC = hv < .5 ? DEEP : (hv < .82 ? vec3(DEEP.r * .94, mix(DEEP.g, DEEP.b, .45), DEEP.b * .98) : vec3(mix(DEEP.r, DEEP.b, .3), DEEP.g * .99, DEEP.b * .99));
      float hF = .8 * dot(uR[k] * PN(k, m1), vec3(.37, .21, .29)) + .4 * tirK * dot(uR[k] * PN(k, m2), vec3(-.2, .3, .25)) + .04 * hq + .42 * dot(pvC, vec2(.5, .85)) + uGemHO; vec3 hC = holo(hF);   // 全息的淡彩：每一块背面按它朝哪边取一种颜色，晶体一转颜色就流过去；同一块里面也慢慢地过渡
      if (uGemH > .001) sC = mix(sC, hC * mix(1., .76, clamp((1. - fC) * 1.3, 0., 1.)), uGemH);
      vec3 cC = fC < 1. ? mix(dayG, sC * (.9 + .2 * dayG), clamp(pow(1. - fC, 2.) * 2.4 * uGemC, 0., .9)) : liftC(dayG, min(1., (fC - 1.) * 2.2));   // 浅的那些只带一点颜色，深的那几块才真的深：大片干净，少数几处重
      if (uGemH > .001) cC = mix(cC, cC * mix(vec3(1.), hC, .6), (.07 + .3 * ob) * uGemH * uSet);   // 亮的那几块和正面的窗也带一层极淡的彩，像极光
      cC = mix(cC, liftC(cC, .55), uGemG * shF * smoothstep(.45, 1., gT) * .5 * uSet);
      if (uGemL > .001) { float selL = step(.52, fract(hq * 5.77 + .13)), grL = smoothstep(-.5, .7, dot(pvC, normalize(vec2(fract(hq * 3.1) - .5, fract(hq * 9.7) - .5) + 1e-4)));   // 精致的亮面（里面的）：背面的小块里挑出几块当小镜子，映着天光，是亮的；每一块自己从一头亮到另一头。背光的面上才明显，白的面上几乎看不出来。它的边就是小块的边，所以是齐的
        cC = mix(cC, vec3(1., .998, .995), selL * (.14 + .5 * shF) * mix(.35, 1., grL) * smoothstep(1., 5., inE) * uGemL * uSet); }
      if (uGemA > .001) { vec3 wA = uT[k] + uR[k] * p + nw * .004; float shA = 0.; for (int jA = 0; jA < 5; jA++) { if (jA == k || uS[jA] < 1e-4) continue; float tnA, tfA; int a1A, a2A; vec3 o1A, d1A;   // 晶体和晶体之间：这一处朝灯看过去，被旁边那颗挡住多厚，就暗多少。透明的东西影子很淡，只是往冰色里深一点；可是有了它，前后才分得开
          if (box(jA, wA, uL, tnA, tfA, a1A, a2A, o1A, d1A) && tfA > 0.) shA += .6 * smoothstep(0., .45, tfA - max(tnA, 0.)); if (box(jA, wA, uLF, tnA, tfA, a1A, a2A, o1A, d1A) && tfA > 0.) shA += .3 * smoothstep(0., .9, tfA - max(tnA, 0.)) * (1. - .7 * float(k == 0) * uEnh); }
        cC = mix(cC, DEEP * (.9 + .2 * cC), min(1., shA) * uGemA * .42 * uSet); }
      if (uGemB > .001) { vec3 nB1 = normalize(PN(k, m1)); float sdB = 1. - smoothstep(.2, .45, abs(nB1.y)), yb = q1.y / s, wB = yb * 8. + (vn(vec2(yb * 2.1 + float(m1) * 3.1, float(k) * 1.7)) - .5) * 1.4, fB = fract(wB), hB = fract(sin(floor(wB) * 17.31 + float(m1) * 5.3 + float(k) * 2.9) * 43758.5), gB = smoothstep(.3, .6, vn(vec2(dot(q1, vec3(1.3, 0., .9)) / s * 1.8 + floor(wB) * 3.7, float(m1) * 2.3)));   // 背面自己的横纹，隔着整颗石头看过去：比正面的软、冷、稀，转动时和正面的纹错开，这才有前后两层
        float lB = (1. - smoothstep(.02, .1, abs(fB - .5))) * step(.4, hB) * gB * sdB, lB2 = (1. - smoothstep(.01, .06, abs(fB - .62))) * step(.4, hB) * gB * sdB;
        cC = mix(cC, mix(DEEP, vec3(1.), .45), lB * .3 * uGemB * uSet); cC = mix(cC, vec3(1., .998, .995), lB2 * .28 * uGemB * uSet); }
      day = mix(day, cC, min(1., uGemC));
      if (uRoot.z > .001 && uK[k] < .5) { vec3 wS = uT[k] + uR[k] * p, wM = uT[k] + uR[k] * ((p + q1) * .5); vec2 qR = toView(wS).xy; float clR = vn(qR * vec2(2.3, 1.2) + float(k) * 3.1) * .6 + vn(qR * vec2(6., 2.6) + 7.3) * .4, wsp = vn(vec2(qR.x * 9. + float(k) * 5., qR.y * 1.4)) * .6 + vn(vec2(qR.x * 21., qR.y * 2.2 + 3.)) * .4;   // 根部的奶白：天然水晶靠近母岩的那一段常是雾的，往上才清。雾的边界不齐，像一缕缕往上飘的纱
        float rK = 1. - smoothstep(uRoot.x, uRoot.y, mix(wS.y, wM.y, .6) + (clR - .5) * .55 + (wsp - .5) * .3); float clF = vn(qR * vec2(13., 8.) + 2.7) * .55 + vn(qR * vec2(31., 19.) + 9.1) * .45; vec3 milk = mix(mix(DEEP, vec3(1.), .6), vec3(1., .998, .995), smoothstep(.02, .6, bF_)) * (.9 + .07 * wsp + .09 * clF) * mix(vec3(.985, .992, 1.01), vec3(1.), clR);
        rootK = rK * (.55 + .45 * clR) * uRoot.z * uSet; day = mix(day, milk, rootK); }
      if (uGemPh > .001 && uK[k] < .5) { for (int gP = 0; gP < 3; gP++) { float dP = gP == 0 ? 1.09 : (gP == 1 ? 1.27 : 1.45), kP = gP == 0 ? 1. : (gP == 1 ? .78 : .58), eP = .085;   // 幻影：晶体长到一半停过几次，每次的晶尖上落了一层极细的尘，之后又接着长，里面就留着几个更早的自己。画的是贴着旧晶面的一薄层雾（光线在这一薄层里走了多长，就有多浓：斜着穿过的地方浓，正对着的地方几乎没有），再加一道很轻的棱
          float aN = -1e9, aF = 1e9, bN = -1e9, bF = 1e9; for (int jP = 6; jP < 12; jP++) { vec4 PP = uP[k * M + jP]; float dnP = dot(PP.xyz, Dr), cA = (PP.w - dP) * s - dot(PP.xyz, p), cB = cA - eP * s;
            if (dnP < -1e-5) { aN = max(aN, cA / dnP); bN = max(bN, cB / dnP); } else if (dnP > 1e-5) { aF = min(aF, cA / dnP); bF = min(bF, cB / dnP); } else { if (cA < 0.) aF = -1e9; if (cB < 0.) bF = -1e9; } }
          float lA = max(0., min(aF, t1) - max(aN, 0.)), lBp = max(0., min(bF, t1) - max(bN, 0.)), shl = max(0., lA - lBp) / s; if (shl < 1e-4) continue;
          vec3 xP = p + Dr * max(aN, 0.); float ptP = smoothstep(.2, .72, vn(xP.xz / s * 2.7 + float(gP) * 4.3) * .55 + vn(xP.xy / s * 6.1 + float(gP) * 1.7) * .45), mP = (1. - exp(-shl * 5.5)) * (.35 + .65 * ptP) * kP * uGemPh * uSet;
          float slP = 1e9; for (int iP = 6; iP < 12; iP++) { vec4 QQ = uP[k * M + iP]; float sl1 = (QQ.w - dP) * s - dot(QQ.xyz, xP); slP = min(slP, sl1 < 1e-3 * s ? 1e9 : sl1); }
          float rdP = (1. - smoothstep(.004 * s, .03 * s, slP)) * step(0., aN) * (.4 + .6 * ptP) * kP * uGemPh * uSet;
          day = mix(day, mix(mix(DEEP, vec3(1.), .8), vec3(1., .998, .995), .55 + .45 * smoothstep(.02, .6, bF_)), clamp(mP * .72, 0., .6)); day = mix(day, mix(DEEP, vec3(1.), .4), clamp(rdP * .5, 0., .5)); day = mix(day, vec3(1., .998, .995), clamp(rdP * .3, 0., .36) * (1. - smoothstep(.003 * s, .012 * s, slP))); } } }
    if (gN > .001) { float fN = (1. + (st4 - .5) * .7) * (.86 + .2 * smoothstep(1., 20., inE) + .04 * smoothstep(0., 3. * s, t1)); day = mix(day, gemShade(day, fN, gBT), gN * uIn * (1. - .5 * uGlowK) * uSet * float((uDbg & 16) == 0)); }   // 没写 gem 的通透石头：同样一块一块的刻面，暗的那块走深色
    float li = (1. - smoothstep(.35, 1.3, inE)) * mix(.5, .72, max(gG, gN)), li2 = (1. - smoothstep(.35, 1.2, inE2)) * .3 * tirK;
    vec3 lcol = mix(mix(uMidL, uDeepL, .4), vec3(1., .985, .97), .35 + .5 * tirK); if (gN > .001) { vec3 hI = day / max(.001, max(day.r, max(day.g, day.b))); lcol = mix(lcol, mix(hI, vec3(1.), .55), gN); }   // 里面的棱线带着这一处石头自己的颜色
    if (uGemC > .001) { lcol = mix(lcol, mix(uDeepL, uMidL, .35), .75 * min(1., uGemC)); li = (1. - smoothstep(.5, 1.6, inE)) * .8; li2 = (1. - smoothstep(.4, 1.4, inE2)) * .5 * tirK; li *= 1. - .85 * rootK; li2 *= 1. - .85 * rootK; }   // 无色的料：背面的棱是一道清楚的细线（像画玻璃方块，后面的棱都看得见），这是「看得进去」最要紧的一笔
    day = mix(day, lcol, max(li, li2) * uIn * uSet);
    if (uVox > .001 && uK[k] < .5) {   // 萤石里面的「阶梯幻影」：长到一半时的外形是一颗由小立方块搭起来的八面体（立方晶格），停过一阵留下一层薄膜。顺着折进去的视线一格格走（DDA），每穿过一块小立方的面，留一层很淡的膜；台阶真正拐弯的那条棱亮一线，平的地方只留很淡的格子
      float hV = uVoxR * s / uVoxN, nV = uVoxN; vec3 ro = p + Dr * (.002 * s), gV = ro / hV, cV = floor(gV), sV = sign(Dr + vec3(1e-6)), tDV = hV / max(abs(Dr), vec3(1e-5)), tMV = ((cV + max(sV, 0.)) * hV - ro) / (Dr + sV * 1e-6);
      vec3 cc0 = cV + .5; bool inP = abs(cc0.x) + abs(cc0.y) + abs(cc0.z) <= nV; float aV = 0.; vec3 hueV = day / max(.001, max(day.r, max(day.g, day.b)));
      for (int qV = 0; qV < 72; qV++) { float tm = min(tMV.x, min(tMV.y, tMV.z)); if (tm > t1) break; int ax = (tMV.x <= tMV.y && tMV.x <= tMV.z) ? 0 : (tMV.y <= tMV.z ? 1 : 2);
        vec3 eA = vec3(ax == 0 ? 1. : 0., ax == 1 ? 1. : 0., ax == 2 ? 1. : 0.); vec3 cPv = cV; cV += eA * sV; tMV += eA * tDV; vec3 cc = cV + .5; bool inN = abs(cc.x) + abs(cc.y) + abs(cc.z) <= nV;
        if (inN != inP && (uVoxF < .5 || (uVoxF < 1.5 ? inN : !inN))) { vec3 xV = ro + Dr * tm, fV = fract(xV / hV); vec3 cIn = (inN ? cV : cPv) + .5, cOut = (inN ? cPv : cV) + .5;
          vec3 aU = ax == 0 ? vec3(0., 1., 0.) : vec3(1., 0., 0.), aW = ax == 2 ? vec3(0., 1., 0.) : vec3(0., 0., 1.); float fu = dot(fV, aU), fw = dot(fV, aW);
          vec3 oU = aU * (fu < .5 ? -1. : 1.), oW = aW * (fw < .5 ? -1. : 1.); vec3 iu = cIn + oU, ou = cOut + oU, iw = cIn + oW, ow = cOut + oW;
          bool flU = abs(iu.x) + abs(iu.y) + abs(iu.z) <= nV && abs(ou.x) + abs(ou.y) + abs(ou.z) > nV, flW = abs(iw.x) + abs(iw.y) + abs(iw.z) <= nV && abs(ow.x) + abs(ow.y) + abs(ow.z) > nV;   // 沿着这条边过去，面还是平着接下去的吗
          float eU = (1. - smoothstep(0., uVoxW, min(fu, 1. - fu))) * (flU ? uVoxG : 1.), eW = (1. - smoothstep(0., uVoxW, min(fw, 1. - fw))) * (flW ? uVoxG : 1.), edg = max(eU, eW);
          vec3 nO = eA * (inN ? -sV : sV), nW2 = uR[k] * nO; float lt = smoothstep(.05, .7, lightOn(nW2)), gr = 1. - abs(dot(Dr, eA));   // 朝光的面亮、背光的面带一点自己的颜色；斜着穿过的更清楚
          vec3 fc = mix(mix(hueV * mix(.86, .74, uVoxC), vec3(1.), mix(.55, .38, uVoxC)), vec3(1., .995, .99), lt); float a = uVox * (.035 + .07 * gr + .4 * edg) * exp(-aV * 1.4); float aC = clamp(a, 0., mix(.55, .8, uVoxC)) * uSet; day = mix(day, fc, aC * (1. - uVoxL)); vxC += (1. - vxA) * aC * fc; vxA += (1. - vxA) * aC; aV += a; }
        inP = inN; } }
    if (uShaft > .001 && uK[k] < .5) {   // 透过来的一道道光：灯从晶体里穿过去，被里面的结构分成几道亮的光柱。光柱是顺着光的薄片；从侧面看过去，一片就是一道亮线，顺着光的方向斜着走，隔着不同的面折得不一样
      vec3 Ll = normalize(transpose(uR[k]) * uL), nS = cross(Ll, Dr); float lS = length(nS);
      if (lS > .05) { nS /= lS; vec3 xM = p + Dr * (t1 * .5); float u = dot(xM, nS) / s * uShaftN + 3.7 * float(k), w2 = dot(xM, Ll) / s;
        float b = smoothstep(mix(.5, .8, uShaftT), mix(.9, .97, uShaftT), vn(vec2(u, 1.3 + .3 * w2))) * .8 + .6 * smoothstep(mix(.62, .86, uShaftT), mix(.95, .99, uShaftT), vn(vec2(u * 2.6 + 11., 4.1 + .5 * w2)));   // shaftT：光柱窄一些
        shA = clamp((b - .32) * smoothstep(.0, .9, t1 / s) * uShaft * smoothstep(.05, .3, lS), -.4, .7) * uSet; } }   // 光柱之间暗一点：亮的和暗的一起，整体不发白
    if (uPh > .001) { float FF = uF[k]; for (int c = 0; c < 5; c++) { float r = c == 0 ? .55 : (c == 1 ? .8 : .84 + float(c) * .035), w = (c < 2 ? .012 : .006) * FF; if (uG[k] < r + .03) continue; float sh = shell(k, p, Dr, r * FF, w) / w;   // 幻影：长到一半停过一阵，留下一层和外形一样的薄膜，斜着穿过的地方最清楚
        float a = (clamp((sh - 2.) * .12, 0., 1.) * .8 + .06 * step(.5, sh)) * uPh * (c == 0 ? 1. : (c == 1 ? .55 : .3)) * (c < 2 ? 1. : 1. - step(.5, sh) * .7); vec3 pc = mix(vec3(1., .99, .97), uHid[1 + c % 2], .35);   // 后三条是靠近表面的细生长线
        day = mix(day, pc, a * uSet); } } }
  { int m = (uIn > .001 && uK[k] < .5) ? m1 : AF[k]; vec3 nb2 = uR[k] * NRM(k, m, OL[k] + TF[k] * Dl); float bl = lightOn(nb2), pq = .5 * smoothstep(.1, .2, bl) + .5 * smoothstep(.45, .55, bl);   // 隔着正面看到的背面：朝着光的那块亮，背着光的那块暗一档、偏冷
    float hb = fhash(PN(k, m), 3.); vec3 hcb = uHid[int(min(3., floor(fract(hb * 3.7) * 4.)))]; vec3 tb = mix(.93 + .11 * cos(6.2832 * (hb + vec3(0., .33, .67))), mix(vec3(1.), hcb / max(.05, dot(hcb, vec3(.3, .55, .15))), 1.6 * uHidA), step(.001, uHidA)); { float k32 = uSet * float((uDbg & 32) == 0); vec3 dO = day * mix(vec3(1.), mix(mix(uBack, vec3(.88, .85, .86), uFrost), uRimB, pq) * tb * mix(mix(.86, 1.12, fract(hb * 5.3)), 1., min(1., uGemC)), k32); float kb = (pq - .5) + (fract(hb * 5.3) - .5) * .5; vec3 dN = kb > 0. ? liftC(day, min(1., kb * 1.4)) : deepC(day, min(.7, -kb * 1.2)); day = mix(dO, mix(day, dN, k32), gN); } uvc *= mix(1., mix(.72, 1.14, pq), uSet); vec3 qw = uT[k] + uR[k] * (OL[k] + TF[k] * Dl) - vec3(0., 2.02, 0.), rb = normalize(d - 2. * dot(d, nb2) * nb2 + qw * .34); { vec3 hW = day / max(.001, max(day.r, max(day.g, day.b))); day = mix(day, mix(vec3(1., 1., .98), mix(hW, vec3(1.), .5), .25 * gN), max(window(rb, WA), window(rb, WB) * .7) * mix(.46, .72, max(gG, gN)) * uClear * uSet * (1. - .75 * uK[k])); } }   // 背面映到的窗：通透的宝石料带一点自己的浅色，不是一块灰白
  for (int j = 0; j < 2; j++) { if (!OK[j]) continue;                                           // 八面体解理：晶体里面斜着的一片，上面一层会换颜色的虹彩
    for (int c = 0; c < 2; c++) { if (j == 1 && c == 1) continue;
      vec3 n = (j == 0 ? (c == 0 ? vec3(1., 1., 1.) : vec3(-1., 1., -1.)) : vec3(1., -1., 1.)) * .57735; float off = (c == 0 ? 1.3 : 1.12) * uF[j] * uCOff;
      float dn = dot(n, DL[j]); if (abs(dn) < 1e-4) continue; float tc = (off - dot(n, OL[j])) / dn;
      if (tc > TN[j] && tc < TF[j]) { vec3 pc = OL[j] + tc * DL[j]; float rho = gauge(j, pc) / uF[j];
        if (rho < uG[j]) { vec2 pu = pc.xz * U + pc.y * 23. + float(j * 7 + c * 3) * 31.; float edge = (uG[j] - rho) * uF[j] * U, rr = length(pc - n * off) / uF[j];
          float a = smoothstep(0., 5., edge) * smoothstep(-.015, .015, dot(pc - n * off, normalize(cross(n, vec3(.2, 1., .1)))) / uF[j] + .12) * smoothstep(.6 * uFilmW, .16 * uFilmW, rr + (vn(pu / 26.) - .5) * .16 * uFilmW) * uSet * uCleave, ph = rr * rr * 3.4 + (vn(pu / 44.) - .5) * .5 + float(c) * .37 + float(j) * .2;      // 从贴得最紧的那一点往外，一圈一圈换颜色
          vec3 film = vec3(.62 - .36 * uFilmK) + (.38 + .3 * uFilmK) * cos(6.2832 * (ph * uFilmR + uFilmH + vec3(0., .33, .67))); vec3 nc = uR[j] * n, rc = d - 2. * dot(d, nc) * nc;
          day = mix(day, film * (.8 + .35 * day), a * (.3 + .6 * uFilmK)); day += (1. - day) * pow(max(0., abs(dot(rc, uL))), 22.) * a * .7; uvc = mix(uvc, vec3(.62, .76, 1.), a * .12); } } } }
  if (uAst > .001) { vec3 hL = transpose(uR[k]) * normalize(uL - d), ns = normalize(p), dv = ns - hL; float sr = 0.;   // 星光：三组相差 60° 的纤维，各把光散成一条线，交成一颗六道光的星，浮在石头上
    for (int c = 0; c < 3; c++) { float a = float(c) * 1.0472 + .3; vec3 f = vec3(cos(a), 0., sin(a)); float q = dot(dv, f) / .022; sr = max(sr, exp(-q * q)); }
    float r2 = dot(dv, dv), sA = (sr * exp(-r2 / .22) * .8 + exp(-r2 / .006) * .85 + exp(-r2 / .05) * .18) * uAst * uSet * step(0., dot(ns, hL)); day = mix(day, vec3(1., .975, .985), clamp(sA, 0., .92)); }
  if (uVein > .001) { vec3 q = (OL[k] + (tn + th * .12) * Dl) / uF[k]; float v = 0.;   // 脉和纹：蔷薇辉石的黑色锰脉（树枝状），天河石里白色的钠长石条纹
    if (uVeinM < .5) { float n = vn(q.xy * 2.1 + 1.7) * .55 + vn(q.zy * 2.1 + 5.3) * .45 + .22 * (vn(q.xz * 7.3) - .5); v = (1. - smoothstep(.01, .04, abs(n - .5))) * (.45 + .55 * smoothstep(.3, .62, vn(q.yx * 1.4 + 9.1))); v = max(v, smoothstep(.75, .85, vn(q.xz * 3.1 + 2.3) * .6 + vn(q.yz * 2.7) * .4) * .7); }
    else { float w = dot(q, vec3(.62, .55, .56)) * 8.5 + 1.1 * vn(q.xz * 2.6 + q.y) + .45 * vn(q.zy * 6.1 + 4.); v = smoothstep(.72, .93, sin(w * 3.14159) * .5 + .5) * smoothstep(.28, .6, vn(q.xz * 1.8 + 3.3)); v = max(v, smoothstep(.9, .985, sin((q.x * 6. + q.z * 4.) * 3.14159 + vn(q.yz * 3.) * 2.) * .5 + .5) * .35); }
    day = mix(day, uVeinCol * (.82 + .25 * day), clamp(v * uVein, 0., .9) * uSet); }
  if (uSpk > .001) { vec3 nS = normalize(uR[k] * vec3(0., 1., 0.)); float sp = 0.;   // 砂金效应：里面平行排着的小薄片，对上光的那几片一闪一闪
    for (int c = 0; c < 3; c++) { vec3 q = (OL[k] + (tn + th * (.2 + .3 * float(c))) * Dl) / uF[k] * 7.5 + float(c) * 7.3, fr = fract(q) - .5, ci = floor(q); float h = fract(sin(dot(ci, vec3(12.99, 78.23, 37.71))) * 43758.55), h2 = fract(h * 17.31 + .37), h3 = fract(h * 9.71 + .11);
      vec3 nP = normalize(nS + (vec3(h, h2, h3) - .5) * .45), rP = d - 2. * dot(d, nP) * nP; float al = max(0., dot(rP, uL)), r = length((fr + (vec3(h2, h3, h) - .5) * .5) * vec3(1., 1.7, 1.)) / (.8 + .55 * h3); sp += smoothstep(.36, .12, r) * step(.42, h) * (pow(al, 4.) * 1.8 + .35 + .2 * sin(uTime * 1.3 + h * 40.)); }
    day = mix(day, uSpkCol * (.85 + .45 * clamp(sp, 0., 1.)), clamp(sp * uSpk, 0., .78) * uSet); }
  if (uLab > .001) { vec3 nL = normalize(uR[k] * uLabN), rl = d - 2. * dot(d, nL) * nL; float al = max(0., dot(rl, uL)), ang = abs(dot(d, nL)); vec3 q = (OL[k] + (tn + th * .3) * Dl) / uF[k], lp = q - dot(q, uLabN) * uLabN;
    vec2 st = vec2(dot(lp, normalize(cross(uLabN, vec3(0., 0., 1.)))), dot(lp, normalize(cross(uLabN, vec3(1., 0., 0.))))); float n1 = vn(st * 1.6 + vec2(uTime * .035, 3.1)), n2 = vn(vec2(st.x * .9 + n1 * 1.2, st.y * 4.5 + n1 * 1.6) + vec2(1.7, uTime * .022)), n3 = vn(st * 5. + n2 * 2.);
    float mo = mix(.5 + .65 * smoothstep(.25, .8, n2 * .75 + n1 * .4) + .08 * (n3 - .5), .45 + .75 * smoothstep(.2, .85, n1 * .7 + n2 * .5), uLabX.y), I = (pow(al, 3. + uLabX.z) * (.9 + .25 * uLabX.y) + pow(al, 1.2 + uLabX.z * .3) * .22 * (1. - .6 * uLabX.y) + ang * ang * .14 * (1. - .7 * uLabX.y) + .05 * (1. - uLabX.y)) * mo; I = mix(I, pow(ang, 1.5 + uLabX.z) * mo * 1.15, uLabX.y); float hue = uFilmH + uFilmR * (n2 - .5) * 2. - (1. - ang) * .12 + st.x * .04 + (n1 - .5) * .06;
    vec3 film = .55 + .45 * cos(6.2832 * (hue + vec3(0., .33, .67))); film = mix(film, vec3(1.), .18 + .7 * uLabX.x); day = mix(day, film * (.8 + .35 * I), clamp(I * uLab, 0., .85) * uSet); day += film * I * I * .16 * uLab * uSet; }
  if (uFeat > .001 && uK[k] < .5) {   // 愈合裂隙（冰裂、指纹）：晶体里面几片很薄的面，面上是细小液滴连成的一圈圈纹；转到对的角度，整片闪一下、带一点虹彩
    for (int c = 0; c < 3; c++) { float fc = float(c) + float(k) * 3.7; vec3 fn = normalize(vec3(fhash(vec3(fc, 1., 2.), 3.) - .5, .45 + .5 * fhash(vec3(fc, 4., 1.), 5.), fhash(vec3(fc, 7., 3.), 2.) - .5) * vec3(1., sign(fhash(vec3(fc, 2., 9.), 1.) - .5), 1.));
      float off = (fhash(vec3(fc, 5., 5.), 7.) - .5) * .9 * s, dn = dot(fn, Dl); if (abs(dn) < .02) continue; float tc = (off - dot(fn, OL[k])) / dn; if (tc < TN[k] + .02 * s || tc > TF[k] - .02 * s) continue;
      vec3 pc = OL[k] + tc * Dl; if (gauge(k, pc) / uF[k] > uG[k] - .06) continue; vec3 a1 = normalize(cross(fn, vec3(0., 1., 0.)) + vec3(1e-4)), a2 = cross(fn, a1); vec2 q = vec2(dot(pc, a1), dot(pc, a2)) / s + float(c) * 2.3;
      float sh = vn(q * 1.7 + 4.1) * .65 + vn(q * 4.6 + 1.3) * .35, msk = smoothstep(.44, .54, sh) * smoothstep(.0, .25, gauge(k, pc) / uF[k]) * (1. - smoothstep(.75, .95, gauge(k, pc) / uF[k]));
      if (msk < .01) continue; float w = vn(q * 2.6 + 11.) * 7. + vn(q * 8.5 + 3.) * 1.1, fw = fract(w), ln = 1. - smoothstep(.05, .2, min(fw, 1. - fw));   // 一圈圈的纹
      vec2 dq = q * 46.; float dot_ = 1. - smoothstep(.18, .42, length(fract(dq + vec2(w * .7, 0.)) - .5));   // 纹是一粒粒小液滴排成的
      vec3 fw3 = uR[k] * fn; fw3 *= -sign(dot(d, fw3)); vec3 rf = reflect(d, fw3); float fl = pow(max(0., dot(rf, uL)), 10.) * 1.3 + pow(max(0., dot(rf, uLF)), 8.) * .5 + .18;
      vec3 irf = vec3(.86) + .14 * cos(6.2832 * (w * .08 + dot(rf, vec3(1.3, .7, .4)) + vec3(0., .33, .67))); float a = msk * (ln * (.35 + .65 * dot_) * .9 + .06) * fl * uFeat * uSet * 1.4;
      day = mix(day, mix(vec3(1., .992, .985), irf, .45), clamp(a, 0., .75)); uvc = mix(uvc, vec3(.85, .9, 1.), clamp(a * .4, 0., .3)); } }
  float winK = 0.; if (uEnh > .001 && k == 0 && uK[k] < .5) {   // 水胆：石英长的时候封进去的一腔水。腔是负晶，壁平直、和主晶的面平行；里面一颗气泡，总往高处走
    vec3 De = Dl;   // 和整套画法一样，看进去不拐弯：腔和气泡从哪个面看都只有一个像，气泡是圆的
    vec3 pe = p - uEC * s; float taE = -1e9, tbE = 1e9; int iaE = 0, ibE = 0; bool hitE = true;
    for (int j = 0; j < 14; j++) { vec4 P = uEP[j]; if (dot(P.xyz, P.xyz) < .5) continue; float dn = dot(P.xyz, De), c = P.w * s - dot(P.xyz, pe);
      if (dn < -1e-6) { float t = c / dn; if (t > taE) { taE = t; iaE = j; } } else if (dn > 1e-6) { float t = c / dn; if (t < tbE) { tbE = t; ibE = j; } } else if (c < 0.) hitE = false; }
    if (hitE && tbE > taE && taE > 0.) { winK = 1.;
      vec3 qaE = pe + taE * De, qbE = pe + tbE * De, naE = uEP[iaE].xyz; float eaE = 1e9, ebE = 1e9;
      for (int j = 0; j < 14; j++) { vec4 P = uEP[j]; if (dot(P.xyz, P.xyz) < .5) continue; if (j != iaE) eaE = min(eaE, P.w * s - dot(P.xyz, qaE)); if (j != ibE) ebE = min(ebE, P.w * s - dot(P.xyz, qbE)); }
      float kE0 = uEnh * uSet, cE = -dot(De, naE), nr = uIOR / 1.333, sT = nr * nr * (1. - cE * cE), mirE = smoothstep(.9, 1.02, sT);   // 石英到水：斜过 60° 左右就进不去，整面壁像镜子
      float pxE = U * .9, inE_ = (1. - mirE) * kE0; const vec3 WH = vec3(1., .995, .99);
      day = mix(day, liftC(day, 1.), .5 * inE_); day *= mix(vec3(1.), vec3(.905, .968, 1.), clamp((tbE - taE) / (.34 * s), 0., 1.) * kE0 * uEnhW);   // 水：比石英更净；光在水里走得越长，越带一点水色（腔的中间比边上深一点）
      day = mix(day, mix(deepC(day, .7), uMidL, .3), (1. - smoothstep(.4, 1.4, ebE * pxE)) * .3 * inE_);
      { vec3 qc = (pe + tbE * De) / s; float c1_ = vn(qc.xy * 8. + vec2(uTime * .1, qc.z * 3.)), c2_ = vn(vec2(qc.y * 11. - uTime * .07, qc.x * 12. + qc.z * 5.) + 7.3);   // 水光：后壁上几缕细细的亮纹，慢慢地游
        day = mix(day, WH, (pow(1. - abs(2. * c1_ - 1.), 6.) * .6 + pow(1. - abs(2. * c2_ - 1.), 8.) * .4) * .18 * inE_ * uEnhW); }   // 后壁的棱：隔着水看，淡淡一线
      for (int g = 0; g < 3; g++) { vec4 G = uES[g]; if (G.w < 1e-5) continue; vec3 og = pe - G.xyz * s; float Rg = G.w * s, bg = dot(og, De), cg = dot(og, og) - Rg * Rg, dg = bg * bg - cg;   // 沉在腔底的几粒黑色小固体
        if (dg > 0.) { float tg = -bg - sqrt(dg); if (tg > taE - .01 * s && tg < tbE) { vec3 ng = normalize(og + tg * De), ngW = uR[k] * ng; float rg = sqrt(max(0., 1. - pow(dot(ng, De), 2.))), lg = max(0., dot(ngW, uL));
            day = mix(day, mix(uDeepL * .62, uDeepL, .3 + .6 * lg), clamp((1. - rg) * Rg * pxE * 1.4, 0., 1.) * .92 * kE0); } } }
      float bcE = 0.;
      if (uEnhPass > .5) {   // 水里的那一团气。先把没有它的画面画好（uScene），它再像一块会流动的玻璃一样去折射那张画面：光线进气、出气各拐一次，落到哪面腔壁，就取画面上那一处的颜色；斜到 48.6° 以外进不去，那一圈是镜子。平贴着腔壁的地方像一扇窗，看过去不变形；圆的转角和弯月面把后面的线拧弯、挤扁，红蓝还分开一线
        vec3 ob = pe - uEB.xyz * s; float Rbd = uEBk.z * s, bb = dot(ob, De), hh = bb * bb - dot(ob, ob) + Rbd * Rbd;
        { vec2 pb = toView(uR[k] * (ob - De * bb)).xy / (uEB.w * s), lvB = normalize(LV.xy + 1e-5);   // 它在后壁上落一小片淡淡的影子，影子里是聚过来的一点光
          day = mix(day, mix(uDeepL, uMidL, .55), (1. - smoothstep(.8, 1.3, length(pb + lvB * .5))) * .16 * kE0); day = mix(day, WH, (1. - smoothstep(.1, .42, length(pb + lvB * 1.02))) * .6 * kE0); }
        if (hh > 0.) { float sq = sqrt(hh), tA = max(taE, -bb - sq), tB = min(tbE, -bb + sq), tH = tA, dmn = 1e9; bool hit = false;
          if (tB > tA) { for (int it = 0; it < 32; it++) { float dd = enhBub(pe + tH * De, s); dmn = min(dmn, dd); if (dd < .002 * s) { hit = true; break; } tH += dd * .9; if (tH > tB) break; }
            float cov = hit ? 1. : 1. - smoothstep(0., 1.3 / pxE, dmn); vec3 inkB = mix(uDeepL, uMidL, .16), cb = mix(inkB, day, .3);
            if (hit) { vec3 hs = pe + tH * De, n1 = enhBubN(hs, s), cB = uEB.xyz * s, nL = normalize(mix(n1, normalize(hs - cB), uEBk.w));   // n1：它真的形状（边跟着腔壁变）；nL：往一颗鼓起来的珠子上靠一靠的法线——贴着壁压平的地方，里面看着还是一颗鼓的水珠
              float mu = clamp(-dot(De, n1), 0., 1.), muL = clamp(-dot(De, nL), 0., 1.), bq = sqrt(1. - muL * muL);
              // 当成一颗水珠来折射：一面凸透镜。进去拐一次、出来拐一次，落到哪面腔壁就取那张画面上那一处；中间把后面的东西放大，越靠边拧得越厉害，红蓝分开一线
              vec3 T1 = refract(De, nL, 1. / 1.36), qS = pe + tbE * De, o2 = hs + T1 * (.008 * s); float tI = 0.; for (int it = 0; it < 22; it++) { float dd = -enhBub(o2 + tI * T1, s); if (dd < .002 * s) break; tI += dd * .9; }
              vec3 h2 = o2 + tI * T1, n2 = normalize(mix(enhBubN(h2, s), normalize(h2 - cB), uEBk.w)), T2 = refract(T1, -n2, 1.36); if (dot(T2, T2) < .5) T2 = reflect(T1, -n2);
              float tw = 1e9; for (int j = 0; j < 14; j++) { vec4 P = uEP[j]; if (dot(P.xyz, P.xyz) < .5) continue; float dn = dot(P.xyz, T2); if (dn > 1e-5) tw = min(tw, (P.w * s - dot(P.xyz, h2)) / dn); }
              vec3 dq = h2 + T2 * min(tw, 3. * s) - qS, scn = vec3(enhScene(qS + dq * .9, s, k, day).r, enhScene(qS + dq, s, k, day).g, enhScene(qS + dq * 1.1, s, k, day).b);
              vec3 nV = toView(uR[k] * nL); vec2 lv2 = normalize(LV.xy + 1e-5), tq = vec2(lv2.y, -lv2.x); float toL = dot(normalize(nV.xy + 1e-5), lv2), far = smoothstep(-.4, .6, -toL);
              cb = mix(scn, liftC(scn, 1.), .22);                                                                           // 水珠里面：清，比周围亮一点
              cb = mix(cb, mix(inkB, uMidL, .28), smoothstep(.1, .92, bq) * smoothstep(-.3, .8, toL) * .72);              // 朝光的一侧里面压一层它自己的深色：托住高光
              cb = mix(cb, WH, smoothstep(.38, .72, bq) * (1. - smoothstep(.87, .96, bq)) * smoothstep(0., .8, -toL) * .9);  // 背光的一侧里面：一弯聚过来的光
              cb = mix(cb, WH, smoothstep(.1, .2, mu) * (1. - smoothstep(.22, .36, mu)) * (.2 + .5 * far));                  // 边里面一线亮
              cb = mix(cb, inkB, (1. - smoothstep(.02, .13, mu)) * mix(.5, .9, far));                                        // 最外一线细边：背光的一侧重一些
              { vec2 h1 = nV.xy - lv2 * .5, h3 = nV.xy - lv2 * .25 - tq * .36;                                               // 高光：一粒扁圆的亮，顺着珠面弯一点；旁边跟一小粒
                cb = mix(cb, vec3(1.), max(1. - smoothstep(.8, 1.15, length(vec2(dot(h1, lv2) / .13, dot(h1, tq) / .25))), (1. - smoothstep(.045, .07, length(h3))) * .95)); } }
            day = mix(day, cb, cov * kE0); bcE = cov; } } }
      { vec3 rWm = uR[k] * reflect(De, naE); float aL = dot(rWm, uL), spm = pow(max(0., aL), 5.), eg = exp(-eaE * pxE / 9.), up_ = smoothstep(-.5, .5, aL);   // 斜着看的那几面壁像镜子：映着光的一面是一片柔的银亮，背着光的一面是它自己的一层浅浅的深色；靠棱的地方更亮
        day = mix(day, mix(deepC(day, .6), uMidL, .22), mirE * (1. - up_) * .34 * kE0 * (1. - .92 * bcE));
        day = mix(day, mix(liftC(day, 1.), WH, .25 + .6 * spm), mirE * (.14 + .46 * up_ + .26 * eg + .3 * spm) * kE0 * (1. - .92 * bcE)); }   // 腔壁的银亮不盖住气泡
      { float lf = 1. - smoothstep(.4, 1.3, eaE * pxE), ld = (1. - smoothstep(1.1, 2.8, eaE * pxE)) * (1. - lf);   // 前壁的棱：一线亮，旁边一线它自己的深色
        day = mix(day, mix(deepC(day, .8), uMidL, .5), ld * .5 * kE0 * (1. - .6 * bcE)); day = mix(day, mix(liftC(day, 1.), WH, .45), lf * .6 * kE0 * (1. - .5 * bcE)); }   // 腔的棱在气泡前面，照样画过去（淡一些）：这样气泡才是在腔里面
    } }
  float along; int nb; float dF = faceEdge(k, p, i, Dl, AX[k], AY[k], s, along, nb), dS = SD[k], dC = 1e9;
  vec2 gth = tgradN(NRM(k, i, p), Dl, AX[k], AY[k]) - tgradN(NRM(k, AF[k], OL[k] + TF[k] * Dl), Dl, AX[k], AY[k]);
  for (int j = 0; j < K; j++) { if (j != k && OK[j] && TN[j] < TF[k]) { int a = AN[j]; dC = min(dC, (TN[j] - tn) / max(1e-6, length(tgradN(NRM(k, i, p), Dl, AX[k], AY[k]) - tgradN(NRM(j, a, OL[j] + TN[j] * DL[j]), DL[j], AX[j], AY[j])))); } }
  vec3 nN = uR[k] * NRM(k, nb, p); float b = lightOn(nw), bN = lightOn(nN), tone = clamp((.72 - b) / .2, 0., 3.), toneN = clamp((.72 - bN) / .2, 0., 3.), dE = min(dF, min(dS, dC));
  tone = floor(tone) + smoothstep(.3, .7, fract(tone)); toneN = floor(toneN) + smoothstep(.3, .7, fract(toneN)); { float lit_ = 1. - smoothstep(0., 1.2, tone), sh_ = smoothstep(.8, 2.6, tone); if ((uDbg & 256) == 0) day *= mix(vec3(1.), uHiT, lit_ * uSet) * mix(vec3(1.), uLoT, sh_ * uSet); day += (1. - day) * lit_ * .07 * (1. - .6 * gN) * uSet; float hf = fhash(PN(k, i), float(k) + 11.); vec3 hc = uHid[int(min(3., floor(hf * 4.)))]; float lmD = dot(day, vec3(.3, .55, .15)); day = mix(day, hc * (lmD / max(.05, dot(hc, vec3(.3, .55, .15)))), uHidA * step(.3, fract(hf * 7.31)) * (.55 + .45 * lit_) * uSet); }                           // 深浅一档一档地换，不是慢慢滑过去
  vec3 nl = NRM(k, i, p), t1 = normalize(cross(nl, abs(nl.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), t2 = cross(nl, t1); vec2 fq = vec2(dot(p, t1), dot(p, t2)) * U + vec2(float(k) * 37. + float(i) * 91., float(k) * 53.);     // 颗粒和水痕贴在面上，跟着晶体一起转
  float wob = vn(fq / 24.), lf = vn(fq / 70. + 9.), pool = exp(-dE / 5.5);
  float frN = dot(nl, nl) - 1., frF = step(abs(frN - .001), .0004), frC = step(abs(frN - .002), .0004), frA = max(frF, frC); vec2 frQ = vec2(0.), frS = vec2(1., 0.);   // 这一面是断口（frF）还是解理面（frC）；frQ：面上离敲击点的位置，frS：台阶的方向
  { float gr = sand(fq, tone >= 1.5 ? 1.9 : 1.4), big = vn(vec2(fq.x * .8 + fq.y * .6, fq.y * .8 - fq.x * .6) / 3.2 + 17.), amp = mix(.012, .07, tone / 3.);
    vec3 pw = uR[k] * p; float settle = clamp(.5 - .5 * pw.y / (s * 1.4), 0., 1.), sep = min(.8, smoothstep(.4, .72, vn(fq / 120. + 3.)) * .62 + .16 * settle);
    float op = lad4f(tone, .05, .1, .2, .34) * (.7 + .5 * lf) * (.82 + .36 * settle) * uSet * (1. - .55 * uFrost) * (1. - .8 * uClear);
    vec3 pig = mix(lad4(tone, vec3(.945, .925, .973), vec3(.839, .804, .922), vec3(.60, .53, .80), vec3(.36, .29, .63)), lad4(tone, vec3(.91, .961, .941), vec3(.722, .878, .831), vec3(.42, .72, .67), vec3(.2, .47, .47)), sep) * (1. + amp * gr);
    { vec3 hue = day / max(.001, max(day.r, max(day.g, day.b))); pig = mix(pig, hue * mix(dot(pig, vec3(.3, .5, .2)), 1., .55 * uFrost) * 1.18, mix(.6, .92, uFrost)); }     // 颜料跟着这一处石头自己的颜色走
    pig = mix(pig, PAPER, clamp((big - .7) * 1.5, 0., 1.) * smoothstep(1.4, 2., tone));                                      // 颗粒之间露出一点底
    day = mix(day, pig, op * float((uDbg & 4) == 0) * (1. - .7 * gN)); day = mix(day, mix(DEEP, deepC(day, .8), gN), pool * mix(.1, .3, clamp(tone, 0., 1.)) * uSet * (1. - .55 * uClear) * (1. - .3 * gN) * (1. + uGemP * min(1., uGemC))); if (uGemC > .001) day = mix(day, DEEP * (.9 + .2 * day), exp(-dE / 22.) * uGemE * min(1., uGemC) * uSet); if (uGemC > .001 && uGemX > .001) day = mix(day, DEEP * (.9 + .2 * day), exp(-dE / 40.) * uGemX * (1. - smoothstep(.1, .5, b)) * uSet);   // 通透的宝石料：颜料层和棱边聚的深色都少一些，免得发灰                                    // 颜色往棱边聚
    float ir = .5 + .5 * sin(fq.x * .017 + fq.y * .013 + float(i) * 2.1 + float(k)), w = mix(.06, .035, clamp(tone, 0., 1.)) * (1. - smoothstep(1., 1.6, tone)) * (1. - .6 * gN) * uSet;   // 一点珠光
    day.r += (1. - day.r) * w * ir; day.g += (.957 - day.g) * w * (1. - ir); day.b += (.98 - day.b) * w * (1. - ir) * .6;
    uvc = mix(uvc, lad4(tone, vec3(.808, .886, 1.), vec3(.588, .698, .973), vec3(.384, .463, .847), vec3(.235, .259, .62)) * (1. + amp * gr), lad4f(tone, .05, .1, .16, .22) * uSet * (1. - .8 * uClear)); uvc = mix(uvc, DEEP, pool * .06 * uSet); }
  if (uGemL > .001 && uK[k] < .5) { float hL1 = fhash(nl, float(k) + 11.), hL2 = fract(hL1 * 7.7 + .31), hL3 = fract(hL1 * 13.3 + .7); vec3 qL = p / s; float uA = dot(qL, t1), vA = dot(qL, t2), pyrL = smoothstep(.25, .4, abs(normalize(nl).y));   // 无色的料：面上精致的亮面。每个面上映着一扇窗：一块斜的光，离面的棱留一线空，朝光的那条边是齐的，往另一边慢慢淡出去，往下也淡一点；旁边贴着一道细的（窗棂外面那一线），柱面上隔一段再有一小块。晶体一转，它在面上滑过去。只往亮里加，不往暗里压：白的面上看不出来，带冰色的面和背光的面上才显出来
    float thL = mix(mix(.16, .4, hL1), mix(.5, .85, hL1), pyrL) * (hL2 < .5 ? 1. : -1.), cL = uA * cos(thL) + vA * sin(thL) * .5 - ((hL3 - .5) * .2 + .3 * nw.x) * (1. - .6 * pyrL), aL = vA * cos(thL) - uA * sin(thL) - (-.42 + .3 * (hL2 - .5));   // aL：顺着这道光量的位置，0 是大的那一块的中间
    float e1 = max(pyrL, 1. - smoothstep(.38, .392, abs(aL))), e2 = (1. - smoothstep(.085, .095, abs(aL - .62))) * (1. - pyrL), along = 1. - .5 * smoothstep(-.38, .38, aL) * (1. - pyrL);
    float wide = smoothstep(0., .01, cL) * exp(-max(cL, 0.) / .25) * (e1 * along + e2 * .55), cL2 = cL + .06, thin = smoothstep(0., .006, cL2) * (1. - smoothstep(.016, .022, cL2)) * e1 * along;
    float glare = clamp(wide + thin * .5, 0., 1.) * smoothstep(4.2, 5.6, dE);
    day = mix(day, vec3(1., .998, .995), glare * .62 * uGemL * uSet); }
  { vec3 r = d - 2. * dot(d, nw) * nw; float cv = max(0., -dot(d, nw)), F = min(1., (.05 * uLus + .5 * pow(1. - cv, 2.4)) * mix(1., uLus, .45)) * uSet; vec3 e = envR(r); float wgl = 1., lF = 1.;
    if (uAda + uGrs > .001) { float le = dot(e, vec3(.3, .55, .15)); e = mix(e, mix(DEEP * .85 + .08, vec3(1., .995, .99), smoothstep(.5, .86, le)), uAda * .5);   // 金刚光泽：映出来的东西像镜子一样黑白分明，反光更强
      e = mix(e, mix(uEnv1, uEnv2, .5) * .6 + .4 * e, uGrs * .55); F = min(1., F * (1. + .3 * uAda) * (1. - .15 * uGrs)); lF = 1. + .45 * uAda - .55 * uGrs; }   // 树脂/油脂光泽：映出来的东西糊开、软下去，像隔着一层油
 { float fam = max(step(max(abs(nl.x), max(abs(nl.y), abs(nl.z))), .9), smoothstep(.7, .95, uFrost) * .8), fr = fam * uFrost * uSet, sug = vn(fq / 2.3), g2 = sand(fq, 1.1); vec3 hue = day / max(.001, max(day.r, max(day.g, day.b))), veil = mix(vec3(1.), hue, .4) * (.86 + .2 * min(1., b)) * (1. + .1 * g2); day = mix(day, veil, fr * (.2 + .3 * sug)); F *= 1. - .7 * fr; wgl = 1. - .8 * fr; }
    day = mix(day, vec3(.72) + .28 * cos(6.2832 * (cv * 1.6 + float(k) * .13 + vec3(0., .33, .67))), .07 * (1. - .6 * gN) * (1. - .8 * min(1., uGemC)) * uSet);                              // 珠光的薄膜色：看的角度变，粉、青、紫跟着换                    // 这个面映着哪一块环境：越斜着看映得越多；转到正对主光的角度，整面亮一下
    float chm = ETB * step(.001, uEtch) * step(.7, abs(nl.y)) * (1. - step(.97, abs(nl.y)));   // 溶蚀海蓝宝顶上那一圈斜面：不要一整条白，少映一点窗，透出里面的湖水绿，只留一线亮
    if ((uDbg & 1) != 0) F = 0.;
    if (gN > .001) { vec3 hE = day / max(.001, max(day.r, max(day.g, day.b))); float sky = smoothstep(.1, .55, r.y); F *= mix(1., sky * 1.25, gN); e = mix(e, mix(e, vec3(.985, .992, 1.), .6), gN); }   // 反光不上色（真的晶体反的是天光，是白的）；但只有朝着天的面才反，别的面让石头自己的颜色透出来   // 通透的宝石料：映出来的环境也带上石头自己的颜色（光在里面走过一圈再出来），不蒙一层白
    day = mix(day, e, F * (1. - .5 * chm) * (1. - .32 * gG) * (1. - .42 * gN)); { vec3 pw3 = uT[k] + uR[k] * p - vec3(0., 2.02, 0.), rw = normalize(r + pw3 * .2); float win = max(window(rw, WA), window(rw, WB) * .75); day = mix(day, mix(vec3(1.), vec3(.93, 1., .99), chm), max(smoothstep(mix(.9, .95, uAda), mix(.97, .988, uAda), dot(rw, uL)) * mix(.7, 1., uAda), win * .9 * lF * (1. - .3 * gN) * (1. - .6 * uK[k]) * (1. - .68 * chm)) * wgl * uSet * float((uDbg & 2048) == 0)); } uvc = mix(uvc, uUVb * (.5 + .5 * e.b), F * .16); }
  if (uGemS > .001 && uK[k] < .5) { float gS = dot(fq, vec2(.82, .57)) + float(i) * 37., gm = mod(gS, 300.);   // 无色的料：受光的面上斜斜的两道玻璃反光，压在里面的东西前面——有了前面这一层，里面才是「里面」
    day = mix(day, vec3(1., .998, .995), ((1. - smoothstep(10., 26., abs(gm - 120.))) * .2 + (1. - smoothstep(3., 9., abs(gm - 160.))) * .28) * smoothstep(.2, .55, lightOn(nw)) * smoothstep(2., 6., dE) * uGemS * uSet); }
  if (uGrs > .001) { vec3 rR = reflect(d, nw); float sh2 = pow(max(0., dot(rR, uL)), 5.) * (.75 + .5 * vn(fq / 16.)); day = mix(day, mix(vec3(1., .97, .9), min(vec3(1.), day * 1.3), .3), clamp(sh2 * .42 * uGrs * uSet, 0., .5)); }   // 油脂光泽：一大片软的暖光，跟着面上很浅的起伏
  vec3 nAA = normalize(nl); float dnF = dot(nAA, Dl); dnF = dnF < 0. ? min(dnF, -.03) : max(dnF, .03);   // 屏幕上挪一个像素，落在这个面上挪多远：细纹密到一个像素放不下时就淡成匀的一层，不然一转就闪
  vec3 pxF = (AX[k] - Dl * (dot(nAA, AX[k]) / dnF)) / uQ, pyF = (AY[k] - Dl * (dot(nAA, AY[k]) / dnF)) / uQ; float fpF = max(length(vec2(dot(pxF, t1), dot(pxF, t2))), length(vec2(dot(pyF, t1), dot(pyF, t2))));
  if (uTermL > .001 && uK[k] < .5 && frA < .5) { vec3 n0t = normalize(nl); float pyr = smoothstep(.25, .4, abs(n0t.y)) * (1. - smoothstep(.93, .98, abs(n0t.y)));   // 锥面上很细的生长线：一道道平行于锥面和柱面交线的细台阶。是晶体生长留下的，不是溶蚀
    if (pyr > .01) { vec3 dn3 = normalize(vec3(0., 1., 0.) - n0t * n0t.y), cr3 = cross(n0t, dn3); float vT = dot(p, dn3) / s, fwT2 = (abs(dot(pxF, dn3)) + abs(dot(pyF, dn3))) / s, tiltT = 0., crT = 0., trT = 0., aT2 = pyr * uTermL * uSet * smoothstep(1.5, 4., dE);
      for (int oT = 0; oT < 2; oT++) { float fr = oT == 0 ? 19. : 47., fwO = fwT2 * fr, aaO = 1. - smoothstep(.22, .5, fwO); if (aaO < .01) continue;
        float wO = vT * fr + (vn(vec2(vT * 2.1 + float(i) * 3.7, dot(p, cr3) / s * 1.6 + float(oT) * 5.)) - .5) * .5, fO = fract(wO), hO = fract(sin(floor(wO) * 9.13 + float(i) * 2.7 + float(oT) * 4.1) * 43758.5);
        float onT = step(.3, hO) * smoothstep(.2, .45, vn(vec2(floor(wO) * .61 + float(oT) * 7., dot(p, cr3) / s * 1.3 + hO * 9.)));   // 一道台阶走一段就淡掉
        tiltT += .5 * sin(6.2832 * fO) * (.3 + .5 * hO) * (oT == 0 ? 1. : .5) * onT * aaO; crT = max(crT, aaLine(fO, .1, fwO) * onT * aaO * (oT == 0 ? 1. : .6)); trT = max(trT, aaLine(fract(fO - .12), .1, fwO) * onT * aaO * (oT == 0 ? 1. : .6)); }
      vec3 nT = normalize(nw + uR[k] * dn3 * tiltT * 1.2), rT = reflect(d, nT); float shT = lightOn(nT) - lightOn(nw), spT = pow(max(0., dot(rT, uL)), 80.) * 1.3 + pow(max(0., dot(rT, uLF)), 40.) * .4;
      if ((uDbg & 16384) == 0) day = shT < 0. ? mix(day, deepC(day, .8 * min(1., -shT * 2.)), aT2) : mix(day, liftC(day, min(1., shT * 1.6)), aT2); if (uGemC > .001 && shT < 0.) day = mix(day, DEEP * (.9 + .2 * day), min(1., -shT * 2.) * aT2 * uGemT);
      if ((uDbg & 8192) == 0) day = mix(day, vec3(1., .995, .99), clamp(spT, 0., 1.) * .5 * aT2);
      day = mix(day, deepC(day, .6), trT * aT2 * .3); if (uGemC > .001) day = mix(day, DEEP * (.9 + .2 * day), trT * aT2 * uGemT * .8); day = mix(day, mix(day, vec3(1., .995, .99), .6), crT * aT2 * (.3 + .4 * smoothstep(.2, .8, b))); }
    float sdT = 1. - smoothstep(.2, .35, abs(n0t.y));   // 柱面上几道横着的生长线：晶体长到这儿停过一下，绕着柱子一圈，有的地方清楚、有的地方淡
    if (sdT > .01) { float yy = p.y / s, fwY = max((abs(pxF.y) + abs(pyF.y)) / s, 1e-4), lnT = 0., dkT = 0.; vec3 tcT = normalize(cross(n0t, vec3(0., 1., 0.)) + vec3(1e-5));
      for (int jT = 0; jT < (uGemC > .001 ? 11 : 4); jT++) { float hj = fract(sin(float(jT) * 12.9898 + float(k) * 78.233 + 4.1) * 43758.5453), yj = mix(-1.05, 1.25, (float(jT) + .15 + .7 * hj) / (uGemC > .001 ? 11. : 4.)), dj = yy - yj - (vn(vec2(dot(p, tcT) / s * 3. + float(jT) * 9.1, float(k) * 3.3)) - .5) * .02;
        float gt = smoothstep(.3, .6, vn(vec2(dot(p, tcT) / s * 2.2 + float(jT) * 5.7 + float(i) * 1.9, float(k) * 2.1 + 7.))) * (.5 + .5 * hj);
        if (uGemC > .001) gt *= hj > .66 ? 1.3 : .38; lnT = max(lnT, (1. - smoothstep(.6 * fwY, 1.9 * fwY, abs(dj))) * gt); dkT = max(dkT, (1. - smoothstep(.6 * fwY, 1.9 * fwY, abs(dj + 2.2 * fwY))) * gt); }
      float aS2 = sdT * uTermL * uSet * smoothstep(1.5, 4., dE) * (1. - .65 * winK); day = mix(day, deepC(day, .5), dkT * aS2 * .32); if (uGemC > .001) day = mix(day, DEEP * (.9 + .2 * day), dkT * aS2 * uGemT * .9); day = mix(day, mix(day, vec3(1., .995, .99), .55), lnT * aS2 * (.22 + .34 * smoothstep(.2, .8, b)) * (uGemC > .001 ? .6 : 1.)); } }   // 每道台阶的棱：一线亮
  if (uSkin > .001 && uK[k] < .5 && frA < .5 && (uDbg & 64) == 0) {   // 天然晶面的表皮：长好以后被溶液轻轻溶过，满面是很浅的、一棱一棱的皱褶，像揉过的玻璃纸。每一小片朝向不一样，转一下就有一批亮起来
    float scS = 30. * uSkinS, fwS0 = fpF * U / scS; vec2 qS = fq / scS; qS += vec2(vn(qS * .6 + 3.1), vn(qS * .6 + 7.7)) * 1.4;
    float eS = .18, hS0 = 0., hSx = 0., hSy = 0.; for (int oS = 0; oS < 2; oS++) { float fS = oS == 0 ? 1. : 2.3, wS = oS == 0 ? 1. : .45 * (1. - smoothstep(.12, .3, fwS0 * fS)); vec2 b0 = qS * fS + float(oS) * 11.7;   // 两层：大的皱褶、小的皱褶（太小就不画）
      hS0 += (1. - abs(2. * vn(b0) - 1.)) * wS; hSx += (1. - abs(2. * vn(b0 + vec2(eS, 0.)) - 1.)) * wS; hSy += (1. - abs(2. * vn(b0 + vec2(0., eS)) - 1.)) * wS; }   // 脊：溶出来的两片坑之间那道棱
    vec2 gS = vec2(hSx - hS0, hSy - hS0) / eS; float ampS = uSkin * (1. - smoothstep(.25, .6, fwS0)) * smoothstep(1.5, 5., dE);   // 小到屏幕上放不下：淡掉
    vec3 nS = normalize(nw + uR[k] * (t1 * gS.x + t2 * gS.y) * .5 * ampS), rS = reflect(d, nS); float spS = pow(max(0., dot(rS, uL)), 60.) * 1.4 + max(window(rS, WA), window(rS, WB) * .7) * .9 + pow(max(0., dot(rS, uLF)), 30.) * .5, shS = lightOn(nS) - lightOn(nw);
    vec3 huS = day / max(.001, max(day.r, max(day.g, day.b))); day *= 1. + shS * .45 * ampS; day = mix(day, mix(vec3(1., .995, .99), huS, .18), clamp(spS, 0., 1.) * .85 * ampS * uSet); day = mix(day, min(vec3(1.), day * 1.12 + huS * .04), smoothstep(.75, .98, hS0) * .3 * ampS * uSet); uvc *= 1. + shS * .2 * ampS; }
  if (uPearl > .001 && uK[k] < .5) { float bas = smoothstep(.93, .985, abs(nl.y)) * smoothstep(1.5, 4., dE);   // 珍珠光泽：鱼眼石的底面。一层层很薄的解理片叠着，光在层间来回，乳白里带一点粉、青、淡紫的晕
    if (bas > .001) { vec3 rP = reflect(d, nw); float cvP = max(0., -dot(d, nw)), lobe = clamp(pow(max(0., dot(rP, uL)), 2.5) * .7 + pow(max(0., dot(rP, uLF)), 3.) * .3 + .22 * (1. - cvP), 0., 1.);
      vec3 nlP = normalize(nl), aP = normalize(cross(nlP, vec3(1., 0., 0.)) + vec3(1e-5)), bP = cross(nlP, aP); vec2 fqP = vec2(dot(p, aP), dot(p, bP)) * U;
      float w = vn(fqP / 95. + 4.1) * 3.2 + vn(fqP / 33. + 1.3) * .9 + vn(fqP / 11.) * .12, fw = fract(w), fwP = fpF * U * .06, lay = aaLine(fw, .07, fwP) * smoothstep(.25, .6, vn(vec2(floor(w) * 1.7, 2.3)));
      vec3 nac = vec3(.86) + .14 * cos(6.2832 * (cvP * 1.4 + w * .12 + vec3(0., .33, .67))); float mk = bas * uPearl * uSet;
      day = mix(day, mix(vec3(.96, .965, .98), nac, .6) * (.9 + .12 * lobe), mk * (.28 + .5 * lobe));   // 乳白的柔光，朝着光更亮
      day = mix(day, vec3(1., .99, 1.), lay * mk * (.25 + .4 * lobe)); day *= 1. - aaLine(fract(w - .07), .05, fwP) * mk * .08; } }   // 一片片薄层的边：亮一线，下面暗一线
  { vec2 uvf = vec2(dot(p, t1), dot(p, t2)) / s; float isC = step(.9, max(abs(nl.x), max(abs(nl.y), abs(nl.z)))), hA = fhash(nl, float(k) + 5.), hB = fract(hA * 9.7 + .2); vec2 q1 = uvf - (vec2(hA, hB) - .5) * .7, q2 = uvf - (vec2(fract(hA * 3.3), fract(hB * 5.1)) - .5) * 1.1;
    float dc = min(max(abs(q1.x) * 1.25, abs(q1.y)), max(abs(q2.x), abs(q2.y) * 1.4) + .11), dt3 = min(max(q1.y, max(-.5 * q1.y + .866 * q1.x, -.5 * q1.y - .866 * q1.x)), max(-q2.y, max(.5 * q2.y + .866 * q2.x, .5 * q2.y - .866 * q2.x)) + .09);
    float st = mix(dt3, dc, isC) * uStep + (vn(fq / 40.) - .5) * .35 * uTerrW, fs = fract(st), fwT = uStep * 1.3 * fpF / s, aT = 1. - smoothstep(.18, .32, fwT), tl = aaLine(fs, .07, fwT) * aT * uTerr * uSet * (1. - uK[k]) * smoothstep(1.5, 5., dE) * (.45 + .55 * vn(fq / 17. + 5.));
    tl *= (1. - frA) * (1. - step(.001, uTermL) * smoothstep(.25, .4, abs(normalize(nl).y))); day = mix(day, vec3(1.), tl * (.14 + .5 * smoothstep(.2, .8, b)));
    if (uStri > .001 && uK[k] < .5 && (uDbg & 2) == 0) {
      // 生长条纹：柱面上顺着长轴的一道道细棱（坦桑石、碧玺、黄玉）；石英的是横的。每一道棱接光就亮，背光就暗一线
      float side = (1. - smoothstep(.5, .8, abs(nl.y))) * (1. - step(.001, uTermL) * smoothstep(.25, .4, abs(nl.y))); vec3 tc = normalize(cross(nl, vec3(0., 1., 0.)) + vec3(1e-5));
      float uu = uStriD < .5 ? dot(p, tc) : p.y, vv = uStriD < .5 ? p.y : dot(p, tc);
      float w = uu / s * 30. + (vn(vec2(uu / s * 4.1 + float(k) * 3.1, 1.7)) - .5) * 1.1 + (vn(vec2(uu / s * 9., vv / s * .35)) - .5) * .08;
      float fwS = (uStriD < .5 ? abs(dot(pxF, tc)) + abs(dot(pyF, tc)) : abs(pxF.y) + abs(pyF.y)) * 30. / s, aS = 1. - smoothstep(.3, .55, fwS);   // 一道不到两三个像素就淡掉，换成一层匀的微光
      float id = floor(w), f1 = fract(w), hz = fract(sin(id * 12.9898 + float(k) * 4.1 + float(i) * 1.7) * 43758.5);
      float fade = smoothstep(.1, .45, vn(vec2(id * .37, vv / s * .9 + hz * 9.)));
      float rid = aaLine(f1, .1 + .22 * hz, fwS) * step(.3, hz) * fade, gro = smoothstep(.55, .5, abs(f1 - .55)) * step(.3, hz) * fade * .5;
      float zG = uGemC > .001 ? mix(uGemZ, 1., smoothstep(.4, .6, vn(vec2(uu / s * 2.3 + float(k) * 2.3, float(i) * 1.7 + 4.)))) * (.75 + .5 * vn(vec2(uu / s * 5.3 + 1.7, float(i) * 3.1))) : 1.; float lit2 = smoothstep(.2, .8, b), kS0 = side * uStri * uSet * smoothstep(1.5, 4., dE) * (1. - .65 * winK) * zG, kS = kS0 * aS;
      day = mix(day, vec3(1., .99, 1.), rid * kS * (.14 + .62 * lit2) * (1. - .75 * gN * step(.001, uStriB)) * (uGemC > .001 ? .3 : 1.)); if (uGemC > .001) day = mix(day, DEEP * (.9 + .2 * day), gro * kS * uGemT * .7);
      day *= 1. - gro * kS * mix(.16, .06, lit2); day *= 1. - kS0 * (1. - aS) * .2 * mix(.16, .06, lit2); day = mix(day, vec3(1., .99, 1.), kS0 * (1. - aS) * .03 * (.14 + .62 * lit2));
      if (uStriB > .001) {   // 柱面的起伏：三层顺着长轴的浅槽和细棱（宽的、中的、细的），每一道都把这一处的面歪一点。受光的一侧亮、背光的一侧深，转动时一条条竖着的亮线跟着走——是面真的不平，不是画上去的白线
        float tiltB = 0., edB = 0., aB = side * uStriB * uSet * smoothstep(1.5, 4., dE) * (1. - .65 * winK) * zG, spk = 1.;
        for (int oB = 0; oB < 3; oB++) { float fr = oB == 0 ? 7.5 : (oB == 1 ? 17. : 39.), am = oB == 0 ? 1. : (oB == 1 ? .55 : .34), fwO = fwS * fr / 30., aaO = 1. - smoothstep(.22, .5, fwO); if (aaO < .01) continue;   // 细到屏幕上放不下的那一层不画
          float wO = uu / s * fr + (vn(vec2(uu / s * fr * .31 + float(k) * 5.7 + float(oB) * 3.1, 3.3)) - .5) * 1.6, fO = fract(wO), idO = floor(wO), hO = fract(sin(idO * 7.13 + float(k) * 2.9 + float(i) * 1.3 + float(oB) * 5.3) * 43758.5);
          float onO = oB == 0 ? 1. : smoothstep(.3, .5, vn(vec2(idO * .73 + float(oB) * 9., vv / s * (oB == 1 ? .6 : 1.1) + hO * 7.))) * step(.25, hO);   // 细的两层有的地方有、有的地方没有：一道棱走一段就断
          tiltB += (oB == 0 ? (fO - .5) : .5 * sin(6.2832 * fO)) * (.35 + .5 * hO) * am * onO * aaO;
          if (oB == 0) { edB = (aaLine(fO, .045, fwO) + aaLine(1. - fO, .03, fwO) * .6) * aaO; spk = .78 + .22 * vn(vec2(idO * 1.7, vv / s * 2.6)); } }
        vec3 tcw = uR[k] * tc, nB = normalize(nw + tcw * tiltB), rB = reflect(d, nB), huB = day / max(.001, max(day.r, max(day.g, day.b)));
        float spB = (pow(max(0., dot(rB, uL)), 120.) * 1.5 + pow(max(0., dot(rB, uLF)), 60.) * .3) * spk + max(window(rB, WA), window(rB, WB) * .7) * .2, shB = lightOn(nB) - lightOn(nw);
        if (shB < 0.) day = mix(day, deepC(day, .9 * min(1., -shB * 2.)), aB) * (1. + shB * .1 * aB); else day = mix(day, liftC(day, min(1., shB * 1.6)), aB); if (uGemC > .001 && shB < 0.) day = mix(day, DEEP * (.9 + .2 * day), min(1., -shB * 2.) * aB * uGemT);   // 背光的一侧深一点、浓一点；受光的一侧亮
        day = mix(day, mix(vec3(1., .995, .99), huB, .12), clamp(spB, 0., 1.) * .6 * aB);
        day = mix(day, mix(mix(DEEP, day, .7), deepC(day, .7), gN), edB * aB * .22 * (1. - smoothstep(.3, .8, b))); day = mix(day, vec3(1., .99, 1.), edB * aB * .3 * (1. - .5 * gN) * smoothstep(.3, .8, b)); }   // 槽和槽之间的那道棱：背光暗、受光亮
    } day *= 1. - .05 * (1. - frA) * uTerr * aT * uSet * (1. - uK[k]) * (mod(floor(st), 2.) - .5); uvc = mix(uvc, uUVc, tl * .1); }
  if (frA > .5) {   // 断面。断口：从敲击点往外一圈圈贝壳状的弧，每一圈映出来的环境都换一点；解理面：平而亮，只有几道直的细台阶
    vec3 n0 = nl / sqrt(1. + frN); float kE = uSet * smoothstep(1.5, 4., dE); vec2 rq0 = vec2(dot(p, t1), dot(p, t2)) * U;
    if (frF > .5) {
      float d0 = uP[k * M + i].w * s / sqrt(1. + frN); vec3 qs = abs(n0.y) > .3 ? vec3(0., d0 / n0.y, 0.) : n0 * d0;   // 敲击点：断面和晶体中轴相交的地方；底下的断口偏到一边
      vec2 tq = n0.xz / max(.001, length(n0.xz)); qs += n0.y < -.5 ? vec3(fhash(nl, 31.) - .5, 0., fhash(nl, 47.) - .5) * s * .75 : vec3(tq.x, 0., tq.y) * s * .08;   // 顶上崩掉的一块：敲击点挪到这一块靠里的那条边上
      frQ = rq0 - vec2(dot(qs, t1), dot(qs, t2)) * U; vec3 cr = conchRing(frQ, nl, float(i)); float rr = length(frQ), fw = fract(cr.x), dw = cr.y;
      float crest = (1. - smoothstep(0., max(dw * 1.1, .015), fw)) * cr.z, shade = smoothstep(1. - dw * 2.6, 1. - dw * .3, fw) * cr.z;
      vec3 gq = normalize(t1 * frQ.x + t2 * frQ.y + vec3(1e-5)); float fl = dot(uR[k] * gq, uL), rin = smoothstep(5., 16., rr), cK = uConch * kE * rin * (1. - smoothstep(130., 230., rr));
      vec3 nr = uR[k] * normalize(n0 + gq * (fw - .5) * .55 * uConch), rj = reflect(d, nr); float cvj = max(0., -dot(d, nr));   // 每一圈像一只很浅的勺子，法线顺着往外歪一点
      day = mix(day, envR(rj), (.05 + .5 * pow(1. - cvj, 2.4)) * .75 * rin * uSet);
      day *= 1. + (fw - .5) * fl * .18 * cK;
      day = mix(day, vec3(1., .992, .985), crest * cK * (.15 + .6 * max(0., fl)));   // 每一圈的外沿：一道细亮棱
      day = mix(day, DEEP, shade * (1. - crest) * cK * .16); }                          // 紧挨着一线影子
    if (frC > .5) {
      frS = normalize(vec2(fhash(nl, 61.) - .5, fhash(nl, 67.) - .5) + 1e-4); frQ = rq0; vec2 st2 = clvStep(dot(rq0, frS), dot(rq0, vec2(-frS.y, frS.x)), float(i)); float fs2 = fract(st2.x), dws = 1. / 27.;
      float stp = (1. - smoothstep(0., dws * 1.1, fs2)) * st2.y, sha = smoothstep(1. - dws * 2.4, 1. - dws * .3, fs2) * st2.y;
      float sl = dot(uR[k] * normalize(t1 * frS.x + t2 * frS.y), uL);
      day = mix(day, vec3(1., .992, .985), stp * kE * (.2 + .55 * max(0., sl)));
      day = mix(day, DEEP, sha * (1. - stp) * kE * .12); } }
  if (uHiF > .001 && uK[k] < .5 && frA < .5) { vec3 rH = reflect(d, nw); float sH = max(dot(rH, uL), .85 * dot(rH, normalize(uL + vec3(0., .7, .3)))), kH = smoothstep(uHiA, uHiA + .22, sH);   // 高光面：朝着灯、正好把光反到眼睛里的那一两个面，整面亮成带一点本色的白（像碧玺晶尖、海蓝宝顶上那几块）；离棱留一线，棱线还在
    vec3 qH = p / s; float grd = .7 + .3 * smoothstep(-.8, .8, dot(qH, t1) + .5 * dot(qH, t2)); vec3 hueH = day / max(.001, max(day.r, max(day.g, day.b))); vec3 hcH = mix(vec3(1., .996, .992), hueH, .2);
    day = mix(day, hcH, clamp(kH * uHiF * grd, 0., .92) * uSet * smoothstep(2.5, 6., dE)); }
  if (uVoxL > .001 && vxA > .001) day = mix(day, vxC / vxA, vxA * uVoxL);
  if (shA > .001) { vec3 hS = day / max(.001, max(day.r, max(day.g, day.b))); day = mix(day, mix(liftC(day, 1.), mix(vec3(1., .995, .99), hS, .4), .55 * uShaftW), shA); } else if (shA < -.001) day = mix(day, deepC(day, .7), -shA * uShaftD);   // 透过来的光柱：在表面那几层之后叠，才看得见   // 阶梯幻影：表面的反光、颜料叠完以后再透出来一些
  if (uEtch > .001 && frA < .5) {   // 蚀像：一片一片挤在一起，大的套小的、一层层往下（钻石八面体面上倒着的三角蚀像；锂辉石柱面上顺着 c 轴拉长的三角蚀痕；绿柱石底面上的六边形蚀坑、柱面上顺着 c 轴压扁的六边形）。同一面上的朝向都一样，一转，整片的同一面墙一起亮
    vec3 aN = abs(nl), n0 = normalize(nl); float okF = uEtchT < .5 ? step(max(abs(aN.x - .57735), max(abs(aN.y - .57735), abs(aN.z - .57735))), .05) : (uEtchT < 1.5 ? 1. - step(.3, abs(n0.y)) : (uEtchT > 2.5 ? step(.3, abs(n0.y)) * (1. - step(.97, abs(n0.y))) : 1. - step(.3, abs(n0.y)) + step(.7, abs(n0.y)))), basal = step(.7, abs(n0.y));   // 绿柱石：只蚀底面和柱面，中间斜着的小面保持光滑
    if (okF > .5 && dE > 2.) {
      vec3 v3 = uEtchT < .5 ? vec3(-sign(nl.x), 0., 0.) : (uEtchT > 1.5 && uEtchT < 2.5 && basal > .5 ? vec3(1., 0., 0.) : vec3(0., 1., 0.)); v3 -= n0 * dot(v3, n0);   // 尖朝哪儿：钻石朝着面的一条棱（和八面体面本身的三角反着），锂辉石、绿柱石顺着 c 轴
      vec2 up2 = normalize(vec2(dot(v3, t1), dot(v3, t2)) + 1e-5), rt2 = vec2(up2.y, -up2.x), rq0 = vec2(dot(p, t1), dot(p, t2)) * U, lp = vec2(dot(rq0, rt2), dot(rq0, up2));
      float chE = ETB * basal * (1. - step(.97, abs(n0.y))), T2 = ETB, el = (uEtchT < .5 || uEtchT > 2.5) ? 1. : (uEtchT < 1.5 ? 2.6 : mix(2.8, 1., basal)), elS = T2 > .5 ? mix(3.2, 1., basal) : 1., kE2 = uEtch * uSet * smoothstep(2., 6., dE), bF = lightOn(nw), best = 0., bestAll = -1e3, stH = 2., flr = 0., bestW = 0., wB = 1., fpE = fpF * U; vec2 bN = vec2(0.); vec3 hueS2 = day / max(.001, max(day.r, max(day.g, day.b)));
      for (int L3 = 0; L3 < 3; L3++) {
        float cs = (L3 == 0 ? 44. : (L3 == 1 ? 18. : 7.5)) * mix(1., mix(.62, .9, basal), T2) * mix(1., .6, chE); vec2 csv = vec2(cs, cs * el), cb = floor(lp / csv); float wL = smoothstep(2.2, 5.5, cs / fpE); if (wL < .01) continue;   // 这一层小到屏幕上放不下：淡掉   // 三层大小：大的、中的、碎的；格子顺着晶体的方向排，所以会排成行
        for (int yy = -1; yy <= 1; yy++) for (int xx = -1; xx <= 1; xx++) {
          vec2 cc = cb + vec2(float(xx), float(yy)), hb = cc + vec2(float(L3) * 13.7 + float(k) * 5.1, float(i) * 2.3), ctr = (cc + .5 + (vec2(hash(hb + 1.3), hash(hb + 5.9)) - .5) * .7) * csv;
          float zone = smoothstep(mix(.36, .38, T2), mix(.6, .66, T2), vn(ctr / mix(115., 150., T2) + vec2(float(k) * 3.3, float(i) * 1.9)));            // 蚀得厉害的一片和干净的一片：有疏有密，中间留干净的面
          if (hash(hb) > mix(.03, (L3 == 0 ? .6 : (L3 == 1 ? .85 : .75)) * mix(1., L3 == 2 ? .45 : 1.02, T2), max(zone, .75 * chE)) * mix(1., 1.25, chE)) continue;   // 斜面上蚀得满一些
          float r = cs * ((uEtchT < .5 || uEtchT > 2.5) ? .5 + .5 * hash(hb + 3.7) : .45 + .45 * hash(hb + 3.7)); vec2 lq = lp - ctr, N1, N2, bw; float C0e, C12, dm;
          if (uEtchT > 1.5 && uEtchT < 2.5) { vec2 sq = vec2(lq.x, lq.y / elS); dm = 1e9; bw = vec2(0., -1.);   // 六边形：六道坑壁；底面上是正六边形，柱面上尖头朝着 c 轴、拉得很长，一排排往上叠（GIA 2024 的「压扁的六边形」）
            for (int e6 = 0; e6 < 6; e6++) { float an = float(e6) * 1.0472 + .5236 * basal; vec2 Nn = vec2(cos(an), sin(an)); float de = r * .5 - dot(sq, Nn); if (de < dm) { dm = de; bw = normalize(vec2(Nn.x, Nn.y / elS)); } } }
          else { if (uEtchT < .5 || uEtchT > 2.5) { N1 = vec2(.866, .5); N2 = vec2(-.866, .5); C0e = r * .5; C12 = r * .5; }
            else { float w = r * .42, hh = r * 2.5; N1 = normalize(vec2(hh, w)); N2 = vec2(-N1.x, N1.y); C0e = hh / 3.; C12 = dot(N1, vec2(w, -hh / 3.)); }
            float d0 = C0e + lq.y, d1 = C12 - dot(lq, N1), d2 = C12 - dot(lq, N2); dm = min(d0, min(d1, d2)); bw = d0 <= min(d1, d2) ? vec2(0., -1.) : (d1 <= d2 ? N1 : N2); }
          bestAll = max(bestAll, dm - (1. - wL) * 5.);
          if (dm <= 0.) continue;
          float cap = step(.45, hash(hb + 8.1)) * r * (.16 + .2 * hash(hb + 4.4)), dep = cap > 0. ? min(dm, cap) : dm;   // 一半平底一半尖底
          if (dep * wL > bestW) { bestW = dep * wL; wB = wL; best = dep; bN = bw; flr = cap > 0. ? step(cap, dm) : 0.; stH = 1.5 + 1.7 * hash(hb + 6.6); } } }
      if (bestAll > -1.) {
        float inA = smoothstep(0., max(.6, fpE), best) * wB, aTL = smoothstep(1.8, 4.2, stH / fpE); vec2 nw2 = bN.x * rt2 + bN.y * up2; vec3 wW = uR[k] * normalize(mix(n0 - (t1 * nw2.x + t2 * nw2.y) * .75, n0, flr)), rw4 = reflect(d, wW);
        float lit4 = lightOn(wW) - bF, tc = fract(best / stH), keepT = step(.3, hash(vec2(floor(best / stH), float(i) + 1.7)));
        day *= 1. + lit4 * (.55 + .2 * (tc - .5) * aTL) * inA * kE2;                                                            // 坑壁：朝光的亮、背光的暗；一级级台阶带一点锯齿明暗
        float fl4 = (pow(max(0., dot(rw4, uL)), 34.) + max(window(rw4, WA), window(rw4, WB) * .7) * .7) * inA * (1. - flr * .6);
        day = mix(day, mix(vec3(1., .995, .99), hueS2, .3), clamp(fl4, 0., 1.) * .88 * kE2);                                // 转到那个角度，整片的同一面墙一起闪
        float soft = mix(1., .42, T2), tl4 = mix(.4 * mix(.9, 1.8, T2) / stH, (1. - smoothstep(0., mix(.9, 1.8, T2), tc * stH)) * keepT, aTL) * step(.8, best) * (1. - flr) * wB, rimW = max(mix(.8, 2.2, T2), fpE), rim = (1. - smoothstep(0., rimW, abs(bestAll))) * mix(.8, 2.2, T2) / rimW;
        day = mix(day, lit4 > 0. ? mix(vec3(1., .99, .98), hueS2, .35 * T2) : DEEP, tl4 * kE2 * (lit4 > 0. ? .5 : .22) * soft);                           // 一层层台阶的细线，大三角里套小三角（绿柱石的柔一些、带一点自己的颜色）
        day = mix(day, lit4 > 0. ? mix(vec3(1., .99, .98), hueS2, .35 * T2) : DEEP, rim * kE2 * (lit4 > 0. ? .5 : .28) * soft); } } }
  // 结构线：颜色跟着受光走。背光是靛，中间是紫，受光的棱带着会变的青和玫瑰色
  float la = 0., dRe = 1e9, alR = 0.; vec3 lc = vec3(0.); vec3 deepL = uDeepL, midL = uMidL; vec3 BKC = mix(midL, deepL, .35);   // bkP：背面的棱、后面那几颗的轮廓换成石头自己的颜色（粉萤石上灰紫的线像裂纹）
  float phase = dot(nv + toView(nN), vec3(.45, .35, .25)) + along * .25 + uTime * .02; vec3 iri = vec3(.58, .64, .74) + vec3(.26, .17, .14) * cos(6.2832 * (phase + vec3(0., .38, .7))); float run = pow(max(0., cos(6.2832 * (phase * 1.7 + .2))), 10.);   // run：沿着受光的棱流过去的一小段亮
  { vec3 q = OL[k] + TF[k] * Dl; bool real = true; for (int j = 0; j < K; j++) { if (j != k && OK[j] && TF[k] > TN[j] && TF[k] < TF[j]) real = false; }                    // 背面的棱：虚线
    if (real) { float al2; int nb2; float dR = faceEdge(k, q, AF[k], Dl, AX[k], AY[k], s, al2, nb2); dRe = dR; alR = al2; if (fract(al2 / .17) < .56) { float a = .3 * lineA(dR, .6) * (1. - uIn) * uBkL; if (a > la) { la = a; lc = mix(vec3(.42, .38, .66), BKC, uBkP); } } } }
  for (int j = 0; j < K; j++) { if (j == k || !OK[j]) continue; bool real = true; for (int q = 0; q < K; q++) { if (q != j && OK[q] && TN[j] > TN[q] && TN[j] < TF[q]) real = false; }                 // 后面那几颗透出来的轮廓：淡
    if (real) { float a = .2 * lineA(SD[j], .6) * uBkL; if (a > la) { la = a; lc = mix(vec3(.42, .38, .66), BKC, uBkP); } } }
  { float e = smoothstep(.12, .7, .5 * (b + bN)), firm = smoothstep(1.2, 2.2, max(tone, toneN)), a = lineA(dF, mix(.66, .8, firm)) * mix(.5 + .3 * smoothstep(.3, .56, wob), .58 + .2 * wob, firm);
    if (a > la) { la = a; lc = e < .5 ? mix(deepL, midL, e * 2.) : mix(midL, mix(mix(midL, vec3(1.), .6), iri, uEdI), (e - .5) * 2.); lc = mix(lc, vec3(1., .97, .9), run * e * .85); if (uGemC > .001) lc = mix(lc, vec3(1., .996, .99), smoothstep(.45, .9, e) * .72 * uGemV); } }
  { float a = lineA(dC, .8) * (.56 + .2 * wob) * uBkL; if (a > la) { la = a; lc = mix(mix(deepL, midL, .25), BKC, uBkP); } }
  float lit = dot(-normalize(gth + vec2(1e-9)), normalize(vec2(LV.x, -LV.y)));                                               // 轮廓这一段朝不朝光
  { float e = smoothstep(-.2, .6, lit), brk = mix(1., smoothstep(.28, .52, vn(pix / 8. + 3.1)), e * .8);   // 外圈：矿物自己的深色。背光一侧实而粗，受光一侧细、断开
    float a = lineA(dS, mix(1.3, .6, e) * (1. - .22 * gN)) * mix(.95 + .05 * wob, .6 + .2 * wob, e) * brk;
    if (a > la) { la = a; lc = mix(deepL * .8, mix(deepL, midL, .6), e); if (uGemC > .001) lc = mix(lc, mix(deepL * .96, mix(deepL, midL, .9), e), uGemV); } }
  { float dn = vn(pix / 70. + 3.7), dn2 = vn(pix / 23. + vec2(9.1, 1.3)), brk3 = .2 + .8 * smoothstep(.3, .74, vn(pix / vec2(52., 96.) + float(k) * 3.1)), dd = (uIn > .001 ? inE * 1.3 : dRe) / (.65 + .7 * dn2);   // 分光的虹彩：不要一整条一样的彩线——一段亮一段淡，宽窄不一，颜色顺着走慢慢变
    day = mix(day, vec3(.62) + .38 * cos(6.2832 * (alR * 1.1 + dot(nv, vec3(1.3, .9, .4)) + dn * 1.5 + dn2 * .3 + vec3(0., .33, .67))), (exp(-dd * dd / 1.3) * 1.25 + exp(-dd / 3.2) * .45) * brk3 * mix(.2, .12, step(.001, uIn)) * uDisp * mix(1., smoothstep(.2, .9, s), gN) * uSet); }   // 芯细而亮，外面一层很淡        // 背面的棱上有一线分出来的颜色，转动时会换
  float rev = smoothstep(0., .1, uLine * 1.2 - length(pix - vec2(384., 400.)) / 520.); la *= mix(rev * .62, 1., uSet); lc = mix(lc, vec3(.52, .5, .74), (1. - uSet) * .6);   // 生长时：线先从中心往外画出来，淡的
  day = mix(day, vec3(.9, .94, .96), .05 * rev * (1. - uSet));
  if (lit < -.1) { float gl = exp(-dS / 11.) * .34 * uSet * mix(.5, 1., smoothstep(1., 2., tone)) * smoothstep(-.1, -.4, lit); { vec3 hR = day / max(.001, max(day.r, max(day.g, day.b))); day = mix(day, mix(GLOW, min(vec3(1.), mix(vec3(1.), hR, .4) * 1.02), gN), gl); } uvc = mix(uvc, uUVc, gl * .8); }   // 光从背面穿出来的那一侧亮一圈
  { vec3 nbP = PN(k, nb); float eFr = max(frA, step(.0006, dot(nbP, nbP) - 1.)) * step(dF, min(dS, dC) + .01); la *= mix(1., .3 + .7 * smoothstep(.3, .62, vn(vec2(along * U / 2.6, float(i) + float(nb) * 1.7))), eFr); if (uGemC > .001) la *= 1. - .62 * eFr; }   // 断开的棱崩得一截一截的
  la *= 1. - .38 * ETB * step(.001, uEtch) - .36 * gN;   // 通透的宝石料：结构线也淡一点，别把石头压暗   // 溶蚀过的绿柱石，棱被溶得圆一些：线淡一点、不那么硬
  if (uGlowK > 1.001) lc = mix(lc, min(vec3(1.), uGlowCol * 1.08), min(1., uGlowK - 1.) * .62);   // 霓虹的棱也发光
  if ((uDbg & 8) != 0) la = 0.; if (gN > .001) { vec3 hO = day / max(.001, max(day.r, max(day.g, day.b))); float lw = 1. - smoothstep(.5, .8, dot(lc, vec3(.3, .55, .15))); lc = mix(lc, deepC(day, .9) * .86, gN * lw * .92); }   // 结构线：深的线是这一处石头自己的深色（粉的那段是莓红，绿的那段是深绿），不是灰
  day = mix(day, lc, la); uvc = mix(uvc, mix(uUVc, iri + .25, .3), la * .36);
  { float er = smoothstep(-.35, .7, lit), brk2 = mix(smoothstep(.42, .68, vn(pix / 5.5 + 8.3)), 1., er);   // 内圈：自己的浅色（暖光或冷光，跟藏色走），受光一侧亮而连贯，背光一侧淡、断开
    vec3 rimc = mix(mix(uHid[3] / max(.05, max(uHid[3].r, max(uHid[3].g, uHid[3].b))), vec3(1.), .5), iri + .1, .35 * uRimI);   // rimIri 0：内圈不带虹彩（粉萤石上青色显脏）
    float r1 = lineA(abs(dS - 2.5), mix(.36, .6, er)) * mix(.25, .9, er) * brk2 * uSet; day = mix(day, rimc, r1); uvc = mix(uvc, vec3(1.), r1 * .25); }
  float eB = ETB * step(.001, uEtch);
  { float sh = max(lineA(abs(dF - 2.6), .5), lineA(abs(dC - 2.6), .5) * .7) * (.6 + .4 * wob) * (1. - smoothstep(.4, 1., tone)) * uSet; float gV = min(1., uGemC) * uGemV; day = mix(day, mix(vec3(1.), vec3(.76) + .24 * cos(6.2832 * (along * 2.3 + dot(nv, vec3(1.1, .7, .4)) + vec3(0., .33, .67))), max(max(eB, gN * .3), gV * .55)), sh * mix(.92, .42, max(max(eB, gN * .55), gV * .8))); uvc = mix(uvc, vec3(1.), sh * .35); }   // 棱里侧那条细线：通透的石头换成很细的分光色
  if (eB > .5) { vec3 hu5 = day / max(.001, max(day.r, max(day.g, day.b))); float bev = (1. - smoothstep(1.2, 9., dF)) * (1. - smoothstep(1.2, 9., dF) * .4), core = 1. - smoothstep(.2, 1.3, dF);   // 棱像磨圆的玻璃：里侧一条带，光在这里拐弯，颜色浓一点；最边上一线亮
    day = mix(day, day * mix(vec3(1.), hu5, .5) * .86, bev * .32 * uSet * (1. - frA)); day = mix(day, mix(vec3(1., .995, .99), hu5, .25), core * .45 * smoothstep(.15, .6, b) * uSet); }
  if (gN > .001) { vec3 hu6 = day / max(.001, max(day.r, max(day.g, day.b))); float core6 = 1. - smoothstep(.2, 1.3, dF), bev6 = (1. - smoothstep(1., 5.5, dF)) * (1. - smoothstep(.8, 2.2, tone)); day = mix(day, pow(max(day, vec3(.002)), vec3(1.2)) * .97, bev6 * .24 * gN * uSet * (1. - frA) * float((uDbg & 128) == 0)); day = mix(day, mix(vec3(1., .995, .99), hu6, .25), core6 * .16 * gN * smoothstep(.15, .6, b) * uSet * (1. - frA)); }   // 棱的里侧一条带：光在这里拐弯，颜色深一点，中间那一片就显得像一扇窗   // 通透的宝石料：棱最边上一线亮，像玻璃
  if (uGemC > .001 && uGemV > .001 && uK[k] < .5) { float coreC = 1. - smoothstep(.2, 1.25, dF), bdC = 1. - smoothstep(1., 8., dF), bevC = bdC * (1. - .4 * bdC), litC = smoothstep(.15, .6, b), kC = uGemV * uSet * (1. - frA);   // 无色的料也要有棱的「厚度」（海蓝宝、碧玺都有）：棱里侧一条带，受光的面上这条带略深一点，把最边上那一线白托出来；背光的面上这条带反而亮，光在这里聚
    day = mix(day, DEEP * (.9 + .2 * day), bevC * .2 * litC * kC); day = mix(day, liftC(day, .5), bevC * .26 * (1. - litC) * kC); day = mix(day, vec3(1., .998, .994), coreC * .62 * litC * kC); }
  if (frA > .5 && uSet > .01) {   // 碎亮点：断面上满是很小的碎面，各朝各的方向；哪一片正好把灯（或窗）反进眼睛，哪一片就亮，转一下就换一批。崩口边上、弧的棱上、台阶上最多
    vec3 n0 = nl / sqrt(1. + frN), pxq = AX[k] - Dl * (dot(n0, AX[k]) / dot(n0, Dl)), pyq = AY[k] - Dl * (dot(n0, AY[k]) / dot(n0, Dl));
    mat2 Ji = inverse(mat2(vec2(dot(pxq, t1), dot(pxq, t2)) * U, vec2(dot(pyq, t1), dot(pyq, t2)) * U));   // 面上的距离换回屏幕上的像素：亮点在屏幕上是圆的，不跟着面压扁
    float obl = smoothstep(.1, .38, abs(dot(n0, Dl))), ga = 0.; vec3 gC = vec3(0.), gcc = vec3(1.), hueS = day / max(.001, max(day.r, max(day.g, day.b))); vec2 ld = normalize(vec2(LV.x, -LV.y) + 1e-4) * .6;
    for (int L2 = 0; L2 < 2; L2++) {
      float cs = L2 == 0 ? 9. : 3.4; vec2 cb = floor(fq / cs);   // 两层：一层亮点，一层更细的碎屑
      for (int yy = -1; yy <= 1; yy++) for (int xx = -1; xx <= 1; xx++) {
        vec2 cc = cb + vec2(float(xx), float(yy)), hb = cc + vec2(float(L2) * 17.3 + float(k) * 3.1, float(i) * 7.7); float h = hash(hb); if (h > .62) continue;
        vec2 h2 = vec2(hash(hb + 1.7), hash(hb + 9.1)); vec3 h3 = vec3(hash(hb + 4.3), hash(hb + 6.9), hash(hb + 2.2));
        vec2 dq = (cc + .5 + (h2 - .5) * .76) * cs - fq, ds = -(Ji * dq); float r2 = dot(ds, ds); if (r2 > 42.) continue;
        float alc; int nbc; float dFc = faceEdge(k, p + (t1 * dq.x + t2 * dq.y) / U, i, Dl, AX[k], AY[k], s, alc, nbc); if (dFc < .6) continue;   // 按亮点自己的中心算：离崩口多远、在不在弧的棱上
        float on = 0.; if (frF > .5) { vec3 cr = conchRing(frQ + dq, nl, float(i)); float f = fract(cr.x); on = (1. - smoothstep(.06, .22, min(f, 1. - f))) * cr.z * uConch; }
        else { vec2 q = frQ + dq, st2 = clvStep(dot(q, frS), dot(q, vec2(-frS.y, frS.x)), float(i)); float f = fract(st2.x); on = (1. - smoothstep(.02, .08, min(f, 1. - f))) * st2.y; }
        float eK = exp(-dFc / (L2 == 0 ? 10. : 7.)), dens = (L2 == 0 ? .07 + .6 * eK + .3 * on : .09 + .62 * eK + .26 * on) * mix(.65, 1., frF);
        if (h > dens) continue;
        // 碎面朝哪儿跟着结构走：同一圈弧上的碎面差不多朝一个方向，同一道台阶也是，崩口边上的夹在两个面之间。所以一转，一整圈、一整道、一整条边一起亮起来又暗下去
        vec3 nm = n0 + (h3 - .5) * mix(.8, 1.45, frF) * (L2 == 0 ? 1. : 1.3), jt = (h3 - .5) * .2; float hs3 = hash(hb + 12.9);
        if (hs3 < on) { if (frF > .5) { vec2 q = frQ + dq; vec3 cr = conchRing(q, nl, float(i)); nm = n0 + normalize(t1 * q.x + t2 * q.y + vec3(1e-5)) * (.3 + .55 * hash(vec2(floor(cr.x + .5), float(i) + 2.3))) + jt; }
          else { vec2 q = frQ + dq; vec2 st2 = clvStep(dot(q, frS), dot(q, vec2(-frS.y, frS.x)), float(i)); nm = n0 + (t1 * frS.x + t2 * frS.y) * (.6 + .5 * hash(vec2(floor(st2.x + .5), float(i) + 5.1))) + jt * .7; } }
        else if (hs3 < on + eK * .8) { vec3 nN2 = PN(k, nbc); nm = mix(n0, nN2 / length(nN2), .3 + .35 * h2.y) + jt * 1.4; }
        vec3 nmw = uR[k] * normalize(nm), rm = reflect(d, nmw);
        float sp = pow(max(0., dot(rm, uL)), 24.) * 1.3 + max(window(rm, WA), window(rm, WB) * .75) * .95 + pow(max(0., dot(rm, uLF)), 20.) * .45 + smoothstep(.62, .92, rm.y) * .36;   // 灯、窗最亮；朝着亮的天的那几片也微微一闪
        float I = clamp(sp * (.8 + .2 * sin(uTime * (1.1 + h3.x) + h * 60.)), 0., 1.3) * obl * (L2 == 0 ? 1. : .5), sz = L2 == 0 ? .45 + .75 * h2.x * h2.x : .38;
        if (I < .03) continue;
        float sg0 = L2 == 0 ? .46 + .42 * sz : .4, sg = max(sg0, .62 / uQ), core = exp(-r2 / (2. * sg * sg)) * sg0 / sg, halo = exp(-r2 / (9. * sg * sg)) * (L2 == 0 ? .6 : .15);   // 细碎屑几乎没有外圈，就是一个利落的小色点                     // 芯不到一个像素；外面一圈很淡
        float cbl = exp(-dot(ds - ld, ds - ld) / (2.6 * sg * sg)), crs = exp(-dot(ds + ld, ds + ld) / (2.6 * sg * sg));      // 一点色散：蓝往一边偏，粉往另一边
        vec3 au = h3.y < .34 ? vec3(.74, .64, .96) : (h3.y < .67 ? vec3(.54, .86, .9) : vec3(.98, .72, .84));
        float star = 0.; if (L2 == 0 && I * sz > .45) { vec2 dr = vec2(.9902 * ds.x - .1395 * ds.y, .1395 * ds.x + .9902 * ds.y); float R = 2.2 + 3.4 * sz * min(1., I), r = sqrt(r2);   // 最亮的几颗带四道细光，和顶点上的小星闪一个样子
          vec2 e4 = abs(vec2(dr.x * 1.34, dr.y)) / R; star = (1. - smoothstep(.86, 1.02, pow(e4.x, .58) + pow(e4.y, .58))) * exp(-r / (R * .5));
          vec2 e5 = abs(vec2(dr.x + dr.y, dr.x - dr.y)) * .7071 / (R * .32); star = max(star, (1. - smoothstep(.85, 1.02, pow(e5.x, .62) + pow(e5.y, .62))) * .6); }
        // 亮点不是纯白：一半是石头自己的颜色，一半是色散出来的光谱色（看的角度一变就沿着光谱换），再带一点淡紫、青或粉。细碎屑颜色浓一些，大亮点的芯淡一些
        vec3 spc = .6 + .4 * cos(6.2832 * (dot(rm, vec3(2.1, 1.3, 1.7)) * 1.4 + h3.z + vec3(0., .33, .67))), tint = mix(mix(spc, hueS, .45), au, .22);
        vec3 coreC = mix(vec3(1.), tint, (L2 == 0 ? .4 : .72) * (1. - .3 * smoothstep(.9, 1.3, I)));
        gC += (mix(au, tint, .5) * halo * .42 + vec3(.98, .6, .82) * crs * .3 + vec3(.5, .74, 1.) * cbl * .3) * I;
        float aG = clamp(core * 1.15 + star, 0., 1.) * min(1., I * 1.3); if (aG > ga) { ga = aG; gcc = coreC; } } }
    gC = min(gC, vec3(.85)) * uSet; day = 1. - (1. - day) * (1. - gC); day = mix(day, gcc, ga * uSet);
    uvc = 1. - (1. - uvc) * (1. - gC * .6); uvc = mix(uvc, mix(vec3(.9, .95, 1.), gcc, .35), ga * .85 * uSet); }   // 亮边
  { vec2 cell = floor(fq / 11.); float h = hash(cell + 3.3); if (h > .988 && dE > 4.) { vec2 ctr = (cell + .5 + (vec2(hash(cell + 1.7), hash(cell + 5.1)) - .5) * .6) * 11.; float dd = length(fq - ctr), tw = pow(max(0., sin(h * 97. + uTime * .9 + dot(nv, vec3(9., 6., 4.)))), 14.) * exp(-dd * dd / 6.) * (tone > .8 ? 1. : .5) * uSet; day += (1. - day) * tw; uvc += (vec3(.84, .91, 1.) - uvc) * tw; } }   // 颗粒上的闪
  if (uUV > .001) {   // 紫外灯下也看得出是一块晶体：白天那一层的明暗（刻面、台阶、棱上的光）按比例留在荧光上；里面再浮着一些会闪的小碎亮
    float dl = dot(day, vec3(.3, .55, .15)); uvc *= clamp(1. + (dl - .74) * 1.5, .62, 1.38); uvc += (vec3(.88, .9, 1.) - uvc) * clamp((dl - .9) * 2.2, 0., .45);
    float sg = 0.; vec3 sc3 = vec3(0.); for (int c = 0; c < 3; c++) { vec3 q = (OL[k] + (tn + th * (.14 + .3 * float(c))) * Dl) / uF[k] * 9. + float(c) * 5.7, fr = fract(q) - .5, ci = floor(q); float h = fract(sin(dot(ci, vec3(12.99, 78.23, 37.71))) * 43758.55);
      if (h > .89) { vec3 o3 = (vec3(fract(h * 17.3), fract(h * 31.7), fract(h * 7.1)) - .5) * .5; float r = length(fr - o3), tw = .35 + .65 * pow(.5 + .5 * sin(uTime * 2.3 + h * 70.), 3.), g = (smoothstep(.24, .03, r) + smoothstep(.5, .12, r) * .22) * tw * (1. - .2 * float(c)); if (g > sg) { sg = g; sc3 = mix(vec3(.9, .93, 1.), vec3(.78, .82, 1.), fract(h * 13.1)); } } }
    uvc += (sc3 - uvc) * sg * .9 * uSet; }
  if (abs(uVib - 1.) > .001) { float lmV = dot(day, vec3(.3, .55, .15)); day = clamp(mix(vec3(lmV), day, uVib), 0., 1.); }
  float covA = 1.; if (dS < .5) { vec3 gd, gu; ground(pix, gd, gu); gu += uUVh * .62; float cov = clamp(dS + .5, 0., 1.); covA = cov; if (uAlpha < .5) { day = mix(gd, day, cov); uvc = mix(gu, uvc, cov); } }
  outC = finish(mix(day, uvc, uUV), pix, covA);
}`;
