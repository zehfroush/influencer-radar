// Builds every file in demo/data from a fixed random seed.
// All pages, posts, comments, brands, fees and numbers are invented. Nothing here is read from a real account.
// Usage: node tools/generate-demo-data.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'demo', 'data');
const NOW = Date.UTC(2026, 11, 1, 23, 10) / 1000, DAY = 86400, WINDOW = 90;

/* ---------- seeded random ---------- */
let seed = 20261201;
const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = a => a[int(0, a.length - 1)];
const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
const med = a => { if (!a.length) return null; a = [...a].sort((x, y) => x - y); const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
const r2 = v => v == null ? null : Math.round(v * 100) / 100, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pct = (sorted, x) => sorted.filter(v => v <= x).length / (sorted.length || 1), inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
const top = (o, n) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n));

/* ---------- invented catalogue ---------- */
const catLabel = { immune_adult: 'Adult immunity', immune_child: 'Child immunity', growth_child: 'Child growth', women: 'Women’s health', pregnancy: 'Pregnancy and breastfeeding', men: 'Men’s health', skin: 'Skin and hair', bone: 'Bone health', sugar: 'Blood sugar control', joint: 'Joints and movement' };
const fieldLabel = { ...catLabel, weight: 'Weight control', heart: 'Heart and blood pressure', digest: 'Digestion', more: 'Other' };
const topicLabel = { immune_support: 'Immune support', cold_flu: 'Cold and flu', allergy: 'Allergies', vaccine: 'Vaccines', child_illness: 'Child fever and illness', child_nutrition: 'Child nutrition', child_growth: 'Child growth', newborn_care: 'Newborn care', iron_nutrition: 'Iron', anemia: 'Anaemia', period_problems: 'Period problems', menopause: 'Menopause', pregnancy_prenatal: 'Pregnancy', breastfeeding: 'Breastfeeding', men_general_health: 'Men’s health', sports_performance: 'Sport and recovery', skin_health: 'Skin care', sun_protection: 'Sunscreen', hair_health_loss: 'Hair loss', acne: 'Acne', vitamin_d: 'Vitamin D', bone_health: 'Bone health', calcium: 'Calcium', diabetes: 'Diabetes', blood_sugar: 'Blood sugar', joint_health: 'Joint pain', spine_pain: 'Back pain', weight_management: 'Weight control', heart_health: 'Heart health', gut_health: 'Digestion and probiotics', sleep: 'Sleep' };
const inText = t => topicLabel[t][0].toLowerCase() + topicLabel[t].slice(1);
const TC = { immune_support: 'immune_adult', cold_flu: 'immune_adult', allergy: 'immune_adult', vaccine: 'immune_adult', child_illness: 'immune_child', child_nutrition: 'growth_child', child_growth: 'growth_child', newborn_care: 'growth_child', iron_nutrition: 'women', anemia: 'women', period_problems: 'women', menopause: 'women', pregnancy_prenatal: 'pregnancy', breastfeeding: 'pregnancy', men_general_health: 'men', sports_performance: 'men', skin_health: 'skin', sun_protection: 'skin', hair_health_loss: 'skin', acne: 'skin', vitamin_d: 'bone', bone_health: 'bone', calcium: 'bone', diabetes: 'sugar', blood_sugar: 'sugar', joint_health: 'joint', spine_pain: 'joint', weight_management: 'weight', heart_health: 'heart', gut_health: 'digest', sleep: 'more' };
const P = {
  kidplus_immune: ['KidPlus Immune', ['immune_child'], ['child_illness', 'cold_flu', 'vaccine']], kidplus_iron: ['KidPlus Iron', ['growth_child', 'immune_child'], ['iron_nutrition', 'child_nutrition', 'child_growth']], kidplus_growth: ['KidPlus Growth', ['growth_child'], ['child_growth', 'child_nutrition', 'newborn_care']],
  herplus_daily: ['HerPlus Daily', ['women'], ['iron_nutrition', 'period_problems', 'anemia', 'menopause']], herplus_pregnancy: ['HerPlus Pregnancy', ['pregnancy'], ['pregnancy_prenatal', 'breastfeeding']], himplus_daily: ['HimPlus Daily', ['men'], ['men_general_health', 'sports_performance']],
  skinplus_glow: ['SkinPlus Glow', ['skin'], ['skin_health', 'hair_health_loss', 'acne', 'sun_protection']], bodyplus_immune: ['BodyPlus Immune', ['immune_adult'], ['immune_support', 'cold_flu', 'allergy']], bodyplus_bone: ['BodyPlus Bone', ['bone'], ['bone_health', 'vitamin_d', 'calcium']],
  bodyplus_sugar: ['BodyPlus Sugar', ['sugar'], ['blood_sugar', 'diabetes']], bodyplus_joint: ['BodyPlus Joint', ['joint'], ['joint_health', 'spine_pain']] };
const products = {}, prodCat = {}; for (const k in P) { products[k] = { label: P[k][0], topics: P[k][2] }; prodCat[k] = P[k][1]; }
const brandLabel = { 'brand:ours': 'Samplebrand', 'competitor:a': 'Competitor A', 'competitor:b': 'Competitor B', 'competitor:c': 'Competitor C' };
const specLabel = { women: 'Obstetrics and gynaecology', child: 'Paediatrics', pharm: 'Pharmacy', skin: 'Dermatology', nutrition: 'Nutrition', general: 'General practice' };
const SPEC = { women: [34, ['pregnancy_prenatal', 'breastfeeding', 'period_problems', 'menopause', 'iron_nutrition', 'anemia']], child: [32, ['child_illness', 'child_nutrition', 'child_growth', 'newborn_care', 'vaccine', 'cold_flu']], pharm: [24, ['immune_support', 'cold_flu', 'vitamin_d', 'skin_health', 'sun_protection', 'iron_nutrition', 'blood_sugar', 'gut_health']], skin: [16, ['skin_health', 'acne', 'hair_health_loss', 'sun_protection']], nutrition: [14, ['weight_management', 'blood_sugar', 'diabetes', 'gut_health', 'child_nutrition', 'calcium']], general: [20, ['cold_flu', 'heart_health', 'diabetes', 'joint_health', 'spine_pain', 'allergy', 'sleep', 'men_general_health', 'sports_performance', 'bone_health', 'vitamin_d']] };
const HOOK = { question: t => pick([`What should you know about ${t}?`, `Where do you start with ${t}?`]), warning: t => pick([`Do not repeat this mistake about ${t}`, `An important warning about ${t}`]), howto: t => pick([`A simple guide to ${t}`, `The right way to deal with ${t}`]), list: t => pick([`5 facts about ${t}`, `3 myths about ${t}`]), statement: t => pick([`Let us take ${t} seriously`, `What people rarely say about ${t}`]) };
const TOPIC_LIFT = { pregnancy_prenatal: 1.6, newborn_care: 1.7, cold_flu: 1.15, weight_management: .55, skin_health: .6, vaccine: .6 }, HOOK_LIFT = { question: 1.02, warning: 1.12, howto: 1.03, list: 1.06, statement: .97 };
const durKey = d => d < 15 ? 0 : d < 30 ? 15 : d < 60 ? 30 : d < 90 ? 60 : 90, DUR_LIFT = { 0: 1.14, 15: 1.04, 30: 1, 60: .97, 90: .93 };

/* ---------- pages and posts ---------- */
const inf = [], posts = {}; let id = 1, pid = 1001;
for (const [sp, [count]] of Object.entries(SPEC)) for (let j = 1; j <= count; j++) {
  const f = Math.round(Math.exp(clamp(10.3 + gauss() * 1.05, 8.1, 13.2)));
  inf.push({ id: id++, u: `sample_${sp}_${String(j).padStart(2, '0')}`, n: `Sample ${specLabel[sp].toLowerCase()} page ${j}`, ty: sp === 'pharm' ? 'Pharmacist' : 'Doctor', sp, f, fo: int(80, 900), m: int(120, 1900), tier: f < 1e4 ? 0 : f < 5e4 ? 1 : f < 1e5 ? 2 : 3,
    _er: clamp(Math.exp(gauss() * .55 + .95), .4, 12), _q: rnd(), _kw: rnd() < .12 ? .3 + rnd() * .2 : rnd() * .1, _rate: clamp(2.2 + gauss() * 1.1, .5, 6), _fav: [pick(SPEC[sp][1]), pick(SPEC[sp][1])] });
}
for (const x of inf) {
  x._p = [];
  for (let t = NOW - int(1, 60) * 3600; t > NOW - WINDOW * DAY; t -= Math.max(9e3, (7 * DAY / x._rate) * (.35 + rnd() * 1.3))) {
    const local = Math.floor(t / DAY) * DAY + (pick([6, 9, 12, 14, 15, 16, 17, 17, 18]) * 3600 + int(0, 3500)); if (local > NOW) continue;
    const season = t > NOW - 30 * DAY && rnd() < .22 && SPEC[x.sp][1].includes('cold_flu'), tp = [season ? 'cold_flu' : rnd() < .5 ? pick(x._fav) : pick(SPEC[x.sp][1])]; if (rnd() < .3) { const s = pick(SPEC[x.sp][1]); if (!tp.includes(s)) tp.push(s); }
    const k = rnd() < .73 ? 'reel' : rnd() < .6 ? 'carousel' : 'image', du = k === 'reel' ? int(8, 118) : null, hk = pick(Object.keys(HOOK)), age = Math.min(Math.floor((NOW - local) / 3600), int(4, 170));
    const spike = rnd() < .04 ? 2.5 + rnd() * 7 : 1, mult = Math.exp(gauss() * .42) * (TOPIC_LIFT[tp[0]] || 1) * HOOK_LIFT[hk] * (du ? DUR_LIFT[durKey(du)] : 1) * spike;
    const e = Math.max(4, Math.round(x.f * x._er / 100 * mult)), c = Math.max(0, Math.round(e * (.05 + x._q * .06))), aud = ['growth_child', 'immune_child'].includes(TC[tp[0]]) || x.sp === 'child' ? 'child' : TC[tp[0]] === 'pregnancy' ? 'pregnancy' : TC[tp[0]] === 'women' ? 'women' : TC[tp[0]] === 'men' ? 'men' : '';
    let cat = TC[tp[0]]; if (aud === 'child') cat = { immune_adult: 'immune_child', women: 'growth_child' }[cat] || cat;
    const br = rnd() < .025 ? [pick(Object.keys(brandLabel))] : [], ad = rnd() < .05 ? 2 : rnd() < .03 ? 1 : 0, av = k === 'reel' ? (rnd() < .1 ? `sound-${int(1, 8)}` : `own-${x.id}`) : null;
    posts[pid] = [x.id, `demo-${pid}`, local, k, rnd() < .02 ? null : e - c, c, k === 'reel' ? Math.round(e * (9 + rnd() * 9)) : null, du, HOOK[hk](inText(tp[0])), int(60, 1500), tp.map(z => topicLabel[z].toLowerCase().replace(/[ ’]/g, '')).concat('health'), tp, null, ad, age, av, br, cat, aud]; posts[pid]._h = hk; x._p.push(pid++);
  }
}
/* lift: a post against the median of the page's other posts of the same format */
for (const x of inf) { const g = {}; for (const p of x._p) { const q = posts[p], v = q[3] === 'reel' ? q[6] : q[4] == null ? null : q[4] + q[5]; if (v) (g[q[3]] ??= []).push([p, v]); } for (const s of Object.values(g)) if (s.length >= 6) for (const [p, v] of s) posts[p][12] = r2(v / med(s.filter(z => z[0] !== p).map(z => z[1]))); }

/* ---------- page metrics ---------- */
const tierEr = [[], [], [], []], talk = [], WORDS = ['link', 'guide', 'price'];
for (const x of inf) {
  const ps = x._p.map(p => posts[p]), e = ps.filter(p => p[4] != null).map(p => p[4] + p[5]), v = ps.filter(p => p[6]).map(p => p[6]); Object.assign(x, { p: ps.length, hid: ps.filter(p => p[4] == null).length, me: Math.round(med(e) || 0), mv: v.length ? Math.round(med(v)) : null });
  x.er = e.length >= 5 ? r2(x.me / x.f * 100) : null; x.vr = v.length >= 5 ? Math.round(x.mv / x.f * 1000) / 10 : null; x.ad = ps.filter(p => p[13] === 2).length; x.shop = ps.filter(p => p[13] === 1).length;
  x.br = {}; x.tp = {}; x.ct = {}; for (const p of ps) { p[16].forEach(b => inc(x.br, b)); p[11].forEach(t => inc(x.tp, t)); inc(x.ct, p[17]); } x.tp = top(x.tp, 8); x.ct = top(x.ct, 6);
  x.comp = ps.filter(p => p[16].some(b => b.startsWith('comp'))).length; x.own = ps.filter(p => p[16].includes('brand:ours')).length; x.cta = Math.round(x._kw * ps.length); x.men = Object.fromEntries(Array.from({ length: int(0, 4) }, () => [pick(inf).u, int(1, 4)]));
  const n = ps.length * int(6, 11), kw = Math.round(n * x._kw), q = Math.round(n * (.05 + x._q * .22)); x.tk = [n, q, Math.round(q * .2), kw, Math.round(n * .28), x.sp === 'child' ? Math.round(n * .09) : 0, x.sp === 'women' ? Math.round(n * .08) : 0];
  x._tq = n >= 30 ? (q + 2 * x.tk[2]) / n * (1 - kw / n) : null; if (x._tq != null) talk.push(x._tq); x.kw = kw > 5 ? Object.fromEntries(WORDS.map((w, i) => [w, Math.max(1, Math.round(kw / (i + 2)))])) : {};
  x.aud = Math.round(n * .7); x.rep = Math.round(n * .04); x.chk = NOW - int(2, rnd() < .92 ? 150 : 400) * 3600; x.pchk = NOW - int(2, 160) * 3600; if (x.er != null) tierEr[x.tier].push(x.er);
}
tierEr.forEach(a => a.sort((p, q) => p - q)); talk.sort((a, b) => a - b);
for (const x of inf) { x.erp = x.er == null ? null : Math.round(pct(tierEr[x.tier], x.er) * 100); x.tqp = x._tq == null ? null : Math.round(pct(talk, x._tq) * 100); x.ov = inf.filter(y => y.sp === x.sp && y !== x).sort(() => rnd() - .5).slice(0, 5).map(y => [y.id, int(5, 60)]).sort((a, b) => b[1] - a[1]); }

/* ---------- product fit: the five parts and weights of the real score ---------- */
const weights = { context: 35, response: 20, engagement: 20, talk: 15, clean: 10 }, fit = {}, byId = Object.fromEntries(inf.map(x => [x.id, x]));
for (const k in P) {
  const kid = k.startsWith('kidplus'), rows = [];
  for (const x of inf) { if (x.p < 5) continue; const rel = [], dir = []; for (const p of x._p) { const q = posts[p]; if (kid !== (q[18] === 'child')) continue; const d = q[11].some(t => P[k][2].includes(t)); if (d) dir.push(p); if (d || P[k][1].includes(q[17])) rel.push(p); } if (!dir.length && rel.length < 3) continue; rows.push({ x, rel, dir, share: (rel.length + dir.length) / 2 / (x.p + 6) }); }
  const best = [...rows].map(r => r.share).sort((a, b) => a - b)[Math.floor((rows.length - 1) * .95)] || 1;
  fit[k] = rows.map(({ x, rel, dir, share }) => { const re = rel.map(p => posts[p]).filter(p => p[4] != null).map(p => p[4] + p[5]), ratio = re.length && x.me ? (re.length * med(re) / x.me + 3) / (re.length + 3) : 1;
    const s = [Math.min(1, share / best), clamp(ratio - .5, 0, 1), x.erp == null ? .3 : x.erp / 100, x.tqp == null ? .4 : x.tqp / 100, Math.max(0, 1 - (.6 * Math.min(1, x.ad / x.p / .3) + .4 * Math.min(1, x.comp / 3)))], W = Object.values(weights);
    return { i: x.id, score: Math.round(s.reduce((a, v, i) => a + v * W[i], 0) * 10) / 10, s: s.map(v => Math.round(v * 100)), rel: rel.length, dir: dir.length, ratio: r2(ratio), conf: x.p >= 20 && dir.length >= 5 ? 3 : x.p >= 10 && dir.length >= 2 ? 2 : 1, ex: rel.slice(0, 3) }; }).sort((a, b) => b.score - a.score).slice(0, 80);
}

/* ---------- trends ---------- */
const lanes = {}; for (const [p, q] of Object.entries(posts).filter(([, q]) => q[12] >= 1.5 && NOW - q[2] < 21 * DAY).sort((a, b) => b[1][12] - a[1][12])) if ((lanes[q[17]] ??= []).length < 16) lanes[q[17]].push(+p);
const hot = [], used = new Set; for (let i = 0; i < 16; i++) for (const l of Object.values(lanes)) if (l[i] && !used.has(posts[l[i]][0])) { used.add(posts[l[i]][0]); hot.push(l[i]); }
const growth = only => { const a = Object.values(posts).filter(q => !only || byId[q[0]].sp === only), now = a.filter(q => NOW - q[2] < 30 * DAY), was = a.filter(q => NOW - q[2] >= 30 * DAY && NOW - q[2] < 60 * DAY);
  return Object.keys(topicLabel).map(t => { const h = q => q[11].includes(t), n = now.filter(h), w = was.filter(h), a1 = n.length / (now.length || 1), b1 = w.length / (was.length || 1), pool = (n.length + w.length) / (now.length + was.length || 1), se = Math.sqrt(pool * (1 - pool) * (1 / (now.length || 1) + 1 / (was.length || 1))); return { t, share: [r2(a1 * 100), r2(b1 * 100)], z: r2(se ? (a1 - b1) / se : 0), inf: new Set(n.map(q => q[0])).size, was: new Set(w.map(q => q[0])).size, up: 0, lift: r2(med(n.map(q => q[12]).filter(Boolean))) }; }).filter(t => t.inf + t.was >= 4).sort((a, b) => (b.share[0] - b.share[1]) - (a.share[0] - a.share[1])); };
const reels = Object.entries(posts).filter(([, q]) => q[3] === 'reel' && q[12]), pattern = f => { const g = {}; reels.forEach(([, q]) => (g[f(q)] ??= []).push(q[12])); return Object.entries(g).filter(([, v]) => v.length >= 20).map(([k, v]) => ({ k, n: v.length, lift: r2(med(v)) })); };
const sounds = Array.from({ length: 8 }, (_, i) => { const s = `sound-${i + 1}`, a = Object.entries(posts).filter(([, q]) => q[15] === s && NOW - q[2] < 60 * DAY); return { id: s, song: `Sample sound ${i + 1}`, artist: 'Invented artist', inf: new Set(a.map(([, q]) => q[0])).size, w: 0, n: a.length, n14: a.filter(([, q]) => NOW - q[2] < 14 * DAY).length, lift: r2(med(a.map(([, q]) => q[12]).filter(Boolean))), last: NOW, ex: a.slice(0, 3).map(([p]) => +p) }; }).filter(s => s.inf > 1).sort((a, b) => b.inf - a.inf);
const cover = Object.keys(SPEC).map(k => { const n = inf.filter(x => x.sp === k).length, stable = inf.filter(x => x.sp === k && x.p >= 12).length; return { k, pages: n, stable, weight: 0 }; }); const cw = cover.reduce((s, c) => s + Math.min(15, c.stable), 0); cover.forEach(c => c.weight = Math.round(Math.min(15, c.stable) / cw * 100));

/* ---------- collaborations ---------- */
const cand = inf.filter(x => x.p > 12), camp = { list: [], waves: [], quiet: [[NOW - 80 * DAY, NOW - 70 * DAY, 10]], posts: {}, extra: [], prodLabel: {}, matchDays: 3 };
const starts = [75, 48, 20];
starts.forEach((s, w) => { for (let j = 0; j < 4; j++) { const x = cand[(w * 17 + j * 11) % cand.length], k = Object.keys(P)[(w * 3 + j) % 11], d = NOW - (s - j) * DAY, near = x._p.find(p => Math.abs(posts[p][2] - d) < 3 * DAY); camp.prodLabel[k] = P[k][0]; let post = null; if (near) { post = near; const q = posts[near]; camp.posts[near] = { id: near, i: x.id, u: x.u, s: q[1], ts: q[2], k: q[3], l: q[4], c: q[5], v: q[6], h: q[8], x: q[12] }; }
  camp.list.push({ id: camp.list.length + 1, i: x.id, u: x.u, n: x.n, f: x.f, st: 'DONE', ty: j === 3 ? 'FREE' : 'PAID', fee: j === 3 ? 0 : int(3, 20) * 50, cur: 'USD', prod: [k], d: [d, d], k: [pick(['STORY', 'REEL', 'POST'])], with: [], w: w + 1, own: 0, post, linked: false }); }
  const m = (rate, lo, hi) => ({ sum: rate * 7, days: 7, rate, lo, hi, side: rate > hi ? 1 : rate < lo ? -1 : 0 }); camp.waves.push({ id: w + 1, a: NOW - s * DAY, b: NOW - (s - 3) * DAY, n: 4, target: 7, m: { instagram_profile_visits: m([92, 71, 118][w], 38, 55), instagram_net_followers: m([14, 6, 21][w], 2, 9), instagram_bio_link_taps: m([5, 3, 8][w], 1, 4), instagram_interactions: m([210, 160, 260][w], 90, 170), instagram_views: m([5200, 4100, 7900][w], 2300, 4800) } }); });
camp.extra = Object.entries(posts).filter(([p, q]) => q[16].includes('brand:ours') && !camp.posts[p]).slice(0, 4).map(([p, q]) => { camp.posts[p] = { id: +p, i: q[0], u: byId[q[0]].u, s: q[1], ts: q[2], k: q[3], l: q[4], c: q[5], v: q[6], h: q[8], x: q[12] }; return +p; });

const iso = t => new Date(t * 1000).toISOString(), date = t => iso(t).slice(0, 10), runs = Array.from({ length: 16 }, (_, i) => { const n = int(14, 26); return { d: date(NOW - (15 - i) * DAY), n, ok: n - (rnd() < .4 ? int(1, 2) : 0) }; });
const outInf = inf.map(x => Object.fromEntries(Object.entries(x).filter(([k]) => k[0] !== '_')));
const core = { generated: NOW, weights, products, prodCat, rules: 'demo', topicLabel, brandLabel, tiers: tierEr.map(a => ({ n: a.length, med: r2(med(a)) })), inf: outInf, fit, specLabel, fieldLabel, catLabel, trendMin: 8, trendCap: 15,
  trend: { posts: hot, lanes, by: Object.fromEntries(Object.keys(SPEC).map(k => [k, growth(k)])), cover, mix: null, audio: sounds, topics: growth(), patterns: { hook: pattern(q => q._h), dur: pattern(q => durKey(q[7])), dow: pattern(q => new Date((q[2] + 12600) * 1000).getUTCDay()), hour: [] }, stable: 100 }, runs, camp, dbMb: 64 };

/* ---------- audience voice ---------- */
const Q = { price: ['How much is it?', 'What does this cost?'], where: ['Where can I get it?', 'Do pharmacies have it?'], choice: ['Which one should I get for {t}?', 'Which of these two is better for {t}?'], effect: ['Does it really work for {t}?', 'How long does it take to work for {t}?'], allowed: ['Can I take it too?', 'Is it safe for someone who takes medicine?'], solve: ['What should I do about {t}?', 'Where do I start with {t}?'], age: ['Is it right for a two-year-old?', 'From what age can I give it?'], side_effect: ['Does it have side effects?', 'Is long-term use harmful?'], pregnancy: ['Can I take it during pregnancy?'], interaction: ['Does it interact with other tablets?'] };
const EXTRA = { side: ['I had a mild stomach ache after taking it'], buy: ['Please tell us the price and where to buy it'], distrust: ['I am not sure these ads are true'], brand: ['How is this different from Competitor A?'] };
const lane = key => { const pr = P[key], cats = pr ? pr[1] : [key], ids = Object.values(posts).filter(q => pr ? q[11].some(t => pr[2].includes(t)) : q[17] === key), tps = pr ? pr[2] : Object.keys(topicLabel).filter(t => ids.some(q => q[11][0] === t)); if (ids.length < 5 || !tps.length) return null;
  const n = ids.length * int(4, 7), q = Math.round(n * (.18 + rnd() * .14)), kid = cats.some(c => c.endsWith('_child')), subs = Object.keys(Q).filter(s => (s !== 'age' || kid) && (s !== 'pregnancy' || key === 'women')), sub = {}; subs.forEach(s => sub[s] = Math.max(2, Math.round(q * (.03 + rnd() * .2))));
  const ex = (s, t) => (Q[s] || EXTRA[s]).map(z => { const p = pick(ids); return [z.replace('{t}', inText(t || pick(tps))), p[0], p[1], int(0, 9)]; }), pages = {}; ids.forEach(p => inc(pages, p[0], int(1, 4)));
  const idea = []; for (const t of tps.slice(0, 4)) for (const s of ['choice', 'effect', 'solve', 'side_effect', 'allowed', ...(kid ? ['age'] : [])]) if (rnd() < .75) { const c = int(6, 44); idea.push({ t, s, n: c, w: [Math.round(c * (.2 + rnd() * .3)), Math.round(c * (.15 + rnd() * .2))], pg: Math.min(c, int(3, 16)), m: {}, a: s === 'age' ? { '1 to 2 years': int(3, 9), '4 to 6 years': int(2, 6) } : {}, ex: ex(s, t) }); }
  return { n, spam: Math.round(n * .05), q, buy: Math.round(q * .22), side: Math.round(q * .08), sub: top(sub, 20), wk: Array.from({ length: 12 }, () => { const a = Math.round(n / 12 * (.7 + rnd() * .6)); return [a, Math.round(a * q / n * (.8 + rnd() * .4))]; }), br: { 'Competitor A': int(2, 14), 'Competitor B': int(1, 8) }, vs: {}, pg: Object.entries(pages).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([i, c]) => [+i, c]), tp: top(Object.fromEntries(tps.map(t => [t, int(5, Math.max(6, Math.round(q / 2)))])), 7), idea: idea.sort((a, b) => b.pg - a.pg), ex: Object.fromEntries([...subs, ...Object.keys(EXTRA)].map(s => [s, ex(s)])) }; };
const vLanes = Object.fromEntries([...Object.keys(fieldLabel), ...Object.keys(P)].map(k => [k, lane(k)]).filter(([, v]) => v)), sum = f => Object.entries(vLanes).filter(([k]) => fieldLabel[k]).reduce((s, [, z]) => s + z[f], 0);
const voice = { generated: NOW, rules: ['demo'], days: 90, all: { stored: Math.round(sum('n') * 1.6), emoji: Math.round(sum('n') * .5), spam: sum('spam'), text: sum('n'), byText: 0 }, by: {}, lanes: vLanes,
  pages: Object.fromEntries(inf.filter(x => x.p > 4).map(x => { const q = x.tk[1], s = {}; ['choice', 'effect', 'price', 'solve', 'where', 'allowed'].forEach(k => s[k] = Math.max(1, Math.round(q * (.05 + rnd() * .18)))); return [x.id, { n: Math.round(x.tk[0] * .6), spam: int(0, 5), q, buy: x.tk[2], side: int(0, 5), sub: top(s, 6), cat: top(x.ct, 4), ex: ['choice', 'effect', 'solve'].map(k => [Q[k][0].replace('{t}', inText(Object.keys(x.tp)[0])), x.id, posts[x._p[0]][1], 0]) }]; })) };

/* ---------- reach elements ---------- */
const cmpRow = (k, a, ref = false) => { const v = a.map(([, q]) => q[12]), m = med(v), l = v.map(Math.log), mu = l.reduce((s, z) => s + z, 0) / l.length, sd = Math.sqrt(l.reduce((s, z) => s + (z - mu) ** 2, 0) / l.length), h = 1.25 * 1.96 * sd / Math.sqrt(l.length), lo = m * Math.exp(-h), hi = m * Math.exp(h), dir = lo > 1 ? 1 : hi < 1 ? -1 : 0; return { k, n: a.length, pg: new Set(a.map(([, q]) => q[0])).size, m: r2(m), lo: r2(lo), hi: r2(hi), dir: ref ? 0 : dir, adj: dir ? [r2(m), r2(lo), r2(hi)] : null, ref, ok: !ref && dir !== 0 }; };
const split = f => { const g = {}; reels.forEach(z => (g[f(z[1])] ??= []).push(z)); return g; }, tg = {}; reels.forEach(z => z[1][11].forEach(t => (tg[t] ??= []).push(z)));
const usual = Object.fromEntries(inf.map(x => [x.id, x.mv])), hits = reels.filter(([, q]) => q[12] >= 3 && usual[q[0]] >= 1000).map(([p, q]) => ({ id: +p, usual: usual[q[0]], lx: r2(q[12] * (.7 + rnd() * .4)), col: rnd() < .08, aud: q[15]?.startsWith('own') ? 'own' : 'shared', snd: q[15]?.startsWith('own') ? ['own', '', byId[q[0]].u, true] : [q[15], 'Sample sound', 'Invented artist', false] }));
const elements = { generated: NOW, version: 'demo', days: 90, min: { reels: 8, n: 30, pages: 10, hit: 3, base: 1000 }, sample: { reels: reels.length, pages: new Set(reels.map(([, q]) => q[0])).size, posts: Object.keys(posts).length, pinned: 0, pinUnknown: 0, coUnknown: 0 }, hidden: 0, r2: 9, r2base: 4, hits,
  cmp: { topic: Object.entries(tg).filter(([, a]) => a.length >= 30).map(([k, a]) => cmpRow(k, a)).sort((a, b) => b.m - a.m), duration: Object.entries(split(q => durKey(q[7]))).map(([k, a]) => cmpRow(k, a, k === '30')), audio: Object.entries(split(q => q[15].startsWith('own') ? 'own' : 'shared')).map(([k, a]) => cmpRow(k, a, k === 'own')), collab: [] },
  audio: sounds.filter(s => s.inf >= 3).map(s => ({ id: s.id, song: s.song, by: s.artist, orig: false, own: null, pages: s.inf, reels: s.n, first: NOW - 58 * DAY, last: NOW - 2 * DAY, n30: Math.round(s.n * .55), p30: Math.round(s.n * .45), pg30: s.inf, ex: s.ex.map(p => [posts[p][0], posts[p][1]]) })),
  phrases: [{ t: 'Do not repeat this mistake about', pages: 5, posts: 6, first: NOW - 18 * DAY, last: NOW - 3 * DAY, ex: hot.slice(0, 3).map(p => [posts[p][0], posts[p][1]]) }] };

/* ---------- monitoring ---------- */
const total = Object.keys(posts).length, spec = Object.entries(SPEC).map(([k]) => { const a = Object.values(posts).filter(q => byId[q[0]].sp === k); return { key: { general: 'gp' }[k] || k, label: specLabel[k], pages: SPEC[k][0], posts: a.length, posts30: a.filter(q => NOW - q[2] < 30 * DAY).length }; });
const H = (key, label, status, value, threshold, o = {}) => ({ key, label, status, value, threshold, last_success: iso(NOW - 600), ...o });
const ops = { ok: true, cache_ttl: 60, generated_at: iso(NOW), overall: 'amber', coverage: { total: inf.length, enabled: inf.length - 2, disabled: 2, specialties: spec, doctors: inf.filter(x => x.ty === 'Doctor').length, pharmacists: inf.filter(x => x.ty !== 'Doctor').length, classified_on_the_fly: 0 },
  content: { posts: total, analysed: total - 46, pending: 14, eligible: total - 32, no_caption: 32, daily: Array.from({ length: 30 }, (_, i) => { const d = date(NOW - (29 - i) * DAY), pub = Object.values(posts).filter(q => date(q[2]) === d).length; return { d, fetched: Math.round(pub * (.7 + rnd() * .6)), published: pub, analysed: Math.round(pub * (.8 + rnd() * .5)) }; }) },
  brands: { days: 90, analysed: total - 46, total: 58, ours: 17, competitor: 43, slices: [{ key: 'ours', label: 'Us (Samplebrand)', posts: 15 }, { key: 'both', label: 'Us and a competitor in one post', posts: 2 }, { key: 'a', label: 'Competitor A', posts: 19 }, { key: 'b', label: 'Competitor B', posts: 13 }, { key: 'c', label: 'Competitor C', posts: 9 }] },
  last24: { posts_new: 41, posts_refreshed: 96, pages_with_new_posts: 27, comments_new: 388, analysis: { runs: 24, analysed: 44, errors: 0, not_completed: 0 }, post_sync: { IMPORTED: 19, FAILED: 1 }, ingest: { IMPORTED: { runs: 19, items: 137 } }, profiles_synced: 20, apify: { post: { runs: 20, usd: .3, open: 0 }, profile: { runs: 3, usd: .2, open: 0 } }, apify_usd: .5, error_total: 1, errors: [{ source: 'post_sync', message: 'Demo: run timed out, will be retried', count: 1 }] },
  health: [H('db', 'Database', 'green', 38), H('post_sync', 'Post sync', 'green', 3, [15, 60]), H('ingest', 'Data import', 'green', 12, [180, 720]), H('analysis', 'Content analysis', 'green', 22, [90, 240]), H('analysis_backlog', 'Analysis queue', 'green', 14, [200, 1000]), H('profile_sync', 'Profile sync', 'green', 11, [45, 120]), H('radar', 'Nightly Radar run', 'green', 1, [26, 50]), H('budget', 'Weekly budget', 'amber', 78, [75, 95], { used_usd: 7.8, cap_usd: 10 }), H('sync_errors', 'Pages with errors', 'green', 1, [3, 10], { pct: .7 }), H('queue', 'Sync queue', 'green', 2, [20, 80]), H('freshness', 'Pages without fresh data', 'green', 4, [5, 15], { pct: 2.9 })] };
const history = Object.fromEntries(inf.map(x => { let f = x.f; const g = (rnd() - .35) * .012, a = []; for (let i = 0; i < 12; i++) { a.unshift([date(NOW - i * 7 * DAY), Math.round(f), x.m]); f /= 1 + g + gauss() * .002; } return [x.id, a]; }));

mkdirSync(OUT, { recursive: true });
for (const [n, d] of Object.entries({ core, posts, voice, elements, ops, history })) writeFileSync(join(OUT, `${n}.json`), JSON.stringify(d));
console.log(`pages ${inf.length}, posts ${total}, hits ${hits.length}, hot ${hot.length}`);
