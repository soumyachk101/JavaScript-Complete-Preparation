/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you iterate a Map with for-of and get the key and value directly?

// ---- EXPLANATION ----
// A Map is iterable, and iterating it yields each entry as a [key, value]
// array, in insertion order. Combining that with array destructuring in the
// for-of head - for (const [key, value] of myMap) - unpacks both pieces in
// one step, instead of pulling entries out and indexing into [0] and [1].

// ---- CODE ----
const capitalByCountry = new Map([
  ["India", "New Delhi"],
  ["Japan", "Tokyo"],
  ["France", "Paris"],
]);

for (const [country, capital] of capitalByCountry) {
  console.log(`${country} -> ${capital}`);
}

console.log("done iterating", capitalByCountry.size, "entries");

// ---- OUTPUT ----
// India -> New Delhi
// Japan -> Tokyo
// France -> Paris
// done iterating 3 entries

// ---- ANSWER ----
// for (const [key, value] of myMap) works because iterating a Map yields
// [key, value] pairs, which destructuring unpacks directly in the loop head.
