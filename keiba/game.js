import * as THREE from "three"; import { GLTFLoader } from "gltf"; import { clone as cloneSkin } from "sku";
window.FILES={"amb.ogg": "amb.mp3", "cheer_beat.ogg": "cheer_beat.mp3", "cheer_big.ogg": "cheer_big.mp3", "cheer_goal.ogg": "cheer_goal.mp3", "cheer_mid.ogg": "cheer_mid.mp3", "cheer_soft.ogg": "cheer_soft.mp3", "cheer_start.ogg": "cheer_start.mp3", "hoof0.ogg": "hoof0.mp3", "hoof1.ogg": "hoof1.mp3", "hoof2.ogg": "hoof2.mp3", "hoof3.ogg": "hoof3.mp3", "hoof4.ogg": "hoof4.mp3", "hoof5.ogg": "hoof5.mp3", "hoof6.ogg": "hoof6.mp3", "hoof7.ogg": "hoof7.mp3", "hoof8.ogg": "hoof8.mp3", "hoof9.ogg": "hoof9.mp3", "neigh1.ogg": "neigh1.mp3", "neigh2.ogg": "neigh2.mp3", "pack.ogg": "pack.mp3", "horse.glb": "horse.glb", "dirt.jpg": "dirt.jpg", "dirt_n.jpg": "dirt_n.jpg", "grass.jpg": "grass.jpg", "grass_n.jpg": "grass_n.jpg", "plate.jpg": "plate.jpg", "sky.jpg": "sky.jpg", "trees.webp": "trees.webp"};
// 競馬の計算(画面と無関係)。keiba_project/keiba.pyw の移植に、位置取り・進路・ペースの駆け引きを足したもの
const STAT_KEYS = ['power', 'stamina', 'accel', 'sustain', 'top', 'focus', 'trust'];
const STAT_JP = ['馬力', '体力', '加速', '持続', '最高速度', '集中力', '信頼'];
const STAT_SHORT = ['力', '体', '加', '持', '速', '集', '信'];
const STYLES = ['逃げ', '先行', '差し', '追込'];
const COLORS = ['#E24B4A', '#378ADD', '#F2B705', '#1D9E75', '#D4537E', '#7F77DD', '#EF7D27', '#5DCAA5',
  '#8B5A2B', '#F4F4F4', '#222222', '#97C459', '#85B7EB', '#ED93B1', '#B4B2A9', '#A32D2D'];
const PERSONALITIES = {
  '勝ち気': '競り合いになると闘志が湧いて伸びる。ただし掛かりやすい',
  '臆病': '馬群に囲まれると力を出し切れず、出遅れもしやすい。そのぶん慎重で、躓きや転倒は少ない。前が開くと速い',
  '気分屋': '日によって出来が大きく変わる。末脚爆発もやる気喪失も起きやすい',
  'のんびり': 'ほとんど掛からずスタミナの消耗も少ないが、エンジンのかかりが遅い',
  '寂しがり': '他の馬のそばだと安心して走れる(風よけが効きやすい)。1頭だけ離れると不安になる',
  '一匹狼': '周りに馬がいない方が気分よく走れる。他の馬の後ろについても風よけの恩恵が少ない',
  '冷静': '掛かりにくく、仕掛けどころの判断も的確',
  '目立ちたがり': '前に行きたがり、先頭に立つと気分よく走る',
};
const NAME_PARTS = ['ブレイズ', 'ミラージュ', 'ストーム', 'グラン', 'ノヴァ', 'ルミナス', 'カゼ', 'ソラ', 'ホシ',
  'ライト', 'ウイング', 'ドリーム', 'サンダー', 'ロード', 'フレア', 'ヴェルデ', 'アトラス',
  'リュウセイ', 'ハヤテ', 'シグナル', 'コメット', 'ミント', 'ラピス', 'オーロラ', 'テンペスト',
  'ユキ', 'アカネ', 'クオン', 'セレナ', 'ジェット', 'マーチ', 'エコー', 'ティアラ', 'バロン'];

// ---- Python の random.Random(seed) と hashlib.md5 の再現(同じ名前なら tkinter 版と同じ馬にするため)
function md5(bytes) {
  const K = [], S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0;
  const n = bytes.length, len = ((n + 8 >> 6) + 1) * 64, b = new Uint8Array(len);
  b.set(bytes); b[n] = 128;
  const dv = new DataView(b.buffer); dv.setUint32(len - 8, n * 8, true);
  let h = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  for (let o = 0; o < len; o += 64) {
    let [a, e, c, d] = h;
    for (let i = 0; i < 64; i++) {
      const q = i >> 4; let f, g;
      if (q === 0) { f = (e & c) | (~e & d); g = i; } else if (q === 1) { f = (d & e) | (~d & c); g = (5 * i + 1) % 16; }
      else if (q === 2) { f = e ^ c ^ d; g = (3 * i + 5) % 16; } else { f = c ^ (e | ~d); g = 7 * i % 16; }
      const x = (a + f + K[i] + dv.getUint32(o + g * 4, true)) >>> 0, s = S[q * 4 + i % 4];
      a = d; d = c; c = e; e = (e + ((x << s) | (x >>> (32 - s)))) >>> 0;
    }
    h = [h[0] + a, h[1] + e, h[2] + c, h[3] + d].map(x => x >>> 0);
  }
  return h.map(x => [0, 8, 16, 24].map(s => ((x >>> s) & 255).toString(16).padStart(2, '0')).join('')).join('');
}
class PyRandom {
  constructor(key) {     // key: 32ビットの語(下位から)
    const m = this.mt = new Uint32Array(624);
    m[0] = 19650218;
    for (let i = 1; i < 624; i++) m[i] = Math.imul(1812433253, m[i - 1] ^ (m[i - 1] >>> 30)) + i;
    let i = 1, j = 0;
    for (let k = 624; k; k--) { m[i] = (m[i] ^ Math.imul(m[i - 1] ^ (m[i - 1] >>> 30), 1664525)) + key[j] + j; i++; j++; if (i > 623) { m[0] = m[623]; i = 1; } if (j >= key.length) j = 0; }
    for (let k = 623; k; k--) { m[i] = (m[i] ^ Math.imul(m[i - 1] ^ (m[i - 1] >>> 30), 1566083941)) - i; i++; if (i > 623) { m[0] = m[623]; i = 1; } }
    m[0] = 0x80000000; this.i = 624; this.next = null;
  }
  u32() {
    const m = this.mt;
    if (this.i >= 624) { for (let k = 0; k < 624; k++) { const y = (m[k] & 0x80000000) | (m[(k + 1) % 624] & 0x7fffffff); m[k] = m[(k + 397) % 624] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0); } this.i = 0; }
    let y = m[this.i++]; y ^= y >>> 11; y ^= (y << 7) & 0x9d2c5680; y ^= (y << 15) & 0xefc60000; y ^= y >>> 18; return y >>> 0;
  }
  random() { const a = this.u32() >>> 5, b = this.u32() >>> 6; return (a * 67108864 + b) / 9007199254740992; }
  gauss(mu, s) {
    let z = this.next; this.next = null;
    if (z === null) { const x = this.random() * 2 * Math.PI, g = Math.sqrt(-2 * Math.log(1 - this.random())); z = Math.cos(x) * g; this.next = Math.sin(x) * g; }
    return mu + z * s;
  }
  below(n) { const k = 32 - Math.clz32(n); let r; do r = this.u32() >>> (32 - k); while (r >= n); return r; }
}
const RNG = {
  random: Math.random,
  uniform: (a, b) => a + (b - a) * Math.random(),
  gauss: (mu, s) => mu + s * Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()),
};
const pick = a => a[Math.floor(Math.random() * a.length)];
function choices(a, w) { let x = Math.random() * w.reduce((p, q) => p + q, 0); for (let i = 0; i < a.length; i++) { x -= w[i]; if (x < 0) return a[i]; } return a[a.length - 1]; }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function grade(v) { for (const [t, g] of [[90, 'S'], [80, 'A'], [70, 'B'], [60, 'C'], [50, 'D'], [40, 'E'], [30, 'F']]) if (v >= t) return g; return 'G'; }

function makeHorse(name, user) {
  const full = md5(new TextEncoder().encode(name)), hex = full.slice(0, 12);
  const hi = parseInt(hex.slice(0, 4), 16), lo = parseInt(hex.slice(4), 16);
  const r = new PyRandom(hi ? [lo, hi] : [lo]);
  const talent = r.gauss(58, 10), stats = {};
  for (const k of STAT_KEYS) stats[k] = Math.max(10, Math.min(100, Math.round(r.gauss(talent, 14))));
  const w = [stats.accel * 1.2 + stats.power * .3, stats.accel + stats.stamina * .5, stats.sustain + stats.top * .5, stats.sustain * 1.2 + stats.top * .3].map(x => x ** 2);
  let x = r.random() * w.reduce((a, b) => a + b, 0), si = 0, cum = w[0];
  while (si < 3 && x >= cum) cum += w[++si];
  const ps = Object.keys(PERSONALITIES);
  const persona = ps[r.below(ps.length)];
  const h = { name, stats, style: STYLES[si], persona, user, look: lo }; randomSkill(h, full); return h;
}
function randomName(taken) {
  for (let i = 0; i < 200; i++) { const n = pick(NAME_PARTS) + pick(NAME_PARTS); if (n.length <= 9 && !taken.has(n) && n.slice(0, 2) !== n.slice(-2)) return n; }
  return 'ナナシ' + (100 + Math.floor(Math.random() * 900));
}

// ---- レース
const BABA_LIST = ['良', '稍重', '重', '不良'], BABA_PEN = { '良': 0, '稍重': .01, '重': .025, '不良': .04 };
const COND_LIST = ['好調', '普通', '不調'], COND_MULT = { '好調': 1.006, '普通': 1, '不調': .994 };
const TOP_BASE = 17.68, TOP_K = .0035, CAP_BASE = 1.07, CAP_K = .0009, FLOOR_BASE = .84, FLOOR_K = .0006;
const PACE_MARGIN = .97, SUS_FADE = .0008, SPURT_SUS = 1.5, HILL_LEN = 300, HILL_LOSS = .035;
const STYLE_PACE = { '逃げ': .952, '先行': .946, '差し': .940, '追込': .935 };
const SHELTER = .75, KICK = .29, DRAIN = .0084, EXP = 5, V_REF = 17.2, HORSE_LEN = 2.4;

// 天候・馬場。wear は 内・中・外 の荒れ(0〜1)、wind はゴール前の直線で向かい風なら正(m/s)、acc は事故の起こりやすさ
const CALM = { surface: '芝', weather: '晴', wind: 0, wear: [0, 0, 0], moist: 10, cushion: 9.5, acc: 1 };
const WEATHERS = ['晴', '曇', '雨', '大雨', '霧', '雪'];
const wearAt = (env, l) => { const w = env.wear; return l < 2 ? w[0] : l < 4 ? lerp1(w[0], w[1], (l - 2) / 2) : l < 7 ? w[1] : l < 9 ? lerp1(w[1], w[2], (l - 7) / 2) : w[2]; };
const lerp1 = (a, b, k) => a + (b - a) * k;
// ダートの向き不向き(-1〜1)。馬力と、馬ごとの生まれつき
const dirtApt = h => Math.max(-1, Math.min(1, (h.stats.power - 58) / 40 + ((((h.look || 1) >>> 3) % 41) - 20) / 32));
// 今日の馬場との相性 ◎○△
function goingMark(h, env, baba) { const m = env.surface === 'ダート' ? dirtApt(h) : baba === '良' ? .2 + (60 - h.stats.power) / 200 : (h.stats.power - 58) / 30; return m > .45 ? '◎' : m > -.05 ? '○' : '△'; }
// 開催日: 天候が移り、馬場の水分と荒れがレースごとに変わる
class Day {
  constructor() { this.n = 0; this.weather = choices(WEATHERS, [40, 30, 14, 5, 7, 4]); this.moist = 9 + Math.random() * 3; if (['雨', '大雨', '雪'].includes(this.weather)) this.moist += 4; this.wear = [.1, .05, 0]; }
  next(pick, surface, acc) {
    if (this.n++) {
      if (this.n > 12) { Object.assign(this, new Day()); this.n = 1; }
      else if (Math.random() < .35) this.weather = { '晴': ['曇'], '曇': ['晴', '雨', '霧'], '雨': ['曇', '大雨'], '大雨': ['雨'], '霧': ['曇', '晴'], '雪': ['曇', '雪'] }[this.weather][Math.floor(Math.random() * { '晴': 1, '曇': 3, '雨': 2, '大雨': 1, '霧': 2, '雪': 2 }[this.weather])];
    }
    if (pick) { if (pick !== this.weather) this.moist = { '晴': 9.5, '曇': 11, '雨': 15, '大雨': 19, '霧': 11.5, '雪': 15 }[pick]; this.weather = pick; }
    this.moist = Math.max(8, Math.min(22, this.moist + { '晴': -1.2, '曇': -.3, '雨': 1.8, '大雨': 3.2, '霧': .2, '雪': 1 }[this.weather] + (Math.random() - .5)));
    const wet = Math.max(0, (this.moist - 11) / 11), w = this.wear; w[0] = Math.min(1, w[0] + .04 + wet * .12); w[1] = Math.min(.8, w[1] + .015 + wet * .05); w[2] = Math.min(.5, w[2] + .004 + wet * .012);
    const baba = this.moist < 12 ? '良' : this.moist < 14.5 ? '稍重' : this.moist < 18 ? '重' : '不良', strong = Math.random() < .25, wind = Math.round((Math.random() * 2 - 1) * (strong ? 12 : 5));
    return { baba, env: { surface, weather: this.weather, wind, wear: surface === '芝' ? [...w] : [wet * .25, wet * .12, 0], moist: this.moist, cushion: Math.max(6.5, 10.6 - (this.moist - 8) * .26 - w[0] * .4), acc } };
  }
}

class Runner {
  constructor(horse, num, cond, baba, dist, rng, env = CALM) {
    const s = horse.stats; this.h = horse; this.num = num; this.s = s; this.name = horse.name;
    const cm = COND_MULT[cond], dirt = env.surface === 'ダート', pen = dirt ? .012 + { '良': 0, '稍重': -.003, '重': -.006, '不良': -.002 }[baba] - dirtApt(horse) * .009 : BABA_PEN[baba] * (1.3 - s.power / 100) + (env.weather === '雪' ? .008 : 0);
    this.top = (TOP_BASE + s.top * TOP_K) * cm * (1 - pen);
    this.acc = 1.8 + s.accel * .0045;
    this.cap = (CAP_BASE + s.stamina * CAP_K) * cm;
    this.eff = 1.08 - s.sustain * .0025;
    const st = horse.style, pe = this.persona = horse.persona;
    this.said = new Set(); this.drainK = 1; this.shelterK = SHELTER;
    if (pe === '気分屋') { const m = rng.gauss(0, .009); this.top *= 1 + m; this.cap *= 1 + m; }
    else if (pe === 'のんびり') { this.acc *= .95; this.drainK = .93; }
    else if (pe === '寂しがり') this.shelterK = SHELTER - .10;
    else if (pe === '一匹狼') this.shelterK = SHELTER + .05;
    const kakariK = { '勝ち気': 1.3, '冷静': .4, 'のんびり': .3 }[pe] ?? 1;
    const delayK = pe === '臆病' ? 1.6 : 1, unmotK = pe === '気分屋' ? 1.6 : 1, zoneK = pe === '気分屋' ? 2 : 1;
    const jitterK = pe === '冷静' ? .7 : 1, safeK = pe === '臆病' ? .5 : 1;
    this.spurt = 450 + s.sustain * SPURT_SUS + { '逃げ': -50, '先行': 0, '差し': 50, '追込': 100 }[st];
    this.spurtPlan = this.spurt;
    this.spurt = Math.max(150, this.spurt - Math.abs(rng.gauss(0, 260 * jitterK * (env.weather === '霧' ? 1.5 : 1) * (1.2 - s.focus / 100))));
    const want = STYLE_PACE[st] + (pe === '目立ちたがり' ? .004 : 0);
    const cost = DRAIN * this.eff * (this.top / V_REF) ** EXP * this.spurtPlan / this.top;
    const budget = this.cap * PACE_MARGIN - cost, cl = Math.max(1, dist - this.spurtPlan);
    const c = budget > 0 ? (budget * V_REF ** EXP / (DRAIN * cl)) ** (1 / (EXP - 1)) : 0;
    this.cruise = Math.max(this.top * .82, Math.min(this.top * want, c));
    this.floor = this.top * (FLOOR_BASE + s.power * FLOOR_K);
    this.sigma = .004 * (1.4 - s.focus / 100) * (env.weather === '大雨' || env.weather === '雪' ? 1.25 : 1);
    Object.assign(this, { energy: this.cap, pos: 0, v: 0, noise: 0, kakari: 0, unmot: false, unmotTimer: 0, zone: false, fallen: false, finish: null, tags: [], lane: 0, spurtT: 0, burn: 0, kick: 1, spurting: false, delay: 0 });
    const f = s.focus, t = s.trust, R = () => rng.random(), U = rng.uniform;
    if (R() < .14 * delayK * (1.25 - f / 100)) this.delay = U(.5, 1.8);
    const ev = [], ac = env.acc, slip = baba === '不良' ? 1.6 : baba === '重' ? 1.3 : 1;
    // いろいろなアクシデント
    if (R() < .022 * ac * (1.5 - t / 100) * (pe === '気分屋' ? 1.6 : 1)) { this.delay = U(2, 3.6); this.rear = true; }
    if (R() < .012 * ac) ev.push([U(.02, .9) * dist, 'shoe']);
    if (R() < .010 * ac) ev.push([U(.02, .8) * dist, 'stirrup']);
    if (R() < .004 * ac * (1.6 - t / 100)) ev.push([U(.0, .06) * dist + 8, 'unseat']);
    if (R() < .0035 * ac) ev.push([U(.3, .9) * dist, 'pullup']);
    if (R() < .014 * ac * (1.4 - t / 100)) ev.push([U(.3, .75) * dist, 'wander']);
    if (R() < .05 * ac * (1.45 - t / 100)) ev.push([dist - U(70, 320), 'drift', R() < .6 ? -1 : 1]);
    if (R() < .40 * kakariK * (1.2 - t / 100)) ev.push([U(.05, .5) * dist, 'kakari', U(6, 16) * (1.5 - t / 100)]);
    if (R() < .10 * unmotK * (1.35 - f / 100)) ev.push([U(.2, .85) * dist, 'unmot']);
    if (R() < .08 * safeK * slip * (.6 + .4 * ac) * (1.3 - f / 100)) ev.push([U(.1, .9) * dist, 'stumble']);
    if (R() < .012 * ac * safeK * (1.3 - f / 100) * slip) ev.push([U(.1, .95) * dist, 'fall']);
    if (R() < .08 * zoneK * (f / 100)) ev.push([dist - U(150, 400), 'zone']);
    this.events = ev.sort((a, b) => a[0] - b[0]);
    // 作戦: 先頭からの距離、走りたい位置、直線での進路、まくり
    this.slot = { '逃げ': 1.5 + R() * 2, '先行': 3 + R() * 5, '差し': 6 + R() * 5, '追込': 10 + R() * 5 }[st];
    this.pref = pe === '臆病' || pe === '一匹狼' ? 2.2 + R() * 1.6 : R() * 2.4;
    this.planLane = st === '逃げ' ? 0 : R() < (st === '追込' || st === '差し' ? .62 : .35) ? 4.5 + R() * 5 : R() * 2.5;
    this.makuriAt = (st === '差し' || st === '追込') && R() < .16 * s.stamina / 60 ? U(720, 950) : 0;
    this.makuri = false; this.blocked = false; this.blockT = 0; this.thinkT = R() * .5; this.pass = []; this.want = 0; this.f3 = 0;
    this.skillRoll = R(); this.skillOn = false; this.skillM = 1; this.scared = 1; this.awake = 0; if (horse.skill === 'awake') { this.slot = 24; this.drainK *= .95; this.makuriAt = 0; this.spurt = 500; }
    this.lane = this.goal = (num - 1) * .95; this.bumpAt = -9; this.driftT = 0; this.wanderT = 0; this.hurt = new Map();
  }
  get active() { return this.finish === null && !this.fallen; }
}

class Race {
  constructor(entries, dist, baba, rng = RNG, verbose = false, env = CALM) {
    Object.assign(this, { env, dist, baba, rng, verbose, t: 0, order: [], log: [], done: false });
    this.runners = entries.map(([h, num, cond]) => new Runner(h, num, cond, baba, dist, rng, env));
    // ペース: 逃げたい馬が多いほど速くなる
    const nf = this.runners.filter(r => r.h.style === '逃げ').length, sc = Math.max(.6, Math.min(1.25, this.runners.length / 12));
    this.pace = [.996, 1.003, 1.01, 1.015, 1.018][Math.min(4, nf)] + rng.gauss(0, .004) + (env.surface === 'ダート' ? .004 : 0);
    for (const r of this.runners) r.slot *= sc;
    for (const r of this.runners) if (r.h.skill) this.prepSkill(r);
    for (const r of this.runners) if (r.delay > 0) { r.tags.push(r.rear ? '立ち上がる' : '出遅れ'); this.say(r, r.rear ? 'ゲートで立ち上がった！ 大きく出遅れ' : '出遅れた！'); }
  }
  say(r, text) { if (this.verbose) this.log.push({ t: this.t, r, text: `${r.num}番 ${r.name}、${text}` }); }
  apply(r, kind, param) {
    if (kind === 'kakari') { r.kakari = param; r.tags.push('掛かり'); this.say(r, '掛かり気味！ 行きたがっている'); }
    else if (kind === 'unmot') { r.unmot = true; r.unmotTimer = 5; r.tags.push('やる気↓'); this.say(r, '走る気をなくしている…'); }
    else if (kind === 'stumble') { r.v *= .55 + r.s.power * .002; r.tags.push('躓き'); r.stumbleAt = this.t; this.say(r, '躓いた！'); }
    else if (kind === 'fall') { this.stop(r, '転倒', '転倒！ 競走中止'); this.pileup(r); }
    else if (kind === 'unseat') { r.loose = true; this.stop(r, '落馬', '騎手が落ちた！ カラ馬が走っている'); }
    else if (kind === 'pullup') { r.pull = true; this.stop(r, '競走中止', '様子がおかしい…騎手が止めた'); }
    else if (kind === 'shoe') { r.top *= .992; r.floor *= .992; r.tags.push('落鉄'); this.say(r, '蹄鉄が外れたか'); }
    else if (kind === 'stirrup') { r.top *= .988; r.floor *= .988; r.cruise *= .994; r.tags.push('鐙外れ'); this.say(r, '騎手の足が鐙から外れた！'); }
    else if (kind === 'wander') { r.wanderT = 5; r.tags.push('外へ逃げる'); this.say(r, '外へふくれていく！'); }
    else if (kind === 'drift') { if (r.energy < r.cap * .6 || r.s.trust < 75) { r.driftT = 1.7; r.driftTo = r.lane + param * (2 + this.rng.random() * 1.4); r.tags.push('斜行'); this.say(r, param < 0 ? '内へよれた！' : '外へよれた！'); } }
    else if (kind === 'zone') { r.zone = true; r.tags.push('末脚爆発'); this.say(r, 'ここで末脚爆発！'); }
  }
  stop(r, tag, text) { r.fallV = r.v; r.fallen = true; r.v = 0; r.tags.push(tag); this.say(r, text); }
  // 転倒した馬のすぐ後ろは、巻き込まれるか、よける
  pileup(f) {
    for (const o of this.runners) if (o.active && o !== f && o.h.skill !== 'lucky') {
      const d = f.pos - o.pos; if (d < .3 || d > 11 || Math.abs(o.lane - f.lane) > .95) continue;
      const x = this.rng.random(), skill = .5 + o.s.focus / 200;
      if (x < .2 * (1.35 - skill)) { this.stop(o, '巻き込まれ', '巻き込まれて転倒！'); }
      else if (x < .6) { o.v *= .72; o.stumbleAt = this.t; o.tags.push('不利'); this.say(o, 'よけきれず大きく失速！'); }
      else { o.v *= .9; o.goal = o.lane + 1.3; this.say2(o, 'なんとかかわした'); }
    }
  }
  // 接触。a が b を押す。強い当たりだと、よろけたり騎手が落ちたりする
  bump(a, b, hard) {
    if (this.t - a.bumpAt < 2 || this.t - b.bumpAt < 2) return;
    const R = () => this.rng.random(); let w = b.s.power > a.s.power + 12 ? a : b; if (['iron', 'lucky'].includes(w.h.skill) || w.rampage) w = w === a ? b : a; const s = w === a ? b : a;
    a.bumpAt = b.bumpAt = this.t; a.bumpDir = Math.sign(a.lane - b.lane) || 1; b.bumpDir = -a.bumpDir;
    const k = hard ? .05 + R() * .07 : .02 + R() * .03; w.v *= 1 - k; s.v *= 1 - k * .35; w.lane = Math.max(0, w.lane + w.bumpDir * (hard ? .45 : .2));
    if (a.driftT > 0) a.hurt.set(b, (a.hurt.get(b) || 0) + k); else if (b.driftT > 0) b.hurt.set(a, (b.hurt.get(a) || 0) + k);
    if (hard) {
      if (!w.tags.includes('接触')) w.tags.push('接触'); this.say(a, `${b.num}番 ${b.name}と激しく接触！`);
      const x = R(); if (x < .035 * this.env.acc * (1.5 - w.s.focus / 100)) { w.loose = true; this.stop(w, '落馬', '接触のはずみで騎手が落ちた！'); }
      else if (x < .2) { w.v *= .86; w.stumbleAt = this.t; }
      else if (x < .42 && w.kakari <= 0 && w.s.trust < 70 && this.dist - w.pos > 500) { w.kakari = 5; w.tags.push('掛かり'); }
    }
  }
  // 審議: よれて後ろの馬の走りを妨げ、先着していたら降着
  inquiry() {
    for (const o of [...this.order]) for (const [v, k] of o.hurt) {
      if (k < .035 || (!o.rampage && !o.tags.includes('斜行'))) continue; const i = this.order.indexOf(o), j = this.order.indexOf(v), gap = j < 0 ? 9 : v.finish - o.finish;
      const down = j > i && (gap < 1.1 || (o.rampage && gap < 2.2)) && this.rng.random() < (o.rampage ? .55 : gap < .5 ? .75 : .45);
      if (down) { this.order.splice(i, 1); this.order.splice(this.order.indexOf(v) + 1, 0, o); o.demoted = true; o.tags.push('降着'); }
      (this.judged ??= []).push({ o, v, down });
      if (down) break;
    }
  }
  once(r, key, text) { if (!r.said.has(key)) { r.said.add(key); this.say(r, text); } }
  personaEffect(r, spurting, isLeader) {
    const pe = r.persona;
    if (pe === '勝ち気' && spurting && r._duel) { this.once(r, 'duel', '競り合いで闘志に火がついた！'); return 1.012; }
    if (pe === '臆病') { if (r._near >= 3) { if (r.pos > 150) this.once(r, 'pack', '馬群に囲まれて怖がっている'); return .996; } if (r._near === 0) return 1.004; }
    if (pe === '寂しがり' && r._alone) { this.once(r, 'alone', '1頭だけ離れて不安そう'); return .993; }
    if (pe === '一匹狼' && r._alone) { this.once(r, 'alone', '周りに馬がいなくて気分よく走っている'); return 1.012; }
    if (pe === '目立ちたがり' && isLeader) { this.once(r, 'lead', '先頭に立って気分よさそう'); return 1.002; }
    return 1;
  }
  // 1コマ進める。縦(pos)だけでなく横(lane)も計算に入る: 前が詰まる・外を回ると損・内外の進路選び
  isCurve(pos) { const u = (((FIN - this.dist + pos) % LAP) + LAP) % LAP, A = 2 * HS, C = Math.PI * TR; return (u > A && u < A + C) || u > 2 * A + C; }
  // 騎手の判断(約0.5秒ごと): 進路を選ぶ
  think(r, live, spurting, remaining, want) {
    const eager = spurting || r.makuri, cur = this.isCurve(r.pos), env = this.env, w0 = wearAt(env, r.lane);
    let best = -1e9, bl = r.lane;
    const maxL = Math.max(6, this.runners.length * .95);
    for (let k = -3; k <= 3; k++) {
      const c = k === 0 ? r.lane : Math.round((r.lane + k) * 2) / 2; if (c < 0 || c > maxL) continue;
      let clear = 24, ok = true;
      for (const o of live) {
        if (o === r) continue; const d = o.pos - r.pos, l = o.lane;
        if (k && Math.abs(d) < 3.1 && (c > r.lane ? l > r.lane && l < c + .95 : l < r.lane && l > c - .95)) { ok = false; break; }
        if (d > 1.5 && d < 24 && Math.abs(l - c) < .88) clear = Math.min(clear, Math.max(0, d - 2.5) + Math.max(0, o.v - want) * 5);
      }
      if (!ok) continue;
      let s = k === 0 ? .35 : 0;
      if (eager) s += clear * .3 - Math.abs(c - r.lane) * .45 - Math.abs(c - r.planLane) * (remaining < 700 ? .22 : .05) - (cur ? c * .42 : 0);
      else s += clear * (r.blocked ? .12 : .015) - Math.abs(c - r.pref) * .55 - (cur ? c * .25 : c * .06);
      s -= (wearAt(env, c) - w0) * 4.5 + (remaining < 400 ? Math.max(0, 2.6 - c) * .14 : 0);
      if (s > best) { best = s; bl = c; }
    }
    r.goal = bl;
  }
  step(dt) {
    const { rng, dist } = this;
    const live = this.runners.filter(r => r.active).sort((a, b) => a.pos - b.pos), L = live.length;
    for (let i = 0; i < L; i++) {
      const r = live[i]; r._shelter = false; let cnt = 0, closest = 99; r._front = null; let fg = 99;
      for (let j = 0; j < L; j++) if (j !== i) {
        const o = live[j], d = o.pos - r.pos, ad = Math.abs(d), l = Math.abs(o.lane - r.lane);
        if (ad > 30) continue;
        if (d > .5 && d < 5.5 && l < 1.3) r._shelter = true;
        const e = Math.hypot(d, l * 1.25); if (e < closest) closest = e; if (e < 5) cnt++;
        if (d > 1.2 && l < .74 && d < fg) { fg = d; r._front = o; }
      }
      r._gap = fg; r._near = cnt; r._duel = closest < 2.6; r._alone = closest > 8;
    }
    const leader = live[L - 1], keep = Math.exp(-dt / 2.5), nk = 5 * Math.sqrt(1 - keep * keep), leadV = leader ? leader.v : 0, leadPos = leader ? leader.pos : 0;
    if (leader && !this.rec1000 && leadPos >= 1000 && dist > 1400) { this.rec1000 = this.t - (leadPos - 1000) / Math.max(1, leadV); }
    for (const [key, rem] of [['c3', Math.PI * TR + FIN], ['c4', FIN + 40]]) if (leader && !this[key] && dist - leadPos < rem && rem < dist - 100) { this[key] = true; this.standings().forEach((r, i) => { if (!r.fallen) r.pass.push(i + 1); }); }
    for (const r of this.runners) {
      if (!r.active || this.t < r.delay) continue;
      while (r.events.length && r.pos >= r.events[0][0]) { const [, k, p] = r.events.shift(); this.apply(r, k, p); if (r.fallen) break; }
      if (r.fallen) continue;
      const remaining = dist - r.pos; let spurting = false, target, dm;
      // まくり: 流れが遅いとき、後ろの馬が早めに外から動く
      if (!r.makuri && r.makuriAt && remaining < r.makuriAt && remaining > r.spurt + 60) { if (leadV < leader.top * .947 && leadPos - r.pos > 6) { r.makuri = true; this.say(r, '外からまくっていく！'); } else r.makuriAt = 0; }
      if (r.kakari > 0) {
        target = r.top * .995; dm = 2.2; r.kakari -= dt; r.burn += dt;
        if (r.kakari <= 0) this.say(r, '落ち着いた');
      } else if (remaining > r.spurt) {
        // 道中: 脚質ごとの「先頭からの距離(slot)」を守る。無理はしない(自分の持つ速さの範囲)
        dm = 1; const gap = leadPos - r.pos, early = r.pos < 350;
        if (r === leader) { target = r.cruise * this.pace; if (r.pos > 300 && r.pos < 420) this.once(r, 'hana', 'ハナを切った'); }
        else if (r.h.style === '逃げ' && r.pos < 450 && gap < 8) target = r.cruise * 1.014;            // ハナ争い
        else {
          const slot = r.makuri ? 1.5 : r.slot;
          target = leadV + Math.max(-.55, Math.min(.65, (gap - slot) * .07));
          if (!r.makuri && r.pos > 150 && r.lane > r.pref + 1.2) target -= .22;      // 外を回らされたら、少し下げて内へ入れる
          target = Math.max(r.cruise * (early ? .97 : .962), Math.min(r.cruise * (r.makuri ? 1.03 : early ? 1.02 : 1.01), target));
        }
      } else {
        if (r.spurtT === 0) {
          const need = DRAIN * r.eff * (r.top / V_REF) ** EXP * Math.max(remaining, 1) / r.top;
          r.kick = 1 + KICK * Math.max(0, Math.min(.3, (r.energy - need) / r.cap));
          // 覚醒: 後ろにいるほど伸びる大外一気。不発もある
          if (r.h.skill === 'awake') {
            if (r.skillRoll < SKILLS.awake.p) { const k = r.h.skillK || 1; r.awake = 1 + k * (.045 + .075 * Math.max(0, Math.min(1, (leadPos - r.pos) / 24))); r.energy = Math.max(r.energy, r.cap * .25); r.passed = live.filter(o => o.pos > r.pos).length; r.planLane = Math.min(9, 3 + live.filter(o => o.pos > r.pos - 2).reduce((m, o) => Math.max(m, o.lane), 0)); this.fire(r, 1, '大外から一気に来た！！'); }
            else { r.tags.push('不発'); this.say(r, 'まだ眠っている…'); r.sleep = true; }
          } else if (remaining > 250) { const ahead = live.filter(o => o.pos > r.pos + 1).length; if (ahead > 3) this.say2(r, r.planLane > 4 ? '外へ持ち出す' : '内を突く'); }
        }
        r.spurtT += dt;
        const fade = 1 - SUS_FADE * (1.2 - r.s.sustain / 100) * r.spurtT;
        target = r.top * fade * r.kick * (r.zone ? 1.012 : 1) * (r.awake || 1) * (1 - .0025 * r.burn);
        dm = r.eff; spurting = true;
        // 楽に抜け出した馬は流し、大きく遅れた馬は無理をしない
        if (remaining < 90 && r === leader && L > 1 && r.pos - live[L - 2].pos > 11) target *= .984;
        else if (remaining < 250 && leadPos - r.pos > 45) target *= .975;
      }
      r.spurting = spurting;
      if (remaining < HILL_LEN) target *= 1 - HILL_LOSS * (1.2 - r.s.power / 100);
      // 荒れた所・風・砂かぶり
      const env = this.env, wr = wearAt(env, r.lane); if (wr) target *= 1 - wr * .013 * (1.25 - r.s.power / 100);
      let windK = 1; if (env.wind) { const u = (((FIN - dist + r.pos) % LAP) + LAP) % LAP, st = u < 2 * HS ? 1 : (u > 2 * HS + Math.PI * TR && u < 4 * HS + Math.PI * TR) ? -1 : 0, h = env.wind * st; if (h) { target *= 1 - h * .0007 * (r._shelter && h > 0 ? .4 : 1); windK = 1 + h * .009 * (r._shelter && h > 0 ? .3 : 1); } }
      if (env.surface === 'ダート' && r._front && r._gap < 6 && !spurting) { target *= r.persona === '臆病' ? .992 : .999; if (r.persona === '臆病') this.once(r, 'sand', '砂をかぶるのを嫌がっている'); }
      if (r.h.skill) target *= this.useSkill(r, spurting, remaining, leader, live);
      if (r.awake && r.passed !== undefined && !r.gobo) { const n = r.passed - live.filter(o => o.pos > r.pos).length; if (n >= 4 && remaining < 260) { r.gobo = true; this.say(r, `${n}頭ごぼう抜き！！ とんでもない脚だ！`); if (this.verbose) this.log[this.log.length - 1].skill = true; } }
      if (r.scared < 1) { target *= r.scared; r.scared = 1; }
      target *= this.personaEffect(r, spurting, r === leader);
      if (r.unmot) {
        target *= .93; r.unmotTimer -= dt;
        if (r.unmotTimer <= 0) { if (rng.random() < r.s.trust / 250) { r.unmot = false; this.say(r, '騎手の励ましでやる気を取り戻した'); } else r.unmotTimer = 5; }
      }
      if (r.energy <= 0) target = Math.min(target, r.floor);
      r.noise = Math.max(-.03, Math.min(.03, r.noise * keep + rng.gauss(0, r.sigma * nk)));
      target *= 1 + r.noise;
      r.want = target; r.blocked = false;
      // 前の馬に追突しない。詰まったら待つか、進路を探す
      if (r._front) { const lim = Math.max(0, r._front.v) + (r._gap - 2.75) / .85; if (lim < target) { r.blocked = target - lim > .25; target = Math.max(lim, r._front.v * .9); if (r._gap < 2.5) target = Math.min(target, r._front.v - .25); } }
      if (r.blocked && spurting) { r.blockT += dt; if (r.blockT > 1.2 && remaining < 420) this.once(r, 'wall', '前が壁！'); }
      if (r.v < target) {
        const a = spurting ? r.acc * (1 + r.s.power * .003) * (.75 + r.s.trust * .004) : r.acc;
        r.v = Math.min(target, r.v + a * dt);
      } else r.v = Math.max(target, r.v - (r._front && r._gap < 6 ? 3 : 1.2) * dt);
      if (r._shelter && !spurting) dm *= r.shelterK;
      dm *= r.drainK * windK;
      r.energy -= DRAIN * dm * (r.v / V_REF) ** EXP * dt;
      // 横の動き
      if ((r.thinkT -= dt) <= 0) { r.thinkT += .5; if (r.pos > 70) this.think(r, live, spurting, remaining, r.want); }
      if (r.driftT > 0) { r.driftT -= dt; r.goal = Math.max(0, r.driftTo); } else if (r.wanderT > 0) { r.wanderT -= dt; r.goal = Math.min(13, r.lane + 2); target *= .985; r.v *= 1 - .006 * dt; }
      if (r.pos > 70) {
        const rate = r.awake ? 1.9 : spurting || r.makuri || r.pos < 450 ? 1.0 : .6; let m = Math.max(-rate * dt, Math.min(rate * dt, r.goal - r.lane));
        for (const o of live) if (r.driftT <= 0 && r.wanderT <= 0 && o !== r && Math.abs(o.pos - r.pos) < 3) { const l = o.lane - r.lane; if (m > 0 && l > 0 && l < m + .95) m = Math.max(0, l - .95); if (m < 0 && l < 0 && l > m - .95) m = Math.min(0, l + .95); }
        r.lane += m;
      }
      // 外を回ると、コーナーで長い距離を走ることになる
      const adv = this.isCurve(r.pos) ? 1 / (1 + (r.lane - 1) * .0022) : 1, pv = r.v * adv;
      r.pos += pv * dt;
      if (!r.f3 && r.pos >= dist - 600) r.f3 = this.t + dt - (r.pos - dist + 600) / Math.max(1, pv);
      if (r.pos >= dist) {
        r.finish = this.t + dt - (r.pos - dist) / Math.max(pv, 1); r.pos = dist; this.order.push(r);
        if (this.order.length === 1) this.say(r, '1着でゴールイン！');
      }
    }
    // 体が重ならないように押し合う
    for (let i = 0; i < L; i++) for (let j = i + 1; j < L && live[j].pos - live[i].pos < 2.9; j++) {
      const a = live[i], b = live[j], d = Math.abs(a.lane - b.lane); if (Math.abs(a.pos - b.pos) > 2.5 || d >= 1.02 || !a.active || !b.active) continue;
      const dr = a.driftT > 0 || b.driftT > 0 || a.wanderT > 0 || b.wanderT > 0, pk = a.num * 100 + b.num, seen = dr && (this.pairs ??= new Set()).has(pk), pr = dr ? (seen ? 0 : Math.min(.9, .6 * Math.sqrt(this.env.acc))) : (a.spurting && b.spurting ? .03 : this.isCurve(a.pos) ? .012 : .003) * this.env.acc * dt; if (dr) this.pairs.add(pk);
      if (a.pos > 60 && rng.random() < pr) { const A = b.driftT > 0 ? b : a, B2 = A === a ? b : a; this.bump(A, B2, rng.random() < (dr ? .6 : .34)); }
      if (d >= .92) continue;
      const out = a.lane >= b.lane ? a : b, inn = out === a ? b : a, m = Math.min(1.4 * dt, .92 - d); out.lane += m; if (inn.lane > m * .4) inn.lane -= m * .4;
    }
    this.t += dt;
    if (this.runners.every(r => !r.active)) { this.done = true; this.order.sort((a, b) => a.finish - b.finish); this.inquiry(); }
  }
  say2(r, text) { if ((this.say2N = (this.say2N || 0) + 1) <= 3) this.say(r, text); }
  standings() {
    return [...this.runners].sort((a, b) => (a.fallen - b.fallen) || ((b.finish !== null) - (a.finish !== null)) || ((a.finish || 0) - (b.finish || 0)) || (b.pos - a.pos));
  }
}

// 予想紙の展開予想と、終わったあとのペース判定
function paceForecast(entries) {
  const f = entries.filter(([h]) => h.style === '逃げ');
  return f.length === 0 ? '逃げ馬不在　スロー濃厚' : f.length === 1 ? `${f[0][0].name}の単騎逃げ　落ち着いた流れ` : f.length === 2 ? '逃げ2頭　平均ペースか' : `逃げ${f.length}頭　ハイペース含み`;
}

function plackettLuce(orders, k, iters = 60) {
  const beat = Array(k).fill(.3), sum = a => a.reduce((p, q) => p + q, 0);
  for (const [fin, out] of orders) { const st = out.length ? fin.length : fin.length - 1; for (let i = 0; i < st; i++) beat[fin[i]]++; }
  let s = Array(k).fill(1);
  for (let it = 0; it < iters; it++) {
    const den = Array(k).fill(.3 * k / sum(s));
    for (const [fin, out] of orders) {
      const st = out.length ? fin.length : fin.length - 1;
      let rest = 0, acc = 0; for (const i of fin) rest += s[i]; for (const i of out) rest += s[i];
      fin.forEach((i, t) => { if (t < st) acc += 1 / rest; den[i] += acc; rest -= s[i]; });
      for (const i of out) den[i] += acc;
    }
    s = beat.map((b, i) => b / den[i]); const tot = sum(s); s = s.map(x => x / tot);
  }
  return s;
}
function simOnce(entries, dist, baba, env = CALM) { const r = new Race(entries, dist, baba, RNG, false, env); let g = 0; while (!r.done && g++ < 4000) r.step(.25); return r; }
// 画面を止めないよう少しずつ計算する
async function computeWinProbs(entries, dist, baba, n = 200, tick = null, env = CALM) {
  const k = entries.length, idx = new Map(entries.map((e, i) => [e[1], i])), wins = Array(k).fill(0), orders = [];
  for (let c = 0; c < n; c++) {
    const r = simOnce(entries, dist, baba, env);
    if (r.order.length) { const fin = r.order.map(x => idx.get(x.num)); wins[fin[0]]++; orders.push([fin, r.runners.filter(x => x.fallen).map(x => idx.get(x.num))]); }
    if (c % 10 === 9) { if (tick) tick((c + 1) / n); await new Promise(f => setTimeout(f)); }
  }
  const pl = plackettLuce(orders, k), PRIOR = 10;
  return wins.map((w, i) => (w + PRIOR * pl[i]) / (orders.length + PRIOR));
}

// ---- 馬券
const BET_TYPES = { '単勝': [1, true, .80], '複勝': [1, false, .72], '馬連': [2, false, .775], '馬単': [2, true, .75], 'ワイド': [2, false, .75], '三連複': [3, false, .75], '三連単': [3, true, .725] };
const BET_HELP = {
  '単勝': '1着を当てる', '複勝': '3着以内に入る馬を当てる', '馬連': '1着と2着の2頭(順番は問わない)', '馬単': '1着と2着を順番どおり',
  'ワイド': '3着以内に入る2頭(順番は問わない)', '三連複': '1〜3着の3頭(順番は問わない)', '三連単': '1・2・3着を順番どおり',
};
const OWNER_PRIZE = [5000, 2000, 1300, 800, 500];
class OddsBook {
  constructor(p) { this.p = p; this.n = p.length; this.placeN = this.n >= 8 ? 3 : 2; }
  p2(i, j) { const p = this.p; return p[i] * p[j] / Math.max(1e-9, 1 - p[i]); }
  p3(i, j, k) { const p = this.p; return this.p2(i, j) * p[k] / Math.max(1e-9, 1 - p[i] - p[j]); }
  prob(kind, ix) {
    const n = this.n, [a, b, c] = ix, all = [...Array(n).keys()];
    const six = (a, b, c) => this.p3(a, b, c) + this.p3(a, c, b) + this.p3(b, a, c) + this.p3(b, c, a) + this.p3(c, a, b) + this.p3(c, b, a);
    switch (kind) {
      case '単勝': return this.p[a];
      case '複勝': {
        let v = this.p[a]; for (const j of all) if (j !== a) v += this.p2(j, a);
        if (this.placeN === 3) for (const j of all) for (const k of all) if (j !== k && j !== a && k !== a) v += this.p3(j, k, a);
        return Math.min(v, .999);
      }
      case '馬連': return this.p2(a, b) + this.p2(b, a);
      case '馬単': return this.p2(a, b);
      case 'ワイド': { let v = 0; for (const k of all) if (k !== a && k !== b) v += six(a, b, k); return Math.min(v, .999); }
      case '三連複': return six(a, b, c);
      default: return this.p3(a, b, c);
    }
  }
  odds(kind, ix) { return Math.max(1.1, Math.min(99999.9, Math.round(BET_TYPES[kind][2] / Math.max(1e-6, this.prob(kind, ix)) * 10) / 10)); }
}
function betHit(kind, nums, top, placeN) {
  const eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]), has = n => top.length >= n && nums.every(x => top.slice(0, n).includes(x));
  switch (kind) {
    case '単勝': return eq(top.slice(0, 1), nums);
    case '複勝': return top.slice(0, placeN).includes(nums[0]);
    case '馬連': return has(2);
    case '馬単': return eq(top.slice(0, 2), nums);
    case 'ワイド': return nums.every(x => top.slice(0, 3).includes(x));
    case '三連複': return has(3);
    default: return eq(top.slice(0, 3), nums);
  }
}
// オッズは小数1桁なので、整数にしてから10円未満を切り捨てる(100円×2.3倍が220円になるのを防ぐ)
const payout = (amt, odds) => Math.floor(amt * Math.round(odds * 10) / 100) * 10;
const betLabel = (kind, nums) => kind + ' ' + nums.join(BET_TYPES[kind][1] && nums.length > 1 ? '→' : '-');
function marginText(dt, v) {
  const l = dt * v / HORSE_LEN;
  for (const [x, s] of [[.05, 'ハナ'], [.15, 'アタマ'], [.3, 'クビ'], [.6, '1/2'], [.85, '3/4']]) if (l < x) return s;
  if (l > 10) return '大差';
  const b = [1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10].reduce((p, q) => Math.abs(q - l) < Math.abs(p - l) ? q : p);
  return Math.floor(b) + ({ .25: ' 1/4', .5: ' 1/2', .75: ' 3/4' }[b % 1] || '');
}
function timeText(t) { const x = Math.round(t * 10), m = Math.floor(x / 600), r = x % 600; return `${m}:${String(Math.floor(r / 10)).padStart(2, '0')}.${r % 10}`; }

// ---- コース(1周1800m、左回り、下の直線の右寄りがゴール)
const PX = 1800 / (760 + 2 * Math.PI * 130), HS = 190 * PX, TR = 130 * PX, FIN = 320 * PX, LAP = 1800;
// u: 下の直線の左端からの距離、off: 内ラチから外への距離 → 座標と進行方向
function trackAt(u, off, o = {}) {
  u = ((u % LAP) + LAP) % LAP; const A = 2 * HS, C = Math.PI * TR; let x, z, nx, nz;
  if (u < A) { x = -HS + u; z = TR; nx = 0; nz = 1; }
  else if (u < A + C) { const th = Math.PI / 2 - (u - A) / TR; nx = Math.cos(th); nz = Math.sin(th); x = HS + TR * nx; z = TR * nz; }
  else if (u < 2 * A + C) { x = HS - (u - A - C); z = -TR; nx = 0; nz = -1; }
  else { const th = -Math.PI / 2 - (u - 2 * A - C) / TR; nx = Math.cos(th); nz = Math.sin(th); x = -HS + TR * nx; z = TR * nz; }
  o.x = x + nx * off; o.z = z + nz * off; o.nx = nx; o.nz = nz; o.tx = nz; o.tz = -nx; return o;
}

// 必殺技。p=発動する確率(レース前に決まる。刻み dt に左右されない)、c=光の色
const SKILLS = {
  awake:  { n: '覚醒', p: .5, c: [0x35c8ff, 0x8fe6ff, 0xffffff], d: '最後方で脚をため、直線の大外から一気。後ろにいるほど伸びる。不発もある' },
  rocket: { n: 'ロケットスタート', p: .75, c: [0xff7a2a, 0xffc04a, 0xfff0c0], d: 'ゲートが開いた瞬間に飛び出し、序盤は疲れずに先頭を奪う' },
  double: { n: '二段ロケット', p: .82, c: [0xff7a2a, 0xffe04a, 0xffffff], d: '序盤にロケットスタート。直線で後ろが迫ると、2段目に点火して突き放す' },
  revenge: { n: '逆襲', p: .95, c: [0xff2a2a, 0xff6a2a, 0x3a1014], d: '詰まる、ぶつかる、競りかけられる、抜かれる。直線でやられるたびに火がつき、最大3段階まで強くなる' },
  guts:   { n: '不屈', p: .7, c: [0xff3a2a, 0xff8a4a, 0xffd0a0], d: 'ゴール前で競り合うと、もうひと伸びする' },
  second: { n: '二の脚', p: .6, c: [0xffd84a, 0xfff0a0, 0xffffff], d: '先頭で直線に入ると、突き放しにかかる' },
  path:   { n: '道が開く', p: .8, c: [0xb8f0c0, 0x6fd08a, 0xffffff], d: '直線で前が詰まると、なぜか進路ができる' },
  charge: { n: '大まくり', p: .65, c: [0xa04aff, 0xd09aff, 0xffffff], d: '残り900m付近から一気に動く。止まるかもしれない' },
  storm:  { n: '荒天の鬼', p: 1, c: [0x7ab8d8, 0xb8d8e8, 0xffffff], d: '雨・雪・霧や、重い馬場でめっぽう強い' },
  gamble: { n: '大博打', p: .5, c: [0xff4aa0, 0xffd84a, 0x4affd0], d: '半々の勝負。当たれば爆発、外れると失速' },
  aura:   { n: '威圧', p: .7, c: [0x3a2a4a, 0x7a4a9a, 0xc03a5a], d: '直線で、近くの馬がひるむ' },
  slip:   { n: '風よけ名人', p: .8, c: [0xd8e8f0, 0xffffff, 0xa8c8d8], d: '道中は他の馬の後ろでほとんど疲れない。ためた脚を直線で使う' },
  tenacity: { n: '粘り腰', p: .8, c: [0xc87a3a, 0xe8a85a, 0xffe0b0], d: 'バテてからが本番。脚が上がっても大きく落ちない' },
  rail:   { n: '最内強襲', p: .7, c: [0xffffff, 0xd8ffd8, 0x8adf9a], d: '直線で内ラチ沿いをこじ開ける。荒れた内も気にしない' },
  burst:  { n: '瞬発力', p: .75, c: [0xffff6a, 0xffffff, 0xffd84a], d: '追い出した瞬間にトップスピード' },
  pacer:  { n: 'マイペース', p: .7, c: [0xa8d8a8, 0xe8f8e8, 0xffffff], d: '先頭に立つと流れを落として息を入れ、直線で粘り込む' },
  underdog: { n: '下剋上', p: .55, c: [0xff6a3a, 0xffffff, 0xffc04a], d: '出走馬の中で格下のときほど燃える' },
  iron:   { n: '鉄の心', p: 1, c: [0x8a96a8, 0xc8d0dc, 0xffffff], d: '掛からない、やる気をなくさない、躓かない、よれない。ぶつかっても動じない' },
  copy:   { n: 'ものまね', p: .6, c: [0xd88aff, 0x8ad8ff, 0xffffff], d: '近くの馬が技を出すと、それをまねる' },
  lucky:  { n: '強運', p: 1, c: [0x4ad86a, 0xffffff, 0xffe04a], d: '事故に遭わない。転倒の巻き込まれも必ずかわす。ときどきツキが回ってくる' },
  flash:  { n: '豪脚一閃', p: .5, c: [0xffffff, 0x6ae0ff, 0xffffff], d: 'ゴール前150m、外から一瞬だけ爆発的に伸びる' },
  voice:  { n: '大声援', p: .75, c: [0xff9ac8, 0xffd0e0, 0xffffff], d: '残り250mで場内が沸き、声援を力に変える' },
};
// どの名前にも、名前から決まる確率で技が付く(同じ名前なら同じ技。被ってもよい)。RANDOM_SKILL_K は技の強さ
const RANDOM_SKILL_RATE = .15, RANDOM_SKILL_K = .7;
function randomSkill(h, hex) {
  const u = parseInt(hex.slice(12, 20), 16) / 4294967296, v = parseInt(hex.slice(20, 28), 16) / 4294967296;
  if (u >= RANDOM_SKILL_RATE) return; const ks = Object.keys(SKILLS); h.skill = ks[Math.floor(v * ks.length)]; h.skillK = RANDOM_SKILL_K;
}

// 発動: 以後の速さ m 倍。画面では光・実況・歓声・専用カメラ
Race.prototype.fire = function (r, m, text) { r.skillM = m; r.skillOn = true; r.tags.push(SKILLS[r.h.skill].n); this.say(r, `${SKILLS[r.h.skill].n}！ ${text}`); if (this.verbose && this.log.length) this.log[this.log.length - 1].skill = true; };
// 毎コマの判定。目標の速さに掛ける倍率を返す
Race.prototype.useSkill = function (r, spurting, remaining, leader, live) { const v = this.useSkill0(r, spurting, remaining, leader, live), k = r.h.skillK || 1; return v > 1 ? 1 + (v - 1) * k : v; };
// レース前の準備(体質が変わる技)
Race.prototype.prepSkill = function (r) {
  switch (r.h.skill) {
    case 'slip': r.shelterK = Math.min(r.shelterK, .52); break;
    case 'tenacity': r.floor *= 1 + .045 * (r.h.skillK || 1); break;
    case 'iron': r.events = r.events.filter(e => !['kakari', 'unmot', 'stumble', 'drift', 'wander'].includes(e[1])); break;
    case 'lucky': r.events = r.events.filter(e => !['fall', 'unseat', 'stumble', 'shoe', 'stirrup', 'pullup'].includes(e[1])); if (r.rear) { r.rear = false; r.delay = 0; r.tags = r.tags.filter(t => t !== '立ち上がる'); } break;
    case 'underdog': { const avg = h => STAT_KEYS.reduce((a, k) => a + h.stats[k], 0) / 7, f = this.runners.reduce((a, o) => a + avg(o.h), 0) / this.runners.length; r.under = Math.max(0, Math.min(1, (f - avg(r.h)) / 12)); break; }
  }
};
Race.prototype.useSkill0 = function (r, spurting, remaining, leader, live) {
  const k = r.h.skill, ok = r.skillRoll < SKILLS[k].p;
  switch (k) {
    case 'rocket':
      if (ok && !r.skillOn && r.pos > 3) this.fire(r, 1.035, 'ものすごい飛び出し！');
      return r.skillOn && r.pos < 420 ? 1.035 : spurting && r.skillOn ? 1.006 : 1;
    case 'double': {
      if (ok && !r.skillOn && r.pos > 3) this.fire(r, 1, '1段目点火、ものすごい飛び出し！');
      if (r.skillOn && r.pos < 420) return 1.035;
      if (r.skillOn && !r.stage2 && spurting && remaining < 330) { const n = live.filter(o => o !== r && o.pos <= r.pos).sort((a, c) => c.pos - a.pos)[0]; if (r !== leader || (n && r.pos - n.pos < 7)) { r.stage2 = true; r.energy = Math.max(r.energy, r.cap * .05); this.fire(r, 1.026, '2段目、点火！！ 突き放す！'); } }
      return r.stage2 && spurting ? r.skillM : 1;
    }
    case 'revenge': {
      // 逆襲: やられるたびに火がつき、怒りは時間でも増す(最大5段)。4段目から暴れ馬になり、周りを弾き飛ばしながら進む(審議・降着の危険あり)
      if (!ok || !spurting) return 1;
      const rank = live.filter(o => o.pos > r.pos).length, hits = r.rev ??= { block: 0, bump: 0, duel: 0, pass: 0, back: 0, best: rank, t: 0 };
      if (r.blocked) hits.block = 1; if (r.bumpAt > 0 && this.t - r.bumpAt < 3) hits.bump = 1; if (r._duel) hits.duel = 1; if (rank > hits.best) hits.pass = 1; hits.best = Math.min(hits.best, rank); if (rank >= 3) hits.back = 1;
      if (r.lv) hits.t += this.t - (hits.last ?? this.t); hits.last = this.t;
      const lv = Math.min(5, Math.floor(.7 * (hits.block + hits.bump + hits.pass) + .4 * (hits.duel + hits.back) + hits.t / 9 + 1));
      if (lv > (r.lv || 0)) {
        r.lv = lv; r.skillOn = true; r.skillM = 1 + [0, .016, .027, .037, .046, .055][lv]; r.tags = r.tags.filter(x => !x.startsWith('逆襲')); r.tags.push('逆襲' + lv);
        this.say(r, ['', '逆襲！ 火がついた！', '逆襲・二段！ もう止まらない！', '逆襲・三段！！ 大爆発！！', '逆襲・四段！！！ 暴れ馬と化した！', '逆襲・五段！！！！ もう誰にも止められない！！'][lv]); if (this.verbose) this.log[this.log.length - 1].skill = true;
        if (lv >= 4) { r.rampage = true; r.kakari = 0; }
      }
      if (r.rampage && r.active) {
        // 前の馬を押しのけ、左右に大きくよれる(よれた先で邪魔をすると審議)
        if (this.t >= (r.wildNext ?? 0)) { r.wildNext = this.t + 1.8; r.driftT = .9; r.driftTo = Math.max(0, r.lane + (this.rng.random() < .5 ? -1.6 : 1.6)); }
        for (const o of live) if (o !== r && Math.abs(o.pos - r.pos) < 2.8 && Math.abs(o.lane - r.lane) < 1.25 && !(r.smashed ??= new Set()).has(o)) {
          r.smashed.add(o); r.hurt.set(o, (r.hurt.get(o) || 0) + .05); o.bumpAt = this.t; o.bumpDir = Math.sign(o.lane - r.lane) || 1; o.v *= .93; o.goal = o.lane = Math.max(0, o.lane + o.bumpDir * .7);
          if (!o.tags.includes('弾かれた')) o.tags.push('弾かれた'); this.say(o, `${r.name}に弾き飛ばされた！`);
        }
      }
      return spurting ? r.skillM : 1 + (r.skillM - 1) * .4;
    }
    case 'guts': if (ok && !r.skillOn && spurting && remaining < 280 && r._duel) this.fire(r, 1.024, '競り合いで、もうひと伸び！'); break;
    case 'second': if (ok && !r.skillOn && spurting && remaining < 380 && r === leader) this.fire(r, 1.02, '突き放しにかかった！'); break;
    case 'path':
      if (ok && !r.skillOn && spurting && remaining < 430 && live.some(o => o.pos > r.pos + 1 && o.pos < r.pos + 16)) { this.fire(r, 1.015, 'すっと前が割れた！'); }
      if (r.skillOn && r._front && r._gap < 8) { const f = r._front; if (f.driftT <= 0) f.goal = Math.max(0, f.lane + (f.lane >= r.lane ? 1.2 : -1.2)); }
      break;
    case 'charge':
      if (ok && !r.skillOn && remaining < 920 && remaining > r.spurt && leader && leader.pos - r.pos > 2) { r.makuri = true; r.drainK *= .88; this.fire(r, 1.009, '早くも外から動いた！'); r.skillM = 1.009; }
      break;
    case 'storm':
      if (!r.skillOn && spurting && (['雨', '大雨', '雪', '霧'].includes(this.env.weather) || this.baba === '重' || this.baba === '不良')) this.fire(r, 1.016, 'この天気、この馬場が大好きだ！');
      break;
    case 'gamble':
      if (!r.skillOn && spurting && remaining < 420) { if (ok) this.fire(r, 1.032, '賭けに勝った！ 爆発的な伸び！'); else { r.skillOn = true; r.skillM = .987; r.skillBad = true; r.tags.push('博打失敗'); this.say(r, '賭けは外れた…'); } }
      break;
    case 'aura':
      if (ok && !r.skillOn && spurting && remaining < 400 && r._near > 0) { this.fire(r, 1.006, 'まわりがひるんだ！'); }
      if (r.skillOn && r.active) for (const o of live) if (o !== r && Math.abs(o.pos - r.pos) < 5 && Math.abs(o.lane - r.lane) < 4) o.scared = .988;
      break;
    case 'slip': if (ok && !r.skillOn && spurting) this.fire(r, 1.01, 'ためにためた脚を解き放つ！'); break;
    case 'tenacity': if (ok && !r.skillOn && spurting && r.energy <= 0) this.fire(r, 1.008, 'バテてからが本番だ！'); break;
    case 'rail':
      if (ok && !r.skillOn && spurting && remaining < 380) { r.planLane = 0; this.fire(r, 1, '内ラチ沿いをこじ開ける！'); }
      if (r.skillOn) { if (r.driftT <= 0) r.goal = Math.max(0, r.lane - 1); return spurting && r.lane < 1.7 ? 1.016 + wearAt(this.env, 0) * .013 : 1; }
      break;
    case 'burst':
      if (ok && !r.skillOn && spurting) { r.v = Math.max(r.v, r.top * .99); this.fire(r, 1.02, '一瞬でトップスピード！'); }
      return r.skillOn && spurting ? (r.spurtT < 6 ? 1.02 : 1.004) : 1;
    case 'pacer':
      if (ok && !spurting && r === leader && r.pos > 300) { if (!r.said.has('pacer')) { r.said.add('pacer'); this.say(r, 'マイペース！ 流れを落として息を入れる'); if (this.verbose) this.log[this.log.length - 1].skill = true; r.tags.push('マイペース'); r.skillOn = true; r.skillM = 1.013; } return .992; }
      break;
    case 'underdog': if (ok && !r.skillOn && spurting && remaining < 300 && r.under > .15) this.fire(r, 1 + .012 + .02 * r.under, '格上を食ってやる！ 下剋上！'); break;
    case 'iron': if (!r.skillOn && spurting) this.fire(r, 1.005, '何が起きても動じない'); break;
    case 'copy':
      if (ok && !r.skillOn && spurting) { const o = live.find(x => x !== r && x.skillOn && !x.skillBad && x.h.skill !== 'copy' && Math.abs(x.pos - r.pos) < 25); if (o) this.fire(r, Math.min(1.025, Math.max(1.012, o.skillM)), `${o.num}番の「${SKILLS[o.h.skill].n}」をまねた！`); }
      break;
    case 'lucky': if (ok && !r.skillOn && spurting && r.skillRoll < .5) this.fire(r, 1.008, 'ツキが回ってきた！'); break;
    case 'flash': if (ok && !r.skillOn && spurting && remaining < 160 && r.lane >= 2.5) this.fire(r, 1.032, '外から一閃！！'); break;
    case 'voice': if (ok && !r.skillOn && spurting && remaining < 250) this.fire(r, 1.02, '場内総立ち、声援が背中を押す！'); break;
  }
  return r.skillOn && spurting ? r.skillM : 1;
};

// 箱の馬・騎手・競馬場。単位 m。馬は +x が前、+z が右
const V3 = THREE.Vector3, CUBE = new THREE.BoxGeometry(1, 1, 1);
const vmat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
const basic = c => new THREE.MeshBasicMaterial({ color: c });
const grp = (p, x = 0, y = 0, z = 0, rz = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.z = rz; p.add(g); return g; };
// 箱をためて、bake で1つの形にまとめる(描画を軽くするため)
function B(g, w, h, d, x, y, z, c, rz = 0, ry = 0, rx = 0) { (g.userData.b ??= []).push([w, h, d, x, y, z, c, rz, ry, rx]); }
function bakeGeo(list) {
  const n = list.length, P = CUBE.attributes.position, N = CUBE.attributes.normal, I = CUBE.index;
  const pos = new Float32Array(n * 72), nor = new Float32Array(n * 72), col = new Float32Array(n * 72), ix = new Uint32Array(n * 36);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new V3(), c = new THREE.Color();
  list.forEach(([w, h, d, x, y, z, cc, rz, ry, rx], b) => {
    q.setFromEuler(e.set(rx, ry, rz)); m.compose(new V3(x, y, z), q, new V3(w, h, d)); c.set(cc);
    for (let i = 0; i < 24; i++) {
      const o = (b * 24 + i) * 3;
      v.fromBufferAttribute(P, i).applyMatrix4(m).toArray(pos, o); v.fromBufferAttribute(N, i).applyQuaternion(q).toArray(nor, o); c.toArray(col, o);
    }
    for (let i = 0; i < 36; i++) ix[b * 36 + i] = I.array[i] + b * 24;
  });
  const G = new THREE.BufferGeometry();
  G.setAttribute('position', new THREE.BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); G.setAttribute('color', new THREE.BufferAttribute(col, 3));
  G.setIndex(new THREE.BufferAttribute(ix, 1)); return G;
}
function bake(g, cast = true) {
  for (const k of [...g.children]) if (k.isGroup) bake(k, cast);
  if (!g.userData.b) return;
  const m = new THREE.Mesh(bakeGeo(g.userData.b), vmat); m.castShadow = cast; m.receiveShadow = true; g.add(m); delete g.userData.b;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const darkCap = c => ['#222222', '#8B5A2B', '#A32D2D', '#7F77DD', '#378ADD', '#1D9E75'].includes(c);
const lerp = (a, b, k) => a + (b - a) * k, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

const COATS = [   // 毛色: 体, たてがみと尾, 脚先, 鼻先
  [0x8a4a26, 0x241813, 0x2a1b15, 0x3a241a], [0x9a5226, 0x2a1b14, 0x2f1e16, 0x40281c], [0x5a3220, 0x1d1412, 0x211613, 0x2b1b16], [0xb06a34, 0xb87a42, 0xa2602f, 0x9a6a4c],
  [0xa85f30, 0x8d4d25, 0x97552a, 0x8a5a40], [0x3a2a26, 0x191312, 0x221917, 0x2a1e1b], [0xb9b4ae, 0x6f6a68, 0x77716e, 0x6a6462], [0xe9e2d6, 0xf3eee4, 0xdcd2c4, 0xc9a79a],
];
const SKINS = [0xf0c8a0, 0xe9bd92, 0xd9a577, 0xf3d0ae];

// ---- 素材(馬: Quaternius、空・芝・砂・鉄板: Poly Haven)
const TX = {}, FILES = window.FILES;
const loadTex = async (k, srgb = true, rep = true) => { const t = TX[k] = await new THREE.TextureLoader().loadAsync(FILES[k]); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; };
await Promise.all([loadTex('sky.jpg'), loadTex('grass.jpg'), loadTex('grass_n.jpg', false), loadTex('dirt.jpg'), loadTex('dirt_n.jpg', false), loadTex('plate.jpg'), loadTex('trees.webp', true, false),
  ...['20px LED', '20px KANBAN', '20px KAKU'].map(s => document.fonts.load(s, '夕焼け競馬0').catch(() => { }))]);
const PARTS = { Main: 0, Hair: 1, Main_Dark: 2, Muzzle: 3, Hooves: 4, Main_Light: 5, Eye_Black: 6, Eye_White: 7 };
// 馬の形を1つにまとめ、どの面がどこか(部位・位置)を覚えておく。毛色は馬ごとに頂点の色で塗る
const HM = await (async () => {
  const gl = await new GLTFLoader().parseAsync(await (await fetch(FILES['horse.glb'])).arrayBuffer(), ''), root = gl.scene, ms = []; root.traverse(o => { if (o.isSkinnedMesh) ms.push(o); });
  const gs = ms.map(m => { const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry; g.userData.part = PARTS[m.material.name]; return g; });
  const n = gs.reduce((a, g) => a + g.attributes.position.count, 0), G = new THREE.BufferGeometry(), part = new Uint8Array(n);
  for (const [k, s, T] of [['position', 3, Float32Array], ['normal', 3, Float32Array], ['skinIndex', 4, Uint16Array], ['skinWeight', 4, Float32Array]]) {
    const A = new T(n * s); let o = 0; for (const g of gs) { const a = g.attributes[k]; for (let i = 0; i < a.count; i++) for (let j = 0; j < s; j++) A[o++] = a.getComponent(i, j); } G.setAttribute(k, new THREE.BufferAttribute(A, s));
  }
  let o = 0; for (const g of gs) { part.fill(g.userData.part, o, o + g.attributes.position.count); o += g.attributes.position.count; }
  const keep = ms[0]; for (const m of ms.slice(1)) m.removeFromParent(); keep.geometry = G; keep.name = 'uma';
  // 最初の姿勢(立っている)での頂点の位置。ゼッケンの布を体に沿わせるために使う
  const mx = new THREE.AnimationMixer(root), idle = gl.animations.find(a => a.name === 'Idle'); mx.clipAction(idle).play(); mx.update(0); root.updateMatrixWorld(true); keep.skeleton.update();
  const P = new Float32Array(n * 3), v = new V3(); for (let i = 0; i < n; i++) { keep.getVertexPosition(i, v); v.applyMatrix4(keep.matrixWorld); v.toArray(P, i * 3); }
  const M = { root, clips: Object.fromEntries(gl.animations.map(a => [a.name, a])), part, G, P, n };
  // 体に布を掛ける: 背中の軸から放射状に線を伸ばし、当たった面の骨の重みをもらう(馬と一緒に曲がる)
  const bn = keep.skeleton.bones, spine = new Set(bn.map((b, i) => /^(Body|Back|Torso|Torso2|Torso3)$/.test(b.name) ? i : -1)), back = bn.findIndex(b => b.name === 'Torso');   // 布は背骨だけに付ける(脚の動きで波打たないように)
  const drape = (z0, z1, nz, a0, a1, na, out, yc) => {
    const pos = [], uv = [], si = [], sw = [], ix = [], ray = new THREE.Ray(), A = new V3(), Bb = new V3(), Cc = new V3(), hit = new V3(), m = new THREE.Matrix4(), t = new THREE.Matrix4();
    for (let i = 0; i <= nz; i++) for (let j = 0; j <= na; j++) {
      const z = lerp(z0, z1, i / nz), th = lerp(a0, a1, j / na), d = new V3(Math.sin(th), Math.cos(th), 0); ray.origin.set(0, yc, z); ray.direction.copy(d); let best = -1, bi = 0;
      for (let k = 0; k < n; k += 3) { if (part[k] !== 0 && part[k] !== 2) continue; if (Math.abs(P[k * 3 + 2] - z) > 1.2) continue; A.fromArray(P, k * 3); Bb.fromArray(P, k * 3 + 3); Cc.fromArray(P, k * 3 + 6); if (ray.intersectTriangle(A, Bb, Cc, false, hit)) { const r = hit.distanceTo(ray.origin); if (r > best && r < 1.5) { best = r; bi = k; } } }
      if (best < 0) best = .7; const p = d.clone().multiplyScalar(best + out).add(ray.origin), s = G.attributes.skinIndex, q0 = G.attributes.skinWeight, W4 = [0, 1, 2, 3].map(c => spine.has(s.getComponent(bi, c)) ? q0.getComponent(bi, c) : 0), sum = W4.reduce((a, b) => a + b, 0), one = sum < .02, q = { getComponent: (_, c) => one ? (c ? 0 : 1) : W4[c] / sum }, sI = { getComponent: (_, c) => one ? back : s.getComponent(bi, c) }; m.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      for (let c = 0; c < 4; c++) { const wv = q.getComponent(bi, c), b = sI.getComponent(bi, c); if (!wv) continue; t.multiplyMatrices(keep.skeleton.bones[b].matrixWorld, keep.skeleton.boneInverses[b]); for (let e = 0; e < 16; e++) m.elements[e] += t.elements[e] * wv; }
      p.applyMatrix4(m.invert()).applyMatrix4(t.copy(keep.bindMatrix).invert()); pos.push(p.x, p.y, p.z); uv.push(i / nz, j / na);
      for (let c = 0; c < 4; c++) { si.push(sI.getComponent(bi, c)); sw.push(q.getComponent(bi, c)); } if (i < nz && j < na) { const k = i * (na + 1) + j; ix.push(k, k + na + 1, k + 1, k + 1, k + na + 1, k + na + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(ix); g.computeVertexNormals(); return g;
  };
  let cnt = 0, cy = 0; for (let i = 0; i < n; i++) if (part[i] === 0 && Math.abs(P[i * 3 + 2]) < .6 && P[i * 3 + 1] > 1.6) { cy += P[i * 3 + 1]; cnt++; } M.yc = cy / cnt;
  M.cloth = drape(-1.02, .6, 8, -1.75, 1.75, 16, .07, M.yc); M.girth = drape(.42, .56, 1, -Math.PI, Math.PI, 20, .05, M.yc);
  M.topY = 0; for (let i = 0; i < n; i++) if (part[i] === 0 && Math.abs(P[i * 3]) < .25 && Math.abs(P[i * 3 + 2] - .2) < .35) M.topY = Math.max(M.topY, P[i * 3 + 1]);
  // 頭絡の位置: 目と鼻先から鼻すじの向きを出し、そこでの頭の太さを測る
  { const avg = p => { const a = [0, 0, 0]; let c = 0; for (let i = 0; i < n; i++) if (part[i] === p) { a[0] += Math.abs(P[i * 3]); a[1] += P[i * 3 + 1]; a[2] += P[i * 3 + 2]; c++; } return a.map(x => x / c); };
    const e = avg(6), m = avg(3), dx = e[2] - m[2], dy = e[1] - m[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; M.straps = [];
    for (const [at, win] of [[.34, .2], [.95, .2]]) { const cz = m[2] + dx * at, cy = m[1] + dy * at; let v0 = 9, v1 = -9, w = 0; for (let i = 0; i < n; i++) { if (part[i] > 3 || part[i] === 1) continue; const a = P[i * 3 + 2] - cz, b = P[i * 3 + 1] - cy, u = a * ux + b * uy, v = -a * uy + b * ux; if (Math.abs(u) > win || Math.abs(v) > .6) continue; v0 = Math.min(v0, v); v1 = Math.max(v1, v); w = Math.max(w, Math.abs(P[i * 3])); }
      const vm = (v0 + v1) / 2; M.straps.push([(cz - vm * uy) * .48, (cy + vm * ux) * .48, w * .48, (v1 - v0) * .48]); }
    M.faceA = Math.atan2(uy, ux); M.bit = [M.straps[0][0], M.straps[0][1] - .03, M.straps[0][2] * .88]; }
  M.bones = Object.fromEntries(['Torso2', 'Neck1', 'Neck2', 'Neck3', 'Head'].map(b => [b, root.getObjectByName(b).matrixWorld.clone()]));
  return M;
})();
const UMA = .48;   // 素材の大きさ → m
function paintCoat(bd, mn, lg, nz, k) {
  const c = new Float32Array(HM.n * 3), P = HM.P, S = x => new THREE.Color(x), body = S(bd), dark = S(bd).multiplyScalar(.72), light = S(bd).lerp(S(0xffffff), .05), leg = S(lg), hair = S(mn), nose = S(nz), hoof = S(0x3a322c), white = S(0xeae4d8), eb = S(0x0c0908), ew = S(0xb8aca0);
  const blaze = (k >>> 5) % 5 < 2 && bd !== 0xe9e2d6, sock = (k >>> 9) & 15, u = new THREE.Color();
  for (let i = 0; i < HM.n; i += 3) {
    const pt = HM.part[i], x = (P[i * 3] + P[i * 3 + 3] + P[i * 3 + 6]) / 3, y = (P[i * 3 + 1] + P[i * 3 + 4] + P[i * 3 + 7]) / 3, z = (P[i * 3 + 2] + P[i * 3 + 5] + P[i * 3 + 8]) / 3;
    u.copy([body, hair, dark, nose, hoof, light, eb, ew][pt]);
    if (pt === 0 || pt === 2) { if (y < 1.25) u.lerp(leg, clamp((1.25 - y) / .45, 0, 1)); else if (y < 2.1) u.multiplyScalar(lerp(.86, 1, (y - 1.25) / .85)); const L = (z > 0 ? 0 : 2) + (x > 0 ? 0 : 1); if (y < .62 && (sock >> L) & 1) u.copy(white); if (blaze && z > 2.3 && Math.abs(x) < .13 && y > 3.3) u.copy(white); }
    for (let j = 0; j < 3; j++) u.toArray(c, (i + j) * 3);
  }
  return c;
}
const coatMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62 }), leather = new THREE.MeshStandardMaterial({ color: 0x3a2216, roughness: .7, side: THREE.DoubleSide });
const _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4(), _v = new V3(), _w = new V3(), _q = new THREE.Quaternion(), _s = new V3();

class Horse3D {
  constructor(scene, num, horse) {
    const k = horse.look >>> 0, coat = COATS[[0, 1, 2, 3, 4, 5, 0, 6, 1, 2, 3, 7][k % 12]], [bd, mn, lg, nz] = coat, silk = COLORS[num - 1], white = '#f5efe0';
    const R = this.root = new THREE.Group(); scene.add(R); this.num = num; this.ph = (k % 100) / 100 * 6.28; this.seed = (k % 1000) / 1000;
    R.scale.setScalar(.97 + ((k >>> 13) % 7) / 100);
    const Bd = this.body = grp(R), M = this.model = cloneSkin(HM.root); M.scale.setScalar(UMA); M.rotation.y = Math.PI / 2; Bd.add(M);   // 素材は +z が前 → +x を前に
    const mesh = M.getObjectByName('uma'), g = this.geo = new THREE.BufferGeometry(); for (const a in HM.G.attributes) g.setAttribute(a, HM.G.attributes[a]); g.setAttribute('color', new THREE.BufferAttribute(paintCoat(bd, mn, lg, nz, k), 3));
    mesh.geometry = g; mesh.material = coatMat; mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; this.skel = mesh.skeleton;
    // ゼッケン(布)と腹帯
    this.tex = canvasTex(256, 512, (c, w, h) => {
      c.fillStyle = white; c.fillRect(0, 0, w, h); c.fillStyle = silk; c.fillRect(0, 0, w, 26); c.fillRect(0, h - 26, w, 26); c.fillRect(0, 0, 12, h);
      c.fillStyle = '#17130f'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 108px KAKU,"BIZ UDPGothic",sans-serif';
      for (const s of [0, 1]) { c.save(); c.translate(w * .28, s ? h * .80 : h * .20); if (!s) c.scale(-1, -1); c.scale(1.25, 1); c.fillText(num, 0, 4); c.restore(); }
    });
    this.clothM = new THREE.MeshStandardMaterial({ map: this.tex, roughness: .9, side: THREE.DoubleSide });
    for (const [geo, mat] of [[HM.cloth, this.clothM], [HM.girth, leather]]) { const c = new THREE.SkinnedMesh(geo, mat); c.bind(mesh.skeleton, mesh.bindMatrix); c.position.copy(mesh.position); c.quaternion.copy(mesh.quaternion); c.scale.copy(mesh.scale); mesh.parent.add(c); c.castShadow = true; c.receiveShadow = true; c.frustumCulled = false; }
    // 動き
    const X = this.mx = new THREE.AnimationMixer(M), act = n => { const a = X.clipAction(HM.clips[n]); a.play(); a.setEffectiveWeight(0); return a; };
    this.act = { idle: act(k % 2 ? 'Idle' : 'Idle_2'), walk: act('Walk'), gallop: act('Gallop'), rear: act('Gallop_Jump'), fall: act('Death'), toss: act('Idle_HitReact_Left') };
    this.bone = {}; for (const b of ['Torso2', 'Neck1', 'Neck2', 'Neck3', 'Head']) this.bone[b] = M.getObjectByName(b); this.keepQ = ['Neck1', 'Neck2', 'Head'].map(b => [this.bone[b], null]);
    // 鞍と騎手は背中の骨に付いて動く
    const D = this.saddle = grp(Bd), J0 = this.rest = new THREE.Matrix4();
    { const base = new THREE.Matrix4().makeRotationY(Math.PI / 2).scale(new V3(UMA, UMA, UMA)), at = new THREE.Matrix4().makeTranslation(.12, HM.topY * UMA - .35, 0); J0.multiplyMatrices(base, HM.bones.Torso2).invert().multiply(at); }
    B(D, .44, .1, .3, -.02, .37, 0, 0x4a2c1f); B(D, .1, .08, .26, -.22, .43, 0, 0x4a2c1f);
    const Hd = this.bridle = grp(Bd); this.restH = new THREE.Matrix4();
    { const base = new THREE.Matrix4().makeRotationY(Math.PI / 2).scale(new V3(UMA, UMA, UMA)); this.restH.multiplyMatrices(base, HM.bones.Head).invert(); }
    { const [a, b] = HM.straps, A = HM.faceA; B(Hd, .032, a[3] * .84, a[2] * 1.72, a[0], a[1], 0, 0x2c1a12, A); B(Hd, .03, b[3] * .8, b[2] * 1.72, b[0], b[1], 0, 0x2c1a12, A); const L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (const s of [-1, 1]) B(Hd, L, .025, .012, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, s * (a[2] + b[2]) * .43, 0x2c1a12, Math.atan2(b[1] - a[1], b[0] - a[0]), 0, 0); }
    this.reins = [-1, 1].map(() => { const m = new THREE.Mesh(CUBE, leather); R.add(m); return m; });    // 騎手
    const sk = SKINS[(k >>> 17) % 4], pat = (k >>> 20) % 4, alt = ['#f5efe0', '#2a2430', '#f5efe0', '#d8b23a'][(k >>> 23) % 4], J = this.jockey = grp(D, -.06, .46, 0);
    const wj = .92 + ((k >>> 25) % 5) * .04; J.scale.set(wj, wj, wj);
    for (const s of [-1, 1]) {
      B(J, .44, .2, .17, .1, .02, s * .27, 0xf7f3e8, .25); B(J, .16, .4, .15, .06, -.22, s * .395, 0xf7f3e8, -.5); B(J, .18, .26, .17, -.04, -.4, s * .4, 0x231b1c, -.3); B(J, .26, .09, .16, .04, -.53, s * .4, 0x231b1c);
    }
    const U = this.torso = grp(J, -.14, .14, 0, .42);
    B(U, .74, .34, .46, .32, .1, 0, silk);
    if (pat === 1) { B(U, .12, .35, .47, .2, .1, 0, alt); B(U, .12, .35, .47, .48, .1, 0, alt); } else if (pat === 2) B(U, .75, .345, .16, .32, .103, 0, alt); else if (pat === 3) B(U, .3, .35, .47, .56, .1, 0, alt);
    this.arms = [-1, 1].map(s => { const g = grp(U, .6, .06, s * .29, -1.15); B(g, .5, .15, .15, .22, 0, 0, pat === 3 ? alt : silk); B(g, .13, .13, .13, .5, 0, 0, 0xefe6d6); if (s > 0) { this.whip = grp(g, .52, .02, .02, 2.5); B(this.whip, .62, .03, .03, .3, 0, 0, 0x2a2224); } return g; });
    const F = this.jhead = grp(U, .74, .2, 0, -.42);
    B(F, .3, .3, .28, .08, .06, 0, sk); B(F, .07, .07, .06, .25, .03, 0, sk); B(F, .02, .03, .11, .235, -.04, 0, 0x8d4a40);
    for (const s of [-1, 1]) { B(F, .02, .035, .07, .235, .09, s * .075, 0x2a2224); B(F, .03, .025, .09, .238, .14, s * .075, 0x3a2a26); }
    B(F, .4, .2, .37, .06, .265, 0, silk); B(F, .14, .045, .3, .31, .185, 0, silk); B(F, .05, .07, .39, .16, .27, 0, 0x2a2430); B(F, .04, .34, .3, .05, .0, 0, 0x2a2430);
    bake(D); bake(Hd); for (const s of [0, 1]) { const b = new THREE.Object3D(); b.position.set(HM.bit[0], HM.bit[1], (s ? 1 : -1) * HM.bit[2]); Hd.add(b); (this.bit ??= []).push(b); }    // 落馬したとき、横に立つ騎手
    const P = this.stand = new THREE.Group(); P.visible = false; scene.add(P);
    for (const s of [-1, 1]) { B(P, .2, .75, .2, 0, .42, s * .13, 0xf7f3e8); B(P, .3, .12, .2, .04, .06, s * .13, 0x231b1c); B(P, .16, .6, .16, 0, 1.05, s * .31, silk); }
    B(P, .3, .62, .46, 0, 1.1, 0, silk); B(P, .32, .32, .32, 0, 1.6, 0, sk); B(P, .4, .18, .38, 0, 1.8, 0, silk); B(P, .02, .035, .08, .165, 1.63, -.08, 0x2a2224); B(P, .02, .035, .08, .165, 1.63, .08, 0x2a2224);
    bake(P); this.fall = 0; this.beat = 0; this.h = 0; this.dip = 0; this.back = 0;
  }
  // o: x z yaw v gallop(進んだ時間) state
  pose(dt, o) {
    const R = this.root, r = o.r, A = this.act; this.yaw = o.yaw;
    R.position.set(o.x, 0, o.z); R.rotation.y = o.yaw;
    const sp = clamp(o.v / 16, 0, 1.15), e = 1 - Math.exp(-dt * 6);
    const p0 = this.ph; this.ph += o.gdt * (.4 + o.v / 8.2) * (sp > .05 ? 6.283 : 0);
    this.beats = Math.floor(this.ph / 1.5708) - Math.floor(p0 / 1.5708);
    const ph = this.ph, t = performance.now() / 1000 + this.seed * 20, fr = x => x - Math.floor(x), P = ph / 6.2832, w2 = 6.2832;
    // 襲歩で脚が着く瞬間(素材の動きから測った値)。前左・前右・後左・後右
    this.hits = [.97, .80, .54, .40].map((c, i) => Math.floor(P - c) > Math.floor(p0 / 6.2832 - c) ? i : -1).filter(i => i >= 0);
    let drop = 0;
    if (r?.fallen && r.pull) { this.fall += dt; }
    else if (r?.fallen && r.loose) {
      this.jockey.visible = false; this.stand.visible = true; this.fall += dt; const f = this.fall; this.sp ??= [o.x, o.z];
      this.stand.position.set(this.sp[0], f < .5 ? .5 * Math.sin(f / .5 * Math.PI) : 0, this.sp[1]); this.stand.rotation.set(0, o.yaw + t * .2, 0);
    } else if (r?.fallen) {
      this.fall += dt; const f = this.fall;
      drop = f < .55 ? smooth(f / .55) : f < 2.4 ? 1 : 1 - smooth((f - 2.4) / 1.1);
      this.jockey.visible = false; this.stand.visible = true;
      this.stand.position.set(o.x + Math.sin(o.yaw) * 1.5, f < .5 ? .5 * Math.sin(f / .5 * Math.PI) : 0, o.z + Math.cos(o.yaw) * 1.5); this.stand.rotation.y = o.yaw + Math.PI * .5 + Math.sin(t * 1.5) * .15;
    }
    const st = r && r.stumbleAt !== undefined && o.t - r.stumbleAt < .9 && o.t >= r.stumbleAt ? Math.sin((o.t - r.stumbleAt) / .9 * Math.PI) : 0;
    const jump = r && r.finish === null && !r.fallen && r.pos > 0 && r.pos < 9 ? Math.sin(Math.min(1, r.pos / 9) * Math.PI) : 0;   // スタートの踏み切り
    const rear = r?.rear && !r.fallen && o.t > 0 && o.t < r.delay ? Math.sin(clamp(o.t / r.delay, 0, 1) * Math.PI) : 0, keen = r && r.kakari > 0 ? 1 : 0, sulk = r?.unmot ? 1 : 0, tired = r && r.energy <= 0 && !r.fallen ? 1 : 0;
    // 動きを混ぜる(立つ・歩く・走る・立ち上がる・転ぶ・頭を上げる)
    const gw = smooth((o.v - 3) / 4), ww = smooth(o.v / 1.5) * (1 - gw), iw = Math.max(0, 1 - gw - ww), free = (1 - drop) * (1 - rear), kn = keen * .3;
    const fit = this.gw = lerp(this.gw ?? gw, gw, Math.min(1, dt * 8 + (dt ? 0 : 1)));
    A.idle.setEffectiveWeight(iw * free); A.walk.setEffectiveWeight(Math.max(0, 1 - iw - fit) * free); A.gallop.setEffectiveWeight(fit * free * (1 - kn)); A.toss.setEffectiveWeight(kn * free); A.rear.setEffectiveWeight(rear * (1 - drop)); A.fall.setEffectiveWeight(drop);
    const D = n => A[n].getClip().duration; A.idle.time = fr(t / D('idle')) * D('idle'); A.walk.time = fr(P * .8) * D('walk'); A.gallop.time = fr(P) * D('gallop'); A.rear.time = D('rear') * .39; A.fall.time = D('fall') * lerp(.12, .42, drop); A.toss.time = D('toss') * .5;
    for (const k of this.keepQ) if (k[1]) k[0].quaternion.copy(k[1]);
    this.mx.update(0);
    for (const k of this.keepQ) k[1] = (k[1] || new THREE.Quaternion()).copy(k[0].quaternion);
    // 首: 掛かると上げ、追い出すと前へ伸ばす
    const run = Math.min(1, sp * 1.6); this.h += ((keen ? .3 : sulk ? -.2 : r?.spurting ? -.2 : 0) - this.h) * e;
    const nk = -(this.h * .5 - st * .25 + Math.cos(w2 * (P - .06)) * .05 * run * (r?.spurting ? 1.3 : .8)), yw = (keen ? Math.sin(t * 6) * .12 : (1 - run) * Math.sin(t * .6) * .14 + tired * Math.sin(t * 2.4) * .06) * (1 - drop);
    this.bone.Neck1.rotateX(nk * (1 - drop) - drop * .55); this.bone.Neck2.rotateX(nk * .6 * (1 - drop) - drop * .45); this.bone.Neck1.rotateZ(yw); this.bone.Head.rotateX(-nk * .7 * (1 - drop));
    // 体: コーナーでは内へ傾き、進路を替えるときも倒す。接触でよろける
    const Bd = this.body; Bd.position.set(0, jump * .08 - st * .1, 0); Bd.rotation.set(0, 0, jump * .09 - st * .1);
    this.bank = (this.bank ?? 0) + (clamp((o.curve ? -.1 * sp : 0) + (o.lat || 0) * .05, -.17, .13) - (this.bank ?? 0)) * e * .5;
    Bd.rotation.x = this.bank + (keen ? Math.sin(t * 5) * .03 : 0);
    const bt = r ? o.t - r.bumpAt : 9; if (r && bt >= 0 && bt < .8) { const k = Math.sin(bt / .8 * Math.PI) * Math.cos(bt * 9); Bd.rotation.x += r.bumpDir * .26 * k; Bd.rotation.y += r.bumpDir * .14 * k; Bd.position.y -= .05 * Math.abs(k); }
    // 鞍を背中の骨に合わせる
    R.updateMatrixWorld(true); _m2.copy(Bd.matrixWorld).invert();
    _m.multiplyMatrices(_m2, this.bone.Torso2.matrixWorld).multiply(this.rest).decompose(this.saddle.position, this.saddle.quaternion, _s); this.saddle.rotation.z *= .8;
    _m.multiplyMatrices(_m2, this.bone.Head.matrixWorld).multiply(this.restH).decompose(this.bridle.position, this.bridle.quaternion, _s);
    const pitch = this.saddle.rotation.z, rs = this.sy ??= this.saddle.position.y; this.sy = lerp(rs, this.saddle.position.y, Math.min(1, dt * 3));
    this.back += ((r && (r.finish !== null || o.v < 4) ? .45 : keen ? .38 : 0) - this.back) * e * .5;
    const push = r?.spurting && r.finish === null ? 1 : .35, G1 = gw;
    // 騎手: 頭の高さをなるべく一定に保ち、追い出すと腕と体で首の動きに合わせて押す。道中はときどき後ろを確かめる
    const pump = Math.cos(w2 * (P - .1)), tv = (r?.num || 1) * 1.7 + this.seed * 20, look = r && !r.spurting && o.v > 8 && r.finish === null && Math.sin(t * .37 + tv) > .93 ? 1 : 0;
    this.look = (this.look ?? 0) + (look - (this.look ?? 0)) * e * .7;
    this.jockey.position.y = .46 + clamp((this.sy - this.saddle.position.y) * .6, -.07, .12) * (1 - rear);
    this.jockey.rotation.z = -pitch * .6 * (1 - rear);
    this.torso.rotation.z = .24 + this.back + (push > .5 ? .02 : .07) + pump * .06 * G1 * push - rear * .5;
    this.torso.position.x = -.14 - pump * .07 * G1 * push;
    const wp = r?.whipping ? fr(t * 1.15 + this.seed) : 1;
    this.arms.forEach(a => { a.rotation.z = -1.0 - pump * .3 * G1 * push - this.back * .4; a.rotation.x = 0; });
    if (wp < .42) this.arms[1].rotation.z -= Math.sin(wp / .42 * Math.PI) * 1.25;
    this.jhead.rotation.z = -.3 - this.back * .8; this.jhead.rotation.y = this.look * 2.1 + (r?.spurting ? 0 : Math.sin(t * .7 + tv) * .12);
    this.whip.visible = !!r?.spurting;
    // 手綱: 手と口もとを結ぶ
    R.updateMatrixWorld(true); _m2.copy(R.matrixWorld).invert();
    this.reins.forEach((m, i) => {
      m.visible = this.jockey.visible; const s = i ? 1 : -1; _v.set(.5, 0, 0); this.arms[i].localToWorld(_v).applyMatrix4(_m2); this.bit[i].getWorldPosition(_w).applyMatrix4(_m2);
      m.position.copy(_v).add(_w).multiplyScalar(.5); _s.subVectors(_w, _v); const L = _s.length(); m.scale.set(L, .018, .012); m.quaternion.setFromUnitVectors(_v.set(1, 0, 0), _s.divideScalar(L || 1));
    });
  }
  dispose() { this.mx.stopAllAction(); this.mx.uncacheRoot(this.model); this.skel.dispose(); this.geo.dispose(); this.clothM.dispose(); for (const g of [this.saddle, this.bridle, this.stand]) g.traverse(m => { if (m.geometry && m.geometry !== CUBE) m.geometry.dispose(); }); for (const g of [this.root, this.stand]) g.parent?.remove(g); this.tex.dispose(); }
}
class World {
  constructor() {
    const S = this.scene = new THREE.Scene(); S.fog = new THREE.Fog(0xe6b98e, 260, 1500);
    this.hemi = new THREE.HemisphereLight(0xfff0e0, 0xa88f68, 2.15); S.add(this.hemi);
    const sun = this.sun = new THREE.DirectionalLight(0xffb877, 2.5); S.add(sun, sun.target); this.sunDir = new V3(-.8, .42, -.24).normalize();
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 3; sun.shadow.bias = -.0008; sun.shadow.normalBias = .04;
    Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 32, bottom: -32, near: 1, far: 200 });
    this.camera = new THREE.PerspectiveCamera(35, 16 / 9, .3, 3200);
    this.sky(); this.ground(); this.stand(); this.around(); this.signs(); this.makeDust(); this.horses = []; this.makeWeather();
  }
  sky() {
    this.skyT = TX['sky.jpg']; this.skyT.repeat.x = -1;   // 内側から見るので左右を戻す
    this.skyG = canvasTex(8, 256, (g, w, h) => { const G = g.createLinearGradient(0, 0, 0, h); [[0, '#a9abb4'], [.3, '#d2d0d2'], [.46, '#ffffff'], [1, '#ffffff']].forEach(([o, c]) => G.addColorStop(o, c)); g.fillStyle = G; g.fillRect(0, 0, w, h); });
    const m = this.skyM = new THREE.Mesh(new THREE.SphereGeometry(2600, 48, 32), new THREE.MeshBasicMaterial({ map: this.skyT, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -2; this.scene.add(m);
    const u = 1 - .604, a = Math.atan2(Math.sin(u * 2 * Math.PI), -Math.cos(u * 2 * Math.PI)); m.rotation.y = a - Math.atan2(this.sunDir.z, this.sunDir.x);   // 写真の太陽の向きを、光の向きに合わせる
  }
  ground() {
    const S = this.scene, tiled = (k, c, n) => new THREE.MeshStandardMaterial({ color: c, map: TX[k + '.jpg'], normalMap: TX[k + '_n.jpg'], normalScale: new THREE.Vector2(n, n), roughness: 1 }), flat = (shape, c, y) => { const m = new THREE.Mesh(shape, new THREE.MeshStandardMaterial({ color: c, roughness: 1 })); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; S.add(m); return m; };
    this.plain = flat(new THREE.PlaneGeometry(5000, 5000), 0x66763a, -.12); { const p = this.plain, uv = p.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 700, uv.getY(i) * 700); p.material = tiled('grass', 0x66763a, .6); p.material.color.multiplyScalar(2); }
    // 帯を作る: off0〜off1、色は距離で交互
    const strip = (o0, o1, y, c1, c2, len, tex = 'grass', rep = 4.5) => {
      const n = 450, pos = [], col = [], uv = [], ix = [], a = new THREE.Color(c1), b = new THREE.Color(c2), q = {};
      for (let i = 0; i < n; i++) {
        const u0 = i * LAP / n, u1 = (i + 1) * LAP / n, c = Math.floor(u0 / len) % 2 ? a : b, k = pos.length / 3;
        for (const [u, o] of [[u0, o0], [u0, o1], [u1, o0], [u1, o1]]) { trackAt(u, o, q); pos.push(q.x, y, q.z); col.push(c.r, c.g, c.b); uv.push(q.x / rep, q.z / rep); }
        ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(ix); G.computeVertexNormals();
      const M = tiled(tex, 0xffffff, tex === 'grass' ? .9 : .7); M.vertexColors = true; M.side = THREE.DoubleSide; M.color.setScalar(2); const m = new THREE.Mesh(G, M); m.receiveShadow = true; S.add(m); return m;
    };
    this.turf = strip(0, 24, 0, 0x5b8637, 0x4d772f, 20); this.dirt = strip(0, 24, 0, 0xa98a64, 0xa58660, 9, 'dirt', 3.5); this.dirt.visible = false; this.worn = strip(0, 4.6, .006, 0x7a6f3e, 0x746838, 5, 'dirt'); this.worn.material.transparent = true; strip(24, 36, -.03, 0x8f8779, 0x8f8779, 40, 'dirt'); this.infield = strip(-12, 0, -.03, 0x6d7f3c, 0x687a39, 12);
    // ラチ
    const rail = off => {
      const n = 360, post = new THREE.InstancedMesh(CUBE, new THREE.MeshStandardMaterial({ color: 0xf8f2e6, roughness: 1 }), n), bar = new THREE.InstancedMesh(CUBE, post.material, n), m = new THREE.Matrix4(), q = {}, p = {}, E = new THREE.Quaternion(), up = new V3(0, 1, 0);
      for (let i = 0; i < n; i++) {
        const u = i * LAP / n; trackAt(u, off, q); trackAt(u + LAP / n, off, p); const L = Math.hypot(p.x - q.x, p.z - q.z);
        m.compose(new V3(q.x, .5, q.z), E.identity(), new V3(.09, 1, .09)); post.setMatrixAt(i, m);
        E.setFromAxisAngle(up, Math.atan2(-(p.z - q.z), p.x - q.x)); m.compose(new V3((p.x + q.x) / 2, 1.06, (p.z + q.z) / 2), E, new V3(L + .04, .12, .14)); bar.setMatrixAt(i, m);
      }
      for (const x of [post, bar]) { x.castShadow = true; x.frustumCulled = false; S.add(x); }
    };
    rail(-.1); rail(24.1);
    // ゴール板、ハロン棒、ゴールの線
    const G = this.goal = new THREE.Group(); S.add(G); const q = trackAt(FIN, -1.2), z0 = q.z;
    B(G, .4, 5, .4, q.x, 2.5, z0, 0xf8f2e6); B(G, .36, 1.2, 1.2, q.x, 5.4, z0, 0xc33a28); B(G, .4, .34, .34, q.x, 5.4, z0, 0xf8f2e6); for (let i = 0; i < 4; i++) B(G, .42, .5, .42, q.x, .6 + i * 1.1, z0, 0xc33a28);
    B(G, .16, .02, 24, q.x, .012, TR + 12, 0xf8f2e6);
    for (let k = 200; k < 1800; k += 200) { const w = trackAt(FIN - k, -1); B(G, .24, 2.6, .24, w.x, 1.3, w.z, 0xf8f2e6); B(G, .26, .5, .26, w.x, 2.2, w.z, k % 400 ? 0x2f2a30 : 0xc33a28); }
    // 内側: 池と花壇、着順の掲示板
    B(G, 120, .1, 34, -60, -.06, 30, 0x8d8fae); B(G, 124, .08, 38, -60, -.08, 30, 0xa39460);
    B(G, 26, 9, 1, 120, 7.5, 92, 0x2c2830); B(G, 27, 10, .7, 120, 7.5, 91.8, 0x6f7672); B(G, 1, 4, 1, 111, 1.5, 92, 0x6f7672); B(G, 1, 4, 1, 129, 1.5, 92, 0x6f7672);
    for (let i = 0; i < 620; i++) { const a = i * 2.39996, k = .18 + (i * 7 % 5) * .04, w = Math.floor(i / 62); B(G, k, k, k, 62 + w * 15 + (i % 62) * .16 + Math.cos(a) * .3, .16 + (i % 4) * .05, TR - 5.4 + Math.sin(a) * .9, [0xd94f3a, 0xf0c33c, 0xf2ece2, 0x4d772f, 0x3f6828][(w + (i % 5 > 2 ? i % 5 - w % 3 : 0)) % 5]); }
    bake(G);
    this.boardTex = canvasTex(512, 176, () => { }); const bm = new THREE.Mesh(new THREE.PlaneGeometry(25, 8.4), new THREE.MeshBasicMaterial({ map: this.boardTex })); bm.position.set(120, 7.5, 92.6); S.add(bm); this.board([]);
  }
  board(lines) {
    const g = this.boardTex.image.getContext('2d'); g.fillStyle = '#1b181c'; g.fillRect(0, 0, 512, 176); g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = '48px LED,"BIZ UDGothic",monospace'; g.fillStyle = '#ff9a2e';
    (lines.length ? lines : ['夕焼け競馬場']).forEach((s, i) => g.fillText(s, 24, (lines.length ? 34 : 88) + i * 54)); this.boardTex.needsUpdate = true;
  }
  stand() {
    const G = new THREE.Group(), S = this.scene; S.add(G); const x0 = 40, x1 = 220, z0 = TR + 44, W = x1 - x0, cx = (x0 + x1) / 2;
    for (let i = 0; i < 9; i++) B(G, W, .8, 2.3, cx, 1 + i * .8, z0 + i * 2.2, i % 2 ? 0xb3b1a6 : 0xa6a499);
    B(G, W + 2, 1.6, .5, cx, .8, z0 - 1.4, 0x8d9692); B(G, W, 10, 2, cx, 10, z0 + 21, 0x56789a); B(G, W + 6, 22, 8, cx, 10, z0 + 26, 0xb9bdb4);
    for (let i = 0; i <= 10; i++) { const x = x0 + i * W / 10; B(G, .8, 16, .8, x, 9, z0 + 18.6, 0x8d9692); B(G, .5, .5, 24, x, 17.6, z0 + 8, 0x77807c, 0, 0, -.06); }
    B(G, W + 10, .6, 27, cx, 18.4, z0 + 8, 0x5b6a70, 0, 0, -.06); B(G, W + 10, 1.4, .4, cx, 19.1, z0 - 5.6, 0xdfe3dd);
    for (let i = 0; i < 12; i++) B(G, 9, 2.6, .3, x0 + 8 + i * 15, 12.5, z0 + 19.9, 0xffd58a);
    for (let i = 0; i < 14; i++) { const x = x0 - 2 + i * 14; B(G, .14, 3.4, .14, x, 21, z0 - 5.4, 0xf3e6cf); B(G, 1.7, .9, .05, x + .9, 22.1, z0 - 5.4, [0xc8402c, 0xeeb33c, 0x3d6a8a][i % 3]); }
    bake(G);
    // 観客: 体・頭・髪・上げた腕
    const list = []; let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 104; j++) if (rnd() < .62) list.push([x0 + 2 + j * 1.7 + rnd() * .4, 1.4 + i * .8, z0 + i * 2.2 - .2]);
    for (let i = 0; i < 150; i++) list.push([50 + rnd() * 160, -.03, TR + 25.4 + rnd() * 9]);
    const n = list.length, mk = () => { const m = new THREE.InstancedMesh(CUBE, new THREE.MeshStandardMaterial({ roughness: 1 }), n); m.frustumCulled = false; S.add(m); return m; };
    const C = this.crowd = { list, body: mk(), head: mk(), hair: mk(), arm: mk(), legs: mk(), ph: list.map(() => rnd() * 6.28), s: list.map(() => .9 + rnd() * .2) };
    const sh = [0xc9584a, 0xe8d8b8, 0x4c6a86, 0x7a8f5e, 0xd9a24a, 0x6a5670, 0xb7c3bd, 0x3f3b46].map(c => new THREE.Color(c)), hr = [0x2a2224, 0x3f2c24, 0x6a4a30, 0xa8a09a, 0xc8402c, 0xf0e2c0].map(c => new THREE.Color(c)), sk = SKINS.map(c => new THREE.Color(c));
    list.forEach((_, i) => { const c = sh[Math.floor(rnd() * 8)]; C.body.setColorAt(i, c); C.arm.setColorAt(i, c); C.head.setColorAt(i, sk[Math.floor(rnd() * 4)]); C.hair.setColorAt(i, hr[Math.floor(rnd() * 6)]); C.legs.setColorAt(i, sh[7]); });
    this.cheer = 0; this.updateCrowd(0);
  }
  updateCrowd(t) {
    const C = this.crowd, k = this.cheer, m = new THREE.Matrix4(), Q = new THREE.Quaternion(), p = new V3(), z = new V3();
    C.list.forEach(([x, y, zz], i) => {
      const s = C.s[i], j = Math.max(0, Math.sin(t * (5 + s * 3) + C.ph[i])) * k * .28, yy = y + j, seat = y > 0 && k < .25 && C.ph[i] > 2 ? .35 : 0;
      const put = (M, px, py, pz, w, h, d) => { m.compose(p.set(px, py, pz), Q, z.set(w, h, d)); M.setMatrixAt(i, m); };
      put(C.legs, x, yy + .35 - seat * .5, zz, .4, .7, .28); put(C.body, x, yy + (1.02 - seat) * s, zz, .52, .68, .34); put(C.head, x, yy + (1.56 - seat) * s, zz, .34, .36, .34); put(C.hair, x, yy + (1.76 - seat) * s, zz + .05, .38, .16, .36);
      const up = k * (Math.sin(t * 6 + C.ph[i]) * .5 + .5) * (C.ph[i] > 2.2 ? 1 : .2);
      put(C.arm, x, yy + (1.02 - seat + up * .62) * s, zz, .78, .22 + up * .3, .18);
    });
    for (const M of [C.body, C.head, C.hair, C.arm, C.legs]) M.instanceMatrix.needsUpdate = true;
  }
  around() {
    const G = new THREE.Group(); this.scene.add(G); let s = 23; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    // 木: Quaternius の木を切り抜いた絵。いつもカメラのほうを向く
    const L = this.trees = [], tree = (x, z, k) => L.push({ x, z, k: k * (.95 + rnd() * .5), t: rnd() < .12 ? 4 : Math.floor(rnd() * 4), f: rnd() < .5 ? -1 : 1, c: new THREE.Color().setHSL(.1 + rnd() * .13, .28, .62 + rnd() * .16) });
    for (let i = 0; i < 210; i++) { const u = rnd() * LAP, q = trackAt(u, 54 + rnd() * rnd() * 130); if (q.z > TR && q.x > -10 && q.x < 270) continue; tree(q.x, q.z, 1.1 + rnd() * .7); }
    for (let i = 0; i < 26; i++) tree(-150 + rnd() * 240, -95 + rnd() * 70, .7 + rnd() * .4);
    for (let i = 0; i < 260; i++) { const a = rnd() * 6.28, r = 380 + rnd() * 420; tree(Math.cos(a) * r * 1.25, Math.sin(a) * r, 1.3 + rnd() * 1.1); }
    const g = new THREE.PlaneGeometry(1, 1).translate(0, .5, 0), n = L.length; g.setAttribute('slot', new THREE.InstancedBufferAttribute(new Float32Array(L.map(t => t.t)), 1));
    const M = new THREE.MeshLambertMaterial({ map: TX['trees.webp'], alphaTest: .45, side: THREE.DoubleSide }); M.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float slot;').replace('#include <uv_vertex>', '#include <uv_vertex>\n vMapUv = vec2((uv.x + slot) / 5., uv.y);').replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0., 1., 0.);'); };
    const I = this.treeM = new THREE.InstancedMesh(g, M, n); I.frustumCulled = false; L.forEach((t, i) => I.setColorAt(i, t.c)); this.scene.add(I); this.faceTrees();    for (const x of [-150, 0, 240]) for (const z of [-TR - 34, TR + 40]) { if (z > 0 && x > -20) continue; for (const s of [-1.1, 1.1]) B(G, .28, 23, .28, x + s, 11.5, z, 0x9aa09c); for (let i = 0; i < 8; i++) B(G, 2.9, .12, .12, x, 1.5 + i * 2.8, z, 0x9aa09c, i % 2 ? .75 : -.75); for (let i = 0; i < 3; i++) { B(G, 7, .16, .3, x, 21.6 + i * 1.2, z, 0x7f8683); for (let j = 0; j < 6; j++) B(G, .8, .8, .5, x - 2.9 + j * 1.16, 21.7 + i * 1.2, z, 0xfff1cc); } }
    bake(G, false);
  }
  faceTrees() {
    const c = this.camera.position, m = new THREE.Matrix4(), Q = new THREE.Quaternion(), p = new V3(), z = new V3(), up = new V3(0, 1, 0);
    this.trees.forEach((t, i) => { Q.setFromAxisAngle(up, Math.atan2(c.x - t.x, c.z - t.z)); m.compose(p.set(t.x, -.15, t.z), Q, z.set(7 * t.k * t.f, 7 * t.k, 1)); this.treeM.setMatrixAt(i, m); }); this.treeM.instanceMatrix.needsUpdate = true;
  }
  // ペンキの看板。鉄板の写真の傷と汚れを、塗った色に重ねる
  sign(w, h, draw, base, x, y, z, ry = 0, post = true) {
    const pw = 1024, ph = Math.round(1024 * h / w), t = canvasTex(pw, ph, (g, W2, H2) => {
      g.fillStyle = base; g.fillRect(0, 0, W2, H2); draw(g, W2, H2); const im = TX['plate.jpg'].image, s = 620;
      g.save(); g.globalCompositeOperation = 'luminosity'; g.globalAlpha = .13; for (let a = 0; a < W2; a += s) for (let b = 0; b < H2; b += s) g.drawImage(im, a, b, s, s); g.restore();
      for (const [ex, ey] of [[0, 0], [W2, 0], [0, H2], [W2, H2]]) { const r = g.createRadialGradient(ex, ey, 0, ex, ey, Math.min(W2, H2) * .28); r.addColorStop(0, '#6b351880'); r.addColorStop(1, '#6b351800'); g.fillStyle = r; g.fillRect(0, 0, W2, H2); }
      g.fillStyle = '#2b1d14aa'; for (let i = 0; i < 6; i++) for (const q of [.03, .97]) { g.beginPath(); g.arc(W2 * (.02 + i * .192), H2 * q, 4, 0, 7); g.fill(); }
    });
    const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.y = ry; const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .55, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .16 })); p.position.z = .07; p.receiveShadow = true; o.add(p);
    B(o, w + .12, h + .12, .1, 0, 0, 0, 0x6f7672); if (post) for (let i = 0; i < Math.max(2, Math.round(w / 4)); i++) { const k = Math.max(2, Math.round(w / 4)); B(o, .14, y + h / 2, .14, -w / 2 + w * (i + .5) / k, -(y + h / 2) / 2 + h / 2, -.14, 0x7d8480); }
    bake(o); this.scene.add(o); return o;
  }
  signs() {
    const F = (g, s, x, y, px, c, al = 'center', f = 'KANBAN') => { g.font = `${px}px ${f}`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }, blue = '#0f4f9e', white = '#eef0ea', yel = '#f6c915', red = '#c62f24', grn = '#1c6a43', blk = '#1d1c1a';
    // 題名の看板(題名の画面の主役)
    const tx = FIN - HS - 96; this.titleAt = tx;
    this.sign(15, 5.2, (g, w, h) => { g.fillStyle = yel; g.fillRect(0, h * .80, w, h * .2); g.strokeStyle = white; g.lineWidth = 9; g.strokeRect(16, 16, w - 32, h - 32); F(g, '夕焼け競馬', w / 2, h * .42, 196, white); F(g, '本日開催　全十二競走', w / 2, h * .895, 47, blk); }, blue, tx, 5.1, TR - 15);
    // 内馬場の広告(架空の店)
    const ads = [[white, red, '焼きそば', '第二売店'], [yel, blk, 'まるふく馬具店', ''], [grn, white, '指定席は二階へ', ''], [white, blue, 'コガネ牛乳', '毎朝直送'], [red, white, '食堂ゆうやけ', '名物もつ煮'], [blue, white, '投票は締切五分前まで', '']];
    const ad = ([b, c, s, u], x, z, ry) => this.sign(7.2, 1.35, (g, w, h) => { const l = [...s].length, px = Math.min(128, 900 / l * (u ? .78 : 1)); F(g, s, u ? w * .40 : w / 2, h * .53, px, c); if (u) { g.fillStyle = c; g.fillRect(w * .77, h * .16, w * .2, h * .68); F(g, u, w * .87, h * .53, Math.min(54, 190 / [...u].length), b); } }, b, x, 1.05, z, ry);
    for (let i = 0; i < 9; i++) { const x = tx + 14 + i * 8.1; ad(ads[i % 6], x, TR - 9, 0); } for (let i = 0; i < 12; i++) ad(ads[(i * 5 + 1) % 6], -95 + i * 8.4, -TR + 9, Math.PI);
    // スタンドの看板
    const sx = 130, sz = TR + 44; this.sign(44, 3, (g, w, h) => F(g, '夕焼け競馬場　特別観覧席', w / 2, h * .55, 52, white), blue, sx, 20.6, sz - 6.2, Math.PI, false);
  }
  // 発馬機
  makeGate(n, dist, startOff) {
    if (this.gate) { this.scene.remove(this.gate); this.gate.traverse(m => m.geometry?.dispose()); }
    const G = this.gate = new THREE.Group(); this.scene.add(G); const q = trackAt(FIN - dist, 0); G.position.set(q.x, 0, q.z); G.rotation.y = Math.atan2(-q.tz, q.tx);
    this.doors = []; const w = 1.1875, o = startOff(1) - w / 2;
    for (let i = 0; i <= n; i++) { B(G, 3.6, 1.1, .09, .1, 1.35, o + i * w, 0x3f6b4c); B(G, .16, 2.9, .12, 1.75, 1.45, o + i * w, 0xf3ead6); B(G, .16, 2.9, .12, -1.6, 1.45, o + i * w, 0xf3ead6); }
    B(G, 3.8, .5, n * w + .8, .1, 3.1, o + n * w / 2, 0x3f6b4c); B(G, .12, .32, n * w + .5, 2.02, 3.1, o + n * w / 2, 0xf3ead6);
    for (let i = 0; i < n; i++) {
      B(G, .04, .3, .4, 2.1, 3.1, o + (i + .5) * w, COLORS[i]);
      for (const s of [0, 1]) { const d = grp(G, 1.86, 1.3, o + (i + s) * w); B(d, .07, 1.2, w / 2 - .06, 0, 0, (s ? -1 : 1) * (w / 4), 0xf3ead6); B(d, .08, .16, w / 2 - .06, 0, .2, (s ? -1 : 1) * (w / 4), 0xc33a28); this.doors.push([d, s]); }
    }
    bake(G); this.gateT = -1;
  }
  makeDust() {
    const n = 260; this.dust = { m: new THREE.InstancedMesh(CUBE, new THREE.MeshStandardMaterial({ roughness: 1 }), n), p: Array.from({ length: n }, () => ({ life: 0 })), i: 0 };
    for (let i = 0; i < n; i++) this.dust.m.setColorAt(i, new THREE.Color(0xa58a58)); this.dust.m.frustumCulled = false; this.scene.add(this.dust.m);
  }
  puff(x, z, vx, vz, c = 0x94804c, y = .1) {
    const D = this.dust, p = D.p[D.i]; D.m.setColorAt(D.i, new THREE.Color(c)); D.m.instanceColor.needsUpdate = true; D.i = (D.i + 1) % D.p.length;
    Object.assign(p, { life: .7, x, y, z, vx: vx + (Math.random() - .5) * 2, vy: 1 + Math.random() * 2, vz: vz + (Math.random() - .5) * 2, s: .04 + Math.random() * .08 });
  }
  updateDust(dt) {
    const m = new THREE.Matrix4(), Q = new THREE.Quaternion(), a = new V3(), b = new V3();
    this.dust.p.forEach((p, i) => { if (p.life > 0) { p.life -= dt; p.x += p.vx * dt; p.y = Math.max(.03, p.y + p.vy * dt); p.vy -= 7 * dt; p.z += p.vz * dt; } const s = p.life > 0 ? p.s * Math.min(1, p.life * 3) : 0; m.compose(a.set(p.x || 0, p.y || 0, p.z || 0), Q, b.set(s, s, s)); this.dust.m.setMatrixAt(i, m); });
    this.dust.m.instanceMatrix.needsUpdate = true;
  }
  // 霧・雨・雪のかすみ。カメラから馬までの距離 d に合わせて広げ、馬がいつも見えるようにする(馬のかすみは最大で約4割)
  fogAt(d) { const [n, f] = this.fogR, k = Math.max(1, d / (n + (f - n) * .4)); this.scene.fog.near = n * k; this.scene.fog.far = f * k; }
  // 天候と馬場の見た目
  setEnv(env, baba) {
    this.env = env; const w = env.weather, P = { '晴': [1, 3.1, 1.75, 0xe6b98e, 220, 2100, 0xffffff], '曇': [.82, 1.1, 2.1, 0xa8938a, 240, 1400, 0xb9b4b6], '雨': [.62, .55, 2.2, 0x94868c, 120, 800, 0x9d9298], '大雨': [.48, .3, 2.0, 0x77717a, 60, 420, 0x7c7880], '霧': [.85, .5, 2.4, 0xd6b7a4, 25, 230, 0xdcc3b4], '雪': [.8, .6, 2.6, 0xbdb3bb, 90, 620, 0xc4bcc4] }[w];
    this.sun.intensity = P[1]; this.hemi.intensity = P[2]; this.scene.fog.color.set(P[3]); this.fogR = [P[4], P[5]]; this.fogAt(0); const gray = w !== '晴' && w !== '曇'; this.skyM.material.map = gray ? this.skyG : this.skyT; this.skyM.material.color.set(gray ? P[3] : P[6]);
    
    const wet = { '良': 1, '稍重': .9, '重': .78, '不良': .68 }[baba]; this.turf.visible = env.surface === '芝'; this.dirt.visible = !this.turf.visible; this.turf.material.color.setScalar(wet * 2); this.dirt.material.color.setScalar(wet * 2);
    const sn = w === '雪' ? 1 : 0; for (const [m, k] of [[this.turf, .26], [this.dirt, .16], [this.worn, .22], [this.infield, .3], [this.plain, .34]]) m.material.emissive.setRGB(k * .92 * sn, k * .95 * sn, k * 1.2 * sn);
    this.worn.visible = env.surface === '芝'; this.worn.material.opacity = Math.min(.85, env.wear[0] * .9); this.worn.material.color.setScalar(wet * 2);
    this.puddles.visible = baba === '重' || baba === '不良'; this.puddles.children.forEach((m, i) => { m.visible = baba === '不良' || i % 3 === 0; });
    this.umb.visible = w === '雨' || w === '大雨' || w === '雪'; this.fall.visible = this.umb.visible; this.snow = w === '雪'; this.fallN = w === '大雨' ? 1400 : w === '雨' ? 700 : 900; this.fall.count = this.fallN; this.fall.material.color.set(this.snow ? 0xffffff : 0xd6d2dc); this.fall.material.opacity = this.snow ? .95 : .5;
  }
  makeWeather() {
    const n = 1400, S = this.scene; this.fall = new THREE.InstancedMesh(CUBE, new THREE.MeshBasicMaterial({ transparent: true, opacity: .5, fog: false }), n); this.fall.frustumCulled = false; this.fall.visible = false; S.add(this.fall);
    this.drops = Array.from({ length: n }, () => [Math.random(), Math.random(), Math.random(), .7 + Math.random() * .6]);
    this.puddles = new THREE.Group(); S.add(this.puddles); const pm = new THREE.MeshBasicMaterial({ color: 0xb79a94, transparent: true, opacity: .5 }), q = {}; let s = 5; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 120; i++) { trackAt(rnd() * LAP, .8 + rnd() * 9, q); const m = new THREE.Mesh(CUBE, pm); m.scale.set(1 + rnd() * 2.6, .012, .5 + rnd() * .9); m.position.set(q.x, .012, q.z); m.rotation.y = Math.atan2(-q.tz, q.tx); this.puddles.add(m); }
    const L = this.crowd.list, pick = L.map((_, i) => i).filter(i => i % 3 === 0), u = this.umb = new THREE.InstancedMesh(CUBE, new THREE.MeshStandardMaterial({ roughness: 1 }), pick.length), m4 = new THREE.Matrix4(), Q = new THREE.Quaternion();
    pick.forEach((i, k) => { const [x, y, z] = L[i], open = y < 1; m4.compose(new V3(x, y + 2.25, z), Q, new V3(open ? 1.3 : 0, .14, open ? 1.3 : 0)); u.setMatrixAt(k, m4); u.setColorAt(k, new THREE.Color([0xc9584a, 0x3f5f7a, 0xe8d8b8, 0x5c6f4a, 0x4a4450][k % 5])); }); u.frustumCulled = false; S.add(u);
    this.setEnv(CALM, '良');
  }
  updateWeather(t) {
    if (!this.fall.visible) return; const c = this.camera.position, d = this.camera.getWorldDirection(new V3()), m = new THREE.Matrix4(), p = new V3(), Q = new THREE.Quaternion(), z = new V3(), R = 16, w = (this.env.wind || 0) * -.05;
    Q.setFromEuler(new THREE.Euler(0, 0, this.snow ? 0 : w * .6)); const mod = (a, n) => ((a % n) + n) % n;
    for (let i = 0; i < this.fallN; i++) {
      const [a, b, e, k] = this.drops[i], sp = this.snow ? 1.6 * k : 13 * k, ox = c.x + d.x * 13, oz = c.z + d.z * 13, oy = c.y + d.y * 13;
      const x = ox + mod(a * 2 * R + t * w * sp + (this.snow ? Math.sin(t * k + i) * .6 : 0) - ox, 2 * R) - R, y = oy + mod(b * 2 * R - t * sp - oy, 2 * R) - R, zz = oz + mod(e * 2 * R - oz, 2 * R) - R;
      m.compose(p.set(x, y, zz), Q, this.snow ? z.set(.055, .055, .055) : z.set(.012, .5, .012)); this.fall.setMatrixAt(i, m);
    }
    this.fall.instanceMatrix.needsUpdate = true;
  }
  setHorses(entries) { for (const h of this.horses) h.dispose(); this.horses = entries.map(([h, num]) => new Horse3D(this.scene, num, h)); }
  shadowAt(x, z) { const s = this.sun; s.target.position.set(x, 0, z); s.position.set(x, 0, z).addScaledVector(this.sunDir, 90); }
}

// 画面・操作・カメラ・音
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], yen = n => n.toLocaleString() + '円';
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const DISTANCES = [1200, 1600, 2000, 2400, 3200], PCOL = ['#e0402f', '#2f86d6', '#c98a00', '#2aa05c'], START_MONEY = 10000, MAXP = 4;

const CREDIT = `馬・木　　Quaternius「Animated Animal Pack」「Ultimate Stylized Nature Pack」(CC0)　https://quaternius.com/
空　　　　Sergej Majboroda「Evening Field」(CC0、色を加工)　https://polyhaven.com/a/evening_field
芝　　　　Charlotte Baglioni「leafy_grass」　砂　Dario Barresi・Dimitrios Savva「raked_dirt」　鉄板　Rob Tuytel「blue_metal_plate」
　　　　　いずれも Poly Haven(CC0、色を加工)　https://polyhaven.com/
声援　　　Gregor Quendel「Free Crowd Cheering Sounds」(CC BY 4.0、切り出しと音量を加工)
　　　　　https://opengameart.org/content/free-crowd-cheering-sounds　　https://creativecommons.org/licenses/by/4.0/
蹄・いななき　Joseph SARDIN - BigSoundBank.com(CC0)
文字　　　WDXL Lubrifont JP N、DotGothic16、BIZ UDPゴシック(いずれも SIL Open Font License 1.1)　https://openfontlicense.org/
3D表示　　three.js(MIT License)
騎手・観客・スタンド・看板・ファンファーレは自作

${$('#licenses').textContent.slice(0, 1100)}`;

// ---- 音
const AU = {
  on: true, ctx: null,
  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    const C = this.ctx = new AudioContext(), M = this.master = C.createGain(); M.gain.value = this.on ? .8 : 0; const K = this.comp = C.createDynamicsCompressor(); K.threshold.value = -10; K.ratio.value = 6; M.connect(K).connect(C.destination);
    const nb = this.noise = C.createBuffer(1, C.sampleRate * 2, C.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // 声援は録音(合成ノイズは「海の音」に聞こえると言われた。流しっぱなしの雑音は入れない)
    const mk = (v, to = M) => { const g = C.createGain(); g.gain.value = v; g.connect(to); return g; };
    this.crowd = mk(.9); this.ambG = mk(0, this.crowd); this.packG = mk(0); this.hoofG = mk(1); this.shots = []; this.buf = {};
    for (const [k, v] of Object.entries(FILES).filter(e => e[0].endsWith('.ogg')).map(([f, u]) => [f.slice(0, -4), u])) fetch(v).then(r => r.arrayBuffer()).then(x => C.decodeAudioData(x)).then(b => {
      this.buf[k] = b; if (k === 'amb' || k === 'pack') { const s = C.createBufferSource(); s.buffer = b; s.loop = true; s.connect(k === 'amb' ? this.ambG : this.packG); s.start(); }
    }).catch(e => console.error('音を読めない', k, e));
  },
  ramp(g, v, t = .5) { if (this.ctx) g.gain.setTargetAtTime(v, this.ctx.currentTime, t); },
  cheer(name, g = 1) {
    const b = this.buf?.[name]; if (!b) return; const C = this.ctx, s = C.createBufferSource(), a = C.createGain(); s.buffer = b; a.gain.value = g; s.connect(a).connect(this.crowd); s.start();
    const o = { s, a }; this.shots.push(o); s.onended = () => { this.shots = this.shots.filter(x => x !== o); };
  },
  fade(sec) { if (!this.ctx) return; const t = this.ctx.currentTime; for (const o of this.shots) { o.a.gain.setTargetAtTime(0, t, sec / 3); try { o.s.stop(t + sec * 1.6); } catch { } } },
  setPause(p) { if (this.ctx) p ? this.ctx.suspend() : this.ctx.resume(); },
  one(name, g) { const b = this.buf?.[name]; if (!b) return; const s = this.ctx.createBufferSource(), a = this.ctx.createGain(); s.buffer = b; a.gain.value = g; s.connect(a).connect(this.master); s.start(); },
  burst(t, f, q, g, d, type = 'bandpass') {
    const C = this.ctx; if (!C) return; const s = C.createBufferSource(); s.buffer = this.noise; const b = C.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const a = C.createGain();
    a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(b).connect(a).connect(this.master); s.start(t, Math.random() * 1.5, d + .02);
  },
  // 蹄の1打(10種類から)。leg: 前脚は少し軽い音
  hoof(g, pan, leg, pitch) {
    const n = this.hoofN = ((this.hoofN || 0) + 1 + Math.floor(Math.random() * 8)) % 10, b = this.buf?.['hoof' + n]; if (!b || g < .015) return;
    const C = this.ctx, s = C.createBufferSource(), a = C.createGain(), p = C.createStereoPanner(); s.buffer = b; s.playbackRate.value = pitch * (leg < 2 ? 1.08 : .95) * (.95 + Math.random() * .1); a.gain.value = g * (.8 + Math.random() * .3); p.pan.value = clamp(pan, -.8, .8);
    s.connect(a).connect(p).connect(this.hoofG); s.start();
  },
  gate() { if (!this.ctx) return; const t = this.ctx.currentTime; this.burst(t, 1800, 1, .6, .09); this.burst(t + .03, 300, 1, .9, .25, 'lowpass'); this.burst(t + .07, 2600, 3, .3, .12); },
  thud() { if (this.ctx) this.burst(this.ctx.currentTime, 160, 1, .7, .35, 'lowpass'); },
  brass(f, t, d, g = .1) {
    const C = this.ctx, a = C.createGain(), b = C.createBiquadFilter(); b.type = 'lowpass'; b.Q.value = 1; b.frequency.setValueAtTime(f * 1.5, t); b.frequency.linearRampToValueAtTime(f * 5, t + .05); b.frequency.linearRampToValueAtTime(f * 3, t + d);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .03); a.gain.setValueAtTime(g * .85, t + d * .8); a.gain.linearRampToValueAtTime(0, t + d);
    for (const dt of [-5, 4]) { const o = C.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; o.connect(b); o.start(t); o.stop(t + d + .05); }
    b.connect(a).connect(this.fan);
  },
  fanfare() {
    if (!this.ctx) return; this.stopFan(); const C = this.ctx; this.fan = C.createGain(); this.fan.connect(this.master); const t0 = C.currentTime + .1, q = .21, N = n => 440 * 2 ** ((n - 69) / 12);
    // 自作の節: [音, 拍]
    let t = 0; for (const [n, l] of [[65, 1], [65, .5], [65, .5], [70, 2], [69, 1], [70, 1], [72, 2], [65, 1], [67, .5], [69, .5], [74, 2], [72, 1], [70, 1], [72, 1], [74, 1], [77, 5]]) { this.brass(N(n), t0 + t * q, l * q * .93); this.brass(N(n - (l > 1 ? 8 : 5)), t0 + t * q, l * q * .9, .045); t += l; }
    for (const x of [0, 2, 4, 8, 10, 12, 16, 17, 18, 19, 20]) this.burst(t0 + x * q, 220, 2, .12, .3, 'lowpass');
    for (const n of [53, 58, 62]) this.brass(N(n), t0 + (t - 5) * q, 5 * q, .05);
  },
  stopFan() { if (this.fan) { this.fan.gain.setTargetAtTime(0, this.ctx.currentTime, .08); this.fan = null; } },
  cash() { if (!this.ctx) return; const t = this.ctx.currentTime; this.burst(t, 3200, 6, .25, .06); this.burst(t + .07, 1400, 4, .3, .1); },
  toggle() { this.on = !this.on; if (this.ctx) this.master.gain.setTargetAtTime(this.on ? .8 : 0, this.ctx.currentTime, .03); },
};

// ---- 状態
const W = new World(), renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: true });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const G = { env: CALM, state: 'title', players: Array.from({ length: MAXP }, (_, i) => ({ name: 'P' + (i + 1), money: START_MONEY, slip: [] })), n: 1, cur: 0, reg: [], entries: [], dist: 2000, baba: '良', book: null, odds: [], ninki: [], card: false, raceNo: 0,
  kind: '単勝', sel: [], amt: 500, tab: 'card', busy: false, race: null, cam: 0, spd: 2, names: true, follow: 0, pause: false, manual: false };
const pl = () => G.players[G.cur], lanePos = l => 1.6 + l * 1.25, startLane = n => (n - 1) * .95;
const show = (id, v) => $(id).classList.toggle('hide', !v);
function setState(s) { G.state = s; show('#title', s === 'title'); show('#paper', s === 'paper'); show('#hud', s === 'race'); show('#result', s === 'result'); view(); if (s !== 'race') $('#labels').innerHTML = ''; }
const capHtml = n => `<span class="cap" style="background:${COLORS[n - 1]};color:${darkCap(COLORS[n - 1]) ? '#fff8ea' : '#1f1714'}">${n}</span>`;
const activeHorses = () => G.reg.filter(h => h.owner < G.n);
function msg(s) { $('#msg').textContent = s; }

// ---- 予想紙
function refund(p) { p.money += p.slip.reduce((a, b) => a + b.amt, 0); p.slip = []; }
async function makeCard(keep) {
  if (G.busy) return; G.busy = true; G.card = false;
  let hs;
  if (keep && G.entries.length) hs = G.entries.map(e => e[0]);
  else {
    hs = activeHorses(); const n = clamp(Math.max(+$('#field').value, hs.length), 4, 16), taken = new Set(G.reg.map(h => h.name));
    while (hs.length < n) { const nm = randomName(taken); taken.add(nm); hs.push(makeHorse(nm, false)); }
  }
  hs = shuffle([...hs]); G.dist = +$('#dist').value; G.day ??= new Day(); if (G.day.n >= 12) { G.day = new Day(); G.raceNo = 0; } Object.assign(G, G.day.next($('#wea').value, $('#surf').value, +$('#acc').value)); W.setEnv(G.env, G.baba);
  G.entries = hs.map((h, i) => [h, i + 1, choices(COND_LIST, [25, 50, 25])]); G.players.forEach(refund); G.sel = []; G.book = null; G.raceNo++; G.tab = 'card';
  W.setHorses(G.entries); render();
  const p = await computeWinProbs(G.entries, G.dist, G.baba, 200, k => { $('#race').textContent = `オッズ集計中 ${Math.round(k * 100)}%`; }, G.env);
  G.book = new OddsBook(p); G.odds = G.entries.map((_, i) => G.book.odds('単勝', [i]));
  G.ninki = Array(G.odds.length); G.odds.map((_, i) => i).sort((a, b) => G.odds[a] - G.odds[b]).forEach((i, r) => G.ninki[i] = r + 1);
  G.busy = false; G.card = true; msg('馬を選んで馬券を買うか、\nそのまま発走'); render();
}
function soilText() {
  const e = G.env, w = x => x < .15 ? '良好' : x < .35 ? 'やや荒れ' : x < .6 ? '荒れ' : 'ひどい荒れ', a = Math.abs(e.wind);
  return `含水率 ${e.moist.toFixed(1)}%　${e.surface === '芝' ? `クッション値 ${e.cushion.toFixed(1)}　内 ${w(e.wear[0])}・中 ${w(e.wear[1])}・外 ${w(e.wear[2])}` : G.baba === '良' ? '砂は乾いて重め' : '砂が締まって速い'}　　風 ${a < 1 ? 'なし' : `直線${e.wind > 0 ? '向かい' : '追い'}風 ${a}m`}`;
}
function render() {
  const ev = G.entries.length;
  $('#race').textContent = ev ? `第${G.raceNo}競走　${G.env.surface}${G.dist}m　${G.env.weather}　馬場 ${G.baba}　${ev}頭` : '';
  $('#fc').textContent = ev ? '展開　' + paceForecast(G.entries) : ''; $('#soil').textContent = ev ? soilText() : '';
  $('#paper').classList.toggle('set', G.tab === 'set'); $$('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === G.tab)); show('#cardbox', G.tab !== 'reg'); show('#regbox', G.tab === 'reg');
  const gr = s => STAT_KEYS.map((k, i) => { const g = grade(s[k]); return `<span class="g-${g}">${STAT_SHORT[i]}${g}</span>`; }).join(' ');
  $('#cardbox').innerHTML = !ev ? '<div id="empty">次の競走は未定\n「出走表を作る」を押す</div>' :
    `<table class="card"><colgroup><col style="width:36px"><col style="width:36px"><col style="width:172px"><col style="width:42px"><col style="width:42px"><col style="width:38px"><col style="width:236px"><col style="width:118px"><col></colgroup><tr><th>印</th><th>番</th><th>馬名</th><th>脚質</th><th>調子</th><th>馬場</th><th>能力</th><th>性格</th><th style="text-align:right">単勝　人気</th></tr>` +
    G.entries.map(([h, n, c], i) => `<tr class="r ${G.sel.includes(n) ? 'sel' : ''}" data-n="${n}"><td class="mk">${G.book ? ['◎', '○', '▲', '△', '△'][G.ninki[i] - 1] || '' : ''}</td><td>${capHtml(n)}</td><td class="nm ${h.name.length > 9 ? 'lg' : ''}" style="font-size:${h.name.length > 10 ? 13 : h.name.length > 8 ? 16 : 18}px">${h.user ? `<span style="color:${PCOL[h.owner]}">★</span>` : ''}${esc(h.name)}</td><td>${h.style}</td><td style="color:${{ '好調': '#ff5a44', '不調': '#6fb4ff' }[c] || 'inherit'}">${c}</td><td style="font-weight:700">${goingMark(h, G.env, G.baba)}</td><td class="gr">${gr(h.stats)}</td><td title="${PERSONALITIES[h.persona]}${h.skill ? `\n必殺技「${SKILLS[h.skill].n}」 ${SKILLS[h.skill].d}` : ''}">${h.persona}${h.skill ? '<b style="color:#86e35c;font-weight:400">技</b>' : ''}</td><td class="od">${G.book ? G.odds[i].toFixed(1) + `<span style="font:12px var(--fine)">　${G.ninki[i]}</span>` : '…'}</td></tr>`).join('') + '</table>';
  const hs = G.reg.filter(h => h.owner < G.n);
  $('#regbox').innerHTML = `<div style="display:flex;gap:8px;margin:4px 0 10px;align-items:center"><span>馬名</span><input id="hn" maxlength="12" style="width:200px"><button class="ink" id="hreg">登録</button><button class="ink" id="hdel">最後の馬を削除</button><button class="ink" id="hall">全部削除</button></div>` +
    (hs.length ? hs.map(h => `<div class="hr"><b style="color:${PCOL[h.owner]}">★${G.players[h.owner].name}</b><span class="nm" style="width:196px;overflow:hidden">${esc(h.name)}</span><span style="width:36px">${h.style}</span><span style="width:104px;overflow:hidden" title="${PERSONALITIES[h.persona]}${h.skill ? `\n必殺技「${SKILLS[h.skill].n}」 ${SKILLS[h.skill].d}` : ''}">${h.persona}${h.skill ? '<b style="color:#86e35c;font-weight:400">技</b>' : ''}</span><span class="gr" style="flex:1">${gr(h.stats)}</span><span style="font-size:12px">${h.starts}戦${h.wins}勝　${yen(h.earn)}</span></div>`).join('') : '<div class="none" style="font:24px/1.7 var(--dot);padding:60px 30px;white-space:pre">名前をつけると、その馬の能力と性格が決まる\n足りない頭数は、ほかの厩舎の馬で埋まる</div>');
  $('#plr').innerHTML = G.players.slice(0, G.n).map((p, i) => `<button data-p="${i}" class="${i === G.cur ? 'on' : ''}" style="color:${PCOL[i]};border-color:${PCOL[i]};${i === G.cur ? `background:${PCOL[i]}` : ''}">${p.name}\n${yen(p.money)}</button>`).join('');
  $('#kinds').innerHTML = Object.keys(BET_TYPES).map(k => `<button data-k="${k}" class="${k === G.kind ? 'on' : ''}">${k}</button>`).join('');
  const [need, ord] = BET_TYPES[G.kind]; $('#help').textContent = G.kind === '複勝' && ev && ev < 8 ? '2着以内に入る馬を当てる' : BET_HELP[G.kind];
  let sh = ''; for (let i = 0; i < need; i++) sh += (i ? `<span class="arrow">${ord ? '→' : '−'}</span>` : '') + `<button class="slot ${i === G.sel.length ? 'act' : ''}" data-s="${i}">${G.sel[i] || ''}</button>`;
  const ok = G.card && G.sel.length === need; $('#slots').innerHTML = sh + `<span id="odds">${ok ? betOdds().toFixed(1) + '倍' : ''}</span>`;
  $('#amt').textContent = yen(G.amt); $('#buy').disabled = !ok || G.amt < 100; $('#go').disabled = !G.card; $('#mk').disabled = $('#re').disabled = G.busy; if (!ev) $('#re').disabled = true;
  const p = pl(); $('#slip').innerHTML = p.slip.map((b, i) => `<div class="sl"><b>${betLabel(b.kind, b.nums)}</b><span>${b.odds.toFixed(1)}倍</span><span>${yen(b.amt)}</span><button class="x" data-x="${i}">×</button></div>`).join('') || '<div class="sl" style="color:#4c5553">買い目なし</div>';
}
const betNums = () => BET_TYPES[G.kind][1] ? [...G.sel] : [...G.sel].sort((a, b) => a - b);
const betOdds = () => G.book.odds(G.kind, betNums().map(x => x - 1));
function buy() {
  const p = pl(); if (!G.card || G.sel.length !== BET_TYPES[G.kind][0] || G.amt < 100) return;
  if (G.amt > p.money) { msg(`${p.name} の所持金が足りない`); return; }
  p.money -= G.amt; const b = { kind: G.kind, nums: betNums(), amt: G.amt, odds: betOdds() }; p.slip.push(b); G.sel = []; AU.cash(); msg(`${p.name}　${betLabel(b.kind, b.nums)}\n${yen(b.amt)} を購入`); render();
}
function register() {
  if (G.busy) return; const name = $('#hn').value.trim(), e = !name ? '馬名を入力してください' : [...name].length > 12 ? '馬名は12文字まで' : G.reg.some(h => h.name === name) ? 'その名前はもう登録されている' : G.reg.length >= 16 ? '登録できるのは16頭まで' : '';
  if (e) { msg(e); return; }
  G.reg.push(Object.assign(makeHorse(name, true), { owner: G.cur, starts: 0, wins: 0, earn: 0 })); voidCard(`「${name}」を登録\n出走表を作ると走る`); { const nh = G.reg[G.reg.length - 1]; if (nh.skill) msg(`「${name}」を登録\n必殺技「${SKILLS[nh.skill].n}」`); } $('#hn').focus();
}
function voidCard(m) { G.players.forEach(refund); G.card = false; G.sel = []; msg(m); render(); }
$('#field').innerHTML = Array.from({ length: 13 }, (_, i) => `<option ${i === 6 ? 'selected' : ''}>${i + 4}</option>`).join(''); $('#dist').innerHTML = DISTANCES.map(d => `<option value="${d}" ${d === 2000 ? 'selected' : ''}>${d}m</option>`).join(''); $('#wea').innerHTML = '<option value="">天候おまかせ</option>' + WEATHERS.map(w => `<option>${w}</option>`).join(''); $('#np').innerHTML = [1, 2, 3, 4].map(n => `<option>${n}</option>`).join('');
$('#np').onchange = e => { G.players.slice(+e.target.value).forEach(refund); G.n = +e.target.value; if (G.cur >= G.n) G.cur = 0; if (G.busy) { render(); return; } voidCard(G.entries.length ? '人数が変わったので\n出走表を作り直す' : ''); };
$('#mk').onclick = () => makeCard(false); $('#re').onclick = () => makeCard(true); $('#buy').onclick = buy; $('#go').onclick = () => G.card && startRace();
$('#r1').onclick = () => { setState('paper'); render(); makeCard(true); }; $('#r2').onclick = () => { setState('paper'); render(); makeCard(false); }; $('#skip').onclick = () => skip();
$('#ui').addEventListener('click', e => {
  if (!G.pause) AU.init(); const b = e.target.closest('button,tr.r'); if (!b) return; const d = b.dataset;
  if (d.a === 'paper') { setState('paper'); render(); if (!G.entries.length) makeCard(false); }
  if (d.a === 'title') { setState('title'); titleHorses(); } if (d.a === 'how') openHow('遊び方', V.m ? HOW_M : HOW_PC); if (d.a === 'paper' && V.m) goFull(); if (d.a === 'fs') goFull().then(ok => ok ? refit() : fsHelp()); if (d.a === 'back') show('#how', 0);
  if (d.a === 'lic') { if (howNow === '使っているもの') openHow('遊び方', V.m ? HOW_M : HOW_PC); else openHow('使っているもの', CREDIT); }
  if (d.tab) { G.tab = d.tab; render(); } if (d.p) { G.cur = +d.p; render(); } if (d.k) { G.kind = d.k; G.sel = []; render(); }
  if (d.n && b.tagName === 'TR') { const n = +d.n, i = G.sel.indexOf(n), need = BET_TYPES[G.kind][0]; if (i >= 0) G.sel.splice(i, 1); else if (need === 1) G.sel = [n]; else if (G.sel.length < need) G.sel.push(n); if (V.m && i < 0) { const h = G.entries.find(x => x[1] === n)[0]; msg(`${h.persona}　${PERSONALITIES[h.persona]}${h.skill ? `\n技「${SKILLS[h.skill].n}」${SKILLS[h.skill].d}` : ''}`); } render(); }
  if (d.s !== undefined) { G.sel.splice(+d.s, 1); render(); }
  if (d.d !== undefined) { if (d.d === 'all') G.amt = Math.floor(pl().money / 100) * 100; else G.amt = d.d === '0' ? 0 : Math.min(G.amt + +d.d, Math.max(0, Math.floor(pl().money / 100) * 100)); render(); }
  if (d.x) { const p = pl(); if (G.card) { p.money += p.slip[+d.x].amt; p.slip.splice(+d.x, 1); render(); } }
  if (b.id === 'hreg') register();
  if (b.id === 'hdel' && !G.busy) { const m = G.reg.filter(h => h.owner === G.cur).pop(); if (m) { G.reg.splice(G.reg.indexOf(m), 1); voidCard(`「${m.name}」を削除`); } else msg(`${pl().name} の馬はいない`); }
  if (b.id === 'hall' && !G.busy) { G.reg = []; voidCard('登録をすべて削除'); }
  if (d.c) setCam(+d.c); if (d.f) followBy(+d.f); if (d.t === 'p') pauseRace(); if (d.v) setSpd(+d.v); if (d.t === 'n') toggleNames(); if (d.t === 'm') { AU.toggle(); ctl(); }
  if (document.activeElement?.tagName === 'BUTTON') document.activeElement.blur();
});

// ---- レース
const CAMS = ['中継', '馬を追う', '観客席', '真上'], SPDS = [1, 2, 4, 8];
function ctl() {
  $('#cams').innerHTML = CAMS.map((c, i) => `<button data-c="${i}" class="${i === G.cam ? 'on' : ''}">${c}</button>`).join('');
  $('#spds').innerHTML = SPDS.map(v => `<button data-v="${v}" class="${v === G.spd ? 'on' : ''}">×${v}</button>`).join('') + `<button data-t="n" class="${G.names ? 'on' : ''}">名札</button><button data-t="m" class="${AU.on ? 'on' : ''}">音</button>` + (V.m ? `<button data-t="p" class="${G.pause ? 'on' : ''}">${G.pause ? '再開' : '止める'}</button>` : ''); show('#fol', G.cam === 1);
}
function setCam(i) { G.cam = i; ctl(); }
function setSpd(v) { G.spd = v; ctl(); }
function toggleNames() { G.names = !G.names; ctl(); }
function bought() { const s = new Set(); G.players.slice(0, G.n).forEach((p, i) => { p.slip.forEach(b => b.nums.forEach(n => s.add(n))); }); G.entries.forEach(([h, n]) => { if (h.user) s.add(n); }); return s; }
function startRace() {
  G.card = false; const R = G.race = new Race(G.entries, G.dist, G.baba, RNG, true, G.env);
  R.runners.forEach(r => { r.prev = 0; r.vis = 0; r.extra = 0; r.ev = 0; r.pl = r.lane; r.vl = r.lane; });
  G.bought = bought(); G.follow = G.bought.size ? [...G.bought][0] : G.ninki.indexOf(1) + 1;
  W.setHorses(G.entries); W.makeGate(R.runners.length, G.dist, n => lanePos(startLane(n))); W.setEnv(G.env, G.baba); W.board([`${G.env.surface}${G.dist}m ${G.baba}`, '発走準備', '']);
  Object.assign(G, { phase: 'intro', pt: 0, acc: 0, logged: 0, marks: new Set(), sayT: 0, shot: null, shotT: 0, focus: 0, slow: 1, finT: 0, fin3: false, rankT: 0, pause: false, flash: 0 });
  $('#say').style.opacity = 0; $('#labels').innerHTML = R.runners.map(r => `<div data-l="${r.num}" class="${G.bought.has(r.num) ? 'buy' : 'sm'}" style="border-color:${COLORS[r.num - 1]};${G.bought.has(r.num) ? '' : `background:${COLORS[r.num - 1]};color:${darkCap(COLORS[r.num - 1]) ? '#fff8ea' : '#1f1714'}`}">${G.bought.has(r.num) ? r.num + ' ' + esc(r.name) : r.num}</div>`).join('');
  setState('race'); ctl(); $('#skip').textContent = '発走へ'; show('#skip', 1); AU.init(); AU.setPause(false); AU.fade(.5); AU.fanfare(); G.cue = new Set(); G.awakeT = 0; G.shake = 0; G.paceText = '';
}
function skip() {
  if (G.state !== 'race') return;
  if (G.phase === 'intro') { AU.stopFan(); G.pt = Math.max(G.pt, 6.6); }
  else if (G.phase === 'after') finishRace();
  else if (G.race.order.length >= Math.min(3, G.race.runners.length)) { let g = 0; while (!G.race.done && g++ < 20000) G.race.step(.05); finishRace(); }
}
function say(text, t = 2.6) { $('#say').textContent = text; $('#say').style.opacity = 1; G.sayT = t; }
function commentary() {
  const R = G.race, act = R.runners.filter(r => !r.fallen); if (!act.length) return;
  const rem = R.dist - Math.max(...act.map(r => r.pos));
  for (const [m, l] of [[1000, '残り1000m'], [600, '残り600m'], [FIN, '最後の直線'], [200, '残り200m']]) if (m < R.dist && rem <= m && !G.marks.has(l)) {
    G.marks.add(l); say(`${l}　先頭から ${[...act].sort((a, b) => b.pos - a.pos).slice(0, 3).map(r => r.num + '番' + r.name).join('、')}`, 3); W.board([l, '先頭から', [...act].sort((a, b) => b.pos - a.pos).slice(0, 3).map(r => r.num).join(' - ')]);
  }
  if (R.rec1000 && !G.marks.has('pace')) { G.marks.add('pace'); const f = R.rec1000, l = f < 59 ? 'かなり速い' : f < 59.9 ? '速い' : f < 61.2 ? '平均的な' : 'ゆったりした'; say(`1000m通過 ${f.toFixed(1)}秒　${l}流れ`, 3); G.paceText = `1000m通過 ${f.toFixed(1)}秒`; }
  while (G.logged < R.log.length) { const e = R.log[G.logged++]; say(e.text); if (e.skill && /四段|五段/.test(e.text)) { AU.thud(); setTimeout(() => AU.thud(), 160); }
    if (e.skill) { AU.cheer('cheer_goal', ['awake', 'voice'].includes(e.r.h.skill) || e.r.stage2 || e.r.lv >= 3 || /ごぼう抜き/.test(e.text) ? .9 : .55); if (e.r.h.skill !== 'rocket' && !(e.r.h.skill === 'double' && !e.r.stage2) && !(G.awakeT > 0)) { G.awakeT = e.r.h.skill === 'awake' ? 3.2 : e.r.h.skill === 'double' || e.r.lv >= 3 ? 2.4 : 1.5; G.awakeR = e.r; } } if (/転倒|騎手が落ちた|接触/.test(e.text)) { AU.thud(); if (/転倒|落ちた/.test(e.text)) AU.one('cheer_start', .5); } }
}
const gap = (t, v) => { const m = marginText(t, v); return /^[\d]/.test(m) ? m + '馬身差' : m.replace(/差$/, '') + '差'; };
function finishRace() {
  const R = G.race; AU.stopFan(); AU.fade(9); AU.ramp(AU.ambG, .04, 2); AU.ramp(AU.packG, 0, .8); setState('result');
  const top = R.order.map(r => r.num), win = R.order[0], second = R.order[1];
  const fav = win && G.ninki[win.num - 1];
  $('#rh').textContent = R.judged?.some(j => j.down) && win ? `${win.name}\n審議の末、降着あり` : !win ? '全馬競走中止' : `${win.name}\n${!second ? '独走' : ['ハナ', 'アタマ', 'クビ'].includes(marginText(second.finish - win.finish, second.v)) ? gap(second.finish - win.finish, second.v) + '　' + fav + '番人気' : gap(second.finish - win.finish, second.v) + '　' + fav + '番人気'}`;
  $('#rs').textContent = `第${G.raceNo}競走　${G.env.surface}${G.dist}m　${G.env.weather}　馬場 ${G.baba}${R.judged ? '　　審議 ' + R.judged.map(j => `${j.o.num}番${j.down ? '降着' : '到達順どおり'}`).join(' ') : ''}\n着順 ${top.slice(0, 3).join(' − ')}${win ? `　　勝ち時計 ${timeText(win.finish)}` : ''}${G.paceText ? '　　' + G.paceText : ''}`;
  let prev = null; $('#rr').innerHTML = '<div style="color:#c9b493;height:21px;font-size:12px"><span class="rk" style="font:12px var(--fine)">着順</span><span style="width:25px">番</span><span class="nm" style="font:12px var(--fine)">馬名</span><span class="t" style="font:12px var(--fine);color:#c9b493">時計</span><span class="mg">着差</span><span class="ps">通過順</span><span class="ps">上がり</span></div>' + [...R.order, ...R.runners.filter(r => r.fallen)].map((r, i) => {
    const m = r.demoted ? '降着' : !r.fallen && prev ? marginText(r.finish - prev.finish, r.v) : ''; if (!r.fallen && !r.demoted) prev = r;
    return `<div><span class="rk">${r.fallen ? '中止' : i + 1 + '着'}</span>${capHtml(r.num)}<span class="nm ${r.name.length > 7 ? 'lg' : ''}" style="font-size:${r.name.length > 9 ? 14 : 18}px">${r.h.user ? `<span style="color:${PCOL[r.h.owner]}">★</span>` : ''}${esc(r.name)}</span><span class="t">${r.fallen ? '' : timeText(r.finish)}</span><span class="mg">${m}</span><span class="ps">${r.pass.join('-')}</span><span class="ps">${r.f3 && r.finish ? (r.finish - r.f3).toFixed(1) : ''}</span><span class="tg">${r.tags.join(' ')}</span><span class="od">${G.odds[r.num - 1].toFixed(1)}倍</span></div>`;
  }).join('');
  let h = ''; G.pays = [];
  G.players.slice(0, G.n).forEach((p, pi) => {
    let pay = 0, prize = 0; const spent = p.slip.reduce((a, b) => a + b.amt, 0), L = [];
    for (const b of p.slip) { const hit = betHit(b.kind, b.nums, top, G.book.placeN), v = hit ? payout(b.amt, b.odds) : 0; pay += v; L.push(hit ? `<div class="hit">　的中　${betLabel(b.kind, b.nums)}　${yen(b.amt)} × ${b.odds.toFixed(1)}倍　→　${yen(v)}</div>` : `<div>　はずれ　${betLabel(b.kind, b.nums)}　${yen(b.amt)}</div>`); }
    for (const r of R.runners) if (r.h.user && r.h.owner === pi) { r.h.starts++; const k = R.order.indexOf(r); if (k === 0) r.h.wins++; if (k >= 0 && k < 5) { const z = OWNER_PRIZE[k]; r.h.earn += z; prize += z; L.push(`<div class="hit">　賞金　${esc(r.name)} ${k + 1}着　→　${yen(z)}</div>`); } }
    p.money += pay + prize; const gain = pay + prize - spent; let note = '';
    if (p.money <= 0) { p.money = START_MONEY; note = '　持ち金がなくなったので 10,000円 から再出発'; }
    h += `<div><b style="color:${PCOL[pi]}">${p.name}　${spent || prize ? (gain >= 0 ? '+' : '−') + yen(Math.abs(gain)) : '馬券なし'}</b>　　持ち金 ${yen(p.money)}${note}</div>` + L.join(''); G.pays.push({ spent, pay, prize, money: p.money }); p.slip = [];
  });
  G.amt = Math.min(G.amt, Math.max(100, pl().money)); $('#pay').innerHTML = h; G.resT = 0; W.board([`1着 ${top[0] ?? ''}`, `2着 ${top[1] ?? ''}`, `3着 ${top[2] ?? ''}`]);
}

const Q = {}, Q2 = {}, cam = W.camera, tgt = new V3();
function placeHorses(dt, sdt) {
  const R = G.race, al = clamp(G.acc / .05, 0, 1);
  R.runners.forEach((r, i) => {
    if (r.finish !== null) { r.ev = r.ev || r.v; r.ev = Math.max(6, r.ev - sdt * .9); r.extra += r.ev * sdt; }
    if (r.fallen) { r.ev = r.ev || r.fallV; if (r.ev > 0.01) { r.ev = Math.max(r.loose ? 9.5 : .01, r.ev - sdt * (r.loose ? .5 : r.pull ? 2.2 : 16)); r.extra += r.ev * sdt; } if ((r.loose ? W.horses[i].fall > 4 && r.lane < 12 : r.pull) && r.lane < 17) r.lane += sdt * .5; if (!r.loose && !r.pull && W.horses[i].fall > 3.4 && r.lane < 18.6) r.lane += sdt * .8; r.prevL = r.lane; }
    r.vis = lerp(r.prev, r.pos, r.fallen ? 1 : al) + r.extra; r.vl = lerp(r.pl, r.lane, r.fallen ? 1 : al);
    trackAt(FIN - R.dist + r.vis, lanePos(r.vl), Q); const v = r.fallen ? (r.ev > .1 ? r.ev : 0) : r.finish !== null ? r.ev : r.v, H = W.horses[i];
    r.x = Q.x; r.z = Q.z; r.whipping = r.spurting && r.finish === null && R.dist - r.pos < 260 && r.energy > 0 && !r.unmot && (r._near > 0 || R.dist - r.pos < 160);
    H.pose(Math.max(sdt, G.phase === 'intro' ? dt : 0) || 0, { x: Q.x, z: Q.z, yaw: Math.atan2(-Q.tz, Q.tx) - (r.yawL = lerp(r.yawL || 0, clamp((r.lane - r.pl) * 1.5, -.11, .11), 1 - Math.exp(-dt * 5))), v, gdt: Math.min(sdt, dt * 1.7), r, t: R.t, curve: R.isCurve(r.vis), lat: sdt > 0 ? clamp((r.lane - r.pl) / .05, -1.2, 1.2) : 0 });
    if (H.beats > 0 && v > 5) {
      const d = cam.position.distanceTo(H.root.position);
      if (d < 120 && Math.random() < .75) W.puff(r.x - Q.tx * .8, r.z - Q.tz * .8, Q.tx * v * .3, Q.tz * v * .3, G.env.surface === 'ダート' ? (G.baba === '良' ? 0xb98f5e : 0x8a6644) : G.env.weather === '雪' ? 0xe6e0e4 : G.baba === '良' ? 0x8f8c4a : 0x6b5138);
      if ((G.baba === '不良' || G.baba === '重') && d < 45 && Math.random() < .6) W.puff(r.x, r.z, Q.tx * v * .2, Q.tz * v * .2, 0xcfc4c2);
    }
    if (v > 2.5 && sdt > 0 && G.near?.has(r)) for (const leg of H.hits) { const d = G.near.get(r); AU.hoof(clamp(1.1 / (1 + d / 9), .085, .46) * clamp(v / 12, .35, 1), G.pan.get(r), leg, .95 + H.seed * .12); }
    if (r.skillOn && !r.skillBad && r.active && (!['rocket', 'double'].includes(r.h.skill) || r.pos < 420 || r.stage2)) { const big = r.awake ? 3 : r.lv ? r.lv : 1; for (let k = 0; k < 3; k++) for (let q = 0; q < big; q++) if (Math.random() < dt * (r.lv ? 25 + r.lv * 18 : 55)) W.puff(r.x - Q.tx * (1 + Math.random() * big), r.z - Q.tz * (1 + Math.random() * big) + (Math.random() - .5) * big * .5, Q.tx * v * .55 + (Math.random() - .5) * big * 2, Q.tz * v * .55, SKILLS[r.h.skill].c[k], .3 + Math.random() * (1.4 + big * .5)); }
    if (r.zone && r.spurting && r.active && Math.random() < dt * 40) W.puff(r.x - Q.tx * 1.2, r.z - Q.tz * 1.2, Q.tx * v * .5, Q.tz * v * .5, 0xffc04a, .6 + Math.random());
  });
}
// カメラ: u=コース上の位置, off=内ラチから外への距離, y=高さ
function camAt(u, off, y, tu, toff, ty, fov) { trackAt(u, off, Q); cam.position.set(Q.x, y, Q.z); trackAt(tu, toff, Q2); tgt.set(Q2.x, ty, Q2.z); cam.fov = fov; }
const SHOTS = {
  gate: (u, t) => camAt(u + 16 + t * 2, 24, 3.2, u + 6, 6, 1.2, 38),
  side: (u, t, w) => { const o = Math.max(0, ...G.race.runners.filter(r => r.active).map(r => lanePos(r.vl))), off = clamp(o + 13, 25.5, 34); camAt(u + 1, off, 3.4 + (off - 25.5) * .25, u, 6, 1.4, clamp(20 + w * 1.5, 24, 48)); },
  front: (u, t, w, l) => camAt(l + 13, 9, 2.6, l - 4, 4.5, 1.5, 42),
  crane: (u, t, w) => camAt(u - 24, 15, 11 - Math.min(4, t * .4), u + 8, 5, 1, 44),
  low: (u, t, w, l) => camAt(l + 7, -3.2, 1.3, l - 5, 3.5, 1.4, 50),
  far: (u, t, w) => { trackAt(u, 6, Q2); trackAt(900 + FIN, -70, Q); cam.position.set(Q.x * .2 + Q2.x * .4, 24, 60); tgt.set(Q2.x, 1, Q2.z); cam.fov = clamp(Math.atan2(9 + w * .4, Math.hypot(Q2.x - cam.position.x, Q2.z - 60)) * 115, 5, 24); },
  headon: (u, t, w, l) => { trackAt(l - 5, 6, Q2); cam.position.set(FIN - HS + 45, 6, TR + 10); tgt.set(Q2.x, 1.6, Q2.z); cam.fov = clamp(Math.atan2(6, cam.position.x - Q2.x) * 115, 1.6, 30); },
  stretch: (u, t, w, l) => camAt(l - 1, 29 - Math.min(5, t * .4), 4.2, l - 3 - Math.min(5, w * .25), 7, 1.2, clamp(18 + w, 25, 42)),
  awake: () => { const r = G.awakeR, p = FIN - G.race.dist + r.vis, o = lanePos(r.vl); camAt(p + 6.5, o + 5.5, 1.5, p + .5, o, 1.6, 42); },
  goal: () => { trackAt(FIN, 25.2, Q); cam.position.set(Q.x + 3, 4.2, Q.z); tgt.set(Q.x - 3, .8, TR + 5); cam.fov = 34; },
  win: (u, t, w, l, r) => camAt(r + 9, 12, 2.4, r, 5, 1.8, 34),
};
function director(dt) {
  const R = G.race, act = R.runners.filter(r => !r.fallen), so = [...act].sort((a, b) => b.vis - a.vis); if (!so.length) return;
  const base = FIN - R.dist, lead = so[0].vis, rem = R.dist - lead, w = lead - so[Math.min(so.length - 1, 4)].vis, f = lead - Math.min(w, 14) / 2;
  G.focus = G.focus ? lerp(G.focus, f, 1 - Math.exp(-dt * 8 * Math.max(1, G.spd / 2))) : f; if (Math.abs(G.focus - f) > 12) G.focus = f;
  const u = base + G.focus, l = base + lead, winr = R.order.length ? [...R.order].sort((a, b) => a.finish - b.finish)[0] : null;
  G.shotT += dt; let want = G.shot;
  if (G.phase === 'intro') want = 'gate0'; else if (R.t < 3.2) want = 'gate';
  else if (winr) want = R.t - winr.finish < 2.2 || R.order.length < 2 ? 'goal' : 'win';
  else if (rem < 34) want = 'goal'; else if (rem < 190) want = 'stretch'; else if (rem < FIN + 20) want = 'headon';
  else if (!['side', 'front', 'crane', 'low', 'far'].includes(G.shot) || G.shotT > 6.5) { const a = ['side', 'front', 'far', 'crane', 'low']; G.shotI = G.shot && a.includes(G.shot) ? (G.shotI + 1) % 5 : 0; want = a[G.shotI]; }
  if (G.awakeT > 0) { G.awakeT -= dt; if (!winr && rem > 60 && G.awakeR.active) want = 'awake'; }
  if (want === 'awake' && G.awakeR && (G.awakeR.awake || G.awakeR.lv >= 4)) G.shake = G.awakeR.lv >= 4 ? .09 + (G.awakeR.lv - 4) * .06 : .035;
  if (want !== G.shot) { G.shot = want; G.shotT = 0; }
  if (G.cam === 0) {
    if (want === 'gate0') { const t = G.pt; if (t < 3.4) camAt(base + 9 - t * .6, 20 - t * 2.2, 2.2 + t * .2, base - .2, 5, 1.6, 40); else camAt(base + 15, 5 + (t - 3.4) * 1.2, 2.4, base, 5.5, 1.4, 34); }
    else if (want === 'gate') camAt(base + 13 + R.t * 2.5, 17, 2.6, base + Math.max(2, G.focus), 5.5, 1.3, 46);
    else SHOTS[want](u, G.shotT, w, l, winr ? base + winr.vis : 0);
  } else if (G.cam === 1) {
    const r = R.runners.find(x => x.num === G.follow) || so[0], p = base + r.vis, o = lanePos(r.vl);
    camAt(p - 7.5, o + 2.6, 3.1, p + 6, o - .3, 1.3, 52);
  } else if (G.cam === 2) { cam.position.set(FIN - HS - 22.4, 9.4, TR + 57); trackAt(u, 6, Q2); tgt.set(Q2.x, 1, Q2.z); const d = Math.hypot(Q2.x - cam.position.x, Q2.z - cam.position.z); cam.fov = clamp(Math.atan2(20, d) * 115, 9, 38); }
  else { trackAt(u, 6, Q2); cam.position.set(-60, 640, 1); tgt.set(-60, 0, 0); cam.fov = 50; }
  if (G.shake > 0) { cam.position.x += (Math.random() - .5) * G.shake; cam.position.y += (Math.random() - .5) * G.shake; G.shake = Math.max(0, G.shake - dt * .5); }
  cam.lookAt(tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.horses.forEach(H => { H.root.visible = cam.position.distanceTo(H.root.position) > 3.9; });   // カメラの真下の馬は隠す
  trackAt(u, 6, Q2); const r = R.runners.find(x => x.num === G.follow);
  { const c = G.cam === 1 && r ? r : { x: Q2.x, z: Q2.z }; W.fogAt(Math.max(Math.hypot(c.x - cam.position.x, cam.position.y, c.z - cam.position.z), ...act.filter(o => Math.hypot(o.x - c.x, o.z - c.z) < 30).map(o => cam.position.distanceTo(W.horses[o.num - 1].root.position)))); }
  if (G.cam === 1 && r) W.shadowAt(r.x, r.z); else W.shadowAt(Q2.x, Q2.z);
}
function hud(dt) {
  const R = G.race, st = R.standings(), lead = Math.max(...R.runners.map(r => r.fallen ? 0 : r.pos)), rem = Math.max(0, R.dist - lead);
  if ((G.rankT -= dt) <= 0) {
    G.rankT = .15; $('#rem').innerHTML = `残り <b>${Math.ceil(rem / (rem > 200 ? 10 : 1)) * (rem > 200 ? 10 : 1)}</b>m<i>${timeText(R.t)}</i>`;
    $('#rank').innerHTML = st.map((r, i) => { const k = clamp(r.energy / r.cap, 0, 1); return `<div data-h="${r.num}" class="${G.bought.has(r.num) ? 'mine' : ''}"><span class="n">${r.fallen ? '' : i + 1}</span>${capHtml(r.num)}<span class="t">${esc(r.name)}</span><span class="st">${r.fallen ? '中止' : r.finish !== null ? 'ゴール' : r.kakari > 0 ? '掛' : r.unmot ? '↓' : r.lv ? '逆' + r.lv : r.skillOn && !r.skillBad ? '技' : r.zone && r.spurting ? '爆' : ''}</span>${r.finish === null && !r.fallen ? `<span class="bar"><i style="width:${k * 100}%;background:${k > .3 ? '#86e35c' : '#ff5a44'}"></i></span>` : ''}</div>`; }).join('');
    { const f = R.runners.find(x => x.num === G.follow), t = f ? f.num + ' ' + f.name : ''; if ($('#fol span').textContent !== t) $('#fol span').textContent = t; }
    const g = $('#map').getContext('2d'); g.clearRect(0, 0, 460, 224); g.save(); g.translate(230, 112); g.scale(.56, .56);
    const path = o => { g.beginPath(); for (let i = 0; i <= 120; i++) { trackAt(i * 15, o, Q); g.lineTo(Q.x, Q.z); } }; path(10); g.lineWidth = 30; g.strokeStyle = '#eceee8d0'; g.stroke(); path(10); g.lineWidth = 22; g.strokeStyle = '#3f7a3c'; g.stroke();
    trackAt(FIN, -6, Q); trackAt(FIN, 26, Q2); g.beginPath(); g.moveTo(Q.x, Q.z); g.lineTo(Q2.x, Q2.z); g.lineWidth = 6; g.strokeStyle = '#c5301f'; g.stroke();
    [...st].reverse().forEach(r => { if (r.x === undefined) return; g.beginPath(); g.arc(r.x, r.z, G.bought.has(r.num) ? 20 : 14, 0, 7); g.fillStyle = COLORS[r.num - 1]; g.fill(); g.lineWidth = 4; g.strokeStyle = G.bought.has(r.num) ? '#f6c915' : '#14120f'; g.stroke(); }); g.restore();
  }
  if ((G.sayT -= dt) <= 0) $('#say').style.opacity = 0;
  const v = new V3(); $$('#labels div').forEach(el => {
    const r = R.runners.find(x => x.num === +el.dataset.l), big = el.classList.contains('buy'); v.set(r.x, G.cam === 3 ? 2 : 2.95, r.z); const d = v.distanceTo(cam.position); if (d < 25 && G.cam !== 3) v.y = 3.4; v.project(cam);
    const ok = (G.names || G.cam === 3) && v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05 && (G.cam === 3 || d < 420); el.style.display = ok ? '' : 'none';
    if (ok) { el.style.transform = `translate(${((v.x * .5 + .5) * V.cw - V.il) / V.s}px,${((.5 - v.y * .5) * V.ch - V.it) / V.s}px) translate(-50%,-100%)`; el.style.zIndex = big ? 999 : Math.round(500 - d); }
  });
}
// 声援の山場と、カメラに近い馬の蹄
function sound(rem, sdt) {
  if (!AU.ctx) return; const R = G.race, cue = (k, f) => { if (!G.cue.has(k)) { G.cue.add(k); f(); } };
  if (G.phase === 'intro') { if (G.pt > .8) cue('neigh', () => AU.one(Math.random() < .5 ? 'neigh1' : 'neigh2', .22)); if (G.pt > 5.1) cue('soft', () => AU.cheer('cheer_soft', .6)); }
  else {
    cue('start', () => AU.cheer('cheer_start', .55));
    if (!R.order.length) {
      if (rem < 520 && G.spd < 8) cue('mid', () => AU.cheer('cheer_mid', .95));
      if (rem < 300) cue('beat', () => AU.cheer('cheer_beat', .9)); if (rem < 150) cue('big', () => AU.cheer('cheer_big', 1.15));
    } else cue('goal', () => { const o = [...R.order].sort((a, b) => a.finish - b.finish), up = G.ninki[o[0].num - 1] >= 5, rest = R.runners.filter(r => r.active).map(r => r.pos), close = o[1] ? o[1].finish - o[0].finish < .15 : R.dist - Math.max(0, ...rest) < 3; AU.cheer('cheer_goal', up || close ? 1.5 : 1.15); });
  }
  const intro = G.phase === 'intro', cg = [.8, .5, 1.1, .7][G.cam];
  AU.ramp(AU.crowd, cg, .3); AU.ramp(AU.ambG, intro ? .13 : rem < 600 ? .12 : .025, 1.2);
  const run = R.runners.filter(r => r.active && r.v > 5), v = new V3(), L = run.map(r => [r, Math.hypot(r.x - cam.position.x, r.z - cam.position.z)]).sort((a, b) => a[1] - b[1]);
  G.near = new Map(L.slice(0, G.cam === 3 ? 0 : 4)); G.pan = new Map([...G.near.keys()].map(r => { v.set(r.x, 1, r.z).project(cam); return [r, v.z < 1 ? v.x : 0]; }));
  const d = L.length ? L[Math.min(L.length - 1, 2)][1] : 999;
  AU.ramp(AU.packG, G.pause || !run.length ? 0 : G.cam === 3 ? .1 : clamp(.5 / (1 + d / 28), .13, .36), .25); AU.ramp(AU.hoofG, G.cam === 1 ? 1.15 : .95, .2);
}
function updateRace(dt) {
  const R = G.race; let sdt = 0; const act = R.runners.filter(r => !r.fallen), lead = act.length ? Math.max(...act.map(r => r.pos)) : 0, rem = R.dist - lead;
  if (G.phase === 'intro') { G.pt += dt; if (G.pt > 7.4) { G.phase = 'run'; show('#skip', 0); AU.gate(); W.gateT = 0; W.board([`${G.env.surface}${G.dist}m ${G.baba}`, '', '']); say(`${G.env.surface}${G.dist}m・${G.env.weather}・馬場${G.baba}　スタート！`, 2.2); } }
  else {
    let k = G.spd; if (rem < 300 && k < 8) k = 1;
    const so = act.filter(r => r.finish === null).sort((a, b) => b.pos - a.pos);
    if (G.spd < 8 && R.order.length === 0 && rem < 14 && so[1] && so[0].pos - so[1].pos < 1.6) k = .35;
    if (G.spd < 8 && R.order.length === 1 && R.t - R.order[0].finish < .25 && so[0] && R.dist - so[0].pos < 3) k = .35;
    if (R.order.length >= Math.min(4, act.length) && R.t - R.order[0].finish > 4) k = Math.max(k, 3);
    if (R.done) k = 1;
    sdt = dt * k; G.acc += sdt;
    while (G.acc >= .05) { G.acc -= .05; if (R.done) { R.t += .05; R.runners.forEach(r => { r.prev = r.pos; r.pl = r.lane; }); continue; } R.runners.forEach(r => { r.prev = r.pos; r.pl = r.lane; }); R.step(.05); }
    commentary();
    if (R.order.length && !G.flash) { G.flash = 1; W.board([`1着 ${[...R.order].sort((a, b) => a.finish - b.finish)[0].num}`, '', '']); }
    if (V.m && G.phase === 'run' && R.order.length >= Math.min(3, R.runners.length)) { $('#skip').textContent = '結果へ'; show('#skip', 1); }
    if (R.done && G.phase !== 'after') { G.phase = 'after'; G.finT = 0; } if (G.phase === 'after' && (G.finT += dt) > 2.6) { placeHorses(dt, sdt); finishRace(); return; }
  }
  if (W.gateT >= 0) { W.gateT += dt; const a = smooth(W.gateT / .28) * 1.9; W.doors.forEach(([d, s]) => { d.rotation.y = (s ? 1 : -1) * a; }); if (lead > 90) W.gate.visible = false; }
  const ch = G.phase === 'intro' ? .15 : R.order.length ? Math.max(.4, 1 - (R.t - R.order[0].finish) * .08) : rem < 500 ? .25 + .75 * (1 - rem / 500) : .12; W.cheer = lerp(W.cheer, ch, 1 - Math.exp(-dt * 2)); sound(rem, sdt);
  placeHorses(dt, sdt); director(dt); hud(dt);
}
let titleH = null;
function titleHorses() { G.race = null; if (W.gate) W.gate.visible = false; if (!titleH) { const ns = ['ユウヤケ', 'アカネグモ', 'ハヤテ', 'ホシカゼ']; titleH = ns.map((n, i) => [makeHorse(n, false), [1, 3, 7, 2][i], '普通']); } W.setHorses(titleH); G.tpos = 30; W.setEnv(CALM, '良'); }
function updateTitle(dt) {
  // 大看板の前を、馬が何度も駆け抜ける。カメラは外ラチのそばに置いたまま、少しだけ揺らす
  const X = W.titleAt, u0 = X + HS; G.tpos += dt * 15.5; if (G.tpos > 118) G.tpos = 0; const u = u0 - 44 + G.tpos;
  W.horses.forEach((H, i) => { trackAt(u - [0, 3.4, 5.6, 8.8][i] + Math.sin(G.time * .5 + i * 2) * .5, lanePos([5.4, 3.8, 6.6, 4.6][i]), Q); H.pose(dt, { x: Q.x, z: Q.z, yaw: Math.atan2(-Q.tz, Q.tx), v: 15.5, gdt: dt, r: null, t: 0 }); if (H.beats && Math.random() < .7) W.puff(Q.x - Q.tx, Q.z - Q.tz, Q.tx * 5, Q.tz * 5, 0x6f6a3c); });
  cam.position.set(X + 6.5 + Math.sin(G.time * .11) * .5, 1.75, TR + 17.5); tgt.set(X + 2.4, 4.15, TR - 14); cam.fov = 33; cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.lookAt(tgt); W.shadowAt(X + 4, TR + 2); W.cheer = .2;
}
function update(dt) {
  G.time = (G.time || 0) + dt; if (G.state !== 'title') cam.clearViewOffset?.();
  if (G.pause && G.state === 'race') dt = 0;
  if (G.state === 'title' || (G.state === 'paper' && !G.race)) { if (G.state === 'title' || W.horses.length < 1) updateTitle(dt); }
  else if (G.state === 'race') updateRace(dt);
  else if (G.state === 'result') {
    const R = G.race, w = R.order[0]; placeHorses(dt, dt * .8); R.t += dt * .8;
    if (w) { const b = FIN - R.dist + w.vis, o = lanePos(w.vl); camAt(b + 8 + Math.sin(G.time * .3), o + 5, 2.3, b, o, 1.6, 36); cam.lookAt(tgt); if (!V.p) cam.setViewOffset(V.cw, V.ch, V.cw * (V.m ? .28 : .234), 0, V.cw, V.ch); else cam.updateProjectionMatrix(); W.shadowAt(w.x, w.z); }
    W.cheer = lerp(W.cheer, .35, dt);
  }
  W.faceTrees(); W.updateWeather(G.time); W.updateDust(dt); if (cam.position.z > 0) W.updateCrowd(G.time); W.skyM.position.copy(cam.position).setY(-12);
}
// ---- 画面の大きさ。PC は 1280×720 を拡大縮小、スマホは短い辺 390 で縦横それぞれの並べ方(見た目は template.html の .m)
// タッチ画面付きのPCも「指の機種」(pointer:coarse)と出るので、機種の名前で見分ける(iPad は Mac と名乗る)
const HAND = /iPhone|iPod|iPad|Android|Mobile/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
const V = { m: false, p: false, s: 1, w: 1280, h: 720, il: 0, it: 0, cw: 1280, ch: 720 }, REF = 16 / 9;
const insets = () => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'; document.body.append(d); const c = getComputedStyle(d), r = ['Top', 'Right', 'Bottom', 'Left'].map(k => parseFloat(c['padding' + k]) || 0); d.remove(); return r; };
// 細い画面では、横に写る広さが PC と同じになるまで画角を広げる(馬群が切れないように)
{ const up = cam.updateProjectionMatrix; cam.updateProjectionMatrix = function () { const f = this.fov, a = this.aspect, ref = G.state === 'title' ? 1.2 : REF; if (a < ref - .01) this.fov = 2 * Math.atan(Math.tan(f * Math.PI / 360) * ref / a) * 180 / Math.PI; up.call(this); this.fov = f; }; }
function resize() {
  const iw = innerWidth, ih = innerHeight; if (V.m && iw === V.iw && document.activeElement?.id === 'hn') return;   // 文字の入力中は、キーボードで縮んでも並べ替えない
  V.iw = iw; V.m = HAND || Math.min(iw, ih) < 480; V.p = V.m && ih > iw; let [it, ir, ib, il] = [0, 0, 0, 0], w, h;
  if (V.m) { [it, ir, ib, il] = insets(); w = iw; h = ih; V.s = Math.min(1.6, Math.min(w - il - ir, h - it - ib) / 390, V.p ? 9 : (w - il - ir) / 700); V.w = (w - il - ir) / V.s; V.h = (h - it - ib) / V.s; }
  else { V.s = Math.min(iw / 1280, ih / 720); V.w = 1280; V.h = 720; w = Math.round(1280 * V.s); h = Math.round(720 * V.s); if (G.tab === 'set') { G.tab = 'card'; render(); } }
  Object.assign(V, { it, il, pw: w, ph: h }); const c = document.documentElement.classList; c.toggle('m', V.m); c.toggle('p', V.p); c.toggle('l', V.m && !V.p);
  Object.assign($('#wrap').style, { left: (iw - w) / 2 + 'px', top: (ih - h) / 2 + 'px', width: w + 'px', height: h + 'px' });
  Object.assign($('#ui').style, { width: V.w + 'px', height: V.h + 'px', transform: `translate(${il}px,${it}px) scale(${V.s})` });
  renderer.setPixelRatio(Math.min(devicePixelRatio, V.m ? 1.75 : 1.5)); howText(); ctl(); $('#fs').classList.toggle('hide', isFull()); view();
}
// 縦持ちのレースと結果では、上のほうだけを映像にする
function view() {
  const k = V.p && G.state === 'race' ? Math.min(V.w * .74, V.h * .42) : V.p && G.state === 'result' ? Math.min(V.w * .5, V.h * .28) : 0, px = k ? Math.round(k * V.s + V.it) : V.ph;
  V.cw = V.pw; V.ch = px; $('#ui').style.setProperty('--ch', (k || V.h) + 'px'); renderer.setSize(V.pw, px); cam.clearViewOffset(); cam.aspect = V.m ? V.pw / px : REF; cam.updateProjectionMatrix();
}
// ---- 全画面。iPhone はページのボタンから全画面にできない(2026-12 時点)ので、今のブラウザでの「ホーム画面に追加」を案内する
const UA = navigator.userAgent, IPHONE = /iPhone|iPod/.test(UA), INAPP = /Line\/|Twitter|Instagram|FBAN|FBAV|TikTok|musical_ly|Discord/i.test(UA);
const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement || navigator.standalone || ['fullscreen', 'standalone'].some(x => matchMedia(`(display-mode: ${x})`).matches));
async function goFull() {
  if (isFull()) return true; const d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen; if (!f) return false;
  try { await f.call(d, { navigationUI: 'hide' }); } catch { return false; } if (!isFull()) await new Promise(r => setTimeout(r, 500)); return isFull();
}
function fsHelp() {
  const where = /CriOS/.test(UA) ? 'アドレス欄の右にある共有ボタンを押す' : /EdgiOS/.test(UA) ? '画面の下のメニューから「共有」を押す' : /FxiOS/.test(UA) ? 'メニューから「共有」を押す' : '共有ボタン(四角から上向きの矢印)を押す';
  openHow('全画面にする方法', INAPP ? `いまはアプリの中の画面で開いているので、全画面にできない\n\n1　画面の隅のメニューから「ブラウザで開く」を選ぶ\n2　開いたページの入口で、もう一度「全画面にする」を押す\n\nこのままでも、最後まで遊べる` :
    IPHONE ? `iPhone では、ページのボタンだけでは全画面にならない\nいまのブラウザのまま、次の方法で全画面になる\n\n1　${where}\n2　「ホーム画面に追加」を選ぶ\n　　見当たらないときは、一覧を下まで送るか「その他」を押す\n3　ホーム画面にできた「夕焼け競馬」から開く\n\nこのままでも、最後まで遊べる` : 'このブラウザでは全画面にできなかった\n\nブラウザのメニューの「ホーム画面に追加」から開くと、全画面になることがある\n\nこのままでも、最後まで遊べる');
}
const HOW_PC = $('#how pre').textContent, HOW_M = `1　「設定」で頭数と距離を選び「出走表を作る」
2　馬券の種類を選び、表の馬を順に押して、金額を足して「買う」　何点でも買える
3　「発走」　馬券なしでもレースは見られる
4　「持ち馬」で名前をつけると自分の馬が走る　同じ名前なら必ず同じ能力　1〜5着なら馬主の賞金

スマホは縦でも横でも遊べる
人数を増やすと、1台を交代で使って4人まで遊べる　色つきの名前を押して交代
所持金が0円になると 10,000円 に戻る

【レース中】
「馬を追う」のときは ◀ ▶ で馬を替える　順位の馬を押しても、その馬を追う
「結果へ」で残りを早送り　残り300mからは、×2 と ×4 で見ていても等速になる

【出走表】
◎○▲△は単勝の人気順　馬を押すと、性格と必殺技の説明が出る
力=馬力 体=体力 加=加速 持=持続 速=最高速度
集=集中力 信=信頼　　S が最高、G が最低
脚質・調子の右の ◎○△ は、今日の馬場との相性
ダートは馬力のある馬向き
能力と性格は名前で決まる　ときどき必殺技持ちが生まれる　「技」の印がその馬

【レースのこつ】
逃げ馬が多いほど流れは速い　コーナーは内が得、前が詰まると追えない
レースを重ねるほど内が荒れる　道悪は内がさらに荒れる
複勝とワイドの3着以内は、複勝だけ7頭以下のとき2着以内になる
接触・斜行・落馬などの事故は「設定」で増減　よれて邪魔をすると審議で降着も
止まった馬も騎手も無事`;
let howNow = '';
function openHow(h, t) { const p = $('#how pre'); howNow = h; $('#howh').textContent = h; p.textContent = t; p.scrollTop = 0; const c = h === '使っているもの'; p.style.fontSize = c ? '12px' : ''; p.style.lineHeight = c ? '17px' : ''; $('#lic').textContent = c ? '遊び方' : '使っているもの'; show('#how', 1); }
const howText = () => { if (howNow === '遊び方') $('#how pre').textContent = V.m ? HOW_M : HOW_PC; };
function pauseRace(v = !G.pause) { G.pause = v; AU.setPause(v); ctl(); }
function followBy(d) { const n = G.entries.length; G.follow = (G.follow - 1 + d + n) % n + 1; setCam(1); }
addEventListener('resize', resize); resize();
const refit = () => { resize(); for (const t of [150, 500]) setTimeout(resize, t); };   // 向きを変えた直後は、古い大きさが返る機種がある
for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, refit); addEventListener('orientationchange', refit); document.addEventListener('focusout', e => { if (e.target.id === 'hn') refit(); });
for (const n of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(n, e => { if (V.m) e.preventDefault(); }, { passive: false });
document.addEventListener('touchmove', e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false });
// 続けて押したときの拡大を止める(touch-action が効かない機種のため)。止めると「押した」ことにもならないので、代わりに知らせる
let lastTap = -999; document.addEventListener('touchend', e => {
  const t = performance.now(), quick = t - lastTap < 400; lastTap = t; if (!quick || !e.cancelable || e.target.closest('select,input')) return; const c = e.changedTouches[0], at = document.elementFromPoint(c.clientX, c.clientY);
  if (!at?.closest('button,tr.r')) return; e.preventDefault(); if (at === e.target) at.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: c.clientX, clientY: c.clientY }));
}, { passive: false });
$('#rank').addEventListener('click', e => { if (!V.m) return; const r = $('#rank').getBoundingClientRect(), k = [...$('#rank').children].find(x => { const b = x.getBoundingClientRect(); return e.clientY >= b.top && e.clientY < b.bottom; }); if (k) { G.follow = +k.dataset.h; setCam(1); } });
document.addEventListener('visibilitychange', () => { if (AU.ctx && !G.pause) AU.setPause(document.hidden); });   // ほかのアプリに移ったら音を止める
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') { if (e.key === 'Enter' && e.target.id === 'hn') register(); return; }
  if (e.target.tagName === 'SELECT') return;
  if (!G.pause) AU.init(); const k = e.key.toLowerCase();
  if (k === 'm') { AU.toggle(); ctl(); }
  if (!$('#how').classList.contains('hide')) { if (k === 'escape' || k === 'enter') { show('#how', 0); e.preventDefault(); } return; }
  if (G.state === 'title' && k === 'enter' && document.activeElement === document.body) { setState('paper'); render(); if (!G.entries.length) makeCard(false); return; }
  if (G.state === 'result' && k === 'enter') { $('#r2').onclick(); e.preventDefault(); return; }
  if (G.state !== 'race') return;
  if ('1234'.includes(k)) setCam(+k - 1); if (k === 'c') setCam((G.cam + 1) % 4); if (k === 'n') toggleNames(); if (k === 'p') pauseRace(); if (k === 'enter') { skip(); e.preventDefault(); }
  if (k === '+' || k === ';' || k === '=') setSpd(SPDS[Math.min(3, SPDS.indexOf(G.spd) + 1)]); if (k === '-') setSpd(SPDS[Math.max(0, SPDS.indexOf(G.spd) - 1)]);
  if (k === 'arrowleft' || k === 'arrowright') followBy(k === 'arrowright' ? 1 : -1);
});
setState('title'); titleHorses(); render(); $('#load').remove();
let last = performance.now();
function frame(now) { const dt = Math.min(.1, (now - last) / 1000); last = now; if (!G.manual) { update(dt); if (!(V.m && G.state === 'paper')) renderer.render(W.scene, cam); } requestAnimationFrame(frame); }
requestAnimationFrame(frame);
window.__dev = { THREE, HM, G, W, cam, update, renderer, draw: () => renderer.render(W.scene, cam), startRace, makeCard, makeHorse, simOnce, computeWinProbs, OddsBook, betHit, payout, Race, skip, AU, SKILLS, paceForecast, Day, CALM, setState, V, fsHelp, resize };
