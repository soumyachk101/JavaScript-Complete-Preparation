/* =============================================================
   07-Arrays / 05-reduce / Q12
   ============================================================= */

// ---- QUESTION ----
// How is building a frequency count with a Map different from using a plain object?

// ---- EXPLANATION ----
// In a Map, keys can be any type (number, object); in a plain object, keys always become strings.
// A Map needs .get() and .set(), and you check with .has() for counting.
// A Map avoids any conflict with prototype keys ("constructor", "toString").
// Objects are more common, but if the key is a number or object, a Map is the correct choice.

// ---- CODE ----
const scoreList = [10, 20, 10, 30, 20, 10];

const countWithMap = scoreList.reduce(function (countMap, currentScore) {
  countMap.set(currentScore, (countMap.get(currentScore) || 0) + 1);
  return countMap;
}, new Map());

const countWithObject = scoreList.reduce(function (countObject, currentScore) {
  countObject[currentScore] = (countObject[currentScore] || 0) + 1;
  return countObject;
}, {});

console.log("Map size ->", countWithMap.size);
console.log("Map count for 10 ->", countWithMap.get(10));
console.log("Object keys ->", Object.keys(countWithObject));
console.log("Object key type ->", typeof Object.keys(countWithObject)[0]);

// ---- OUTPUT ----
// Map size -> 3
// Map count for 10 -> 3
// Object keys -> [ '10', '20', '30' ]
// Object key type -> string

// ---- ANSWER ----
// With a Map, keys keep their original type; with an object, keys always become strings.
