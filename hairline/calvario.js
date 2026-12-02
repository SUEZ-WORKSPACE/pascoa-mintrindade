/**
 * Calvário: three crosses on a low rounded hill, the centre one taller, as in
 * the site's mark. At rest they lean, each its own way, as if just planted;
 * the centre cross keeps the bright edge. The pointer picks the cross whose
 * resting centre is nearest on screen: it rises upright and lifts a little,
 * takes the bright edge, and its neighbours straighten halfway after it,
 * staggered outwards. The slider is the stagger, in ms.
 */
const {
  Cam, clamp, facing, fit, hull, open, poly, prism, proj, rad, rings, ringAt, rrect, run,
  tween, tset, tval, tdone, mk, pointer, put, register, disposer, solid,
} = HL;

// The hill: a foot ring and a smaller top ring, ZH high. The crosses stand on its top.
const ZH = 26;
// A low dome: a round foot, a smaller round top. The row of crosses crosses its top.
const FOOT = rrect(-78, -52, 78, 52, 52, 14), TOP = rrect(-48, -20, 48, 20, 20, 14);
const CROWN = rrect(-46, -18, 46, 18, 18, 14);

// From the mark: the centre post is half again as tall as the side ones; each
// bar is about half its post long and sits at about seven tenths of its height.
const T = 5.4; // post and bar thickness
const CROSSES = [
  { x: -36, h: 50, bar: 27, at: 0.68, rest: -15 },
  { x: 0, h: 76, bar: 38, at: 0.72, rest: 7 },
  { x: 36, h: 50, bar: 27, at: 0.68, rest: 19 },
];
const LIFT = 6;
const NAMES = ["esquerda", "central", "direita"];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  // Turned from the usual 45° so the row of crosses reads left to right, as in the mark,
  // with just enough depth for the hill and the posts to be solids.
  const C = Cam(22, 0.5, 1.8);
  // fitted to the hill and the crosses at their most extreme: upright and lifted, and leaning
  fit(C, [[-78, -52, 0], [78, 52, 0], [-78, 52, 0], [78, -52, 0], [0, 0, ZH + 76 + LIFT], [-36 - 18, 0, ZH + 50], [36 + 20, 0, ZH + 50]], 200, 168);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);

  // the hill
  put(solid(g), {
    sil: poly(hull(ringAt(P, FOOT, 0).concat(ringAt(P, TOP, ZH)))),
    crease: open(ringAt(P, run(CROWN, front), ZH)),
  });

  // each cross: the post below the bar, the bar, the post above it (painted in that order)
  const [postR, postI] = rings(-T / 2, -T / 2, T / 2, T / 2, 1.4, 0.7);
  // far to near: the cross whose foot sits higher on screen is painted first
  const order = CROSSES.map((c, i) => i).sort((a, b) => P(CROSSES[a].x, 0, ZH)[1] - P(CROSSES[b].x, 0, ZH)[1]);
  const groups = [];
  for (const i of order) groups[i] = mk("g", {}, g);
  const crosses = CROSSES.map((c, i) => {
    const grp = groups[i];
    const parts = { low: solid(grp), bar: solid(grp), high: solid(grp) };
    const [barR, barI] = rings(-c.bar / 2, -T / 2, c.bar / 2, T / 2, 1.4, 0.7);
    return { ...c, i, grp, parts, barR, barI, a: tween(c.rest), z: tween(0) };
  });

  /** The projector for a cross leaning th degrees sideways about its foot, lifted by lift. */
  const leaned = (bx, th, lift) => {
    const s = Math.sin(rad(th)), co = Math.cos(rad(th));
    return (x, y, z) => P(bx + x * co + z * s, y, ZH + lift - x * s + z * co);
  };

  const drawn = [NaN, NaN, NaN];
  function draw(cr, th, lift) {
    const key = th * 1000 + lift;
    if (drawn[cr.i] === key) return;
    drawn[cr.i] = key;
    const Q = leaned(cr.x, th, lift);
    const zb = cr.h * cr.at;
    put(cr.parts.low, prism(Q, front, postR, postI, -2, zb - T / 2));
    put(cr.parts.bar, prism(Q, front, cr.barR, cr.barI, zb - T / 2, zb + T / 2));
    put(cr.parts.high, prism(Q, front, postR, postI, zb + T / 2, cr.h));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const cr of crosses) {
      draw(cr, tval(cr.a, now), tval(cr.z, now));
      if (!tdone(cr.a, now) || !tdone(cr.z, now)) moving = true;
    }
    return moving;
  });
  bag.add(B.unregister);

  // Hit test on the RESTING pose: each cross's resting centre on screen, which never moves.
  const centres = CROSSES.map((c) => leaned(c.x, c.rest, 0)(0, 0, c.h * 0.55));
  const hit = ([x, y]) => {
    const top = Math.min(...centres.map((p) => p[1])) - 90, bottom = P(0, 40, 0)[1] + 10;
    if (y < top || y > bottom) return -1;
    let best = -1, d = Infinity;
    centres.forEach((p, i) => {
      const e = Math.abs(p[0] - x);
      if (e < d) { d = e; best = i; }
    });
    return d < 70 ? best : -1;
  };

  const bright = (a) => {
    // one bright place: the chosen cross, or the centre one at rest
    const lit = a < 0 ? 1 : a;
    crosses.forEach((cr) => {
      for (const s of Object.values(cr.parts)) s.sil.classList.toggle("hi", cr.i === lit);
    });
  };

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : Math.max(act, 0);
    act = a;
    crosses.forEach((cr) => {
      const delay = Math.abs(cr.i - from) * stag;
      const th = a < 0 ? cr.rest : cr.i === a ? 0 : cr.rest * 0.5;
      tset(cr.a, th, now, delay);
      tset(cr.z, a === cr.i ? LIFT : 0, now, delay);
    });
    bright(a);
    read.textContent = a < 0 ? "rest" : NAMES[a];
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = clamp(v, 0, 200); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "calvario",
  means: "Three crosses lean on a hill; the one nearest the pointer rises upright, and its neighbours straighten after it.",
  rules: [1, 2, 4, 5],
  range: [20, 50, 110],
  tour: [[140, 130], [272, 150], [208, 110], null],
  mount,
});
