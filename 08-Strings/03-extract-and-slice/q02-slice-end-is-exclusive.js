/* =============================================================
   08-Strings / 03-extract-and-slice / Q02
   ============================================================= */

// ---- QUESTION ----
// Is the end index in slice(start, end) included in the result or not?

// ---- EXPLANATION ----
// The end index is EXCLUSIVE, meaning the character at that index is NOT included in the result.
// So slice(0, 3) means indexes 0, 1, 2 — 3 characters in total.
// A simple rule: the result's length = end - start.
// Beginners often get one character too many or too few by forgetting this.

// ---- CODE ----
const languageName = "JavaScript";

console.log("slice(0, 3) ->", languageName.slice(0, 3));
console.log("character at index 3 ->", languageName[3], "(not in the result)");
console.log("result length ->", languageName.slice(0, 3).length, "= end - start =", 3 - 0);

// ---- OUTPUT ----
// slice(0, 3) -> Jav
// character at index 3 -> a (not in the result)
// result length -> 3 = end - start = 3

// ---- ANSWER ----
// The end index is exclusive, so the length is end - start.
