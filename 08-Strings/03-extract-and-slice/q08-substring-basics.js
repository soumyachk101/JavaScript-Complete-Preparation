/* =============================================================
   08-Strings / 03-extract-and-slice / Q08
   ============================================================= */

// ---- QUESTION ----
// How does substring(start, end) extract a portion of a string?

// ---- EXPLANATION ----
// Like slice, substring returns the portion from start to end, and end is
// exclusive here too. For simple positive indexes, both do the exact same thing.
// The difference only shows up with negative indexes or arguments given out of order.
// It's best to stick with one method consistently across a project.

// ---- CODE ----
const cityName = "Kolkata";

console.log("substring(0, 3) ->", cityName.substring(0, 3));
console.log("slice(0, 3) ->", cityName.slice(0, 3));
console.log("both are the same ->", cityName.substring(0, 3) === cityName.slice(0, 3));

// ---- OUTPUT ----
// substring(0, 3) -> Kol
// slice(0, 3) -> Kol
// both are the same -> true

// ---- ANSWER ----
// With positive indexes, substring and slice give the same result.
