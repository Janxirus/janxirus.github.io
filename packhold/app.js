{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('packwright.' + k)); localStorage.setItem('packwright.' + k, JSON.stringify(v)); } catch { return null; } };
const QUAL = ['Rough', 'Fine', 'Masterwork'], STITCH = [0xffffff, 0x70c9ff, 0xffd257];
document.documentElement.style.setProperty('--cols', ICON_COLS);
const icon = i => `<span class="ic" style="background-position:${ITEMS[i].i % ICON_COLS / (ICON_COLS - 1) * 100}% ${Math.floor(ITEMS[i].i / ICON_COLS) / (ICON_ROWS - 1) * 100}%" aria-hidden="true"></span>`;
const link = (i, text) => `<button type="button" class="it" data-i="${i}">${icon(i)}<span>${esc(text || ITEMS[i].n)}</span></button>`;
const many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const of = t => Object.keys(ITEMS).filter(i => ITEMS[i].t === t);
const recipe = id => RECIPES.find(r => r.id === id);
const tierItem = t => t === 'satchel' ? 'p:satchel' : `p:${t}_backpack`;
const seg = (el, opts, get, set) => {
  el.innerHTML = opts.map(([v, t]) => `<button type="button" data-v="${v}">${esc(t)}</button>`).join('');
  const mark = () => [...el.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(get())));
  el.onclick = e => { const b = e.target.closest('button'); if (b) { set(b.dataset.v); mark(); } };
  mark(); return mark;
};
$$('a[data-i]').forEach(a => a.outerHTML = link(a.dataset.i));

// ------------------------------------------------------------ item sheet
const trail = [];
const sizeWord = r => r.size ? r.size[0].toUpperCase() + r.size.slice(1) + ' ' : r.expedition ? 'Expedition ' : '';
function recipeHtml(r) {
  const [title, how] = HOW[r.how];
  const need = r.grid ? `<div class="craft"><div class="cells">${r.grid.map(c => c ? `<button type="button" data-i="${c}" title="${esc(ITEMS[c].n)}" aria-label="${esc(ITEMS[c].n)}">${icon(c)}</button>` : '<span></span>').join('')}</div><span class="arrow" aria-hidden="true">→</span><span style="--s:52px">${icon(r.out)}</span></div>`
    : `<div class="need">${r.need.map(([i, n]) => `<span><b>${n}</b> ${link(i)}</span>`).join('')}${r.thread ? `<span><b>${r.thread}</b> ${link('string')}</span>` : ''}</div>`;
  const gets = r.n > 1 ? ` Makes ${r.n}.` : '';
  return `<div class="rec"><h3>${esc(title)}${r.size || r.expedition ? ': ' + esc(sizeWord(r) + ITEMS[r.out].n) : ''}</h3>${need}<p>${r.any ? 'Any order works. ' : ''}${esc(how)}${gets}${r.keeps ? ' Everything inside stays inside.' : ''}</p></div>`;
}
const RAISE = ['pack', 'pouch', 'module', 'gear', 'data'];
const POUCHES = ['p:ore_pouch', 'p:seed_pouch', 'p:food_pouch', 'p:quiver'];
const bigOn = p => [...ONPOUCH[p.slice(2)], ...ANYPOUCH];
function fitsOn(i) {
  const m = i.slice(2).replace('_module', ''); if (ITEMS[i].t !== 'module') return '';
  const on = ANYPOUCH.includes(m) ? 'any pouch' : POUCHES.filter(p => ONPOUCH[p.slice(2)].includes(m)).map(p => 'the ' + ITEMS[p].n).join(' and ');
  return on ? `<p>Also fits on ${esc(on)}. ${esc(POUCHSAY[m])}</p>` : '';
}
function sheet(i, push = true) {
  const o = ITEMS[i], made = RECIPES.filter(r => r.out === i), uses = [...new Set(RECIPES.filter(r => r.out !== i && (r.need.some(x => x[0] === i) || i === 'string' && r.thread)).map(r => r.out))];
  if (!$('#sheet').open) trail.length = 0;
  if (push) trail.push(i);
  const sells = TRADES.filter(t => t[2][0] === i), buys = TRADES.filter(t => t[1].some(x => x[0] === i) && i !== 'emerald');
  $('#sheetBody').innerHTML = `<div class="top">${icon(i)}<div><h2 id="sheetName">${esc(o.n)}</h2>${o.fam ? `<span class="note">${FAMSHAPE[o.fam]} ${FAMNAME[o.fam]} module</span>` : o.t === 'mc' ? '<span class="note">From Minecraft</span>' : ''}</div></div>
    ${o.d ? `<p>${esc(o.d)}.</p>` : ''}${o.g ? `<div class="mod" style="--f:${FAMILY[o.fam]}"><ul>${o.g.map((g, q) => `<li class="has g${q}"><span><b class="g${q}">${QUAL[q]}:</b> ${esc(ITEMS[i].g[q])}</span></li>`).join('')}</ul></div>` : ''}
    ${TIPS[i] ? `<p style="margin-top:12px">${esc(TIPS[i])}</p>` : ''}
    ${picsOf(i).length ? `<div class="pics small">${picsOf(i).slice(0, 4).map(([p, k]) => thumb(p, k)).join('')}</div>` : ''}
    ${made.map(recipeHtml).join('')}
    ${o.t === 'pouch' && i !== 'p:ore_pouch' ? '<p class="note">To make it bigger: add 1 panel and 2 string for Medium, then 2 panels, a copper buckle and 4 string for Large.</p>' : ''}
    ${fitsOn(i)}${RAISE.includes(o.t) ? '<p class="note">Not happy with the grade? <a href="#raise" class="go">Raise it at the bench.</a></p>' : ''}
    ${sells.map(t => `<p>An Outfitter at level ${t[0]} sells ${t[2][1] > 1 ? t[2][1] + ' of them' : 'one'} for ${t[1].map(x => many(x[1], ITEMS[x[0]].n.toLowerCase())).join(' and ')}.</p>`).join('')}
    ${buys.map(t => `<p>An Outfitter at level ${t[0]} takes ${t[1].find(x => x[0] === i)[1]} of these for ${many(t[2][1], ITEMS[t[2][0]].n.toLowerCase())}.</p>`).join('')}
    ${uses.length ? `<h3>Used to make</h3><div class="uses">${uses.map(u => `<button type="button" data-i="${u}" title="${esc(ITEMS[u].n)}" aria-label="${esc(ITEMS[u].n)}">${icon(u)}</button>`).join('')}</div>` : ''}`;
  $('#back').style.visibility = trail.length > 1 ? 'visible' : 'hidden';
  if (!$('#sheet').open) $('#sheet').showModal();
  $('#sheet').scrollTop = 0;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-i]');
  if (b) { e.preventDefault(); sheet(b.dataset.i); }
});
$('#back').onclick = () => { trail.pop(); sheet(trail.at(-1), false); };
$('#close').onclick = () => $('#sheet').close();
$('#sheetBody').addEventListener('click', e => { if (e.target.closest('a.go')) $('#sheet').close(); });
for (const d of ['#sheet', '#picker', '#viewer']) $(d).addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

// ------------------------------------------------------------ what a pack costs
const MAIN = { 'p:leather_panel': 'leather_panel', 'p:basic_backpack': 'basic_backpack', 'p:ore_pouch': 'ore_pouch', 'p:seed_pouch': 'seed_pouch', 'p:food_pouch': 'food_pouch', 'p:quiver': 'quiver' };
const mainRecipe = i => i.startsWith('p:') ? recipe(MAIN[i] || i.slice(2)) : null;
const depths = {};
const depth = i => { if (i in depths) return depths[i]; const r = mainRecipe(i); return depths[i] = r ? 1 + Math.max(...r.need.map(x => depth(x[0]))) : 0; };
function cost(wanted, extra) {
  // wanted: items to make. extra: bench jobs that change an item (a frame, a pouch size), as {need, thread, text}.
  const need = new Map(), add = (i, n) => need.set(i, (need.get(i) || 0) + n), steps = [];
  wanted.forEach(([i, n]) => add(i, n));
  extra.forEach(x => { x.need.forEach(([i, n]) => add(i, n)); if (x.thread) add('string', x.thread); });
  for (;;) {
    const i = [...need.keys()].filter(k => depth(k) > 0).sort((a, b) => depth(b) - depth(a))[0];
    if (!i) break;
    const r = mainRecipe(i), n = need.get(i), times = Math.ceil(n / r.n); need.delete(i);
    r.need.forEach(([k, c]) => add(k, c * times)); if (r.thread) add('string', r.thread * times);
    steps.push({ i, n: times * r.n, how: r.how, d: depth(i) });
  }
  return { raw: need, steps: steps.sort((a, b) => a.d - b.d) };
}

// ------------------------------------------------------------ pack builder
const DYES = { White: 0xF9FFFE, 'Light gray': 0x9D9D97, Gray: 0x474F52, Black: 0x1D1D21, Brown: 0x835432, Red: 0xB02E26, Orange: 0xF9801D, Yellow: 0xFED83D, Lime: 0x80C71F, Green: 0x5E7C16, Cyan: 0x169C9C, 'Light blue': 0x3AB3DA, Blue: 0x3C44AA, Purple: 0x8932B8, Magenta: 0xC74EBD, Pink: 0xF38BAA };
const P = Object.assign({ style: 'traveller', tier: 'reinforced', grade: 2, frame: false, dye: null, thread: null, age: 0, patches: ['dragon_patch'], flag: false, sockets: [{ id: 'p:ore_pouch', size: 1 }, { id: 'p:water_tank' }, { id: 'p:pack_lantern' }, { id: 'p:magnet_module' }, null], stations: false, have: [], off: [] }, store('pack') || {});
P.sockets = P.sockets.map(s => s && ITEMS[s.id] ? s : null);
if (!TIERS[P.tier]) P.tier = 'reinforced';
const SIZES = ['Small', 'Medium', 'Large'], sockCount = () => TIERS[P.tier][2] + (P.frame && P.tier !== 'satchel' ? 1 : 0);
const bigPack = () => !['satchel', 'basic'].includes(P.tier);
const patina = h => { const f = 1 - (1 - Math.min(1, h / 10)) ** 2; const c = (a) => Math.round(255 + (a - 255) * f); return c(158) << 16 | c(120) << 8 | c(92); };
const isMod = i => ITEMS[i].t === 'module';

function shown() {
  const n = sockCount();
  return { ...P, age: patina(P.age), frame: P.frame && P.tier !== 'satchel', sockets: P.sockets.slice(0, n).map(s => s && { id: s.id.slice(2), sewn: isMod(s.id), stitch: STITCH[P.grade], scale: ITEMS[s.id].t === 'pouch' ? [.8, 1, 1.25][s.size] : 1 }) };
}
function build() {
  const t = TIERS[P.tier], open = t[3 + P.grade], n = sockCount(), sat = P.tier === 'satchel';
  P.sockets.forEach(s => { if (s && s.size === 2 && !bigPack()) s.size = 1; });
  $('#stats').innerHTML = `<b>${open}</b> of ${t[0] * 9 * t[1]} slots open, <b>${n}</b> ${n === 1 ? 'socket' : 'sockets'}${t[1] > 1 ? `, ${t[1] === 2 ? 'two' : 'three'} pages` : ''}`;
  $('#frame').checked = P.frame && !sat; $('#frame').disabled = sat;
  $('#frameRow span').textContent = sat ? 'An expedition frame needs a backpack, not a satchel' : 'Expedition frame and bedroll, for one more socket';
  $('#sockets').innerHTML = P.sockets.slice(0, n).map((s, i) => `<div class="sock"><button type="button" data-s="${i}">${s ? icon(s.id) + `<span>${s.size != null ? SIZES[s.size] + ' ' : ''}${esc(ITEMS[s.id].n)}</span>` : '<span class="plus">+</span><span>Empty socket</span>'}</button>${s && s.size != null ? `<button type="button" data-z="${i}" aria-label="Change pouch size">Size</button>` : ''}${s ? `<button type="button" data-x="${i}" aria-label="Empty this socket">Remove</button>` : ''}</div>`).join('');
  $('#ageSay').textContent = `${P.age} (${P.age >= 10 ? 'seasoned' : P.age >= 4 ? 'weathered' : P.age >= 1 ? 'worn in' : 'new'})`; $('#age').value = P.age;
  $('#flag').checked = P.flag;
  const has = P.sockets.slice(0, n).map(s => s && s.id), on = COMBOS.filter(c => c[0].every(i => has.includes(i)));
  $('#combo').innerHTML = on.map(c => `<p><b>${esc(c[1])}:</b> ${esc(c[2])}</p>`).join('');
  $$('#patches button').forEach(b => b.setAttribute('aria-pressed', P.patches.includes(b.dataset.p)));
  $$('#dye button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === String(P.dye)));
  $$('#thread button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === String(P.thread)));

  const want = [[tierItem(P.tier), 1]], extra = [];
  P.patches.forEach(p => want.push(['p:' + p, 1])); if (P.flag) want.push(['p:team_flag', 1]);
  if (P.frame && !sat) extra.push({ need: [['p:expedition_frame', 1], ['white_wool', 1]], thread: 4, i: tierItem(P.tier), text: 'Lash the frame and bedroll on' });
  P.sockets.slice(0, n).forEach(s => {
    if (!s) return;
    if (s.size === 0) { const r = RECIPES.find(r => r.out === s.id && r.size === 'small'); extra.push({ need: r.need, thread: r.thread, i: s.id, text: `Stitch a Small ${ITEMS[s.id].n}` }); }
    else { want.push([s.id, 1]); if (s.size === 2) extra.push({ need: [['p:leather_panel', 2], ['p:copper_buckle', 1]], thread: 4, i: s.id, text: `Let the ${ITEMS[s.id].n} out to Large` }); }
  });
  if (P.dye != null) extra.push({ need: [], dye: 'leather', i: tierItem(P.tier), text: 'Dye the pack at a crafting table' });
  if (P.thread != null) extra.push({ need: [], thread: 2, i: tierItem(P.tier), text: 'Re-thread it at the bench with one dye' });
  if (P.stations) {
    want.push(['p:outfitters_bench', 1]);
    const c = cost(want, extra).steps.map(s => s.i);
    if (c.includes('p:tanned_leather')) want.push(['p:tanning_rack', 1]);
    if (c.includes('p:gilded_thread')) want.push(['p:spinning_wheel', 1]);
  }
  const c = cost(want, extra), dyes = Object.entries(DYES), dn = v => dyes.find(d => d[1] === v)?.[0].toLowerCase();
  $('#raw').innerHTML = [...c.raw].sort((a, b) => b[1] - a[1]).map(([i, k]) => `<label><input type="checkbox" data-h="${i}" ${P.have.includes(i) ? 'checked' : ''}><b>${k}</b>${link(i)}</label>`).join('');
  const dye = [P.dye != null && `1 ${dn(P.dye)} dye for the leather`, P.thread != null && `1 ${dn(P.thread)} dye for the thread`].filter(Boolean);
  $('#rawNote').textContent = (dye.length ? 'Also ' + dye.join(' and ') + '. ' : '') + 'Panels are counted from plain leather, 3 for every 2 panels. Tanned panels work too and give better chances.' + (c.raw.has('oak_log') ? ' Bark comes from stripping logs with any axe, and you keep the logs.' : '');
  const verb = { craft: 'Craft', cut: 'Cut', stitch: 'Stitch', bench: 'Embroider', buckle: 'Make', strip: 'Strip', tan: 'Tan', spin: 'Spin' };
  const rank = s => ITEMS[s.i].t === 'station' ? -1 : s.d;
  $('#order').innerHTML = c.steps.sort((a, b) => rank(a) - rank(b)).map(s => `<li>${s.how === 'strip' ? `Strip ${many(s.n, 'log')} for` : ITEMS[s.i].t === 'flag' ? 'Make' : verb[s.how]} ${s.n > 1 ? s.n + ' × ' : ''}${link(s.i)}</li>`).join('') + extra.map(x => `<li>${esc(x.text)} ${icon(x.i)}</li>`).join('');
  store('pack', P); Pack3D.show(shown()).catch(() => {}); wheel();
}
seg($('#tier'), [['satchel', 'Satchel'], ['basic', 'Basic'], ['reinforced', 'Reinforced'], ['gilded', 'Gilded'], ['master', 'Master'], ['grandmaster', 'Grandmaster']], () => P.tier, v => { P.tier = v; build(); });
const markGrade = seg($('#grade'), QUAL.map((q, i) => [i, q]), () => P.grade, v => { P.grade = +v; build(); });
const LOOKS = [['traveller', 'Traveller', 'Brown hide, stained canvas and rope. This is how the mod looks when you install it.'], ['northman', 'Northman', 'Grey wool, near-black leather and blue cloth.'], ['pilgrim', 'Pilgrim', 'Pale linen, tan leather and ochre cloth.']];
const looks = ['#look', '#style2'].map(k => seg($(k), LOOKS, () => P.style, v => { P.style = v; build(); looks.forEach(f => f()); if (k === '#style2') styleSay(); }));
const styleSay = () => { const l = LOOKS.find(l => l[0] === P.style); $('#styleSay').textContent = `${l[2]} Your pack at the top now shows this style.`; };
styleSay();
$('#frame').onchange = e => { P.frame = e.target.checked; build(); };
$('#flag').onchange = e => { P.flag = e.target.checked; build(); };
$('#stations').checked = P.stations; $('#stations').onchange = e => { P.stations = e.target.checked; build(); };
$('#age').oninput = e => { P.age = +e.target.value; build(); };
for (const k of ['dye', 'thread']) {
  $('#' + k).innerHTML = `<button type="button" class="none" data-c="null" title="None" aria-label="None"></button>` + Object.entries(DYES).map(([n, c]) => `<button type="button" data-c="${c}" title="${n}" aria-label="${n}" style="background:#${c.toString(16).padStart(6, '0')}"></button>`).join('');
  $('#' + k).onclick = e => { const b = e.target.closest('button'); if (b) { P[k] = b.dataset.c === 'null' ? null : +b.dataset.c; build(); } };
}
$('#patches').innerHTML = of('patch').map(i => `<button type="button" data-p="${i.slice(2)}" title="${esc(ITEMS[i].n)}" aria-label="${esc(ITEMS[i].n)}">${icon(i)}</button>`).join('');
$('#patches').onclick = e => { const b = e.target.closest('button'); if (!b) return; const p = b.dataset.p; P.patches = P.patches.includes(p) ? P.patches.filter(x => x !== p) : [...P.patches, p].slice(-4); build(); Pack3D.turn(.35); };
$('#raw').addEventListener('change', e => { const i = e.target.dataset.h; P.have = e.target.checked ? [...P.have, i] : P.have.filter(x => x !== i); store('pack', P); });
let slot = 0;
$('#sockets').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.x) { P.sockets[b.dataset.x] = null; build(); }
  else if (b.dataset.z) { const s = P.sockets[b.dataset.z]; s.size = (s.size + 1) % (bigPack() ? 3 : 2); build(); $(`[data-z="${b.dataset.z}"]`)?.focus(); }
  else {
    slot = +b.dataset.s;
    const part = (h, ids) => `<h3>${h}</h3><div class="pickg">${ids.map(i => `<button type="button" data-pick="${i}">${icon(i)}<span>${esc(ITEMS[i].n)}<small>${esc(ITEMS[i].d || '')}</small></span></button>`).join('')}</div>`;
    $('#pickBody').innerHTML = part('Pouches', of('pouch')) + part('Gear', of('gear')) + Object.keys(FAMNAME).map(f => part(FAMNAME[f] + ' modules', of('module').filter(i => ITEMS[i].fam === f))).join('');
    $('#picker').showModal(); $('#picker').scrollTop = 0;
  }
};
$('#pickBody').onclick = e => { const b = e.target.closest('[data-pick]'); if (!b) return; const i = b.dataset.pick; P.sockets[slot] = ITEMS[i].t === 'pouch' ? { id: i, size: 1 } : { id: i }; P.off = P.off.filter(x => x !== slot); $('#picker').close(); build(); };
$('#pickClose').onclick = () => $('#picker').close();
$('#seeFront').onclick = () => Pack3D.turn(-.35); let side = 1; $('#seeSide').onclick = () => { side = -side; Pack3D.turn(side * 1.25); };
$('#openStyle').addEventListener('click', () => $('#style').open = true);

// ------------------------------------------------------------ pack wheel
function wheel(say) {
  const list = P.sockets.slice(0, sockCount()).map((s, i) => s && { ...s, i }).filter(Boolean);
  $('#wheel').innerHTML = `<button type="button" class="mid" data-w="open" aria-label="Open the pack">${icon(tierItem(P.tier))}</button>` + list.map((s, k) => { const a = k / list.length * 2 * Math.PI - Math.PI / 2, off = ITEMS[s.id].t !== 'pouch' && P.off.includes(s.i); return `<button type="button" data-w="${s.i}" class="${off ? 'off' : ''}" style="left:${50 + 38 * Math.cos(a)}%;top:${50 + 38 * Math.sin(a)}%;--s:40px" aria-label="${esc(ITEMS[s.id].n)}">${icon(s.id)}</button>`; }).join('');
  $('#wheelSay').textContent = say || 'The middle opens the pack. Around it are the things in your sockets.';
}
$('#wheel').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.w === 'open') return wheel('Opens the pack.');
  const i = +b.dataset.w, s = P.sockets[i], o = ITEMS[s.id];
  if (o.t === 'pouch') return wheel(`Opens the pack at your ${o.n}.`);
  if (s.id === 'p:pet_perch') return wheel('Calls your nearest parrot or cat onto the perch. Pick it again to let the pet down.');
  if (s.id === 'p:tool_holster') return wheel('Swaps the holstered tool with the one in your hand.');
  P.off = P.off.includes(i) ? P.off.filter(x => x !== i) : [...P.off, i]; store('pack', P);
  wheel(`${o.n}: ${P.off.includes(i) ? 'off' : 'on'}.`);
};

// ------------------------------------------------------------ first pack steps
const done = new Set(store('steps') || []);
$('#steps').innerHTML = STEPS.map(([t, d, its], i) => `<li><input type="checkbox" id="st${i}" ${done.has(i) ? 'checked' : ''}><div><label for="st${i}">${esc(t)}</label><p>${esc(d)}</p><div class="its">${its.map(x => link(x)).join('')}</div></div></li>`).join('');
function steps() { $$('#steps li').forEach((l, i) => l.classList.toggle('done', done.has(i))); $('#stepBar').style.width = done.size / STEPS.length * 100 + '%'; const next = STEPS.findIndex((_, i) => !done.has(i)); $('#stepSay').textContent = next < 0 ? 'All done. You have the biggest pack there is.' : `${done.size} of ${STEPS.length} done. Next: ${STEPS[next][0][0].toLowerCase() + STEPS[next][0].slice(1)}.`; }
$('#steps').onchange = e => { const i = +e.target.id.slice(2); e.target.checked ? done.add(i) : done.delete(i); store('steps', [...done]); steps(); };
steps();

// ------------------------------------------------------------ chances: the same sums as the mod's Odds.java
const O = Object.assign({ tanned: 0, gilded: 0, done: 0 }, store('odds') || {}), MASTERY = 30;
const odds = () => {
  const skill = Math.min(1, O.done / MASTERY), r = Math.round(60 * (1 - .8 * skill) * (1 - .4 * O.tanned) * (1 - .4 * O.gilded)), m = Math.round(5 + 25 * skill + 20 * O.tanned + 20 * O.gilded);
  return [r, 100 - r - m, m];
};
let made = [0, 0, 0];
function chances(got) {
  const c = odds(); store('odds', O);
  $('#oddsBar').innerHTML = c.map((n, q) => `<i class="q${q}" style="width:${n}%"></i>`).join('');
  $('#gradeCards').innerHTML = c.map((n, q) => `<div class="${q === got ? 'on' : ''}"><b class="g${q}">${QUAL[q]}</b><span class="pc">${n}%</span></div>`).join('');
  $('#practice').value = Math.min(MASTERY, O.done); $('#practiceSay').textContent = O.done >= MASTERY ? '30, as good as it gets' : O.done;
  $('#stitchSay').textContent = got == null ? 'Press Stitch to try your luck. Each try counts as practice, like in the game.' : `${QUAL[got]}! Your ${ITEMS[tierItem(P.tier)].n} would open ${TIERS[P.tier][3 + got]} slots. So far: ${made.map((n, q) => `${n} ${QUAL[q]}`).join(', ')}.`;
  raise();
}
seg($('#leather'), [[0, 'Plain'], [1, 'Tanned']], () => O.tanned, v => { O.tanned = +v; made = [0, 0, 0]; chances(); });
seg($('#spool'), [[0, 'String'], [1, 'Gilded thread']], () => O.gilded, v => { O.gilded = +v; made = [0, 0, 0]; chances(); });
$('#practice').oninput = e => { O.done = +e.target.value; made = [0, 0, 0]; chances(); };
$('#stitch').onclick = () => {
  const c = odds(), roll = Math.random() * 100, q = roll < c[0] ? 0 : roll < c[0] + c[1] ? 1 : 2;
  made[q]++; O.done = Math.min(MASTERY, O.done + 1); chances(q);
};

// ------------------------------------------------------------ goals
$('#goalSay').textContent = `See all ${GOALS.length} goals`;
$('#goals').innerHTML = GOALS.map(([i, t, d]) => `<div class="card">${link(i, t)}<p>${esc(d)}</p></div>`).join('');

// ------------------------------------------------------------ cards
const card = (i, extra = '') => `<div class="card">${link(i)}${ITEMS[i].d ? `<p>${esc(ITEMS[i].d)}.</p>` : ''}${TIPS[i] ? `<p class="sub">${esc(TIPS[i])}</p>` : ''}${extra}</div>`;
$('#packRows').innerHTML = Object.entries(TIERS).map(([t, v]) => `<div class="pk">${icon(tierItem(t))}<div>${link(tierItem(t)).replace(/<span class="ic".*?<\/span>/, '')}<div class="note">${esc(TIPS[tierItem(t)])}</div></div><div class="sk">${v[2]} ${v[2] === 1 ? 'socket' : 'sockets'}</div><div class="bars">${QUAL.map((q, i) => `<div class="g${i}"><span class="meter"><i style="width:${v[3 + i] / 162 * 100}%"></i></span><span>${v[3 + i]} ${q}</span></div>`).join('')}</div></div>`).join('');
$('#pouchCards').innerHTML = of('pouch').map(i => card(i)).join('');
$('#pmodCards').innerHTML = of('pouchmod').map(i => card(i)).join('');
$('#gearCards').innerHTML = of('gear').map(i => card(i)).join('');
$('#patchCards').innerHTML = of('patch').map(i => { const t = RECIPES.find(r => r.out === i).need[2][0]; return `<div class="card">${link(i)}<p>${esc(ITEMS[i].d)}.</p><p>Trophy: ${link(t)}</p></div>`; }).join('');
$('#dataCards').innerHTML = of('data').map(i => card(i)).join('');
$('#tankTable').innerHTML = `<tr><th>Tank</th>${QUAL.map((q, i) => `<th class="g${i}">${q}</th>`).join('')}</tr>` + [['Water, lava, milk', 'buckets', 4, 6, 8], ['Honey', 'bottles', 8, 12, 16], ['Air', 'breaths', 4, 6, 8]].map(r => `<tr><td>${r[0]}<br><span class="note">${r[1]}</span></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('');

let bp = 'p:ore_pouch';
const big = () => $('#bigOut').innerHTML = bigOn(bp).map(m => `<div>${link('p:' + m + '_module')}<p>${esc(POUCHSAY[m])}</p></div>`).join('');
seg($('#bigOn'), POUCHES.map(p => [p, ITEMS[p].n]), () => bp, v => { bp = v; big(); }); big();
$('#combos').innerHTML = COMBOS.map(([ids, t, d]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p><div class="its">${ids.map(i => link(i)).join('')}</div></div>`).join('');

// ------------------------------------------------------------ harness and menu looks
$('#fitCards').innerHTML = of('fitting').map(i => { const r = recipe(i.slice(2)); return `<div class="card">${link(i)}<p>${esc(ITEMS[i].d)}.</p><div class="need">${r.need.map(([k, n]) => `<span><b>${n}</b> ${link(k)}</span>`).join('')}<span><b>1</b> ${link('string')}</span></div></div>`; }).join('');
let hn = 'p:basic_harness';
const harness = () => {
  const all = of('harness'), n = all.indexOf(hn) + 1, r = recipe(hn.slice(2));
  $('#harnessOut').innerHTML = `<p><b>${n} ${n === 1 ? 'loop' : 'loops'}</b>, so room for ${n === 5 ? 'one of every fitting' : n === 1 ? 'one fitting' : n + ' different fittings'}.</p><div class="need">${r.need.map(([i, k]) => `<span><b>${k}</b> ${link(i)}</span>`).join('')}${r.thread ? `<span><b>${r.thread}</b> ${link('string')}</span>` : ''}</div>`;
};
seg($('#harnessPick'), of('harness').map(i => [i, ITEMS[i].n.replace(' Harness', '')]), () => hn, v => { hn = v; harness(); }); harness();
let ml = 0, mt = 'basic';
const shot = (box, file, alt) => box.innerHTML = `<img src="img/${file}.webp" alt="${esc(alt)}" width="${MENU_PIC[0]}" height="${MENU_PIC[1]}">`;
const menuLook = () => { const l = MENU_LOOKS[ml]; $('#menuLookSay').textContent = l[1]; shot($('#menuLookPic'), 'look_' + l[0].toLowerCase(), `The same pack in the look ${l[0]}`); };
seg($('#menuLook'), MENU_LOOKS.map((l, i) => [i, l[0]]), () => ml, v => { ml = +v; menuLook(); }); menuLook();
const menuTier = () => shot($('#menuTierPic'), 'tier_' + mt, `The menu of a ${ITEMS[tierItem(mt)].n}`);
seg($('#menuTier'), Object.keys(TIERS).map(t => [t, t[0].toUpperCase() + t.slice(1)]), () => mt, v => { mt = v; menuTier(); }); menuTier();

// ------------------------------------------------------------ raising a grade
let rq = 0, rw = 'gold';
function raise() {
  const gold = rw === 'gold', n = rq + 1, c = odds(), need = [`<span>Your ${QUAL[rq]} item</span>`, `<span><b>${gold ? n : 1}</b> ${link(gold ? 'p:gilded_thread' : O.tanned ? 'p:tanned_panel' : 'p:leather_panel')}</span>`, `<span><b>${!gold && O.gilded ? 1 : 2}</b> ${link(!gold && O.gilded ? 'p:gilded_thread' : 'string')}</span>`];
  $('#raiseOut').innerHTML = `<div class="need">${need.join('')}</div><p>${gold ? `It becomes <b class="g${n}">${QUAL[n]}</b>, for sure.` : `It is stitched again. With the chances you set above: ${rq ? '' : `${c[1]}% for <b class="g1">Fine</b> and `}${c[2]}% for <b class="g2">Masterwork</b>. Otherwise it stays ${QUAL[rq]}. It never gets worse.`}</p>`;
}
seg($('#raiseFrom'), [[0, 'Rough'], [1, 'Fine']], () => rq, v => { rq = +v; raise(); });
seg($('#raiseWith'), [['gold', 'Gilded thread'], ['panel', 'A panel']], () => rw, v => { rw = v; raise(); }); chances();

let ps = 1;
const psize = () => {
  const rows = [2, 3, 5][ps], n = rows * 4, how = ['2 leather, 1 string and one sample item. No panels needed.', '1 leather panel, 2 string and one sample item. A quiver takes 2 panels and 4 arrows. Or let a Small pouch out with 1 panel and 2 string.', 'Let a Medium pouch out with 2 panels, a copper buckle and 4 string. It fits Reinforced packs and better.'][ps];
  $('#psizeOut').innerHTML = `<p><b>${n} slots</b>, 4 across and ${rows} down. Rough opens ${n / 2}, Fine ${n * 3 / 4}, Masterwork all ${n}.</p><p>${how}</p><p>${ps ? 'Letting a pouch out keeps its items, modules and stitching.' : 'The sample is an iron ingot, wheat seeds, a bread or an arrow, and it decides which pouch you get.'}</p>`;
};
seg($('#psize'), SIZES.map((s, i) => [i, s]), () => ps, v => { ps = +v; psize(); }); psize();

// ------------------------------------------------------------ modules
let mg = 2, mf = innerWidth < 600 ? 'gather' : 'all';
function mods() {
  const q = $('#mq').value.trim().toLowerCase(); let n = 0;
  $('#mods').innerHTML = Object.keys(FAMNAME).filter(f => mf === 'all' || mf === f).map(f => {
    const l = of('module').filter(i => ITEMS[i].fam === f && (!q || [ITEMS[i].n, ITEMS[i].d, TIPS[i], ...ITEMS[i].g].join(' ').toLowerCase().includes(q)));
    n += l.length;
    return l.length ? `<h3 class="fam">${FAMSHAPE[f]} ${FAMNAME[f]} <small>${FAMSAY[f]}</small></h3>` + l.map(i => `<div class="mod" style="--f:${FAMILY[f]}">${link(i)}<p>${esc(ITEMS[i].d)}.</p><ul>${ITEMS[i].g.map((_, k) => `<li class="g${k} ${k <= mg ? 'has' : ''}"><span>${esc(ITEMS[i].g[k])}</span></li>`).join('')}</ul>${TIPS[i] ? `<p class="tip">${esc(TIPS[i])}</p>` : ''}</div>`).join('') : '';
  }).join('') || '<p>No module matches. Try a shorter word, or choose All.</p>';
}
seg($('#mgrade'), QUAL.map((q, i) => [i, q]), () => mg, v => { mg = +v; mods(); });
const markFam = seg($('#mfam'), [['all', 'All'], ...Object.keys(FAMNAME).map(f => [f, `${FAMSHAPE[f]} ${FAMNAME[f]}`])], () => mf, v => { mf = v; mods(); });
$('#mq').oninput = () => { if (mf !== 'all' && $('#mq').value) { mf = 'all'; markFam(); } mods(); }; mods();

// ------------------------------------------------------------ pictures from the game
const PICS = GALLERY.flatMap(g => g.items), FEW = 10;
const picsOf = i => PICS.map((p, k) => [p, k]).filter(([p]) => p[5] === i);
// The pictures travel in bundles (gb/*.json, made by tools/gallery.py): the first ten of a section, then the rest.
const bundleOf = {}, bundles = {};
GALLERY.forEach(g => g.items.forEach((p, k) => { bundleOf[p[0]] ??= `${g.id}-${k < 10 ? 0 : 1}`; }));
function picture(name) {
  const b = bundleOf[name];
  bundles[b] ??= fetch(`gb/${b}.json`).then(r => { if (!r.ok) throw r; return r.json(); }).catch(() => { delete bundles[b]; return {}; });
  return bundles[b].then(all => all[name] && 'data:image/webp;base64,' + all[name]);
}
const seen = new IntersectionObserver(list => list.forEach(async e => {
  if (!e.isIntersecting) return;
  seen.unobserve(e.target);
  const src = await picture(e.target.dataset.g);
  if (src) e.target.src = src;
}), { rootMargin: '300px' });
const hang = root => root.querySelectorAll('img[data-g]:not([src])').forEach(i => seen.observe(i));
new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && hang(n.parentNode || n)))).observe(document.body, { childList: true, subtree: true });
const thumb = (p, k) => `<button type="button" data-pic="${k}"><span class="im"><img data-g="${p[0]}" alt="" width="${p[1]}" height="${p[2]}"></span>${esc(p[3])}</button>`;
{
  let k = 0;
  $('#gal').innerHTML = GALLERY.map(g => {
    const all = g.items.map(p => thumb(p, k++)), more = all.length > FEW + 1;
    return `<section class="galsec" id="gal-${g.id}" aria-labelledby="gh-${g.id}"><h3 id="gh-${g.id}">${esc(g.name)}</h3><p>${esc(g.say)}</p><div class="pics${g.kind ? ' ' + g.kind : ''}${more ? ' few' : ''}">${all.join('')}</div>${more ? `<button type="button" class="btn small all" aria-expanded="false">Show all ${all.length}</button>` : ''}</section>`;
  }).join('');
  $('#galJump').innerHTML = GALLERY.map(g => `<button type="button" data-g="${g.id}">${esc(g.short || g.name)}</button>`).join('');
}
$('#galJump').onclick = e => { const b = e.target.closest('button'); if (b) $('#gal-' + b.dataset.g).scrollIntoView(); };
$('#gal').addEventListener('click', e => {
  const b = e.target.closest('.all'); if (!b) return;
  const few = b.previousElementSibling.classList.toggle('few');
  b.textContent = few ? `Show all ${b.previousElementSibling.children.length}` : 'Show fewer'; b.setAttribute('aria-expanded', !few);
  if (few) b.parentElement.scrollIntoView();
});
const ID = 'p:', stepPic = (name, t) => `<img data-g="${name}" alt="${esc(t)}" width="4" height="3">`;
// ------------------------------------------------------------ stations step by step, and what is new (stations.js)
const lines = l => `<ul>${l.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
const stationShow = s => s.film ? `<video src="films/${s.film}.mp4" poster="films/${s.film}.webp" width="960" height="540" autoplay muted loop playsinline preload="metadata" aria-label="${esc(s.name)} at work"></video><p class="note">From the game. Tap it to pause.</p>` : `<img src="img/${s.pic}.webp" alt="${esc(s.name)}" width="960" height="720" loading="lazy"><p class="note">${s.shown ? 'From the game.' : 'Drawn from its model. A film from the game comes here next.'}</p>`;
$('#howTo').innerHTML = HOWTO.map(s => `<article class="how" id="how-${s.id}"><h3>${esc(s.name)}</h3><p>${esc(s.say)}</p><div class="work"><div class="show">${stationShow(s)}<p><b>Size:</b> ${esc(s.size)}</p>${ITEMS[ID + s.id] ? link(ID + s.id, 'See how it is made') : ''}</div><ol>${s.steps.map(([t, say], n) => `<li><b><i>${n + 1}.</i> ${esc(t)}</b><p>${esc(say)}</p></li>`).join('')}</ol></div><h4>Good to know</h4>${lines(s.tips)}</article>`).join('');
$('#howTo').addEventListener('click', e => { const v = e.target.closest('video'); if (v) v.paused ? v.play() : v.pause(); });
if (matchMedia('(prefers-reduced-motion: reduce)').matches) $$('#howTo video').forEach(v => { v.autoplay = false; v.controls = true; v.pause(); });
$('#nextAll').innerHTML = lines(ALL_STATIONS);
$('#inside').innerHTML = INSIDE.map(([p, t, say, i]) => `<div>${stepPic(p, t)}${link(i, t)}<p>${esc(say)}</p></div>`).join('');
$('#newList').innerHTML = NEWS.map(([v, l]) => `<h3 class="ver">${esc(v)}</h3><div class="coming">${l.map(([t, say]) => `<div><h4>${esc(t)}</h4><p>${esc(say)}</p></div>`).join('')}</div>`).join('');

let pic = 0;
const view = k => {
  pic = (k + PICS.length) % PICS.length; const p = PICS[pic], g = GALLERY.find(x => x.items.includes(p));
  $('#viewBody').innerHTML = `<img data-g="${p[0]}" alt="${esc(p[3])}" width="${p[1]}" height="${p[2]}"><h2 id="viewName">${esc(p[3])}</h2>${p[4] ? `<p>${esc(p[4])}</p>` : ''}${p[5] ? `<p>${link(p[5], 'What it does and how to make it')}</p>` : ''}`;
  $('#viewAt').textContent = `${g.short || g.name}, ${g.items.indexOf(p) + 1} of ${g.items.length}`;
  if (!$('#viewer').open) $('#viewer').showModal();
  $('#viewer').scrollTop = 0;
};
document.addEventListener('click', e => { const b = e.target.closest('[data-pic]'); if (b) view(+b.dataset.pic); });
$('#viewPrev').onclick = () => view(pic - 1); $('#viewNext').onclick = () => view(pic + 1); $('#viewClose').onclick = () => $('#viewer').close();
$('#viewer').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') view(pic - 1); if (e.key === 'ArrowRight') view(pic + 1); });

// ------------------------------------------------------------ pack screen picture
let dot = 1;
$('#dots').innerHTML = SPOTS_UI.map(([x, y, t], i) => `<button type="button" data-d="${i}" style="left:${x}%;top:${y}%" aria-label="${esc(t)}"></button>`).join('');
const dots2 = () => { $$('#dots button').forEach((b, i) => b.setAttribute('aria-pressed', i === dot)); $('#dotSay').innerHTML = `<h3>${esc(SPOTS_UI[dot][2])}</h3><p>${esc(SPOTS_UI[dot][3])}</p><button type="button" class="btn small" id="dotNext">Next part</button>`; $('#dotNext').onclick = () => { dot = (dot + 1) % SPOTS_UI.length; dots2(); $('#dotNext').focus(); }; };
$('#dots').onclick = e => { const b = e.target.closest('button'); if (b) { dot = +b.dataset.d; dots2(); } }; dots2();

// ------------------------------------------------------------ world
let lk = 0, lv = 1;
const PLACE = { 'Simple dungeon': 'Dungeon', 'Abandoned camp common chest': 'Abandoned camp', 'Abandoned camp secret chest': 'Abandoned camp, secret chest', 'Shipwreck supply': 'Shipwreck supplies', 'Igloo chest': 'Igloo', 'Jungle temple': 'Jungle temple', 'End city treasure': 'End city' };
const lost = () => {
  const l = LOST.filter(x => x[2] === lk && !/^Village .* house$/.test(x[0])).map(x => [PLACE[x[0]] || x[0], x[1]]);
  if (!lk) l.push(['Village house', LOST.find(x => /house$/.test(x[0]))[1]]);
  $('#lostSay').textContent = lk ? 'Three in four are Basic Backpacks and one in four is a Reinforced Backpack. Half or more also come with a pouch, and a good share wear a trophy patch.' : 'Three in four are Satchels and one in four is a Basic Backpack. Some have a pouch in the socket.';
  $('#lostBars').innerHTML = l.sort((a, b) => b[1] - a[1]).map(([n, p]) => `<div><span>${esc(n)}</span><span class="meter"><i style="width:${p / 35 * 100}%"></i></span><b>${p}%</b></div>`).join('');
};
seg($('#lostKind'), [[0, 'Common packs'], [1, 'Sturdier packs']], () => lk, v => { lk = +v; lost(); }); lost();
const trades = () => $('#trades').innerHTML = TRADES.filter(t => t[0] === lv).map(t => `<div class="trade">${t[1].map(([i, n]) => `<span><b>${n}</b> ${link(i)}</span>`).join('')}<span class="to" aria-label="for">→</span><span><b>${t[2][1]}</b> ${link(t[2][0])}</span></div>`).join('');
seg($('#tradeLv'), ['Novice', 'Apprentice', 'Journeyman', 'Expert', 'Master'].map((n, i) => [i + 1, n]), () => lv, v => { lv = +v; trades(); }); trades();

// ------------------------------------------------------------ settings menu
let sp = 0;
const setting = () => {
  const [name, who, pic, list] = SETTINGS[sp];
  $('#setSay').innerHTML = `<h3>${esc(name)}</h3><p class="note">${esc(who)}</p><dl>${list.map(([n, t]) => `<dt>${esc(n)}</dt><dd>${esc(t)}</dd>`).join('')}</dl>`;
  $('#setPic').innerHTML = `<img src="img/set_${pic}.webp" alt="The settings menu at the page ${esc(name)}" width="${SETTINGS_PIC[0]}" height="${SETTINGS_PIC[1]}"><figcaption>${esc(name)}, in the game.</figcaption>`;
};
seg($('#setPage'), SETTINGS.map((s, i) => [i, s[0]]), () => sp, v => { sp = +v; setting(); }); setting();

// ------------------------------------------------------------ server settings
const cfg = store('cfg') || {}; $('#death').value = cfg.death || 'place'; $('#weight').checked = !!cfg.weight; $('#free').value = cfg.free ?? 27; $('#stitching').checked = cfg.stitch ?? true;
let bal = BALANCE[cfg.bal] ? cfg.bal : 'generous';
$('#numRules').innerHTML = RULES.map(([k, t, min, max, def, unit]) => `<label for="r_${k}">${esc(t)} <output id="o_${k}"></output></label><input type="range" id="r_${k}" min="${min}" max="${max}" value="${cfg[k] ?? def}">`).join('');
const conf = () => {
  RULES.forEach(([k, , , , , unit]) => { cfg[k] = +$('#r_' + k).value; $('#o_' + k).textContent = cfg[k] + unit; });
  const death = $('#death').value, weight = $('#weight').checked, free = +$('#free').value; const stitch = $('#stitching').checked; Object.assign(cfg, { death, weight, free, bal, stitch }); store('cfg', cfg);
  $('#free').disabled = !weight; $('#freeSay').textContent = free;
  $('#weightSay').textContent = weight ? `Over ${free} full stacks gives Slowness. Over ${free * 2} gives Slowness II. What pouches hold isn’t counted.` : 'Weight is off, so packs never slow anyone down.';
  $('#json').textContent = JSON.stringify({ death_rule: death, pack_weight: weight, weight_free_stacks: free, balance: bal, chance_grades: stitch, ...Object.fromEntries(RULES.map(r => [r[0], cfg[r[0]] ?? r[4]])), modules_off: [] }, null, 2);
};
const balance = () => {
  const b = BALANCE[bal], names = Object.keys(TIERS), row = (n, v) => `<tr><td>${esc(n)}</td>${v.map(x => `<td>${x}</td>`).join('')}</tr>`, c = n => Math.ceil(n * b.halves / 2);
  $('#balTable').innerHTML = `<tr><th>Open slots</th>${QUAL.map((q, i) => `<th class="g${i}">${q}</th>`).join('')}</tr>` + names.map((t, k) => row(ITEMS[tierItem(t)].n, b.packs[k])).join('') + row('Medium pouch', b.pouch);
  $('#balSay').textContent = bal === 'generous' ? 'The default. All other numbers in this guide use it.' : `Leather and reinforced panels cost ${bal === 'balanced' ? 'about half more' : 'twice as much'}: where a recipe says 1, 2 or 4, it takes ${c(1)}, ${c(2)} or ${c(4)}.`;
};
seg($('#balance'), [['generous', 'Generous'], ['balanced', 'Balanced'], ['hardcore', 'Hardcore']], () => bal, v => { bal = v; balance(); conf(); }); balance();
for (const i of ['#death', '#weight', '#free', '#stitching', '#numRules']) $(i).addEventListener('input', conf); conf();
$('#copy').onclick = async () => { let ok = true; try { await navigator.clipboard.writeText($('#json').textContent); } catch { ok = false; const r = document.createRange(); r.selectNodeContents($('#json')); getSelection().removeAllRanges(); getSelection().addRange(r); } $('#copy').textContent = ok ? 'Copied' : 'Selected, now copy it'; setTimeout(() => $('#copy').textContent = 'Copy', 2000); };

// ------------------------------------------------------------ all items
const CATS = { all: 'All', pack: 'Packs', pouch: 'Pouches', pouchmod: 'Pouch modules', module: 'Modules', data: 'Data pack modules', gear: 'Gear', harness: 'Harness and fittings', part: 'Materials', station: 'Workstations', patch: 'Patches and flag' };
let cat = 'all';
function grid() {
  const q = $('#iq').value.trim().toLowerCase();
  const l = Object.keys(ITEMS).filter(i => ITEMS[i].t !== 'mc' && (cat === 'all' || ITEMS[i].t === cat || cat === 'patch' && ITEMS[i].t === 'flag' || cat === 'harness' && ITEMS[i].t === 'fitting') && (!q || [ITEMS[i].n, ITEMS[i].d || '', ...RECIPES.filter(r => r.out === i).flatMap(r => r.need.map(x => ITEMS[x[0]].n))].join(' ').toLowerCase().includes(q)));
  const order = ['station', 'part', 'pack', 'pouch', 'pouchmod', 'gear', 'harness', 'fitting', 'module', 'data', 'patch', 'flag']; l.sort((a, b) => order.indexOf(ITEMS[a].t) - order.indexOf(ITEMS[b].t));
  $('#iSay').textContent = l.length ? `${many(l.length, 'item')}. Tap one for its recipe.` : 'Nothing matches. Try a shorter word, or choose All.';
  $('#grid').innerHTML = l.map(i => `<button type="button" data-i="${i}">${icon(i)}${esc(ITEMS[i].n)}</button>`).join('');
}
const markCat = seg($('#icat'), Object.entries(CATS), () => cat, v => { cat = v; grid(); });
$('#iq').oninput = grid; grid();
$('#find').onclick = () => { cat = 'all'; markCat(); grid(); $('#items').scrollIntoView(); $('#iq').focus({ preventScroll: true }); };
addEventListener('claude:export', e => e.detail.setRows?.('#grid', Object.keys(ITEMS).filter(i => ITEMS[i].t !== 'mc').map(i => ({ Item: ITEMS[i].n, 'What it does': ITEMS[i].d || '', Recipe: RECIPES.filter(r => r.out === i).map(r => HOW[r.how][0] + ': ' + [...r.need, ...(r.thread ? [['string', r.thread]] : [])].map(([k, n]) => n + ' ' + ITEMS[k].n).join(', ')).join(' / ') }))));

// ------------------------------------------------------------ chapter links
const links = $$('nav a[href^="#"]'), chapters = links.map(a => $(a.hash));
const spy = () => { let k = 0; chapters.forEach((c, i) => { if (c.getBoundingClientRect().top < 140) k = i; }); links.forEach((a, i) => { if (a.classList.toggle('on', i === k) && spy.k !== k) { const s = a.parentElement; s.scrollLeft = a.offsetLeft - s.clientWidth / 2 + a.clientWidth / 2; } }); spy.k = k; };
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; spy(); }); }, { passive: true });

build(); spy();
if (self.THREE) Pack3D.start($('#view'), shown()).catch(() => $('#stats').insertAdjacentHTML('beforeend', '<br>The 3D view couldn’t load on this device. Everything else still works.'));
}
