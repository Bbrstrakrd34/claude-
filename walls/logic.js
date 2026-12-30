// 盤面のルールと、相手の考え方。画面には一切さわらない（node でも動く）。
// マスは c=列(0〜4) r=行(0〜4)。向きは 0北 1東 2南 3西。
// 壁の場所は60か所。0〜29が横向きの壁、30〜59が縦向きの壁（外周もふくむ）。
const Logic = (() => {
  const N = 5, DC = [0, 1, 0, -1], DR = [-1, 0, 1, 0];
  const edgeOf = (c, r, d) => d === 0 ? r * 5 + c : d === 2 ? (r + 1) * 5 + c : d === 3 ? 30 + r * 6 + c : 30 + r * 6 + c + 1;
  // 壁の両端の座標（1マス=1）
  const ends = e => {
    if (e < 30) { const r = Math.floor(e / 5), c = e % 5; return [c, r, c + 1, r]; }
    const r = Math.floor((e - 30) / 6), c = (e - 30) % 6; return [c, r, c, r + 1];
  };
  const inside = (c, r) => c >= 0 && r >= 0 && c < N && r < N;
  const cellName = (c, r) => 'ABCDE'[c] + (r + 1);
  const around = (has, c, r) => [0, 1, 2, 3].filter(d => has(edgeOf(c, r, d))).length;

  // (x,y) から (tx,ty) が壁にさえぎられず見えるか
  function clear(walls, x, y, tx, ty) {
    for (const e of walls) {
      const [ax, ay, bx, by] = ends(e);
      if (ay === by) {
        if (ty === y) continue;
        const t = (ay - y) / (ty - y), px = x + (tx - x) * t;
        if (t > 0 && t < 0.995 && px >= ax && px <= bx) return false;
      } else {
        if (tx === x) continue;
        const t = (ax - x) / (tx - x), py = y + (ty - y) * t;
        if (t > 0 && t < 0.995 && py >= ay && py <= by) return false;
      }
    }
    return true;
  }
  // 見える点を返す（見えなければ null）
  function seeCell(walls, x, y, c, r) {
    const tx = c + .5, ty = r + .5, L = Math.hypot(tx - x, ty - y) || 1, nx = -(ty - y) / L * .16, ny = (tx - x) / L * .16;
    for (const k of [0, 1, -1]) if (clear(walls, x, y, tx + nx * k, ty + ny * k)) return [tx + nx * k, ty + ny * k];
    return null;
  }
  function seeEdge(walls, x, y, e, ok) {
    const [ax, ay, bx, by] = ends(e);
    for (const k of [.5, .15, .85]) {
      const px = ax + (bx - ax) * k, py = ay + (by - ay) * k;
      if (clear(walls, x, y, px, py) && (!ok || ok(px, py))) return true;
    }
    return false;
  }

  function create(level = 1) {
    const at = [[0, 4], [0, 0], [4, 0], [4, 4]];
    return {
      level, turn: 0, walls: new Map(), ally: -1,
      players: at.map(([c, r], id) => ({ id, c, r, alive: true, mem: new Set(), seen: {}, back: -1 })),
    };
  }
  // 自分のスタート位置を決める。相手3人は、自分にいちばん近い角をのぞいた3つの角に入る
  function place(G, c, r, rnd = Math.random) {
    const far = ([x, y]) => Math.abs(x - c) + Math.abs(y - r);
    const corners = [[0, 0], [4, 0], [4, 4], [0, 4]].map(a => [a, far(a) + rnd() * .5]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(a => a[0]).sort(() => rnd() - .5);
    [[c, r], ...corners].forEach(([x, y], i) => { G.players[i].c = x; G.players[i].r = y; });
  }
  // 相手が、自分のマスから見えるものを覚える
  function look(G, p) {
    const list = [...G.walls.keys()], x = p.c + .5, y = p.r + .5;
    for (const e of list) if (!p.mem.has(e) && seeEdge(list, x, y, e)) p.mem.add(e);
    for (const q of G.players) if (q !== p && q.alive && seeCell(list, x, y, q.c, q.r)) p.seen[q.id] = { c: q.c, r: q.r, t: G.turn };
  }
  const lookAll = G => G.players.forEach(p => p.alive && look(G, p));
  const occupied = (G, c, r) => G.players.some(p => p.alive && p.c === c && p.r === r);
  const canMove = (G, p, d) => {
    const c = p.c + DC[d], r = p.r + DR[d];
    return inside(c, r) && !G.walls.has(edgeOf(p.c, p.r, d)) && !occupied(G, c, r);
  };
  // 四方がふさがった人を脱落にして返す
  function trapped(G) {
    const out = G.players.filter(p => p.alive && around(e => G.walls.has(e), p.c, p.r) === 4);
    out.forEach(p => { p.alive = false; });
    return out;
  }
  // 終盤（LATE巡目から）は、1巡ごとにどこかで壁がせり上がる。逃げ合いで終わらなくなるのを防ぐ
  const LATE = 12;
  function lateWall(G, rnd = Math.random) {
    if (G.turn + 1 < LATE) return -1;
    const free = [...Array(60).keys()].filter(e => !G.walls.has(e));
    return free.length ? free[Math.floor(rnd() * free.length)] : -1;
  }
  const exits = (has, c, r) => [0, 1, 2, 3].filter(d => inside(c + DC[d], r + DR[d]) && !has(edgeOf(c, r, d)));

  // 次の一手を決める。all=true なら盤面を全部知っている前提（電話の助言用）
  function think(G, p, all = false, rnd = Math.random) {
    const lv = all ? 2 : G.level, sharp = [.45, .75, .95][lv], late = Math.min(.35, G.turn * .02), attack = [.4, .62, .85][lv] + late;
    const has = all ? e => G.walls.has(e) : e => p.mem.has(e);
    const mine = around(has, p.c, p.r), pal = q => G.ally > 0 && (p.id === 0 ? q.id === G.ally : p.id === G.ally && q.id === 0);
    const moves = [0, 1, 2, 3].filter(d => canMove(G, p, d));
    const own = new Set([0, 1, 2, 3].map(d => edgeOf(p.c, p.r, d)));
    const free = [...Array(60).keys()].filter(e => !G.walls.has(e));
    const targets = G.players.filter(q => q !== p && q.alive && !pal(q)).map(q => {
      const s = all ? { c: q.c, r: q.r, t: G.turn } : p.seen[q.id];
      return s && G.turn - s.t <= 1 ? { ...s, w: around(has, s.c, s.r) } : null;
    }).filter(Boolean);
    const edges = t => [0, 1, 2, 3].map(d => ({ d, e: edgeOf(t.c, t.r, d) })).filter(o => free.includes(o.e));

    // とどめ
    if (rnd() < sharp) for (const t of targets) if (t.w === 3) {
      const k = edges(t)[0];
      if (k && !(mine === 3 && own.has(k.e))) return { type: 'wall', e: k.e };
    }
    const bestMove = () => {
      let best = null;
      for (const d of moves) {
        const c = p.c + DC[d], r = p.r + DR[d];
        const s = -around(has, c, r) * 1.3 + exits(has, c, r).length * .9 + rnd() * [2.5, 1.4, .5][lv] - (p.back === d ? .8 : 0);
        if (!best || s > best.s) best = { s, d };
      }
      return best && { type: 'move', dir: best.d };
    };
    const out = exits(has, p.c, p.r).length;
    if (moves.length && (mine >= 3 || (out <= 1 && mine >= 2) || (mine === 2 && rnd() < .6)) && rnd() < sharp + .04) return bestMove();
    if (targets.length && rnd() < attack) {
      let best = null;
      for (const t of targets) for (const k of edges(t)) {
        const inner = inside(t.c + DC[k.d], t.r + DR[k.d]);
        const s = t.w * 1.2 + (inner ? 1.5 : 0) - (own.has(k.e) ? 3 : 0) + rnd() * 2;
        if (!best || s > best.s) best = { s, e: k.e };
      }
      if (best) return { type: 'wall', e: best.e };
    }
    if (moves.length && rnd() < .72 - late) return bestMove();
    const safe = free.filter(e => !own.has(e)), pool = safe.length ? safe : free;
    return { type: 'wall', e: pool[Math.floor(rnd() * pool.length)] };
  }
  return { N, DC, DR, edgeOf, ends, inside, cellName, around, clear, seeCell, seeEdge, create, place, look, lookAll, occupied, canMove, trapped, LATE, lateWall, think };
})();
if (typeof module !== 'undefined') module.exports = Logic;
