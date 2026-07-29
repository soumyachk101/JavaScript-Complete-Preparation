/* =============================================================
   09-Objects / 07-map-set-vs-object / Q08
   ============================================================= */

// ---- QUESTION ----
// What do map.keys(), map.values() and map.entries() return?

// ---- EXPLANATION ----
// They return ITERATORS, not arrays. An iterator is a lazy cursor: it produces
// items one at a time and is used up once it reaches the end.
// Spread them with [...] or Array.from() when you actually need array methods
// such as .filter() or .join().
// They are also live views, so entries added before you finish iterating still
// show up.
// Common trap: calling .map() or .length straight on map.keys(). Both fail,
// because an iterator has neither.

// ---- CODE ----
const courseSeatMap = new Map([
  ["javascript", 30],
  ["python", 25],
  ["rust", 12],
]);

const keyIterator = courseSeatMap.keys();
console.log("keys() type check, is array =", Array.isArray(keyIterator));
console.log("length on iterator =", keyIterator.length);
console.log("first pull =", keyIterator.next().value);
console.log("second pull =", keyIterator.next().value);

console.log("all keys =", [...courseSeatMap.keys()]);
console.log("all values =", [...courseSeatMap.values()]);
console.log("all entries =", [...courseSeatMap.entries()]);

const totalSeats = [...courseSeatMap.values()].reduce(function (runningTotal, seatCount) {
  return runningTotal + seatCount;
}, 0);
console.log("total seats =", totalSeats);

// an iterator is consumed only once
const valueIterator = courseSeatMap.values();
console.log("first pass =", [...valueIterator]);
console.log("second pass on same iterator =", [...valueIterator]);

// ---- OUTPUT ----
// keys() type check, is array = false
// length on iterator = undefined
// first pull = javascript
// second pull = python
// all keys = [ 'javascript', 'python', 'rust' ]
// all values = [ 30, 25, 12 ]
// all entries = [ [ 'javascript', 30 ], [ 'python', 25 ], [ 'rust', 12 ] ]
// total seats = 67
// first pass = [ 30, 25, 12 ]
// second pass on same iterator = []

// ---- ANSWER ----
// They return one-shot iterators over keys, values and [key, value] pairs; spread them into an array before using array methods.
