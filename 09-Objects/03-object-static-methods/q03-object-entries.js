/* =============================================================
   09-Objects / 03-object-static-methods / Q03
   ============================================================= */

// ---- QUESTION ----
// What is the exact shape of the value returned by Object.entries()?

// ---- EXPLANATION ----
// Object.entries(obj) gives an array of arrays. Each inner array has
// exactly two things: [key, value]. So entries[0][0] is the first key,
// entries[0][1] is the first value.
// This exact structure fits perfectly with Map, fromEntries, and destructuring loops.
// The key is always a string, and the value stays whatever it was.

// ---- CODE ----
const bookStock = {
  novel: 12,
  comic: 5,
};

const stockEntries = Object.entries(bookStock);
console.log("entries =", stockEntries);
console.log("first pair =", stockEntries[0]);
console.log("first key =", stockEntries[0][0]);
console.log("first value =", stockEntries[0][1]);
console.log("length of each pair =", stockEntries.map((pair) => pair.length));

// ---- OUTPUT ----
// entries = [ [ 'novel', 12 ], [ 'comic', 5 ] ]
// first pair = [ 'novel', 12 ]
// first key = novel
// first value = 12
// length of each pair = [ 2, 2 ]

// ---- ANSWER ----
// entries gives [[key, value], ...] — an array of two-item arrays.
