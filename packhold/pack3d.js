// Draws the mod's own voxel models with three.js: a pack, its pouches, gear, modules and patches,
// placed the way the mod's GearLayout and GearRender place them. Units are model pixels, front of the pack at -z.
const Pack3D = (() => {
  let data, atlas, mid = 0, wide = 18, tallest = 18, scene, cam, renderer, group, el, yaw = -0.6, pitch = 0.22, dirty = true, spin = true, seen = true, last = 0;
  const skins = {};
  const FACES = { // uv origin, +u corner, +v corner
    0: (a, b) => [[a[0], b[1], a[2]], [b[0], b[1], a[2]], [a[0], b[1], b[2]]],
    1: (a, b) => [[a[0], a[1], b[2]], [b[0], a[1], b[2]], [a[0], a[1], a[2]]],
    2: (a, b) => [[b[0], b[1], a[2]], [a[0], b[1], a[2]], [b[0], a[1], a[2]]],
    3: (a, b) => [[a[0], b[1], b[2]], [b[0], b[1], b[2]], [a[0], a[1], b[2]]],
    4: (a, b) => [[b[0], b[1], b[2]], [b[0], b[1], a[2]], [b[0], a[1], b[2]]],
    5: (a, b) => [[a[0], b[1], a[2]], [a[0], b[1], b[2]], [a[0], a[1], a[2]]]
  };
  const LIGHT = [1.12, .55, 1, .8, .82, .82];
  const rgb = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
  const mul = (a, b) => a.map((v, i) => v * b[i]);

  // An element's own rotation: about one axis, around an origin
  function bend(p, [axis, deg, o]) {
    const r = [...p], i = (axis + 1) % 3, j = (axis + 2) % 3, a = deg * Math.PI / 180, u = p[i] - o[i], v = p[j] - o[j];
    r[i] = o[i] + u * Math.cos(a) - v * Math.sin(a); r[j] = o[j] + u * Math.sin(a) + v * Math.cos(a); return r;
  }

  function mesh(name, leather, thread, age) {
    const pos = [], uvs = [], col = [], idx = [];
    for (const [f, t, faces, turn] of data.models[name]) for (const [side, tex, tint, u0, v0, u1, v1, rot] of faces) {
      const [o, pu, pv] = FACES[side](f, t), q = pu.map((v, i) => v + pv[i] - o[i]);
      const [rx, ry, rw, rh] = data.rects[tex], e = .02, n = pos.length / 3;
      for (const p of [o, pu, q, pv]) pos.push(...(turn ? bend(p, turn) : p));
      let c = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
      for (let r = 0; r < rot / 90; r++) c.unshift(c.pop());
      const mu = (u0 + u1) / 2, mv = (v0 + v1) / 2;
      for (const [u, v] of c) uvs.push((rx + (u + Math.sign(mu - u) * e) / 16 * rw) / data.w, 1 - (ry + (v + Math.sign(mv - v) * e) / 16 * rh) / data.h);
      let k = tint === 1 ? thread : tint === 2 ? mul(leather, age) : tint === 3 ? age : [1, 1, 1];
      k = k.map(v => v * LIGHT[side]);
      for (let i = 0; i < 4; i++) col.push(...k);
      idx.push(n, n + 2, n + 1, n, n + 3, n + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.translate(-8, -8, -8);
    return new THREE.Mesh(g, atlas);
  }

  // ---- GearLayout.java, line for line: where everything in the sockets goes on the outside of a pack.
  // By PackTier.shape: satchel, sack (basic), rucksack (reinforced, gilded), frame pack (master, grandmaster).
  const SIDE_X = [[[0, 8, 4.5]], [[0, 5, 5.5], [5, 13, 5], [13, 16, 5.35]], [[0, 10, 5], [10, 14, 5.55]], [[0, 13.4, 5], [13.4, 17, 5.75]]];
  const SIDE_Y = [[.1, .1, 10], [5.3, 5.3, 15.9], [5.8, 5.8, 15], [8.8, 8.8, 17]];
  const HANG = [5.6, 10.4, 10.9, 14.3], LOW_ROPE = 5, LOW_FLOOR = .1, ROOM = [[1, 1], [2, 1], [2, 2], [2, 2]];
  const TOP_Y = [10.2, 16, 18.4, 20.8], TOP_Z = [8, 8, 6.9, 7.1], TOP_STEP = [0, 4.8, 4.9, 4.9];
  const FRONT = [[0, 4.4, 4.75, 0], [3, 11.05, 5, 0], [3.5, 13.8, 3.45, -3], [3.4, 15.6, 3.05, -4]];
  const TALL = [[0, 0, 0], [5.95, .5, 4], [5.6, .8, 0], [5.8, 3.4, 0]], SHORT_FOOT = [0, 1, 2.4, 5.3], SHORT = 20, SHORT_ON_ROPES = 3.4, REEL = 1.4;
  const ROLL_ON_ROPES = .44, ROLL_FOOT = 1.9, POCKET_BACK = [0, 9.4, 10.4, 10.4], ON_ROLL = [null, [19.9, 7.3, 1.5], [18.3, 6.9, 2], [20.7, 7.1, -1.5]];
  const BESIDE_ROLL = .95, BESIDE_PERCH = 1.8, ROLL_ROW = 1.8, LYING = [7.6, 8.4, 13.2], LYING_SCALE = .42;
  const TROPHIES = [
    [[5, 5.4, 5.45, 2.6], [11, 5.4, 5.45, 2.6], [5, 1.6, 5.95, 2.2], [11, 1.6, 5.95, 2.2]],
    [[8.2, 8.6, 4.95, 3.2], [8, 1.9, 4.45, 3], [4.6, 8.6, 4.95, 2.3], [11.6, 1.9, 4.45, 2.3]],
    [[8, 11.2, 3.95, 3.6], [5.6, 3.4, 1.95, 2], [4.5, 11.4, 3.2, 2.3], [11.5, 11.4, 3.2, 2.3]],
    [[8, 13.4, 3.6, 3.6], [4.6, 4.8, 3.85, 2.6], [4.6, 13.6, 2.8, 2.3], [11.4, 13.6, 2.8, 2.3]]];
  const FLAG = [[.3, 5.1, 10.3], [3.5, 5.4, 11.4], [4.6, 5.3, 11.7], [8.3, 6.9, 12.1]], FLAG_FRAMED = [7.4, 5.8, 12.3]; // foot, distance from the middle, z
  const MODULE = .46, LONG = .5, HUNG = .44, GEAR = .42, CHARM = 8.8, REACH = 26, LOOP = 1.25, PERCH_BAR = 3.1;
  // mount, scale, height, hang, back, half width, how well it stands on top
  const KIND = {
    pack_lantern: ['side', GEAR, 14.3, 13.1, 10, 4.5, 2], pack_compass: ['side', GEAR, 11.3, 10.05, 9.5, 4.5, 0], tool_holster: ['side', GEAR, 13.6, 12.35, 9.5, 4.5, 0],
    angler_module: ['tall', LONG, 25.6, 9, 8.9, 1.3], harvester_module: ['tall', LONG, 26, 9, 8.9, .9], glider_module: ['roll', LONG, 25.9, 6.8, 9.85, 1.6], scout_module: ['tall', MODULE, 17.3, 4.6, 10.1, 1.7],
    pet_perch: ['perch', LONG, 6.4, 0, 11], ore_pouch: ['side', GEAR, 12.2, 10.95, 9.8], food_pouch: ['side', GEAR, 12.2, 10.95, 9.8], seed_pouch: ['side', GEAR, 13.4, 10.95, 9.8], quiver: ['side', GEAR, 15.2, 12.55, 10.6] };
  for (const k of ['magnet', 'prospector', 'last_stand', 'mender', 'homeward', 'twin_thread']) KIND[k + '_module'] = ['front', HUNG, CHARM, CHARM, 11, 4.5, 0];
  const HEIGHT = { apothecary: 10.8, ender_link: 10.8, quartermaster: 10.8, workbench: 10.8, anvil_kit: 10.8, provisions: 11.4, valve: 11.4, deep_pockets: 11.4, auto_sort: 11.8, mason: 11.8, courier: 11.8, tool_belt: 11.8, recycler: 11.8, xp_bank: 11.8 };
  const BACK = { apothecary: 10.6, tool_belt: 10.6, music_box: 10, still: 9.8, valve: 9.8, anvil_kit: 9.6 };
  function describe(s, socket) {
    const m = s.id.replace('_module', ''), h = HEIGHT[m] || 12.6;
    const [mount, scale, height, hang, back, wide = 4.5, stands = 1] = KIND[s.id] || (s.id.endsWith('_tank') ? ['side', GEAR, 12.8, 11.55, 10.4] : ['side', MODULE, h, h - LOOP, BACK[m] || 9]);
    return { mount, side: [-1, 1, 0, -1, 1][socket], scale: scale * (s.scale || 1), height, hang, back, wide, stands };
  }
  const half = t => t.wide * t.scale, high = t => t.height * t.scale;
  const spot = (x, y, z, turn, scale, lean = 0, tip = 0) => ({ x, y, z, turn, scale, lean, tip });
  function trophyClear(pack, count, side) {
    const f = FRONT[pack], x = 8 + side * f[0], y1 = f[1], y0 = y1 - CHARM * MODULE;
    return !TROPHIES[pack].slice(0, count).some(t => { const h = t[3] / 2; return Math.abs(t[0] - x) < h + 1.4 && t[1] + h > y0 && t[1] - h < y1; });
  }
  function surface(pack, y0, y1) {
    let x = 0; for (const p of SIDE_X[pack]) if (y1 > p[0] + .2 && y0 < p[1] - .2) x = Math.max(x, p[2]);
    return x || SIDE_X[pack].at(-1)[2];
  }
  function hang(pack, s, t, floor, at, top, before) {
    const k = Math.min(t.scale, (at - floor) / t.hang, (top - floor) / t.height), y = Math.min(at - t.hang * k, top - t.height * k);
    const x = surface(pack, y, y + t.hang * k) + (t.back - 8) * k;
    return spot(8 + (s ? x : -x), y, Math.min(8, before - t.wide * k), s ? -90 : 90, k);
  }
  const isLong = t => t.mount === 'tall' || t.mount === 'roll';
  function lying(t, s) {
    const scythe = t.height === REACH, k = t.height > SHORT ? LYING_SCALE : t.scale, foot = scythe ? LYING[2] - 23.2 * k : 8 - t.height * k / 2;
    return spot(s ? foot : 16 - foot, LYING[1] + t.wide * k, LYING[0] - (t.back - 8) * k, !scythe ? 0 : s ? -90 : 90, k, 0, s ? 90 : -90);
  }
  function place(pack, roll, trophies, things) {
    const n = things.length, out = Array(n).fill(null), hung = [[], []], onTop = [], tall = [0, 0], deep = [0, 0], topY = TOP_Y[pack] + (pack === 1 && roll ? 3.9 : 0);
    const front = [trophyClear(pack, trophies, -1), trophyClear(pack, trophies, 1)], sideOf = (t, i) => t.side > 0 || !t.side && i % 2 ? 1 : 0;
    let perches = 0; const rolls = [];
    things.forEach((t, i) => {
      if (!t) return;
      const s = sideOf(t, i);
      if (t.mount === 'perch') out[i] = spot(8, (pack ? topY : 8) + PERCH_BAR * perches++, 8, 0, t.scale);
      else if (t.mount === 'front') {
        const at = front[s] ? s : front[1 - s] ? 1 - s : -1; if (at < 0) return;
        front[at] = false; const f = FRONT[pack];
        out[i] = spot(8 + (at ? f[0] : -f[0]), f[1] - high(t), f[2] - (t.back - 8) * t.scale, 0, t.scale, f[3]);
      } else if (t.mount === 'roll' && (pack > 1 || pack === 1 && roll)) rolls.push(i);
      else if (!pack && isLong(t)) out[i] = lying(t, s);
    });
    rolls.forEach((i, k) => {
      const t = things[i], r = ON_ROLL[pack], beside = perches ? BESIDE_PERCH : rolls.length > 1 ? BESIDE_ROLL : 0, along = high(t) / 2, a = r[2] * Math.PI / 180;
      out[i] = spot(8 - along * Math.cos(a), r[0] + half(t) + Math.floor(k / 2) * ROLL_ROW + along * Math.sin(a), (perches ? 8 : r[1]) + (k % 2 ? beside : -beside), 0, t.scale, 0, 90 + r[2]);
    });
    let left = things.filter((t, i) => t && !out[i] && !isLong(t)).length;
    things.forEach((t, i) => {
      if (!t || out[i] || !isLong(t)) return;
      const s = sideOf(t, i), at = pack === 1 ? tall[1] > 0 && !tall[0] && !left ? 0 : 1 : tall[1 - s] < tall[s] ? 1 - s : s, a = TALL[pack], long = t.height > SHORT, scythe = t.height === REACH;
      let foot = long ? a[1] : pack === 1 && !at ? SHORT_ON_ROPES : SHORT_FOOT[pack], k = t.scale;
      if (t.mount === 'roll') { k = ROLL_ON_ROPES; foot = ROLL_FOOT; }
      const h = t.wide * k, x = a[0] + tall[at] + h;
      out[i] = spot(8 + (at ? x : -x), foot, scythe ? POCKET_BACK[pack] - half(t) : 8, 0, k, 0, at ? -a[2] : a[2]);
      tall[at] += 2 * h + (long ? 0 : .2); deep[at] = Math.max(deep[at], h + (long && !scythe ? REEL : h));
    });
    const roomAt = ROOM[pack].map((r, s) => tall[s] > 0 ? pack === 1 ? 0 : 1 : r), room = roomAt[0] + roomAt[1];
    for (let how = 2; how >= 0 && left > room; how--) for (let i = n - 1; i >= 0 && left > room; i--) {
      const t = things[i]; if (!t || out[i] || onTop.includes(i) || t.stands !== how) continue;
      onTop.push(i); left--;
    }
    things.forEach((t, i) => {
      if (!t || out[i] || onTop.includes(i)) return;
      let s = t.side > 0 ? 1 : t.side < 0 ? 0 : hung[1].length < hung[0].length ? 1 : 0;
      if (hung[s].length === roomAt[s]) s = 1 - s;
      if (hung[s].length < roomAt[s]) hung[s].push(i); else onTop.push(i);
    });
    hung.forEach((list, s) => {
      const floor = SIDE_Y[pack][s], top = SIDE_Y[pack][2], before = deep[s] > 0 ? POCKET_BACK[pack] - deep[s] - .1 : 16;
      if (list.length < 2 || pack === 1) list.forEach((i, k) => out[i] = hang(pack, s, things[i], k ? LOW_FLOOR : floor, k ? LOW_ROPE : HANG[pack], k ? floor : top, before));
      else {
        const [under, over] = list.map(i => things[i]), mid = floor + high(under) * Math.min(1, (top - floor) / (high(under) + high(over)));
        out[list[0]] = hang(pack, s, under, floor, HANG[pack], mid, before); out[list[1]] = hang(pack, s, over, mid, top, top, before);
      }
    });
    if (pack > 1) things.forEach((t, i) => { if (out[i] && t.mount === 'tall' && hung[out[i].x < 8 ? 0 : 1].length) out[i].z = POCKET_BACK[pack] - half(t); });
    onTop.sort((a, b) => things[a].side - things[b].side).forEach((i, k) => out[i] = spot(8 + (k - (onTop.length - 1) / 2) * TOP_STEP[pack], topY, TOP_Z[pack], 0, things[i].scale));
    return out;
  }

  let want = null;
  async function show(p) {
    want = p;
    if (!data) return;
    const style = p.style || 'traveller';
    if (!skins[style]) {
      const tex = await new THREE.TextureLoader().loadAsync(`atlas-${style}.png`);
      tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
      skins[style] = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, alphaTest: .3, side: THREE.DoubleSide });
      if (want !== p) return;
    }
    atlas = skins[style];
    for (const c of [...group.children]) { group.remove(c); c.traverse(o => o.geometry && o.geometry.dispose()); }
    const pack = { satchel: 0, basic: 1, reinforced: 2, gilded: 2, master: 3, grandmaster: 3 }[p.tier], roll = p.frame && pack > 0;
    const white = [1, 1, 1], dye = p.dye == null ? null : rgb(p.dye), thread = p.thread == null ? white : rgb(p.thread), R = Math.PI / 180;
    group.add(mesh((pack ? p.tier + '_backpack' : 'satchel') + (roll ? '_expedition' : '') + (dye ? '_dyed' : ''), dye || white, thread, rgb(p.age)));
    const patches = p.patches.filter(n => data.models[n]).slice(0, 4);
    patches.forEach((n, i) => {
      const at = TROPHIES[pack][i], s = at[3] / 12, m = mesh(n, white, white, white);
      m.scale.setScalar(s); m.position.set(at[0] - 8, at[1] - 8, at[2] - 8 - .5 * s); group.add(m);
    });
    if (p.flag) { const f = roll && pack === 1 ? FLAG_FRAMED : FLAG[pack], m = mesh('team_flag' + (dye ? '_dyed' : ''), dye || white, white, white); m.position.set(-f[1], f[0], f[2] - 8); group.add(m); }
    const spots = place(pack, roll, patches.length, p.sockets.map((s, i) => s && data.models[s.id] ? describe(s, i) : null));
    spots.forEach((at, i) => {
      if (!at) return;
      const s = p.sockets[i], m = mesh(s.id, white, s.sewn ? rgb(s.stitch) : white, white);
      const tip = new THREE.Group(), lean = new THREE.Group(); tip.add(lean); lean.add(m);
      tip.position.set(at.x - 8, at.y - 8, at.z - 8); tip.rotation.z = -at.tip * R; lean.rotation.x = -at.lean * R;
      m.position.y = 8 * at.scale; m.rotation.y = at.turn * R; m.scale.setScalar(at.scale); group.add(tip);
    });
    group.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(group); mid = (box.min.y + box.max.y) / 2;
    wide = Math.hypot(box.max.x - box.min.x, box.max.z - box.min.z); tallest = box.max.y - box.min.y; aim(); dirty = true;
  }

  // Back off far enough that the whole pack fits while it turns.
  function aim() { const t = Math.tan(15 * Math.PI / 180) * 2; cam.userData.d = Math.max(38, (tallest + 3) / t + 5, wide * .95 / t / cam.aspect + 5); }

  function size() {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    aim(); cam.updateProjectionMatrix(); dirty = true;
  }
  function frame(t) {
    requestAnimationFrame(frame);
    if (!seen) { last = t; return; }
    if (spin) { yaw += Math.min(50, t - last) * .00028; dirty = true; }
    last = t;
    if (!dirty) return;
    dirty = false;
    const d = cam.userData.d;
    cam.position.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d + mid, -Math.cos(yaw) * Math.cos(pitch) * d);
    cam.lookAt(0, mid, 0); renderer.render(scene, cam);
  }

  async function start(canvas, first) {
    el = canvas;
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(30, 1, 15, 160); group = new THREE.Group(); scene.add(group);
    const json = await fetch('models.json').then(r => r.json());
    data = json;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) spin = false;
    let px = null;
    canvas.addEventListener('pointerdown', e => { px = [e.clientX, e.clientY]; spin = false; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => {
      if (!px) return;
      yaw += (e.clientX - px[0]) * .01; pitch = Math.max(-.5, Math.min(1.2, pitch + (e.clientY - px[1]) * .006)); px = [e.clientX, e.clientY]; dirty = true;
    });
    for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => px = null);
    canvas.addEventListener('keydown', e => { const k = { ArrowLeft: -.2, ArrowRight: .2 }[e.key]; if (k) { yaw += k; spin = false; dirty = true; e.preventDefault(); } });
    const sizer = new ResizeObserver(size); sizer.observe(canvas);
    const watcher = new IntersectionObserver(x => seen = x[0].isIntersecting); watcher.observe(canvas);
    size(); await show(want || first); requestAnimationFrame(frame);
  }
  return { start, show, draw() { dirty = true; const d = cam.userData.d; cam.position.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d + mid, -Math.cos(yaw) * Math.cos(pitch) * d); cam.lookAt(0, mid, 0); renderer.render(scene, cam); }, turn(a) { yaw = a; spin = false; dirty = true; } };
})();
