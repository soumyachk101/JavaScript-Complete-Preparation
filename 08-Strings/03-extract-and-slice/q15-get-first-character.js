/* =============================================================
   08-Strings / 03-extract-and-slice / Q15
   ============================================================= */

// ---- QUESTION ----
// What are the different ways to get the first character of a string?

// ---- BEKKHA (Bangla) ----
// Char rokom bhabe kora jay: [0], charAt(0), at(0), slice(0, 1).
// Sob-guloi ek-i character dey. Parthokko sudhu faka string-er khetre
// ba out of range-e dekha jay.
// Capitalize korar somoy ei prothom character-tai lage.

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

// ---- UTTOR (short answer) ----
// [0], charAt(0), at(0), slice(0,1) - shob-i prothom character dey.
