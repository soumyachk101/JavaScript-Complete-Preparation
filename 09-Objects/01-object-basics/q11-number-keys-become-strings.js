/* =============================================================
   09-Objects / 01-object-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// If number keys become strings, why do numeric keys appear first in Object.keys()?

// ---- EXPLANATION ----
// String keys stay in insertion order, but "integer-like" keys (like "2",
// "10") follow a different rule — they come first, ordered from smallest to
// largest number.
// So you might not get keys in the order you wrote them — this is a big trap.
// If order matters, it's safer to use an array of entries or a Map.

// ---- CODE ----
const scoreByLevel = {
  "10": "level ten",
  banana: "fruit key",
  "2": "level two",
  apple: "another fruit key",
};

console.log("key order =", Object.keys(scoreByLevel));
console.log("2 and '2' the same ->", scoreByLevel[2] === scoreByLevel["2"]);

// ---- OUTPUT ----
// key order = [ '2', '10', 'banana', 'apple' ]
// 2 and '2' the same -> true

// ---- ANSWER ----
// Integer-like keys come first (smallest to largest), other string keys follow insertion order.
