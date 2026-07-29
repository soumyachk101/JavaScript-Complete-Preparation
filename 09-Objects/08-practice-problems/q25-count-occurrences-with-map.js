/* =============================================================
   09-Objects / 08-practice-problems / Q25
   ============================================================= */

// ---- QUESTION ----
// Write a counter using a Map instead of a plain object, and explain why a Map is safer here.

// ---- EXPLANATION ----
// A Map counter uses .get with a fallback and .set, and .size gives the number
// of distinct entries directly.
// The reason to prefer a Map is that a plain object inherits keys like
// "constructor" and "toString" from its prototype, so counting the word
// "constructor" starts from an inherited function instead of from 0.
// Even a ?? 0 fallback does not save you there: the inherited value is not
// null or undefined, so the count becomes a concatenated string. A Map has no
// prototype keys at all, so this whole class of bug disappears.

// ---- CODE ----
const wordList = ["apple", "banana", "apple", "constructor", "banana", "apple"];

const countMap = new Map();
for (const currentWord of wordList) {
  countMap.set(currentWord, (countMap.get(currentWord) ?? 0) + 1);
}

const countObject = {};
for (const currentWord of wordList) {
  countObject[currentWord] = (countObject[currentWord] ?? 0) + 1;
}

console.log("map counts =", [...countMap.entries()]);
console.log("apple count =", countMap.get("apple"));
console.log("distinct words =", countMap.size);
console.log("inherited value behind 'constructor' =", typeof {}["constructor"]);
console.log("object counter is broken for 'constructor' =", countObject.constructor);
console.log("map value for 'constructor' is correct =", countMap.get("constructor"));

// ---- OUTPUT ----
// map counts = [ [ 'apple', 3 ], [ 'banana', 2 ], [ 'constructor', 1 ] ]
// apple count = 3
// distinct words = 3
// inherited value behind 'constructor' = function
// object counter is broken for 'constructor' = function Object() { [native code] }1
// map value for 'constructor' is correct = 1

// ---- ANSWER ----
// Use map.set(key, (map.get(key) ?? 0) + 1); a Map has no inherited keys, so a word like "constructor" cannot corrupt the count.
