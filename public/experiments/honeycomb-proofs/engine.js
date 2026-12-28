// Honeycomb puzzle engine: grid, symmetric pictures, logic solver, generator.
// Each clue counts the lit cells among itself and its (up to six) neighbours.
// A puzzle is only kept if the logic solver can finish it without guessing,
// and that chain of forced deductions is the proof that it has one solution.
(function (root) {
  const DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];

  function makeGrid(R) {
    const cells = [], at = new Map();
    for (let q = -R; q <= R; q++)
      for (let r = Math.max(-R, -q - R); r <= Math.min(R, -q + R); r++) {
        at.set(q + ',' + r, cells.length);
        cells.push({ q, r });
      }
    for (const c of cells) {
      c.set = [at.get(c.q + ',' + c.r)];
      for (const [dq, dr] of DIRS) {
        const k = at.get(c.q + dq + ',' + (c.r + dr));
        if (k !== undefined) c.set.push(k);
      }
    }
    // clues whose sets overlap are at hex distance 1 or 2
    for (const c of cells) {
      c.near = [];
      cells.forEach((d, j) => {
        const dist = (Math.abs(c.q - d.q) + Math.abs(c.r - d.r) + Math.abs(c.q + c.r - d.q - d.r)) / 2;
        if (dist >= 1 && dist <= 2) c.near.push(j);
      });
    }
    return { R, cells, at };
  }

  // The twelve symmetries of a hexagon, as maps on axial coordinates.
  function orbits(grid) {
    const seen = new Array(grid.cells.length).fill(false), out = [];
    const rot = ([q, r]) => [-r, q + r], flip = ([q, r]) => [r, q];
    grid.cells.forEach((c, i) => {
      if (seen[i]) return;
      const orb = new Set();
      let p = [c.q, c.r];
      for (let k = 0; k < 6; k++) {
        p = rot(p);
        for (const v of [p, flip(p)]) orb.add(grid.at.get(v[0] + ',' + v[1]));
      }
      for (const j of orb) seen[j] = true;
      out.push([...orb]);
    });
    return out;
  }

  function randomPicture(grid, rand) {
    const sol = new Array(grid.cells.length).fill(0);
    for (const orb of orbits(grid)) {
      const c = grid.cells[orb[0]];
      const d = Math.max(Math.abs(c.q), Math.abs(c.r), Math.abs(c.q + c.r)) / grid.R;
      // a bit denser near the middle so the flakes hold together
      if (rand() < 0.62 - 0.25 * d) for (const i of orb) sol[i] = 1;
    }
    return sol;
  }

  function clueValues(grid, sol) {
    return grid.cells.map(c => c.set.reduce((s, i) => s + sol[i], 0));
  }

  // Look at one clue: what is lit, what is still open.
  function look(grid, st, c) {
    let on = 0; const unk = [];
    for (const i of grid.cells[c].set) {
      if (st[i] === 1) on++; else if (st[i] === -1) unk.push(i);
    }
    return { on, unk };
  }

  // Find one forced deduction. clues: Map(cell -> value). Returns null if stuck.
  function findDeduction(grid, st, clues, usePairs) {
    for (const [c, v] of clues) {
      const { on, unk } = look(grid, st, c);
      if (!unk.length) continue;
      const need = v - on;
      if (need === 0) return { cells: unk, value: 0, clues: [c], kind: 'full', v };
      if (need === unk.length) return { cells: unk, value: 1, clues: [c], kind: 'starved', v };
    }
    if (!usePairs) return null;
    for (const [a, va] of clues) {
      const A = look(grid, st, a);
      if (!A.unk.length) continue;
      const needA = va - A.on;
      for (const b of grid.cells[a].near) {
        if (!clues.has(b)) continue;
        const B = look(grid, st, b), needB = clues.get(b) - B.on;
        const inB = new Set(B.unk);
        const shared = A.unk.filter(i => inB.has(i));
        if (!shared.length) continue;
        const onlyA = A.unk.filter(i => !inB.has(i));
        if (!onlyA.length) continue;
        const onlyB = B.unk.length - shared.length;
        const sMax = Math.min(shared.length, needA, needB);
        const sMin = Math.max(0, needA - onlyA.length, needB - onlyB);
        if (needA - sMin === 0)
          return { cells: onlyA, value: 0, clues: [a, b], kind: 'pair', shared: shared.length, onlyB, sMin, sMax, needA, needB };
        if (needA - sMax === onlyA.length)
          return { cells: onlyA, value: 1, clues: [a, b], kind: 'pair', shared: shared.length, onlyB, sMin, sMax, needA, needB };
      }
    }
    return null;
  }

  // Run deductions until stuck. Returns the steps and whether every cell was decided.
  function solve(grid, clues, usePairs, start) {
    const st = start ? start.slice() : new Array(grid.cells.length).fill(-1);
    const steps = [];
    for (;;) {
      const d = findDeduction(grid, st, clues, usePairs);
      if (!d) break;
      for (const i of d.cells) st[i] = d.value;
      steps.push(d);
    }
    return { st, steps, done: st.every(x => x !== -1) };
  }

  // Fast yes/no version used while generating: sweep singles, then pairs.
  function solves(grid, clues, usePairs) {
    return solve(grid, clues, usePairs).done;
  }

  function mulberry(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function generate(R, usePairs, seed) {
    const rand = mulberry(seed);
    const grid = makeGrid(R);
    for (let attempt = 0; attempt < 200; attempt++) {
      const sol = randomPicture(grid, rand);
      const lit = sol.reduce((a, b) => a + b, 0);
      if (lit < grid.cells.length * 0.3 || lit > grid.cells.length * 0.65) continue;
      const vals = clueValues(grid, sol);
      const clues = new Map(vals.map((v, i) => [i, v]));
      if (!solves(grid, clues, usePairs)) continue;
      const order = [...clues.keys()];
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));[order[i], order[j]] = [order[j], order[i]];
      }
      for (const c of order) {
        const v = clues.get(c);
        clues.delete(c);
        if (!solves(grid, clues, usePairs)) clues.set(c, v);
      }
      // Pair-level puzzles should actually need the pair rule.
      if (usePairs && solves(grid, clues, false)) continue;
      return { grid, sol, clues, seed, usePairs, attempts: attempt + 1 };
    }
    return null;
  }

  const api = { makeGrid, orbits, randomPicture, clueValues, findDeduction, solve, generate, mulberry };
  if (typeof module !== 'undefined') module.exports = api; else root.Honey = api;
})(this);
