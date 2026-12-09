// La vida en Migas fuera del obrador: huerta, monte, río, zurrón, regalos, calendario, feria y almanaque.
import { scene, burst, cam, mesh, mat, G, toScreen } from './gfx.js';
import { W, collide } from './world.js';
import { makeChar, updateChar } from './chars.js';
import { makePlant, makeForage } from './items.js';
import { ui, coin, ICON, XI, $ } from './ui.js';
import { sfx, note, blip } from './audio.js';
import { ITEMS, ITEM_ORDER, CROPS, CROP_ORDER, FORAGE, FISH, TASTE, GIFT_SAY, BDAY, WEEK_EV, TRASTO_LOOK, ALM, ALM_ORDER, ALM_ORO, CARTA_ALM, OFICIOS, OFI_AT, RIBBON, NEIGH, NEIGH_ORDER, BREADS, SEASONS, DIAS, ING } from './data.js';

let c = null, trasto = null;
const SE_N = ['봄', '여름', '가을', '겨울'], SE_C = ['#f29ab0', '#f2b84b', '#d9714e', '#8fc3ea'];
export const ii = (id) => `<img src="${XI.item[id]}" alt="">`;
const seIdx = (day = c.S.day) => Math.floor(((day - 1) % 28) / 7);
const yday = (day = c.S.day) => ((day - 1) % 28) + 1;
export const bagN = (id) => c.S.bag[id] || 0;
const bagIds = () => ITEM_ORDER.filter(id => bagN(id) > 0);
export function give(id, n = 1) { const first = !Object.keys(c.S.seen).length; c.S.bag[id] = bagN(id) + n; c.S.seen[id] = true; if (first && c.R) setTimeout(() => ui.toast(`${ii(id)} 주머니에 담았어 (공책, L): 이웃에게 선물하거나, 주막에 팔거나, 장날에 내놓거나, 반죽에 넣을 수 있어`, 'good'), 1700); }
function take(id, n = 1) { c.S.bag[id] = bagN(id) - n; if (c.S.bag[id] <= 0) delete c.S.bag[id]; }
export const ofLvl = (k) => { const x = c.S.xp[k] || 0; let l = 0; OFI_AT.forEach((a, i) => { if (x >= a) l = i; }); return l + 1; };
function xp(k, n) { const l0 = ofLvl(k); c.S.xp[k] = (c.S.xp[k] || 0) + n; if (ofLvl(k) > l0) setTimeout(() => { sfx('fanfare'); ui.toast(`★ ${OFICIOS[k].n}, nivel ${ofLvl(k)}: ${OFICIOS[k].perks[ofLvl(k) - 1]}`, 'gold'); }, 1300); }
export const sellPrice = (id, k = 1) => Math.max(1, Math.round(ITEMS[id].sell * k * (ofLvl('monte') >= 5 ? 1.2 : 1)));
const inSeasonItem = (id, se = seIdx()) => id === 'miel' || !!(CROPS[id]?.se.includes(se) || FORAGE[id]?.se.includes(se) || FISH[id]?.se.includes(se));
const plotOpen = (i) => i < 8 || !!c.S.rw.bancales;
const plotSeason = (crop, i, se = seIdx()) => CROPS[crop].se.includes(se) || (!!c.S.rw.invernadero && i < 4);
const needOf = (p) => p.again ? CROPS[p.c].re : CROPS[p.c].days;
const seedPrice = (id) => Math.max(1, Math.round(CROPS[id].seed * (ofLvl('huerta') >= 4 ? 0.75 : 1)));
const pagesDone = () => ALM_ORDER.filter(k => c.S.rw[ALM[k].rw]).length;
export const almDone = () => pagesDone() === ALM_ORDER.length;
/** Lo que vale de más un pan con toque, y su apellido. */
export const toqueK = (tq) => tq && ITEMS[tq]?.toque ? ITEMS[tq].toque.k * (c.S.rw.toques ? 1.15 : 1) : 1;
export const toqueName = (tq) => tq && ITEMS[tq]?.toque ? ' ' + ITEMS[tq].toque.n : '';
export const toqueFits = (tq, bread) => { const s = ITEMS[tq]?.toque?.sweet; return s == null || s === BREADS[bread].sweet; };
export const toqueList = () => ITEM_ORDER.filter(id => ITEMS[id].toque && bagN(id) > 0);
export const useToque = (tq) => take(tq, 1);

export function vidaDefaults(S) {
  S.bag ||= {}; S.seen ||= {}; S.plots ||= []; while (S.plots.length < 12) S.plots.push(null); S.xp ||= {}; S.alm ||= {}; S.rw ||= {}; S.taste ||= {}; S.gifted ||= {}; S.ribbon ||= {}; S.fishRec ||= {}; S.hive ??= 0;
  if (S.fish) { S.bag.trucha = (S.bag.trucha || 0) + S.fish; S.seen.trucha = true; S.fish = 0; }
}
export function initVida(ctx) { c = ctx; }

// ---------- huerta ----------
function drawPlot(i) {
  const p = W.plots[i], s = c.S.plots[i]; p.holder.clear(); p.bed.color.set(s?.w ? '#6a4630' : '#9a6f4a'); p.drops.visible = !!s?.w && !s?.r; p.fert.visible = !!s?.f; p.star.visible = !!s?.r;
  if (s) { const need = needOf(s), f = s.r ? 1 : s.again ? 0.62 + 0.38 * s.d / need : s.d / need; p.holder.add(makePlant(s.c, f, !!s.r)); p.starY = s.c === 'girasol' ? 1.75 : s.c === 'uva' || s.c === 'tomate' ? 1.5 : 1.15; p.star.position.y = p.starY; }
}
export function applyVida() {
  const S = c.S; W.plotRow3.visible = !!S.rw.bancales; W.plotLock.visible = !S.rw.bancales; W.greenhouse.visible = !!S.rw.invernadero; W.sprinkler.visible = !!S.rw.aspersor; W.hive.visible = !!S.rw.colmena;
  W.hiveJars.forEach((j, k) => j.visible = k < (S.hive || 0)); W.scarfMat.color.set(almDone() ? '#f2c14e' : '#e2664f'); for (let i = 0; i < 12; i++) drawPlot(i);
}
function water(i) {
  const S = c.S, row = W.plots[i].row, ids = [i]; if (ofLvl('huerta') >= 2) for (const d of [-1, 1]) { const j = i + d; if (j >= 0 && j < 12 && W.plots[j].row === row) ids.push(j); }
  let n = 0; for (const j of ids) { const s = S.plots[j]; if (!s || s.w || s.r) continue; s.w = true; n++; drawPlot(j); const p = W.plots[j]; burst('rain', p.x, 1.1, p.z, 10); setTimeout(() => burst('steam', p.x, 0.3, p.z, 4), 260); }
  c.pan.act('give'); sfx('whoosh'); setTimeout(() => sfx('pop'), 200); if (n > 1) ui.float(`regados ${n}`, W.plots[i].x, 1.5, W.plots[i].z, 'star'); c.cnt('water', n); c.save();
}
function harvest(i) {
  const S = c.S, s = S.plots[i], C = CROPS[s.c], p = W.plots[i], bonus = (s.f ? 1 : 0) + (ofLvl('huerta') >= 3 && Math.random() < 0.34 ? 1 : 0), n = C.y + bonus;
  give(s.c, n); if (C.ing) S.ing[C.ing[0]] = (S.ing[C.ing[0]] || 0) + C.ing[1]; xp('huerta', 3 + (C.days > 3 ? 2 : 0)); c.cnt('harvest');
  if (s.f) s.f--; if (C.re) { s.r = false; s.d = 0; s.again = true; s.w = c.R.weather === 'lluvia' || !!S.rw.aspersor; } else S.plots[i] = null; drawPlot(i);
  c.pan.act('joy'); c.pan.pop(3); sfx('perfect'); note(4 + n); burst('spark', p.x, 0.8, p.z, 14); burst('leaf', p.x, 0.9, p.z, 6, { color: 0x7ccf7f });
  ui.float(`+${n} ${ITEMS[s.c].n.toLowerCase()}${bonus ? ' <small>보너스!</small>' : ''}`, p.x, 1.6, p.z, 'star'); if (C.ing) setTimeout(() => ui.float(`+${C.ing[1]} ${ING[C.ing[0]].n.toLowerCase()}`, p.x, 1.3, p.z, 'star'), 350);
  const a = toScreen(p.x, 1, p.z), b = $('#btn-lib').getBoundingClientRect(); ui.fly(XI.item[s.c], a, { x: b.left + 20, y: b.top + 20 }, 620);
  c.checkLogros(); c.save();
}
function fertilize(i) { const S = c.S, s = S.plots[i]; S.compost--; s.f = ofLvl('huerta') >= 5 ? 2 : 1; drawPlot(i); c.pan.act('give'); sfx('place'); sfx('good'); burst('dust', W.plots[i].x, 0.4, W.plots[i].z, 8, { color: 0x5a3a26 }); ui.float('퇴비 완료: 하나 더 열려', W.plots[i].x, 1.5, W.plots[i].z, 'star'); c.save(); }
function cropCard(id, i, plant) {
  const C = CROPS[id], S = c.S, ok = i == null || plotSeason(id, i), p = seedPrice(id);
  return `<div class="mue ${ok ? '' : 'off'}"><img src="${XI.item[id]}" alt=""><div class="nm">${ITEMS[id].n}</div><div class="ds">${C.se.map(s => `<i class="sed" style="background:${SE_C[s]}" title="${SE_N[s]}"></i>`).join('')} ${C.days}밤 · 수확 ${C.y}${C.ing ? ` 외 ${ING[C.ing[0]].n} ${C.ing[1]}개` : ''}${C.re ? ` · ${C.re}밤마다 다시 열려` : ''}</div>${plant ? `<button class="btn sm ${S.money >= p ? 'main' : ''}" data-seed="${id}" ${S.money < p ? 'disabled' : ''}>심기 · ${p} ${coin}</button>` : `<span class="ds" style="min-height:0">씨앗: ${p} ${coin} · 팔면 ${sellPrice(id)}</span>`}</div>`;
}
function openSeeds(i) {
  const S = c.S, list = CROP_ORDER.filter(id => i == null || plotSeason(id, i)); sfx('page');
  const sh = ui.modal(`<button class="x">✕</button><h2>${i == null ? '할머니의 씨앗 상자' : '여기에 뭘 심을까?'}</h2><div class="sub">${i == null ? '때가 있는 법. 매일 물을 주면 (비가 와도 좋아) 밤 사이에 자라. 계절이 아닌 건 계절이 바뀌면 시들어.' : `지금은 ${SE_N[seIdx()]}${S.rw.invernadero && i < 4 ? ', 온실 안에선 뭐든 자라' : ''}. 매일 물을 줘야 그날 밤 자라. 코인 ${S.money} ${coin} 보유 중.`}</div>
    <div class="grid scroll" style="grid-template-columns:repeat(${Math.min(4, list.length)},1fr)">${list.map(id => cropCard(id, i, i != null)).join('')}</div>`, 'paper');
  sh.querySelector('.x').onclick = () => ui.closeModal();
  sh.querySelectorAll('[data-seed]').forEach(b => b.onclick = () => { const id = b.dataset.seed, p = seedPrice(id); if (S.money < p) return sfx('no'); S.money -= p; c.R.today.spent += p; ui.setMoney(S.money, true); S.plots[i] = { c: id, d: 0, w: c.R.weather === 'lluvia' || !!S.rw.aspersor, f: 0 }; drawPlot(i); ui.closeModal(); c.pan.act('give'); sfx('place'); sfx('pop'); burst('dust', W.plots[i].x, 0.4, W.plots[i].z, 8, { color: 0x9a6f4a }); ui.float(`${ITEMS[id].n}: sembrado`, W.plots[i].x, 1.4, W.plots[i].z, 'star'); c.save(); });
}

// ---------- recolección ----------
function spawnForage(r) {
  const R = c.R, S = c.S, se = seIdx(); for (const f of R.forage || []) scene.remove(f.m); R.forage = []; if (S.day < 2) return;
  const n = 2 + (ofLvl('monte') >= 2 ? 1 : 0) + (ofLvl('monte') >= 4 ? 1 : 0);
  for (const place of ['pueblo', 'rio', 'molino']) {
    const ids = Object.keys(FORAGE).filter(id => FORAGE[id].se.includes(se) && FORAGE[id].at.includes(place)); if (!ids.length) continue;
    let spots = [...W.forageSpots[place]].sort(() => r() - 0.5); if (place === 'pueblo') spots = spots.filter(([x, z]) => { const q = collide(x, z, 0.45); return Math.hypot(q[0] - x, q[1] - z) < 0.02; });
    spots.slice(0, n).forEach(([x, z], k) => { const id = ids[Math.floor(r() * ids.length)], m = makeForage(id); m.position.set(x, 0, z); m.rotation.y = r() * 6; scene.add(m); R.forage.push({ id, x, z, zone: place === 'pueblo' ? null : place, m }); });
  }
}
function pickForage(f) {
  const R = c.R, n = ofLvl('monte') >= 3 && Math.random() < 0.34 ? 2 : 1; R.forage.splice(R.forage.indexOf(f), 1); scene.remove(f.m); give(f.id, n); xp('monte', 4); c.cnt('forage');
  c.pan.act('give'); c.pan.pop(3); sfx('perfect'); burst('spark', f.x, 0.5, f.z, 12); burst('leaf', f.x, 0.5, f.z, 5, { color: 0x7ccf7f }); ui.float(`+${n} ${ITEMS[f.id].n.toLowerCase()}`, f.x, 1.4, f.z, 'star');
  const a = toScreen(f.x, 0.6, f.z), b = $('#btn-lib').getBoundingClientRect(); ui.fly(XI.item[f.id], a, { x: b.left + 20, y: b.top + 20 }, 620); c.checkLogros(); c.save();
}

// ---------- pesca ----------
function pickFish() {
  const R = c.R, S = c.S, se = seIdx(), late = R.time > 15 * 60 || R.weather === 'lluvia';
  const ok = Object.keys(FISH).filter(id => FISH[id].se.includes(se) && (!FISH[id].late || late)), w = ok.map(id => FISH[id].w * (id === 'dorada' ? 1 + (ofLvl('rio') >= 4 ? 0.8 : 0) + (S.rw.cana ? 1.2 : 0) : id !== 'trucha' && ofLvl('rio') >= 4 ? 1.3 : 1));
  let x = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < ok.length; i++) { x -= w[i]; if (x <= 0) return ok[i]; } return 'trucha';
}
export function startFish() {
  const R = c.R, S = c.S, Z = W.zones.rio, quick = (ofLvl('rio') >= 3 ? 0.7 : 1) * (S.rw.cana ? 0.7 : 1);
  R.fishing = { st: 'wait', t: 0, bite: (1.6 + Math.random() * 4.4) * quick }; c.pan.goto = { x: Z.st.muelle[0], z: Z.st.muelle[1] + 0.25, yaw: Math.PI }; c.pan.act('give'); sfx('whoosh'); W.bobber.visible = true; W.bobber.position.y = 0.06;
  const rod = mesh(G.cyl(0.012, 0.02, 1.7, 5), mat(S.rw.cana ? '#e9b949' : '#c98a5a'), { p: [0, -0.3, 0.75], r: [1.25, 0, 0] }); rod.userData.rod = true; c.pan.arms[1].add(rod); setTimeout(() => burst('steam', Z.bob[0], 0.2, Z.bob[1], 4), 350);
}
export function endFish() { const R = c.R; if (R.fishing?.g) ui.unanchor(R.fishing.g); R.fishing = null; W.bobber.visible = false; c.pan.action = null; c.pan.arms[1].remove(...c.pan.arms[1].children.filter(o => o.userData.rod)); }
export function updateFish(dt) {
  const R = c.R, S = c.S, F = R.fishing, Z = W.zones.rio, pan = c.pan; F.t += dt; pan.arms[1].rotation.x = -0.9; const E = c.takeE();
  if (F.st === 'wait') {
    W.bobber.position.y = 0.06 + Math.sin(F.t * 3) * 0.02;
    if (E && F.t > 0.5) { ui.toast('낚싯줄을 걷었어. 아직 아무것도 없어.'); return endFish(); }
    if (F.t > F.bite) { F.st = 'bite'; F.t = 0; sfx('pop'); c.emote([pan.x, 2.2, pan.z], '!', 800); burst('steam', Z.bob[0], 0.15, Z.bob[1], 6); }
  } else if (F.st === 'bite') {
    W.bobber.position.y = -0.06 + Math.sin(F.t * 30) * 0.03;
    if (E) {
      const x = Math.random(); if (x < 0.1) { sfx('perfect'); pan.act('joy'); if (x < 0.06) { const g = c.pick(['semillas', 'aceitunas']); S.ing[g] = (S.ing[g] || 0) + 1; ui.toast(`<img src="${XI.ing[g]}" alt="">강 위로 떠내려오던 유리병. 안에 ${ING[g].n}이(가) 들어 있었어.`); } else { const n = 10 + Math.floor(Math.random() * 12); S.money += n; ui.setMoney(S.money, true); sfx('coin'); ui.toast(`<span class="coin sm"></span> 낡은 장화… 안에 ${n}코인이 들어 있었어.`, 'gold'); } c.save(); return endFish(); }
      const sp = pickFish(), D = FISH[sp]; F.st = 'reel'; F.t = 0; F.sp = sp; F.fish = 0.5; F.tgt = 0.5; F.tgtT = 0; F.bar = 0.4; F.barV = 0; F.prog = 0.32; F.hw = (0.15 + (ofLvl('rio') >= 2 ? 0.03 : 0) + (S.rw.cana ? 0.035 : 0)) / Math.pow(D.dif, 0.35);
      sfx('good'); c.hit(0.05); cam.shake = 0.3; F.g = ui.anchor('gauge reel', `<div class="reel"><div class="rtrack"><div class="rzone"></div><div class="rfish">${S.seen[sp] ? ii(sp) : '<b>?</b>'}</div></div><div class="rprog"><i></i></div></div><div class="tk"><kbd>E</kbd> 길게 눌러 올리기</div>`, [pan.x + 1.5, 2.6, pan.z]);
    } else if (F.t > 0.9) { sfx('meh'); ui.toast('놓쳤어. 찌가 가라앉자마자 눌러야 해.'); return endFish(); }
  } else {
    const D = FISH[F.sp]; F.tgtT -= dt; if (F.tgtT < 0) { F.tgtT = (0.35 + Math.random() * 0.8) / Math.sqrt(D.dif); F.tgt = 0.08 + Math.random() * 0.84; }
    F.fish += Math.sign(F.tgt - F.fish) * Math.min(Math.abs(F.tgt - F.fish), dt * 0.62 * D.dif);
    F.barV += (c.eDown() ? 2.6 : -2.2) * dt; F.barV *= Math.exp(-dt * 2.2); F.bar += F.barV * dt; if (F.bar < F.hw) { F.bar = F.hw; F.barV = Math.max(0, F.barV) * 0.3; } if (F.bar > 1 - F.hw) { F.bar = 1 - F.hw; F.barV = Math.min(0, F.barV); }
    const on = Math.abs(F.fish - F.bar) < F.hw; F.prog += dt * (on ? 0.36 : -0.22 * Math.sqrt(D.dif)); W.bobber.position.y = -0.03 + Math.sin(F.t * 18) * 0.04; if (Math.random() < dt * 5) burst('steam', Z.bob[0], 0.15, Z.bob[1], 1);
    const g = F.g; g.querySelector('.rzone').style.cssText = `bottom:${((F.bar - F.hw) * 100).toFixed(1)}%;height:${(F.hw * 200).toFixed(1)}%`; g.querySelector('.rfish').style.bottom = (F.fish * 100).toFixed(1) + '%'; g.querySelector('.rprog i').style.height = (Math.max(0, Math.min(1, F.prog)) * 100).toFixed(1) + '%'; g.classList.toggle('on', on);
    if (on && Math.floor(F.t * 6) !== Math.floor((F.t - dt) * 6)) sfx('tick');
    if (F.prog >= 1) {
      const sp = F.sp, n = ofLvl('rio') >= 5 && Math.random() < 0.25 ? 2 : 1, cm = Math.round(D.cm[0] + (D.cm[1] - D.cm[0]) * Math.pow(Math.random(), 1.6 - ofLvl('rio') * 0.15)), rec = cm > (S.fishRec[sp] || 0), first = !S.seen[sp];
      give(sp, n); if (rec) S.fishRec[sp] = cm; xp('rio', Math.round(5 * D.dif)); c.cnt('fish'); sfx('perfect'); c.hit(0.07); cam.shake = 0.5; pan.act('joy'); pan.say('wow', 1.6); burst('steam', Z.bob[0], 0.3, Z.bob[1], 14); burst('spark', pan.x, 1.6, pan.z, 12);
      ui.float(`¡${ITEMS[sp].n}!${n > 1 ? ' ×2' : ''}`, pan.x, 2.3, pan.z, 'star'); ui.toast(`${ii(sp)}${ITEMS[sp].n} ${cm}cm${rec && !first ? ' · 새 기록!' : ''}${first ? ' · 달력책에 처음 등록' : ''}`, sp === 'dorada' || first ? 'gold' : 'good'); endFish(); c.checkLogros(); c.save();
    } else if (F.prog <= 0) { sfx('meh'); ui.toast(`빠져나갔어. ${S.seen[F.sp] ? ITEMS[F.sp].n + '이었어' : '뭔지 보지도 못했어'}.`); endFish(); }
  }
}

// ---------- vender y regalar ----------
export function openSell(title, sub, kf, who) {
  const S = c.S; let sold = 0;
  const draw = (keep) => {
    const ids = bagIds();
    const sh = ui.modal(`<button class="x">✕</button><h2>${title}</h2><div class="sub">${sub}</div>${ids.length ? `<div class="grid scroll" style="grid-template-columns:repeat(${Math.min(4, Math.max(2, ids.length))},1fr)">${ids.map(id => { const p = sellPrice(id, kf(id)); return `<div class="mue"><img src="${XI.item[id]}" alt=""><div class="nm">${ITEMS[id].n} <span style="color:#d9861c">×${bagN(id)}</span></div><div class="ds" style="min-height:0">개당 ${p} ${coin}${kf(id) > 1 ? ' · <b style="color:#3f9a5a">오늘은 더 쳐 줘</b>' : ''}</div><div class="btnrow" style="justify-content:center"><button class="btn sm main" data-s="${id}" data-n="1">1개 팔기</button>${bagN(id) > 1 ? `<button class="btn sm" data-s="${id}" data-n="${bagN(id)}">전부 · ${p * bagN(id)}</button>` : ''}</div></div>`; }).join('')}</div>` : '<div class="empty">주머니가 비어 있어. 텃밭, 산, 강에서 채워 봐.</div>'}`, 'paper');
    if (keep) sh.style.animation = 'none'; sh.querySelector('.x').onclick = () => ui.closeModal();
    sh.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const id = b.dataset.s, n = Number(b.dataset.n), p = sellPrice(id, kf(id)) * n; take(id, n); S.money += p; S.total.earned += p; c.R.today.zurron = (c.R.today.zurron || 0) + p; sold += p; ui.setMoney(S.money, true); sfx('coin'); if (who) c.gainPts(who, 0); c.save(); draw(true); });
  }; sfx('page'); draw();
}
const tierOf = (nb, id) => TASTE[nb].love.includes(id) ? 'love' : TASTE[nb].like.includes(id) ? 'like' : TASTE[nb].no.includes(id) ? 'no' : 'meh';
const TIER = { love: ['♥♥', '제일 좋아해', '#e2475a'], like: ['♥', '좋아해', '#e98a9a'], meh: ['·', '그저 그래', '#a89a8a'], no: ['✗', '싫어해', '#7a8a9a'] };
export const canGift = (nb) => c.S.gifted[nb] !== c.S.day && bagIds().length > 0;
export function openGift(st) {
  const S = c.S, nb = st.nb, N = NEIGH[nb], ids = bagIds(), known = S.taste[nb] || {}, bd = BDAY[nb] === yday(); sfx('page');
  const sh = ui.modal(`<button class="x">✕</button><h2>${N.n}에게 줄 선물</h2><div class="sub">${bd ? '오늘은 생일! 선물 효과 세 배. ' : ''}하루에 선물 하나. 좋아하는 건 호감을 크게, 아닌 건 전혀 못 받아. 알아낸 취향은 공책에 적혀.</div>
    <div class="grid scroll" style="grid-template-columns:repeat(${Math.min(5, Math.max(2, ids.length))},1fr)">${ids.map(id => { const t = known[id]; return `<button class="mue gift" data-g="${id}"><img src="${XI.item[id]}" alt=""><div class="nm">${ITEMS[id].n} <span style="color:#d9861c">×${bagN(id)}</span></div><div class="ds" style="min-height:0;color:${t ? TIER[t][2] : 'var(--soft)'}">${t ? `${TIER[t][0]} ${TIER[t][1]}` : '좋아할까?'}</div></button>`; }).join('')}</div>`, 'paper');
  sh.querySelector('.x').onclick = () => ui.closeModal();
  sh.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { ui.closeModal(); doGift(st, b.dataset.g); });
}
function doGift(st, id) {
  const S = c.S, nb = st.nb, N = NEIGH[nb], t = tierOf(nb, id), bd = BDAY[nb] === yday(), pts = { love: 6, like: 3, meh: 1, no: 0 }[t] * (bd ? 3 : 1), isNew = !(S.taste[nb] || {})[id];
  take(id, 1); (S.taste[nb] ||= {})[id] = t; S.gifted[nb] = S.day; st.to = null; st.t = 7; c.pan.act('give'); c.pan.yawTo = Math.atan2(st.ch.x - c.pan.x, st.ch.z - c.pan.z); if (t === 'love') c.cnt('giftLove'); if (bd) c.cnt('bday');
  st.ch.act(t === 'no' ? 'sad' : t === 'meh' ? 'nod' : 'joy'); st.ch.say(t === 'love' ? 'wow' : t === 'no' ? 'sad' : 'happy', 2); sfx(t === 'love' ? 'fanfare' : t === 'no' ? 'meh' : 'heart');
  c.talk(st, [(bd ? '내 생일을 기억해 줬구나! ' : '') + GIFT_SAY[t][nb]], () => {
    if (pts) { c.gainPts(nb, pts); ui.float(`${'♥'.repeat(t === 'love' ? 2 : 1)} +${pts}`, st.ch.x, 2.4, st.ch.z, 'heart'); if (t === 'love') { burst('confetti', st.ch.x, 2, st.ch.z, 24); c.addRep(2); } }
    if (isNew) ui.toast(`${ii(id)} 공책에 적었어: ${N.n} · ${ITEMS[id].n} ${TIER[t][0]} (${TIER[t][1]})`, t === 'love' ? 'gold' : ''); c.checkLogros(); c.save();
  });
}
export function tasteHTML(nb) {
  const k = c.S.taste[nb] || {}, row = (tier, lbl) => `<div class="lbl">${lbl}</div><div class="likes">${TASTE[nb][tier].map(id => `<span class="lk ${k[id] ? '' : 'unk'}" title="${k[id] ? ITEMS[id].n : '???'}">${ii(id)}</span>`).join('')}</div>`;
  return `${row('love', '좋아하는 선물')}${BDAY[nb] ? `<div class="bday">생일: ${SE_N[Math.floor((BDAY[nb] - 1) / 7)]} ${((BDAY[nb] - 1) % 7) + 1}일${c.S.gifted[nb] === c.S.day ? ' · 오늘은 이미 선물했어' : ''}</div>` : ''}`;
}

// ---------- el buhonero y la feria ----------
function openTrasto() {
  const S = c.S, R = c.R; sfx('bell');
  const draw = (keep) => {
    const sh = ui.modal(`<button class="x">✕</button><h2>돈 트라스토의 보따리</h2><div class="sub">「이웃 마을 것, 지난 계절 것, 뭐든 있수다, 제빵사 양반. 주머니에 남는 게 있으면 내가 팔아 드리지.」 코인 ${S.money} ${coin} 보유 중.</div>
      <div class="grid" style="grid-template-columns:repeat(4,1fr)">${R.trastoStock.map((s, k) => `<div class="mue ${s.n ? '' : 'own'}"><img src="${s.id === 'abono' ? XI.up.huerto : XI.item[s.id]}" alt=""><div class="nm">${s.id === 'abono' ? '퇴비 자루' : ITEMS[s.id].n}</div><div class="ds">${s.id === 'abono' ? `텃밭에 쓸 세 삽. 보유 ${S.compost || 0}.` : '철 지난 물건. ' + (ALM_ORDER.some(p => !S.rw[ALM[p].rw] && ALM[p].need.includes(s.id) && !(S.alm[p] || [])[ALM[p].need.indexOf(s.id)]) ? '<b style="color:#3f9a5a">달력책에 없는 물건.</b>' : '')}</div>${s.n ? `<button class="btn sm ${S.money >= s.p ? 'main' : ''}" data-b="${k}" ${S.money < s.p ? 'disabled' : ''}>${s.p} ${coin} · 남은 수 ${s.n}</button>` : '<span class="sealed" style="font-size:15px">품절</span>'}</div>`).join('')}</div>
      <div class="bfoot"><button class="btn" id="t-sell">주머니 물건 팔기</button><span class="grow">주막보다 20% 더 쳐 줘.</span></div>`, 'paper');
    if (keep) sh.style.animation = 'none'; sh.querySelector('.x').onclick = () => ui.closeModal();
    sh.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const s = R.trastoStock[b.dataset.b]; if (S.money < s.p || !s.n) return sfx('no'); S.money -= s.p; R.today.spent += s.p; s.n--; if (S.trastoB) S.trastoB.b[s.id] = (S.trastoB.b[s.id] || 0) + 1; if (s.id === 'abono') S.compost = (S.compost || 0) + 3; else give(s.id, 1); ui.setMoney(S.money, true); sfx('stamp'); sfx('coin'); trasto?.act('joy'); c.save(); draw(true); });
    sh.querySelector('#t-sell').onclick = () => openSell('돈 트라스토에게 팔기', '「뭐든 사 주는 마을이 있기 마련이수.」 주막보다 20% 더 쳐 줘.', () => 1.2);
  }; draw();
}
function feriaScore() {
  const R = c.R, rows = bagIds().map(id => ({ icon: XI.item[id], n: ITEMS[id].n, pts: inSeasonItem(id) && id !== 'miel' ? 2 : 1, note: inSeasonItem(id) && id !== 'miel' ? 'de temporada' : '' }));
  Object.keys(R.shelf).filter(id => R.shelf[id].some(l => l.q === 3 && !l.old && !l.burnt)).slice(0, 4).forEach(id => rows.push({ icon: ICON[id], n: BREADS[id].n, pts: 1, note: 'pan de ★★★' }));
  const tot = rows.reduce((a, r) => a + r.pts, 0); let tier = 0; RIBBON.forEach((rb, i) => { if (rb && tot >= rb.at) tier = i; }); return { rows, tot, tier };
}
function openFeria() {
  const S = c.S, R = c.R, sc = feriaScore(), se = seIdx(), best = S.ribbon[se] || 0, done = S.ribbonDay === S.day; sfx('page');
  const sh = ui.modal(`<button class="x">✕</button><h2>바구니 콘테스트 · ${SE_N[se]} 장날</h2><div class="sub">울룰라르 선생이 내놓은 걸 점수로 매겨: 주머니 속 품목 하나당 1점, 제철이면 2점. 진열대의 ★★★짜리 빵 하나당 추가 1점. 가져가진 않고 보기만 해. ${RIBBON[1].at}점 동메달, ${RIBBON[2].at}점 은메달, ${RIBBON[3].at}점 금메달.</div>
    <div class="feria"><div class="fcol scroll">${sc.rows.length ? sc.rows.map((r, i) => `<div class="frow" style="animation-delay:${(0.15 + i * 0.09).toFixed(2)}s"><img src="${r.icon}" alt=""><span>${r.n}${r.note ? ` <small>${r.note}</small>` : ''}</span><b>+${r.pts}</b></div>`).join('') : '<div class="empty">오늘은 내놓을 게 없어.</div>'}</div>
    <div class="fres"><div class="pic"><img src="${XI.face.ulular[sc.tier ? 'happy' : 'idle']}" alt=""></div><div class="ftot">${sc.tot}<small>puntos</small></div>${sc.tier ? `<div class="rib" style="--rc:${RIBBON[sc.tier].c}">${RIBBON[sc.tier].n}</div><div class="ds">${RIBBON[sc.tier].coins} ${coin} y +${RIBBON[sc.tier].rep} ♥</div>` : `<div class="ds">Te faltan ${RIBBON[1].at - sc.tot} para el bronce.</div>`}
    ${done ? '<span class="sealed" style="font-size:15px">출품 완료</span>' : `<button class="btn ${sc.tier ? 'main' : ''}" id="f-go" ${sc.tier ? '' : 'disabled'}>바구니 출품</button>`}<div class="ds">${SE_N[se]} 최고 기록: ${best ? RIBBON[best].n : '아직 없음'}</div></div></div>`, 'paper');
  sh.querySelector('.x').onclick = () => ui.closeModal(); const go = sh.querySelector('#f-go');
  if (go) go.onclick = () => { const rb = RIBBON[sc.tier]; S.ribbonDay = S.day; S.ribbon[se] = Math.max(best, sc.tier); S.money += rb.coins; S.total.earned += rb.coins; R.today.zurron = (R.today.zurron || 0) + rb.coins; ui.setMoney(S.money, true); c.addRep(rb.rep); ui.closeModal(); sfx('fanfare'); c.pan.act('joy'); c.pan.say('wow', 2); burst('confetti', W.evSpot[0], 2.4, W.evSpot[1], 70, { spread: 2 }); ui.toast(`${ii('calabaza')} ${rb.n} en la feria de ${SE_N[se]}: +${rb.coins} <span class="coin sm"></span>`, 'gold'); c.checkLogros(); c.save(); };
}

// ---------- el almanaque ----------
function almSlot(pg, k) { return !!(c.S.alm[pg] || [])[k]; }
function almDeliver(pg, k) {
  const S = c.S, A = ALM[pg], need = A.need[k]; S.alm[pg] ||= [];
  if (need === 'oro') { if (S.money < ALM_ORO) return false; S.money -= ALM_ORO; c.R.today.spent += ALM_ORO; ui.setMoney(S.money, true); S.alm[pg][k] = true; }
  else if (need === 'pan3') { const used = S.alm[pg].filter(x => typeof x === 'string'), id = Object.keys(c.R.shelf).find(b => !used.includes(b) && c.R.shelf[b].some(l => l.q === 3 && !l.old && !l.burnt)); if (!id) return false; const a = c.R.shelf[id]; a.splice(a.findIndex(l => l.q === 3 && !l.old && !l.burnt), 1); c.refreshBaskets(); S.alm[pg][k] = id; }
  else { if (!bagN(need)) return false; take(need, 1); S.alm[pg][k] = true; }
  sfx('stamp'); if (A.need.every((_, j) => almSlot(pg, j))) { S.rw[A.rw] = true; applyVida(); setTimeout(() => { sfx('fanfare'); burst('confetti', c.pan.x, 2, c.pan.z, 60); ui.toast(`${ii('miel')} 페이지 「${A.n}」 완성: ${A.rn}. ${A.rd}`, 'gold'); }, 500); if (almDone()) setTimeout(() => { if (!ui.modalOpen) c.letter(CARTA_ALM, '달력책 마지막 장 사이에서', () => { sfx('fanfare'); ui.toast('허수아비가 할머니의 금색 목도리를 두르고 있어. +500 <span class="coin sm"></span>', 'gold'); }); S.money += 500; ui.setMoney(S.money, true); c.save(); }, 3600); }
  c.checkLogros(); c.save(); return true;
}
const canDeliver = (pg, k) => { const S = c.S, need = ALM[pg].need[k]; if (almSlot(pg, k)) return false; if (need === 'oro') return S.money >= ALM_ORO; if (need === 'pan3') { const used = (S.alm[pg] || []).filter(x => typeof x === 'string'); return Object.keys(c.R.shelf).some(b => !used.includes(b) && c.R.shelf[b].some(l => l.q === 3 && !l.old && !l.burnt)); } return bagN(need) > 0; };
export const almReady = () => ALM_ORDER.some(pg => !c.S.rw[ALM[pg].rw] && ALM[pg].need.some((_, k) => canDeliver(pg, k)));

// ---------- pestañas de la libreta ----------
const whenHTML = (id) => { const se = CROPS[id]?.se || FORAGE[id]?.se || FISH[id]?.se; return se ? se.map(s => `<span class="sechip" style="background:${SE_C[s]}">${SE_N[s]}</span>`).join('') : '<span class="sechip" style="background:#c9a06a">연중 내내</span>'; };
const whereTxt = (id) => CROPS[id] ? `텃밭에서: 물 준 밤 ${CROPS[id].days}번${CROPS[id].re ? `, 이후 ${CROPS[id].re}밤마다 다시 열려` : ''}.` : FORAGE[id] ? `야생에서: ${FORAGE[id].at.map(a => ({ pueblo: '마을 외곽', rio: '강가', molino: '방앗간 곁' })[a]).join(', ')}.` : FISH[id] ? `강에서${FISH[id].late ? ', 저녁이나 비 올 때' : ''}.${c.S.fishRec[id] ? ` 네 기록: ${c.S.fishRec[id]}cm.` : ''}` : '텃밭 벌통에서: 하루 한 병.';
export const VIDA_TABS = [['zurron', '주머니'], ['almanaque', '달력책'], ['calendario', '달력']];
export function vidaTab(tab, redraw) {
  const S = c.S, R = c.R;
  if (tab === 'zurron') {
    const ofi = Object.keys(OFICIOS).map(k => { const l = ofLvl(k), x = S.xp[k] || 0, a = OFI_AT[l - 1], b = OFI_AT[l]; return `<div class="ofi" title="${OFICIOS[k].perks.slice(1, l).join(' · ') || '아직 혜택 없음'}"><b>${OFICIOS[k].n}</b><span>Lv ${l}</span><div class="minibar"><i style="width:${b ? Math.round((x - a) / (b - a) * 100) : 100}%"></i></div></div>`; }).join('');
    return { list: ITEM_ORDER, cols: 5, hint: 'mirar', sel: bagIds()[0] || ITEM_ORDER.find(id => S.seen[id]) || ITEM_ORDER[0],
      left: `<h2>주머니</h2><div class="sub">텃밭, 산, 강에서 나는 것들. 선물하거나, 팔거나, 장날에 내놓거나, 반죽에 토핑으로 넣어.</div><div class="ofis">${ofi}</div><div class="thumbs c5 scroll">${ITEM_ORDER.map(id => `<button class="th ${S.seen[id] ? '' : 'unk'}" data-id="${id}"><span class="stk">${ii(id)}</span>${bagN(id) ? `<span class="mini">${bagN(id)}</span>` : ''}</button>`).join('')}</div>`,
      detail(id) {
        const I = ITEMS[id]; if (!S.seen[id]) return `<div class="det"><div class="big"><div class="doily"><img src="${XI.item[id]}" style="filter:brightness(0) opacity(.16)" alt=""></div><div><h3>¿¿¿???</h3><div class="ds">${CROPS[id] ? '심어야 나는 무언가.' : FORAGE[id] ? '저절로 자라는 무언가.' : FISH[id] ? '헤엄치는 무언가.' : '달고 느린 무언가.'}</div></div></div><div class="lbl">언제</div><div>${whenHTML(id)}</div></div>`;
        const fans = NEIGH_ORDER.filter(nb => (S.taste[nb] || {})[id] === 'love' || (S.taste[nb] || {})[id] === 'like');
        return `<div class="det"><div class="big"><div class="doily">${ii(id)}</div><div><h3>${I.n}</h3><div class="ds">${I.d}</div></div></div>
          <div class="lbl">언제, 어디서</div><div>${whenHTML(id)}</div><div class="ds" style="font:700 16px var(--hand);color:var(--soft);margin-top:6px">${whereTxt(id)}</div>
          ${I.toque ? `<div class="lbl">반죽 토핑으로</div><div class="ds" style="font:700 16px var(--hand);color:var(--soft)">빵 「${I.toque.n}」: 값이 ${Math.round((toqueK(id) - 1) * 100)}% 올라. ${I.toque.sweet === 1 ? '단빵에만.' : I.toque.sweet === 0 ? '짠빵에만.' : '뭐든 잘 어울려.'}</div>` : ''}
          <div class="lbl">좋아할 사람</div><div class="likes">${fans.length ? fans.map(nb => `<span class="lk" title="${NEIGH[nb].n}"><img src="${XI.face[nb].happy}" alt=""></span>`).join('') : '<span class="ds" style="font:700 16px var(--hand);color:var(--soft)">아직 몰라. 선물해 보면 알게 돼.</span>'}</div>
          <div class="from"><span>주머니 안: <b>${bagN(id)}</b></span><span style="margin-left:auto">주막 매입가 <b>${sellPrice(id)}</b> ${coin}</span></div></div>`;
      } };
  }
  if (tab === 'almanaque') {
    const icon = (pg) => pg === 'horno' ? ICON.hogaza : XI.item[ALM[pg].need[0]];
    return { list: ALM_ORDER, cols: 4, hint: 'entregar', sel: ALM_ORDER.find(pg => !S.rw[ALM[pg].rw] && ALM[pg].need.some((_, k) => canDeliver(pg, k))) || ALM_ORDER.find(pg => !S.rw[ALM[pg].rw]) || ALM_ORDER[0],
      left: `<h2>달력책</h2><div class="sub">할머니는 계절마다 미가스가 주는 것을 적어 두셨어. 페이지 ${pagesDone()}/${ALM_ORDER.length}. 한 페이지마다 텃밭이나 강, 화덕에 선물이 돌아와.</div><div class="thumbs scroll">${ALM_ORDER.map(pg => { const A = ALM[pg], n = A.need.filter((_, k) => almSlot(pg, k)).length, ok = !!S.rw[A.rw], can = !ok && A.need.some((_, k) => canDeliver(pg, k)); return `<button class="th photo" data-id="${pg}"><span class="stk"><img src="${icon(pg)}" alt=""></span><span class="cap">${A.n}</span><span class="mini ${ok ? '' : can ? 'red' : 'grey'}">${ok ? '✓' : n + '/' + A.need.length}</span></button>`; }).join('')}</div>`,
      detail(pg) {
        const A = ALM[pg], ok = !!S.rw[A.rw];
        return `<div class="det"><div class="big"><div class="blue"><img src="${icon(pg)}" alt=""></div><div><h3>페이지: ${A.n}</h3><div class="ds">${pg === 'horno' ? '서로 다른 빵 셋, 각각 ★★★짜리 조각이 진열대에 있어야 해.' : pg === 'despensa' ? '할머니 찬장에 늘 있던 것들, 그리고 마을 돼지저금통에 넣을 한 줌.' : pg === 'rio' ? '부두 앞에서 헤엄치는 다섯 녀석. 어떤 건 저녁에만 나와.' : `${A.n}에 미가스가 주는 것들. 계절을 놓치면 수요일에 돈 트라스토가 가져와.`}</div></div></div>
          <div class="lbl">Hay que traer</div><div class="slots">${A.need.map((nd, k) => { const got = almSlot(pg, k), can = canDeliver(pg, k), given = (S.alm[pg] || [])[k], pic = nd === 'oro' ? '<span class="coin"></span>' : nd === 'pan3' ? `<img src="${typeof given === 'string' ? ICON[given] : ICON.barra}" ${got ? '' : 'style="filter:brightness(0) opacity(.2)"'} alt="">` : `<img src="${XI.item[nd]}" ${got || S.seen[nd] ? '' : 'style="filter:brightness(0) opacity(.2)"'} alt="">`, nm = nd === 'oro' ? `${ALM_ORO} monedas` : nd === 'pan3' ? (typeof given === 'string' ? BREADS[given].n : 'Un pan de ★★★') : S.seen[nd] || got ? ITEMS[nd].n : '???'; return `<button class="slot ${got ? 'got' : can ? 'can' : ''}" data-k="${k}" ${can ? '' : 'disabled'}>${pic}<b>${nm}</b><small>${got ? 'entregado' : can ? 'entregar' : nd === 'oro' ? 'te faltan ' + (ALM_ORO - S.money) : nd === 'pan3' ? 'ninguno a la vista' : 'no llevas'}</small></button>`; }).join('')}</div>
          <div class="lbl">Lo que devuelve</div><div style="display:flex;align-items:center;gap:14px;min-height:60px">${ok ? '<span class="sealed">CONSEGUIDO</span>' : ''}<div><b style="font-size:18px">${A.rn}</b><div class="ds" style="font:700 16px var(--hand);color:var(--soft)">${A.rd}</div></div></div>
          <div class="from"><span>달력책: <b>${pagesDone()}/${ALM_ORDER.length}</b></span><span style="margin-left:auto">${almDone() ? '완성. 목도리는 네 거야.' : '다 채우면 할머니가 남긴 글이 나와.'}</span></div></div>`;
      },
      bind(right, pg) { right.querySelectorAll('.slot.can').forEach(b => b.onclick = () => { if (almDeliver(pg, Number(b.dataset.k))) redraw(); }); },
      act(right) { right.querySelector('.slot.can')?.click(); } };
  }
  // calendario
  const days = Array.from({ length: 28 }, (_, i) => 'd' + (i + 1)), today = yday(), bdOf = (d) => NEIGH_ORDER.find(nb => BDAY[nb] === d), y0 = S.day - today;
  return { list: days, cols: 7, hint: 'mirar', sel: 'd' + today,
    left: `<h2>달력</h2><div class="sub">미가스에서의 ${Math.floor((S.day - 1) / 28) + 1}년차. 일주일짜리 계절 네 개.</div><div class="calhead">${DIAS.map(d => `<span>${d.slice(0, 1)}</span>`).join('')}</div><div class="thumbs cal scroll">${days.map((id, i) => { const d = i + 1, wd = i % 7, se = Math.floor(i / 7), nb = bdOf(d), ev = WEEK_EV[wd]; return `<button class="th day ${d === today ? 'today' : d < today ? 'past' : ''}" data-id="${id}" style="--sc:${SE_C[se]}"><em>${wd + 1}</em>${nb ? `<img class="bd ${S.met[nb] ? '' : 'unk'}" src="${XI.face[nb].happy}" alt="">` : ''}${ev ? `<i class="ev e${wd}" title="${ev.n}"></i>` : ''}</button>`; }).join('')}</div><div class="calkey"><span><i class="ev e2"></i>골목 시장</span><span><i class="ev e4"></i>어시장</span><span><i class="ev e6"></i>장날</span>${[0, 1, 2, 3].map(s => `<span><i class="sed" style="background:${SE_C[s]}"></i>${SE_N[s]}${S.ribbon[s] ? ' ' + ['', '🥉', '🥈', '🥇'][S.ribbon[s]] : ''}</span>`).join('')}</div>`,
    detail(id) {
      const d = Number(id.slice(1)), wd = (d - 1) % 7, se = Math.floor((d - 1) / 7), nb = bdOf(d), ev = WEEK_EV[wd], rel = d - today, when = rel === 0 ? '오늘' : rel === 1 ? '내일' : rel > 0 ? `${rel}일 뒤` : `${-rel}일 전 · ${28 + rel}일 뒤에 다시`;
      const grp = (title, ids) => ids.length ? `<div class="lbl">${title}</div><div class="likes">${ids.map(x => `<span class="lk ${S.seen[x] ? '' : 'unk'}" title="${S.seen[x] ? ITEMS[x].n : '???'}">${ii(x)}</span>`).join('')}</div>` : '';
      return `<div class="det"><div class="big"><div class="calbig" style="--sc:${SE_C[se]}"><small>${DIAS[wd]}</small><b>${wd + 1}</b><em>${SE_N[se]}</em></div><div><h3>${when}</h3><div class="ds">${ev ? `<b>${ev.n}.</b> ${ev.d}` : '평범한 하루: 화덕, 진열대, 그리고 하고 싶은 것.'}${nb ? `<br>${S.met[nb] ? `<b>${NEIGH[nb].n}의 생일.</b> 이날 선물은 효과 세 배.` : '아직 모르는 누군가의 생일이야.'}` : ''}${wd === 6 ? '<br>다음 날 계절이 바뀌어: 새 계절이 아닌 작물은 시들어.' : ''}</div></div></div>
        ${grp(`${SE_N[se]}에 심는 것`, CROP_ORDER.filter(x => CROPS[x].se.includes(se)))}${grp('산에서 나는 것', Object.keys(FORAGE).filter(x => FORAGE[x].se.includes(se)))}${grp('강에서 낚이는 것', Object.keys(FISH).filter(x => FISH[x].se.includes(se)))}
        <div class="from"><span>Se llevan: <b>${SEASONS[se].up.filter(x => S.recipes.includes(x)).map(x => BREADS[x].n.toLowerCase()).join(', ') || 'los panes de siempre'}</b></span></div></div>`;
    } };
}

// ---------- día a día ----------
/** Noche (una sola vez por día) y preparación de la mañana. Devuelve líneas para la pizarra. */
export function vidaStartDay(first, r) {
  const S = c.S, R = c.R, se = seIdx(), wd = (S.day - 1) % 7, lines = [];
  if (!first && S.nightDay !== S.day) {
    let lost = 0, ready = 0, dry = 0;
    S.plots.forEach((p, i) => { if (!p) return; if (!plotSeason(p.c, i)) { S.plots[i] = null; lost++; return; } if (!p.r) { if (p.w) p.d++; else dry++; if (p.d >= needOf(p)) { p.r = true; ready++; } } p.w = false; });
    if (S.rw.colmena) S.hive = Math.min(6, (S.hive || 0) + 1);
    if (lost) setTimeout(() => ui.toast(`계절이 바뀌어 밭 ${lost}개가 마르고 말았어`), 7000);
    const rc = S.plots.find(p => p?.r)?.c; if (ready && rc) setTimeout(() => { sfx('good'); ui.toast(`${ii(rc)} En el huerto hay ${ready} ${ready === 1 ? 'bancal listo' : 'bancales listos'} para cosechar`, 'good'); }, 5600);
    else if (dry && S.up.huerto) setTimeout(() => ui.toast('어제 텃밭에 물을 못 줬어: 마른 건 안 자라'), 5600);
  }
  S.nightDay = S.day;
  if (R.weather === 'lluvia' || S.rw.aspersor) S.plots.forEach(p => { if (p && !p.r) p.w = true; });
  applyVida(); spawnForage(r);
  // mercadillo, feria y cumpleaños
  R.trasto = wd === 2 && S.day >= 3; W.up.trasto.visible = R.trasto; W.up.feria.visible = wd === 6 && S.day >= 7; R.feria = W.up.feria.visible;
  if (trasto) scene.remove(trasto.root);
  if (R.trasto) {
    trasto ||= makeChar(TRASTO_LOOK); trasto.x = W.trastoSpot[0]; trasto.z = W.trastoSpot[1]; trasto.yaw = trasto.yawTo = 0; scene.add(trasto.root);
    const out = ITEM_ORDER.filter(id => id !== 'miel' && id !== 'dorada' && !inSeasonItem(id, se)).sort(() => r() - 0.5), miss = out.filter(id => ALM_ORDER.some(p => !S.rw[ALM[p].rw] && ALM[p].need.includes(id) && !almSlot(p, ALM[p].need.indexOf(id))));
    if (S.trastoB?.day !== S.day) S.trastoB = { day: S.day, b: {} };
    R.trastoStock = [...new Set([...miss.slice(0, 3), ...out])].slice(0, 3).map(id => ({ id, p: ITEMS[id].sell * 3, n: 2 })); R.trastoStock.push({ id: 'abono', p: 24, n: 2 }); R.trastoStock.forEach(s => { s.n = Math.max(0, s.n - (S.trastoB.b[s.id] || 0)); });
    lines.push('광장에 골목 시장'); if (!first) setTimeout(() => ui.toast('수요일 골목 시장: 돈 트라스토가 강길 쪽 광장에 보따리를 폈어', 'good'), 8200);
  }
  if (R.feria) { W.feriaShow.clear(); if (!first) setTimeout(() => ui.toast('광장에서 바구니 콘테스트: 가게 닫기 전에 주머니를 내놔 봐', 'good'), 8200); }
  if (wd === 4) lines.push('어시장: 생선 ×1.5');
  R.bday = NEIGH_ORDER.find(nb => BDAY[nb] === yday() && S.met[nb]) || null;
  if (R.bday) { lines.push(`${NEIGH[R.bday].n} 생일`); if (!first) setTimeout(() => { sfx('heart'); ui.toast(`${c.face(R.bday, 'happy')} 오늘은 ${NEIGH[R.bday].n}의 생일: 선물 효과 세 배`, 'gold'); }, 9600); }
  if (wd === 6 && !first && S.plots.some((p, i) => p && !plotSeason(p.c, i, (se + 1) % 4))) setTimeout(() => ui.toast('내일 계절이 바뀌어: 수확할 수 있을 때 해 둬, 이번 철 건 사라져'), 11000);
  // chip del día en el HUD
  let chip = $('#dc-ev'); if (!chip) { chip = document.createElement('div'); chip.id = 'dc-ev'; $('#chalks').prepend(chip); }
  const evs = []; if (R.trasto) evs.push('골목 시장'); if (wd === 4) evs.push('어시장'); if (R.feria) evs.push('장날'); if (R.bday) evs.push(`${NEIGH[R.bday].n} 생일`); chip.textContent = evs.join(' · '); chip.classList.toggle('hide', !evs.length);
  return lines;
}
export function vidaUpdate(dt) { const R = c.R; if (R.trasto && trasto) { if (R.time > 17 * 60 && !ui.modalOpen) { R.trasto = false; W.up.trasto.visible = false; scene.remove(trasto.root); burst('dust', trasto.x, 0.5, trasto.z, 10); } else { trasto.lookAt = Math.hypot(c.pan.x - trasto.x, c.pan.z - trasto.z) < 4 ? c.pan : null; updateChar(trasto, dt); } } }
/** Acciones de la vida fuera del obrador. Devuelve la acción o null. */
export function vidaAction(px, pz, carry) {
  const S = c.S, R = c.R, near = (p, d) => Math.hypot(px - p[0], pz - p[1]) < d;
  for (const f of R.forage || []) if (f.zone === (R.zone || null) && Math.hypot(px - f.x, pz - f.z) < 1.25) return { text: `${ITEMS[f.id].n} 줍기`, pos: [f.x, 1.25, f.z], fn: () => pickForage(f) };
  if (R.zone === 'huerta') {
    const Z = W.zones.huerta;
    let bi = -1, bd = 1.35; W.plots.forEach((p, i) => { if (!plotOpen(i)) return; const d = Math.hypot(px - p.x, pz - p.z); if (d < bd) { bd = d; bi = i; } });
    if (bi >= 0) {
      const s = S.plots[bi], p = W.plots[bi], pos = [p.x, 1.55, p.z], face = Math.atan2(p.x - px, p.z - pz), mk = (o) => ({ pos, ...o, fn: () => { c.pan.yawTo = face; o.fn(); } });
      if (!s) return mk({ text: 'Sembrar', fn: () => openSeeds(bi) });
      if (s.r) return mk({ text: `${ITEMS[s.c].n} 수확`, fn: () => harvest(bi) });
      if (!s.w) return mk({ text: `${ITEMS[s.c].n}에 물 주기`, fn: () => water(bi) });
      if ((S.compost || 0) > 0 && !s.f) return mk({ text: `Echar abono (tienes ${S.compost})`, fn: () => fertilize(bi) });
      const left = needOf(s) - s.d; return { pos, ok: false, text: `${ITEMS[s.c].n}: 물 줬어. ${left === 1 ? '내일이면 돼' : `${left}밤 더`}`, fn: () => sfx('no') };
    }
    if (S.rw.colmena && near(Z.st.colmena, 1.5)) return S.hive > 0 ? { text: `꿀 거두기 (${S.hive})`, pos: [Z.st.colmena[0], 2.1, Z.st.colmena[1] - 0.9], fn: () => { const n = S.hive; S.hive = 0; give('miel', n); applyVida(); c.pan.act('joy'); sfx('perfect'); burst('spark', Z.st.colmena[0], 1.2, Z.st.colmena[1] - 0.6, 14, { color: 0xf2c14e }); ui.float(`+${n} 꿀`, Z.st.colmena[0], 2, Z.st.colmena[1], 'star'); c.checkLogros(); c.save(); } } : { text: '벌들이 일하고 있어. 내일 꿀이 생겨', ok: false, pos: [Z.st.colmena[0], 2.1, Z.st.colmena[1] - 0.9], fn: () => sfx('no') };
    if (near(Z.st.caseta, 1.5)) return { text: 'Mirar el semillero', pos: [Z.st.caseta[0], 2.3, Z.st.caseta[1] - 0.8], fn: () => openSeeds(null) };
    if (near(Z.st.salir, 1.2)) return { text: 'Volver al pueblo', pos: [Z.st.salir[0], 1.2, Z.st.salir[1]], fn: () => c.travel(null) };
    return null;
  }
  if (R.zone) return null;
  if (R.trasto && trasto && near(W.evSpot, 2.5)) return { text: 'Ver la manta de Don Trasto', pos: [trasto.x, 2.4, trasto.z], fn: openTrasto, cust: { ch: trasto } };
  if (R.feria && near(W.evSpot, 2.4)) return { text: S.ribbonDay === S.day ? 'Concurso de cestas: ya presentada' : 'Presentar la cesta al concurso', pos: [W.evSpot[0], 2.2, W.evSpot[1]], fn: openFeria };
  if (near(W.travel.huerta, 1.5)) return S.up.huerto ? { text: carry ? 'Al huerto, con las manos libres' : 'Entrar al huerto', ok: !carry, pos: [W.travel.huerta[0], 1.9, W.travel.huerta[1] - 0.5], fn: () => carry ? sfx('no') : c.travel('huerta') } : (c.lvl() >= 1 ? { text: 'El huerto de la abuela, lleno de zarzas. Encarga la obra en la libreta', ok: false, pos: [W.travel.huerta[0], 1.9, W.travel.huerta[1] - 0.5], fn: () => sfx('no') } : null);
  return null;
}
/** Lo que espera mañana: se enseña en el cierre de caja. */
export function vidaTomorrow() {
  const S = c.S, R = c.R, d = S.day + 1, wd = (d - 1) % 7, out = [], nb = NEIGH_ORDER.find(n => BDAY[n] === yday(d) && S.met[n]);
  if (WEEK_EV[wd] && (wd !== 6 || d >= 7) && (wd !== 2 || d >= 3)) out.push(WEEK_EV[wd].n + (wd === 2 ? '이 광장에' : wd === 6 ? '과 바구니 콘테스트' : ': 생선값이 올라'));
  if (nb) out.push(`${NEIGH[nb].n}의 생일`);
  const se2 = seIdx(d), ready = S.plots.filter((p, i) => p && plotSeason(p.c, i, se2) && (p.r || (p.w && p.d + 1 >= needOf(p)))).length, lost = S.plots.filter((p, i) => p && !plotSeason(p.c, i, se2)).length, dry = S.plots.filter((p, i) => p && !p.r && !p.w && plotSeason(p.c, i, se2)).length;
  if (ready) out.push(`텃밭에 ${ready}개 밭이 다 자랐어`); if (lost) out.push(`계절이 바뀌며 밭 ${lost}개를 잃어`); else if (se2 !== seIdx()) out.push(`${SE_N[se2]}이(가) 시작돼`); if (dry) out.push(`물 못 받은 ${dry}개는 안 자라`);
  if (S.rw.colmena) out.push('꿀 한 병 더');
  return out;
}
export function vidaAway(h) { const S = c.S; if (!S.rw.colmena) return null; const n = Math.min(6 - (S.hive || 0), Math.floor(h / 2)); if (n <= 0) return null; S.hive += n; applyVida(); return `벌들이 쉬지 않았어: 벌통에 꿀 ${n}병이 기다려.`; }
export function vidaLogros() {
  const S = c.S, C = S.cnt;
  return { huerta1: (C.harvest || 0) >= 1, zurron: bagIds().length >= 10, pesca5: Object.keys(FISH).every(id => S.seen[id]), regalo: (C.giftLove || 0) >= 1, gustos: Object.values(S.taste).reduce((a, t) => a + Object.keys(t).length, 0) >= 20, cinta: Object.values(S.ribbon).some(x => x >= 1), oro: Object.values(S.ribbon).some(x => x >= 3), alm3: pagesDone() >= 3, alm: almDone(), cumple: (C.bday || 0) >= 1, toque: (C.toque || 0) >= 20 };
}
export const fishK = () => (id) => FISH[id] && (c.S.day - 1) % 7 === 4 ? 1.5 : 1;
