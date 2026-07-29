/* =============================================================
   08-Strings / 03-extract-and-slice / Q15
   ============================================================= */

// ---- QUESTION ----
// What are the different ways to get the first character of a string?

// ---- EXPLANATION ----
// You can do it several ways: [0], charAt(0), at(0), slice(0, 1).
// They all give the same character. The only differences show up with an
// empty string or an out-of-range index.
// This first character is what you'd use when capitalizing a word.

// ---- CODE ----
const cityName = "Mumbai";

console.log("bracket [0] ->", cityName[0]);
console.log("charAt(0) ->", cityName.charAt(0));
console.log("at(0) ->", cityName.at(0));
console.log("slice(0, 1) ->", cityName.slice(0, 1));

// ---- OUTPUT ----
// bracket [0] -> M
// charAt(0) -> M
// at(0) -> M
// slice(0, 1) -> M

// ---- ANSWER ----
// [0], charAt(0), at(0), slice(0,1) — all of these give the first character.
