/* =============================================================
   07-Arrays / 05-reduce / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you build a word frequency map using reduce() with an object accumulator?

// ---- EXPLANATION ----
// The initial value must be {} - this is where the counts accumulate.
// For each word, we take the previous count (or 0) and add 1.
// We mutate the accumulator (setting a property) and then return it - this is fast.
// Trap: if you forget to return, the next step tries to set a property on undefined and crashes.

// ---- CODE ----
const fruitList = ["apple", "banana", "apple", "mango", "banana", "apple"];

const fruitCounts = fruitList.reduce(function (countMap, currentFruit) {
  countMap[currentFruit] = (countMap[currentFruit] || 0) + 1;
  return countMap;
}, {});

console.log("fruitCounts ->", fruitCounts);
console.log("apple count ->", fruitCounts.apple);
console.log("kiwi count ->", fruitCounts.kiwi);

// ---- OUTPUT ----
// fruitCounts -> { apple: 3, banana: 2, mango: 1 }
// apple count -> 3
// kiwi count -> undefined

// ---- ANSWER ----
// Using a {} accumulator with (map[key] || 0) + 1 builds a frequency map.
