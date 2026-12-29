{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('stowhold.' + k)); localStorage.setItem('stowhold.' + k, JSON.stringify(v)); } catch { return null; } };
const QUAL = ['Rough', 'Fine', 'Masterwork'], TIER = ['basic', 'reinforced', 'master', 'diamond', 'grandmaster'], TN = ['Basic', 'Reinforced', 'Gilded', 'Master', 'Grandmaster'];
const woodName = w => WOODS.find(x => x[0] === w)[1];
document.documentElement.style.setProperty('--cols', ICON_COLS);
const icon = i => `<span class="ic" style="background-position:${ITEMS[i].i % ICON_COLS / (ICON_COLS - 1) * 100}% ${Math.floor(ITEMS[i].i / ICON_COLS) / (ICON_ROWS - 1) * 100}%" aria-hidden="true"></span>`;
const link = (i, text) => `<button type="button" class="it" data-i="${i}">${icon(i)}<span>${esc(text || ITEMS[i].n)}</span></button>`;
const many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const num = n => n.toLocaleString('en-US');
const of = t => Object.keys(ITEMS).filter(i => ITEMS[i].t === t);
const seg = (el, opts, get, set) => {
  el.innerHTML = opts.map(([v, t]) => `<button type="button" data-v="${v}">${t}</button>`).join('');
  const mark = () => [...el.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(get())));
  el.onclick = e => { const b = e.target.closest('button'); if (b) { set(b.dataset.v); mark(); } };
  mark(); return mark;
};
const woodButtons = WOODS.map(([w, n]) => [w, icon(`s:${w}_boards`) + `<span>${n}</span>`]);
$$('a[data-i]').forEach(a => a.outerHTML = link(a.dataset.i));

// ------------------------------------------------------------ pictures: a picture is {file, name, say} or {wood, kind, tier, name, say}
const pic = (file, name, say) => ({ file: `img/${file}.webp`, w: 960, h: 720, name, say });
const menuPic = ([m, say]) => ({ file: `menus/${m}.webp`, w: MENU_SIZE[m][0], h: MENU_SIZE[m][1], name: say, menu: true });
const woodPic = (wood, kind, tier, name) => ({ wood, kind, tier, name, say: woodName(wood) });
const cell = p => `background-image:url(woods/${p.wood}.webp);background-position:${p.tier % 5 / 4 * 100}% ${(['chest', 'double', 'crate', 'drawers', 'cask', 'rack', 'special'].indexOf(p.kind) + Math.floor(p.tier / 5)) / 9 * 100}%`;
const draw = p => p.file ? `<img src="${p.file}" width="${p.w}" height="${p.h}" alt="${esc(p.name + (p.say ? ', ' + p.say : ''))}" loading="lazy">` : `<span class="cell" role="img" aria-label="${esc(p.name)}, ${esc(p.say)}" style="${cell(p)}"></span>`;
const lists = {};
const show = (key, l) => { lists[key] = l; return l.map((p, n) => `<button type="button" class="pic${p.menu ? ' menu' : ''}" data-l="${key}" data-n="${n}">${draw(p)}<span><b>${esc(p.name)}</b>${esc(p.say || '')}</span></button>`).join(''); };
let at = null;
function shot() {
  const p = at.l[at.n];
  $('#shotPic').innerHTML = draw(p).replace('loading="lazy"', '');
  $('#shotCap').innerHTML = `<b>${esc(p.name)}</b>${p.say ? '. ' + esc(p.say) : ''}`;
  $('#prev').disabled = $('#next').disabled = at.l.length < 2;
  if (!$('#shot').open) $('#shot').showModal();
}
const step = d => { at.n = (at.n + d + at.l.length) % at.l.length; shot(); };
$('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1); $('#shotClose').onclick = () => $('#shot').close();
$('#shot').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });

const T4 = [0, 1, 2, 3, 4], KN = { chest: 'Chest', double: 'Double Chest', crate: 'Crate', drawers: 'Drawers', cask: 'Cask', rack: 'Show Rack' }, SP = Object.keys(SPECIAL);
const containerPics = w => [...Object.keys(KN).flatMap(k => T4.map(t => w === 'oak' ? pic(TIER[t] + '_' + (k === 'double' ? 'chest_double' : k), `${TN[t]} ${KN[k]}`, 'Oak') : woodPic(w, k, t, `${TN[t]} ${KN[k]}`))),
  ...SP.map((s, t) => w === 'oak' ? pic(s, ITEMS['s:' + s].n, 'Oak') : woodPic(w, 'special', t, ITEMS['s:' + s].n))];
const labels = T4.map(t => pic(TIER[t] + '_label', `${TN[t]} label`, 'On a crate of raw iron'));
const modPics = of('module').map(i => pic('module_' + i.slice(2, -7), ITEMS[i].n.replace(/ Module$/, ''), ITEMS[i].d));
const thingPics = l => l.flatMap(([, title, , ps]) => ps.map(([f, c]) => pic(f, title, c)));
const PICTURE = { ...Object.fromEntries(modPics.map((p, n) => [of('module')[n], p])), ...Object.fromEntries([...STATIONS, ...ROOM].map(s => ['s:' + s[0], thingPics([s]).at(-1)])) };
const itemPic = i => PICTURE[i] || (['tier', 'special'].includes(ITEMS[i].t) ? pic(i.slice(2), ITEMS[i].n) : null);

// ------------------------------------------------------------ item sheet
const trail = [], FIXED = ['keepsake_chest', 'trading_post', 'bottomless_chest']; // no more slots in a better grade
const needs = r => [...(r.boards ? [['s:oak_boards', r.boards]] : []), ...r.need];
const label = i => i === 's:oak_boards' ? 'Boards of one wood' : ITEMS[i].n;
function recipeHtml(r) {
  const [title, how] = HOW[r.how];
  const need = r.grid ? `<div class="craft"><div class="cells">${r.grid.map(c => c ? `<button type="button" data-i="${c}" title="${esc(ITEMS[c].n)}" aria-label="${esc(ITEMS[c].n)}">${icon(c)}</button>` : '<span></span>').join('')}</div><span class="arrow" aria-hidden="true">→</span><span style="--s:52px">${icon(r.out)}</span></div>`
    : r.how === 'saw' ? `<div class="need"><span><b>1</b> ${esc(logName(r.out.slice(2, -7)))}</span></div>` : `<div class="need">${needs(r).map(([i, n]) => `<span><b>${n}</b> ${link(i, label(i))}</span>`).join('')}</div>`;
  return `<div class="rec"><h3>${esc(title)}</h3>${need}<p>${esc(how)}${r.n > 1 && r.how !== 'saw' ? ` Makes ${r.n}.` : ''}${r.graded ? ' Comes out Rough, Fine or Masterwork.' : ''}</p></div>`;
}
const logName = w => w === 'bamboo' ? 'Block of Bamboo' : w === 'crimson' || w === 'warped' ? woodName(w) + ' Stem' : woodName(w) + ' Log';
function sizes(i) {
  const s = i.slice(2); if (ITEMS[i].t === 'special') return SPECIAL[s] ? `<p><b>${SPECIAL[s]} slots</b>${FIXED.includes(s) ? '' : `, ${SPECIAL[s] + 9} when Fine and ${SPECIAL[s] + 18} as Masterwork`}.</p>` : '';
  if (ITEMS[i].t !== 'tier') return '';
  const [t, k] = [TIER.indexOf(s.split('_')[0]), s.split('_')[1]];
  return `<p><b>${amount(k, t, 0)}</b>${k === 'rack' ? '' : `. Fine: ${num(size(k, t, 1))}, Masterwork: ${num(size(k, t, 2))}`}. Room for ${t + 2} modules.</p>`;
}
function sheet(i, push = true) {
  const o = ITEMS[i], made = RECIPES.filter(r => r.out === i), board = i.endsWith('_boards');
  const uses = board ? [] : [...new Set(RECIPES.filter(r => r.out !== i && (r.need.some(x => x[0] === i) || r.grid?.includes(i))).map(r => r.out))], p = itemPic(i);
  if (!$('#sheet').open) trail.length = 0;
  if (push) trail.push(i);
  $('#sheetBody').innerHTML = `<div class="top">${icon(i)}<div><h2 id="sheetName">${esc(o.n)}</h2>${o.t === 'mc' ? '<span class="note">From Minecraft</span>' : o.t === 'module' ? '<span class="note">Module</span>' : ''}</div></div>
    ${p ? show('sheet', [p]) : ''}<p>${esc(o.h || o.d || '')}</p>${sizes(i)}
    ${o.g ? `<div class="mod"><div class="in"><ul>${o.g.map((g, q) => `<li class="has g${q}"><span><b class="g${q}">${QUAL[q]}:</b> ${esc(g)}</span></li>`).join('')}</ul></div></div><p style="margin-top:12px">${fits(i)}</p>` : ''}
    ${made.map(recipeHtml).join('')}
    ${board ? '<p class="note">All 13 kinds of boards work the same. The container shows the wood you pick.</p>' : ''}
    ${uses.length ? `<h3>Used to make</h3><div class="uses">${uses.map(u => `<button type="button" data-i="${u}" title="${esc(ITEMS[u].n)}" aria-label="${esc(ITEMS[u].n)}">${icon(u)}</button>`).join('')}</div>` : ''}`;
  $('#back').style.visibility = trail.length > 1 ? 'visible' : 'hidden';
  if (!$('#sheet').open) $('#sheet').showModal();
  $('#sheet').scrollTop = 0;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-i]'), l = e.target.closest('[data-l]');
  if (b) { e.preventDefault(); sheet(b.dataset.i); } else if (l) { at = { l: lists[l.dataset.l], n: +l.dataset.n }; shot(); }
});
$('#back').onclick = () => { trail.pop(); sheet(trail.at(-1), false); };
$('#close').onclick = () => $('#sheet').close();
for (const d of ['#sheet', '#shot']) $(d).addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

// ------------------------------------------------------------ what a thing costs, down to what you gather
const main = i => RECIPES.find(r => r.out === i && r.how !== 'saw');
const depths = {}, depth = i => depths[i] ??= main(i) ? 1 + Math.max(0, ...main(i).need.map(x => depth(x[0]))) : 0;
function cost(wanted, wood) {
  const need = new Map(), add = (i, n) => need.set(i, (need.get(i) || 0) + n), steps = []; let boards = 0;
  wanted.forEach(([i, n]) => add(i, n));
  for (;;) {
    const i = [...need.keys()].filter(k => depth(k) > 0).sort((a, b) => depth(b) - depth(a))[0]; if (!i) break;
    const r = main(i), n = need.get(i), times = Math.ceil(n / r.n); need.delete(i);
    r.need.forEach(([k, c]) => add(k, c * times)); boards += r.boards * times;
    (r.grid || []).filter(Boolean).forEach(k => k === 's:oak_boards' ? boards++ : add(k, 1));
    steps.push({ i, n: times * r.n, how: r.how, d: r.grid ? 0 : depth(i) });
  }
  return { raw: need, steps: steps.sort((a, b) => a.d - b.d), boards, logs: Math.ceil(boards / 6) };
}

// ------------------------------------------------------------ container picker
const P = Object.assign({ kind: 'chest', tier: 1, grade: 0, wood: 'oak', stations: false, have: [] }, store('pick') || {});
const isSpecial = k => k in SPECIAL;
const size = (k, t, q) => isSpecial(k) ? SPECIAL[k] + (FIXED.includes(k) ? 0 : 9 * q) : k === 'rack' ? KINDS.rack[2][t] : k === 'chest' ? KINDS.chest[2][t] + 9 * q : k === 'double' ? KINDS.double[2][t] + 18 * q : KINDS[k][2][t] * (1 + q / 4);
const amount = (k, t, q) => `${num(size(k, t, q))} ${isSpecial(k) ? 'slots' : KINDS[k][1]}`;
const fits = i => ITEMS[i].on.length === 5 ? 'Fits on every container with tiers.' : `Fits on: ${ITEMS[i].on.map(k => KINDS[k][0].toLowerCase()).join(', ')}.`;
const EXTRA = { travel_chest: 'keeps its items when you break it', strongbox: 'opens only for you', display_chest: 'shows the first 12 stacks', gathering_chest: 'pulls in items from 6 blocks around', guard_chest: 'shoots arrows at monsters', keepsake_chest: 'waits with your things when you die', armory_chest: 'holds and mends whole sets of gear', builders_chest: 'each for eight stacks of blocks', harvest_chest: 'harvests, replants and fishes', feeding_chest: 'feeds the animals around it', memory_chest: 'remembers how it was packed', trading_post: 'for trades and parcels', aging_chest: 'ripens what lies in it', living_chest: 'when it is fully grown', puzzle_chest: 'opens for your secret order', walking_chest: 'follows you on its own legs', bottomless_chest: 'a room of 9 by 9 by 9 blocks inside' };
if (!(P.kind in KINDS) && !isSpecial(P.kind)) P.kind = 'chest';
function build() {
  const sp = isSpecial(P.kind), t = sp ? 0 : P.tier, name = sp ? ITEMS['s:' + P.kind].n : `${TN[t]} ${KN[P.kind]}`;
  const p = woodPic(P.wood, sp ? 'special' : P.kind, sp ? SP.indexOf(P.kind) : t, name);
  $('#view').style.cssText = cell(p); $('#view').setAttribute('aria-label', `${name}, ${p.say}`);
  $('#tierRow').hidden = sp;
  const mods = (t + 2 + (P.grade === 2 ? 1 : 0)) * (P.kind === 'double' ? 2 : 1);
  $('#stats').innerHTML = `<b>${esc(name)}</b><br>${size(P.kind, t, P.grade) ? `<b>${num(size(P.kind, t, P.grade))}</b> ${sp ? 'slots' : KINDS[P.kind][1]}, ` : ''}${sp ? EXTRA[P.kind] : `room for <b>${mods}</b> modules`}`;
  const base = P.kind === 'double' ? 'chest' : P.kind, n = P.kind === 'double' ? 2 : 1;
  const want = [[sp ? 's:' + P.kind : `s:${TIER[t]}_${base}`, n]]; if (P.stations) want.push(['s:sawhorse', 1], ['s:joiners_bench', 1]);
  const c = cost(want), log = logName(P.wood);
  $('#listFor').textContent = `For one ${name} in ${p.say}, from scratch.${P.kind === 'double' ? ' That is two chests side by side.' : ''}`;
  $('#raw').innerHTML = `<label><input type="checkbox" data-h="log" ${P.have.includes('log') ? 'checked' : ''}><b>${c.logs}</b><span class="it" style="text-decoration:none">${icon('oak_log')}<span>${esc(log)}${c.logs > 1 && !/Block/.test(log) ? 's' : ''}</span></span></label>` + [...c.raw].sort((a, b) => b[1] - a[1]).map(([i, k]) => `<label><input type="checkbox" data-h="${i}" ${P.have.includes(i) ? 'checked' : ''}><b>${k}</b>${link(i)}</label>`).join('');
  const verb = { craft: 'Craft', bench: 'Make', kit: 'Use the kit to get' };
  const early = c.steps.filter(s => s.how === 'craft'), late = c.steps.filter(s => s.how !== 'craft'), li = s => `<li>${verb[s.how]} ${s.n > 1 ? s.n + ' × ' : ''}${link(s.i)}</li>`;
  $('#order').innerHTML = early.filter(s => s.i === 's:sawhorse').map(li).join('') + `<li>Saw ${many(c.logs, 'log')} for ${c.boards} ${link(`s:${P.wood}_boards`)}</li>` + early.filter(s => s.i !== 's:sawhorse').map(li).join('') + late.map(li).join('');
  store('pick', P);
}
seg($('#kind'), [...Object.entries(KINDS).map(([k, v]) => [k, v[0]]), ...SP.map(s => [s, ITEMS['s:' + s].n])], () => P.kind, v => { P.kind = v; build(); });
seg($('#tier'), TN.map((n, i) => [i, n]), () => P.tier, v => { P.tier = +v; build(); });
seg($('#grade'), QUAL.map((n, i) => [i, n]), () => P.grade, v => { P.grade = +v; build(); });
seg($('#wood'), woodButtons, () => P.wood, v => { P.wood = v; build(); });
$('#withStations').checked = P.stations; $('#withStations').onchange = e => { P.stations = e.target.checked; build(); };
$('#raw').addEventListener('change', e => { const i = e.target.dataset.h; P.have = e.target.checked ? [...P.have, i] : P.have.filter(x => x !== i); store('pick', P); });
build();

// ------------------------------------------------------------ films
// What has not been filmed or photographed yet stays out of the page.
if (!HAVE_FILMS.length) { $('#videos').remove(); $('nav a[href="#videos"]').remove(); }
const films = $('#films') || document.createElement('div');
films.innerHTML = FILMS.filter(f => HAVE_FILMS.includes(f[0])).map(([f, t, d]) => `<figure><video src="films/${f}.mp4" poster="films/${f}.webp" width="1280" height="720" controls muted loop playsinline preload="none" aria-label="${esc(t)}"></video><h3>${esc(t)}</h3><p>${esc(d)}</p></figure>`).join('');
films.addEventListener('play', e => $$('#films video').forEach(v => v !== e.target && v.pause()), true);

// ------------------------------------------------------------ first steps
const done = new Set(store('steps') || []);
$('#steps').innerHTML = STEPS.map(([t, d, its], i) => `<li><input type="checkbox" id="st${i}" ${done.has(i) ? 'checked' : ''}><div><label for="st${i}">${esc(t)}</label><p>${esc(d)}</p><div class="its">${its.map(x => link(x)).join('')}</div></div></li>`).join('');
function steps() { $$('#steps li').forEach((l, i) => l.classList.toggle('done', done.has(i))); $('#stepBar').style.width = done.size / STEPS.length * 100 + '%'; const next = STEPS.findIndex((_, i) => !done.has(i)); $('#stepSay').textContent = next < 0 ? 'All done. You have a tidy storeroom.' : `${done.size} of ${STEPS.length} done. Next: ${STEPS[next][0][0].toLowerCase() + STEPS[next][0].slice(1)}.`; }
$('#steps').onchange = e => { const i = +e.target.id.slice(2); e.target.checked ? done.add(i) : done.delete(i); store('steps', [...done]); steps(); };
steps();

// ------------------------------------------------------------ goals
$('#goalSay').textContent = `See all ${GOALS.length} goals`;
$('#goals').innerHTML = GOALS.map(([i, t, d]) => `<div>${link(i, t)}<p>${esc(d)}</p></div>`).join('');

// ------------------------------------------------------------ containers, special chests, stations, storeroom
$('#tierTable').innerHTML = `<tr><th></th>${TN.map((n, t) => `<th class="t${t}">${n}</th>`).join('')}</tr>` + Object.keys(KINDS).map(k => `<tr><td>${KINDS[k][0]}<br><span class="note">${KINDS[k][1]}</span></td>${T4.map(t => `<td><b>${num(KINDS[k][2][t])}</b></td>`).join('')}</tr>`).join('') + `<tr><td>Modules</td>${T4.map(t => `<td><b>${t + 2}</b></td>`).join('')}</tr>`;
const thing = (key, title, text, pics, links) => `<div class="thing"><div>${pics.length > 1 ? `<div class="row${pics.length % 2 || pics.length === 6 ? 3 : 4}">${show(key, pics)}</div>` : show(key, pics)}</div><div><h3>${esc(title)}</h3><p>${esc(text)}</p>${links.map(i => link(i, 'See how it is made')).join('')}</div></div>`;
$('#kindCards').innerHTML = ['chest', 'crate', 'drawers', 'cask', 'rack'].map(k => thing('kind_' + k, KINDS[k][0], ITEMS[`s:basic_${k}`].d, T4.map(t => pic(`${TIER[t]}_${k}`, TN[t], amount(k, t, 0).replace(/ (of|in) .*/, ''))), [`s:basic_${k}`])).join('') + thing('kind_double', 'Double chest', 'Two chests of the same tier side by side, with one lid and one menu.', T4.map(t => pic(`${TIER[t]}_chest_double`, TN[t], `${KINDS.double[2][t]} slots`)), []);
$('#labelPics').innerHTML = show('labels', labels);
$('#colourPics').innerHTML = show('colours', [{ ...pic('colour_crates', 'Crates in every colour'), w: 1110, h: 320 }, { ...pic('colour_drawers', 'Drawers in every colour'), w: 1110, h: 320 }]);
$('#rackPics').innerHTML = show('racks', [{ ...pic('rack_game', 'Grandmaster Show Rack', '20 places'), h: 823 }, { ...pic('rack_name', 'The one you point at', 'It comes forward and says its name'), h: 566 }]);
$('#kitPics').innerHTML = show('kits', [pic('kit_before', 'Before', 'Basic Chest'), pic('kit_after', 'After', 'Reinforced Chest')]);
$('#specialCards').innerHTML = SP.map(s => { const [room, more] = SPECIAL_SAY[s] || ['1 block', ''], menu = MENUS['Special chests'].filter(m => m[0] === s && MENU_SIZE[s]).map(menuPic);
  return `<div id="sp-${s}">` + thing('sp_' + s, ITEMS['s:' + s].n, [ITEMS['s:' + s].d, more, SPECIAL[s] ? `It has ${SPECIAL[s]} slots${FIXED.includes(s) || s === 'living_chest' ? '' : ', and more when it comes out better'}.` : '', `Room it takes: ${room}.`].filter(Boolean).join(' '), [pic(s, ITEMS['s:' + s].n, SPECIAL[s] ? `${SPECIAL[s]} slots` : 'A room inside'), ...menu.map(m => ({ ...m, name: 'Its menu', say: '' }))], ['s:' + s]) + '</div>'; }).join('');
$('#specialJump').innerHTML = SP.map(s => `<button type="button" data-s="${s}">${esc(ITEMS['s:' + s].n)}</button>`).join('');
$('#specialJump').onclick = e => { const b = e.target.closest('button'); if (b) $('#sp-' + b.dataset.s).scrollIntoView(); };
const place = l => l.map(([id, title, text, ps]) => thing('th_' + id, title, text, ps.map(([f, c]) => pic(f, c)), ['s:' + id])).join('');
$('#roomCards').innerHTML = place(ROOM);

const ID = 's:', stepPic = (file, t) => `<img src="${file}.webp" alt="${esc(t)}" width="4" height="3" loading="lazy">`;
// ------------------------------------------------------------ stations step by step, and what is new (stations.js)
const lines = l => `<ul>${l.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
const stationShow = s => s.film ? `<video src="films/${s.film}.mp4" poster="films/${s.film}.webp" width="960" height="540" autoplay muted loop playsinline preload="metadata" aria-label="${esc(s.name)} at work"></video><p class="note">From the game. Tap it to pause.</p>` : `<img src="img/${s.pic}.webp" alt="${esc(s.name)}" width="960" height="720" loading="lazy"><p class="note">${s.shown ? 'From the game.' : 'Drawn from its model. A film from the game comes here next.'}</p>`;
$('#howTo').innerHTML = HOWTO.map(s => `<article class="how" id="how-${s.id}"><h3>${esc(s.name)}</h3><p>${esc(s.say)}</p><div class="work"><div class="show">${stationShow(s)}<p><b>Size:</b> ${esc(s.size)}</p>${ITEMS[ID + s.id] ? link(ID + s.id, 'See how it is made') : ''}</div><ol>${s.steps.map(([t, say], n) => `<li><b><i>${n + 1}.</i> ${esc(t)}</b><p>${esc(say)}</p></li>`).join('')}</ol></div><h4>Good to know</h4>${lines(s.tips)}</article>`).join('');
$('#howTo').addEventListener('click', e => { const v = e.target.closest('video'); if (v) v.paused ? v.play() : v.pause(); });
if (matchMedia('(prefers-reduced-motion: reduce)').matches) $$('#howTo video').forEach(v => { v.autoplay = false; v.controls = true; v.pause(); });
$('#nextAll').innerHTML = lines(ALL_STATIONS);
$('#inside').innerHTML = INSIDE.map(([p, t, say, i]) => `<div>${stepPic(p, t)}${link(i, t)}<p>${esc(say)}</p></div>`).join('');
$('#newList').innerHTML = NEWS.map(([v, l]) => `<h3 class="ver">${esc(v)}</h3><div class="coming">${l.map(([t, say]) => `<div><h4>${esc(t)}</h4><p>${esc(say)}</p></div>`).join('')}</div>`).join('');


// ------------------------------------------------------------ chances: the same sums as in the mod
const O = Object.assign({ strap: 0, thread: 0, done: 0 }, store('odds') || {}), MASTERY = 30;
const odds = () => { const s = Math.min(1, O.done / MASTERY), r = Math.round(60 * (1 - .8 * s) * (O.strap ? .6 : 1) * (O.thread ? .6 : 1)), m = Math.round(5 + 25 * s) + 20 * O.strap + 20 * O.thread; return [r, 100 - r - m, m]; };
let made = [0, 0, 0];
function chances(got) {
  const c = odds(); store('odds', O);
  $('#oddsBar').innerHTML = c.map((n, q) => `<i class="q${q}" style="width:${n}%"></i>`).join('');
  $('#gradeCards').innerHTML = c.map((n, q) => `<div class="${q === got ? 'on' : ''}"><b class="g${q}">${QUAL[q]}</b><span class="pc">${n}%</span></div>`).join('');
  $('#practice').value = O.done; $('#practiceSay').textContent = O.done >= MASTERY ? '30, as good as it gets' : O.done;
  $('#makeSay').textContent = got == null ? 'Press the button to try your luck. Each try counts as practice, like in the game.' : `${QUAL[got]}! So far: ${made.map((n, q) => `${n} ${QUAL[q]}`).join(', ')}.`;
}
for (const k of ['strap', 'thread']) seg($('#' + k), [[0, 'Without'], [1, 'With one']], () => O[k], v => { O[k] = +v; made = [0, 0, 0]; chances(); });
$('#practice').oninput = e => { O.done = +e.target.value; made = [0, 0, 0]; chances(); };
$('#make').onclick = () => { const c = odds(), roll = Math.random() * 100, q = roll < c[0] ? 0 : roll < c[0] + c[1] ? 1 : 2; made[q]++; O.done = Math.min(MASTERY, O.done + 1); chances(q); };
chances();

// ------------------------------------------------------------ desk menu
let dot = 0;
if (!MENU_SIZE.desk) $('.screen').outerHTML = `<div class="spots">${DESK_SPOTS.map(d => `<div><h4>${esc(d[2])}</h4><p>${esc(d[3])}</p></div>`).join('')}</div>`;
else {
$('#dots').innerHTML = DESK_SPOTS.map(([x, y, t], i) => `<button type="button" data-d="${i}" style="left:${x}%;top:${y}%" aria-label="${esc(t)}"></button>`).join('');
const dots = () => { $$('#dots button').forEach((b, i) => b.setAttribute('aria-pressed', i === dot)); $('#dotSay').innerHTML = `<h3>${esc(DESK_SPOTS[dot][2])}</h3><p>${esc(DESK_SPOTS[dot][3])}</p><button type="button" class="btn small" id="dotNext">Next part</button>`; $('#dotNext').onclick = () => { dot = (dot + 1) % DESK_SPOTS.length; dots(); $('#dotNext').focus(); }; };
$('#dots').onclick = e => { const b = e.target.closest('button'); if (b) { dot = +b.dataset.d; dots(); } }; dots();
}

// ------------------------------------------------------------ modules
let mf = 'all';
for (const k in MENUS) { MENUS[k] = MENUS[k].filter(m => MENU_SIZE[m[0]]); if (!MENUS[k].length) delete MENUS[k]; }
for (const k in MODMENU) if (!MODMENU[k].every(m => MENU_SIZE[m])) delete MODMENU[k];
const menuSay = m => Object.values(MENUS).flat().find(x => x[0] === m);
function mods() {
  const q = $('#mq').value.trim().toLowerCase();
  const l = of('module').filter(i => (mf === 'all' || ITEMS[i].on.includes(mf)) && (!q || [ITEMS[i].n, ITEMS[i].d, ITEMS[i].h, ...ITEMS[i].g].join(' ').toLowerCase().includes(q)));
  $('#mSay').textContent = l.length ? `${many(l.length, 'module')}. The pictures show each one in the front of a reinforced crate.` : 'No module matches. Try a shorter word, or choose All.';
  const pics = l.map(i => PICTURE[i]), html = show('mods', pics); const t = document.createElement('template'); t.innerHTML = html;
  $('#mods').innerHTML = l.map((i, n) => { const m = MODMENU[i.slice(2, -7)], b = t.content.children[n]; b.lastElementChild.remove(); if (m) lists['mm_' + i] = m.map(x => menuPic(menuSay(x)));
    return `<div class="mod">${b.outerHTML}<div class="in">${link(i, ITEMS[i].n.replace(/ Module$/, ''))}<p>${esc(ITEMS[i].h)}</p><ul>${ITEMS[i].g.map((g, k) => `<li class="has g${k}"><span><b class="g${k}">${QUAL[k]}:</b> ${esc(g)}</span></li>`).join('')}</ul><p class="tip">${fits(i)}</p>${m ? `<button type="button" class="btn small mb" data-l="mm_${i}" data-n="0">See its ${m.length > 1 ? 'menus' : 'menu'}</button>` : ''}</div></div>`; }).join('');
}
seg($('#mfor'), [['all', 'All'], ...['chest', 'crate', 'drawers', 'cask', 'rack'].map(k => [k, KINDS[k][0]])], () => mf, v => { mf = v; mods(); });
$('#mq').oninput = mods; mods();

// ------------------------------------------------------------ menus and all pictures
let ml = 0;
const menuLook = () => { const [id, name, say] = MENU_LOOKS[ml]; $('#menuLookSay').textContent = say; $('#menuLookPic').innerHTML = MENU_SIZE['look_' + id] ? show('look', [menuPic(['look_' + id, name])]) : ''; };
seg($('#menuLook'), MENU_LOOKS.map((l, i) => [i, l[1]]), () => ml, v => { ml = +v; menuLook(); }); menuLook();
let mg = 'Chests';
const menus = () => $('#menuPics').innerHTML = show('menus', MENUS[mg].map(menuPic));
seg($('#menuGroup'), Object.keys(MENUS).map(k => [k, k]), () => mg, v => { mg = v; menus(); }); menus();
let pg = 'c', pw = 'oak';
const GROUPS = {
  c: ['Containers', () => containerPics(pw)], w: ['Woods', () => WOODS.map(([w, n]) => pic('wood_' + w, n, 'Chest, crate, drawers, cask and Master Chest'))], l: ['Labels', () => labels],
  s: ['Stations and storeroom', () => thingPics([...STATIONS, ...ROOM])], m: ['Modules', () => modPics], g: ['Menus', () => Object.values(MENUS).flat().map(menuPic)],
};
const pictures = () => { const l = GROUPS[pg][1](); $('#picWood').hidden = pg !== 'c'; $('#picSay').textContent = `${many(l.length, 'picture')}. Tap one to see it large.`; $('#picGrid').innerHTML = show('all', l); };
seg($('#picGroup'), Object.entries(GROUPS).map(([k, v]) => [k, v[0]]), () => pg, v => { pg = v; pictures(); });
seg($('#picWood'), woodButtons, () => pw, v => { pw = v; pictures(); }); pictures();

// ------------------------------------------------------------ settings
let sp = 0;
const setting = () => {
  const [page, name, who, list] = SETTINGS[sp];
  $('#setSay').innerHTML = `<h3>${esc(name)}</h3><p class="note">${esc(who)}</p><dl>${list.map(([n, d]) => `<dt>${esc(n)}</dt><dd>${esc(d)}</dd>`).join('')}</dl>`;
  $('#setPic').innerHTML = MENU_SIZE['set_' + page] ? show('setting', [menuPic(['set_' + page, 'Settings: ' + name])]) : '';
};
seg($('#setPage'), SETTINGS.map((s, i) => [i, s[1]]), () => sp, v => { sp = +v; setting(); }); setting();

// ------------------------------------------------------------ all items
const CATS = { all: 'All', station: 'Stations', part: 'Materials', tier: 'Containers', special: 'Special chests', kit: 'Upgrade kits', room: 'Storeroom', food: 'Food and drink', module: 'Modules' };
let cat = 'all';
function grid() {
  const q = $('#iq').value.trim().toLowerCase(), order = Object.keys(CATS);
  const l = Object.keys(ITEMS).filter(i => ITEMS[i].t !== 'mc' && (cat === 'all' || ITEMS[i].t === cat) && (!q || [ITEMS[i].n, ITEMS[i].d || '', ...RECIPES.filter(r => r.out === i).flatMap(r => r.need.map(x => ITEMS[x[0]].n))].join(' ').toLowerCase().includes(q)));
  l.sort((a, b) => order.indexOf(ITEMS[a].t) - order.indexOf(ITEMS[b].t));
  $('#iSay').textContent = l.length ? `${many(l.length, 'item')}. Tap one for its recipe.` : 'Nothing matches. Try a shorter word, or choose All.';
  $('#grid').innerHTML = l.map(i => `<button type="button" data-i="${i}">${icon(i)}${esc(ITEMS[i].n)}</button>`).join('');
}
const markCat = seg($('#icat'), Object.entries(CATS), () => cat, v => { cat = v; grid(); });
$('#iq').oninput = grid; grid();
$('#find').onclick = () => { cat = 'all'; markCat(); grid(); $('#items').scrollIntoView(); $('#iq').focus({ preventScroll: true }); };

// ------------------------------------------------------------ chapter links
const links = $$('nav a[href^="#"]'), chapters = links.map(a => $(a.hash));
const spy = () => { let k = 0; chapters.forEach((c, i) => { if (c.getBoundingClientRect().top < 140) k = i; }); links.forEach((a, i) => { if (a.classList.toggle('on', i === k) && spy.k !== k) { const s = a.parentElement; s.scrollLeft = a.offsetLeft - s.clientWidth / 2 + a.clientWidth / 2; } }); spy.k = k; };
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; spy(); }); }, { passive: true });
spy();
}
