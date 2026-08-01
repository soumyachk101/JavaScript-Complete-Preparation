/* =============================================================
   12-ES6-Features / 04-destructuring / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you reach values inside an array of arrays with a single destructuring
// pattern?

// ---- EXPLANATION ----
// A destructuring pattern can contain another pattern in any position, so
// nesting brackets mirrors the shape of the nested data.
// This lets one statement replace a chain of grid[0][1] style lookups, and the
// pattern itself documents the structure you expect.
// Holes, defaults and rest elements all work at every level of nesting.
// The trap is that a nested pattern demands something iterable in that slot: if
// the inner value is undefined the whole destructuring throws.

// ---- CODE ----
const gameGrid = [[1, 2], [3, 4], [5, 6]];

// old way
console.log("old way:", gameGrid[0][0], gameGrid[0][1], gameGrid[1][0]);

// new way - nested pattern
const [[topLeft, topRight], [middleLeft]] = gameGrid;
console.log("new way:", topLeft, topRight, middleLeft);

// mixing a hole, a nested pattern and a rest element
const [, [, middleRight], ...bottomRows] = gameGrid;
console.log("middle right:", middleRight);
console.log("bottom rows:", bottomRows);

// a default guards a missing inner row
const [, , , [spareLeft, spareRight] = [0, 0]] = gameGrid;
console.log("missing row default:", spareLeft, spareRight);

// without a default a missing inner row throws
try {
  const [, , , [brokenValue]] = gameGrid;
  console.log("never reached:", brokenValue);
} catch (error) {
  console.log("error name:", error.constructor.name);
  console.log("error message:", error.message);
}

// ---- OUTPUT ----
// old way: 1 2 3
// new way: 1 2 3
// middle right: 4
// bottom rows: [ [ 5, 6 ] ]
// missing row default: 0 0
// error name: TypeError
// error message: undefined is not iterable (cannot read property Symbol(Symbol.iterator))

// ---- ANSWER ----
// Nest brackets to mirror the data shape; give a nested slot a default when the
// inner array might be missing, otherwise destructuring undefined throws a
// TypeError.
