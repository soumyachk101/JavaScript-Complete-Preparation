/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q05
   ============================================================= */

// ---- QUESTION ----
// What do a Map's keys(), values(), and entries() methods return, and how
// do you iterate each one separately?

// ---- EXPLANATION ----
// keys() returns an iterator over just the keys, values() an iterator over
// just the values, and entries() an iterator over [key, value] pairs (the
// same thing a plain for-of over the Map already gives you). All three are
// live iterators in insertion order, not arrays, so you consume them with
// for-of or spread them into an array if you need indexing.

// ---- CODE ----
const priceByFruit = new Map([
  ["apple", 120],
  ["banana", 40],
  ["mango", 90],
]);

console.log("-- keys --");
for (const fruit of priceByFruit.keys()) {
  console.log(fruit);
}

console.log("-- values --");
for (const price of priceByFruit.values()) {
  console.log(price);
}

console.log("-- entries --");
for (const entry of priceByFruit.entries()) {
  console.log(entry);
}

// ---- OUTPUT ----
// -- keys --
// apple
// banana
// mango
// -- values --
// 120
// 40
// 90
// -- entries --
// [ 'apple', 120 ]
// [ 'banana', 40 ]
// [ 'mango', 90 ]

// ---- ANSWER ----
// keys(), values(), and entries() each give a separate insertion-ordered
// iterator - over keys alone, values alone, or [key, value] pairs.
