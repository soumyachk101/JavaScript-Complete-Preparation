/* =============================================================
   08-Strings / 03-extract-and-slice / Q11
   ============================================================= */

// ---- QUESTION ----
// What are all the differences between slice and substring in one comparison?

// ---- EXPLANATION ----
// Three differences: (1) negative index — slice counts from the end,
// substring turns it into 0. (2) start > end — slice gives an empty
// string, substring swaps them. (3) in every other case, they behave the same.
// These three are exactly what interviews ask about.
// Practical advice: make slice your default, since it's more predictable.

// ---- CODE ----
const sampleText = "abcdefgh";

console.log("normal   slice(1, 4) ->", sampleText.slice(1, 4), "| substring(1, 4) ->", sampleText.substring(1, 4));
console.log("negative slice(-3)   ->", sampleText.slice(-3), "| substring(-3)   ->", sampleText.substring(-3));
console.log("reversed slice(4, 1) ->", JSON.stringify(sampleText.slice(4, 1)), "| substring(4, 1) ->", sampleText.substring(4, 1));

// ---- OUTPUT ----
// normal   slice(1, 4) -> bcd | substring(1, 4) -> bcd
// negative slice(-3)   -> fgh | substring(-3)   -> abcdefgh
// reversed slice(4, 1) -> "" | substring(4, 1) -> bcd

// ---- ANSWER ----
// slice understands negative indexes and doesn't swap; substring does the opposite — so slice is the safer default.
