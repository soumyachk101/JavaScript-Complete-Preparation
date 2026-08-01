/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q22
   ============================================================= */

// ---- QUESTION ----
// What does yield* do, and how does it let one generator delegate to
// another generator or to any iterable like an array?

// ---- EXPLANATION ----
// yield* hands control to another iterable and re-yields every value it
// produces, one at a time, as if the outer generator had yielded each value
// itself. The target can be another generator's call, or any iterable at
// all - an array, a Set, a string. This is how bigger generators get
// composed out of smaller reusable ones without manually looping over the
// inner source and yielding each item by hand.

// ---- CODE ----
function* innerColors() {
  yield "red";
  yield "green";
  yield "blue";
}

function* paletteGenerator() {
  yield "start";
  yield* innerColors();
  yield* ["gold", "silver"];
  yield "end";
}

for (const item of paletteGenerator()) {
  console.log("palette item:", item);
}

console.log("yield* forwarded every value from the inner generator and the array as if yielded directly");

// ---- OUTPUT ----
// palette item: start
// palette item: red
// palette item: green
// palette item: blue
// palette item: gold
// palette item: silver
// palette item: end
// yield* forwarded every value from the inner generator and the array as if yielded directly

// ---- ANSWER ----
// yield* delegates to another iterable (a generator call, an array, etc.)
// and re-yields each of its values in place, letting generators compose.
