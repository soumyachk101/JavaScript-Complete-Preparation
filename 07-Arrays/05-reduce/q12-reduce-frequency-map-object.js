/* =============================================================
   07-Arrays / 05-reduce / Q12
   ============================================================= */

// ---- QUESTION ----
// How is building a frequency count with a Map different from using a plain object?

// ---- BEKKHA (Bangla) ----
// Map-e key jekono type hote pare (number, object), plain object-e key string hoye jay.
// Map-e .get() ar .set() lage, ar count-er jonno .has() check korte hoy.
// Map-e prototype key ("constructor", "toString") niye jhamela hoy na.
// Object beshi common, kintu key jodi number ba object hoy tobe Map-i sothik.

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
console.log("Map-e 10 er count ->", countWithMap.get(10));
console.log("Object-e key gulo ->", Object.keys(countWithObject));
console.log("Object-er key type ->", typeof Object.keys(countWithObject)[0]);

// ---- OUTPUT ----
// Map size -> 3
// Map-e 10 er count -> 3
// Object-e key gulo -> [ '10', '20', '30' ]
// Object-er key type -> string

// ---- UTTOR (short answer) ----
// Map-e key-r original type thake, object-e key sob somoy string hoye jay.
