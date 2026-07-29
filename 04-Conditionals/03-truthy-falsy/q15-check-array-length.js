/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q15
   ============================================================= */

// ---- QUESTION ----
// How should an array be checked for "has items", and why is
// `if (results.length > 0)` safer than both `if (results)` and
// `if (results.length)`?

// ---- EXPLANATION ----
// `if (results)` only says the array exists, it doesn't say whether it's empty.
// `if (results.length)` works, because 0 is falsy - but it crashes if results is null.
// The safest way: check both that the array exists AND length > 0 together.
// With optional chaining this can be done in one line: `results?.length > 0`.
// `null?.length` -> undefined, and `undefined > 0` -> false, so it doesn't crash.

// ---- CODE ----
const emptyResults = [];
const foundResults = ["laptop", "mouse"];
const missingResults = null;

console.log("if (emptyResults) ->", Boolean(emptyResults), "(wrong, true even when empty)");
console.log("if (emptyResults.length) ->", Boolean(emptyResults.length), "(correct)");
console.log("foundResults.length > 0 ->", foundResults.length > 0);

if (foundResults.length > 0) {
  console.log("Correct way -> found", foundResults.length, "results");
}
if (emptyResults.length > 0) {
  console.log("This line won't run");
} else {
  console.log("Correct way -> there are no results");
}

try {
  console.log(missingResults.length);
} catch (lengthError) {
  console.log("Reading null.length crashes ->", lengthError.name);
}

console.log("missingResults?.length =", missingResults?.length);
console.log("missingResults?.length > 0 ->", missingResults?.length > 0);

// ---- OUTPUT ----
// if (emptyResults) -> true (wrong, true even when empty)
// if (emptyResults.length) -> false (correct)
// foundResults.length > 0 -> true
// Correct way -> found 2 results
// Correct way -> there are no results
// Reading null.length crashes -> TypeError
// missingResults?.length = undefined
// missingResults?.length > 0 -> false

// ---- ANSWER ----
// An array's truthiness doesn't tell you anything, you have to check its length.
// The safest check: if (items?.length > 0).
