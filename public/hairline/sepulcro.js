/**
 * Sepulcro: a tomb cut in a rounded block of rock, its arched door sealed by a
 * great round stone standing on edge. The pointer is projected onto the ground;
 * the nearer it comes to the door, the further the stone rolls aside along the
 * rock face, turning as it goes, on one spring. At rest the stone covers the
 * door but for a sliver of the arch, and its seal is the bright mark. Rolled
 * away, the bright goes to the empty doorway and the bench inside it.
 * The slider is the reach, in world units.
 */
const {
  Cam, clamp, facing, fit, fillet, hull, open, poly, prism, proj, rings, rrect, ringAt, run, unproj,
  spring, stepS, mk, place, pointer, put, register, disposer, solid,
} = HL;

const X1 = 90, Y1 = 140, ZR = 74;           // the rock: x 0..X1, y 0..Y1, z 0..ZR
const DY0 = 44, DY1 = 82, DZ = 52;          // the door, on the face x = X1
const RS = 28, TS = 9;                      // the stone: radius and thickness
const REST = 56, OPEN = 124;                // the stone's centre along y, sealed and rolled away
const PB = 5;

/** Share of the full roll at u reaches from the door: 1 → .31 at 42% → .09 beyond. */
const falloff = (u) =>
  u <= 0 ? 1 : u <= 0.417 ? 1 - (u / 0.417) * 0.6875 : u <= 1 ? 0.3125 - ((u - 0.417) / 0.583) * 0.2185 : 0.094;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.5);
  fit(C, [[-14, -14, -PB], [X1 + 30, Y1 + 24, -PB], [X1 + 30, -14, -PB], [-14, Y1 + 24, -PB], [0, 0, ZR]], 200, 166);
  const P = proj(C), front = facing(C);
  let reach = value, over = null;

  const g = mk("g", {}, svg);
  // Plinth, then the rock: appended back to front.
  const [pr, pi] = rings(-14, -14, X1 + 30, Y1 + 24, 12, 2.2);
  put(solid(g), prism(P, front, pr, pi, -PB, 0));
  // The rock tapers like a hewn hill on its far sides; the door face stays upright.
  const foot = rrect(0, 0, X1, Y1, 22, 6), top = rrect(30, 26, X1, Y1 - 30, 18, 6);
  const crown = rrect(32.2, 28.2, X1 - 2.2, Y1 - 32.2, 15.8, 6);
  put(solid(g), {
    sil: poly(hull(ringAt(P, foot, 0).concat(ringAt(P, top, ZR)))),
    crease: open(ringAt(P, run(crown, front), ZR)),
  });

  // The doorway: an arch on the face, open at the ground, with the bench inside.
  const arch = fillet([[DY0, 0], [DY0, DZ], [DY1, DZ], [DY1, 0]], [0.1, 18, 18, 0.1], 6)
    .map(([y, z]) => P(X1 + 0.4, y, z));
  const door = mk("path", { class: "sil nf", d: open(arch) }, g);
  const inset = fillet([[DY0 + 3, 0], [DY0 + 3, DZ - 3], [DY1 - 3, DZ - 3], [DY1 - 3, 0]], [0.1, 15, 15, 0.1], 6)
    .map(([y, z]) => P(X1 + 0.4, y, z));
  mk("path", { class: "lo nf", d: open(inset) }, g);
  const bench = mk("path", {
    class: "lo nf",
    d: open([P(X1 + 0.4, DY0 + 3, 16), P(X1 - 14, DY0 + 10, 16), P(X1 - 14, DY1 - 10, 16), P(X1 + 0.4, DY1 - 3, 16)]),
  }, g);

  // The stone: a disc on edge, the hull of its two faces; the outer face is the crease.
  const stone = solid(g);
  const seal = mk("circle", { class: "dot", r: 2.6 }, g);
  const N = 40;
  const disc = (x, yc, R) => {
    const pts = [];
    for (let k = 0; k < N; k++) {
      const a = (k / N) * Math.PI * 2;
      pts.push(P(x, yc + Math.cos(a) * R, RS + Math.sin(a) * R));
    }
    return pts;
  };

  const sp = spring(0, { eps: 0.002 });
  let drawn = NaN;
  function draw() {
    const o = clamp(sp.x, 0, 1);
    if (o === drawn) return;
    drawn = o;
    const yc = REST + (OPEN - REST) * o;
    const back = disc(X1 + 1, yc, RS), face = disc(X1 + 1 + TS, yc, RS);
    put(stone, { sil: poly(hull(back.concat(face))), crease: poly(disc(X1 + 1 + TS, yc, RS - 2.4)) });
    // The seal turns with the stone: the arc rolled is the distance travelled.
    const th = -Math.PI / 2.6 + (yc - REST) / RS;
    place(seal, P(X1 + 1.6 + TS, yc + Math.cos(th) * 15, RS + Math.sin(th) * 15));
    const empty = o > 0.5;
    seal.setAttribute("class", empty ? "dot off" : "dot");
    door.classList.toggle("hi", empty);
    bench.classList.toggle("hi", empty);
  }

  const B = register(stage, (dt) => {
    const m = stepS(sp, dt);
    draw();
    return m;
  });
  bag.add(B.unregister);

  function retarget() {
    if (!over) {
      sp.t = 0;
      read.textContent = "rest";
    } else {
      // Distance on the ground from the foot of the door, which never moves.
      const d = Math.hypot(over[0] - (X1 + 12), over[1] - (DY0 + DY1) / 2);
      sp.t = clamp((falloff(d / reach) - 0.094) / 0.906, 0, 1);
      read.textContent = sp.t > 0.5 ? "vazio" : "selado";
    }
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], 0); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { reach = v; if (over) retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "sepulcro",
  means: "A great round stone rolls away from the tomb as the pointer comes near; the tomb is empty.",
  rules: [1, 3, 5, 8],
  range: [60, 110, 170],
  tour: [[200, 120], [267, 224], [140, 262], null],
  mount,
});
