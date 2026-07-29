/* =============================================================
   07-Arrays / 05-reduce / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you build a word frequency map using reduce() with an object accumulator?

// ---- BEKKHA (Bangla) ----
// Initial value {} dite hobe - ekhane count joma hobe.
// Protita word-er jonno purono count nei || 0 kore 1 jog kori.
// Accumulator-ke mutate kori (property set) tarpor return kori - eta fast.
// Trap: return bhule gele porer step-e undefined-er upor property boshate giye crash.

// ---- CODE ----
const fruitList = ["apple", "banana", "apple", "mango", "banana", "apple"];

const fruitCounts = fruitList.reduce(function (countMap, currentFruit) {
  countMap[currentFruit] = (countMap[currentFruit] || 0) + 1;
  return countMap;
}, {});

console.log("fruitCounts ->", fruitCounts);
console.log("apple koto bar ->", fruitCounts.apple);
console.log("kiwi koto bar ->", fruitCounts.kiwi);

// ---- OUTPUT ----
// fruitCounts -> { apple: 3, banana: 2, mango: 1 }
// apple koto bar -> 3
// kiwi koto bar -> undefined

// ---- UTTOR (short answer) ----
// {} accumulator niye (map[key] || 0) + 1 korle frequency map toiri hoy.
