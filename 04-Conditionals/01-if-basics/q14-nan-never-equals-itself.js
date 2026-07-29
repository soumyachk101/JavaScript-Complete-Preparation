/* =============================================================
   04-Conditionals / 01-if-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// Why does `if (parsedAge === NaN)` never run, and what is the correct way
// to check whether a value is NaN?

// ---- EXPLANATION ----
// NaN means "Not a Number" - for example, `Number("abc")` produces this value.
// NaN is the only value that is not even equal to itself: `NaN === NaN` is false.
// So checking with `=== NaN` will never be true.
// Correct way: `Number.isNaN(value)`. Or the old trick: `value !== value`.
// Avoid the old global `isNaN()`, because it coerces first - `isNaN("abc")` is true.

// ---- CODE ----
const userInput = "abc";
const parsedAge = Number(userInput);

console.log("parsedAge =", parsedAge);
console.log("parsedAge === NaN ->", parsedAge === NaN);
console.log("parsedAge !== parsedAge ->", parsedAge !== parsedAge);
console.log("Number.isNaN(parsedAge) ->", Number.isNaN(parsedAge));

if (parsedAge === NaN) {
  console.log("This line will never print");
}

if (Number.isNaN(parsedAge)) {
  console.log("Correct check -> the input could not be converted to a number");
}

const validAge = Number("25");
console.log("validAge =", validAge);

if (!Number.isNaN(validAge)) {
  console.log("validAge is fine, you can calculate with it");
}

// ---- OUTPUT ----
// parsedAge = NaN
// parsedAge === NaN -> false
// parsedAge !== parsedAge -> true
// Number.isNaN(parsedAge) -> true
// Correct check -> the input could not be converted to a number
// validAge = 25
// validAge is fine, you can calculate with it

// ---- ANSWER ----
// NaN === NaN is false, so === cannot be used to check for NaN.
// Use Number.isNaN(value), not the global isNaN().
