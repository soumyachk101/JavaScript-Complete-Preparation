/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you create a Set and use add, has, delete, and size to manage a
// collection of unique values?

// ---- EXPLANATION ----
// A Set is a built-in collection of unique values that remembers insertion
// order. add(value) inserts a value and returns the Set itself (so calls
// can be chained), has checks membership, delete removes a value, and size
// reports how many values are stored. Adding a value that already exists is
// a silent no-op - it does not throw and does not create a duplicate entry.

// ---- CODE ----
const tagSet = new Set();
tagSet.add("javascript");
tagSet.add("es6");
tagSet.add("javascript"); // duplicate, no-op

console.log("set contents:", tagSet);
console.log("size:", tagSet.size);
console.log("has 'es6':", tagSet.has("es6"));
console.log("has 'python':", tagSet.has("python"));

console.log("delete 'es6':", tagSet.delete("es6"));
console.log("delete 'es6' again:", tagSet.delete("es6"));
console.log("size after delete:", tagSet.size);

// ---- OUTPUT ----
// set contents: Set(2) { 'javascript', 'es6' }
// size: 2
// has 'es6': true
// has 'python': false
// delete 'es6': true
// delete 'es6' again: false
// size after delete: 1

// ---- ANSWER ----
// new Set() plus add/has/delete manage unique values, size gives the live
// count, and re-adding an existing value changes nothing.
