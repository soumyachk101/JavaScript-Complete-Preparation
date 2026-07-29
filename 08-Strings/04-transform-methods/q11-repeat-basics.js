/* =============================================================
   08-Strings / 04-transform-methods / Q11
   ============================================================= */

// ---- QUESTION ----
// How does repeat() build a longer string, and what counts are illegal?

// ---- EXPLANATION ----
// repeat(count) glues the string to itself count times and returns the result.
// repeat(0) gives an empty string, which is legal and often useful.
// A negative count throws a RangeError, so guard any count that comes from
// a calculation such as (width - text.length).
// Trap: a fractional count like 2.9 is floored to 2 silently, so no error
// warns you that the result is shorter than expected.

// ---- CODE ----
const separatorUnit = "-";

console.log("repeat 20 ->", separatorUnit.repeat(20));
console.log("repeat 0  ->", JSON.stringify(separatorUnit.repeat(0)));
console.log("repeat 2.9 length ->", "ab".repeat(2.9).length);
console.log("word repeat ->", "ha".repeat(3));

try {
  console.log("negative repeat ->", separatorUnit.repeat(-1));
} catch (repeatError) {
  console.log("caught ->", repeatError.constructor.name);
}

// ---- OUTPUT ----
// repeat 20 -> --------------------
// repeat 0  -> ""
// repeat 2.9 length -> 4
// word repeat -> hahaha
// caught -> RangeError

// ---- ANSWER ----
// repeat(count) duplicates a string count times; 0 is fine, negatives throw
// a RangeError, and fractions are silently floored.
