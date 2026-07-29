/* =============================================================
   09-Objects / 07-map-set-vs-object / Q18
   ============================================================= */

// ---- QUESTION ----
// What goes wrong when a plain object is used as a lookup table and a key is
// named "toString" or "constructor"?

// ---- EXPLANATION ----
// A plain object inherits properties from Object.prototype, so keys like
// "toString", "constructor" and "hasOwnProperty" already appear to exist before
// you store anything.
// That breaks the common `if (counts[word])` guard and the `key in object`
// check: both report a hit for words nobody ever added.
// It also breaks counting code, because counts["toString"] starts as a function
// and adding 1 to a function produces a string, not a number.
// Common trap: assuming an empty {} is truly empty. It is empty of OWN keys
// only.

// ---- CODE ----
const wordCountObject = {};
const wordList = ["hello", "toString", "hello", "constructor"];

for (const currentWord of wordList) {
  wordCountObject[currentWord] = (wordCountObject[currentWord] || 0) + 1;
}

console.log("hello count =", wordCountObject.hello);
console.log("typeof toString count =", typeof wordCountObject.toString);
console.log("toString count starts with =", String(wordCountObject.toString).slice(0, 21));
console.log("typeof constructor count =", typeof wordCountObject.constructor);

const emptyObject = {};
console.log("toString in empty object =", "toString" in emptyObject);
console.log("truthy check on empty object =", Boolean(emptyObject.toString));
console.log("own property check =", Object.hasOwn(emptyObject, "toString"));

// a Map has no inherited data keys at all
const wordCountMap = new Map();
for (const currentWord of wordList) {
  wordCountMap.set(currentWord, (wordCountMap.get(currentWord) || 0) + 1);
}
console.log("map counts =", wordCountMap);
console.log("map has toString =", new Map().has("toString"));

// ---- OUTPUT ----
// hello count = 2
// typeof toString count = string
// toString count starts with = function toString() {
// typeof constructor count = string
// toString in empty object = true
// truthy check on empty object = true
// own property check = false
// map counts = Map(3) { 'hello' => 2, 'toString' => 1, 'constructor' => 1 }
// map has toString = false

// ---- ANSWER ----
// The inherited Object.prototype members make those keys look like they already exist, corrupting lookups and counters; a Map has no such inherited keys.
